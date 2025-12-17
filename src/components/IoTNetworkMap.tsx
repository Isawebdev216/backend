import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NetworkNode {
  id: number;
  x: number;
  y: number;
  status: 'online' | 'offline' | 'warning';
  label: string;
}

export const IoTNetworkMap = () => {
  const [nodes, setNodes] = useState<NetworkNode[]>([]);

  useEffect(() => {
    // Generate network nodes
    const generatedNodes: NetworkNode[] = [
      { id: 0, x: 50, y: 50, status: 'online', label: 'Hub' },
      { id: 1, x: 20, y: 30, status: 'online', label: 'S1' },
      { id: 2, x: 80, y: 30, status: 'online', label: 'S2' },
      { id: 3, x: 30, y: 70, status: 'warning', label: 'S3' },
      { id: 4, x: 70, y: 70, status: 'online', label: 'S4' },
      { id: 5, x: 15, y: 15, status: 'online', label: 'D1' },
      { id: 6, x: 85, y: 15, status: 'offline', label: 'D2' },
      { id: 7, x: 50, y: 85, status: 'online', label: 'D3' },
    ];
    setNodes(generatedNodes);
  }, []);

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'online': return '#10B981';
      case 'warning': return '#F59E0B';
      case 'offline': return '#EF4444';
      default: return '#DA9928';
    }
  };

  return (
    <div className="bg-primary border border-accent/20 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6">
      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-3 md:mb-4">Live IoT Network Map</h3>
      <div className="relative w-full h-64 sm:h-80 md:h-96 bg-dark/50 rounded-lg overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {/* Connection lines */}
          {nodes.map((node, i) => {
            if (node.id === 0) return null; // Hub
            const hub = nodes[0];
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${hub.x}%`}
                y1={`${hub.y}%`}
                x2={`${node.x}%`}
                y2={`${node.y}%`}
                stroke="#DA9928"
                strokeWidth="2"
                strokeOpacity="0.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.1 }}
              />
            );
          })}

          {/* Data flow animation */}
          {nodes.map((node, i) => {
            if (node.id === 0 || node.status === 'offline') return null;
            const hub = nodes[0];
            return (
              <motion.circle
                key={`flow-${i}`}
                r="3"
                fill="#DA9928"
                initial={{ cx: `${hub.x}%`, cy: `${hub.y}%` }}
                animate={{
                  cx: [`${hub.x}%`, `${node.x}%`, `${hub.x}%`],
                  cy: [`${hub.y}%`, `${node.y}%`, `${hub.y}%`],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'linear',
                }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => (
            <g key={`node-${node.id}`}>
              {/* Pulse effect */}
              {node.status === 'online' && (
                <motion.circle
                  cx={`${node.x}%`}
                  cy={`${node.y}%`}
                  r="12"
                  fill={getNodeColor(node.status)}
                  opacity="0.3"
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
              
              {/* Node circle */}
              <circle
                cx={`${node.x}%`}
                cy={`${node.y}%`}
                r={node.id === 0 ? '12' : '8'}
                fill={getNodeColor(node.status)}
              />
              
              {/* Label */}
              <text
                x={`${node.x}%`}
                y={`${node.y + 5}%`}
                textAnchor="middle"
                fill="#E5E7EB"
                fontSize="10"
                fontWeight="bold"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-dark/80 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span className="text-xs text-gray-300">Online</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span className="text-xs text-gray-300">Warning</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span className="text-xs text-gray-300">Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
};
