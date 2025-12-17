import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { mockAutomationRules } from '@/data/mockData';
import { AutomationRule } from '@/types';
import { Play, Pause, Trash2, Edit2, Zap, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Automation = () => {
  const [rules, setRules] = useState<AutomationRule[]>(mockAutomationRules);

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
    toast.success('Rule status updated');
  };

  const deleteRule = (id: string) => {
    if (confirm('Are you sure you want to delete this rule?')) {
      setRules((prev) => prev.filter((rule) => rule.id !== id));
      toast.success('Rule deleted successfully');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">AI Automation Rules</h1>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">Create intelligent workflows for your IoT devices</p>
          </div>
        </div>

        {/* Workflow Canvas Preview */}
        <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-4">Visual Workflow Builder</h2>
          <div className="bg-dark/50 rounded-lg p-3 sm:p-4 md:p-8 min-h-[200px] md:min-h-[300px] flex items-center justify-center overflow-x-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-2 md:space-x-4 lg:space-x-8 min-w-max sm:min-w-0">
              {/* Trigger Node */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-primary border-2 border-accent rounded-xl p-4 sm:p-6 w-40 sm:w-48 cursor-pointer flex-shrink-0"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-accent/20 rounded-full">
                    <Zap className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="text-center text-white font-semibold mb-2">Trigger</h3>
                <p className="text-center text-sm text-gray-400">Device Event</p>
              </motion.div>

              <ArrowRight className="hidden sm:block w-6 sm:w-8 h-6 sm:h-8 text-accent flex-shrink-0" />

              {/* Condition Node */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-primary border-2 border-yellow-500 rounded-xl p-4 sm:p-6 w-40 sm:w-48 cursor-pointer flex-shrink-0"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-yellow-500/20 rounded-full">
                    <Zap className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>
                <h3 className="text-center text-white font-semibold mb-2">AI Analysis</h3>
                <p className="text-center text-sm text-gray-400">Anomaly Detection</p>
              </motion.div>

              <ArrowRight className="hidden sm:block w-6 sm:w-8 h-6 sm:h-8 text-accent flex-shrink-0" />

              {/* Action Node */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-primary border-2 border-green-500 rounded-xl p-4 sm:p-6 w-40 sm:w-48 cursor-pointer flex-shrink-0"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-green-500/20 rounded-full">
                    <Zap className="w-6 h-6 text-green-500" />
                  </div>
                </div>
                <h3 className="text-center text-white font-semibold mb-2">Action</h3>
                <p className="text-center text-sm text-gray-400">Send Alert</p>
              </motion.div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-400 mt-4">
            Drag and drop nodes to create custom automation workflows
          </p>
        </div>

        {/* Rules List */}
        <div className="space-y-3 sm:space-y-4">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-primary border rounded-xl p-3 sm:p-4 md:p-6 transition ${
                rule.enabled ? 'border-accent/40' : 'border-gray-700'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-3 md:gap-4">
                {/* Rule Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-white">{rule.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        rule.enabled
                          ? 'bg-green-500/20 text-green-500'
                          : 'bg-gray-500/20 text-gray-500'
                      }`}
                    >
                      {rule.enabled ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-3">{rule.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">IF:</span>
                      <span className="px-3 py-1 bg-accent/20 text-accent rounded-lg font-medium">
                        {rule.trigger}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">THEN:</span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-lg font-medium">
                        {rule.action}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mt-4 text-sm text-gray-400">
                    <span>Triggered: {rule.timesTriggered}x</span>
                    {rule.lastTriggered && (
                      <span>Last: {rule.lastTriggered.toLocaleString()}</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleRule(rule.id)}
                    className={`p-3 rounded-lg transition ${
                      rule.enabled
                        ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30'
                        : 'bg-gray-500/20 text-gray-500 hover:bg-gray-500/30'
                    }`}
                  >
                    {rule.enabled ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5" />
                    )}
                  </motion.button>
                  <button className="p-3 hover:bg-primary-light rounded-lg transition">
                    <Edit2 className="w-5 h-5 text-gray-400 hover:text-accent" />
                  </button>
                  <button
                    onClick={() => deleteRule(rule.id)}
                    className="p-3 hover:bg-primary-light rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-6">
          <div className="bg-primary border border-accent/20 rounded-xl p-3 sm:p-4 md:p-6">
            <h3 className="text-gray-400 text-sm mb-2">Active Rules</h3>
            <p className="text-3xl font-bold text-white">
              {rules.filter((r) => r.enabled).length}
            </p>
          </div>
          <div className="bg-primary border border-accent/20 rounded-xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Total Triggers Today</h3>
            <p className="text-3xl font-bold text-white">
              {rules.reduce((acc, r) => acc + r.timesTriggered, 0)}
            </p>
          </div>
          <div className="bg-primary border border-accent/20 rounded-xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Success Rate</h3>
            <p className="text-3xl font-bold text-green-500">98.7%</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Automation;
