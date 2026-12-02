# Geethanjali Karnakanti — Technical Portfolio

A responsive, dependency-free portfolio built with HTML, CSS and JavaScript.

## Run locally

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or start a local server from the project folder:

   ```powershell
   py -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

No build step or package installation is required.

## Publish with GitHub Pages

1. Create a GitHub repository for the website (for example, `geethanjali-portfolio`).
2. In the VS Code terminal opened at this folder, run:

   ```powershell
   git init
   git add .
   git commit -m "Create technical portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Replace the remote URL with the repository you created.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After GitHub finishes deploying, open the Pages URL shown on that settings page.

For a repository named `YOUR-USERNAME.github.io`, the site is served from the root domain. Other repository names are served under `YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. The site's relative asset links work in either location.

## Personalize before publishing

- Update the contact links in `index.html` if your email address or LinkedIn profile changes.
- CGPA: 9.25.
- Add verified certificate links and certificate images when available.
- Add confirmed internship dates and responsibilities; none are asserted in the current version.
- The Employee Management System project card uses the C#/.NET 8, ASP.NET Core and SQL Server details from its linked public repository. Update the repository and portfolio together if those details change.
- The hero's **Download resume** button is disabled until a real resume is available. Set `RESUME_URL` near the top of `script.js` to the URL or relative path of your actual resume; the button will then become a download link. Leave it as an empty string until then.
- Project screenshots are included only where available in the linked repositories. Add confirmed images in `assets/images/`, then update the corresponding screenshot disclosure in `index.html`.
- Edit section text and skills directly in `index.html`; adjust colors, layout and breakpoints in `style.css`.

## Project structure

```text
technical-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
        ├── fake-news-project.png
        └── sales-dashboard.png
```
