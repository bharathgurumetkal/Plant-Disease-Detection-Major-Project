import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import SeverityGauge from '../components/SeverityGauge';
import AIAdvisor from '../components/AIAdvisor';
import PlantHealthBadge from '../components/PlantHealthBadge';
import { getHeatmapUrl } from '../services/api';

const ResultsDashboard = ({ result, originalImage, onBack }) => {
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8 px-4 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors mb-4 group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">New Analysis</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
            Analysis Results
          </h1>
          <p className="text-gray-400">
            Comprehensive AI-powered plant health assessment
          </p>
        </motion.div>

        {/* Top Section: Images and Health Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Original Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Original Image</h3>
            <img
              src={originalImage}
              alt="Original plant"
              className="w-full h-auto rounded-xl"
            />
          </motion.div>

          {/* Heatmap with Toggle */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-strong rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Grad-CAM Heatmap</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowHeatmap(!showHeatmap)}
                className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 rounded-lg text-green-400 text-sm font-medium transition-all"
              >
                {showHeatmap ? <FaEyeSlash /> : <FaEye />}
                {showHeatmap ? 'Hide' : 'Show'}
              </motion.button>
            </div>
            <div className="relative">
              <img
                src={showHeatmap ? getHeatmapUrl(result.heatmap_url) : originalImage}
                alt={showHeatmap ? 'Heatmap' : 'Original'}
                className="w-full h-auto rounded-xl transition-all duration-500"
              />
              {showHeatmap && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-2 left-2 right-2 glass p-2 rounded-lg text-xs text-gray-300"
                >
                  <p className="font-medium">Red areas indicate infection zones detected by AI</p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Plant Health Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-strong rounded-2xl p-6 flex items-center justify-center"
          >
            <PlantHealthBadge severity={result.severity_percentage} />
          </motion.div>
        </div>

        {/* Disease Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-strong rounded-2xl p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-400 mb-1">Detected Disease</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                {result.prediction.replace(/_/g, ' ')}
              </h2>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-1">Confidence</p>
              <div className="flex items-center justify-center gap-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.7, duration: 1 }}
                  className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ delay: 0.7, duration: 1 }}
                    className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
                  />
                </motion.div>
                <span className="text-2xl font-bold text-green-400">
                  {result.confidence}%
                </span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-400 mb-1">Severity Level</p>
              <h3 className="text-2xl font-bold text-red-400">
                {result.severity_level}
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Severity Gauge */}
        <div className="flex justify-center mb-12">
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="glass-strong rounded-2xl p-8 w-full max-w-2xl flex items-center justify-center"
          >
            <SeverityGauge severity={result.severity_percentage} />
          </motion.div>
        </div>

        {/* AI Advisor Section */}
        <AIAdvisor advice={result.ai_advice} />
      </div>
    </motion.div>
  );
};

export default ResultsDashboard;
