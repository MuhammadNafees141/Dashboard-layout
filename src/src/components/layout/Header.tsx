import React, { useEffect, useState, useRef } from 'react';
import { useStore } from '../../store/useStore';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Check } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface HeaderProps {
  title: string;
  setActiveTab: (tab: string) => void;
}
export const Header: React.FC<HeaderProps> = ({ title, setActiveTab }) => {
  const { theme, toggleTheme, toggleSidebar, setTableFilters } = useStore();
  const [time, setTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [unreadCount, setUnreadCount] = useState(3);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
      notifRef.current &&
      !notifRef.current.contains(event.target as Node))
      {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);
  const notifications = [
  {
    id: 1,
    title: 'New Order #8924',
    desc: 'A new order has been placed.',
    time: '5m ago',
    unread: true
  },
  {
    id: 2,
    title: 'Report Generated',
    desc: 'Monthly revenue report is ready.',
    time: '1h ago',
    unread: true
  },
  {
    id: 3,
    title: 'Server Update',
    desc: 'System maintenance scheduled.',
    time: '2h ago',
    unread: true
  }];

  const handleMarkAllRead = () => {
    setUnreadCount(0);
  };
  return (
    <header className="h-16 glass-card border-x-0 border-t-0 sticky top-0 z-30 flex items-center justify-between px-2 sm:px-6">
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
          
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white capitalize truncate">
            {title}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Last updated:{' '}
            {time.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-4">
        {/* Global Search */}
        <div className="hidden md:flex relative group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-purple transition-colors" />
          <input
            type="text"
            placeholder="Search anything..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && globalSearch.trim()) {
                setTableFilters({ search: globalSearch.trim(), page: 1 });
                setActiveTab('customers');
              }
            }}
            className="pl-9 pr-4 py-2 w-64 bg-slate-100 dark:bg-slate-900/50 border border-transparent dark:border-slate-700/50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white" />
          </div>

        <button
          onClick={() => setActiveTab('customers')}
          className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors md:hidden">
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative"
          aria-label="Toggle theme">
          
          {theme === 'dark' ?
          <Sun className="w-5 h-5" /> :

          <Moon className="w-5 h-5" />
          }
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
            aria-label="Notifications"
            aria-expanded={showNotifications}>
            
            <Bell className="w-5 h-5" />
            {unreadCount > 0 &&
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-coral rounded-full border-2 border-white dark:border-slate-900" />
            }
          </button>

          <AnimatePresence>
            {showNotifications &&
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: 10,
                scale: 0.95
              }}
              transition={{
                duration: 0.15
              }}
              className="fixed sm:absolute right-4 sm:right-0 top-16 sm:top-full sm:mt-2 w-[calc(100vw-2rem)] sm:w-80 bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden z-[9999] border border-slate-200 dark:border-slate-700">
              
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    Notifications
                  </h3>
                  {unreadCount > 0 &&
                <button
                  onClick={handleMarkAllRead}
                  className="text-xs text-brand-purple hover:text-brand-purple/80 font-medium flex items-center gap-1">
                  
                      <Check className="w-3 h-3" /> Mark all read
                    </button>
                }
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.map((notif) =>
                <div
                  key={notif.id}
                  className="p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                  
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-medium text-slate-900 dark:text-white">
                          {notif.title}
                        </h4>
                        <span className="text-xs text-slate-500 whitespace-nowrap">
                          {notif.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {notif.desc}
                      </p>
                    </div>
                )}
                </div>
                <div className="p-3 text-center border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                  <button className="text-sm text-brand-purple font-medium hover:underline">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

        {/* User Dropdown */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1 pr-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
            aria-expanded={showUserMenu}>
            
<div className="w-8 h-8 rounded-full bg-gradient-to-r from-slate-800 to-brand-purple flex items-center justify-center text-white text-xs font-bold border border-slate-200 dark:border-slate-700">
                  TC
                </div>
            
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium text-slate-900 dark:text-white leading-none">
                TEYZIX CORE
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Admin
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
          </button>

          <AnimatePresence>
            {showUserMenu &&
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: 10,
                scale: 0.95
              }}
              transition={{
                duration: 0.15
              }}
              className="fixed sm:absolute right-4 sm:right-0 top-16 sm:top-full sm:mt-2 w-[calc(100vw-2rem)] sm:w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden z-[9999] border border-slate-200 dark:border-slate-700 py-1">
              
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 sm:hidden">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    TEYZIX CORE
                  </p>
                  <p className="text-xs text-slate-500">Admin</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">
                  <User className="w-4 h-4" /> Profile
                </button>
                <button
                onClick={() => {
                  setActiveTab('settings');
                  setShowUserMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">
                
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <div className="h-px bg-slate-200 dark:bg-slate-700 my-1" />
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Log out
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </header>);

};