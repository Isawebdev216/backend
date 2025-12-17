import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Smartphone,
  Zap,
  BarChart3,
  Code,
  Settings,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface SidebarProps {
  isMobile?: boolean;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Smartphone, label: 'Devices', path: '/devices' },
  { icon: Zap, label: 'Automation', path: '/automation' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Code, label: 'API & Webhooks', path: '/api' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Sidebar = ({ isMobile }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(!isMobile);
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    if (isMobile) setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-2 bg-primary rounded-lg border border-accent/20 lg:hidden"
        >
          {isOpen ? <X className="w-6 h-6 text-accent" /> : <Menu className="w-6 h-6 text-accent" />}
        </button>
      )}

      {/* Overlay */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-emerald-950 to-black border-r border-emerald-700/30 z-40 flex flex-col shadow-2xl"
          >
            {/* Logo */}
            <div className="p-6 border-b border-emerald-700/30 bg-black/40 backdrop-blur-md">
              <div className="flex items-center justify-center group">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 rounded-lg blur-lg group-hover:blur-xl transition-all duration-300"></div>
                  <img 
                    src="/2.svg" 
                    alt="Logo" 
                    className="w-40 h-40 relative z-10 drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => isMobile && setIsOpen(false)}
                    className="block"
                  >
                    <motion.div
                      whileHover={{ x: 4 }}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition relative overflow-hidden ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                          : 'text-gray-300 hover:bg-emerald-900/40 hover:text-emerald-100 hover:border-l-2 hover:border-emerald-500'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-300"
                          transition={{ type: 'spring', damping: 20 }}
                        />
                      )}
                      <Icon className="w-5 h-5 relative z-10" />
                      <span className="font-medium relative z-10">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-emerald-700/30 bg-black/40 backdrop-blur-md">
              <div className="bg-gradient-to-br from-emerald-950 to-black rounded-lg p-4 space-y-3 border border-emerald-700/20 shadow-lg">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-sm font-medium py-2 px-3 rounded-lg transition shadow-lg hover:shadow-red-900/50"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
