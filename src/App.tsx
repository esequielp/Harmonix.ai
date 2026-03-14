import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, 
  Music, 
  Play, 
  Pause, 
  Download, 
  Loader2, 
  CheckCircle2, 
  FileAudio, 
  Sparkles, 
  Mic2, 
  Circle,
  ChevronRight
} from 'lucide-react';

type HarmonyType = 'duo' | 'trio';
type AppState = 'idle' | 'processing' | 'completed';

export default function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [harmonyType, setHarmonyType] = useState<HarmonyType>('trio');
  const [isPlaying, setIsPlaying] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const processingSteps = [
    "Subiendo audio",
    "Analizando voces",
    "Detectando acordes",
    "Generando armonías",
    "Mezclando pistas"
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!file) return;
    
    setIsGenerating(true);
    // Short delay to show button loading state
    await new Promise(r => setTimeout(r, 800));
    
    setAppState('processing');
    setIsGenerating(false);
    setProcessingStep(0);
    setProgress(0);
    
    // Simulate processing steps over 5 seconds
    const stepDuration = 1000; // 1 second per step
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      // Smooth progress bar
      const startProgress = (i / processingSteps.length) * 100;
      const endProgress = ((i + 1) / processingSteps.length) * 100;
      
      for (let p = startProgress; p <= endProgress; p += 2) {
        setProgress(p);
        await new Promise(r => setTimeout(r, 20));
      }
    }

    // Call mock API (optional, but good for structure)
    try {
      const formData = new FormData();
      formData.append('vocal_track', file);
      formData.append('style', harmonyType);
      
      // We don't actually need to wait for the real API here since we simulated it,
      // but let's assume the simulation *is* the wait.
      setAppState('completed');
    } catch (error) {
      console.error("Error generating harmonies", error);
      setAppState('idle');
      setIsGenerating(false);
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const downloadFile = (type: string) => {
    window.open(`/api/download/${type}`, '_blank');
  };

  const downloadAll = () => {
    window.open(`/api/download-all?style=${harmonyType}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-bg text-zinc-50 font-sans selection:bg-brand/30 selection:text-brand-300">
      
      {/* Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand/10 blur-[120px] rounded-full opacity-50" />
      </div>

      {/* Header */}
      <nav className="relative z-10 flex items-center justify-center px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-hover flex items-center justify-center shadow-lg shadow-brand/20">
            <Mic2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-2xl tracking-tight">Harmonix<span className="text-brand">.ai</span></span>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center pt-12 pb-24 px-4 sm:px-6">
        
        {/* Hero Section */}
        <header className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Armonías vocales de calidad de estudio en segundos
            </h1>
            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto">
              Sube tu voz y genera segundas y terceras voces automáticamente.
            </p>
          </motion.div>
        </header>

        {/* Main Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-xl bg-card rounded-3xl border border-border shadow-2xl overflow-hidden"
        >
          <div className="p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {appState === 'idle' && (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  {/* Upload Area */}
                  <div 
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center text-center group
                      ${file 
                        ? 'border-brand/50 bg-brand/5' 
                        : 'border-zinc-800 bg-zinc-900/50 hover:border-brand/50 hover:bg-zinc-800/50'}`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept="audio/*" 
                      className="hidden" 
                    />
                    
                    {file ? (
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-brand/20 text-brand rounded-full flex items-center justify-center mb-4">
                          <FileAudio className="w-8 h-8" />
                        </div>
                        <p className="text-zinc-100 font-medium truncate max-w-xs text-lg">{file.name}</p>
                        <p className="text-zinc-500 text-sm mt-1">Listo para armonizar</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-zinc-800 text-zinc-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:text-brand transition-transform">
                          <UploadCloud className="w-8 h-8" />
                        </div>
                        <p className="text-zinc-200 font-medium mb-1 text-lg">Arrastra tu pista vocal aquí</p>
                        <p className="text-zinc-500 text-sm">o haz clic para buscar archivos</p>
                      </div>
                    )}
                  </div>

                  {/* Harmony Selector */}
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                      Estilo de Armonía
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setHarmonyType('duo')}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          harmonyType === 'duo' 
                            ? 'border-brand bg-brand/10' 
                            : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-zinc-100">Dúo</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${harmonyType === 'duo' ? 'border-brand' : 'border-zinc-700'}`}>
                            {harmonyType === 'duo' && <div className="w-2 h-2 bg-brand rounded-full" />}
                          </div>
                        </div>
                        <p className="text-xs text-zinc-500">Voz Principal + 1 Armonía</p>
                      </button>
                      
                      <button
                        onClick={() => setHarmonyType('trio')}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          harmonyType === 'trio' 
                            ? 'border-brand bg-brand/10' 
                            : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-zinc-100">Trío</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${harmonyType === 'trio' ? 'border-brand' : 'border-zinc-700'}`}>
                            {harmonyType === 'trio' && <div className="w-2 h-2 bg-brand rounded-full" />}
                          </div>
                        </div>
                        <p className="text-xs text-zinc-500">Principal + 1era y 2da Voz</p>
                      </button>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={handleGenerate}
                    disabled={!file || isGenerating}
                    className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all
                      ${!file || isGenerating
                        ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                        : 'bg-brand text-white hover:bg-brand-hover shadow-lg shadow-brand/20 active:scale-[0.98]'
                      }`}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Preparando...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Generar Armonías
                      </>
                    )}
                  </button>
                </motion.div>
              )}

              {appState === 'processing' && (
                <motion.div 
                  key="processing"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="space-y-8 py-4"
                >
                  <div className="text-center">
                    <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
                      <Loader2 className="w-10 h-10 animate-spin" />
                    </div>
                    <h2 className="text-2xl font-bold text-zinc-100 mb-2">Procesando Voces</h2>
                    <p className="text-zinc-500">Nuestra IA está creando tus armonías...</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-brand h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Steps */}
                  <div className="space-y-4">
                    {processingSteps.map((step, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          {index < processingStep ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : index === processingStep ? (
                            <Loader2 className="w-5 h-5 text-brand animate-spin" />
                          ) : (
                            <Circle className="w-5 h-5 text-zinc-800" />
                          )}
                        </div>
                        <span className={`text-sm font-medium ${
                          index < processingStep ? 'text-zinc-400' : 
                          index === processingStep ? 'text-zinc-100' : 'text-zinc-700'
                        }`}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {appState === 'completed' && (
                <motion.div 
                  key="completed"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-zinc-100 mb-2">Tus Armonías Están Listas</h2>
                    <p className="text-zinc-400">Escucha y descarga tus pistas a continuación.</p>
                  </div>

                  {/* Audio Player */}
                  <div className="bg-zinc-900 rounded-2xl p-6 border border-border">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-zinc-100">Mezcla Final</h3>
                        <p className="text-xs text-zinc-500">Principal + {harmonyType === 'trio' ? '1era y 2da Voz' : '1era Voz'}</p>
                      </div>
                      <button 
                        onClick={togglePlay}
                        className="w-12 h-12 bg-brand text-white rounded-full flex items-center justify-center hover:bg-brand-hover transition-colors shadow-lg shadow-brand/20"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                      </button>
                    </div>
                    
                    {/* Mock Waveform */}
                    <div className="flex items-end gap-1 h-12 w-full">
                      {Array.from({ length: 40 }).map((_, i) => (
                        <motion.div 
                          key={i}
                          animate={isPlaying ? { height: ['20%', '100%', '40%', '80%', '20%'] } : { height: '20%' }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.05 }}
                          className={`flex-1 rounded-full ${isPlaying ? 'bg-brand' : 'bg-zinc-800'}`}
                          style={{ height: `${Math.random() * 80 + 20}%` }}
                        />
                      ))}
                    </div>
                    <audio 
                      ref={audioRef} 
                      src="/api/download/mix" 
                      onEnded={() => setIsPlaying(false)}
                      className="hidden"
                    />
                  </div>

                  {/* Download Grid */}
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                      Descargar Pistas
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button 
                        onClick={() => downloadFile('lead')}
                        className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-border hover:border-brand/50 transition-all group"
                      >
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white">Voz Principal</span>
                        <Download className="w-4 h-4 text-zinc-600 group-hover:text-brand" />
                      </button>
                      
                      <button 
                        onClick={() => downloadFile('harmony-high')}
                        className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-border hover:border-brand/50 transition-all group"
                      >
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white">1era Voz</span>
                        <Download className="w-4 h-4 text-zinc-600 group-hover:text-brand" />
                      </button>

                      {harmonyType === 'trio' && (
                        <button 
                          onClick={() => downloadFile('harmony-low')}
                          className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-border hover:border-brand/50 transition-all group"
                        >
                          <span className="text-sm font-medium text-zinc-300 group-hover:text-white">2da Voz</span>
                          <Download className="w-4 h-4 text-zinc-600 group-hover:text-brand" />
                        </button>
                      )}

                      <button 
                        onClick={() => downloadFile('mix')}
                        className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-border hover:border-brand/50 transition-all group"
                      >
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white">Mezcla Final</span>
                        <Download className="w-4 h-4 text-zinc-600 group-hover:text-brand" />
                      </button>
                    </div>

                    <button 
                      onClick={downloadAll}
                      className="w-full mt-2 flex items-center justify-center gap-2 p-4 rounded-xl bg-brand/10 border border-brand/20 text-brand font-bold hover:bg-brand/20 transition-all"
                    >
                      <Download className="w-5 h-5" />
                      Descargar Todo (ZIP)
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setAppState('idle');
                      setFile(null);
                      setIsPlaying(false);
                    }}
                    className="w-full py-4 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium"
                  >
                    Empezar de Nuevo
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </main>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-border mt-12 py-12 text-center">
        <p className="text-zinc-600 text-sm">© 2026 Harmonix.ai • Armonías Vocales Profesionales</p>
      </footer>
    </div>
  );
}
