<div align="center">

# MOHIT MANIK BHATT — PORTFOLIO

**MCA Student & Web Developer** · *Full-Stack Web Applications & Machine Learning Systems*

[![Live Site](https://img.shields.io/badge/Live%20Portfolio-mohitmanikbhatt.github.io%2FPortfolio-141416?style=for-the-badge&logo=githubpages&logoColor=white)](https://mohitmanikbhatt.github.io/Portfolio/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](style.css)
[![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=141416)](script.js)

[Explore Live Site](https://mohitmanikbhatt.github.io/Portfolio/) &bull; [Resume](assets/resume.html) &bull; [GitHub](https://github.com/mohitmanikbhatt) &bull; [LinkedIn](https://linkedin.com/in/mohitmanikbhatt)

</div>

---

## Overview

An editorial, interactive personal portfolio built with **plain HTML, CSS, and vanilla JavaScript** — zero frameworks, zero CSS libraries, and zero build tools.

Designed around **Wake / Dream** atmospheric duality, full-height Swiss gridlines, and a **pure-JavaScript 3D refractive crystal engine** that drifts and shifts across sections as you scroll.

---

## Visual & Interactive Highlights

| Feature | Description |
| :--- | :--- |
| **3D Crystal Companion** | Pure-JS 3D faceted hexagonal crystal with depth-sorted faces, directional shading, and 8 orbiting 3D shards (`#crystal-canvas`). |
| **Wake / Dream Duality** | Scroll-driven shift between warm stone (`#f3f1ec`) and obsidian (`#0b0b0e`), plus a persistent bottom `WAKE \| DREAM` pill switch. |
| **Dream Archive (`#dream-modal`)** | Full-screen 3D starfield constellation modal featuring projects and credentials (`ESC` to exit). |
| **Scroll-Focused Skills `(02)`** | Hairline-bordered discipline rows that illuminate and expand when centered in the viewport. |
| **Horizontal Projects Track `(03)`** | Sticky horizontal showcase with live `01 / 04` counter, category filters (`All`, `Full-Stack`, `AI & ML`), and Prev/Next controls. |
| **Difference-Blend `OPEN` Cursor** | Custom cursor that expands into an inverted `OPEN` badge over project previews (disabled on touch devices). |
| **Print-Ready Resume** | Dedicated [assets/resume.html](assets/resume.html) page with a built-in **Print / Save as PDF** toolbar. |
| **Accessible Motion** | Full `prefers-reduced-motion` support, keyboard navigation, and responsive vertical stacking on mobile. |

---

## Featured Projects

| # | Project | Focus | Stack |
| :---: | :--- | :--- | :--- |
| **01** | **Ryde** | Full-Stack Online Car Rental System | `HTML` · `CSS` · `JavaScript` · `PHP` · `MySQL` |
| **02** | **Predictive Maintenance for Manufacturing** | Equipment Failure Prediction & Dashboard | `Python` · `TensorFlow` · `FastAPI` · `React.js` · `MySQL` |
| **03** | **Amrapali University AI Campus Assistant** | RAG Chatbot with Domicile Fee Logic | `Python` · `Streamlit` · `ChromaDB` · `Sentence Transformers` · `Groq / Gemini` |
| **04** | **AI Brand Voice Generator** | On-Brand GenAI Marketing Content App | `Python` · `Google Gemini` · `LangChain` |

---

## Project Structure

```text
Portfolio/
├── index.html          # Main portfolio layout & Dream Archive modal
├── style.css           # Wake/Dream tokens, Swiss gridlines, responsive styles
├── script.js           # 3D crystal renderer, scroll choreography, UI controls
├── assets/
│   ├── favicon.svg     # Custom MMB SVG favicon
│   └── resume.html     # Print / Save-as-PDF resume view
├── .gitignore
└── README.md
```

---

## Run Locally

Clone the repository and open `index.html` directly in your browser:

```bash
git clone https://github.com/mohitmanikbhatt/Portfolio.git
cd Portfolio
```

Or run a quick local static server:

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765` in your browser.

---

<details>
<summary><strong>Customize Colors, Timing & 3D Crystal Settings</strong></summary>

- **CSS Variables (`style.css` `:root`):**
  - Theme colors: `--bg-wake`, `--bg-dream`, `--ink-wake`, `--ink-dream`, `--accent-dream`, `--accent-wake`
  - Animation timing: `--anim-reveal`, `--marquee-speed`, `--orbit-speed`
- **JavaScript Config (`script.js` `MOTION_CONFIG`):**
  - `entryAutoDismissMs` — auto-dismiss timing for the `[ ENTER ]` gate
  - `crystal` — `fov`, `baseSize`, `rotSpeedY`, `rotSpeedX`, `mouseSteer`, `shardCount`
  - `cursorLerp` — cursor smoothing factor
  - `counterDurationMs` — animated counter duration

</details>

---

## Connect

- **Portfolio:** [mohitmanikbhatt.github.io/Portfolio](https://mohitmanikbhatt.github.io/Portfolio/)
- **Email:** [mohitmbhatt22@gmail.com](mailto:mohitmbhatt22@gmail.com)
- **GitHub:** [github.com/mohitmanikbhatt](https://github.com/mohitmanikbhatt)
- **LinkedIn:** [linkedin.com/in/mohitmanikbhatt](https://linkedin.com/in/mohitmanikbhatt)
- **MY Bharat:** [web.mybharat.gov.in/youth-publicprofile/details/mohitmanikbhatt](https://web.mybharat.gov.in/youth-publicprofile/details/mohitmanikbhatt)
