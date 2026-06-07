import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBrain, FaMicroscope, FaChartLine } from 'react-icons/fa';

const ScanningScreen = ({ image }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  const scanMessages = [
    { text: 'Initializing neural network...', icon: FaBrain },
    { text: 'Extracting feature maps...', icon: FaMicroscope },
    { text: 'Analyzing infection zones...', icon: FaChartLine },
    { text: 'Generating Grad-CAM heatmap...', icon: FaBrain },
    { text: 'Calculating severity index...', icon: FaChartLine },
    { text: 'Consulting AI Advisor...', icon: FaBrain },
    { text: 'Generating treatment plan...', icon: FaMicroscope },
    { text: 'Finalizing diagnosis...', icon: FaChartLine },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % scanMessages.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [scanMessages.length]);

  const CurrentIcon = scanMessages[messageIndex].icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
    >
      <div className="max-w-2xl w-full mx-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-strong rounded-3xl p-8 relative overflow-hidden"
        >
          {/* Scanning Image */}
          <div className="relative mb-8 rounded-2xl overflow-hidden">
            <img
              src={image}
              alt="Scanning"
              className="w-full h-auto rounded-2xl"
            />
            
            {/* Animated Scan Line */}
            <motion.div
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent"
              style={{ boxShadow: '0 0 20px rgba(16, 185, 129, 0.8)' }}
              animate={{
                top: ['0%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="border border-green-400/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.02,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* AI Processing Messages */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <CurrentIcon className="text-4xl text-green-400" />
              </motion.div>
              <h2 className="text-2xl font-bold gradient-text">
                AI Analysis in Progress
              </h2>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={messageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-lg text-green-300 font-medium">
                  {scanMessages[messageIndex].text}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 via-green-400 to-green-300"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: 8,
                  ease: 'easeInOut',
                }}
              />
            </div>

            {/* Processing Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 rounded-full bg-green-400"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ScanningScreen;
