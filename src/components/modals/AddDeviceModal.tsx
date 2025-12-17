import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { devicesAPI, Device } from '@/services/quickActionsAPI';
import { useDeviceStore } from '@/store/deviceStore';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDeviceModal = ({ isOpen, onClose }: AddDeviceModalProps) => {
  const [formData, setFormData] = useState<Device>({
    name: '',
    type: 'Sensor',
    location: '',
    firmwareVersion: '1.0.0',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const addDevice = useDeviceStore((state) => state.addDevice);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await devicesAPI.addDevice(formData);
      
      // Add device to store
      addDevice({
        name: formData.name,
        type: formData.type,
        location: formData.location,
        temperature: 22.5,
      });
      
      setSuccess(true);
      toast.success(result.message);
      
      setTimeout(() => {
        setFormData({
          name: '',
          type: 'Sensor',
          location: '',
          firmwareVersion: '1.0.0',
        });
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add device';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="bg-primary border border-accent/20 rounded-xl p-6 shadow-2xl w-full max-w-lg my-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Add New Device</h2>
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-gray-700 rounded transition flex-shrink-0"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {/* Success State */}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-8"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                  >
                    <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                  </motion.div>
                  <p className="text-lg font-semibold text-white text-center">
                    Device Added Successfully!
                  </p>
                  <p className="text-gray-400 text-sm mt-2">Redirecting...</p>
                </motion.div>
              )}

              {/* Error State */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start space-x-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-400 font-medium text-sm">{error}</p>
                  </div>
                </motion.div>
              )}

              {/* Form */}
              {!success && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Device Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Device Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Temperature Sensor A1"
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    />
                  </div>

                  {/* Device Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Device Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    >
                      <option>Sensor</option>
                      <option>Camera</option>
                      <option>Controller</option>
                      <option>Gateway</option>
                      <option>Monitor</option>
                    </select>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Location <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g., Building A - Floor 3"
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    />
                  </div>

                  {/* Firmware Version */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Firmware Version
                    </label>
                    <input
                      type="text"
                      name="firmwareVersion"
                      value={formData.firmwareVersion}
                      onChange={handleInputChange}
                      placeholder="1.0.0"
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-accent hover:bg-accent-light text-dark font-semibold rounded-lg transition disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader className="w-5 h-5 animate-spin" />
                          <span>Adding...</span>
                        </>
                      ) : (
                        <span>Add Device</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
