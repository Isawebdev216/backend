import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader, CheckCircle, AlertCircle, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { reportsAPI, Report } from '@/services/quickActionsAPI';

interface ViewReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ViewReportsModal = ({ isOpen, onClose }: ViewReportsModalProps) => {
  const [formData, setFormData] = useState<Report>({
    name: '',
    type: 'device_summary',
    dateRange: 'last_7_days',
    format: 'pdf',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error('Please enter a report name');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await reportsAPI.generateReport(formData);
      setSuccess(true);
      setDownloadUrl(result.downloadUrl);
      toast.success(result.message);

      setTimeout(() => {
        setFormData({
          name: '',
          type: 'device_summary',
          dateRange: 'last_7_days',
          format: 'pdf',
        });
        setSuccess(false);
        setDownloadUrl('');
        onClose();
      }, 2000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate report';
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
                <h2 className="text-2xl font-bold text-white">Generate Report</h2>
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
                    Report Generated Successfully!
                  </p>
                  {downloadUrl && (
                    <motion.a
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      href={downloadUrl}
                      download
                      className="mt-4 px-6 py-2 bg-accent hover:bg-accent-light text-dark font-semibold rounded-lg transition flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Report</span>
                    </motion.a>
                  )}
                  <p className="text-gray-400 text-sm mt-4">Redirecting...</p>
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
                  {/* Report Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Report Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Monthly Device Performance"
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    />
                  </div>

                  {/* Report Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Report Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    >
                      <option value="device_summary">Device Summary</option>
                      <option value="performance">Performance Analysis</option>
                      <option value="anomalies">Anomaly Detection Report</option>
                      <option value="uptime">Uptime & Reliability</option>
                      <option value="data_flow">Data Flow Analysis</option>
                      <option value="energy">Energy Consumption</option>
                    </select>
                  </div>

                  {/* Date Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Date Range <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="dateRange"
                      value={formData.dateRange}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    >
                      <option value="last_7_days">Last 7 Days</option>
                      <option value="last_30_days">Last 30 Days</option>
                      <option value="last_90_days">Last 90 Days</option>
                      <option value="last_year">Last Year</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  {/* Format */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      File Format <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="format"
                      value={formData.format}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      className="w-full px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
                    >
                      <option value="pdf">PDF</option>
                      <option value="csv">CSV</option>
                      <option value="excel">Excel</option>
                      <option value="json">JSON</option>
                    </select>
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
                          <span>Generating...</span>
                        </>
                      ) : (
                        <span>Generate</span>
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
