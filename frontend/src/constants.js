// Application Constants

// API Configuration
export const API_CONFIG = {
  BASE_URL: "http://localhost:5000",
  ENDPOINTS: {
    ANALYZE: "/analyze",
  },
  TIMEOUT: 30000, // 30 seconds
};

// Animation Durations (in seconds)
export const ANIMATION_DURATION = {
  FAST: 0.15,
  NORMAL: 0.3,
  SLOW: 0.5,
  VERY_SLOW: 1,
  SCANNING: 3, // Minimum scanning screen duration
};

// Severity Thresholds
export const SEVERITY_LEVELS = {
  HEALTHY: { max: 30, label: "Healthy", color: "green" },
  AT_RISK: { max: 60, label: "At Risk", color: "amber" },
  CRITICAL: { max: 100, label: "Critical", color: "red" },
};

// Health Score Calculation
export const calculateHealthScore = (severity) => 100 - severity;

// Get severity status based on percentage
export const getSeverityStatus = (severity) => {
  if (severity < SEVERITY_LEVELS.HEALTHY.max) return SEVERITY_LEVELS.HEALTHY;
  if (severity < SEVERITY_LEVELS.AT_RISK.max) return SEVERITY_LEVELS.AT_RISK;
  return SEVERITY_LEVELS.CRITICAL;
};

// Supported Image Formats
export const SUPPORTED_FORMATS = {
  MIME_TYPES: ["image/jpeg", "image/png", "image/webp"],
  EXTENSIONS: [".jpg", ".jpeg", ".png", ".webp"],
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
};

// UI Messages
export const MESSAGES = {
  UPLOAD: {
    TITLE: "Drop your plant image here",
    SUBTITLE: "or click to browse from your device",
    FORMATS: "Supported formats: JPG, PNG, WEBP",
  },
  SCANNING: [
    "Initializing neural network...",
    "Extracting feature maps...",
    "Analyzing infection zones...",
    "Generating Grad-CAM heatmap...",
    "Calculating severity index...",
    "Identifying disease patterns...",
    "Finalizing diagnosis...",
  ],
  ERROR: {
    ANALYSIS_FAILED:
      "Failed to analyze image. Please ensure the backend server is running and try again.",
    INVALID_FILE: "Please upload a valid image file (JPG, PNG, or WEBP).",
    FILE_TOO_LARGE: "File size exceeds 10MB. Please upload a smaller image.",
  },
};

// Feature List for Hero Page
export const FEATURES = [
  {
    icon: "FaMicroscope",
    title: "AI Detection",
    description:
      "Advanced neural networks identify plant diseases with high accuracy",
  },
  {
    icon: "FaChartLine",
    title: "Severity Analysis",
    description:
      "Quantify infection levels with Grad-CAM heatmap visualization",
  },
  {
    icon: "FaShieldAlt",
    title: "Treatment Plans",
    description: "Get actionable recommendations for disease management",
  },
];

// Statistics for Hero Page
export const STATS = [
  { value: "99.2%", label: "Accuracy" },
  { value: "15+", label: "Diseases" },
  { value: "<2s", label: "Analysis Time" },
];

// Disease Information Database
export const DISEASE_DATABASE = {
  Tomato___Late_blight: {
    description:
      "Late blight is a devastating disease caused by the water mold Phytophthora infestans. It can rapidly destroy entire crops within days under favorable conditions.",
    causes: [
      "High humidity (>90%)",
      "Cool temperatures (15-20°C)",
      "Prolonged leaf wetness",
      "Infected plant debris",
      "Wind-dispersed sporangia",
    ],
    treatment: [
      "Apply copper-based fungicides immediately",
      "Use systemic fungicides like chlorothalonil",
      "Remove and destroy infected plants",
      "Improve air circulation around plants",
      "Apply fungicides preventatively in wet weather",
    ],
    prevention: [
      "Plant resistant varieties",
      "Ensure proper spacing for air flow",
      "Avoid overhead irrigation",
      "Remove volunteer plants",
      "Practice crop rotation (3-4 years)",
      "Monitor weather conditions regularly",
    ],
  },
  // Add more diseases as needed
};

// Default disease info for unknown diseases
export const DEFAULT_DISEASE_INFO = {
  description:
    "Disease detected. Consult with a local agricultural expert for detailed information specific to your region.",
  causes: ["Various environmental and pathogenic factors"],
  treatment: [
    "Consult agricultural extension services",
    "Consider laboratory testing",
  ],
  prevention: ["Maintain good plant hygiene", "Monitor plants regularly"],
};

// Color Mappings
export const COLORS = {
  green: {
    gradient: "from-green-500 to-green-600",
    bg: "bg-green-500/20",
    border: "border-green-500/50",
    text: "text-green-400",
    glow: "shadow-green-500/50",
    hex: "#10b981",
  },
  amber: {
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-500/20",
    border: "border-amber-500/50",
    text: "text-amber-400",
    glow: "shadow-amber-500/50",
    hex: "#f59e0b",
  },
  red: {
    gradient: "from-red-500 to-rose-600",
    bg: "bg-red-500/20",
    border: "border-red-500/50",
    text: "text-red-400",
    glow: "shadow-red-500/50",
    hex: "#ef4444",
  },
  blue: {
    gradient: "from-blue-500 to-blue-600",
    bg: "bg-blue-500/20",
    border: "border-blue-500/50",
    text: "text-blue-400",
    glow: "shadow-blue-500/50",
    hex: "#3b82f6",
  },
  purple: {
    gradient: "from-purple-500 to-purple-600",
    bg: "bg-purple-500/20",
    border: "border-purple-500/50",
    text: "text-purple-400",
    glow: "shadow-purple-500/50",
    hex: "#a855f7",
  },
};
