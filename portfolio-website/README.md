# Portfolio Website

Personal portfolio of Jitta Rohith Reddy, built with HTML, CSS and JavaScript (no frameworks or build step).

## Features
- Light and dark theme toggle (remembers your choice)
- Responsive layout for phones, tablets and desktops
- Sections: About, Skills, Projects, Education, Internship and certifications, Contact
- Contact form that saves messages to a Google Form (Google Sheets)

## Project structure
```
portfolio-website/
├── index.html   # page content
├── style.css    # styles and themes
├── script.js    # theme toggle, contact form, menu highlight
├── profile.jpg  # your photo (add this file)
└── README.md
```

## Run locally
Open `index.html` in a browser. No installation is needed.

## Deploy with GitHub Pages
1. Create a new repository on GitHub and upload these files.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
4. After a minute your site is live at `https://<your-username>.github.io/<repository-name>/`.

## Customise
- Add your photo as `profile.jpg` next to `index.html` (if the file is missing, the photo is simply hidden).
- Point each project's "View on GitHub" button to its own repository in `index.html`.
- Set `GFORM_URL` and the three `ENTRY` values in `script.js` to connect your Google Form.
- Change colours in the `:root` variables at the top of `style.css`.
