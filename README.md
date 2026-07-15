# Personal Portfolio Website

A responsive personal portfolio website built with plain HTML, CSS, and JavaScript. The
design leans into a "developer terminal" theme — a fitting frame for a site whose whole
job is to prove you can write good front-end code.

**Live Demo:** _add your deployed link here (GitHub Pages / Vercel / Netlify)_
**Repository:** _add your GitHub repository link here_

## Project Overview

This site showcases a developer's profile, projects, skills, and contact details in a
single-page layout. It was built to satisfy a six-phase project brief covering layout,
content, interactivity, responsiveness, code quality, and documentation.

## Technologies Used

- **HTML5** — semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — custom properties (design tokens), Flexbox, Grid, media queries, transitions
- **JavaScript (ES6, vanilla)** — DOM interactivity, form validation, `IntersectionObserver`
- **Google Fonts** — JetBrains Mono (display/mono) + Inter (body)

No frameworks or build tools are required — open `index.html` in a browser and it works.

## Features

- Sticky header with a "Download CV" call-to-action and a responsive hamburger menu on mobile
- Two-column hero with a typewriter-effect terminal panel and quick stats (years of experience, projects shipped, clients served)
- About section with an expandable "More about me" panel (education, experience, goals, interests) plus a secondary CV download link
- Experience & Education timeline with dated milestones
- Four project cards, each with a summary, bullet highlights, tech tags, and GitHub/live demo links
- Categorized, animated skill bars (Frontend / Tools & Workflow) that fill in when scrolled into view, plus a "currently learning" note
- Testimonials section for social proof
- Contact form with client-side validation (name, email, message) and inline error messages
- Smooth scrolling navigation and a scroll-to-top button
- Fully responsive layout: desktop, tablet, and mobile breakpoints
- Respects `prefers-reduced-motion` for users who disable animation

## Folder Structure

```
Personal-Portfolio/
│
├── index.html
├── style.css
├── script.js
├── resume.pdf                    # downloadable CV linked from the "Download CV" buttons
├── README.md
│
├── images/
│   └── profile-placeholder.svg   # replace with your own photo
│
└── projects/
    ├── project-01.svg            # replace with real screenshots
    ├── project-02.svg
    ├── project-03.svg
    └── project-04.svg
```

## Installation / Running Locally

1. Clone or download this repository.
   ```bash
   git clone <your-repo-url>
   cd Personal-Portfolio
   ```
2. Open `index.html` directly in a browser, **or** serve it locally for a cleaner dev
   experience:
   ```bash
   npx serve .
   ```
3. No build step, no dependencies to install.

## Customizing This Template

- Replace "Alex Rivera" and the placeholder bio, education, and experience in `index.html`
  with your own details.
- Swap `images/profile-placeholder.svg` for a real photo, and the `projects/*.svg` files
  for real project screenshots.
- Update the project cards' titles, descriptions, tech tags, and GitHub/demo links.
- Update the email, phone, LinkedIn, and GitHub links in the Contact section.
- Adjust the skill list and percentages in the Skills section to match your own abilities.
- Replace `resume.pdf` with your own exported CV (same filename keeps every "Download CV" link working).
- Update or remove the placeholder quotes in the Testimonials section.
- Colors, fonts, and spacing are all controlled by CSS custom properties at the top of
  `style.css` (`:root { ... }`) — change them there to re-theme the whole site.

## Screenshots

_Add desktop and mobile screenshots here once the site is deployed, e.g.:_

```
![Desktop view](images/screenshot-desktop.png)
![Mobile view](images/screenshot-mobile.png)
```

## Future Improvements

- Wire the contact form to a real backend or a service like EmailJS
- Add a dark/light theme switcher
- Add project filtering by technology
- Add a downloadable résumé button
- Deploy to GitHub Pages / Vercel / Netlify and link the live URL above

## Author

**Alex Rivera** — replace with your name and links (email, LinkedIn, GitHub, portfolio URL).

---

Built as part of a Personal Portfolio Website project assignment (HTML, CSS, JavaScript,
responsive design, and GitHub documentation practice).