import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { TrendingUp, Package, Users, ShoppingCart } from 'lucide-react'
import { getAllOrders } from '../../firebase/services/orderService'
import { getProducts } from '../../firebase/services/productService'

export const DashboardPage = () => {
  const { t } = useTranslation()
  const [stats, setStats] = useState({
    totalRevenue: 0,
    liveOrders: 0,
    totalProducts: 0,
    newUsers: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const orders = await getAllOrders()
        const products = await getProducts()

        const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)
        const liveOrders = orders.filter(
          (order) => order.status !== 'Delivered'
        ).length

        setStats({
          totalRevenue: revenue,
          liveOrders,
          totalProducts: products.length,
          newUsers: 1250,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const cards = [
    {
      title: t('admin.totalRevenue'),
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'from-green-400 to-green-600',
    },
    {
      title: t('admin.liveOrders'),
      value: stats.liveOrders,
      icon: ShoppingCart,
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: t('admin.totalProducts'),
      value: stats.totalProducts,
      icon: Package,
      color: 'from-purple-400 to-purple-600',
    },
    {
      title: t('admin.newUsers'),
      value: stats.newUsers,
      icon: Users,
      color: 'from-orange-400 to-orange-600',
    },
  ]

  return (
    <motion.div
      className="min-h-screen bg-gray-50 p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-8">{t('admin.dashboard')}</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-gradient-to-br ${card.color} text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm font-semibold mb-2">{card.title}</p>
                  <p className="text-3xl font-bold">{card.value}</p>
                </div>
                <Icon className="w-12 h-12 opacity-20" />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h2 className="font-bold text-lg text-gray-800 mb-4">{t('admin.monthlySales')}</h2>
          <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-gray-600">Chart visualization would load here</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h2 className="font-bold text-lg text-gray-800 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((_, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-primary/20 rounded-lg"></div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-gray-800">Order #12345{idx}</p>
                  <p className="text-xs text-gray-600">₹15,999 - Shipped</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
