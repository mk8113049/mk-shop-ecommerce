import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, LogOut, Globe, Moon, Sun } from 'lucide-react'
import { useUIStore } from '../../store/uiStore'
import { useAuthStore } from '../../store/authStore'

export const AccountScreen = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)
  const language = useUIStore((state) => state.language)
  const setLanguage = useUIStore((state) => state.setLanguage)
  const theme = useUIStore((state) => state.theme)
  const setTheme = useUIStore((state) => state.setTheme)

  const menuItems = [
    { icon: '👤', label: 'Profile', action: () => {} },
    { icon: '❤️', label: 'Wishlist', action: () => navigate('/wishlist') },
    { icon: '🏠', label: 'Saved Addresses', action: () => {} },
    { icon: '💳', label: 'Saved Cards', action: () => {} },
    { icon: '💬', label: 'Help Center', action: () => {} },
    { icon: '📋', label: 'Terms & Conditions', action: () => {} },
  ]

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'hi' : 'en'
    setLanguage(newLang)
    i18n.changeLanguage(newLang)
  }

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  const handleLogout = () => {
    logout()
    navigate('/auth')
  }

  return (
    <motion.div
      className="pb-24 bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
            👤
          </div>
          <div>
            <h1 className="text-2xl font-bold">John Doe</h1>
            <p className="text-white/80">+91 98765 43210</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-3">
        {menuItems.map((item, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.02, x: 5 }}
            onClick={item.action}
            className="w-full bg-white p-4 rounded-2xl flex items-center gap-3 shadow-md hover:shadow-lg transition"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="flex-1 text-left font-semibold text-gray-800">{item.label}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </motion.button>
        ))}
      </div>

      {/* Settings */}
      <div className="p-4">
        <h2 className="font-bold text-lg text-gray-800 mb-3">⚙️ {t('common.settings')}</h2>
        <div className="space-y-3">
          {/* Language Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={handleLanguageToggle}
            className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-primary" />
              <span className="font-semibold text-gray-800">Language</span>
            </div>
            <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">
              {language === 'en' ? 'English' : 'हिंदी'}
            </span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={handleThemeToggle}
            className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-md hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3">
              {theme === 'light' ? (
                <Moon className="w-6 h-6 text-primary" />
              ) : (
                <Sun className="w-6 h-6 text-primary" />
              )}
              <span className="font-semibold text-gray-800">Theme</span>
            </div>
            <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">
              {theme === 'light' ? 'Light' : 'Dark'}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="p-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full bg-red-50 border-2 border-red-200 text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition hover:bg-red-100"
        >
          <LogOut className="w-5 h-5" />
          {t('common.logout')}
        </motion.button>
      </div>
    </motion.div>
  )
}
