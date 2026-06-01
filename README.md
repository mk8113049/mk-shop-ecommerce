# 🛍️ MK Shop - Full-Stack E-Commerce Ecosystem

A complete, production-ready e-commerce platform featuring a responsive User Web App and powerful Admin Panel connected via Firebase Firestore.

## 📱 Features

### User App (8 Pages)
1. **Splash & Authentication** - Smooth animated splash with OTP verification
2. **Home Screen** - Product grid, categories, search, wishlist, cart
3. **Product Details** - Multi-image carousel, variants, reviews
4. **My Cart** - Item management with quantity controls
5. **Delivery Form** - Address collection with validation
6. **Payment Options** - COD, UPI, Saved Cards
7. **Order Confirmed** - Success screen with animation
8. **Order Tracking** - Real-time order status updates

### Admin Panel (5 Pages)
1. **Dashboard** - Analytics, revenue, orders, products, users
2. **Category Manager** - Add/edit/delete categories with icons
3. **Product Manager** - Manage products with variants and images
4. **Order Management** - View orders and update tracking status
5. **Banner Control** - Upload and arrange promotional banners

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Database**: Firebase Firestore
- **State Management**: Zustand
- **Internationalization**: i18next (Hindi + English)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
mk-shop-ecommerce/
├── src/
│   ├── user-app/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── App.tsx
│   ├── admin-panel/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── App.tsx
│   ├── firebase/
│   │   ├── config.ts
│   │   └── services/
│   ├── store/
│   ├── i18n/
│   └── index.tsx
├── public/
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project (Firestore enabled)

### Installation

```bash
git clone https://github.com/mk8113049/mk-shop-ecommerce.git
cd mk-shop-ecommerce
npm install
```

### Environment Setup

Create `.env` file:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 📊 Database Schema

### Collections

#### Users
```
{
  userId: string,
  phone: string,
  name: string,
  email: string,
  addresses: Array,
  wishlist: Array,
  createdAt: timestamp
}
```

#### Products
```
{
  productId: string,
  name: string,
  category: string,
  price: number,
  originalPrice: number,
  discount: number,
  images: Array,
  variants: Array,
  reviews: Array,
  stock: number,
  createdAt: timestamp
}
```

#### Categories
```
{
  categoryId: string,
  title: string,
  icon: string (image URL),
  status: "active" | "inactive",
  createdAt: timestamp
}
```

#### Orders
```
{
  orderId: string,
  userId: string,
  items: Array,
  deliveryAddress: object,
  paymentMethod: string,
  status: "Ordered" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered",
  totalAmount: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🔐 Authentication

- Phone-based OTP authentication
- Admin role-based access control
- Firebase Authentication integration

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-optimized UI components

## 🌍 Localization

- English
- हिंदी (Hindi)
- Dynamic language switching

## 🎨 UI/UX Features

- Smooth animations and transitions
- Loading states and skeleton screens
- Real-time notifications (Toast)
- Optimistic UI updates
- Swipeable carousels
- Progressive image loading

## 📈 Performance

- Code splitting
- Lazy loading
- Image optimization
- Firestore query optimization
- Caching strategies

## 🔄 Real-time Features

- Live product updates
- Real-time order status
- Instant cart synchronization
- Push notifications (ready for integration)

## 🧪 Testing

```bash
npm run test
```

## 📝 License

MIT

## 👨‍💼 Author

MK Shop Development Team

---

**Made with ❤️ in India**
