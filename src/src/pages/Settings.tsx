import React from 'react';
import { useStore } from '../store/useStore';
import { toast } from '../utils/toast';
import { User, Bell, Shield, Moon, Sun, Monitor } from 'lucide-react';
export const Settings = () => {
  const { theme, toggleTheme } = useStore();
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Settings
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Manage your account preferences and system settings.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="btn-trace-ignite px-4 py-2 bg-gradient-to-r from-slate-800 to-brand-purple text-white rounded-lg text-sm font-medium shadow-sm">
          
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar for Settings (Visual only for this demo) */}
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-brand-purple/10 text-brand-purple font-medium text-sm">
            <User className="w-4 h-4" /> Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition-colors">
            <Monitor className="w-4 h-4" /> Appearance
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition-colors">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition-colors">
            <Shield className="w-4 h-4" /> Security
          </button>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Profile Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-slate-800 to-brand-purple flex items-center justify-center text-white text-lg font-bold border-2 border-slate-200 dark:border-slate-700">
                  TC
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    defaultValue="TEYZIX"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white" />
                  
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    defaultValue="CORE"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white" />
                  
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="admin@teyzix.com"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white" />
                
              </div>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Appearance
            </h3>
            <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">
                  Theme
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Toggle between light and dark mode
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm font-medium">
                
                {theme === 'dark' ?
                <>
                    <Sun className="w-4 h-4" /> Light Mode
                  </> :

                <>
                    <Moon className="w-4 h-4" /> Dark Mode
                  </>
                }
              </button>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Email Notifications
            </h3>
            <div className="space-y-4">
              {[
              {
                id: 'n1',
                label: 'Weekly Reports',
                desc: 'Receive a weekly summary of your metrics.'
              },
              {
                id: 'n2',
                label: 'New Orders',
                desc: 'Get notified when a new order is placed.'
              },
              {
                id: 'n3',
                label: 'System Alerts',
                desc: 'Important updates about the platform.'
              }].
              map((item) =>
              <div
                key={item.id}
                className="flex items-center justify-between">
                
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                    type="checkbox"
                    className="sr-only peer"
                    defaultChecked />
                  
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-purple/30 dark:peer-focus:ring-brand-purple/80 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-purple"></div>
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

};