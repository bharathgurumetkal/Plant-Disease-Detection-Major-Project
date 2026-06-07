import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationTriangle, FaSkullCrossbones } from 'react-icons/fa';

const PlantHealthBadge = ({ severity }) => {
  const healthScore = 100 - severity;

  const getHealthStatus = (score) => {
    if (score >= 70) return {
      label: 'Healthy',
      icon: FaCheckCircle,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/50',
      textColor: 'text-green-400',
      glow: 'shadow-green-500/50',
    };
    if (score >= 40) return {
      label: 'At Risk',
      icon: FaExclamationTriangle,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-500/20',
      borderColor: 'border-amber-500/50',
      textColor: 'text-amber-400',
      glow: 'shadow-amber-500/50',
    };
    return {
      label: 'Critical',
      icon: FaSkullCrossbones,
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/50',
      textColor: 'text-red-400',
      glow: 'shadow-red-500/50',
    };
  };

  const status = getHealthStatus(healthScore);
  const Icon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
      className="flex flex-col items-center gap-4"
    >
      {/* Health Score Circle */}
      <motion.div
        className={`relative p-8 rounded-full ${status.bgColor} border-2 ${status.borderColor} ${status.glow} shadow-2xl`}
        whileHover={{ scale: 1.05 }}
        animate={{
          boxShadow: [
            `0 0 20px ${status.glow}`,
            `0 0 40px ${status.glow}`,
            `0 0 20px ${status.glow}`,
          ],
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      >
        <Icon className={`text-6xl ${status.textColor}`} />
      </motion.div>

      {/* Health Score */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="text-5xl font-bold gradient-text mb-2"
        >
          {Math.round(healthScore)}
        </motion.div>
        <p className="text-gray-400 text-sm font-medium">Plant Health Score</p>
      </div>

      {/* Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className={`px-8 py-3 rounded-full bg-gradient-to-r ${status.color} shadow-lg font-bold text-white text-lg`}
      >
        {status.label}
      </motion.div>

      {/* Additional Info */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-sm text-gray-400 text-center max-w-xs"
      >
        {healthScore >= 70 && 'Your plant is in excellent condition. Continue current care practices.'}
        {healthScore >= 40 && healthScore < 70 && 'Your plant needs attention. Follow treatment recommendations below.'}
        {healthScore < 40 && 'Immediate action required. Implement treatment plan urgently.'}
      </motion.p>
    </motion.div>
  );
};

export default PlantHealthBadge;
