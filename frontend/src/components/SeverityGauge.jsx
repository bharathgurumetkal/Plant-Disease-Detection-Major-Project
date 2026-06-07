import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SeverityGauge = ({ severity }) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(severity);
    }, 500);
    return () => clearTimeout(timer);
  }, [severity]);

  const getColor = (value) => {
    if (value < 30) return '#10b981'; // Green
    if (value < 60) return '#f59e0b'; // Amber
    return '#ef4444'; // Red
  };

  const getGradient = (value) => {
    if (value < 30) return 'from-green-500 to-green-400';
    if (value < 60) return 'from-amber-500 to-yellow-400';
    return 'from-red-500 to-rose-400';
  };

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="16"
            fill="none"
          />
          {/* Animated Progress Circle */}
          <motion.circle
            cx="128"
            cy="128"
            r="120"
            stroke={getColor(animatedValue)}
            strokeWidth="16"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 2, ease: 'easeOut' }}
            style={{
              strokeDasharray: circumference,
              filter: `drop-shadow(0 0 10px ${getColor(animatedValue)})`,
            }}
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
            className="text-center"
          >
            <motion.p
              className="text-6xl font-bold"
              style={{ color: getColor(animatedValue) }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {Math.round(animatedValue)}%
            </motion.p>
            <p className="text-gray-400 text-sm mt-2 font-medium">
              Severity Index
            </p>
          </motion.div>
        </div>

        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full blur-2xl opacity-30"
          style={{ backgroundColor: getColor(animatedValue) }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Severity Label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className={`mt-6 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r ${getGradient(animatedValue)} shadow-lg`}
      >
        {animatedValue < 30 ? 'Low Severity' : animatedValue < 60 ? 'Moderate Severity' : 'High Severity'}
      </motion.div>
    </div>
  );
};

export default SeverityGauge;
