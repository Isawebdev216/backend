import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, User, LogOut, Settings as SettingsIcon, X } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useDeviceStore } from '@/store/deviceStore';
import { useNavigate } from 'react-router-dom';
import { mockAlerts } from '@/data/mockData';

export const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const { user, logout } = useAuthStore();
  const { devices } = useDeviceStore();
  const navigate = useNavigate();

  const unreadCount = mockAlerts.filter((alert) => !alert.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    // Search in devices
    const results = devices.filter(
      (device) =>
        device.name.toLowerCase().includes(query.toLowerCase()) ||
        device.id.toLowerCase().includes(query.toLowerCase()) ||
        device.location.toLowerCase().includes(query.toLowerCase()) ||
        device.type.toLowerCase().includes(query.toLowerCase())
    );

    setSearchResults(results);
    setShowSearchResults(true);
  };

  const handleDeviceClick = (deviceId: string) => {
    setSearchQuery('');
    setShowSearchResults(false);
    navigate(`/devices?id=${deviceId}`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setShowSearchResults(false);
  };

  return (
    <nav className="bg-primary border-b border-accent/20 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search devices, rules, or analytics..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-dark/50 border border-gray-700 rounded-lg pl-11 pr-11 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-700 rounded transition"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}

            {/* Search Results Dropdown */}
            <AnimatePresence>
              {showSearchResults && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-primary border border-accent/20 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
                >
                  <div className="p-2">
                    {searchResults.map((device) => (
                      <motion.button
                        key={device.id}
                        whileHover={{ backgroundColor: 'rgba(218, 153, 40, 0.1)' }}
                        onClick={() => handleDeviceClick(device.id)}
                        className="w-full text-left px-4 py-3 rounded-lg transition flex items-start justify-between"
                      >
                        <div>
                          <p className="text-white font-medium">{device.name}</p>
                          <p className="text-xs text-gray-400">{device.location}</p>
                          <p className="text-xs text-gray-500">{device.type}</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              device.status === 'online'
                                ? 'bg-green-500/20 text-green-400'
                                : device.status === 'offline'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}
                          >
                            {device.status}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">{device.id}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* No Results */}
            <AnimatePresence>
              {showSearchResults && searchResults.length === 0 && searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-primary border border-accent/20 rounded-lg shadow-lg z-50 p-4"
                >
                  <p className="text-gray-400 text-center text-sm">No devices found matching "{searchQuery}"</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4 ml-6">
          {/* Notifications */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-primary-light transition"
            >
              <Bell className="w-5 h-5 text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </motion.button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-80 bg-primary border border-accent/20 rounded-lg shadow-2xl z-50"
                >
                  <div className="p-4 border-b border-accent/20">
                    <h3 className="text-white font-semibold">Notifications</h3>
                    <p className="text-xs text-gray-400 mt-1">{unreadCount} unread</p>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {mockAlerts.slice(0, 5).map((alert) => (
                      <div
                        key={alert.id}
                        className={`p-4 border-b border-gray-700 hover:bg-primary-light transition ${
                          !alert.read ? 'bg-primary-light/50' : ''
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div
                            className={`w-2 h-2 rounded-full mt-2 ${
                              alert.type === 'error'
                                ? 'bg-red-500'
                                : alert.type === 'warning'
                                ? 'bg-yellow-500'
                                : alert.type === 'success'
                                ? 'bg-green-500'
                                : 'bg-blue-500'
                            }`}
                          />
                          <div className="flex-1">
                            <p className="text-sm text-gray-200">{alert.message}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {alert.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-accent/20">
                    <button className="text-sm text-accent hover:text-accent-light transition">
                      View All Notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary-light transition"
            >
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-8 h-8 rounded-full border-2 border-accent"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.role}</p>
              </div>
            </motion.button>

            {/* User Dropdown */}
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-56 bg-primary border border-accent/20 rounded-lg shadow-2xl z-50"
                >
                  <div className="p-4 border-b border-accent/20">
                    <p className="text-white font-medium">{user?.name}</p>
                    <p className="text-sm text-gray-400">{user?.email}</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={() => {
                        navigate('/settings');
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-primary-light transition text-gray-300"
                    >
                      <SettingsIcon className="w-4 h-4" />
                      <span className="text-sm">Settings</span>
                    </button>
                  </div>
                  <div className="p-2 border-t border-accent/20">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-red-500/10 transition text-red-400"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
};
