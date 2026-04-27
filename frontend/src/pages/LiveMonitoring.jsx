import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Maximize2, 
  Minimize2, 
  RefreshCw, 
  Upload, 
  Video as VideoIcon, 
  X, 
  Play, 
  ShieldAlert,
  Search,
  AlertCircle
} from 'lucide-react';
import CameraCard from '../components/cards/CameraCard';
import { CAMERA_FEEDS } from '../data/mockData';

export default function LiveMonitoring() {
  const [layout, setLayout] = useState('2x2'); // '2x2' | '1x1'
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const gridClass = {
    '1x1': 'grid-cols-1',
    '2x2': 'grid-cols-1 sm:grid-cols-2',
    '3x3': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setUploadedVideo({ url, name: file.name });
      setAnalysisResults(null);
      setError(null);
      
      // Start REAL analysis
      setIsAnalyzing(true);
      
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('http://localhost:3001/api/analyze', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        if (data.success) {
          setAnalysisResults({
            threats: data.threats.length > 0 ? data.threats : ['No Threats Detected'],
            confidence: data.confidence,
            timestamp: data.timestamp,
            isSafe: data.threats.length === 0
          });
        } else {
          throw new Error(data.error || 'Unknown analysis error');
        }
      } catch (err) {
        console.error('Analysis failed:', err);
        setError(`Connection failed: ${err.message}. Ensure backend_server.py is running on port 3001.`);
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  const clearUpload = () => {
    if (uploadedVideo) {
      URL.revokeObjectURL(uploadedVideo.url);
    }
    setUploadedVideo(null);
    setAnalysisResults(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-neutral-100 tracking-tight">
            Live Monitoring & Analysis
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            {CAMERA_FEEDS.length} active streams · AI-Powered Video Analysis
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Upload Button */}
          <button 
            disabled={isAnalyzing}
            onClick={() => fileInputRef.current?.click()}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all text-sm font-medium ${
              isAnalyzing 
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-white/5'
                : 'bg-info/10 text-info-light border border-info/20 hover:bg-info/20'
            }`}
          >
            {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {isAnalyzing ? 'Processing...' : 'Upload Video'}
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="video/*" 
            className="hidden" 
          />

          <div className="h-6 w-px bg-white/[0.06] hidden md:block" />

          {/* Refresh */}
          <button className="p-2.5 rounded-lg text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.04] transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Layout selector */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-700/60 border border-white/[0.04]">
            {['1x1', '2x2'].map((l) => (
              <button
                key={l}
                onClick={() => { setLayout(l); setSelectedCamera(null); }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  layout === l
                    ? 'bg-white/[0.08] text-neutral-100'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Video Upload / Analysis View ── */}
      <AnimatePresence>
        {uploadedVideo && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-panel-solid rounded-2xl overflow-hidden border border-info/20 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.04] bg-info/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-info/20 flex items-center justify-center">
                  <VideoIcon className="w-4 h-4 text-info-light" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-neutral-100 flex items-center gap-2">
                    Analysis View: <span className="text-info-light">{uploadedVideo.name}</span>
                  </h2>
                  <p className="text-2xs text-neutral-500 font-mono">INTELLIGENCE_ENGINE_V11_ACTIVE</p>
                </div>
              </div>
              <button
                onClick={clearUpload}
                className="p-2 rounded-lg text-neutral-500 hover:text-danger-light hover:bg-danger/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3">
              {/* Video Player */}
              <div className="lg:col-span-2 aspect-video bg-black relative group">
                <video 
                  src={uploadedVideo.url} 
                  controls 
                  autoPlay 
                  loop
                  className="w-full h-full"
                />
                
                {/* Analysis Overlay */}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="text-center">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-12 h-12 rounded-full border-2 border-info/20 border-t-info mx-auto mb-4"
                      />
                      <p className="text-sm font-medium text-white tracking-widest uppercase">Running YOLO Inference...</p>
                      <div className="w-48 h-1 bg-white/10 rounded-full mt-3 mx-auto overflow-hidden">
                        <motion.div 
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="w-full h-full bg-info"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Resolution Panel */}
              <div className="p-6 bg-surface-800 border-l border-white/[0.04] flex flex-col">
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Detection Engine</h3>
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-neutral-400">Model</span>
                        <span className="text-xs font-mono text-neutral-200">YOLOv11n (Weights Loaded)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-neutral-400">Status</span>
                        <span className="text-xs text-info-light font-medium flex items-center gap-1.5">
                          <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-info-light" />
                          Live Connection
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Inference Summary</h3>
                    
                    {error && (
                      <div className="p-3 rounded-xl bg-danger/10 border border-danger/20 flex gap-2">
                        <AlertCircle className="w-4 h-4 text-danger-light flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-danger-light font-medium leading-relaxed">{error}</p>
                      </div>
                    )}

                    {isAnalyzing ? (
                      <div className="space-y-3">
                        <div className="h-10 rounded-lg bg-white/[0.02] shimmer" />
                        <div className="h-20 rounded-lg bg-white/[0.02] shimmer" />
                      </div>
                    ) : analysisResults ? (
                      <div className="space-y-3">
                        {analysisResults.threats.map((threat, index) => (
                          <motion.div 
                            initial={{ x: 10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            key={index}
                            className={`flex items-center gap-3 p-3 rounded-xl border ${
                              analysisResults.isSafe 
                                ? 'bg-safe/5 border-safe/10' 
                                : 'bg-danger/5 border-danger/10'
                            }`}
                          >
                            <ShieldAlert className={`w-4 h-4 ${analysisResults.isSafe ? 'text-safe-light' : 'text-danger-light'}`} />
                            <span className={`text-xs font-semibold ${analysisResults.isSafe ? 'text-safe-light' : 'text-danger-light'}`}>
                              {threat}
                            </span>
                          </motion.div>
                        ))}
                        
                        {!analysisResults.isSafe && (
                          <div className="mt-4 pt-4 border-t border-white/[0.04]">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-neutral-500">Max Confidence</span>
                              <span className="text-sm font-mono font-bold text-neutral-200">{analysisResults.confidence}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${analysisResults.confidence}%` }}
                                className="h-full bg-gradient-to-r from-danger to-danger-light"
                              />
                            </div>
                          </div>
                        )}
                        
                        <div className="pt-2">
                          <p className="text-[10px] text-neutral-600 font-mono text-center">
                            PROCESSED AT: {new Date(analysisResults.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ) : !error && (
                      <p className="text-xs text-neutral-600 italic">Waiting for processing...</p>
                    )}
                  </div>
                </div>

                <button 
                  disabled={!analysisResults}
                  className={`w-full mt-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-white/[0.04] ${
                    analysisResults 
                    ? 'bg-surface-600 text-neutral-300 hover:bg-surface-500' 
                    : 'bg-neutral-900 text-neutral-700 cursor-not-allowed'
                  }`}
                >
                  Download Audit Log
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Single Camera Expanded View ── */}
      {selectedCamera && !uploadedVideo && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel-solid rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.04]">
            <div>
              <h2 className="text-sm font-semibold text-neutral-200">{selectedCamera.name}</h2>
              <p className="text-2xs text-neutral-500">{selectedCamera.location}</p>
            </div>
            <button
              onClick={() => setSelectedCamera(null)}
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.04] transition-colors"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
          <div className="aspect-video bg-surface-800 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center mx-auto mb-3">
                  <Maximize2 className="w-6 h-6 text-neutral-600" />
                </div>
                <p className="text-sm text-neutral-500 font-medium">Camera Feed</p>
                <p className="text-2xs text-neutral-600 mt-1">
                  Connect WebRTC stream at <code className="font-mono text-info-light/50">{selectedCamera.streamUrl}</code>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Camera Grid ── */}
      <div className={`grid ${gridClass[layout]} gap-4`}>
        {CAMERA_FEEDS.map((camera, i) => (
          <div key={camera.id} onClick={() => { setSelectedCamera(camera); setUploadedVideo(null); }} className="cursor-pointer">
            <CameraCard camera={camera} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
