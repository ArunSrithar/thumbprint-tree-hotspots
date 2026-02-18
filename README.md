# Interactive Hotspot Map 🎯

A modern, responsive interactive image map featuring animated heart hotspots that display team member quotes in elegant chat bubble popovers.

![Demo](https://img.shields.io/badge/Demo-Live-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue) ![Version](https://img.shields.io/badge/Version-1.0.0-orange)

## 🌟 Features

- **🎨 Beautiful Animations**: Modern glow and ripple effects with smooth CSS transitions
- **📱 Fully Responsive**: Works seamlessly across desktop, tablet, and mobile devices
- **♿ Accessibility First**: Keyboard navigation, screen reader support, and reduced motion preferences
- **🚀 Performance Optimized**: Lightweight vanilla JavaScript with efficient DOM management
- **🎯 Interactive Hotspots**: 9 strategically placed animated hearts with hover effects
- **💬 Smart Popovers**: Intelligent positioning that adapts to viewport edges
- **📦 Modular Architecture**: Clean, maintainable code structure
- **🌐 GitHub Pages Ready**: Optimized for easy deployment

## 🖥️ Live Demo

[View Live Demo](https://yourusername.github.io/interactive-hotspot-map/) <!-- Replace with your GitHub Pages URL -->

## 📁 Project Structure

```
interactive-hotspot-map/
├── 📄 index.html              # Main HTML file
├── 📚 README.md               # Project documentation
├── 🎨 css/                    # Stylesheets
│   ├── reset.css              # CSS reset
│   ├── variables.css          # Theme configuration
│   ├── layout.css             # Layout and viewport
│   ├── background.css         # Background image system
│   ├── hotspots.css          # Hotspot styling & animations
│   ├── popover.css           # Chat bubble styling
│   ├── header.css            # Page header styling
│   └── responsive.css        # Mobile adaptations
├── ⚡ js/                     # JavaScript modules
│   ├── data.js               # Hotspot data configuration
│   ├── hotspots.js          # Hotspot creation & management
│   ├── popover.js           # Popover positioning & display
│   ├── events.js            # Event handling system
│   └── main.js              # Application initialization
└── 🖼️ assets/                 # Static assets
    └── images/               # Image files (if any)
```

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. **Fork this repository** or **create a new repo** and upload these files
2. **Enable GitHub Pages** in repository settings
3. **Access your live site** at `https://yourusername.github.io/repository-name/`

### Option 2: Local Development

1. **Clone the repository**:

   ```bash
   git clone https://github.com/yourusername/interactive-hotspot-map.git
   cd interactive-hotspot-map
   ```

2. **Open in browser**:
   - Simply open `index.html` in your browser
   - Or use a local server (recommended):

   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve .

   # Using PHP
   php -S localhost:8000
   ```

3. **Access your local site** at `http://localhost:8000`

## 🎨 Customization Guide

### 🎯 Adding/Modifying Hotspots

Edit `js/data.js`:

```javascript
// Add a new hotspot
{
  id: 10,
  position: { top: "60%", left: "80%" },
  message: "Your inspiring quote here!",
  author: "Team Member Name, Title"
}
```

### 🎨 Changing Theme Colors

Edit `css/variables.css`:

```css
:root {
  --heart-color: #your-color; /* Heart hotspot color */
  --heart-hover-color: #your-hover-color; /* Heart hover state color */
  --bubble-bg: #your-bg-color; /* Popover background */
  /* ... other variables */
}
```

### 🖼️ Updating Background Image

Edit `css/background.css`:

```css
.background-container {
  background-image: url("your-image-url-here");
}
```

### 📱 Responsive Breakpoints

Edit `css/responsive.css` to adjust mobile behavior.

## 🛠️ Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | 60+     |
| Firefox | 55+     |
| Safari  | 12+     |
| Edge    | 79+     |

### Mobile Support

- iOS Safari 12+
- Android Chrome 60+

## ♿ Accessibility Features

- **Keyboard Navigation**: Tab through hotspots, Enter to activate, Escape to close
- **Screen Reader Support**: Proper ARIA labels and semantic markup
- **Reduced Motion**: Respects `prefers-reduced-motion` user preference
- **Focus Management**: Clear focus indicators and logical tab order
- **Color Contrast**: WCAG compliant color combinations

## 🎭 Animation Details

The project features a sophisticated heart animation system:

1. **Heart Pulse**: Gentle breathing effect with scale and glow
2. **Shadow Effect**: Background heart outline that creates depth

Both animations are performance-optimized using `transform` properties and respect user motion preferences.

## 📦 Dependencies

**None!** This project uses pure vanilla JavaScript and CSS with no external dependencies.

## 🚀 Deployment

### GitHub Pages

1. Push code to your GitHub repository
2. Go to Settings → Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/repository-name/`

### Other Platforms

- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your GitHub repository
- **Surge**: Run `surge` in project directory

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Background image courtesy of [Unsplash](https://unsplash.com/)
- Inspired by modern web interaction patterns
- Built with accessibility and performance in mind

## 📧 Support

If you have any questions or run into issues:

1. Check the [Issues](https://github.com/yourusername/interactive-hotspot-map/issues) page
2. Create a new issue with detailed information
3. Include browser version and steps to reproduce

---

**Made with ❤️ by [Development Team]**

_Star ⭐ this repository if you find it helpful!_
