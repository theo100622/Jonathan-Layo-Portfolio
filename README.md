# Jonathan Layo Portfolio

A responsive, eight-page personal portfolio built with HTML, CSS, and vanilla JavaScript.

## Features

- White and royal-blue themes with saved light/dark preferences
- Desktop collapsible sidebar and mobile navigation drawer
- Active navigation and back-to-top control
- Centralized content in `assets/js/data.js`
- Professional landing page with clear availability, portfolio highlights, and calls to action
- Technical skills, education, a real portfolio case study, and certificate galleries
- Responsive project and certificate galleries
- Accessible modal previews and keyboard Escape support
- Contact form validation with a prefilled email-app workflow and optional HTTP endpoint
- Reduced-motion support and visible keyboard focus styles

## Folder Structure

```text
Jonathan-Layo-Portfolio/
|-- index.html
|-- about.html
|-- skills.html
|-- projects.html
|-- education.html
|-- certificates.html
|-- experience.html
|-- contact.html
|-- README.md
|-- assets/
|   |-- css/
|   |-- js/
|   |-- images/
|   `-- documents/
```

## Run Locally

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already available.
3. Right-click `index.html` and select **Open with Live Server**.
4. Visit the local address shown by Live Server.

You may also open `index.html` directly, although Live Server is recommended for consistent relative-path behavior.

## Update the Website

Most portfolio content is stored in `assets/js/data.js`.

- Personal and contact details: edit `personal` and `social`.
- Introduction and philosophy: edit `introduction` and `philosophy`.
- About Me content: edit `about`.
- Technical skills: edit or add entries in `skills`.
- Education: edit or add entries in `education`.
- Projects: add objects to `projects`.
- Certificates: add objects to `certificates`.
- Experience: add objects to `experience`.

Keep relative paths without a leading `/`, for example:

```js
profileImage: "assets/images/profile/profile.jpg"
resumeFile: "assets/documents/Jonathan-Layo-Resume.pdf"
```

## Change the Profile Picture

Place the image in `assets/images/profile/` and update `personal.profileImage` in `assets/js/data.js`.

## Add Projects

Add a project object to `data.projects`, for example:

```js
{
  title: "Project Title",
  description: "Short summary",
  detailedDescription: "Full project description",
  technologies: ["HTML", "CSS", "JavaScript"],
  category: "Web Development",
  completionDate: "2026",
  thumbnail: "assets/images/projects/project.jpg",
  thumbnailAlt: "Describe the project thumbnail",
  github: "",
  liveDemo: ""
}
```

The category must match one of the project filter categories. Leave repository or live-demo values empty to omit those links.

For a design gallery, add a `gallery` array with a `title`, `image`, and `alt` for each artwork. An optional `preview` points to a smaller image for the gallery. To offer a PDF, add a `pdf` object with `title`, `file`, and `description`. Add a `gallery` array inside that object to show artwork from the PDF beside its links.

## Add Certificates

Add an object to `certificates` with `title`, `issuer`, `dateIssued`, `category`, `description`, `image`, `credentialUrl`, and optional `downloadFile`.

Use category names such as:

- Professional Certifications
- Academic Achievements
- Seminars and Workshops
- Training Programs
- Awards and Recognition

## Upload a Resume

Place a PDF in `assets/documents/` and set `personal.resumeFile` to its relative path. The page preview and download behavior then become available.

Until this file is configured, the home-page resume control is shown as unavailable.

## Configure the Contact Form

The form is intentionally not configured by default. Set the form's `data-endpoint` attribute in `contact.html` to a Formspree endpoint or other accepted HTTP endpoint.

Example:

```html
<form id="contact-form" data-endpoint="https://formspree.io/f/example">
```

Do not place private API keys or secrets in JavaScript or HTML.

Without an endpoint, the form validates the message and opens the visitor's email application with the subject, message, name, and reply address prefilled.

## Customize Colors

Edit the CSS variables at the top of `assets/css/style.css`. Both light and dark variables can be changed there.

## Publish to GitHub Pages

1. Create a GitHub repository.
2. Upload all project files.
3. Open repository **Settings**.
4. Open **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the main branch and `/ (root)` folder.
7. Save and wait for deployment.

If the project folder is the repository root, links and assets work as relative paths.

## Troubleshooting

- If images do not load, verify capitalization and the relative path.
- If Live Server caching is stale, perform a hard refresh.
- If icons do not appear, confirm internet access for the Lucide CDN.
- If the contact form reports an error, check the endpoint and browser network console.
- If the resume is disabled, confirm that `personal.resumeFile` contains a valid PDF path.

## Testing Checklist

- [Performed] Created all eight HTML pages and shared sidebar shell.
- [Performed] Checked JavaScript syntax with Node.js.
- [Performed] Verified local HTTP response for all pages.
- [Performed] Verified empty project, certificate, and experience states.
- [Requires browser verification] Sidebar collapse and mobile drawer behavior.
- [Requires browser verification] Theme persistence and system preference behavior.
- [Requires browser verification] Responsive layouts at 360, 480, 768, 1024, 1440, and 1920 px.
- [Requires browser verification] Modal, filter, focus, and Escape-key behavior.
- [Requires content] Project filtering and detail modals with real project data.
- [Requires content] Certificate filtering and viewer with uploaded certificates.
- [Requires external configuration] Contact form confirmed submission through an email service.
- [Requires PDF upload] Resume preview and download.
