import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useDeviceStore } from '@/store/deviceStore';
import { AddDeviceModal } from '@/components/modals/AddDeviceModal';
import { Device } from '@/types';
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Activity,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';

const Devices = () => {
  const { devices, deleteDevice } = useDeviceStore();
  const [filteredDevices, setFilteredDevices] = useState<Device[]>(devices);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Update filteredDevices when devices change
  useEffect(() => {
    setFilteredDevices(devices);
  }, [devices]);

  // Simulate live status updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFilteredDevices((prev) =>
        prev.map((device) => {
          // Randomly update some online devices
          if (Math.random() > 0.95 && device.status === 'online') {
            return { ...device, lastSeen: new Date() };
          }
          return device;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Filter devices
  useEffect(() => {
    let filtered = devices;

    if (searchTerm) {
      filtered = filtered.filter(
        (device) =>
          device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          device.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          device.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((device) => device.status === statusFilter);
    }

    setFilteredDevices(filtered);
    setCurrentPage(1);
  }, [searchTerm, statusFilter, devices]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'offline':
        return 'bg-red-500';
      case 'maintenance':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this device?')) {
      deleteDevice(id);
      toast.success('Device deleted successfully');
    }
  };

  // Pagination
  const totalPages = Math.ceil(filteredDevices.length / itemsPerPage);
  const paginatedDevices = filteredDevices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">Device Management</h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              {filteredDevices.length} device{filteredDevices.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition"
          >
            <Plus className="w-5 h-5" />
            <span>Add Device</span>
          </motion.button>
        </div>

        {/* Filters */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, ID, or location..."
                className="w-full bg-dark/50 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-dark/50 border border-gray-700 rounded-lg pl-11 pr-4 py-3 text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition appearance-none"
              >
                <option value="all">All Status</option>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          {paginatedDevices.map((device, index) => (
            <motion.div
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-primary border border-accent/20 rounded-xl p-4 md:p-6 hover:border-accent/50 transition group"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-0 mb-4">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className="relative">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(device.status)}`} />
                    {device.status === 'online' && (
                      <div className={`absolute inset-0 w-3 h-3 rounded-full ${getStatusColor(device.status)} animate-ping`} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base md:text-lg font-semibold text-white truncate">{device.name}</h3>
                    <p className="text-xs md:text-sm text-gray-400 truncate">{device.id}</p>
                  </div>
                </div>
                <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition">
                  <button className="p-2 hover:bg-primary-light rounded-lg transition">
                    <Edit2 className="w-4 h-4 text-gray-400 hover:text-accent" />
                  </button>
                  <button
                    onClick={() => handleDelete(device.id)}
                    className="p-2 hover:bg-primary-light rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2 md:space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-xs md:text-sm">
                  <Activity className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-400">Type:</span>
                  <span className="text-gray-200 font-medium truncate">{device.type}</span>
                </div>
                <div className="flex items-center space-x-2 text-xs md:text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-300 truncate">{device.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-xs md:text-sm">
                  <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-400">Last seen:</span>
                  <span className="text-gray-300 truncate">
                    {device.lastSeen instanceof Date ? device.lastSeen.toLocaleTimeString() : 'Unknown'}
                  </span>
                </div>
              </div>

              {/* Health Score */}
              <div className="pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Health Score</span>
                  <span className={`text-lg font-bold ${getHealthScoreColor(device.healthScore)}`}>
                    {device.healthScore}%
                  </span>
                </div>
                <div className="w-full bg-dark rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${device.healthScore}%` }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className={`h-2 rounded-full ${
                      device.healthScore >= 90
                        ? 'bg-green-500'
                        : device.healthScore >= 70
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-2 sm:px-4 py-2 text-sm sm:text-base bg-primary border border-accent/20 rounded-lg text-gray-300 hover:border-accent disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-2 sm:px-4 py-2 text-sm sm:text-base rounded-lg transition ${
                  currentPage === page
                    ? 'bg-accent text-white'
                    : 'bg-primary border border-accent/20 text-gray-300 hover:border-accent'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-2 sm:px-4 py-2 text-sm sm:text-base bg-primary border border-accent/20 rounded-lg text-gray-300 hover:border-accent disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Add Device Modal */}
      <AddDeviceModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </DashboardLayout>
  );
};

export default Devices;
