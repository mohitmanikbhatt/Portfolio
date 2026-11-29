# Mohit Manik Bhatt — Personal Portfolio

Personal portfolio website for **Mohit Manik Bhatt** (`MCA Student | Web Developer`, Haldwani, Uttarakhand), inspired by architectural Swiss editorial design, Wake/Dream atmosphere duality, and a custom pure-JavaScript 3D refractive crystal engine.

**Live Site:** [https://mohitmanikbhatt.github.io/Portfolio/](https://mohitmanikbhatt.github.io/Portfolio/)

---

## Tech Stack

- **HTML5** — Semantic structure (`index.html` and print-ready `assets/resume.html`)
- **CSS3** — Custom properties, Swiss gridlines, responsive layout, Wake/Dream themes, and GPU-accelerated transitions (`style.css`)
- **Vanilla JavaScript** — Pure-JS 3D Canvas crystal projection, scroll orchestration, custom cursor, and UI controls (`script.js`)
- **Fonts** — Google Fonts (`Inter Tight`, `Instrument Serif`, `DM Mono`)
- **Zero frameworks, zero CSS libraries, and zero build steps** — runs directly by opening `index.html` in a browser.

---

## Key Features & Animations

- **Entry Gate (`#entry-gate`):** Full-screen `[ ENTER ]` overlay that dismisses on click or automatically transitions into the Hero.
- **Persistent 3D Refractive Crystal (`#crystal-canvas`):** Pure-JS 3D faceted hexagonal crystal with depth-sorted triangular faces, directional shading, and 8 orbiting 3D shards that steer with the cursor and drift across sections on scroll.
- **Wake & Dream Atmosphere Modes:**
  - Smooth scroll-driven transition from warm stone (`#f3f1ec`) in Wake sections into midnight obsidian (`#0b0b0e`) in `(04)` and `(05)`, returning to warm stone in `(06) CONTACT`.
  - Persistent bottom `WAKE | DREAM` pill switch (`#wake-dream-switch`) and an interactive **Dream Archive** overlay (`#dream-modal`) with a live starfield canvas (`#dream-bg-canvas`).
- **Numbered Editorial Sections `(01)`–`(06)`:**
  - **Hero:** Centered 3D crystal, orbiting SVG circular text ring, `HOLD TO DREAM` trigger, giant horizontal marquee, and resume/contact links.
  - **`(01) ABOUT`:** Editorial statement, career objective, and animated count-up stats (`9.38` MCA CGPA, `70.81%` B.Sc. score, `4` academic projects).
  - **`(02) SKILLS & DISCIPLINES`:** 6 hairline-bordered rows with scroll-linked center-viewport focus highlighting (`.is-focused`).
  - **`(03) SELECTED PROJECTS`:** Sticky horizontal scroll-driven project showcase (`01 / 04` counter), `All` / `Full-Stack` / `AI & ML` filter pills, Prev/Next navigation buttons, and a `mix-blend-mode: difference` **`OPEN`** cursor badge (stacks vertically on mobile).
  - **`(04) INTERNSHIPS & DREAM ARCHIVE` & `(05) EDUCATION & ACHIEVEMENTS`:** Asymmetric 2-column Swiss rows with blur-to-sharp reveals (`reveal-blur`) and a `9.38` MCA CGPA centerpiece.
  - **`(06) CONTACT`:** Stacked `SAY HELLO.` display heading, one-click email copy (`mohitmbhatt22@gmail.com`), social/profile links, and a `mailto:` inquiry form.
- **Print-Ready Resume (`assets/resume.html`):** Dedicated resume page with a **Print / Save as PDF** toolbar button (hidden automatically when printing).
- **Accessibility & Responsiveness:** Supports `prefers-reduced-motion`, keyboard navigation (`ESC` closes drawers/modals), and disables heavy pointer/horizontal-track behaviors on mobile viewports.

---

## Project Structure

```text
mohit-portfolio/
├── index.html          # Main portfolio markup & Dream Archive modal
├── style.css           # Wake/Dream design tokens, Swiss gridlines, animations
├── script.js           # 3D crystal engine, scroll choreography, UI interactions
├── assets/
│   ├── favicon.svg     # Custom MMB SVG favicon
│   └── resume.html     # Print / Save-as-PDF formatted resume
├── .gitignore          # OS/editor ignore rules
└── README.md           # Project documentation
```

---

## Running Locally

1. **Direct Browser Open:** Double-click `index.html` (or open it in any modern browser).
2. **Optional Local HTTP Server:**
   ```powershell
   cd "C:\Users\Mohit Manik Bhatt\.gemini\antigravity\scratch\mohit-portfolio"
   python -m http.server 8765
   ```
   Then visit `http://127.0.0.1:8765/index.html`.

---

## Customizing Motion & Appearance

- **CSS Variables (`style.css` `:root`):**
  - `--bg-wake`, `--bg-dream`, `--ink-wake`, `--ink-dream`, `--accent-dream`, `--accent-wake`
  - `--anim-reveal` (scroll reveal duration)
  - `--marquee-speed` (hero marquee loop speed)
  - `--orbit-speed` (hero circular SVG text rotation speed)
- **JavaScript Config (`script.js` `MOTION_CONFIG`):**
  - `entryAutoDismissMs` — auto-dismiss delay for the `[ ENTER ]` curtain
  - `crystal` (`fov`, `baseSize`, `rotSpeedY`, `rotSpeedX`, `mouseSteer`, `shardCount`)
  - `cursorLerp` — custom cursor trailing smoothness
  - `counterDurationMs` — count-up animation duration

---

## Deploying Updates to GitHub Pages

```powershell
git add .
git commit -m "Update portfolio"
git push origin main
```

Make sure **Settings → Pages** in the `Portfolio` repository is set to **Deploy from a branch** → **`main`** / **`/ (root)`**.

---

## Contact

- **Email:** `mohitmbhatt22@gmail.com`
- **GitHub:** [github.com/mohitmanikbhatt](https://github.com/mohitmanikbhatt)
- **LinkedIn:** [linkedin.com/in/mohitmanikbhatt](https://linkedin.com/in/mohitmanikbhatt)
- **MY Bharat:** [web.mybharat.gov.in/youth-publicprofile/details/mohitmanikbhatt](https://web.mybharat.gov.in/youth-publicprofile/details/mohitmanikbhatt)
