import React from 'react'
import { motion } from 'framer-motion'

const SettingsPage = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Manage your account preferences
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-slate-900 rounded-lg shadow-card p-8"
        >
          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
              <h3 className="text-lg font-semibold mb-4">Profile Settings</h3>
              <p className="text-slate-600 dark:text-slate-400">Update your profile information</p>
            </div>
            <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
              <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
              <p className="text-slate-600 dark:text-slate-400">Control your notifications</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Privacy & Security</h3>
              <p className="text-slate-600 dark:text-slate-400">Manage your privacy settings</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SettingsPage
