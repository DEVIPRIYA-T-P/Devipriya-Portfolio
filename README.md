
# Devipriya T P – Personal Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EC4899?style=for-the-badge&logo=framer&logoColor=white)

A modern, responsive personal developer portfolio website built for **Devipriya T P**, Computer Science and Engineering Student and Aspiring Software Developer at **Sri Sai Ram Institute of Technology, Chennai, Tamil Nadu, India**.

---

## 1. Project Introduction

**Devipriya T P – Personal Portfolio** is a single-page React web application designed to present academic background, technical skills, internships, software projects, hackathon achievements, and contact options in an interactive, recruiter-ready interface.

### Purpose and Objectives

- Showcase real academic credentials, internships, problem-solving milestones, and verified GitHub projects in one structured website.
- Make it easy for recruiters, collaborators, and peers to browse projects, view source repositories, download the actual resume PDF, or reach out directly via email, phone, or social platforms.
- Maintain a clean separation between UI components (`src/components/`) and portfolio content (`src/data/portfolioData.js`) so updates require minimal code changes.

### Design and User Experience

The portfolio uses a dark navy and deep purple theme (`#050714`) layered with vibrant violet, magenta/pink, cyan, and blue gradients, frosted-glass (`glassmorphism`) surfaces, subtle grid textures, animated gradient borders, and scroll-triggered Framer Motion animations. Typography pairs **Space Grotesk** for display headings, **Plus Jakarta Sans** for readable body copy, and **JetBrains Mono** for labels, badges, and code visuals.

---

## 2. Technologies Used

All dependencies and tools listed below are verified from [`package.json`](./package.json), [`vite.config.js`](./vite.config.js), and [`index.html`](./index.html).

| Technology / Library | Version / Source | Purpose in This Project |
| :--- | :--- | :--- |
| **React** (`react`, `react-dom`) | `^19.0.0` | Core frontend library used to build modular, reusable UI components and manage interactive state (active navigation, mobile drawer, typing effect, form validation). |
| **JavaScript (ES Modules)** & **JSX** | `"type": "module"` | Programming language used across all components, hooks, and data modules. |
| **Vite** (`vite`, `@vitejs/plugin-react`) | `^6.1.0` / `^4.3.4` | Fast development server with Hot Module Replacement (HMR) and optimized production bundler (`dist/`). |
| **Tailwind CSS** (`tailwindcss`, `@tailwindcss/vite`) | `^4.0.0` | Utility-first CSS framework integrated via the Vite plugin to build responsive grids, spacing, gradients, and mobile-first layouts. |
| **Custom CSS** (`src/index.css`) | CSS3 | Defines Google font families, custom scrollbar styling, `.glass-card`, `.glass-nav`, `.glow-border`, `.gradient-text`, `.bg-grid-pattern`, and keyframe animations. |
| **Framer Motion** (`framer-motion`) | `^12.0.0` | Powers entrance animations, scroll-triggered reveals (`whileInView`), shared layout transitions (`layoutId="activeNavPill"`), mobile drawer animation (`AnimatePresence`), and 3D hover tilt effects. |
| **Lucide React** (`lucide-react`) | `^0.475.0` | Provides clean SVG icons across navigation, cards, social links, GitHub buttons, contact controls, and achievements. |
| **Google Fonts** | `index.html` | Loads `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono`. |
| **Browser Web APIs** | Built-in | Uses `IntersectionObserver` (active section highlighting), `requestAnimationFrame` (animated counters), `navigator.clipboard` (copy email/phone), and `window.scrollTo` (smooth scrolling). |

---

## 3. Complete Features

Every feature below is implemented in the current codebase:

- **Sticky Responsive Navigation Bar (`Navbar.jsx`)**:
  - Displays the `DTP.` brand logo on the left and links for `Home`, `About`, `Education`, `Skills`, `Experience`, `Projects`, `Achievements`, and `Contact` on the right.
  - Highlights the currently visible section using `IntersectionObserver` (`App.jsx`) and an animated Framer Motion pill (`layoutId="activeNavPill"`).
  - Includes a responsive mobile hamburger button (`xl:hidden`) that toggles an animated dropdown drawer and closes automatically after navigation.
  - Provides direct `Download Resume` links across desktop, tablet (`Resume`), and mobile drawer views.
- **Animated Hero Section (`HeroSection.jsx`)**:
  - Heading `"Hi, I'm Devipriya T P"` with a custom typewriter hook cycling through: *Computer Science & Engineering Student*, *Aspiring Software Developer*, *AI/ML Enthusiast*, and *Problem Solver*.
  - Three animated statistics powered by `AnimatedCounter.jsx` (`9.26` CGPA, `950+` Problems Solved, `1` Hackathon Winner).
  - Two CTA buttons (`Explore My Work` scrolling to `#projects`, and `Let's Connect` scrolling to `#contact`) alongside Hero GitHub and LinkedIn icon links.
  - Interactive 3D-tilting developer prism illustration (`HeroVisual3D`) with mouse parallax, orbital rings, custom SVG geometry, floating badges, and a code snippet preview.
- **About Section (`AboutSection.jsx`)**:
  - Features `"A Little About Me"` narrative card and a Profile Snapshot bento card showing Degree, College, Graduation (`2028`), CGPA (`9.26`), and Location (`Chennai, Tamil Nadu`).
- **Education Timeline (`EducationSection.jsx`)**:
  - Vertical gradient timeline with milestone nodes and glassmorphism cards for:
    - B.E. Computer Science and Engineering — Sri Sai Ram Institute of Technology (`2024–2028`, CGPA: `9.26`)
    - Higher Secondary Education — Bharathi Matric Higher Secondary School (`2024`, `89.5%`)
    - Secondary Education — Jai Hind Matric High School (`2022`, `95.2%`)
- **Skills Section (`SkillsSection.jsx`)**:
  - Categorized into **Programming Languages** (`Python` – Intermediate, `Java` – Intermediate, `C`, `SQL`), **Web Technologies** (`HTML`, `CSS`), and **Professional Skills** (`Problem Solving`, `Time Management`).
  - Uses custom inline SVG technology icons and Lucide icons, displaying proficiency bars only where an explicit level exists (`Python` and `Java` as `Intermediate`).
- **Experience & Internships Section (`ExperienceSection.jsx`)**:
  - Company cards with duration badges, accent top bars, and bullet highlights for **Infosys Springboard** (`AI/ML Intern`, `21 July 2026 – 28 September 2026`, Project: *AI Support Ticket Management Agent*) and **Oasis Infobyte** (`Web Development and Designing Intern`, `5 October 2025 – 15 November 2025`).
- **Project Showcase (`ProjectsSection.jsx`)**:
  - Responsive 3-column grid featuring custom SVG project illustrations, descriptions, verified tech stack badges, clickable card navigation, and independent **View on GitHub** buttons (`e.stopPropagation()`, `target="_blank"`, `rel="noopener noreferrer"`):
    1. **FixIt – AI-Powered Campus Maintenance Reporting System** (`React.js`, `JavaScript`, `MongoDB`, `Gemma 4 AI`) → [`G-MADHUMITHA20/FixIT`](https://github.com/G-MADHUMITHA20/FixIT)
    2. **AI Support Ticket Management Agent – Infosys Springboard** (`React.js`, `Vite`, `Tailwind CSS`, `Python`, `Django`, `Django REST Framework`, `MongoDB`, `Gemini AI`) → [`DEVIPRIYA-T-P/support_ai_agent_new_infosys`](https://github.com/DEVIPRIYA-T-P/support_ai_agent_new_infosys)
    3. **Temperature Converter Web Application** (`HTML`, `CSS`) → [`DEVIPRIYA-T-P/OIBSIP-Level-1-Task-3`](https://github.com/DEVIPRIYA-T-P/OIBSIP-Level-1-Task-3)
- **Achievements Section (`AchievementsSection.jsx`)**:
  - Glowing gradient cards with animated counters and badges for **Hackathon Winner** (`1`), **Innovahack** (`Finalist`), **Smart India Hackathon** (`Round 2`), and **Problem Solving** (`950+` on SkillRack).
- **Contact Section & Form (`ContactSection.jsx`)**:
  - Direct Email (`mailto:devipriyad413@gmail.com`) and Phone (`tel:9363080766`) cards with one-click copy-to-clipboard buttons (`navigator.clipboard.writeText`) and visual checkmark feedback.
  - Location card (`Chennai, Tamil Nadu, India`).
  - Social media icon cards for GitHub, LinkedIn, Instagram, Email, and Phone with CSS hover tooltips and glow effects.
  - `"Get In Touch"` form with required-field validation (`Your Name`, `Your Email`, `Subject`, `Message` min 10 chars) and email regex validation. On valid submission, it honestly informs the user that no backend/email delivery API is configured yet and provides a pre-filled `mailto:` button to open the user's email client with their subject and message.
- **Footer (`Footer.jsx`)**:
  - Displays `"Designed & Built by Devipriya T P"`, `"Turning ideas into meaningful digital experiences."`, social/contact icon links, a smooth **Back to top** button, and dynamic copyright year.
- **Ambient Background (`AmbientBackground.jsx`)**:
  - Fixed backdrop with grid texture, pulsing radial gradient orbs, and floating glowing particles.

---

## 4. Project Structure

```text
Devipriya Portfolio/
├── .vscode/
│   └── launch.json                  # Local VS Code editor/launch configuration
├── public/
│   └── DEVIPRIYA_T_P_RESUME.pdf     # Actual resume PDF served statically at /DEVIPRIYA_T_P_RESUME.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx         # "A Little About Me" bio & Profile Snapshot bento grid
│   │   ├── AchievementsSection.jsx  # Achievement cards with animated counters
│   │   ├── AmbientBackground.jsx    # Grid pattern, glowing gradient orbs, floating particles
│   │   ├── AnimatedCounter.jsx      # Viewport-triggered numeric counter animation
│   │   ├── ContactSection.jsx       # Email/phone cards, copy buttons, social cards & validated form
│   │   ├── EducationSection.jsx     # Vertical academic timeline
│   │   ├── ExperienceSection.jsx    # Internship cards (Infosys Springboard & Oasis Infobyte)
│   │   ├── Footer.jsx               # Footer branding, links, copyright & back-to-top button
│   │   ├── HeroSection.jsx          # Hero heading, typing effect, stats, CTAs & 3D SVG visual
│   │   ├── Navbar.jsx               # Sticky glassmorphism navbar, mobile drawer & resume links
│   │   ├── ProjectsSection.jsx      # Project cards with custom SVG visuals & GitHub links
│   │   ├── SectionHeading.jsx       # Reusable section eyebrow, gradient title & divider
│   │   └── SkillsSection.jsx        # Categorized skill cards with custom SVG & Lucide icons
│   ├── data/
│   │   └── portfolioData.js         # Single source of truth for all personal & portfolio data
│   ├── App.jsx                      # Root layout, IntersectionObserver active section tracking
│   ├── index.css                    # Tailwind CSS v4 import, glassmorphism, gradients & keyframes
│   └── main.jsx                     # React 19 root entry point mounting <App />
├── index.html                       # HTML shell, SEO/OG metadata, Google Fonts & SVG favicon
├── package.json                     # Project metadata, scripts & dependencies
├── package-lock.json                # Locked dependency tree
├── vite.config.js                   # Vite plugins (React + Tailwind v4) & PDF watch ignore rule
└── README.md                        # Project documentation
```

### Key Files Explained

- **`src/data/portfolioData.js`**: Stores `RESUME_PATH`, `RESUME_FILENAME`, `PERSONAL_INFO`, `HERO_STATS`, `EDUCATION_LIST`, `SKILL_CATEGORIES`, `EXPERIENCES`, `PROJECTS`, `ACHIEVEMENTS`, and `NAV_LINKS`. Keeping content separate makes updating details straightforward.
- **`src/App.jsx`**: Composes all page sections inside `<main className="overflow-x-clip">`, renders `AmbientBackground`, `Navbar`, and `Footer`, and runs an `IntersectionObserver` to highlight the active nav item as you scroll.
- **`src/index.css`**: Imports Tailwind CSS v4 (`@import "tailwindcss";`), sets `overflow-x: clip` and `scroll-behavior: smooth` / `scroll-padding-top: 5.5rem` on `html`, and defines reusable utility classes (`.glass-card`, `.glass-nav`, `.glow-border`, `.gradient-text`).
- **`src/main.jsx`**: Mounts `<App />` inside React `<StrictMode>` onto `#root`.
- **`public/DEVIPRIYA_T_P_RESUME.pdf`**: Static PDF asset copied directly to the build root (`dist/DEVIPRIYA_T_P_RESUME.pdf`) by Vite.
- **`vite.config.js`**: Configures `@vitejs/plugin-react`, `@tailwindcss/vite`, and `server.watch.ignored: ['**/public/*.pdf']` to prevent Windows file-lock (`EBUSY`) crashes during dev mode.
- **`index.html`**: Defines page title, meta tags, Google Fonts links, and an inline SVG `DTP` favicon.

---

## 5. How I Developed This Project – Step-by-Step

> **Note on transparency**: The file contents, configurations, and recent verification results reflect the verified implementation in this repository. Where intermediate build order is presented below, it represents a clear, logical reconstruction of how the verified codebase was assembled.

1. **Project Planning and Defining Portfolio Sections** *(Inferred planning step matching implemented sections)*
   - **What was done**: Mapped out the portfolio structure into 8 distinct sections (`Home`, `About`, `Education`, `Skills`, `Experience`, `Projects`, `Achievements`, `Contact`) plus a sticky navbar and footer, ensuring all content stays faithful to actual resume data.
   - **Files involved**: Planned structure reflected in `src/data/portfolioData.js` (`NAV_LINKS`) and `src/App.jsx`.
   - **Why necessary**: Keeps the user journey structured for recruiters and avoids clutter.

2. **Setting Up the Development Environment** *(Verified on Windows)*
   - **What was done**: Verified **Node.js** (`v24.18.0`) and **npm** (`11.16.0`). On Windows PowerShell where script execution policy restricts `npm.ps1`, `npm.cmd` and `npx.cmd` are used to run scripts reliably.
   - **Why necessary**: Node.js and npm are required to install dependencies and run Vite.

3. **Initializing the React and Vite Project** *(Verified)*
   - **What was done**: Created `package.json` (`"type": "module"`, scripts `dev`, `build`, `preview`), `vite.config.js`, `index.html`, and `src/main.jsx`.
   - **Technologies used**: Vite `^6.1.0`, React `^19.0.0`, `@vitejs/plugin-react`.
   - **Why necessary**: Establishes a fast, modern ES-module React build pipeline without heavy boilerplate.

4. **Installing Required Dependencies** *(Verified)*
   - **What was done**: Installed runtime packages (`react`, `react-dom`, `framer-motion`, `lucide-react`) and dev packages (`vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`), generating `package-lock.json`.
   - **Why necessary**: Provides UI rendering, Tailwind CSS v4 compilation, icons, and smooth animations.

5. **Configuring Tailwind CSS and Custom Theme Styling** *(Verified)*
   - **What was done**: Registered `tailwindcss()` in `vite.config.js`, imported Tailwind via `@import "tailwindcss";` in `src/index.css`, loaded Google Fonts in `index.html`, and created `.glass-card`, `.glass-nav`, `.glow-border`, `.gradient-text`, and animation keyframes.
   - **Why necessary**: Gives the portfolio a cohesive dark navy/purple visual identity and responsive utility classes.

6. **Creating Reusable Utility Components** *(Verified)*
   - **What was done**: Built `AmbientBackground.jsx`, `SectionHeading.jsx`, and `AnimatedCounter.jsx`.
   - **Technologies used**: React hooks (`useEffect`, `useRef`, `useState`), Framer Motion (`useInView`, `motion`), `requestAnimationFrame`.
   - **Why necessary**: Avoids duplicating section headers, animated number counters, and background visuals across sections.

7. **Centralizing Portfolio Content in `src/data/portfolioData.js`** *(Verified)*
   - **What was done**: Structured personal details, stats, education, skills, internships, projects, achievements, and navigation links in `src/data/portfolioData.js`.
   - **Why necessary**: Keeps content cleanly separated from presentation components and easy to maintain.

8. **Developing the Navigation Bar and Hero Section** *(Verified)*
   - **What was done**: Built `Navbar.jsx` (sticky bar, `DTP.` logo, active highlight pill, mobile hamburger drawer) and `HeroSection.jsx` (custom `useTypewriter` hook, 3 animated stats, CTA buttons, GitHub/LinkedIn links, and interactive mouse-tilting 3D prism illustration).
   - **Files involved**: `src/components/Navbar.jsx`, `src/components/HeroSection.jsx`, `src/App.jsx`.
   - **Why necessary**: Delivers a strong first impression and effortless navigation across all screen sizes.

9. **Developing About, Education, and Skills Sections** *(Verified)*
   - **What was done**: Implemented `AboutSection.jsx` (bento layout), `EducationSection.jsx` (vertical timeline with milestone icons), and `SkillsSection.jsx` (grouped skill cards with custom SVG tech icons and level bars strictly for `Python` and `Java` `Intermediate`).
   - **Why necessary**: Communicates academic performance, foundational strengths, and technical profile clearly.

10. **Adding Internship and Experience Details** *(Verified)*
    - **What was done**: Built `ExperienceSection.jsx` with structured cards for **Infosys Springboard** and **Oasis Infobyte**, highlighting roles, dates, project title, and responsibilities.
    - **Why necessary**: Highlights practical industry exposure alongside academic studies.

11. **Developing Project Cards and Verifying GitHub Repositories** *(Verified)*
    - **What was done**: Built `ProjectsSection.jsx` with custom SVG illustrations for each project, verified tech stacks (including inspecting the `DEVIPRIYA-T-P/support_ai_agent_new_infosys` repository), clickable cards, and independent `View on GitHub` links (`e.stopPropagation()`).
    - **Why necessary**: Allows visitors to inspect real source code directly without accidental duplicate tab navigation.

12. **Adding Achievements and Awards** *(Verified)*
    - **What was done**: Built `AchievementsSection.jsx` using `AnimatedCounter.jsx`, gradient glow cards, and Lucide icons (`Trophy`, `Sparkles`, `Award`, `Flame`).
    - **Why necessary**: Spotlights hackathon wins, finalist selections, and `950+` SkillRack problem-solving volume.

13. **Creating the Contact Section, Interactive Buttons, and Footer** *(Verified)*
    - **What was done**: Built `ContactSection.jsx` (email/phone cards, `navigator.clipboard` copy buttons, social cards with hover tooltips, validated form with honest static-frontend notice + `mailto:` fallback) and `Footer.jsx` (credits, social links, copyright, and back-to-top button).
    - **Why necessary**: Gives visitors reliable ways to connect without pretending a static site has a backend mail server.

14. **Implementing Resume PDF Download via the `public/` Folder** *(Verified)*
    - **What was done**: Placed `DEVIPRIYA_T_P_RESUME.pdf` inside `public/`, wired `RESUME_PATH` and `RESUME_FILENAME` in `src/data/portfolioData.js`, and connected native `<a href={RESUME_PATH} download={RESUME_FILENAME}>` links in `Navbar.jsx`. Added `server.watch.ignored: ['**/public/*.pdf']` in `vite.config.js` after observing a Windows `EBUSY` file-lock crash during dev server watching.
    - **Why necessary**: Guarantees instant, reliable download of the actual PDF in both development and production builds.

15. **Adding Animations and Responsive Polish** *(Verified)*
    - **What was done**: Configured Framer Motion scroll reveals (`viewport={{ once: true }}`) and responsive Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`) across grids, cards, and navigation.
    - **Why necessary**: Ensures smooth visual motion and clean adaptation from `360px` phones to `1440px` desktops.

16. **Testing Across Desktop, Laptop, Tablet, and Mobile Sizes** *(Verified)*
    - **What was done**: Ran automated headless Google Chrome Playwright checks across `1440x900`, `1280x720`, `768x1024`, `390x844`, and `360x740` viewports, verifying zero console errors, zero failed requests, card alignment, form validation, copy-to-clipboard, CTA scrolling, and resume download.
    - **Why necessary**: Catches real browser layout and interaction issues before deployment.

17. **Fixing Bugs Found During QA** *(Verified)*
    - **What was done**:
      - Fixed mobile horizontal overflow (`scrollWidth > innerWidth`) by applying `overflow-x: clip` to `html, body` (`src/index.css`), `overflow-x-clip` to `<main>` (`src/App.jsx`) and `#home` / `#education`, and tightening mobile floating badge offsets (`right-2 sm:-right-6`, `left-2 sm:-left-6` in `HeroSection.jsx`).
      - Fixed mobile hamburger menu smooth scrolling in `Navbar.jsx` by deferring `window.scrollTo({ top, behavior: 'smooth' })` by `60ms` while closing the Framer Motion drawer.
    - **Why necessary**: Eliminated horizontal scrollbars on `360px`/`390px` screens and ensured mobile navigation scrolls reliably.

18. **Running the Production Build** *(Verified)*
    - **What was done**: Executed `npm.cmd run build` (`vite build`), producing the optimized static bundle inside `dist/` (including `dist/DEVIPRIYA_T_P_RESUME.pdf`).
    - **Why necessary**: Confirms zero build errors and verifies production assets are ready for hosting.

19. **Preparing for GitHub and Vercel Deployment** *(Ready for user upload)*
    - **What was done**: Confirmed the project uses standard Vite static output (`dist/`) compatible with zero-config Vercel deployment and documented setup/deployment instructions in this `README.md`. *(Note: No `.git` repository is initialized in the folder yet; see Deployment below.)*

---

## 6. Installation and Local Setup (Windows PowerShell)

### Prerequisites

- **Node.js** (v18+ recommended; project verified on Node.js `v24.18.0`)
- **npm** (included with Node.js; verified on `11.16.0`)
- **Git** (for cloning from GitHub)

> **Windows PowerShell Tip**: If PowerShell blocks `npm` or `npx` with a `PSSecurityException` execution-policy error (`npm.ps1 cannot be loaded`), use `npm.cmd` and `npx.cmd` instead, as shown below.

### Setup Steps

1. **Clone the repository** *(replace `<your-portfolio-repo>` with your actual GitHub repository name once uploaded)*:
   ```powershell
   git clone https://github.com/DEVIPRIYA-T-P/<your-portfolio-repo>.git
   ```

2. **Navigate to the project directory**:
   ```powershell
   cd <your-portfolio-repo>
   ```

3. **Install dependencies**:
   ```powershell
   npm.cmd install
   ```

4. **Start the development server**:
   ```powershell
   npm.cmd run dev
   ```

5. **Open the local URL in your browser**:
   - Visit `http://localhost:5173/`

6. **Run the production build**:
   ```powershell
   npm.cmd run build
   ```
   To preview the production build locally:
   ```powershell
   npm.cmd run preview
   ```

---

## 7. Resume Download

Your actual resume PDF is stored in the `public/` folder:

```text
public/DEVIPRIYA_T_P_RESUME.pdf
```

### How It Works

1. Vite serves everything inside `public/` directly from the site root (`/`), and copies it into `dist/` during `npm.cmd run build`.
2. In [`src/data/portfolioData.js`](./src/data/portfolioData.js), the resume constants point directly to this file:
   ```js
   export const RESUME_PATH = '/DEVIPRIYA_T_P_RESUME.pdf';
   export const RESUME_FILENAME = 'DEVIPRIYA_T_P_RESUME.pdf';
   ```
3. In [`src/components/Navbar.jsx`](./src/components/Navbar.jsx), the desktop **Download Resume** button, tablet **Resume** button, and mobile drawer **Download Resume** button all render native anchor links:
   ```jsx
   <a href={RESUME_PATH} download={RESUME_FILENAME}>
   ```
4. Clicking any of these triggers a direct browser download of `DEVIPRIYA_T_P_RESUME.pdf` without any intermediate modal or fake link.
5. [`vite.config.js`](./vite.config.js) includes `server.watch.ignored: ['**/public/*.pdf']` so opening or replacing the PDF on Windows does not trigger an `EBUSY` dev-server watcher crash.

---

## 8. Deployment (Vercel)

Because this project builds into static HTML, CSS, JavaScript, and PDF files in `dist/`, it deploys cleanly on **Vercel**:

1. **Initialize Git & Push to GitHub** *(if not already pushed)*:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/DEVIPRIYA-T-P/<your-portfolio-repo>.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Sign in at [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. **Configure Build Settings** *(matches `package.json`)*:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (runs `vite build`)
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
   - **Environment Variables**: None required.
4. **Deploy**:
   - Click **Deploy**. Vercel will build the project and publish a live `.vercel.app` URL.
5. **Verify the Live Website**:
   - Test navigation links, mobile menu, project GitHub buttons, contact validation, and confirm `https://<your-site>.vercel.app/DEVIPRIYA_T_P_RESUME.pdf` downloads properly.

---

## 9. Contact and Social Links

All contact and social links below match [`src/data/portfolioData.js`](./src/data/portfolioData.js):

- **Name**: Devipriya T P
- **Location**: Chennai, Tamil Nadu, India
- **Email**: [devipriyad413@gmail.com](mailto:devipriyad413@gmail.com)
- **Phone**: [9363080766](tel:9363080766)
- **GitHub**: [https://github.com/DEVIPRIYA-T-P](https://github.com/DEVIPRIYA-T-P)
- **LinkedIn**: [https://www.linkedin.com/in/devipriya-t-p-9b7596338](https://www.linkedin.com/in/devipriya-t-p-9b7596338)
- **Instagram**: [https://www.instagram.com/dp_devipriya_thiru?jplx=NmNlZ2twM2t4czVh](https://www.instagram.com/dp_devipriya_thiru?jplx=NmNlZ2twM2t4czVh)

---

## 10. Screenshots

Add screenshots of your live or local portfolio here once captured (for example, stored in a `screenshots/` folder):

- **Desktop Hero & Navigation**: `<!-- Add screenshot: ![Hero Section](./screenshots/hero-desktop.png) -->`
- **About, Education & Skills**: `<!-- Add screenshot: ![Skills & Education](./screenshots/skills-education.png) -->`
- **Projects & Achievements**: `<!-- Add screenshot: ![Projects Showcase](./screenshots/projects.png) -->`
- **Mobile View & Hamburger Drawer**: `<!-- Add screenshot: ![Mobile View](./screenshots/mobile-view.png) -->`

---

## 11. Future Enhancements

Possible future improvements (not yet implemented):

- **Backend / Email Delivery Integration**: Connect the contact form to a service such as Formspree, EmailJS, or a serverless API route so messages can be delivered directly from the browser without opening a local mail client.
- **`.gitignore` File**: Add a `.gitignore` file (`node_modules/`, `dist/`, `.env`) before pushing the repository to GitHub.
- **Custom Domain & Analytics**: Attach a custom domain on Vercel and add privacy-friendly visitor analytics.
- **Project Screenshots / Live Demos**: Add live deployment links and visual screenshots once projects are hosted publicly.

---

## 12. License

No `LICENSE` file is currently included in this repository. A license (such as the MIT License) can be added later as a `LICENSE` file in the root directory before or after publishing to GitHub.

