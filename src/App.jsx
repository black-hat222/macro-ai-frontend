import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, ScanLine, Camera, Sparkles, AlertCircle, CheckCircle2, SlidersHorizontal, RefreshCw, LogIn } from 'lucide-react';
import axios from 'axios'; 
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/clerk-react";

export default function App() {
  // Clerk Hook to check login status
  const { isSignedIn } = useUser();
  // Guest mode state
  const [isGuest, setIsGuest] = useState(false);

  const [image, setImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setIsScanning(true);
      setResults(null);

      // ASLI AI BACKEND CALL (Render.com)
      try {
        const formData = new FormData();
        formData.append('image', file); 
        
        const response = await axios.post('https://macro-ai-backend-45rd.onrender.com/upload', formData);
        
        setResults(response.data);
        setIsScanning(false);
      } catch (error) {
        console.error("Error analyzing image:", error);
        alert("Server is waking up or too busy. Please try again in a few seconds!");
        setIsScanning(false);
      }
    }
  };

  const handleReset = () => {
    setImage(null);
    setResults(null);
    setIsScanning(false);
  };

  // ==========================================
  // SCREEN 1: LANDING PAGE (Not logged in & Not guest)
  // ==========================================
  if (!isSignedIn && !isGuest) {
    return (
      <div style={{ backgroundColor: '#020617', minHeight: '100vh', color: '#f8fafc' }} className="font-sans p-4 flex flex-col items-center justify-center selection:bg-cyan-500/30 overflow-hidden relative">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          className="text-center z-10 flex flex-col items-center"
        >
          
          {/* 🌟 NEW GLOWING HEADER FOR LANDING PAGE 🌟 */}
          <div className="relative mb-6 flex flex-col items-center">
            {/* Ambient Backlight (Makes text pop out of darkness) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-cyan-400/20 blur-[50px] rounded-full pointer-events-none"></div>
            
            <Camera 
              className="relative text-cyan-400 w-20 h-20 mb-4" 
              style={{ filter: 'drop-shadow(0px 0px 20px rgba(34,211,238,0.9))' }} 
            />
            <h1 className="relative text-5xl md:text-7xl font-black tracking-tighter">
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Visionary AI
              </span>
            </h1>
          </div>

          <p className="text-slate-400 text-lg md:text-xl max-w-xl text-center mb-10 mt-4 relative z-10">
            Elevate your photography with instant AI technical analysis, color grading feedback, and automated enhancements.
          </p>

          <SignInButton mode="modal">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-full text-lg shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all transform hover:scale-105">
              Sign In (Recommended)
            </button>
          </SignInButton>

          <div className="mt-8 flex flex-col items-center gap-3">
            <button 
              onClick={() => setIsGuest(true)}
              className="text-slate-400 hover:text-cyan-400 text-sm font-semibold transition-colors flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800/50"
            >
              Continue without sign in
            </button>
            <p className="text-red-400/80 text-xs flex items-center gap-1.5 bg-red-400/10 py-1.5 px-3 rounded-full border border-red-400/20">
              <AlertCircle className="w-3.5 h-3.5"/> Warning: Your data will not be saved without sign in.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // SCREEN 2: MAIN APP WORKSPACE
  // ==========================================
  return (
    <div style={{ backgroundColor: '#020617', minHeight: '100vh', color: '#f8fafc' }} className="font-sans p-4 md:p-8 flex flex-col items-center selection:bg-cyan-500/30 overflow-x-hidden relative">
      
      {/* CLERK USER BUTTON / GUEST SIGN IN BUTTON */}
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
        {isSignedIn ? (
          <UserButton appearance={{ elements: { userButtonAvatarBox: "w-10 h-10 border-2 border-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.3)]" } }} />
        ) : (
          <SignInButton mode="modal">
            <button className="flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700 backdrop-blur-sm text-cyan-400 border border-slate-600 hover:border-cyan-500 py-2 px-4 rounded-full text-sm font-semibold transition-all shadow-lg">
              <LogIn className="w-4 h-4"/> Sign in to Save
            </button>
          </SignInButton>
        )}
      </div>

      {/* HEADER */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 mt-10 md:mt-6"
      >
        {/* 🌟 NEW GLOWING HEADER FOR WORKSPACE 🌟 */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 mb-4 inline-flex">
          {/* Ambient Backlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] bg-cyan-400/15 blur-[40px] rounded-full pointer-events-none"></div>
          
          <Camera 
            className="relative text-cyan-400 w-12 h-12 md:w-14 md:h-14" 
            style={{ filter: 'drop-shadow(0px 0px 15px rgba(34,211,238,0.8))' }} 
          />
          <h1 className="relative text-4xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Visionary AI
            </span>
          </h1>
        </div>

        <p className="text-slate-400 text-base md:text-xl max-w-2xl text-center mx-auto relative z-10">
          Upload any photo (Portraits, Landscapes, etc.). Get instant technical feedback and professional improvement tips.
        </p>
      </motion.div>

      {/* MAIN WORKSPACE */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: IMAGE UPLOAD */}
        <div className="lg:col-span-5 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative bg-[#0f172a] border border-slate-700/50 rounded-3xl overflow-hidden flex flex-col items-center justify-center transition-all h-[400px] md:h-[500px]">
            
            {!image ? (
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full p-8 hover:bg-slate-800/50 transition-colors">
                <div className="bg-cyan-500/10 p-6 rounded-full mb-6">
                  <Upload className="w-12 h-12 text-cyan-400 animate-bounce" />
                </div>
                <span className="text-xl font-bold text-slate-200 mb-2">Drop Your Photo Here</span>
                <span className="text-sm text-slate-500 mt-1">Supports High-Res JPG & PNG</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center bg-black">
                <img src={image} alt="Preview" className="w-full h-full object-contain" />
                
                <AnimatePresence>
                  {isScanning && (
                    <motion.div 
                      initial={{ top: "0%" }} animate={{ top: "100%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 w-full h-1 bg-cyan-400 shadow-[0_0_30px_10px_rgba(34,211,238,0.5)] z-10"
                    >
                      <ScanLine className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-white w-6 h-6 animate-pulse" />
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {isScanning && (
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center">
                    <Sparkles className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-sm animate-pulse">AI is Analyzing...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: ANALYSIS */}
        <div className="lg:col-span-7 flex flex-col">
          <AnimatePresence mode="popLayout">
            {!results && !isScanning && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full border border-dashed border-slate-700/50 bg-slate-900/20 rounded-3xl flex flex-col items-center justify-center p-12 text-slate-500 min-h-[400px]">
                <SlidersHorizontal className="w-16 h-16 mb-6 opacity-20" />
                <h3 className="text-2xl font-semibold mb-2 text-slate-400">Awaiting Image</h3>
                <p className="text-center max-w-sm">Upload any photo to generate a detailed breakdown of lighting, color grading, and actionable improvement steps.</p>
              </motion.div>
            )}

            {results && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                
                {/* SCORES GRID */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Isolation", score: results.scores?.isolation || "N/A", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
                    { label: "Color", score: results.scores?.color || "N/A", color: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/20" },
                    { label: "Sharpness", score: results.scores?.sharpness || "N/A", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" }
                  ].map((stat, idx) => (
                    <div key={idx} className={`${stat.bg} ${stat.border} border rounded-2xl p-4 text-center backdrop-blur-md`}>
                      <div className="text-slate-400 text-xs md:text-sm uppercase font-bold tracking-wider mb-1">{stat.label}</div>
                      <div className={`text-2xl md:text-4xl font-black ${stat.color}`}>{stat.score}</div>
                    </div>
                  ))}
                </div>

                {/* VERDICT */}
                <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-6 shadow-lg">
                  <p className="text-slate-300 text-lg leading-relaxed border-l-4 border-cyan-500 pl-4">
                    "{results.analysis}"
                  </p>
                </div>

                {/* ACTIONABLE IMPROVEMENT STEPS */}
                {results.improvements && results.improvements.length > 0 && (
                  <div className="bg-gradient-to-b from-[#0f172a] to-[#020617] border border-slate-700/80 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 p-6 opacity-10"><Sparkles className="w-24 h-24" /></div>
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                      <CheckCircle2 className="text-green-400 w-6 h-6" />
                      How To Improve This Shot
                    </h3>
                    
                    <div className="space-y-5 relative z-10">
                      {results.improvements.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-start bg-slate-800/30 p-4 rounded-xl border border-slate-700/50 hover:border-cyan-500/30 transition-colors">
                          <div className="bg-cyan-500/20 p-2 rounded-lg mt-1">
                            <AlertCircle className="w-5 h-5 text-cyan-400" />
                          </div>
                          <div>
                            <h4 className="text-white font-semibold text-base mb-1">{item.title}</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.tip}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* RESET BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleReset}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-slate-800 hover:bg-cyan-900/40 text-cyan-400 border border-slate-700 hover:border-cyan-500/50 py-4 rounded-2xl font-bold transition-all shadow-lg"
                >
                  <RefreshCw className="w-5 h-5" />
                  Analyze Another Image
                </motion.button>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}