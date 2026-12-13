- SvelteKit scaffold template (fixes #467). `scaffold_project`
  with `template="sveltekit"` writes a runnable SvelteKit project
  — `package.json` (dev/build/preview), `svelte.config.js` with
  adapter-auto, `vite.config.js`, `src/app.html` with title/meta/
  Open Graph placeholders, layout + home + about routes,
  `static/robots.txt`, `.gitignore` and run instructions.
  2 new selftests.
