import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaStethoscope, 
  FaExclamationTriangle, 
  FaLeaf, 
  FaFlask, 
  FaCalendarAlt, 
  FaShieldAlt, 
  FaCheck, 
  FaChevronDown, 
  FaChevronUp,
  FaNotesMedical
} from 'react-icons/fa';

const Section = ({ title, icon: Icon, children, color, defaultExpanded = true, delay = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  const gradients = {
    red: "from-red-500/20 to-orange-500/5 border-l-4 border-l-red-500",
    green: "from-green-500/20 to-emerald-500/5 border-l-4 border-l-green-500",
    blue: "from-blue-500/20 to-cyan-500/5 border-l-4 border-l-blue-500",
    amber: "from-amber-500/20 to-yellow-500/5 border-l-4 border-l-amber-500",
    purple: "from-purple-500/20 to-pink-500/5 border-l-4 border-l-purple-500",
  };

  const iconColors = {
    red: "text-red-400 bg-red-500/20",
    green: "text-green-400 bg-green-500/20",
    blue: "text-blue-400 bg-blue-500/20",
    amber: "text-amber-400 bg-amber-500/20",
    purple: "text-purple-400 bg-purple-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`glass-strong rounded-xl overflow-hidden mb-6 bg-gradient-to-r ${gradients[color]}`}
    >
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-xl ${iconColors[color]} shadow-lg`}>
            <Icon className="text-xl" />
          </div>
          <h3 className="text-xl font-bold text-white tracking-wide">{title}</h3>
        </div>
        <div className={`text-white/50 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
          <FaChevronDown />
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-5 pt-0 text-gray-300">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const TimelineItem = ({ day, action, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.5 + index * 0.1 }}
    className="relative pl-8 pb-8 border-l-2 border-white/10 last:pb-0 last:border-0"
  >
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-amber-500 border-4 border-gray-900 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
    <div className="glass p-4 rounded-xl border border-white/5 hover:border-amber-500/30 transition-colors">
      <h4 className="text-amber-400 font-bold text-sm mb-1 uppercase tracking-wider">{day}</h4>
      <p className="text-gray-200 leading-relaxed">{action}</p>
    </div>
  </motion.div>
);

const ChecklistItem = ({ text, index }) => (
  <motion.li 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.6 + index * 0.1 }}
    className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
  >
    <div className="mt-1 min-w-[20px]">
      <div className="w-5 h-5 rounded-full border-2 border-green-500/50 flex items-center justify-center group-hover:border-green-400 group-hover:bg-green-500/20 transition-all">
        <FaCheck className="text-xs text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
    <span className="text-gray-300 group-hover:text-white transition-colors">{text}</span>
  </motion.li>
);

const AIAdvisor = ({ advice }) => {
  if (!advice || advice.error) {
    return (
      <div className="glass-strong rounded-2xl p-8 text-center border border-white/10">
        <FaExclamationTriangle className="text-4xl text-yellow-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Diagnosis Unavailable</h3>
        <p className="text-gray-400">{advice?.description || "Unable to retrieve AI treatment plan."}</p>
      </div>
    );
  }

  // Parse timeline if it's a string, ensuring it's an array
  const timeline = Array.isArray(advice.next_7_days) ? advice.next_7_days : [];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-white/10 mb-4 backdrop-blur-md">
          <FaStethoscope className="text-3xl text-green-400 mr-3" />
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
            AI Plant Doctor
          </h2>
        </div>
        <p className="text-gray-400 max-w-xl mx-auto">
          Comprehensive diagnosis and recovery plan generated by advanced AI models.
        </p>
      </motion.div>

      {/* Disease Overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong p-6 rounded-2xl border-l-4 border-purple-500 bg-gradient-to-r from-purple-500/10 to-transparent shadow-lg"
      >
        <div className="flex items-start gap-4">
          <FaNotesMedical className="text-2xl text-purple-400 mt-1" />
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Clinical Assessment</h3>
            <p className="text-gray-300 leading-relaxed text-lg">{advice.description}</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Treatments */}
        <div className="space-y-6">
          
          {/* Immediate Action - Emergency Style */}
          <Section 
            title="Immediate Action" 
            icon={FaExclamationTriangle} 
            color="red"
            delay={0.1}
          >
            <div className="space-y-3">
              {advice.treatment_steps?.map((step, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-white font-medium">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-white/5 rounded-lg text-sm text-gray-400 flex gap-2">
              <FaNotesMedical className="mt-1 shrink-0" />
              <p>These steps are critical to stop the spread. Execute within 24 hours.</p>
            </div>
          </Section>

          {/* Organic Treatment */}
          <Section 
            title="Organic Solution" 
            icon={FaLeaf} 
            color="green"
            delay={0.2}
            defaultExpanded={false}
          >
            <ul className="space-y-4">
              {advice.organic_solutions?.map((sol, i) => (
                <li key={i} className="flex gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                    <span className="text-green-400 text-xs font-bold">{i+1}</span>
                  </div>
                  <span className="text-gray-200">{sol}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Chemical Treatment */}
          <Section 
            title="Chemical Treatment" 
            icon={FaFlask} 
            color="blue"
            delay={0.3}
            defaultExpanded={false}
          >
             <ul className="space-y-4">
              {advice.chemical_solutions?.map((sol, i) => (
                <li key={i} className="flex gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                    <span className="text-blue-400 text-xs font-bold">{i+1}</span>
                  </div>
                  <span className="text-gray-200">{sol}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 text-xs text-blue-300/70 bg-blue-900/20 p-3 rounded-lg border border-blue-500/10">
              ⚠️ Use chemicals responsibly and follow local regulations.
            </div>
          </Section>

        </div>

        {/* Right Column: Timeline & Prevention */}
        <div className="space-y-6">
          
          {/* Recovery Timeline */}
          <Section 
            title="7-Day Recovery Plan" 
            icon={FaCalendarAlt} 
            color="amber"
            delay={0.4}
            defaultExpanded={true}
          >
            <div className="mt-2 ml-2">
              {timeline.map((item, i) => {
                // Handle different timeline formats if Gemini varies string format
                const [day, ...descParts] = item.includes(':') ? item.split(':') : [`Day ${i+1}`, item];
                const desc = descParts.join(':').trim();
                return <TimelineItem key={i} day={day} action={desc} index={i} />;
              })}
            </div>
          </Section>

          {/* Preventive Measures */}
          <Section 
            title="Future Prevention" 
            icon={FaShieldAlt} 
            color="purple"
            delay={0.5}
            defaultExpanded={false}
          >
            <ul className="grid grid-cols-1 gap-2">
              {advice.preventive_measures?.map((measure, i) => (
                <ChecklistItem key={i} text={measure} index={i} />
              ))}
            </ul>
          </Section>

        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
