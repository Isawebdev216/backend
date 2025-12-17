import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  color?: string;
}

export const StatCard = ({ title, value, change, changeType = 'neutral', icon: Icon, color = 'accent' }: StatCardProps) => {
  const changeColor = changeType === 'positive' ? 'text-green-500' : changeType === 'negative' ? 'text-red-500' : 'text-gray-400';
  
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-primary border border-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 hover:glow-accent-sm transition"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2 truncate">{title}</p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">{value}</h3>
          {change && (
            <p className={`text-xs sm:text-sm ${changeColor} truncate`}>
              {change}
            </p>
          )}
        </div>
        <div className={`p-2 sm:p-3 bg-accent/20 rounded-lg flex-shrink-0`}>
          <Icon className={`w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 text-accent`} />
        </div>
      </div>
    </motion.div>
  );
};
