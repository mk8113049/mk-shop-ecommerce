# MK Shop - E-Commerce Website

A complete, responsive, production-ready e-commerce website built with HTML, CSS, and JavaScript.

## 🌟 Features

✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
✅ **Product Catalog** - Browse and filter products by category
✅ **Shopping Cart** - Add/remove items with persistent storage
✅ **Multiple Pages** - Home, Products, Categories, About, Contact, Account
✅ **Clean Navigation** - Easy to navigate between pages
✅ **Fast Loading** - No framework overhead, pure HTML/CSS/JS
✅ **Mobile Menu** - Hamburger menu for mobile devices
✅ **Local Storage** - Cart data persists across sessions
✅ **Modern UI** - Beautiful gradient colors and smooth animations

## 📁 Project Structure

```
mk-shop-ecommerce/
├── index.html              # Homepage
├── css/
│   └── style.css          # All styling
├── js/
│   ├── data.js            # Products and categories data
│   └── script.js          # Main JavaScript logic
└── pages/
    ├── products.html      # All products page
    ├── categories.html    # All categories page
    ├── cart.html          # Shopping cart page
    ├── about.html         # About us page
    ├── contact.html       # Contact page
    └── account.html       # Account/profile page
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser
- A text editor (VS Code, Sublime, etc.)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/mk8113049/mk-shop-ecommerce.git
cd mk-shop-ecommerce
```

2. **Open the website**
- Simply open `index.html` in your browser
- Or use a live server:
  - VS Code: Install "Live Server" extension and right-click → "Open with Live Server"
  - Python: `python -m http.server 8000`
  - Node: `npx http-server`

3. **Visit the site**
- Open `http://localhost:8000` (or your server URL)

## 📱 Pages Included

1. **Home** (`index.html`) - Featured products and categories
2. **Products** (`pages/products.html`) - All products with filters
3. **Categories** (`pages/categories.html`) - Browse by category
4. **Cart** (`pages/cart.html`) - Shopping cart with totals
5. **About** (`pages/about.html`) - About the company
6. **Contact** (`pages/contact.html`) - Contact form
7. **Account** (`pages/account.html`) - User profile

## 🎨 Customization

### Change Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #7C3AED;      /* Purple */
    --secondary-color: #EC4899;    /* Pink */
    --accent-color: #10B981;       /* Green */
    /* ... more colors ... */
}
```

### Add More Products
Edit `js/data.js`:
```javascript
const products = [
    {
        id: 1,
        name: 'Product Name',
        category: 'Category',
        price: 999,
        originalPrice: 1999,
        discount: 50,
        icon: '📱',
        rating: 4.5,
        reviews: 245
    },
    // Add more products...
];
```

## 🌐 Deployment

### Deploy to GitHub Pages

1. **Push to GitHub**
```bash
git add .
git commit -m "Deploy MK Shop"
git push origin main
```

2. **Enable GitHub Pages**
- Go to repository settings
- Enable GitHub Pages under "Pages" section
- Select `main` branch as source
- Save

3. **Visit your site**
- Your site will be live at: `https://yourusername.github.io/mk-shop-ecommerce/`

### Deploy to Netlify

1. **Connect repository**
- Visit https://netlify.com
- Click "New site from Git"
- Select your GitHub repository

2. **Configure**
- Build command: (leave empty)
- Publish directory: `.` (root)
- Deploy!

## ✨ Features Explained

### Shopping Cart
- Add products to cart
- Adjust quantities
- Remove items
- Data persists using LocalStorage
- Real-time total calculation

### Product Filtering
- Filter products by category
- See all products
- Quick category shortcuts

### Responsive Design
- Mobile menu hamburger
- Touch-friendly buttons
- Optimized layouts for all screens

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security

- No sensitive data stored
- All product data is static
- Cart stored locally (not on server)
- Perfect for static hosting

## 📈 Performance

- Lightweight: < 100KB total
- Fast loading
- No external dependencies
- Optimized animations

## 🐛 Troubleshooting

### Links not working
- Make sure file paths are correct
- Check that `pages/` folder exists
- Verify filenames match (case-sensitive)

### Cart not persisting
- Enable LocalStorage in browser
- Check browser console for errors
- Clear browser cache and reload

### Styles not loading
- Check that `css/style.css` path is correct
- Hard refresh page (Ctrl+Shift+R)
- Check file is not corrupted

## 📞 Support

For issues or questions:
- GitHub Issues: https://github.com/mk8113049/mk-shop-ecommerce/issues
- Email: info@mkshop.com

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with ❤️ for e-commerce enthusiasts
- Responsive design inspired by modern web standards
- Icons from Font Awesome

---

**Made with ❤️ by MK Shop** 🛍️
