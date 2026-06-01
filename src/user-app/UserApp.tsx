import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { SplashScreen } from './pages/SplashScreen'
import { AuthScreen } from './pages/AuthScreen'
import { HomeScreen } from './pages/HomeScreen'
import { ProductDetailsScreen } from './pages/ProductDetailsScreen'
import { CartScreen } from './pages/CartScreen'
import { DeliveryScreen } from './pages/DeliveryScreen'
import { PaymentScreen } from './pages/PaymentScreen'
import { OrderConfirmedScreen } from './pages/OrderConfirmedScreen'
import { OrdersScreen } from './pages/OrdersScreen'
import { AccountScreen } from './pages/AccountScreen'
import { CategoriesScreen } from './pages/CategoriesScreen'
import { BottomNavigation } from './components/BottomNavigation'

const USER_PAGES = ['/home', '/categories', '/mall', '/orders', '/account', '/product']

export const UserApp = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/auth" element={<AuthScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/product/:productId" element={<ProductDetailsScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/delivery" element={<DeliveryScreen />} />
        <Route path="/payment" element={<PaymentScreen />} />
        <Route path="/order-confirmed" element={<OrderConfirmedScreen />} />
        <Route path="/orders" element={<OrdersScreen />} />
        <Route path="/account" element={<AccountScreen />} />
        <Route path="/categories" element={<CategoriesScreen />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <BottomNavigation />
      <Toaster position="top-center" />
    </Router>
  )
}
