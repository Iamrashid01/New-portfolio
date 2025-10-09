# RashidTech Professional Portfolio

A modern, multi-page professional portfolio website for a **Hybrid Cloud Infrastructure** and **Azure Specialist**. This project showcases professional experience, technical expertise, and industry certifications through a clean, responsive, and dynamic user interface.

## ✨ Key Features & Technical Highlights

This application is built with a focus on modern web standards and user experience.

* **Responsive Multi-Page Design:** A complete suite of HTML pages (`homepage.html`, `about.html`, `portfolio.html`, `certifications.html`, `technical_expertise.html`, `contact.html`) ensures a dedicated and organized content flow.
* **Dynamic Certifications Filter:** Uses **JavaScript (`main.js`)** to enable filtering of certifications by vendor or category, such as **Azure** or **VMware**, on the `certifications.html` page.
* **Scroll-Triggered Animations:** Implements the **Intersection Observer API** in `main.js` to animate sections and content cards as they scroll into view, providing a smooth and engaging visual experience.
* **Skill Progress Bar Animation:** On the `technical_expertise.html` page, skill progress bars are dynamically reset and animated to fill up when the section is viewed, adding a polished, interactive touch.
* **Utility-Focused Styling:** The site is styled primarily using a utility-based approach via **`css/main.css`**, suggesting a framework like **Tailwind CSS** was used or its principles were followed, ensuring rapid, consistent, and responsive styling.
* **PWA Ready:** Includes a standard **`manifest.json`** file, making the application ready for Progressive Web App features like being installed on a mobile device.

## 📁 Project File Structure

The project follows a modular file hierarchy to clearly separate markup, styling, and scripting logic.

```

html\_app/
├── css/
│   └── main.css            \# Compiled/detailed stylesheet for the entire application.
├── pages/                  \# Main HTML content pages.
│   ├── about.html          \# Professional background, education, and career journey.
│   ├── certifications.html \# Filterable list of professional certifications.
│   ├── contact.html        \# Contact form and collaboration details.
│   ├── homepage.html       \# The main landing page/Hero section.
│   ├── portfolio.html      \# Project showcase, metrics, and case studies.
│   └── technical\_expertise.html \# Detailed breakdown of skills and expertise with progress indicators.
├── index.html              \# Main entry point (redirects automatically to pages/homepage.html).
├── main.js                 \# Core client-side logic (menu toggle, filters, animations, smooth scroll).
├── manifest.json           \# Web App Manifest for PWA features.
└── package.json            \# (Assumed) Project metadata, dependencies, and build scripts.

````

The structure is set up to potentially include:
* `pages/Public/manifest.json`: The `manifest.json` is at the root level in the provided files, but the directory structure indicates it might be moved into a `Public` folder.
* `pages/Public/images/`: Folder for all visual assets and icons.
* `pages/downloads/`: Folder for downloadable content, such as a PDF resume.

## 🛠 Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **HTML5** | Semantic structure and content organization. |
| **Styling** | **CSS3** (`main.css`) | Application design, responsiveness, and aesthetic polish. |
| **Interactivity** | **JavaScript (ES6+)** (`main.js`) | Core functionality, UI manipulation, and scroll effects. |
| **PWA** | **manifest.json** | Metadata for mobile experience and installation. |

## 🚀 Getting Started

To view this portfolio website locally, follow these simple steps.

### 1. Prerequisites

You only need a modern web browser (Chrome, Firefox, Edge, Safari, etc.).

### 2. Running Locally

1.  **Clone or Download:** Get the project files onto your local machine.
    ```bash
    git clone [repository-url]
    cd html_app
    ```
2.  **Open the Entry File:** Locate and open the **`index.html`** file in your web browser.
    * The `index.html` file includes a simple JavaScript redirect that will immediately send you to the main **`pages/homepage.html`** after a brief welcome message.

---