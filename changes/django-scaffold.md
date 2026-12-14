- Django scaffold template (fixes #313). `scaffold_project` with
  `template="django"` writes a minimal runnable project —
  `manage.py`, a `config` package (settings/urls/wsgi), a `home`
  app with an SEO-ready home page, `requirements.txt`,
  `.gitignore` and run instructions. `SECRET_KEY`/`DEBUG` come
  from the environment with safe local defaults. 2 new selftests; golden scaffold manifest updated for the
  new template.
