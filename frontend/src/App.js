import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import FloatingParticles from "./components/FloatingParticles";
import ScanningScreen from "./components/ScanningScreen";
import HeroScanPage from "./pages/HeroScanPage";
import ResultsDashboard from "./pages/ResultsDashboard";
import { analyzePlantImage } from "./services/api";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);

  const handleImageSelect = (file) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setIsScanning(true);
    setError(null);

    try {
      // Show scanning screen for at least 3 seconds for better UX
      const [analysisResult] = await Promise.all([
        analyzePlantImage(image),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);

      setResult(analysisResult);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(
        "Failed to analyze image. Please ensure the backend server is running and try again.",
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleNewAnalysis = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Floating Particles Background */}
      <FloatingParticles />

      {/* Main Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {isScanning ? (
            <ScanningScreen key="scanning" image={preview} />
          ) : result ? (
            <ResultsDashboard
              key="results"
              result={result}
              originalImage={preview}
              onBack={handleNewAnalysis}
            />
          ) : (
            <HeroScanPage
              key="hero"
              onImageSelect={handleImageSelect}
              preview={preview}
              onAnalyze={handleAnalyze}
              isAnalyzing={isScanning}
            />
          )}
        </AnimatePresence>

        {/* Error Message */}
        {error && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
            <div className="glass-strong rounded-xl p-4 border border-red-500/50 bg-red-500/10 max-w-md">
              <div className="flex items-center gap-3">
                <div className="text-red-400 text-2xl">⚠️</div>
                <div>
                  <p className="text-red-400 font-semibold">Analysis Failed</p>
                  <p className="text-gray-300 text-sm">{error}</p>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-0 py-4 text-center text-gray-500 text-sm">
        <p>
          Powered by Advanced Deep Learning • Built with React & TailwindCSS
        </p>
      </footer>
    </div>
  );
}

export default App;
