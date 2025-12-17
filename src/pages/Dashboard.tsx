import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { IoTNetworkMap } from '@/components/IoTNetworkMap';
import { DataIngestionChart } from '@/components/DataIngestionChart';
import { RecentAlertsFeed } from '@/components/RecentAlertsFeed';
import { IoTDataGenerator } from '@/components/IoTDataGenerator';
import { AddDeviceModal } from '@/components/modals/AddDeviceModal';
import { CreateRuleModal } from '@/components/modals/CreateRuleModal';
import { ViewReportsModal } from '@/components/modals/ViewReportsModal';
import { Smartphone, Activity, AlertTriangle, Bell, Plus, FileText, Zap } from 'lucide-react';
import { mockDevices, mockAlerts } from '@/data/mockData';

const Dashboard = () => {
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [showCreateRule, setShowCreateRule] = useState(false);
  const [showViewReports, setShowViewReports] = useState(false);
  const totalDevices = mockDevices.length;
  const activeDevices = mockDevices.filter(d => d.status === 'online').length;
  const todayAnomalies = mockAlerts.filter(a => a.type === 'warning' || a.type === 'error').length;
  const unreadAlerts = mockAlerts.filter(a => !a.read).length;

  const quickActions = [
    { icon: Plus, label: 'Add Device', color: 'accent', action: () => setShowAddDevice(true) },
    { icon: Zap, label: 'Create Rule', color: 'accent', action: () => setShowCreateRule(true) },
    { icon: FileText, label: 'View Reports', color: 'accent', action: () => setShowViewReports(true) },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">Dashboard Overview</h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400">Monitor your IoT ecosystem in real-time</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          <StatCard
            title="Total Devices"
            value={totalDevices}
            change="+12% from last month"
            changeType="positive"
            icon={Smartphone}
          />
          <StatCard
            title="Active Connections"
            value={activeDevices}
            change={`${Math.round((activeDevices / totalDevices) * 100)}% uptime`}
            changeType="positive"
            icon={Activity}
          />
          <StatCard
            title="AI Anomalies Today"
            value={todayAnomalies}
            change="-5% from yesterday"
            changeType="positive"
            icon={AlertTriangle}
          />
          <StatCard
            title="Predictive Alerts"
            value={unreadAlerts}
            change="Requires attention"
            changeType="neutral"
            icon={Bell}
          />
        </div>

        {/* Network Map & Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          <IoTNetworkMap />
          <DataIngestionChart />
        </div>

        {/* IoT Data Generator */}
        <IoTDataGenerator />

        {/* Alerts & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          <div className="lg:col-span-2">
            <RecentAlertsFeed />
          </div>
          
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {/* Quick Actions */}
            <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-3 sm:mb-4">Quick Actions</h3>
              <div className="space-y-2 sm:space-y-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={action.action}
                      className="w-full flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 md:p-4 bg-dark/50 hover:bg-primary-light border border-gray-700 hover:border-accent/50 rounded-lg transition"
                    >
                      <div className="p-1.5 sm:p-2 bg-accent/20 rounded-lg flex-shrink-0">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                      </div>
                      <span className="text-xs sm:text-sm md:text-base text-gray-200 font-medium truncate">{action.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-3 sm:mb-4">System Status</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-400">API Status</span>
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 text-xs sm:text-sm font-medium">Operational</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-400">Database</span>
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 text-xs sm:text-sm font-medium">Healthy</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-400">AI Engine</span>
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 text-xs sm:text-sm font-medium">Running</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-400">Message Queue</span>
                  <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                    <span className="text-yellow-500 text-xs sm:text-sm font-medium">High Load</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* Modals */}
      <AddDeviceModal isOpen={showAddDevice} onClose={() => setShowAddDevice(false)} />
      <CreateRuleModal isOpen={showCreateRule} onClose={() => setShowCreateRule(false)} />
      <ViewReportsModal isOpen={showViewReports} onClose={() => setShowViewReports(false)} />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
