# Ramila Jean Carungay · Modern Workspace

A static student portfolio built with HTML, CSS, and vanilla JavaScript. The workspace includes an icon rail, a collapsible sidebar, a mobile navigation drawer, global search, and four reusable collections. It starts in dark mode and stores theme, desktop sidebar, and collection view preferences in the browser.

## Run locally

From the workspace root, serve the site over HTTP with Python 3.10 or newer.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. You can also open `index.html` directly for a quick check. Use HTTP to test PDF previews, downloads, deep links, and preferences consistently.

## Edit Ramila’s profile

Edit `assets/js/config.js` for the introduction, personal interests, academic goals, career aspirations, contact message, and profile and resume paths.

- Put an approved original photo in `assets/images/ramila/profile/` and set `profileImage` to its path, such as `assets/images/ramila/profile/portrait.jpg`. The workspace uses the neutral placeholder while the photo is unavailable.
- Put the approved resume PDF in `assets/documents/ramila/resume/` and set `resumeFile` to its path.
- Set `approved: true` and enter the corresponding public `value` for a contact method only after Ramila approves publication. Keep other values empty because configuration ships to browsers. Use a direct Facebook profile URL, such as `https://www.facebook.com/profile.php?id=PUBLIC_PROFILE_ID` with the real numeric ID, or a public profile username URL. Approved social links open in a new tab.

## Maintain collections

Edit the arrays in `assets/js/data.js`. Each record needs a unique lowercase `id` within its array, such as `chapter-2`, and a `title`. Include confirmed details and omit fields you do not have. Use `YYYY-MM-DD` for exact dates. The collection derives its filters and counts from the records in the relevant array.

| Array | Optional fields |
| --- | --- |
| `education` | `level`, `academicYear`, `course`, `yearLevel`, `status`, `description`. Keep entries in reverse chronological order. |
| `skills` | `category`, `description`. Use a heading such as Web Development or Database Management when it describes confirmed skills. |
| `projects` | `category`, `description`, `date`, `thumbnail`, `technologies`, `screenshots`, `documentation`, `github`, `live`. |
| `reports` | `subject`, `chapter`, `academicYear`, `semester`, `description`, `date`, `thumbnail`, `file`. |
| `activities` | `category`, `subject`, `academicYear`, `semester`, `description`, `date`, `thumbnail`, `file`. |
| `certificates` | `category`, `issuer`, `date`, `description`, `thumbnail`, `file`, `credential`. Use the original image or PDF for `file`. |
| `experience` | `category`, `organization`, `location`, `date`, `description`, `status`. |

- For a project, put images in `assets/images/ramila/projects/`. Set `thumbnail` to an image path. Use an array of technology names and an array of screenshots, each specified as a path or an object with `path` and `alt`. Documentation can link to an approved local file or an HTTPS URL. Use HTTPS for GitHub, live demos, and credential links.
- For reports and activities, put PDF, DOCX, PPTX, or image files in `assets/documents/ramila/reports/` or `assets/documents/ramila/activities/`. Set each record’s `file` to its path. The site shows native PDF and image previews where supported and offers downloads.
- For certificates, place approved PDFs in `assets/documents/ramila/certificates/` and original images in `assets/images/ramila/certificates/`. Use `issuer` for the issuing organization and `category` for the collection filter.
- Use forward slashes and exact filename casing for assets. Keep only reviewed public files inside the two `ramila` asset folders. Check visible content, metadata, and links for student IDs, private contact details, grades, and other personal information before adding a file.

## Prepare a GitHub Pages deployment

This workspace contains files from another student’s portfolio. Keep the source workspace and its existing Git history local when preparing Ramila’s site. Export the static runtime to a fresh folder and review the exported contents before publishing.

```powershell
python export-site.py site-export --base-path /ramila-portfolio/
```

Use the actual repository name in `--base-path` for a project site. Use `/` for a root site or a custom domain. This option lets the custom 404 load the workspace when reached from a nested URL. The export copies the active site and the reviewed assets under `assets/images/ramila/` and `assets/documents/ramila/`.

When you are ready to publish, copy the **contents** of the export into a dedicated repository, including `.nojekyll`. In that repository’s **Settings → Pages**, select **Deploy from a branch**, choose the branch and root folder, and save. Open the resulting Pages URL and verify navigation, search, file paths, and the custom 404. To rebuild, supply a new export directory. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ? [Custom 404 guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

Inter, Plus Jakarta Sans, Lucide interface icons, and Feather social icons are bundled locally. Their licenses are in `assets/fonts/` and `assets/js/`.

## Verification

- Chromium covered all pages, navigation, responsive layouts from 320px through 1920px, sidebar and theme persistence, keyboard and focus behavior, search, and collection controls. Firefox and WebKit passed cross-browser smoke checks.
- Chromium axe checks reported zero automated WCAG A/AA findings for the pages in both themes and the sampled dialogs. Keyboard checks also covered skip navigation, result selection, preview focus return, and Escape.
- Temporary fixtures verified project previews, certificate image and PDF support, and downloads for PDF, DOCX, and PPTX. The fixture files and records were kept outside the workspace.
- The export passed local tests at a project subpath, including a nested custom 404. Live GitHub Pages hosting, physical mobile devices, and Ramila's missing files remain unverified.

## Content to supply

- Ramila’s original profile photograph and approved resume PDF.
- Confirmed skills, projects, chapter reports, activities, certificates, and experience.
- Personal interests, academic goals, and career aspirations.
- A direct, publication-approved Facebook profile URL and any other public contact methods.

The existing portrait matches the previous portfolio’s portrait. The PDF named as Ramila’s lab activity contains a certificate issued to the previous portfolio owner. The existing files were preserved in the workspace and excluded from Ramila’s site and export.
