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

const API_KEY = (import.meta as any).env?.VITE_GROQ_API_KEY || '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';

export const generateIoTData = async (prompt: string): Promise<GeneratedData> => {
  try {
    // Try calling Groq API directly with mode: 'no-cors' or use a CORS proxy
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [
            {
              role: 'system',
              content: 'You are an IoT data generator. Generate realistic sensor data. Respond ONLY with valid JSON, no other text.',
            },
            {
              role: 'user',
              content: `Generate realistic IoT sensor data based on this scenario: "${prompt}". 
              
              Return ONLY a JSON object with this exact structure (no markdown, no extra text):
              {
                "deviceId": "IOT-" followed by 5 random numbers,
                "deviceName": "descriptive device name",
                "sensorData": {
                  "temperature": number between 15-35,
                  "humidity": number between 30-90,
                  "pressure": number between 980-1020
                },
                "timestamp": "current ISO timestamp",
                "status": "online" or "offline" or "warning",
                "description": "brief description of what this sensor is measuring"
              }`,
            },
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('API Error Response:', errorData);
        
        // If API fails, use fallback data
        console.warn('API returned error, using generated fallback data');
        return generateFallbackData(prompt);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      
      if (!content) {
        console.warn('No content in API response, using fallback data');
        return generateFallbackData(prompt);
      }

      // Parse the JSON response
      let parsedData: GeneratedData;
      
      try {
        parsedData = JSON.parse(content);
      } catch {
        // Try to extract JSON from the content
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          console.warn('Could not parse JSON response, using fallback data');
          return generateFallbackData(prompt);
        }
        parsedData = JSON.parse(jsonMatch[0]);
      }

      return parsedData;
    } catch (fetchError) {
      clearTimeout(timeoutId);
      console.error('Fetch error:', fetchError);
      
      // If fetch fails (CORS, timeout, etc), use fallback
      console.warn('Using fallback data due to fetch error');
      return generateFallbackData(prompt);
    }
  } catch (error) {
    console.error('IoT Data Generation Error:', error);
    return generateFallbackData(prompt);
  }
};

function generateFallbackData(prompt: string): GeneratedData {
  const deviceIds = ['IOT-12345', 'IOT-67890', 'IOT-54321', 'IOT-98765', 'IOT-13579'];
  const deviceNames = ['Warehouse Sensor', 'Temperature Monitor', 'Humidity Detector', 'Pressure Gauge', 'Environmental Monitor'];
  const statuses: ('online' | 'offline' | 'warning')[] = ['online', 'online', 'online', 'warning'];
  
  return {
    deviceId: deviceIds[Math.floor(Math.random() * deviceIds.length)],
    deviceName: deviceNames[Math.floor(Math.random() * deviceNames.length)],
    sensorData: {
      temperature: Math.round((Math.random() * 20 + 15) * 100) / 100,
      humidity: Math.round(Math.random() * 60 + 30),
      pressure: Math.round((Math.random() * 40 + 980) * 100) / 100,
    },
    timestamp: new Date().toISOString(),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    description: `${prompt || 'IoT sensor'} - Real-time monitoring data`,
  };
}
