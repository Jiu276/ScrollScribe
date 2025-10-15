# ScrollScribe - Comprehensive Blog Website

A modern, responsive blog website featuring product reviews, platform comparisons, and expert recommendations.

## Features

- **Elegant Landing Page**: Luxury minimalist design with hero background image
- **Blog System**: Complete with categorization, search, pagination, and date sorting
- **10 Original Articles**: Diverse content covering product and platform recommendations (Jan-Aug 2025)
- **Product Showcase**: Detailed product pages with ratings and descriptions
- **Full Navigation**: Header with ScrollScribe logo, footer with social media links
- **Smooth Animations**: CSS transitions and fade-in effects
- **Back to Top Button**: Easy navigation for long pages
- **Fully Responsive**: Mobile-optimized design
- **Modular Components**: Reusable header and footer components
- **Page-based Architecture**: Separate HTML files for each section

## Project Structure

```
ScrollScribe/
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── data.js (articles & products data)
│   │   └── components.js (header, footer, navigation)
│   ├── pages/
│   │   ├── blog.html
│   │   ├── article.html
│   │   ├── products.html
│   │   ├── product.html
│   │   ├── about.html
│   │   └── contact.html
│   └── index.html
├── server.js
├── package.json
└── README.md
```

## Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Pages

- **Home** (`/`): Landing page with hero section and featured content
- **Blog** (`/pages/blog.html`): All articles with search, filter, and pagination
- **Article** (`/pages/article.html?id=X`): Individual article view with related articles
- **Products** (`/pages/products.html`): Product showcase with ratings
- **Product Detail** (`/pages/product.html?id=X`): Detailed product information
- **About** (`/pages/about.html`): About ScrollScribe and mission
- **Contact** (`/pages/contact.html`): Contact form and FAQ

## Features in Detail

### Blog System
- **Search**: Real-time article search
- **Categories**: Filter by Product Recommendations, Platform Recommendations
- **Pagination**: 6 articles per page
- **Sorting**: Automatically sorted by date (newest first)

### Articles
10 comprehensive articles covering:
- Productivity apps
- E-commerce platforms
- Gaming laptops
- Cloud storage services
- Smart home devices
- Project management tools
- Wireless earbuds
- Email marketing platforms
- Mechanical keyboards
- Video editing software

### Social Media Integration
Footer includes working links to:
- Facebook
- Twitter
- Instagram
- LinkedIn
- YouTube

All links open in new tabs and redirect to respective platforms.

## Design Philosophy

- **Luxury Minimalist**: Clean lines, generous whitespace, elegant color palette
- **User-Friendly**: Intuitive navigation and smooth interactions
- **Performance**: Optimized loading with efficient code structure
- **Accessibility**: Semantic HTML and proper contrast ratios

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- Node.js & Express (Server)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #d4af37;
  --accent-color: #8b7355;
  /* ... */
}
```

### Content
Modify articles and products in `js/data.js`

### Layout
Component code in `js/components.js`

## License

MIT License - Feel free to use for personal or commercial projects.

## Contact

For questions or suggestions, visit the Contact page on the website.
