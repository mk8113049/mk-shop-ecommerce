import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Plus, Trash2, Edit2 } from 'lucide-react'
import { getProducts, addProduct, deleteProduct, Product } from '../../firebase/services/productService'
import toast from 'react-hot-toast'

export const ProductManagerPage = () => {
  const { t } = useTranslation()
  const [products, setProducts] = useState<Product[]>([])
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    stock: '',
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const data = await getProducts()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const mockProducts: Product[] = [
    {
      productId: '1',
      name: 'Premium Smartphone',
      category: 'Electronics',
      price: 15999,
      originalPrice: 24999,
      discount: 36,
      images: ['📱'],
      variants: [],
      reviews: [],
      stock: 50,
    },
    {
      productId: '2',
      name: 'Cotton Saree',
      category: 'Saree',
      price: 1299,
      originalPrice: 1999,
      discount: 35,
      images: ['👗'],
      variants: [],
      reviews: [],
      stock: 20,
    },
  ]

  const displayProducts = products.length > 0 ? products : mockProducts

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const discount = Math.round(
        ((parseFloat(formData.originalPrice) - parseFloat(formData.price)) /
          parseFloat(formData.originalPrice)) *
          100
      )

      await addProduct({
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        originalPrice: parseFloat(formData.originalPrice),
        discount,
        images: ['📦'],
        variants: [],
        reviews: [],
        stock: parseInt(formData.stock),
      })
      toast.success('Product added!')
      setFormData({ name: '', category: '', price: '', originalPrice: '', stock: '' })
      setShowModal(false)
      fetchProducts()
    } catch (error) {
      toast.error('Error adding product')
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
        <h1 className="text-4xl font-bold text-gray-800">Product & Variants Manager</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          {t('admin.addNew')}
        </motion.button>
      </div>

      {/* Products Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg overflow-x-auto"
      >
        <table className="w-full">
          <thead className="bg-gradient-to-r from-primary/10 to-secondary/10">
            <tr>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Product ID</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Image</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Name</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Category</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Price</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Stock</th>
              <th className="px-6 py-4 text-left font-bold text-gray-800">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayProducts.map((product) => (
              <tr key={product.productId} className="border-t hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-gray-700 text-sm">{product.productId}</td>
                <td className="px-6 py-4 text-2xl">{product.images[0]}</td>
                <td className="px-6 py-4 font-semibold text-gray-800">{product.name}</td>
                <td className="px-6 py-4 text-gray-700">{product.category}</td>
                <td className="px-6 py-4 font-bold text-primary">₹{product.price}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      product.stock > 10
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <motion.button whileHover={{ scale: 1.1 }} className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg">
                    <Edit2 className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => deleteProduct(product.productId!)}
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
          onClick={() => setShowModal(false)}
        >
          <motion.div
            className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('admin.addNew')} Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Product Name"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
              />
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Category"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
              />
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="Selling Price"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
              />
              <input
                type="number"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                placeholder="Original Price"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
              />
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="Stock"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl outline-none focus:border-primary transition"
              />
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
