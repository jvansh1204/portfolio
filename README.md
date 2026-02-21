# Vansh Jain - Quantitative Researcher Portfolio

A modern, interactive portfolio website showcasing quantitative research, trading strategies, and AI/ML projects.

## 🚀 Features

- **Custom Cursor Effects** - Interactive particle system with magnetic cursor
- **Live Market Data** - Real-time simulated chart with technical indicators
- **Animated Ticker** - Scrolling market data ticker
- **Responsive Design** - Fully responsive across all devices
- **Modern Tech Stack** - Built with Tailwind CSS and vanilla JavaScript
- **Smooth Animations** - Reveal-on-scroll effects and smooth transitions

## 📁 Project Structure

```
Portfolio/
├── index.html           # Main HTML file
├── styles.css           # Custom styles and animations
├── script.js            # JavaScript functionality
├── tailwind.config.js   # Tailwind configuration
├── package.json         # NPM dependencies and scripts
└── README.md           # Documentation
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **Vanilla JavaScript** - Interactive features
- **Canvas API** - Particle effects
- **CSS Animations** - Smooth transitions and effects

## 📦 Installation & Setup

### For Development (with CDN - Quick Start)

The current version uses Tailwind CSS via CDN. Simply open `index.html` in your browser:

```bash
# Open with any local server
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000`

### For Production (with Build Process)

For a production-ready version with optimized Tailwind CSS:

1. **Install dependencies:**
```bash
npm install
```

2. **Build CSS:**
```bash
npm run build
```

3. **Development with hot reload:**
```bash
npm run dev
```

4. **Start local server:**
```bash
npm run serve
```

## 🌐 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
npm run deploy:vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
npm run deploy:netlify
```

### Deploy to GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select branch and root folder
4. Your site will be live at `https://yourusername.github.io/repository-name/`

### Manual Deployment (Any Hosting)

Simply upload these files to your web host:
- `index.html`
- `styles.css`
- `script.js`

The Tailwind CSS is loaded via CDN, so no build step is required for basic deployment.

## 🎨 Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  'bg': '#01080f',
  'cyan': '#00c8ff',
  'neon-green': '#00ff9d',
  // ... add your colors
}
```

### Content

Edit `index.html` to update:
- Personal information
- Projects
- Education details
- Contact information
- Social media links

### Animations

Modify animations in `styles.css`:
- Cursor effects
- Reveal animations
- Particle system
- Chart animations

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Contact

**Vansh Jain**
- Email: vanshjain1204@gmail.com
- LinkedIn: [linkedin.com/in/vansh-n-jain-b9a12028a](https://www.linkedin.com/in/vansh-n-jain-b9a12028a/)
- GitHub: [github.com/vanshjain](https://github.com/vanshjain)

---

Built with ❤️ by Vansh Jain
