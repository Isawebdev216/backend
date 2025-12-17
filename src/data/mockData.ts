import { Device, Alert, AutomationRule, ApiKey, Webhook } from '@/types';

export interface ChartDataPoint {
  timestamp: string;
  value: number;
  label?: string;
}

// Mock Devices Data
export const mockDevices: Device[] = [
  {
    id: 'IOT-001',
    name: 'Smart Temperature Sensor',
    type: 'Sensor',
    status: 'online',
    location: 'Building A - Floor 3',
    lastSeen: new Date(),
    healthScore: 98,
    temperature: 22.5,
    uptime: 99.8,
  },
  {
    id: 'IOT-002',
    name: 'Security Camera - Main Entrance',
    type: 'Camera',
    status: 'online',
    location: 'Building A - Entrance',
    lastSeen: new Date(Date.now() - 2 * 60000),
    healthScore: 95,
    uptime: 99.2,
  },
  {
    id: 'IOT-003',
    name: 'HVAC Controller',
    type: 'Controller',
    status: 'maintenance',
    location: 'Building B - Mechanical Room',
    lastSeen: new Date(Date.now() - 30 * 60000),
    healthScore: 75,
    uptime: 92.1,
  },
  {
    id: 'IOT-004',
    name: 'Energy Monitor',
    type: 'Sensor',
    status: 'online',
    location: 'Building A - Server Room',
    lastSeen: new Date(),
    healthScore: 100,
    uptime: 99.9,
  },
  {
    id: 'IOT-005',
    name: 'Smart Lock - Room 301',
    type: 'Actuator',
    status: 'offline',
    location: 'Building A - Floor 3',
    lastSeen: new Date(Date.now() - 4 * 3600000),
    healthScore: 45,
    uptime: 85.3,
  },
  {
    id: 'IOT-006',
    name: 'Air Quality Monitor',
    type: 'Sensor',
    status: 'online',
    location: 'Building B - Floor 1',
    lastSeen: new Date(),
    healthScore: 92,
    temperature: 21.8,
    uptime: 98.5,
  },
  {
    id: 'IOT-007',
    name: 'Smart Lighting System',
    type: 'Actuator',
    status: 'online',
    location: 'Building A - Floor 2',
    lastSeen: new Date(Date.now() - 5 * 60000),
    healthScore: 88,
    uptime: 97.2,
  },
  {
    id: 'IOT-008',
    name: 'Water Flow Sensor',
    type: 'Sensor',
    status: 'online',
    location: 'Building B - Basement',
    lastSeen: new Date(),
    healthScore: 96,
    uptime: 99.1,
  },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: 'ALT-001',
    type: 'warning',
    message: 'Temperature spike detected in Server Room',
    deviceId: 'IOT-004',
    timestamp: new Date(Date.now() - 5 * 60000),
    read: false,
  },
  {
    id: 'ALT-002',
    type: 'error',
    message: 'Smart Lock offline - requires attention',
    deviceId: 'IOT-005',
    timestamp: new Date(Date.now() - 15 * 60000),
    read: false,
  },
  {
    id: 'ALT-003',
    type: 'info',
    message: 'HVAC scheduled maintenance completed',
    deviceId: 'IOT-003',
    timestamp: new Date(Date.now() - 30 * 60000),
    read: true,
  },
  {
    id: 'ALT-004',
    type: 'success',
    message: 'New device successfully connected',
    deviceId: 'IOT-008',
    timestamp: new Date(Date.now() - 2 * 3600000),
    read: true,
  },
  {
    id: 'ALT-005',
    type: 'warning',
    message: 'AI detected unusual pattern in Building A power consumption',
    timestamp: new Date(Date.now() - 3 * 3600000),
    read: false,
  },
];

// Mock Automation Rules
export const mockAutomationRules: AutomationRule[] = [
  {
    id: 'RULE-001',
    name: 'Temperature Alert System',
    description: 'Notify when temperature exceeds 25°C in server room',
    enabled: true,
    trigger: 'Temperature > 25°C',
    action: 'Send Alert + Activate Cooling',
    lastTriggered: new Date(Date.now() - 2 * 3600000),
    timesTriggered: 47,
  },
  {
    id: 'RULE-002',
    name: 'Energy Optimization',
    description: 'AI-powered energy saving during off-peak hours',
    enabled: true,
    trigger: 'Off-peak Hours Detected',
    action: 'Reduce HVAC Load + Dim Lights',
    lastTriggered: new Date(Date.now() - 12 * 3600000),
    timesTriggered: 312,
  },
  {
    id: 'RULE-003',
    name: 'Security Protocol',
    description: 'Lock all access points after business hours',
    enabled: true,
    trigger: 'Time = 6:00 PM',
    action: 'Activate All Smart Locks',
    lastTriggered: new Date(Date.now() - 18 * 3600000),
    timesTriggered: 89,
  },
  {
    id: 'RULE-004',
    name: 'Predictive Maintenance Alert',
    description: 'AI predicts device failure within 48 hours',
    enabled: false,
    trigger: 'AI Anomaly Score > 0.85',
    action: 'Create Maintenance Ticket',
    timesTriggered: 15,
  },
  {
    id: 'RULE-005',
    name: 'Air Quality Response',
    description: 'Improve ventilation when air quality drops',
    enabled: true,
    trigger: 'Air Quality Index < 50',
    action: 'Increase Ventilation Rate',
    lastTriggered: new Date(Date.now() - 5 * 3600000),
    timesTriggered: 23,
  },
];

// Mock API Keys
export const mockApiKeys: ApiKey[] = [
  {
    id: 'KEY-001',
    name: 'Production API Key',
    key: 'isa_live_pk_3x4mpl3k3y1234567890abcdef',
    created: new Date(Date.now() - 90 * 24 * 3600000),
    lastUsed: new Date(Date.now() - 2 * 60000),
    status: 'active',
  },
  {
    id: 'KEY-002',
    name: 'Development Key',
    key: 'isa_test_sk_t3stk3y9876543210fedcba',
    created: new Date(Date.now() - 30 * 24 * 3600000),
    lastUsed: new Date(Date.now() - 3600000),
    status: 'active',
  },
  {
    id: 'KEY-003',
    name: 'Legacy Integration',
    key: 'isa_live_pk_l3g4cyk3y0987654321xyz',
    created: new Date(Date.now() - 180 * 24 * 3600000),
    status: 'revoked',
  },
];

// Mock Webhooks
export const mockWebhooks: Webhook[] = [
  {
    id: 'WH-001',
    url: 'https://api.example.com/webhooks/iot-events',
    events: ['device.connected', 'device.disconnected', 'alert.created'],
    status: 'active',
    created: new Date(Date.now() - 60 * 24 * 3600000),
    lastTriggered: new Date(Date.now() - 10 * 60000),
  },
  {
    id: 'WH-002',
    url: 'https://monitoring.example.com/receive',
    events: ['anomaly.detected', 'maintenance.required'],
    status: 'active',
    created: new Date(Date.now() - 45 * 24 * 3600000),
    lastTriggered: new Date(Date.now() - 2 * 3600000),
  },
  {
    id: 'WH-003',
    url: 'https://alerts.example.com/iot',
    events: ['alert.critical'],
    status: 'inactive',
    created: new Date(Date.now() - 15 * 24 * 3600000),
  },
];

// Mock Chart Data - 24 hours
export const generateMockChartData = (hours: number = 24): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = Date.now();
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600000);
    const hour = timestamp.getHours();
    
    // Simulate realistic IoT data ingestion pattern
    const baseValue = 1000;
    const variation = Math.sin(hour * 0.5) * 200;
    const noise = Math.random() * 100;
    
    data.push({
      timestamp: timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: Math.round(baseValue + variation + noise),
    });
  }
  
  return data;
};

export const mockEnergyData: ChartDataPoint[] = [
  { timestamp: 'Jan', value: 4200, label: 'Building A' },
  { timestamp: 'Feb', value: 3800, label: 'Building A' },
  { timestamp: 'Mar', value: 4100, label: 'Building A' },
  { timestamp: 'Apr', value: 3900, label: 'Building A' },
  { timestamp: 'May', value: 4400, label: 'Building A' },
  { timestamp: 'Jun', value: 4800, label: 'Building A' },
];

export const mockDeviceTypeData = [
  { name: 'Sensors', value: 42, color: '#DA9928' },
  { name: 'Cameras', value: 18, color: '#10B981' },
  { name: 'Controllers', value: 15, color: '#F59E0B' },
  { name: 'Actuators', value: 25, color: '#0A4531' },
];

export const mockAnomalyData: ChartDataPoint[] = [
  { timestamp: 'Mon', value: 3 },
  { timestamp: 'Tue', value: 7 },
  { timestamp: 'Wed', value: 2 },
  { timestamp: 'Thu', value: 5 },
  { timestamp: 'Fri', value: 9 },
  { timestamp: 'Sat', value: 1 },
  { timestamp: 'Sun', value: 4 },
];
