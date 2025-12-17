import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateMockChartData, ChartDataPoint } from '@/data/mockData';

export const DataIngestionChart = () => {
  const [data, setData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    // Initial data
    setData(generateMockChartData(24));

    // Simulate real-time updates
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1)];
        const lastValue = prevData[prevData.length - 1].value;
        const variation = (Math.random() - 0.5) * 200;
        
        newData.push({
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          value: Math.max(800, Math.min(1400, lastValue + variation)),
        });
        
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary border border-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 md:mb-4">
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">Data Ingestion Rate</h3>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Messages/min - Last 24h</p>
        </div>
        <div className="flex items-center space-x-2 flex-shrink-0">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-xs sm:text-sm text-gray-400">Live</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="timestamp" 
            stroke="#9CA3AF"
            style={{ fontSize: '10px' }}
          />
          <YAxis 
            stroke="#9CA3AF"
            style={{ fontSize: '10px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0A4531',
              border: '1px solid #DA9928',
              borderRadius: '8px',
              color: '#E5E7EB',
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#DA9928"
            strokeWidth={3}
            dot={false}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
