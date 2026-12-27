# AttendX | Landing Page

<p align="center">
  <img src="static/img/logo.png" alt="AttendX logo" width="90">
</p>

<p align="center">
  <strong>Less Roll Call. More Learning.</strong><br>
  The public-facing website for AttendX.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Flask-000000?logo=flask&logoColor=white" alt="Flask">
  <img src="https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white" alt="Vercel">
</p>

<p align="center">
  <a href="https://attend-x-landing-page-two.vercel.app/">🌐 Explore the Website</a> ·
  <a href="https://attend-main.streamlit.app/">🚀 Launch AttendX</a> ·
  <a href="https://github.com/shyamalchoudhury/attendX">Main Application Repository</a>
</p>

## 📖 About

This repository contains the landing website for **AttendX**, a classroom attendance application. I built it as the introduction to the project, so visitors can understand its purpose, explore the teacher and student experiences, and launch the application without having to read its technical documentation first.

The website combines a responsive single-page design, interactive animations and visual walkthroughs of the application. It is rendered using Flask and built with HTML, CSS and vanilla JavaScript.

> The landing website is a showcase, not the attendance application itself. Technical details of the biometric recognition system, database and attendance workflows are documented in the [main AttendX repository](https://github.com/shyamalchoudhury/attendX).

## 🧭 Website sections

| Section | What visitors can explore |
| --- | --- |
| **Navigation bar** | Quick links to Home, Features, Journey and Tech Stack, with an application launch button. |
| **Hero section** | The main introduction, animated welcome badge, floating application previews and calls to action. |
| **Innovative Features** | Interactive cards illustrating face analysis, voice identification and QR-driven enrollment. |
| **Teacher's Journey** | A six-step visual walkthrough of the teacher experience, using screenshots from the application. |
| **Tech Stack** | A concise overview of the technologies powering AttendX. |
| **Student's Journey** | Three visual steps introducing enrollment, biometric registration and the student dashboard. |
| **Call to action** | A direct link to open the attendance application. |
| **Footer** | Project branding, navigation links and developer information. |

## ✨ Interactive design

I wanted the landing page to give visitors a small preview of the experience rather than simply present a list of features.

| Interaction | Implementation |
| --- | --- |
| **Animated welcome badge** | Gradient border, glow, pulse and floating effects using CSS keyframes. |
| **Brand animation** | The AttendX wordmark includes an animated **X** on hover. |
| **Water ripple effect** | JavaScript generates temporary ripples in the hero section in response to pointer movement and clicks. |
| **Camera scan** | Clicking the camera icon triggers a simulated flash and full-page scanning beam. |
| **Voice recording preview** | Clicking the microphone icon activates an animated waveform and recording indicator for five seconds. |
| **QR code animation** | Clicking the QR icon plays a short visual generation effect. |
| **Scroll reveal** | The Intersection Observer API reveals feature cards and workflow steps as they approach the viewport. |
| **Page loader** | A custom SVG blade rotates and exits to reveal the page after loading. |

**Note:** The camera, microphone and QR interactions on this website are visual simulations. They do not collect photos or recordings, identify people or generate enrollment codes. Actual attendance operations take place in the separate Streamlit application.

## 🎨 UI and visual design

- Sticky navigation with a dark background and prominent launch button.
- Large display typography using **Climate Crisis**, paired with **Outfit** for body text.
- A color palette built around CSS custom properties, including indigo and pink accents.
- Feature-card grids, image previews and alternating workflow layouts.
- Responsive CSS media queries at 1200px, 1024px, 768px and 480px.
- Reduced-motion handling for several animations and effects, along with accessible labels for interactive feature buttons.

## 🛠️ Technology stack

| Technology | Role |
| --- | --- |
| HTML5 | Page structure, sections and SVG illustrations |
| CSS3 | Layout, responsive design, typography, transitions and animation |
| JavaScript | Event handling, interactive effects, scroll reveals and loading state |
| Flask | HTTP server and rendering of the homepage |
| Jinja templates | Resolving static stylesheet, image and script URLs |
| Google Fonts | Climate Crisis and Outfit typefaces |
| Vercel | Web hosting and deployment |

The landing page does not need the main application's machine-learning dependencies or Supabase credentials.

## 🏗️ Frontend architecture

```mermaid
flowchart LR
    A["Visitor"] --> B["Flask home route /"]
    B --> C["Jinja HTML template"]
    C --> D["CSS styling & animations"]
    C --> E["JavaScript interactions"]
    C --> F["Logo & demo screenshots"]
    C --> G["Launch AttendX"]
    G --> H["Separate Streamlit application"]
```

## 📁 Repository structure

```text
AttendX-landing-page/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── img/
        ├── logo.png
        └── demo/
            ├── snap-landing.png
            ├── snap-teacher.png
            ├── snap-student.png
            ├── snap-teacher-flow-1-login.png
            ├── snap-teacher-flow-2-dashboard.png
            ├── snap-teacher-flow-3-create-course.png
            ├── snap-teacher-flow-4-share-qr-or-link.png
            ├── snap-teacher-flow-5-see-stored-records.png
            ├── snap-teacher-flow-5.1-voice-attendance.png
            ├── snap-teacher-flow-5.2-photo-attendance.png
            ├── snap-student-flow1-login.png
            ├── snap-student-flow2-enroll.png
            └── snap-student-flow3-dashboard.png
```

### Key files

- [`app.py`](app.py): serves the homepage using Flask.
- [`templates/index.html`](templates/index.html): contains the page layout, workflow content and SVG feature icons.
- [`static/css/style.css`](static/css/style.css): contains responsive styling and animation definitions.
- [`static/js/script.js`](static/js/script.js): controls the interactive effects and scroll-triggered animations.
- [`static/img/demo/`](static/img/demo/): contains illustrative application screenshots.

## 💻 Run locally

### 1. Clone the repository

```bash
git clone https://github.com/shyamalchoudhury/AttendX-landing-page.git
cd AttendX-landing-page
```

### 2. Create a virtual environment

**macOS / Linux**

```bash
python3 -m venv venv
source venv/bin/activate
```

**Windows (PowerShell)**

```powershell
py -m venv venv
venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Start the Flask application

```bash
python app.py
```

Open **http://localhost:5002/** in your browser.

The local development server runs on port 5002. Open the site through Flask rather than opening the HTML file directly, because the template uses Flask's `url_for()` function to load its assets.

## ☁️ Deployment

The landing website is hosted on **Vercel**:

[https://attend-x-landing-page-two.vercel.app/](https://attend-x-landing-page-two.vercel.app/)

To deploy your own version, import the repository into a Vercel project configured to serve the Flask application using `app.py` and the dependencies in `requirements.txt`. If hosting a different attendance application, update the launch links in `templates/index.html`.

## 🔮 Future improvements

- Refine responsiveness and keyboard accessibility across devices.
- Improve reduced-motion support and loading behavior.
- Add dedicated privacy, terms and project information pages; the current footer includes placeholder links.
- Optimize screenshots and external font loading for faster page rendering.
- Add descriptive social sharing and search-engine metadata.

## 👨‍💻 Developer

**Shyamal Choudhury**  
MCA · Royal Global University, Assam  
[GitHub](https://github.com/shyamalchoudhury)

This landing page is an academic and portfolio project. All rights reserved.

---

<p align="center"><strong>AttendX · Less Roll Call. More Learning.</strong></p>
