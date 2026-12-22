# Rahul R. — Professional portfolio

A responsive, static portfolio for wind energy and electrical engineering. The wind illustration is an original conceptual graphic and does not depict a specific site. The site uses only the professional information supplied.

The dark theme includes animated turbine blades, a career and education timeline, a selectable electrical component overview and expandable skill cards. Motion is disabled when the visitor requests reduced motion in their device settings.

## Files

- `index.html` — page content, sections, and contact links
- `resume.html` — editable resume page
- `resume.css` — resume styling and print layout
- `Rahul-R-Resume.pdf` — downloadable resume
- `styles.css` — typography, layouts, and mobile styling
- `theme.css` — dark colors, timeline, component overview and interactive card styling
- `script.js` — mobile navigation and component descriptions
- `assets/wind-study.svg` — editable wind illustration
- `assets/mark.svg` — browser icon

## Preview

Open `index.html` in a current browser. No installation or internet connection is needed for the site itself. Resize the browser to check the mobile layout.

For a local web address, if Python is installed, open a terminal in this folder and run:

```text
python -m http.server 8000
```

Visit `http://localhost:8000`. Press Ctrl+C to stop the server.

## Edit

Edit the text and links in `index.html`. Adjust the dark colors in the `:root` section of `theme.css`. Edit component descriptions in the `components` object in `script.js` and the initial component description in `index.html`. The SVG files can be edited in a text editor or vector editor. Keep the folder structure intact when moving the site. Update the page title and description in the HTML head if the professional details change.

To update your resume, edit `resume.html`, open it in your browser, and select **Print / Save PDF**. Choose **Save as PDF**, then save over `Rahul-R-Resume.pdf` in the website folder. The download button uses that PDF. Update both `index.html` and `resume.html` when changing experience or education.

## Publish

Upload the contents of this folder to any static website host. Include the resume HTML, CSS and PDF along with the other website files and the `assets` folder.

For GitHub Pages, create a repository, upload these files to its root, then open Settings → Pages. Select deployment from a branch, choose the branch containing the files and its root folder, and save. Open the URL shown by GitHub once deployment finishes.

For a static host with drag-and-drop deployment, upload the folder containing `index.html` and follow the host's deployment prompt. Check the published URL on desktop and mobile, and verify the email and LinkedIn links.

## Privacy

No confidential site names, project locations, personal photos, or fabricated dates and metrics are included. The email address and LinkedIn profile are public on the page. Review them before publishing.
