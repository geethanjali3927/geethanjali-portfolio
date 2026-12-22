# Karnakanti Geethanjali — AI/ML Portfolio

A responsive, dependency-free portfolio built with semantic HTML, CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or start a local server from this folder:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`. No build step or package installation is required.

## Deploy with GitHub Pages

1. Push this folder to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/(root)`, then save.
5. Open the published URL shown on the Pages settings screen.

## Deploy with Vercel

1. Push the portfolio folder to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave the framework preset as **Other**; no build command or output directory is needed for this static site.
4. Deploy. Vercel will provide the public URL.

## Portfolio content and assets

- The resume PDF is served from `assets/Geethanjali_Karnakanti_Resume.pdf`; the hero has separate view and download actions.
- RecycleVision details summarize the public repository README: YOLO detection, EfficientNet classification, 11 NexTech14 classes mapped to waste streams, confidence/contamination rules, and a Streamlit interface. No personal project contribution or model score is claimed beyond the supplied internship association.
- Certificate links are not displayed until verification URLs are provided.
- Profile, email and repository links are set in `index.html`.

## Publish updates to the existing GitHub repository

From this folder, run:

```powershell
git status
git add index.html style.css script.js README.md assets geethanjali-portfolio.zip
git commit -m "Enhance portfolio design and interactions"
git push origin main
```

The existing GitHub Pages project URL remains:
`https://geethanjali3927.github.io/geethanjali-portfolio/`

After pushing, check **Actions** in GitHub for the Pages deployment, then open the URL above. A published update can take a short time to appear; hard-refresh the page if your browser shows a cached version.

## Project files

```text
index.html
style.css
script.js
assets/
  favicon.svg
  Geethanjali_Karnakanti_Resume.pdf
  images/
    fake-news-project.png
    sales-dashboard.png
```
