# Ashik Khan — Personal Portfolio Website

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS systems, and professional networking with glassmorphism aesthetics, smooth animations, and full dark/light mode support.

![Portfolio Preview](assets/images/profile-placeholder.svg)

---

## Project Overview

This portfolio showcases Ashik Khan's skills, experience, projects, education, and certifications as a Computer Science Graduate and aspiring Software Engineer. The site is optimized for performance, SEO, accessibility, and mobile responsiveness.

**Live Demo:** Deploy to GitHub Pages, Netlify, or Vercel (see [Deployment](#deployment) below).

---

## Features

- **Glassmorphism UI** — Modern frosted-glass cards with soft gradients and subtle shadows
- **Dark / Light Mode** — Toggle with localStorage persistence and system preference detection
- **Typing Animation** — Rotating job titles in the hero section
- **Particle.js Background** — Interactive particle network in the hero
- **AOS Animations** — Smooth scroll-triggered reveal animations
- **Sticky Navigation** — Active section highlighting with animated indicator
- **Scroll Progress Bar** — Visual reading progress at the top
- **Animated Counters** — Statistics in the About section
- **Skill Progress Bars** — Animated proficiency indicators
- **Experience & Education Timelines** — Responsive vertical timeline design
- **Project Cards** — Hover overlay effects with tech stack badges
- **Contact Form** — EmailJS integration (no backend required)
- **Loading Screen** — Branded page load animation
- **Back to Top Button** — Smooth scroll to top
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Print Friendly** — ATS-compatible print stylesheet
- **Lazy Loading** — Optimized image loading
- **Reduced Motion** — Respects `prefers-reduced-motion` accessibility setting

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 (Semantic) |
| Styling | CSS3 (Custom Properties, Flexbox, Grid) |
| Scripting | Vanilla JavaScript (ES6+) |
| Framework | Bootstrap 5.3 |
| Animations | AOS (Animate On Scroll) |
| Particles | Particles.js |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Poppins, Inter) |
| Email | EmailJS |
| Hosting | GitHub Pages / Netlify / Vercel |

---

## Folder Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All custom styles
├── js/
│   └── script.js           # All interactive functionality
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── Ashik_Khan_Resume.pdf  (add your resume here)
│   └── icons/
│       └── favicon.svg
└── README.md
```

---

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Local Setup

1. **Clone or download** the repository:

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
```

2. **Replace placeholder assets:**

   - Profile photo: Replace `assets/images/profile-placeholder.svg` with your photo (e.g., `profile.jpg`) and update the `src` in `index.html`
   - Resume: Add your PDF to `assets/resume/Ashik_Khan_Resume.pdf`
   - Favicon: Replace `assets/icons/favicon.svg` if desired

3. **Configure EmailJS** (for contact form):

   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create an email service and template
   - Update credentials in `js/script.js`:

```javascript
emailjs: {
  publicKey: 'YOUR_PUBLIC_KEY',
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID'
}
```

4. **Run locally:**

```bash
# Option A: Python
python -m http.server 8000

# Option B: Node.js (npx)
npx serve .

# Option C: VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

5. Open `http://localhost:8000` in your browser.

---

## Deployment

### GitHub Pages

1. Push the `portfolio` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Your site will be live at `https://YOUR_USERNAME.github.io/REPO_NAME/`

> **Tip:** If your repo root is the portfolio folder itself, deploy directly. If portfolio is a subfolder, either move files to root or use a `gh-pages` branch.

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Click **Add new site → Import an existing project**
3. Connect your GitHub repository
4. Set **Build command:** (leave empty — static site)
5. Set **Publish directory:** `portfolio` (or `.` if at root)
6. Click **Deploy site**
7. Optional: Add a custom domain under **Domain settings**

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Set **Framework Preset:** Other
5. Set **Root Directory:** `portfolio` (if applicable)
6. Click **Deploy**
7. Optional: Add a custom domain under **Settings → Domains**

---

## Customization Guide

| What to Change | Where |
|----------------|-------|
| Name, titles, bio | `index.html` |
| Colors & theme | `css/style.css` (`:root` variables) |
| Typing animation titles | `js/script.js` (`CONFIG.typing.titles`) |
| Statistics numbers | `index.html` (`data-count` attributes) |
| Skill percentages | `index.html` (`data-width` attributes) |
| EmailJS credentials | `js/script.js` (`CONFIG.emailjs`) |
| SEO meta tags | `index.html` (`<head>` section) |
| Social links | `index.html` (hero, contact, footer) |

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## License

This project is open source and available for personal and portfolio use.

---

## Author

**Ashik Khan**
- Email: ashikkhan25680@gmail.com
- LinkedIn: [linkedin.com/in/nandhini-s](https://www.linkedin.com/in/nandhini-s)
- GitHub: [github.com/Nithu170](https://github.com/Nithu170)

---

Made with HTML, CSS & JavaScript
