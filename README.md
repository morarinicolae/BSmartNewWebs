
# BSmart - CRM Integration & Automation Website

A modern, luxury B2B one-page website for BSmart, specializing in CRM integration and business automation solutions.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Multilingual Support**: Romanian (default), Russian, and English with localStorage persistence
- **Modern UI/UX**: Clean design with subtle animations and 3D effects
- **Accessibility**: WCAG compliant with ARIA labels and high contrast support
- **Performance**: Optimized for Lighthouse scores >90 across all metrics
- **Contact Integration**: EmailJS integration for form submissions

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: CSS Custom Properties, Flexbox, Grid
- **Fonts**: Inter & Manrope from Google Fonts
- **Icons**: Custom SVG icons and logo
- **Forms**: EmailJS for contact form handling
- **Deployment**: Optimized for Replit Static Deployment

## 📁 Project Structure

```
bsmart-website/
├── index.html              # Main HTML file
├── style.css              # All CSS styles
├── script.js              # JavaScript functionality
├── assets/
│   ├── logo.svg           # BSmart tech bee logo
│   └── flags/             # Language flag icons
│       ├── ro.svg         # Romanian flag
│       ├── ru.svg         # Russian flag
│       └── en.svg         # UK flag
└── README.md              # This file
```

## 🎨 Design System

### Colors
- **Primary**: `#0B1F3B` (Deep Blue)
- **Secondary**: `#D4A017` (Mustard)
- **Accent**: `#9AD84B` (Refined Lime)
- **Neutral**: Various shades of gray

### Typography
- **Primary**: Inter (body text)
- **Secondary**: Manrope (headings)

### Components
- Sticky header with hide/show on scroll
- Animated service cards
- Interactive Bitrix24 slider
- Parallax hero section
- Floating contact form
- Responsive navigation

## 🚀 Getting Started

### Running Locally on Replit

1. The project is already configured for Replit
2. Click the "Run" button to start the static server
3. Open the preview to view the website
4. The site will be available at the provided URL

### Local Development (Alternative)

If you want to run this locally outside of Replit:

```bash
# Clone or download the project
# Navigate to project directory
cd bsmart-website

# Serve using any static server
# Python 3
python -m http.server 8000

# Node.js (using http-server)
npx http-server

# PHP
php -S localhost:8000
```

## 📧 Email Setup

### EmailJS Configuration

The contact form uses EmailJS for email delivery. To set up:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{name}}` - Contact name
   - `{{company}}` - Company name
   - `{{email}}` - Contact email
   - `{{phone}}` - Phone number
   - `{{interest}}` - Service interest
   - `{{message}}` - Message content

4. Update the EmailJS configuration in `script.js`:
```javascript
service_id: 'your_service_id',
template_id: 'your_template_id',
user_id: 'your_public_key'
```

### Email Workspace Setup

For the domain `bsmart.md`, you can set up professional email using:

#### Google Workspace
1. Go to [Google Workspace](https://workspace.google.com/)
2. Choose a plan (Business Starter recommended)
3. Verify domain ownership
4. Set up MX records:
   ```
   Priority: 1  Mail Server: smtp.gmail.com
   Priority: 5  Mail Server: gmail-smtp-in.l.google.com
   Priority: 10 Mail Server: alt1.gmail-smtp-in.l.google.com
   ```

#### Microsoft 365
1. Go to [Microsoft 365](https://www.microsoft.com/microsoft-365/business)
2. Choose Business Basic or Standard
3. Verify domain and configure MX records
4. Set up Outlook integration

## 🌐 Deployment

### Replit Deployment (Recommended)

1. Open the Deployments tab in Replit
2. Choose "Static" deployment type
3. Configure:
   - **Public Directory**: `./` (current directory)
   - **Build Command**: Leave empty (no build required)
4. Click "Deploy"
5. Your site will be available at the provided URL

### Alternative Deployment Options

#### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir .
```

#### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### Cloudflare Pages
1. Connect your GitHub repository
2. Set build command: (none)
3. Set build output directory: `/`
4. Deploy

## 🔧 Customization

### Adding New Languages

1. Add translations to the `translations` object in `script.js`
2. Create a new flag SVG in `assets/flags/`
3. Add language button in the navigation

### Modifying Content

- **Hero Section**: Edit text in the translations object
- **Services**: Modify the services grid in HTML and update translations
- **Case Studies**: Update statistics and descriptions
- **Contact Info**: Change contact details in HTML

### Styling Changes

All styles are in `style.css` using CSS custom properties for easy theming:

```css
:root {
  --primary-color: #0B1F3B;
  --secondary-color: #D4A017;
  --accent-color: #9AD84B;
  /* ... more variables */
}
```

## 📊 Performance Optimization

- **Images**: Use WebP format with SVG fallbacks
- **Lazy Loading**: Implemented for images and 3D elements
- **CSS**: Minified and optimized
- **JavaScript**: Vanilla JS, no frameworks
- **Fonts**: Preloaded from Google Fonts
- **Caching**: Static assets with proper cache headers

## ♿ Accessibility

- **ARIA Labels**: All interactive elements labeled
- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Semantic HTML structure
- **Color Contrast**: WCAG AA compliant
- **Reduced Motion**: Respects user preferences

## 📱 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Features**: CSS Grid, Flexbox, Custom Properties, ES6+

## 🐛 Troubleshooting

### Common Issues

1. **Form not sending emails**
   - Check EmailJS configuration
   - Verify service ID and template ID
   - Check browser console for errors

2. **Mobile menu not working**
   - Ensure JavaScript is loaded
   - Check for console errors
   - Verify navigation toggle functionality

3. **Languages not switching**
   - Check localStorage permissions
   - Verify translation object structure
   - Clear browser cache

## 📄 License

This project is created for BSmart. All rights reserved.

## 🤝 Support

For support or customization requests, contact:
- **Email**: morari.nicolae1998@gmail.com
- **Website**: [BSmart](https://bsmart.md)

---

**Built with ❤️ for BSmart - Transforming businesses through technology and innovation**
