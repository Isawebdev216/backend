export interface Device {
  name: string;
  type: string;
  location: string;
  firmwareVersion?: string;
}

export interface Rule {
  name: string;
  condition: string;
  action: string;
  enabled: boolean;
}

export interface Report {
  name: string;
  type: string;
  dateRange: string;
  format: string;
}

export const devicesAPI = {
  async addDevice(device: Device) {
    try {
      // Simulate API call
      console.log('Adding device:', device);
      
      // In a real app, this would be:
      // const response = await fetch('/api/devices', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(device)
      // });
      // return await response.json();
      
      return {
        success: true,
        message: `Device "${device.name}" added successfully`,
        deviceId: `IOT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        data: device
      };
    } catch (error) {
      throw new Error(`Failed to add device: ${error}`);
    }
  }
};

export const rulesAPI = {
  async createRule(rule: Rule) {
    try {
      console.log('Creating rule:', rule);
      
      return {
        success: true,
        message: `Rule "${rule.name}" created successfully`,
        ruleId: `RULE-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        data: rule
      };
    } catch (error) {
      throw new Error(`Failed to create rule: ${error}`);
    }
  }
};

export const reportsAPI = {
  async generateReport(report: Report) {
    try {
      console.log('Generating report:', report);
      
      return {
        success: true,
        message: `Report "${report.name}" generated successfully`,
        reportId: `RPT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        downloadUrl: `/reports/${Date.now()}.pdf`,
        data: report
      };
    } catch (error) {
      throw new Error(`Failed to generate report: ${error}`);
    }
  }
};
