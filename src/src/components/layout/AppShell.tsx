import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Footer } from './Footer';
import { ToastContainer } from '../../utils/toast';
import { AnimatePresence, motion } from 'framer-motion';
import { useScreenInit } from '../../../useScreenInit.js';
interface AppShellProps {
  children: (activeTab: string) => React.ReactNode;
}
export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { theme } = useStore();
  const screenInit = useScreenInit();
  const [activeTab, setActiveTab] = useState(
    screenInit?.activeTab ?? 'dashboard'
  );
  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  return (
    <React.Fragment>
    <div className="min-h-screen flex flex-col w-full bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <ToastContainer />
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col min-w-0 min-h-0 md:pl-[260px] md:pb-16 transition-all duration-300">
        <Header title={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden overflow-y-auto min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.2
              }}
              >
               
               {children(activeTab)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
    <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </React.Fragment>);
};