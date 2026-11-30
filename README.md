# Harshal Mohadikar | Personal Developer Portfolio

Welcome to my personal developer portfolio! 👋

I'm **Harshal Mohadikar**, a Junior Software Developer passionate about building modern, responsive, and user-friendly web applications.

This portfolio showcases my technical skills, professional experience, education, projects, and continuous learning journey in software development.

Built using **React and Vite**, the portfolio features an interactive animated avatar, responsive layouts, project case studies, and a contact form.

## 🌐 Portfolio Website

**Live Portfolio:** Add your deployed GitHub Pages URL here.

## 🚀 Features

- **Modern UI/UX:** Clean, interactive, and visually engaging interface.
- **Responsive Design:** Optimized for mobile phones, tablets, laptops, and desktops.
- **Animated Avatar:** Interactive vector-based avatar with blinking eyes, glasses effects, head movements, and talking animations.
- **About Me:** Introduction, professional background, and development interests.
- **Technical Skills:** Overview of programming languages, frameworks, and development tools.
- **Work & Projects:** Project showcase with screenshots, descriptions, and individual case studies.
- **Professional Experience:** Work experience and educational background.
- **Contact Form:** Integrated with Formspree for receiving messages.
- **Social Links:** Quick access to professional profiles.
- **SEO Optimization:** Canonical URLs, Open Graph metadata, Twitter cards, and structured data.
- **Performance Optimization:** Lazy-loaded pages, optimized assets, and reduced-motion support.
- **Dark & Colorful Themes:** Multiple color palettes for a personalized browsing experience.

## 🛠️ Tech Stack

| Category            | Technologies              |
| ------------------- | ------------------------- |
| Frontend            | React.js                  |
| Build Tool          | Vite                      |
| Programming         | JavaScript (ES6+)         |
| Styling             | CSS3                      |
| Routing             | React Router (BrowserRouter) |
| Contact Integration | Formspree                 |
| Deployment          | GitHub Pages              |
| Version Control     | Git & GitHub              |

## 📂 Project Structure

```text
portfolio/
│
├── public/
│   ├── Harshal_Mohadikar_CV.pdf
│   ├── favicon.svg
│   ├── og-image.jpg
│   └── robots.txt
│
├── src/
│   ├── assets/
│   │   ├── Images/
│   │   │   ├── projects/
│   │   │   │   ├── crm.jpg
│   │   │   │   ├── legend.jpg
│   │   │   │   ├── pulse.jpg
│   │   │   │   ├── sticky.jpg
│   │   │   │   └── vault.jpg
│   │   │   ├── harshal.jpg
│   │   │   ├── patrick-tomasso-Oaqk7qqNh_c-unsplash.jpg
│   │   │   ├── portrait.svg
│   │   │   ├── profile-img.png
│   │   │   └── spaceman.png
│   │   └── audio/
│   │       └── u-said-it-v13-1167.mp3
│   ├── components/
│   │   ├── AboutPage.jsx
│   │   ├── AllSvgs.jsx
│   │   ├── CaseStudyPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── ExperienceComponent.jsx
│   │   ├── ExperiencePage.jsx
│   │   ├── Intro.jsx
│   │   ├── Main.jsx
│   │   ├── MySkillsPage.jsx
│   │   ├── Themes.js
│   │   └── WorkPage.jsx
│   ├── config/
│   │   ├── particlesjs-config-light.json
│   │   └── particlesjs-config.json
│   ├── data/
│   │   ├── ExperienceData.js
│   │   ├── WorkData.js
│   │   └── profile.js
│   ├── subComponents/
│   │   ├── Anchor.jsx
│   │   ├── ArchDiagram.jsx
│   │   ├── Avatar.jsx
│   │   ├── BackButton.jsx
│   │   ├── BigTitlte.jsx
│   │   ├── Card.jsx
│   │   ├── Credibility.jsx
│   │   ├── LogoComponent.jsx
│   │   ├── ParticleComponent.jsx
│   │   ├── PowerButton.jsx
│   │   ├── RouteEffects.jsx
│   │   ├── SocialIcons.jsx
│   │   ├── SoundBar.jsx
│   │   └── avatar.css
│   ├── App.jsx
│   ├── breakpoints.js
│   ├── globalStyles.jsx
│   └── main.jsx
│
├── .env.development
├── .env.example
├── .env.production
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 💻 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Harshal-HM20/portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

The optimized production files will be generated inside the `dist/` directory.

### 6. Deploy to GitHub Pages

```bash
npm run deploy
```

This publishes the production build to the `gh-pages` branch, provided the deployment script and GitHub Pages settings are configured correctly.

## ✏️ Customization Guide

You can update portfolio information by editing the following files:

| File                                | Purpose                                                                             |
| ----------------------------------- | ----------------------------------------------------------------------------------- |
| `src/data/profile.js`               | Personal details, email, GitHub, LinkedIn, CV, technologies, and learning interests |
| `src/data/WorkData.js`              | Project information, screenshots, descriptions, and case studies                    |
| `src/data/ExperienceData.js`        | Professional experience and education                                               |
| `src/components/AboutPage.jsx`      | About Me content                                                                    |
| `src/components/MySkillsPage.jsx`   | Technical skills and descriptions                                                   |
| `src/subComponents/Avatar.jsx`      | Animated avatar functionality                                                       |
| `src/subComponents/Credibility.jsx` | GitHub statistics and professional highlights                                       |
| `src/components/Themes.js`          | Theme colors and visual customization                                               |
| `src/breakpoints.js`                | Responsive layout breakpoints                                                       |
| `public/Harshal_Mohadikar_CV.pdf`   | Downloadable resume                                                                 |
| `public/og-image.jpg`               | Social sharing preview image                                                        |

## 📱 Responsive Design

The portfolio is designed to provide a consistent experience across different screen sizes.

- Mobile phones (320px and above)
- Tablets
- Laptops and desktops
- Wide-screen displays
- Landscape mobile devices

The layout automatically adjusts navigation, project cards, social links, and page content according to screen dimensions.

## 📄 SEO & Performance

The portfolio includes:

- Canonical URL configuration.
- Open Graph and Twitter Card metadata.
- Structured data for search engines.
- Lazy loading for inner pages.
- Optimized images and assets.
- Reduced-motion accessibility support.
- Responsive performance optimizations.

Configure the production website URL using `VITE_SITE_URL` in `.env.production`.

## 📬 Contact

I'm always interested in connecting with developers, exploring new technologies, and discovering opportunities to grow professionally.

- **GitHub:** [Harshal-HM20](https://github.com/Harshal-HM20)
- **LinkedIn:** [Harshal Mohadikar](https://www.linkedin.com/in/harshal-mohadikar/)
- **Email:** harshalmohadikar2002@gmail.com

## 🎯 Career Objective

To continuously improve my software development skills, work on challenging projects, contribute to innovative solutions, and grow as a professional software developer.

---

⭐ **If you find my portfolio interesting, feel free to explore my projects and connect with me!**

**Developed with ❤️ by Harshal Mohadikar**
