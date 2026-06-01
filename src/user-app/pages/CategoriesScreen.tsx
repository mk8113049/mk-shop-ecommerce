import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { getActiveCategories } from '../../firebase/services/categoryService'
import { Category } from '../../firebase/services/categoryService'

export const CategoriesScreen = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getActiveCategories()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  const mockCategories = [
    { categoryId: '1', title: 'Electronics', icon: '📱', status: 'active' as const },
    { categoryId: '2', title: 'Saree', icon: '👗', status: 'active' as const },
    { categoryId: '3', title: 'Fashion', icon: '👔', status: 'active' as const },
    { categoryId: '4', title: 'Home & Living', icon: '🏠', status: 'active' as const },
    { categoryId: '5', title: 'Books', icon: '📚', status: 'active' as const },
    { categoryId: '6', title: 'Sports', icon: '⚽', status: 'active' as const },
    { categoryId: '7', title: 'Beauty', icon: '💄', status: 'active' as const },
    { categoryId: '8', title: 'Toys', icon: '🧸', status: 'active' as const },
  ]

  const displayCategories = categories.length > 0 ? categories : mockCategories

  return (
    <motion.div
      className="pb-24 bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow-md p-4 flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate('/home')}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        <h1 className="font-bold text-lg">{t('common.categories')}</h1>
        <div className="w-10" />
      </div>

      {/* Categories Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {displayCategories.map((category, idx) => (
            <motion.button
              key={category.categoryId}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/category/${category.categoryId}`)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition flex flex-col items-center"
            >
              <div className="text-5xl mb-3">{category.icon}</div>
              <h2 className="font-bold text-gray-800 text-center">{category.title}</h2>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
