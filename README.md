# Sadhana Saravanan — Professional Developer Portfolio

A modern, responsive, and performance-optimized personal portfolio website built from scratch with semantic **HTML5**, **CSS3**, and modular **JavaScript (ES6)**.

---

## 🌟 Key Features

- **Sophisticated Aesthetics**: Premium dark slate design with glowing indigo/cyan accents, clear typography (`Plus Jakarta Sans` & `JetBrains Mono`), and subtle micro-interactions.
- **Dark / Light Mode**: Seamless theme toggle with automatic persistence in `localStorage`.
- **Dynamic Content Architecture**: All projects, skills, achievements, experience, and services are decoupled into `js/data.js` for instant updates.
- **Interactive Project Modals**: Deep-dive modals showcasing project architecture, key highlights, and GitHub links.
- **Category Filter Tabs**: Interactive filter tabs for both Skills and Projects.
- **Client-Side Form Validation**: Real-time form validation with smooth toast notifications and pre-filled inquiry options.
- **1-Click Email Copy**: Quick-copy email button with instant toast feedback.
- **Active ScrollSpy**: Sticky navigation bar that detects scroll position and highlights the active section.
- **Fully Responsive**: Optimized for ultra-wide monitors, laptops, tablets, and smartphones.
- **Zero-Dependency Core**: Pure vanilla web standard implementation — fast, accessible, and requires no build step to preview.

---

## 📂 Project Structure

```
sadhana-portfolio/
│
├── index.html              # Main semantic HTML5 markup
├── README.md               # Documentation & setup guide
│
├── css/
│   └── style.css           # Comprehensive design system & responsive styling
│
├── js/
│   ├── data.js             # Portfolio content configuration (Edit this to change text)
│   └── app.js              # Application logic, theme, modals, and event handling
│
└── assets/                 # Icons, vector graphics, and images
```

---

## 🚀 Running Locally

### Option 1: Using Python HTTP Server (Recommended)
From the `sadhana-portfolio` directory, run:
```bash
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

### Option 2: Using Node / npx serve / Vite
```bash
npx serve .
```

### Option 3: VS Code Live Server
Right-click `index.html` inside VS Code and choose **"Open with Live Server"**.

---

## ✏️ How to Customize Your Information

All your personal information, links, projects, and skills are organized inside `js/data.js`.

### 1. Update Contact Information & Links
Open `js/data.js` and edit the `personal` object:
```javascript
personal: {
  name: "Sadhana Saravanan",
  email: "your.real.email@gmail.com",
  github: "https://github.com/your-github-username",
  linkedin: "https://linkedin.com/in/your-linkedin-username",
  // ...
}
```

### 2. Add a New Project
In `js/data.js`, add a new object to the `projects` array:
```javascript
{
  id: "my-new-project",
  title: "Project Name",
  badge: "Web Application",
  category: "web", // 'web' or 'ai'
  tagline: "Short 1-line catchy summary.",
  description: "Detailed description of the project...",
  technologies: ["Python", "Django", "PostgreSQL"],
  features: [
    "Feature 1 description",
    "Feature 2 description"
  ],
  github: "https://github.com/your-repo",
  demo: "https://your-live-demo.com",
  imageTheme: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 100%)",
  accentColor: "#6366F1"
}
```
The new project card and interactive modal will automatically render on the website!

---

## 🌐 Free 1-Click Deployment

### Deploying to GitHub Pages
1. Create a new repository on GitHub named `portfolio` or `sadhana-portfolio`.
2. Push this project folder to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Sadhana Saravanan portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/sadhana-portfolio.git
   git push -u origin main
   ```
3. Go to **Settings > Pages** in your GitHub repository and select `Deploy from a branch (main / root)`. Your site will be live at `https://your-username.github.io/sadhana-portfolio/`!

### Deploying to Vercel or Netlify
Simply drag and drop the `sadhana-portfolio` folder directly into [Vercel](https://vercel.com) or [Netlify](https://www.netlify.com) for instant global deployment.

---

## 📄 License
© 2026 Sadhana Saravanan. Open for personal showcase and customization.
