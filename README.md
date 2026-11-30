# Personal Portfolio Website — Salman

> Modern, responsive personal portfolio website featuring smooth full-screen snap navigation, dynamic skills marquee, light/dark mode support, and an interactive authentication & dashboard lab.

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Website-7c5cff?style=for-the-badge&logo=googlechrome&logoColor=white)](https://salmanhafizh.github.io/)
[![GitHub license](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

---

## 📖 Case Study: Problem & Solution

### 1. Background & Problem
As an Application Software Engineering (D3 RPLA) student at Telkom University targeting further studies (Bachelor's degree in Taiwan) and a professional career as a Software Engineer in Japan, presenting a strong, cohesive, and credible personal brand online is essential. The previous portfolio had mixed language conventions and lacked a modern interactive showcase across devices.

### 2. Solutions Implemented
- **Interactive Full-Screen UX**: Implemented a CSS scroll-snap mechanism (`scroll-snap-type: y mandatory`), ensuring each primary section (Hero, About, Skills, Projects, Contact) snaps cleanly into viewport focus.
- **Dual Theme Support (Light / Dark Mode)**: Built a dynamic SVG theme switcher with persistence via `localStorage` and automatic fallback to system preferences (`prefers-color-scheme`).
- **Dynamic Skills Showcase**: Created an infinite pure-CSS marquee slider with edge gradient masks and hover-pause capabilities.
- **Interactive Authentication & Dashboard Lab**: Designed a full-page, client-side authentication system (login, registration, persistent session, personal task tracker, and account settings) using pure native HTML5, CSS3, and modern JavaScript.
- **Strict English Consistency**: Standardized all page content, code documentation, comments, and project UI into clear, professional English.

### 3. Key Results
A lightweight, lightning-fast static web portfolio with zero third-party framework dependencies, fully ready to serve as a verifiable reference for admissions and industry software engineering opportunities.

---

## 🛠️ Tech Stack & Skills

| Category | Technologies & Tools |
| :--- | :--- |
| **Markup & Semantics** | HTML5, Semantic Elements, Open Graph Protocol, SVG Monogram |
| **Styling & Design** | CSS3 (Custom Variables `:root`, Flexbox, CSS Grid, Keyframe Animations, Scroll-Snap) |
| **Scripting & Logic** | Modern JavaScript (ES6+, DOM Manipulation, Web Storage API) |
| **Hosting & CI/CD** | GitHub Pages, Git Version Control |
| **Backend & Tools** | Laravel, Java, RESTful APIs, Git |
| **Specialization** | BNSP Associate Data Scientist, AI Enthusiast |

---

## 🚀 Getting Started Locally

No package managers or external build tools (Node.js/npm) required. Simply follow these steps:

### 1. Clone the Repository
```bash
git clone https://github.com/Salmanhafizh/Salmanhafizh.github.io.git
cd Salmanhafizh.github.io
```

### 2. Open in Browser
- **Option 1 (Direct)**: Double-click `index.html` to open directly in any modern web browser.
- **Option 2 (Local Server via Python)**:
  ```bash
  python -m http.server 8000
  ```
  Then navigate to: `http://localhost:8000`
- **Option 3 (VS Code Live Server)**: Right-click `index.html` and select **Open with Live Server**.

---

## 📁 Project Directory Structure

```text
Salmanhafizh.github.io/
├── asset/
│   └── css/
│       └── style.css            # Global styling, theme variables, marquee animation
├── login-telkom/                # Lab: authentication & dashboard web app
│   ├── index.html               # Sign in & registration forms (split layout)
│   ├── dashboard.html           # Full-page dashboard (overview, tasks, settings)
│   ├── app.js                   # Client-side auth logic, persistent session, helpers
│   ├── dashboard.js             # Task management, activity log, settings logic
│   └── style.css                # Lab-specific styling & responsive dashboard rules
├── GITHUB_PROFILE_README.md     # Template for GitHub profile README (Salmanhafizh/Salmanhafizh)
├── index.html                   # Portfolio landing page
└── README.md                    # Project documentation & study case
```

---

## 📬 Contact & Socials

- **Name**: Salman
- **Role**: Full-Stack Software Engineer & AI Enthusiast
- **Education**: D3 Software Engineering (RPLA), Telkom University
- **Certification**: BNSP Associate Data Scientist
- **LinkedIn**: [Salman Hafizh](https://www.linkedin.com/in/salmanhafizh01)
- **GitHub**: [@salmanhafizh](https://github.com/salmanhafizh)
- **Email**: [hfzslmnhaq2@gmail.com](mailto:hfzslmnhaq2@gmail.com)
- **WhatsApp**: [+62 895-6102-67474](https://wa.me/62895610267474)
- **Instagram**: [@salmn.hfizh](https://instagram.com/salmn.hfizh)
