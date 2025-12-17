import { motion } from 'framer-motion';
import { mockAlerts } from '@/data/mockData';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

export const RecentAlertsFeed = () => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="w-4 sm:w-5 h-4 sm:h-5 text-red-500 flex-shrink-0" />;
      case 'warning': return <AlertTriangle className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-500 flex-shrink-0" />;
      case 'success': return <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />;
      default: return <Info className="w-4 sm:w-5 h-4 sm:h-5 text-blue-500 flex-shrink-0" />;
    }
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="bg-primary border border-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-3 md:mb-4">Recent Alerts</h3>
      
      <div className="space-y-2 sm:space-y-3">
        {mockAlerts.slice(0, 6).map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-start space-x-2 sm:space-x-3 p-2 sm:p-3 md:p-4 rounded-lg border transition hover:border-accent/50 ${
              alert.read ? 'bg-dark/30 border-gray-700' : 'bg-primary-light border-accent/30'
            }`}
          >
            <div className="mt-0.5 flex-shrink-0">{getAlertIcon(alert.type)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed line-clamp-2">{alert.message}</p>
              <div className="flex items-center space-x-2 sm:space-x-3 mt-1 sm:mt-2 flex-wrap">
                <span className="text-xs text-gray-500">{getTimeAgo(alert.timestamp)}</span>
                {alert.deviceId && (
                  <span className="text-xs text-accent">{alert.deviceId}</span>
                )}
              </div>
            </div>
            {!alert.read && (
              <div className="w-2 h-2 bg-accent rounded-full mt-1 flex-shrink-0" />
            )}
          </motion.div>
        ))}
      </div>
      
      <button className="w-full mt-3 md:mt-4 py-1.5 sm:py-2 text-xs sm:text-sm text-accent hover:text-accent-light transition">
        View All Alerts →
      </button>
    </div>
  );
};
