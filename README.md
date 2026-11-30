# Personal Portfolio — V2

A dependency-free, static professional portfolio built with HTML, CSS and vanilla JavaScript.

## Preview locally

Clone the repository and check out `portfolio-v2`. Open `index.html` directly or serve the folder with `python -m http.server 8000` and visit http://localhost:8000.

## Features

- Responsive navy/cyan design and light theme
- Professional timeline and existing project links
- PingDog legacy project case study
- Browser-local learning milestone checklist; no backend, accounts or analytics
- Keyboard-accessible navigation, skip link and reduced-motion preference

Original image assets are retained. Theme and checklist state use localStorage, with graceful fallback if storage is unavailable. No external CSS or JS dependencies are required.

## Review status

This branch is for review before merging into main. Project runtime claims and external links have not been independently validated. Before release, test mobile and desktop browsers, keyboard navigation, theme persistence, milestones, image rendering and external destinations. Confirm professional content and public contact preferences. No deployment is configured by this change.

## QA checklist

### Source review (2026-11-30)

- [x] Unique HTML IDs and valid same-page anchor targets
- [x] Six learning controls initially disabled until JavaScript initializes
- [x] Focus targets and storage failure feedback implemented
- [x] CSS and JavaScript organized for readability
- [x] Homepage project repository names match the connected account inventory

### Browser verification before release

- [ ] Open homepage at 320, 390, 768 and 1440 px widths; check horizontal overflow
- [ ] Toggle light/dark mode and reload to verify persistence
- [ ] Check and uncheck milestones; confirm count and reload persistence
- [ ] Test menu open/close, Escape, keyboard focus and skip link
- [ ] Disable JavaScript; verify navigation remains visible and milestones disabled
- [ ] Block browser storage; confirm notification and continued in-page operation
- [ ] Verify original project images and case study in a browser
- [ ] Check Chromium, Firefox and Safari/Edge as available

Browser navigation was blocked in the review environment; runtime checks remain pending. Do not treat the draft PR as release-ready.
