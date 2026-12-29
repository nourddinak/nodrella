# Contributing to Nodrella

Thanks for helping! Nodrella is source-available: anyone can read, use,
change and share the code for non-commercial purposes (see [LICENSE](LICENSE)). Changes reach this repository only through pull requests that the
maintainer reviews and merges; nobody else can push to it.

## How to send a change

1. **Fork** this repository (the "Fork" button on GitHub) and clone your fork.
2. Create a branch: `git checkout -b fix-something`.
3. Make your change. Keep it focused: one fix or feature per pull request.
4. Check it:
   ```bash
   go vet ./...
   go test ./...
   cd web && npx tsc --noEmit
   ```
5. Push the branch to your fork and open a **pull request** against `main`.
   Describe what it changes and why; screenshots help for UI changes.

The maintainer reviews every pull request. The automatic checks on a pull request from
outside start once the maintainer approves them, so do not worry if they wait.

## Translations

The website and the translated READMEs come from one file per language in `site/i18n/`.

- **Fix a text:** edit that language's file, for example `site/i18n/fr.json`.
- **Add a language:** copy `site/i18n/en.json` to `site/i18n/<code>.json` and translate the
  texts. Add its link to the list at the top of `README.md`.

Then run `node site/build.mjs` and commit the files it changes in `docs/i18n/`. It stops if
a text is missing. Do not edit `docs/i18n/` by hand.

The guides on the website are plain Markdown in `site/guides/`. The live demo is the real dashboard
with made-up data from `web/src/demo/`; build it with `npm run build:demo` in `web/`.

## Bigger ideas

For a new feature or a large change, open an issue first to talk it through: it saves
work on both sides.

## Security issues

Do not open a public issue. Use **Security → Report a vulnerability** on this repository
to report it privately.

## License

You may fork Nodrella and publish your changes for non-commercial use. By sending a pull request you agree that the maintainer may use, change and
license your contribution under any terms, including the project's [license](LICENSE).
