import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaInfoCircle, FaBug, FaPrescriptionBottle, FaShieldAlt } from 'react-icons/fa';

const DiseaseInsights = ({ diseaseName }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Disease information database (you can expand this)
  const diseaseInfo = {
    'Tomato___Late_blight': {
      description: 'Late blight is a devastating disease caused by the water mold Phytophthora infestans. It can rapidly destroy entire crops within days under favorable conditions.',
      causes: [
        'High humidity (>90%)',
        'Cool temperatures (15-20°C)',
        'Prolonged leaf wetness',
        'Infected plant debris',
        'Wind-dispersed sporangia',
      ],
      treatment: [
        'Apply copper-based fungicides immediately',
        'Use systemic fungicides like chlorothalonil',
        'Remove and destroy infected plants',
        'Improve air circulation around plants',
        'Apply fungicides preventatively in wet weather',
      ],
      prevention: [
        'Plant resistant varieties',
        'Ensure proper spacing for air flow',
        'Avoid overhead irrigation',
        'Remove volunteer plants',
        'Practice crop rotation (3-4 years)',
        'Monitor weather conditions regularly',
      ],
    },
    // Default info for unknown diseases
    default: {
      description: 'Disease detected. Consult with a local agricultural expert for detailed information specific to your region.',
      causes: ['Various environmental and pathogenic factors'],
      treatment: ['Consult agricultural extension services', 'Consider laboratory testing'],
      prevention: ['Maintain good plant hygiene', 'Monitor plants regularly'],
    },
  };

  const info = diseaseInfo[diseaseName] || diseaseInfo.default;

  const sections = [
    { icon: FaInfoCircle, title: 'Description', content: info.description, color: 'blue' },
    { icon: FaBug, title: 'Causes', content: info.causes, color: 'amber' },
    { icon: FaPrescriptionBottle, title: 'Treatment', content: info.treatment, color: 'green' },
    { icon: FaShieldAlt, title: 'Prevention', content: info.prevention, color: 'purple' },
  ];

  const colorMap = {
    blue: 'from-blue-500 to-blue-600',
    amber: 'from-amber-500 to-orange-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="glass-strong rounded-2xl overflow-hidden"
    >
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-all"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
            <FaInfoCircle className="text-2xl text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold text-white">Disease Insights</h3>
            <p className="text-sm text-gray-400">Detailed information and recommendations</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FaChevronDown className="text-2xl text-green-400" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 space-y-6">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-5 border border-white/10"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 bg-gradient-to-br ${colorMap[section.color]} rounded-lg`}>
                        <Icon className="text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-white">{section.title}</h4>
                    </div>
                    
                    {typeof section.content === 'string' ? (
                      <p className="text-gray-300 leading-relaxed">{section.content}</p>
                    ) : (
                      <ul className="space-y-2">
                        {section.content.map((item, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 + i * 0.05 }}
                            className="flex items-start gap-2 text-gray-300"
                          >
                            <span className="text-green-400 mt-1">•</span>
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DiseaseInsights;
