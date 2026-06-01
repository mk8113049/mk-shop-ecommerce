import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Grid3x3, ShoppingBag, PackageCheck, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const NAV_ITEMS = [
  { id: 'home', path: '/home', icon: Home, label: 'home' },
  { id: 'categories', path: '/categories', icon: Grid3x3, label: 'categories' },
  { id: 'mall', path: '/mall', icon: ShoppingBag, label: 'mall' },
  { id: 'orders', path: '/orders', icon: PackageCheck, label: 'myOrders' },
  { id: 'account', path: '/account', icon: User, label: 'account' },
]

export const BottomNavigation = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation()

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex justify-around items-center h-20 px-2">
        {NAV_ITEMS.map((item, idx) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/')

          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <motion.div
                className={`p-2 rounded-lg transition ${
                  isActive
                    ? 'bg-gradient-to-br from-primary/20 to-secondary/20'
                    : ''
                }`}
              >
                <Icon className={`w-6 h-6 transition ${
                  isActive ? 'text-primary' : 'text-gray-600'
                }`} />
              </motion.div>
              <span className={`text-xs font-semibold transition ${
                isActive ? 'text-primary' : 'text-gray-600'
              }`}>
                {t(`common.${item.label}`)}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
