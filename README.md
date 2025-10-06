# 🚀 Futuristic Portfolio Website

A modern, responsive portfolio website built with React 18, TypeScript, and cutting-edge web technologies. Features a stunning glassmorphism design with 3D elements, smooth animations, and VR-inspired visual effects.

![Portfolio Preview](https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1200&h=600&fit=crop)

## ✨ Features

### 🎨 Modern Design
- **Glassmorphism UI** - Frosted glass effects with transparency and blur
- **Dark Theme** - Futuristic dark theme with neon accents (cyan/purple gradients)
- **3D Elements** - Interactive Three.js background with floating particles and wireframe models
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Responsive Design** - Mobile-first approach with full responsiveness

### 🛠 Technical Features
- **React 18** - Latest React with concurrent features
- **TypeScript** - Full type safety throughout the application
- **Vite** - Lightning-fast development and optimized builds
- **React Router** - Client-side routing for smooth navigation
- **Three.js** - 3D graphics and VR-inspired visual effects
- **Tailwind CSS** - Utility-first CSS framework with custom glassmorphism utilities
- **Framer Motion** - Advanced animations and 3D transforms
- **Code Splitting** - Lazy loading for optimal performance
- **Accessibility** - ARIA labels, keyboard navigation, and focus management

### 📱 Sections
- **Hero Section** - 3D rotating background with animated introduction
- **About Section** - Personal bio with career timeline
- **Skills Section** - Interactive skill cards with progress bars and filtering
- **Projects Section** - Project showcase with 3D tilt effects and modal details
- **Contact Section** - Functional contact form with social links

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/johndoe/futuristic-portfolio.git
   cd futuristic-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── icons/           # SVG icon components (Heroicons)
│   ├── layout/          # Layout components (Navbar, Footer, etc.)
│   ├── sections/        # Page sections (Hero, About, Skills, etc.)
│   └── ui/              # Reusable UI components
├── data/                # Static data (projects, skills, etc.)
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── assets/              # Static assets
├── App.tsx              # Main App component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎨 Customization

### Personal Information
Update your personal information in `src/data/portfolio.ts`:

```typescript
// Update projects, skills, experiences, and navigation items
export const projects: Project[] = [
  // Add your projects here
];

export const skills: Skill[] = [
  // Add your skills here
];
```

### Styling
The project uses Tailwind CSS with custom utilities defined in `src/index.css`:

```css
/* Custom glassmorphism utilities */
.glass {
  @apply backdrop-blur-md bg-white/10 border border-white/20;
}

.neon-glow {
  @apply shadow-lg shadow-primary-500/50;
}
```

### Theme Colors
Customize the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#06b6d4', // Cyan
      },
      secondary: {
        500: '#8b5cf6', // Purple
      },
    },
  },
},
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file for environment-specific configuration:

```env
VITE_CONTACT_FORM_ENDPOINT=your-form-endpoint
VITE_ANALYTICS_ID=your-analytics-id
```

### Contact Form Integration
To integrate with a real contact form service (like Formspree, Netlify Forms, or EmailJS):

1. Update the `handleSubmit` function in `ContactSection.tsx`
2. Add your form endpoint to environment variables
3. Install and configure your chosen service

Example with EmailJS:
```bash
npm install @emailjs/browser
```

```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    await emailjs.send(
      'your_service_id',
      'your_template_id',
      formData,
      'your_public_key'
    );
    setSubmitStatus('success');
  } catch (error) {
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};
```

## 📊 Performance

The application is optimized for performance with:

- **Code Splitting** - Components are lazy-loaded
- **Image Optimization** - Lazy loading for images
- **Bundle Analysis** - Optimized chunk splitting
- **Tree Shaking** - Unused code elimination
- **Minification** - Production builds are minified

### Bundle Analysis
```bash
npm run build
npx vite-bundle-analyzer dist
```

## 🌐 Deployment

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Environment variables: Add your env vars in Netlify dashboard

### Vercel
1. Import your repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages
```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "gh-pages -d dist"

# Deploy
npm run build
npm run deploy
```

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help customizing the portfolio:

- 📧 Email: john.doe@example.com
- 💬 GitHub Issues: [Create an issue](https://github.com/johndoe/futuristic-portfolio/issues)
- 🐦 Twitter: [@johndoe](https://twitter.com/johndoe)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Three.js](https://threejs.org/) - 3D graphics
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Heroicons](https://heroicons.com/) - Icon library
- [Unsplash](https://unsplash.com/) - Stock photos

---

⭐ If you found this project helpful, please give it a star on GitHub!

Built with ❤️ by [John Doe](https://github.com/johndoe)