# Nnanna Divine — Professional Portfolio

A responsive, dark-first portfolio for Nnanna Divine, focused on data analytics, applied machine learning, and Python backend engineering.

The selected projects are featured first, followed by up to three recent public, non-fork repositories read from the GitHub API. The project refresh control retries that request; the featured project details remain available if GitHub is unavailable. The portfolio presents project-based experience and an entry-level career focus; it does not claim internships or employment.

The site is hosted at [nnannadivine.github.io/Professional-Portfolio](https://nnannadivine.github.io/Professional-Portfolio/). The GitHub Actions workflow builds changes pushed to `main` and publishes them to the `gh-pages` branch.

The downloadable CV is at `public/resume.pdf`. Its editable, browser-viewable and printable HTML source is `resume.html`. Keep the HTML and PDF in sync after updating CV content by regenerating the PDF with Chrome:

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
