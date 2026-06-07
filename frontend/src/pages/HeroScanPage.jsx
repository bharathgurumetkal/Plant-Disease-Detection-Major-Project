import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaMicroscope, FaChartLine, FaShieldAlt } from 'react-icons/fa';
import UploadZone from '../components/UploadZone';

const HeroScanPage = ({ onImageSelect, preview, onAnalyze, isAnalyzing }) => {
  const features = [
    {
      icon: FaMicroscope,
      title: 'AI Detection',
      description: 'Advanced neural networks identify plant diseases with high accuracy',
    },
    {
      icon: FaChartLine,
      title: 'Severity Analysis',
      description: 'Quantify infection levels with Grad-CAM heatmap visualization',
    },
    {
      icon: FaShieldAlt,
      title: 'Treatment Plans',
      description: 'Get actionable recommendations for disease management',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 relative z-10">
      <div className="max-w-6xl w-full">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Logo Icon */}
          <motion.div
            className="inline-block mb-6"
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-green-500 blur-3xl opacity-30 rounded-full"></div>
              <FaLeaf className="text-8xl text-green-400 relative z-10 drop-shadow-2xl" />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black mb-4"
          >
            <span className="gradient-text">AI Plant Intelligence</span>
            <br />
            <span className="text-white">Lab</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 font-light tracking-wide"
          >
            Scan • Detect • Measure • Protect
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            Advanced deep learning technology for real-time plant disease detection and severity assessment
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 border border-green-500/20 hover:border-green-500/50 transition-all hover:glow-green"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl mb-4 shadow-lg">
                    <Icon className="text-3xl text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="max-w-3xl mx-auto"
        >
          <UploadZone onImageSelect={onImageSelect} preview={preview} />

          {/* Analyze Button */}
          {preview && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onAnalyze}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-xl font-bold text-white text-lg shadow-2xl hover:shadow-green-500/50 transition-all glow-green"
              >
                🔬 Start AI Analysis
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '99.2%', label: 'Accuracy' },
            { value: '15+', label: 'Diseases' },
            { value: '<2s', label: 'Analysis Time' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.1 }}
              className="text-center glass rounded-xl p-4"
            >
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroScanPage;
