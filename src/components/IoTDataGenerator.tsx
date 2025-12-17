import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Loader, AlertCircle, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { generateIoTData } from '@/services/iotGeneratorService';

interface GeneratedData {
  deviceId: string;
  deviceName: string;
  sensorData: {
    temperature: number;
    humidity: number;
    pressure: number;
  };
  timestamp: string;
  status: 'online' | 'offline' | 'warning';
  description: string;
}

export const IoTDataGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedData, setGeneratedData] = useState<GeneratedData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateData = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const data = await generateIoTData(prompt);
      setGeneratedData(data);
      toast.success('IoT data generated successfully!');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate data';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
      generateData();
    }
  };

  return (
    <div className="bg-primary border border-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
      <div className="flex items-center space-x-2 sm:space-x-3 mb-3 md:mb-6">
        <div className="p-1.5 sm:p-2 bg-accent/20 rounded-lg flex-shrink-0">
          <Sparkles className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 text-accent" />
        </div>
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">IoT Data Generator</h3>
      </div>

      {/* Input Section */}
      <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
        <label className="block text-xs sm:text-sm font-medium text-gray-300">
          Describe your IoT scenario
        </label>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., Temperature sensor in warehouse..."
            disabled={isLoading}
            className="flex-1 px-2.5 sm:px-3 md:px-4 py-2 sm:py-2.5 text-xs sm:text-sm bg-dark/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition disabled:opacity-50"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={generateData}
            disabled={isLoading}
            className="px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-accent hover:bg-accent-light text-dark font-semibold rounded-lg transition disabled:opacity-50 flex items-center space-x-1 sm:space-x-2 flex-shrink-0"
          >
            {isLoading ? (
              <>
                <Loader className="w-4 sm:w-5 h-4 sm:h-5 animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Send className="w-4 sm:w-5 h-4 sm:h-5" />
                <span className="hidden sm:inline">Generate</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 md:mb-6 p-3 sm:p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-2 sm:gap-3"
        >
          <AlertCircle className="w-4 sm:w-5 h-4 sm:h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-red-400 font-medium text-sm">Error</p>
            <p className="text-red-300 text-xs sm:text-sm break-words">{error}</p>
          </div>
        </motion.div>
      )}

      {/* Generated Data Display */}
      {generatedData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3 md:space-y-4"
        >
          <div className="bg-dark/50 rounded-lg p-3 sm:p-4 md:p-6 space-y-3 md:space-y-4">
            {/* Device Info */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Device ID</p>
                <p className="text-white font-mono text-xs sm:text-sm mt-1 truncate">{generatedData.deviceId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Device Name</p>
                <p className="text-white font-mono text-xs sm:text-sm mt-1 truncate">{generatedData.deviceName}</p>
              </div>
            </div>

            {/* Status Badge */}
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Status</p>
              <div className="inline-block">
                <span
                  className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold ${
                    generatedData.status === 'online'
                      ? 'bg-green-500/20 text-green-400'
                      : generatedData.status === 'warning'
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {generatedData.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Sensor Data */}
            <div className="border-t border-gray-700 pt-3 md:pt-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-2 md:mb-3">Sensor Data</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <div className="bg-primary/50 rounded p-2 sm:p-3">
                  <p className="text-xs text-gray-400">Temperature</p>
                  <p className="text-base sm:text-lg font-semibold text-white mt-1">
                    {generatedData.sensorData.temperature}°C
                  </p>
                </div>
                <div className="bg-primary/50 rounded p-2 sm:p-3">
                  <p className="text-xs text-gray-400">Humidity</p>
                  <p className="text-base sm:text-lg font-semibold text-white mt-1">
                    {generatedData.sensorData.humidity}%
                  </p>
                </div>
                <div className="bg-primary/50 rounded p-2 sm:p-3">
                  <p className="text-xs text-gray-400">Pressure</p>
                  <p className="text-base sm:text-lg font-semibold text-white mt-1">
                    {generatedData.sensorData.pressure} mb
                  </p>
                </div>
              </div>
            </div>

            {/* Timestamp */}
            <div className="border-t border-gray-700 pt-3 md:pt-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Timestamp</p>
              <p className="text-white font-mono text-xs sm:text-sm break-all">{generatedData.timestamp}</p>
            </div>

            {/* Description */}
            <div className="border-t border-gray-700 pt-3 md:pt-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Description</p>
              <p className="text-gray-300 text-xs sm:text-sm">{generatedData.description}</p>
            </div>

            {/* JSON Export */}
            <div className="border-t border-gray-700 pt-3 md:pt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-400 uppercase tracking-wide">JSON Export</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => copyToClipboard(JSON.stringify(generatedData, null, 2))}
                  className="p-1 hover:bg-gray-700 rounded transition"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </motion.button>
              </div>
              <pre className="bg-dark rounded p-2 sm:p-3 text-xs text-gray-300 overflow-x-auto max-w-full break-words whitespace-pre-wrap">
                {JSON.stringify(generatedData, null, 2)}
              </pre>
            </div>
          </div>
        </motion.div>
      )}

      {/* Empty State */}
      {!generatedData && !error && (
        <div className="text-center py-6 md:py-8">
          <Sparkles className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-gray-600 mx-auto mb-2 md:mb-4" />
          <p className="text-xs sm:text-sm text-gray-400">
            Enter a prompt to generate realistic IoT sensor data
          </p>
        </div>
      )}
    </div>
  );
};
