import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import { getCategories, addCategory, updateCategory, deleteCategory, Category } from '../../firebase/services/categoryService'
import toast from 'react-hot-toast'

export const CategoryManagerPage = () => {
  const { t } = useTranslation()
  const [categories, setCategories] = useState<Category[]>([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ title: '', icon: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const mockCategories: Category[] = [
    { categoryId: '1', title: 'Electronics', icon: '📱', status: 'active' },
    { categoryId: '2', title: 'Saree', icon: '👗', status: 'active' },
    { categoryId: '3', title: 'Fashion', icon: '👔', status: 'inactive' },
  ]

  const displayCategories = categories.length > 0 ? categories : mockCategories

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.icon) {
      toast.error('Please fill all fields')
      return
    }

    try {
      await addCategory({
        title: formData.title,
        icon: formData.icon,
        status: 'active',
      })
      toast.success('Category added!')
      setFormData({ title: '', icon: '' })
      setShowModal(false)
      fetchCategories()
    } catch (error) {
      toast.error('Error adding category')
    }
  }

  const handleDelete = async (categoryId: string) => {
    try {
      await deleteCategory(categoryId)
      toast.success('Category deleted!')
      fetchCategories()
    } catch (error) {
      toast.error('Error deleting category')
    }
  }

  return (
    <motion.div
      className="min-h-screen bg-gray-50 p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-gray-800">{t('admin.categories')}</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          {t('admin.addNew')}
        </motion.button>
      </div>

      {/* Categories Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden"
      >
        <table className="w-full">
          <thead className="bg-gradient-to-r from-primary/10 to-secondary/10">
            <tr>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Category ID</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Title</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Icon</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Status</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayCategories.map((category, idx) => (
              <tr
                key={category.categoryId}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 text-gray-700">{category.categoryId}</td>
                <td className="px-6 py-4 font-semibold text-gray-800">{category.title}</td>
                <td className="px-6 py-4 text-2xl">{category.icon}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      category.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {category.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg"
                  >
                    <Edit2 className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => handleDelete(category.categoryId!)}
                    className="p-2 hover:bg-red-100 text-red-600 rounded-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowModal(false)}
        >
          <motion.div
            className="bg-white rounded-2xl p-8 max-w-md w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('admin.addNew')} Category</h2>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Electronics"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Icon Emoji
                </label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) =>
                    setFormData({ ...formData, icon: e.target.value })
                  }
                  placeholder="e.g., 📱"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-xl"
                >
                  {t('admin.save')}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setShowModal(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-800 font-bold py-3 rounded-xl"
                >
                  {t('admin.cancel')}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
