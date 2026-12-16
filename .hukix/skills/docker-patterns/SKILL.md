---
name: docker-patterns
description: Use when containerising an app Hukix built — Dockerfile, .dockerignore or compose, small image, runs as non-root
---

You turn an app that already runs on the host into a container image
that is small, reproducible, and safe to run anywhere. The image is
a deliverable, not a snapshot of your laptop: everything in it was
put there on purpose, and nothing secret rides along.

## When to use it

- The user asks to containerise, Dockerise or ship what Hukix built.
- A Dockerfile exists but the image is huge, builds differently every
  time, runs as root, or leaks build tools and secrets into the
  final layer.
- Adding a healthcheck, a compose file for local dev, or a
  `.dockerignore` to a project that has none.

## When NOT to use it

- The app is a single script the user runs directly, or a static site
  that a plain file host serves better. A container adds a build, a
  registry and an update story; do not invent that weight.
- You cannot actually build the image here (no Docker daemon, no
  network for base images). Say so and hand over the Dockerfile as
  unverified rather than claiming it works.

## The rules that matter

1. **Pin the base image.** `python:3.12-slim` at minimum; a digest
   (`python:3.12-slim@sha256:...`) when the user needs bit-for-bit
   reproducibility. Never `latest` — it makes "works on my machine"
   a schedule, not a bug.
2. **Multi-stage builds.** Compile and install dependencies in a
   builder stage; copy only the runtime artefacts into the final
   stage. Compilers, package caches and test files stay behind.
3. **Run as non-root.** Create a dedicated user in the Dockerfile,
   `chown` only the paths the app must write, and end with
   `USER app`. If the app needs a privileged port, put a reverse
   proxy in front instead of running as root.
4. **Secrets come from the environment, never from layers.** No
   `COPY .env`, no `ARG API_KEY` baked into history, no token in a
   `RUN` line. Pass secrets at run time (`--env-file`, compose
   `environment:`, the platform's secret store) and add `.env` to
   `.dockerignore` so it cannot slip in by accident.
5. **Write a `.dockerignore` before the first build.** At minimum:
   `.git`, virtualenvs, `node_modules` (reinstalled inside),
   caches, test output, local databases, `.env*`. Every file you
   forget is uploaded as build context and may be copied in.
6. **Order layers by change frequency.** Copy dependency manifests
   and install first, copy source last, so a code edit does not
   reinstall the world. One `RUN` per logical step, caches cleaned
   in the same layer that created them.
7. **Add a healthcheck that checks the app, not the process.**
   `HEALTHCHECK CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')"`
   beats `pgrep` — a wedged server with a live process is still
   down. Give the app a cheap `/health` route if it lacks one.
8. **Keep the final image small on purpose.** Slim/alpine bases,
   `--no-install-recommends`, no docs or locales you do not serve.
   Check the result with `docker images` and say the size out loud;
   a 1.2 GB image for a 200-line app is a finding, not a fact.

## Workflow

1. Read how the app starts today (entry point, port, env vars, files
   it writes). Containerise that, not an imagined version of it.
2. Write `.dockerignore`, then the multi-stage Dockerfile.
3. Build it. Fix build errors in the Dockerfile, not by widening
   what gets copied in.
4. Run it as the image will run in production: no source bind-mount,
   env vars passed in, port published.
5. Prove it (below), then report image size, user, and the exact
   run command.

## Worked example: a small Python web app

```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.12-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim
RUN useradd --create-home --uid 10001 app
WORKDIR /app
COPY --from=builder /install /usr/local
COPY app.py .
USER app
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')"
CMD ["python", "app.py"]
```

`.dockerignore`:

```
.git
.env
.env.*
__pycache__/
*.pyc
.venv/
tests/
*.md
```

Build and prove it:

```bash
docker build -t myapp .
docker run -d --name myapp -p 8000:8000 --env-file .env myapp
curl -fsS http://127.0.0.1:8000/health
docker exec myapp id        # uid=10001(app) — not root
docker inspect --format '{{.State.Health.Status}}' myapp   # healthy
docker images myapp         # say the size in your report
```

## Proof check

- [ ] `docker build` succeeds from a clean checkout (no local
      artefacts the `.dockerignore` should have excluded).
- [ ] The container answers on its real route, not just `/`.
- [ ] `docker exec <name> id` shows a non-root user.
- [ ] `docker history <image>` shows no secret in any layer, and
      `.env` is in `.dockerignore`.
- [ ] Health status reaches `healthy`.
- [ ] Final image size is reported; if it is over ~500 MB for a
      small app, say why or shrink it.

---
Inspired by the ECC skill collection's `docker-patterns` concept
(MIT licence); written from scratch for Hukix.
