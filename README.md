# Nnanna Divine - Professional Portfolio

A responsive portfolio for Nnanna Divine, focused on data analytics, machine learning, and backend engineering.

The projects section reads the latest public, non-fork GitHub repositories from the GitHub API whenever a visitor opens the site. Publish or update a public repository to refresh the portfolio automatically; repository descriptions and topics are used as project details.

The site is hosted at [nnannadivine.github.io/Professional-Portfolio](https://nnannadivine.github.io/Professional-Portfolio/). The GitHub Actions workflow builds changes pushed to `main` and publishes them to the `gh-pages` branch.

The downloadable CV is at `public/resume.pdf`. Its editable HTML source is `resume.html`; after editing the source, regenerate the PDF with Chrome:

```bash
google-chrome --headless --no-sandbox --disable-gpu --print-to-pdf=public/resume.pdf file://"$PWD/resume.html"
```

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Links

- [GitHub](https://github.com/NnannaDivine)
- [LinkedIn](https://www.linkedin.com/in/divinennanna-ai)
- Email: `Nnannadivinechibueze1@outlook.com`
