import React from 'react';
import { useStore } from '../../store/useStore';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  FileText,
  Settings,
  X,
  Hexagon } from
'lucide-react';
import { clsx } from 'clsx';
const navItems = [
{
  id: 'dashboard',
  label: 'Dashboard',
  icon: LayoutDashboard
},
{
  id: 'analytics',
  label: 'Analytics',
  icon: BarChart3
},
{
  id: 'customers',
  label: 'Customers',
  icon: Users
},
{
  id: 'orders',
  label: 'Orders',
  icon: ShoppingCart
},
{
  id: 'reports',
  label: 'Reports',
  icon: FileText
},
{
  id: 'settings',
  label: 'Settings',
  icon: Settings
}];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab
}) => {
  const { sidebarOpen, setSidebarOpen } = useStore();
  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen &&
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] md:hidden"
        onClick={() => setSidebarOpen(false)} />

      }

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed top-0 left-0 h-[90vh] w-[260px] bg-sidebar text-slate-300 z-[60] md:z-50 transition-transform duration-300 ease-in-out flex flex-col border-r border-slate-800 overflow-y-auto',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}>
        
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-brand-purple to-brand-teal text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]">
              <Hexagon className="w-5 h-5 fill-white/20" />
            </div>
            <span className="font-bold text-lg tracking-wide text-white">
              TEYZIX <span className="font-light opacity-70">CORE</span>
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 hover:bg-slate-800 rounded-md text-slate-400">
            
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
            Menu
          </div>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={clsx(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium',
                  isActive ?
                  'bg-gradient-to-r from-brand-purple/20 to-transparent text-white border-l-2 border-brand-purple' :
                  'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border-l-2 border-transparent'
                )}>
                
                <Icon
                  className={clsx(
                    'w-5 h-5 transition-colors',
                    isActive ?
                    'text-brand-purple' :
                    'text-slate-500 group-hover:text-slate-300'
                  )} />
                
                {item.label}
              </button>);

          })}
        </nav>
      </aside>
    </>);

};