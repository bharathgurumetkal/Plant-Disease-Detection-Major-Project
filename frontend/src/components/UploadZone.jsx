import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaCamera, FaImage } from 'react-icons/fa';

const UploadZone = ({ onImageSelect, preview }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <div className="w-full">
      {!preview ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative glass rounded-2xl p-12 border-2 border-dashed transition-all duration-300
            ${isDragging 
              ? 'border-green-400 glow-green-strong bg-green-500/10' 
              : 'border-green-500/30 hover:border-green-400/50 hover:glow-green'
            }
          `}
        >
          <div className="flex flex-col items-center justify-center space-y-6">
            <motion.div
              animate={{ 
                y: isDragging ? -10 : 0,
                scale: isDragging ? 1.1 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              <FaCloudUploadAlt className="text-7xl text-green-400" />
            </motion.div>

            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">
                Drop your plant image here
              </h3>
              <p className="text-gray-400">
                or click to browse from your device
              </p>
            </div>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-semibold text-white transition-all shadow-lg hover:shadow-green-500/50"
              >
                <FaImage />
                Choose File
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => cameraInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-3 glass-strong hover:glow-green rounded-xl font-semibold text-white transition-all border border-green-500/30"
              >
                <FaCamera />
                Take Photo
              </motion.button>
            </div>

            <p className="text-sm text-gray-500">
              Supported formats: JPG, PNG, WEBP
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative glass-strong rounded-2xl overflow-hidden group"
        >
          <img
            src={preview}
            alt="Plant preview"
            className="w-full h-auto rounded-2xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-semibold text-white transition-all shadow-lg"
            >
              Change Image
            </motion.button>
          </motion.div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </motion.div>
      )}
    </div>
  );
};

export default UploadZone;
