import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, ScanLine, Camera, Sparkles, AlertCircle, CheckCircle2, SlidersHorizontal, RefreshCw, LogIn } from 'lucide-react';
import axios from 'axios'; 
import { SignInButton, UserButton, useUser, SignedIn, SignedOut } from "@clerk/clerk-react";

export default function App() {
  const { isSignedIn } = useUser();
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

  if (!isSignedIn && !isGuest) {
    return (
      <div className="min-h-screen bg-[#0D0A14] text-[#93E6D6] font-sans p-4 flex flex-col items-center justify-center selection:bg-[#4AACA7]/30 overflow-hidden relative z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#3E2361] rounded-full blur-[100px] -z-10"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#394266] rounded-full blur-[120px] -z-10"
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center flex flex-col items-center backdrop-blur-sm bg-[#0D0A14]/40 p-12 rounded-3xl border border-[#3E2361]/50 shadow-[0_0_50px_rgba(62,35,97,0.3)] z-10"
        >
          <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ type: "spring", stiffness: 300 }}>
            <Camera className="text-[#93E6D6] w-24 h-24 mb-6 drop-shadow-[0_0_25px_rgba(147,230,214,0.6)]" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 py-2 drop-shadow-[0_0_15px_rgba(74,172,167,0.4)]">
            <span className="bg-gradient-to-r from-[#93E6D6] via-[#4AACA7] to-[#394266] bg-clip-text text-transparent">Visionary AI</span>
          </h1>
          <p className="text-[#4AACA7] text-lg md:text-xl max-w-xl text-center mb-10 opacity-90">
            Elevate your photography with instant AI technical analysis, color grading feedback, and automated enhancements.
          </p>
          <SignInButton mode="modal">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(74,172,167,0.6)" }} whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#4AACA7] to-[#394266] text-[#0D0A14] font-black py-4 px-10 rounded-full text-lg shadow-[0_0_20px_rgba(74,172,167,0.4)] transition-all uppercase tracking-widest"
            >
              Sign In (Recommended)
            </motion.button>
          </SignInButton>
          <div className="mt-10 flex flex-col items-center gap-4">
            <button onClick={() => setIsGuest(true)} className="text-[#394266] hover:text-[#93E6D6] text-sm font-bold transition-colors flex items-center gap-2 px-6 py-2 rounded-full hover:bg-[#3E2361]/30 border border-transparent hover:border-[#3E2361]">
              Continue without sign in
            </button>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-[#93E6D6]/70 text-xs flex items-center gap-1.5 bg-[#3E2361]/20 py-2 px-4 rounded-full border border-[#3E2361]/50">
              <AlertCircle className="w-4 h-4 text-[#4AACA7]"/> Warning: Your data will not be saved without sign in.
            </motion.p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0A14] text-slate-200 font-sans p-4 md:p-8 flex flex-col items-center selection:bg-[#4AACA7]/30 overflow-x-hidden relative z-0">
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#3E2361] rounded-full blur-[150px] opacity-40 -z-10"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[700px] h-[700px] bg-[#394266] rounded-full blur-[150px] opacity-30 -z-10"></div>
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
        {isSignedIn ? (
          <UserButton appearance={{ elements: { userButtonAvatarBox: "w-12 h-12 border-2 border-[#4AACA7] shadow-[0_0_15px_rgba(74,172,167,0.5)]" } }} />
        ) : (
          <SignInButton mode="modal">
            <motion.button whileHover={{ scale: 1.05 }} className="flex items-center gap-2 bg-[#394266]/40 hover:bg-[#3E2361]/60 backdrop-blur-md text-[#93E6D6] border border-[#4AACA7]/50 hover:border-[#93E6D6] py-2.5 px-5 rounded-full text-sm font-bold transition-all shadow-lg">
              <LogIn className="w-4 h-4"/> Sign in to Save
            </motion.button>
          </SignInButton>
        )}
      </div>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 mt-12 md:mt-6 z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
          <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <Camera className="text-[#93E6D6] w-12 h-12 md:w-16 md:h-16 drop-shadow-[0_0_15px_rgba(147,230,214,0.7)]" />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight py-2 drop-shadow-[0_0_10px_rgba(74,172,167,0.5)]">
            <span className="bg-gradient-to-r from-[#93E6D6] via-[#4AACA7] to-[#93E6D6] bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] bg-clip-text text-transparent">Visionary AI</span>
          </h1>
        </div>
        <p className="text-[#4AACA7] opacity-80 text-lg font-medium max-w-2xl text-center mx-auto tracking-wide">
          Upload any photo. Get instant technical feedback and professional improvement tips.
        </p>
      </motion.div>
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 mt-4">
        <div className="lg:col-span-5 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#3E2361] to-[#4AACA7] rounded-[2rem] blur opacity-30 group-hover:opacity-60 transition duration-700"></div>
          <div className="relative bg-[#0D0A14]/80 backdrop-blur-xl border border-[#3E2361] hover:border-[#4AACA7]/80 rounded-[2rem] overflow-hidden flex flex-col items-center justify-center transition-all h-[400px] md:h-[520px] shadow-2xl">
            {!image ? (
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full p-8 hover:bg-[#394266]/20 transition-colors">
                <motion.div whileHover={{ scale: 1.1, rotate: 180 }} transition={{ duration: 0.4 }} className="bg-gradient-to-br from-[#3E2361] to-[#394266] p-6 rounded-full mb-6 border border-[#4AACA7]/30 shadow-[0_0_20px_rgba(74,172,167,0.2)]">
                  <Upload className="w-12 h-12 text-[#93E6D6]" />
                </motion.div>
                <span className="text-2xl font-black text-[#93E6D6] mb-2 tracking-wide">Drop Photo</span>
                <span className="text-sm text-[#4AACA7] font-medium mt-1">High-Res JPG & PNG</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center bg-[#0D0A14]">
                <img src={image} alt="Preview" className="w-full h-full object-contain p-2" />
                <AnimatePresence>
                  {isScanning && (
                    <motion.div initial={{ top: "0%" }} animate={{ top: "100%" }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 w-full h-[2px] bg-[#93E6D6] shadow-[0_0_40px_15px_rgba(74,172,167,0.6)] z-10">
                      <ScanLine className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-white w-6 h-6 animate-pulse" />
                    </motion.div>
                  )}
                </AnimatePresence>
                {isScanning && (
                  <div className="absolute inset-0 bg-[#0D0A14]/70 backdrop-blur-md flex flex-col items-center justify-center">
                    <Sparkles className="w-14 h-14 text-[#93E6D6] animate-spin mb-4 drop-shadow-[0_0_15px_rgba(147,230,214,0.8)]"/>
                    <p className="text-[#4AACA7] font-black tracking-[0.3em] uppercase text-sm animate-pulse">Analyzing...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col">
          <AnimatePresence mode="popLayout">
            {!results && !isScanning && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="h-full border-2 border-dashed border-[#3E2361] bg-[#394266]/10 rounded-[2rem] flex flex-col items-center justify-center p-12 text-[#394266] min-h-[400px]">
                <SlidersHorizontal className="w-20 h-20 mb-6 opacity-30 text-[#4AACA7]" />
                <h3 className="text-3xl font-black mb-3 text-[#3E2361]">Awaiting Intel</h3>
                <p className="text-center max-w-sm font-medium text-[#4AACA7]/60">Feed the AI an image to extract lighting data, color grades, and technical insights.</p>
              </motion.div>
            )}
            {results && (
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 200 }} className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Isolation", score: results.scores?.isolation || "N/A", text: "text-[#93E6D6]", border: "border-[#93E6D6]/30", bg: "bg-[#394266]/40" },
                    { label: "Color", score: results.scores?.color || "N/A", text: "text-[#4AACA7]", border: "border-[#4AACA7]/30", bg: "bg-[#394266]/40" },
                    { label: "Sharpness", score: results.scores?.sharpness || "N/A", text: "text-white", border: "border-[#3E2361]/50", bg: "bg-[#3E2361]/40" }
                  ].map((stat, idx) => (
                    <motion.div key={idx} whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(74,172,167,0.3)" }} className={`${stat.bg} ${stat.border} border rounded-3xl p-5 text-center backdrop-blur-xl`}>
                      <div className="text-[#4AACA7] text-xs md:text-sm uppercase font-black tracking-widest mb-2">{stat.label}</div>
                      <div className={`text-3xl md:text-5xl font-black ${stat.text} drop-shadow-md`}>{stat.score}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="bg-gradient-to-r from-[#3E2361]/40 to-[#394266]/20 border border-[#3E2361] rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#93E6D6]"></div>
                  <p className="text-[#93E6D6] text-lg md:text-xl leading-relaxed font-medium italic pl-4">"{results.analysis}"</p>
                </div>
                {results.improvements && results.improvements.length > 0 && (
                  <div className="bg-[#0D0A14]/80 backdrop-blur-xl border border-[#4AACA7]/30 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-[-20%] right-[-10%] opacity-10 rotate-12"><Sparkles className="w-48 h-48 text-[#4AACA7]" /></div>
                    <h3 className="text-2xl font-black text-[#93E6D6] mb-6 flex items-center gap-3">
                      <CheckCircle2 className="text-[#4AACA7] w-8 h-8" /> Pro Adjustments
                    </h3>
                    <div className="space-y-4 relative z-10">
                      {results.improvements.map((item, idx) => (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} key={idx} className="flex gap-4 items-start bg-[#394266]/20 p-5 rounded-2xl border border-[#3E2361]/50 hover:border-[#4AACA7] transition-all group hover:bg-[#3E2361]/30">
                          <div className="bg-[#0D0A14] p-3 rounded-xl border border-[#394266] group-hover:border-[#4AACA7]/50 mt-1 shadow-inner">
                            <AlertCircle className="w-5 h-5 text-[#4AACA7] group-hover:text-[#93E6D6] transition-colors" />
                          </div>
                          <div>
                            <h4 className="text-[#93E6D6] font-bold text-lg mb-1 tracking-wide">{item.title}</h4>
                            <p className="text-[#4AACA7]/80 text-sm leading-relaxed font-medium">{item.tip}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                <motion.button whileHover={{ scale: 1.02, backgroundColor: "#3E2361" }} whileTap={{ scale: 0.98 }} onClick={handleReset} className="w-full mt-4 flex items-center justify-center gap-3 bg-[#394266] text-[#93E6D6] border border-[#4AACA7]/50 py-5 rounded-3xl font-black text-lg transition-all shadow-xl uppercase tracking-widest">
                  <RefreshCw className="w-6 h-6" /> Analyze New Target
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}