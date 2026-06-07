# 🌿 AI Plant Intelligence Lab

A premium, modern AgriTech SaaS platform for plant disease detection powered by advanced deep learning.

## ✨ Features

### 🎨 Premium Design

- **Dark Forest Gradient Theme** - Immersive background with neon green accents
- **Glassmorphism UI** - Modern frosted glass effect cards
- **Smooth Animations** - Framer Motion powered transitions
- **Floating Particles** - Animated leaf particles background
- **Responsive Design** - Mobile-first approach, works on all devices

### 🤖 AI-Powered Analysis

- **Real-time Disease Detection** - Identify plant diseases instantly
- **Grad-CAM Heatmap** - Visual infection zone highlighting
- **Severity Assessment** - Quantified infection severity index
- **Confidence Scoring** - Probability distribution across all classes
- **Treatment Recommendations** - Actionable disease management plans

### 🎯 User Experience

- **Drag & Drop Upload** - Intuitive file upload interface
- **Camera Capture** - Take photos directly from device
- **Animated Scanning** - Engaging AI processing visualization
- **Interactive Dashboard** - Comprehensive results presentation
- **Health Scoring** - Plant health badge (Healthy/At Risk/Critical)

## 🏗️ Architecture

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── FloatingParticles.jsx
│   │   ├── UploadZone.jsx
│   │   ├── ScanningScreen.jsx
│   │   ├── SeverityGauge.jsx
│   │   ├── ProbabilityChart.jsx
│   │   ├── DiseaseInsights.jsx
│   │   └── PlantHealthBadge.jsx
│   ├── pages/               # Page components
│   │   ├── HeroScanPage.jsx
│   │   └── ResultsDashboard.jsx
│   ├── services/            # API services
│   │   └── api.js
│   ├── App.js              # Main app orchestrator
│   └── index.css           # Global styles & animations
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

### Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open your browser and navigate to:

```
http://localhost:3000
```

## 🎨 Design System

### Color Palette

- **Primary Green**: `#10b981` - Main brand color
- **Accent Green**: `#34d399` - Highlights and CTAs
- **Dark Background**: `#0a1f0f` to `#0f1419` - Gradient background
- **Glass Effects**: `rgba(255, 255, 255, 0.05)` - Glassmorphism

### Typography

- **Headings**: Space Grotesk (Bold, 700-900)
- **Body**: Inter (Regular, 400-600)
- **Monospace**: Source Code Pro

### Animations

- **Float**: Floating leaf particles (6s infinite)
- **Gradient Shift**: Animated gradient text (3s infinite)
- **Pulse Glow**: Glowing effects (2s infinite)
- **Scan Line**: AI scanning animation (2s infinite)
- **Shimmer**: Loading effects (2s infinite)

## 📊 Components Overview

### HeroScanPage

Landing page with:

- Animated logo and hero text
- Feature cards (AI Detection, Severity Analysis, Treatment Plans)
- Upload zone with drag & drop
- Statistics display

### UploadZone

Image upload component with:

- Drag and drop functionality
- File browser selection
- Camera capture option
- Image preview with hover effects

### ScanningScreen

AI processing visualization with:

- Animated scan line overlay
- Grid pattern animation
- Cycling AI messages
- Progress indicators

### ResultsDashboard

Comprehensive results display with:

- Original image and Grad-CAM heatmap toggle
- Plant health badge with score
- Disease information card
- Severity gauge (circular progress)
- Probability bar chart
- Expandable disease insights

### SeverityGauge

Circular animated gauge showing:

- Color-coded severity (green/amber/red)
- Count-up animation
- Pulsing glow effect

### ProbabilityChart

Interactive bar chart with:

- All class probabilities
- Highlighted predicted class
- Custom tooltips
- Responsive design

### DiseaseInsights

Expandable information card with:

- Disease description
- Causes
- Treatment recommendations
- Prevention strategies

### PlantHealthBadge

Health status indicator with:

- Animated health score (0-100)
- Status badge (Healthy/At Risk/Critical)
- Contextual messaging
- Pulsing icon animation

## 🔧 Configuration

### API Endpoint

Update the API base URL in `src/services/api.js`:

```javascript
const API_BASE_URL = "http://localhost:5000";
```

### Tailwind Configuration

Custom theme extensions in `tailwind.config.js`:

- Forest color palette
- Custom animations
- Typography settings

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Features Implementation

### Drag & Drop Upload

```jsx
<UploadZone onImageSelect={handleImageSelect} preview={preview} />
```

### AI Scanning Animation

```jsx
<ScanningScreen image={preview} />
```

### Results Dashboard

```jsx
<ResultsDashboard
  result={result}
  originalImage={preview}
  onBack={handleNewAnalysis}
/>
```

## 🌟 Premium UX Details

1. **Micro-interactions**: Button hover effects, scale animations
2. **Loading States**: Shimmer effects, progress bars
3. **Smooth Transitions**: Page transitions with AnimatePresence
4. **Visual Feedback**: Glow effects on hover, color-coded severity
5. **Tooltips**: Informative Grad-CAM explanations
6. **Error Handling**: User-friendly error messages

## 🎨 Custom CSS Classes

- `.glass` - Glassmorphism effect
- `.glass-strong` - Stronger glass effect
- `.glow-green` - Green glow shadow
- `.gradient-text` - Animated gradient text
- `.float-animation` - Floating animation
- `.pulse-glow` - Pulsing glow effect

## 📦 Dependencies

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "framer-motion": "^12.34.0",
  "recharts": "^3.7.0",
  "axios": "^1.13.5",
  "react-icons": "^5.5.0",
  "tailwindcss": "^3.4.19"
}
```

## 🚀 Production Build

To create a production build:

```bash
npm run build
```

The optimized files will be in the `build/` directory.

## 🎯 Future Enhancements

- [ ] Multi-language support
- [ ] Historical analysis tracking
- [ ] Export reports as PDF
- [ ] Batch image processing
- [ ] Mobile app (React Native)
- [ ] Real-time camera analysis
- [ ] Community disease database

## 📄 License

This project is part of a Plant Disease Detection system.

## 🤝 Contributing

This is a premium AgriTech SaaS platform. For contributions, please follow the established design system and component architecture.

---

**Built with ❤️ using React, TailwindCSS, and Framer Motion**
