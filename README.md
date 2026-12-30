# Mathalapuram Sunil — Personal Portfolio

A warm, minimal, editorial personal portfolio website built for **Mathalapuram Sunil** — Computer Science & Engineering Undergraduate and Aspiring Software Developer based in Hyderabad, India.

## Features

- **Editorial Design System**: Warm Ivory light theme and Midnight Slate dark theme with `localStorage` persistence and zero flash on load.
- **Zero-Build React 18 Architecture**: Modular React components (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `ProjectModal`, `Education`, `Certifications`, `Contact`, `Footer`) running directly in the browser without requiring a build step.
- **Responsive Navigation**: Sticky header with scroll reading progress bar, active section scroll-spy, and animated mobile drawer.
- **Interactive Filtering & Modals**: Filterable **Skills** explorer and **Projects** showcase with a keyboard-accessible **Case Study Details** modal.
- **Subtle Micro-Interactions**: Cursor-following radial spotlight on cards, gentle hero portrait tilt, reveal animations respecting `prefers-reduced-motion`, and one-click email/phone copy buttons with toast feedback.
- **Resume & Contact**: Direct **Download Resume** and **View PDF** actions backed by `assets/resume.pdf`, plus direct links to Email, Phone, LinkedIn, and GitHub.

## Project Structure

```text
Sunil_Portfolio/
├── index.html                  # HTML5 shell & React 18 loader
├── style.css                   # Theme tokens, editorial layout & responsive styles
├── app.js                      # Modular React 18 portfolio application
├── script.js                   # Legacy vanilla JS script (unused by React shell)
├── README.md                   # Project documentation
├── .gitignore                  # Ignored OS and temporary files
└── assets/
    ├── profile.jpg             # Profile photograph
    ├── resume.pdf              # Resume PDF
    └── project-images/
        ├── brain-tumor-detection.svg
        └── vote-sphere.svg
```

## Featured Projects

1. **Brain Tumor Detection Using Deep Learning** — Academic deep-learning project using OpenCV, TensorFlow, and Scikit-learn to analyze brain MRI images.  
   [GitHub Repository](https://github.com/SUNIL064/AI-powered-Brain-Tumor-Detection-and-Classification-using-Deep-Learning-and-MRI-Scans)
2. **Vote Sphere – Secure Remote Voting System** — Web-based remote voting prototype with AES-256-GCM encryption, SHA-256 hashing, Merkle-based verification, React, TypeScript, Node.js, Express, PostgreSQL, and Prisma ORM.

## Local Preview

No installation or build step is required. Open `index.html` directly in any modern browser, or serve the folder with any static HTTP server.

## Contact

- **Email**: [rajasunil191@gmail.com](mailto:rajasunil191@gmail.com)
- **Phone**: +91 80198 13064
- **LinkedIn**: [linkedin.com/in/sunil-mathalapuram-3a46b82a5](https://www.linkedin.com/in/sunil-mathalapuram-3a46b82a5/)
- **GitHub**: [github.com/SUNIL064](https://github.com/SUNIL064)
- **Location**: Hyderabad, India
