import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockEnergyData, mockDeviceTypeData, mockAnomalyData } from '@/data/mockData';
import { Calendar } from 'lucide-react';

const Analytics = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'predictive', label: 'Predictive Maintenance' },
    { id: 'energy', label: 'Energy Insights' },
    { id: 'anomaly', label: 'Anomaly History' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">Analytics & Reports</h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">Comprehensive insights into your IoT ecosystem</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-primary border border-accent/20 rounded-lg text-gray-300 hover:border-accent transition">
              <Calendar className="w-4 h-4" />
              <span>Last 30 Days</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-primary border border-accent/20 rounded-xl p-1 sm:p-2">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-2 sm:px-3 md:px-6 py-1.5 sm:py-2 md:py-3 text-xs sm:text-sm md:text-base rounded-lg font-medium transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-gray-400 hover:text-white hover:bg-primary-light'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Device Types Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
              <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-4">Device Types Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockDeviceTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mockDeviceTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0A4531',
                        border: '1px solid #DA9928',
                        borderRadius: '8px',
                        color: '#E5E7EB',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-4">Weekly Anomaly Detection</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnomalyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="timestamp" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0A4531',
                        border: '1px solid #DA9928',
                        borderRadius: '8px',
                        color: '#E5E7EB',
                      }}
                    />
                    <Bar dataKey="value" fill="#EF4444" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Energy Consumption */}
            <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-4">Energy Consumption Trend</h3>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={mockEnergyData}>
                  <defs>
                    <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#DA9928" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#DA9928" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="timestamp" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A4531',
                      border: '1px solid #DA9928',
                      borderRadius: '8px',
                      color: '#E5E7EB',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#DA9928"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorEnergy)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'predictive' && (
          <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Predictive Maintenance Insights</h3>
            <div className="space-y-4">
              {[
                { device: 'HVAC Controller', risk: 'High', days: 2, score: 87 },
                { device: 'Smart Lock - Room 301', risk: 'Critical', days: 1, score: 95 },
                { device: 'Energy Monitor', risk: 'Low', days: 15, score: 23 },
              ].map((item, index) => (
                <div key={index} className="bg-dark/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-semibold">{item.device}</h4>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.risk === 'Critical'
                          ? 'bg-red-500/20 text-red-500'
                          : item.risk === 'High'
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : 'bg-green-500/20 text-green-500'
                      }`}
                    >
                      {item.risk} Risk
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">
                    Predicted failure in {item.days} day{item.days !== 1 ? 's' : ''}
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-dark rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          item.risk === 'Critical'
                            ? 'bg-red-500'
                            : item.risk === 'High'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-400">{item.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'energy' && (
          <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 md:mb-6">Energy Optimization Insights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-6 mb-6">
              <div className="bg-dark/50 rounded-lg p-3 sm:p-4 md:p-6">
                <h4 className="text-gray-400 text-sm mb-2">Total Consumption</h4>
                <p className="text-3xl font-bold text-white">24.8 kWh</p>
                <p className="text-sm text-green-500 mt-2">-8% vs last month</p>
              </div>
              <div className="bg-dark/50 rounded-lg p-6">
                <h4 className="text-gray-400 text-sm mb-2">Cost Savings</h4>
                <p className="text-3xl font-bold text-white">$342</p>
                <p className="text-sm text-green-500 mt-2">AI optimized</p>
              </div>
              <div className="bg-dark/50 rounded-lg p-6">
                <h4 className="text-gray-400 text-sm mb-2">Carbon Footprint</h4>
                <p className="text-3xl font-bold text-white">1.2 tons</p>
                <p className="text-sm text-green-500 mt-2">-12% reduction</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={mockEnergyData}>
                <defs>
                  <linearGradient id="colorEnergy2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="timestamp" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A4531',
                    border: '1px solid #DA9928',
                    borderRadius: '8px',
                    color: '#E5E7EB',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10B981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorEnergy2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'anomaly' && (
          <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Anomaly Detection History</h3>
            <div className="space-y-3">
              {[
                { time: '2 hours ago', type: 'Temperature Spike', severity: 'High', device: 'IOT-004' },
                { time: '5 hours ago', type: 'Unusual Pattern', severity: 'Medium', device: 'IOT-002' },
                { time: '1 day ago', type: 'Connectivity Loss', severity: 'Critical', device: 'IOT-005' },
                { time: '2 days ago', type: 'Power Fluctuation', severity: 'Low', device: 'IOT-001' },
              ].map((anomaly, index) => (
                <div key={index} className="bg-dark/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">{anomaly.type}</h4>
                      <p className="text-sm text-gray-400 mt-1">
                        {anomaly.device} • {anomaly.time}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        anomaly.severity === 'Critical'
                          ? 'bg-red-500/20 text-red-500'
                          : anomaly.severity === 'High'
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : anomaly.severity === 'Medium'
                          ? 'bg-blue-500/20 text-blue-500'
                          : 'bg-green-500/20 text-green-500'
                      }`}
                    >
                      {anomaly.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
