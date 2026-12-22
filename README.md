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

## Before publishing

- **Resume:** No resume file was present in the supplied workspace or portfolio repository. The hero provides a working email link to request it. To add a download, place the approved PDF in `assets/` and add a direct download link in `index.html`.
- **Employee project stack:** The linked `Employee-Management-System` repository currently documents C#, ASP.NET Core Web API, Entity Framework Core and SQL Server. The portfolio reflects that repository rather than listing the Python/SQLite stack, which is not present in the linked project.
- **RecycleVision:** The project is associated with the SmartBridge internship. Its portfolio description is intentionally limited until project details are confirmed.
- Add certificate verification links only after they are available.
- The social links, email address and project links are already set in `index.html`.

## Project files

```text
index.html
style.css
script.js
assets/
  images/
    fake-news-project.png
    sales-dashboard.png
```
