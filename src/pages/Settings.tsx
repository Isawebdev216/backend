import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuthStore } from '@/store/authStore';
import { User, Building2, Bell, Shield, CreditCard, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user } = useAuthStore();
  const [activeSection, setActiveSection] = useState('account');

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'organization', label: 'Organization', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">Settings</h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-primary border border-accent/20 rounded-xl p-2 sm:p-3 md:p-4 space-y-1 sm:space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-3 rounded-lg transition text-xs sm:text-sm md:text-base ${
                      activeSection === section.id
                        ? 'bg-accent text-white'
                        : 'text-gray-300 hover:bg-primary-light hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6 order-1 lg:order-2">
            {activeSection === 'account' && (
              <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Account Settings</h2>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center space-x-4 mb-6">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="w-20 h-20 rounded-full border-4 border-accent"
                    />
                    <button className="px-4 py-2 bg-accent hover:bg-accent-dark text-white rounded-lg transition">
                      Change Avatar
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                    <input
                      type="text"
                      defaultValue={user?.role}
                      disabled
                      className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
                    />
                  </div>

                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'organization' && (
              <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Organization Settings</h2>
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Organization Name
                    </label>
                    <input
                      type="text"
                      defaultValue="IsaWebDev Inc."
                      className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Industry</label>
                    <select className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition">
                      <option>IoT & Smart Devices</option>
                      <option>Manufacturing</option>
                      <option>Healthcare</option>
                      <option>Energy</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Team Size
                    </label>
                    <select className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition">
                      <option>1-10</option>
                      <option>11-50</option>
                      <option>51-200</option>
                      <option>201-1000</option>
                      <option>1000+</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Notification Preferences</h2>
                <div className="space-y-3 sm:space-y-4">
                  {[
                    { label: 'Device Alerts', description: 'Get notified when devices go offline or malfunction' },
                    { label: 'AI Anomalies', description: 'Receive alerts for AI-detected anomalies' },
                    { label: 'System Updates', description: 'Platform updates and maintenance notifications' },
                    { label: 'Weekly Reports', description: 'Receive weekly analytics summary via email' },
                    { label: 'Marketing Emails', description: 'Product updates and promotional content' },
                  ].map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 p-2 sm:p-3 md:p-4 bg-dark/50 rounded-lg border border-gray-700">
                      <div>
                        <h3 className="text-white font-medium">{item.label}</h3>
                        <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={index < 3} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                      </label>
                    </div>
                  ))}
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Security Settings</h2>
                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        className="w-full bg-dark/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                      />
                    </div>
                    <button
                      onClick={handleSave}
                      className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition"
                    >
                      <Save className="w-4 h-4" />
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>

                <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">Two-Factor Authentication</h3>
                  <p className="text-gray-400 mb-4">Add an extra layer of security to your account</p>
                  <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition">
                    Enable 2FA
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'billing' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 md:mb-6">Current Plan</h2>
                  <div className="bg-accent/10 border border-accent/30 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white">Enterprise Plan</h3>
                        <p className="text-gray-400 mt-1">Unlimited devices and AI features</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-accent">$299</p>
                        <p className="text-sm text-gray-400">per month</p>
                      </div>
                    </div>
                    <button className="w-full bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition">
                      Manage Subscription
                    </button>
                  </div>
                </div>

                <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">Payment Method</h3>
                  <div className="bg-dark/50 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-700 mb-3 sm:mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-8 h-8 text-accent" />
                        <div>
                          <p className="text-white font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-gray-400">Expires 12/25</p>
                        </div>
                      </div>
                      <button className="text-accent hover:text-accent-light transition">
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
