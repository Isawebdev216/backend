import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { mockApiKeys, mockWebhooks } from '@/data/mockData';
import { ApiKey } from '@/types';
import { Plus, Copy, Trash2, Key, Link2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ApiWebhooks = () => {
  const [apiKeys, setApiKeys] = useState(mockApiKeys);
  const [webhooks] = useState(mockWebhooks);
  const [testEndpoint, setTestEndpoint] = useState('/devices');
  const [testMethod, setTestMethod] = useState('GET');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const generateApiKey = () => {
    const newKey: ApiKey = {
      id: `key_${Date.now()}`,
      name: `API Key ${apiKeys.length + 1}`,
      key: `isa_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      created: new Date(),
      status: 'active',
    };
    
    setApiKeys((prev) => [...prev, newKey]);
    toast.success('New API key generated!');
  };

  const revokeApiKey = (id: string) => {
    if (confirm('Are you sure you want to revoke this API key?')) {
      setApiKeys((prev) =>
        prev.map((key) => (key.id === id ? { ...key, status: 'revoked' } : key))
      );
      toast.success('API key revoked');
    }
  };

  const codeSnippets = {
    javascript: `// JavaScript (Node.js)
const axios = require('axios');

const response = await axios.get('https://api.isawebdev.com/v1/devices', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

console.log(response.data);`,
    python: `# Python
import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

response = requests.get(
    'https://api.isawebdev.com/v1/devices',
    headers=headers
)

print(response.json())`,
    go: `// Go
package main

import (
    "fmt"
    "net/http"
    "io/ioutil"
)

func main() {
    client := &http.Client{}
    req, _ := http.NewRequest("GET", "https://api.isawebdev.com/v1/devices", nil)
    req.Header.Add("Authorization", "Bearer YOUR_API_KEY")
    
    resp, _ := client.Do(req)
    body, _ := ioutil.ReadAll(resp.Body)
    fmt.Println(string(body))
}`,
  };

  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python' | 'go'>('javascript');

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        {/* Header */}
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">API & Webhooks</h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400">Integrate IsaWebDev IoT Platform with your applications</p>
        </div>

        {/* API Keys Section */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white">API Keys</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateApiKey}
              className="flex items-center space-x-2 bg-accent hover:bg-accent-dark text-white px-3 sm:px-4 py-2 rounded-lg transition text-sm sm:text-base whitespace-nowrap w-full sm:w-auto justify-center sm:justify-start"
            >
              <Plus className="w-4 h-4" />
              <span>Generate Key</span>
            </motion.button>
          </div>

          <div className="space-y-2 sm:space-y-3">
            {apiKeys.map((key) => (
              <div
                key={key.id}
                className="bg-dark/50 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                      <div className="flex items-center space-x-2 min-w-0">
                        <Key className="w-4 h-4 text-accent flex-shrink-0" />
                        <h3 className="text-white font-medium text-sm sm:text-base truncate">{key.name}</h3>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                          key.status === 'active'
                            ? 'bg-green-500/20 text-green-500'
                            : 'bg-red-500/20 text-red-500'
                        }`}
                      >
                        {key.status}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                      <code className="text-xs sm:text-sm text-gray-400 font-mono bg-dark px-2 sm:px-3 py-1 rounded truncate">
                        {key.key}
                      </code>
                      <button
                        onClick={() => copyToClipboard(key.key)}
                        className="p-2 hover:bg-primary-light rounded-lg transition flex-shrink-0 w-fit"
                      >
                        <Copy className="w-4 h-4 text-gray-400 hover:text-accent" />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-2 text-xs text-gray-500">
                      <span className="truncate">Created: {key.created.toLocaleDateString()}</span>
                      {key.lastUsed && <span className="truncate">Last used: {key.lastUsed.toLocaleString()}</span>}
                    </div>
                  </div>
                  {key.status === 'active' && (
                    <button
                      onClick={() => revokeApiKey(key.id)}
                      className="p-2 hover:bg-primary-light rounded-lg transition flex-shrink-0 ml-2"
                    >
                      <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                    </button>
                  )}
                </div>

                {/* Rate Limit */}
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Rate Limit</span>
                    <span className="text-sm text-gray-300">8,542 / 10,000 requests</span>
                  </div>
                  <div className="w-full bg-dark rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Webhooks Section */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white">Webhooks</h2>
          </div>

          <div className="space-y-2 sm:space-y-3">
            {webhooks.map((webhook) => (
              <div
                key={webhook.id}
                className="bg-dark/50 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                      <div className="flex items-center space-x-2 min-w-0">
                        <Link2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <code className="text-xs sm:text-sm text-white font-mono truncate">{webhook.url}</code>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                          webhook.status === 'active'
                            ? 'bg-green-500/20 text-green-500'
                            : 'bg-gray-500/20 text-gray-500'
                        }`}
                      >
                        {webhook.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-2">
                      {webhook.events.map((event) => (
                        <span
                          key={event}
                          className="px-2 py-1 bg-accent/20 text-accent text-xs rounded"
                        >
                          {event}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs text-gray-500">
                      <span className="truncate">Created: {webhook.created.toLocaleDateString()}</span>
                      {webhook.lastTriggered && (
                        <span className="truncate">Last triggered: {webhook.lastTriggered.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                  <button className="p-2 hover:bg-primary-light rounded-lg transition flex-shrink-0 w-fit">
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* API Tester */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 sm:mb-6">API Tester</h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 gap-2 sm:gap-3 md:gap-4">
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                <select
                  value={testMethod}
                  onChange={(e) => setTestMethod(e.target.value)}
                  className="col-span-1 bg-dark/50 border border-gray-700 rounded-lg px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                >
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>DELETE</option>
                </select>
                <input
                  type="text"
                  value={testEndpoint}
                  onChange={(e) => setTestEndpoint(e.target.value)}
                  className="col-span-2 bg-dark/50 border border-gray-700 rounded-lg px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                  placeholder="/devices"
                />
              </div>
            </div>
            <div className="bg-dark/50 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-700 overflow-x-auto">
              <code className="text-xs sm:text-sm text-green-400 inline-block">
                {`{
  "status": "success",
  "data": {
    "devices": [...],
    "total": 8,
    "page": 1
  }
}`}
              </code>
            </div>
          </div>
        </div>

        {/* Code Snippets */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-4 sm:mb-6">Code Examples</h2>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {(['javascript', 'python', 'go'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-base rounded-lg font-medium transition whitespace-nowrap ${
                  selectedLanguage === lang
                    ? 'bg-accent text-white'
                    : 'bg-dark/50 text-gray-400 hover:text-white'
                }`}
              >
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              onClick={() => copyToClipboard(codeSnippets[selectedLanguage])}
              className="absolute top-3 right-3 p-2 bg-primary-light hover:bg-accent rounded-lg transition z-10"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </button>
            <pre className="bg-dark/50 rounded-lg p-3 sm:p-4 md:p-6 overflow-x-auto border border-gray-700 text-xs sm:text-sm mt-0">
              <code className="text-xs sm:text-sm text-gray-300">{codeSnippets[selectedLanguage]}</code>
            </pre>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ApiWebhooks;
