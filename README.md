# Syed Shayan Ali Shah — Research Portfolio

A complete static website for GitHub Pages. No installation, build step, API key, paid service, or external font is required.

## Upload to GitHub

1. Extract this ZIP.
2. Open your `itscodebakery.github.io` repository.
3. Upload `index.html`, the full `assets` folder, `academic-cv.html`, the `projects` and `evict-studio` folders, and `.nojekyll` into the repository root. Replace the corresponding existing files. Keep the folder structure intact.
4. Commit the extracted files. Do not upload the ZIP itself, and do not place everything inside an extra enclosing folder.
5. If needed, select **Settings → Pages → Deploy from a branch → main → /(root)**.
6. After deployment completes, open your site and refresh it.

The `projects` folder is required: each selected publication now links to its own project portfolio. Keep a backup of the previous website before uploading.

Official GitHub Pages instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Academic profile

- The Education and appointments timeline uses the four supplied institution marks and the profile owner's degree and appointment dates.
- Recent Highlights features PlantCLR, PPTM-IoV, and Beyond Labels. Each title jumps to its citation. Open publication leads directly to the publisher through its DOI.
- Journals lists published articles and manuscripts, with Paper and Code links for each. Manuscript Paper links lead to public research summaries. Conferences lists the two published proceedings papers.
- Below the animated landing page, the horizontal header links to each section. Its Profiles menu contains the academic and contact links, and the CV button downloads the PDF. On narrow screens the section links are available from Menu.

## Edit the content

- `index.html` contains the timeline, highlight cards, citations, and other profile sections.
- `assets/css/publication-list.css` controls the timeline, highlights, and publication layout.
- `assets/css/profile-header.css` styles the horizontal navigation and the profile introduction.
- `assets/images/institutions/` contains the institution marks with transparent backgrounds.
- `projects/*.html` contains the detailed summaries, figures, and links for individual research projects.
- `academic-cv.html` and `assets/Syed_Shayan_Ali_Shah_Academic_CV.pdf` provide the web and downloadable CVs.
- `SOURCES.md` and `ASSET_CREDITS.md` record content and visual sources.

All website assets use relative paths, so the site can run locally or on GitHub Pages.

## Local preview

Open `index.html` directly, or run `python -m http.server 8000` in the extracted folder and visit http://localhost:8000. On Windows, `py -m http.server 8000` may be appropriate.

## Evaluation notes

Results retain their dataset, split, and publication/manuscript context. Project summaries paraphrase source materials; they are not verbatim publisher abstracts. Only published papers appear in Recent Highlights. There are no invented citation counts or publication links. The Beyond Labels metrics follow a coauthor announcement, and the Secure WSN outcome is qualitative because the numerical results were not available in the supplied presentation.

## Validation

The academic profile update was checked in a desktop browser and a phone-width layout. All internal file and fragment links were checked, along with highlight destinations, manuscript status labels, navigation, and CV download controls.

No analytics, tracking, remote rendering dependencies, or contact-form backend are included.
