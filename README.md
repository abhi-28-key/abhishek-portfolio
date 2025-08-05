# NAYAKANTI ABISHEK KUMAR - Portfolio

A modern, responsive portfolio website built with React, Framer Motion, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Interactive Animations**: Smooth transitions and hover effects using Framer Motion
- **Professional Sections**: Home, About, Projects, Skills, Hobbies, and Contact
- **Contact Form**: Functional contact form with validation
- **Social Links**: Integration with GitHub, LinkedIn, and YouTube

## 🛠️ Tech Stack

- **React 18** - Frontend framework
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Google Fonts** - Inter and Poppins fonts

## 📋 Sections

### 1. Home
- Hero section with welcome message
- Profile image placeholder
- Tagline: "Building tools with purpose, learning with passion — tech and creativity in harmony."
- Social media links

### 2. About Me
- Self-taught tech enthusiast description
- Focus on cybersecurity, automation, and developer productivity
- Balance of technical knowledge with creativity and leadership
- Musical instrument player and YouTube content creator

### 3. Projects
- **AbhiMusicKeys**: Piano learning platform
- **BugRecon**: Command-line reconnaissance tool

### 4. Skills
- Programming
- Cybersecurity
- Cloud (Basics)
- Creative Thinking
- Video Editing
- Leadership & Communication

### 5. Hobbies
- Playing keyboard
- Editing videos
- Cooking
- Leading small teams

### 6. Contact
- Contact form with Name, Email, Message fields
- Social media links

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

## 📦 Deployment

### GitHub Pages

1. Add homepage to package.json:
```json
{
  "homepage": "https://yourusername.github.io/portfolio"
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy script to package.json:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

## 🎨 Customization

### Colors
Update the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #6366f1;
  --primary-light: #818cf8;
  --secondary-color: #f59e0b;
  /* ... other variables */
}
```

### Content
Update the content in each component file:
- `src/components/Hero.js` - Hero section content
- `src/components/About.js` - About section content
- `src/components/Projects.js` - Project details
- `src/components/Skills.js` - Skills list
- `src/components/Hobbies.js` - Hobbies list
- `src/components/Contact.js` - Contact information

### Social Links
Update social media URLs in:
- `src/components/Hero.js` - Hero social links
- `src/components/Contact.js` - Contact social links

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🎭 Animations

All animations are powered by Framer Motion:
- Stagger animations for lists
- Hover effects on cards and buttons
- Smooth page transitions
- Scroll-triggered animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

NAYAKANTI ABISHEK KUMAR
- GitHub: [@username](https://github.com)
- LinkedIn: [@username](https://linkedin.com)
- YouTube: [@AbhiMusicKeys](https://youtube.com/@AbhiMusicKeys)

---

Built with ❤️ using React, Framer Motion, and Tailwind CSS 