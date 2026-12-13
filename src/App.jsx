import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  ScanLine,
  Camera,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  RefreshCw,
  LogIn,
  Bell,
  Snowflake,
} from 'lucide-react';
import axios from 'axios';
import { SignInButton, UserButton, useUser } from "@clerk/clerk-react";

// Reusable Christmas-decorated "Visionary AI" Heading
function ChristmasHeading({ size = 'lg' }) {
  const isLarge = size === 'lg';
  const bulbs = [
    { color: '#EF4444', glow: 'rgba(239,68,68,0.8)', delay: 0 },
    { color: '#FACC15', glow: 'rgba(250,204,21,0.85)', delay: 0.3 },
    { color: '#22C55E', glow: 'rgba(34,197,94,0.8)', delay: 0.6 },
    { color: '#EF4444', glow: 'rgba(239,68,68,0.8)', delay: 0.9 },
    { color: '#FACC15', glow: 'rgba(250,204,21,0.85)', delay: 0.2 },
    { color: '#22C55E', glow: 'rgba(34,197,94,0.8)', delay: 0.5 },
    { color: '#EF4444', glow: 'rgba(239,68,68,0.8)', delay: 0.8 },
    { color: '#FACC15', glow: 'rgba(250,204,21,0.85)', delay: 0.4 },
    { color: '#22C55E', glow: 'rgba(34,197,94,0.8)', delay: 0.7 },
  ];

  return (
    <div className="relative inline-flex flex-col items-center pt-7 pb-2 px-4">
      {/* Fairy Lights Wire + Twinkling Bulbs */}
      <div className="absolute top-0 left-0 right-0 flex flex-col items-center pointer-events-none">
        <svg
          viewBox="0 0 360 28"
          className="w-full max-w-[420px] h-7 overflow-visible"
          fill="none"
        >
          <path
            d="M 8 6 Q 90 24 180 10 Q 270 24 352 6"
            stroke="#1F2937"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <div className="w-full max-w-[400px] flex justify-between px-3 -mt-4">
          {bulbs.map((bulb, idx) => (
            <motion.div
              key={idx}
              animate={{
                opacity: [0.45, 1, 0.45],
                scale: [0.9, 1.15, 0.9],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: bulb.delay,
                ease: 'easeInOut',
              }}
              className="flex flex-col items-center"
              style={{ marginTop: idx % 2 === 1 ? '4px' : '0px' }}
            >
              <span className="w-1.5 h-1.5 bg-neutral-800 rounded-t-sm block" />
              <span
                className="w-2.5 h-3.5 rounded-full block"
                style={{
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 10px 2px ${bulb.glow}`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Heading Row with Bells & Camera */}
      <div className="flex items-center justify-center gap-2.5 md:gap-3.5 mt-1">
        <motion.div
          animate={{ rotate: [-12, 12, -12] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-amber-500 drop-shadow-sm"
        >
          <Bell className={isLarge ? 'w-7 h-7 md:w-9 md:h-9 fill-amber-400' : 'w-6 h-6 md:w-7 md:h-7 fill-amber-400'} />
        </motion.div>

        <Camera
          className={
            isLarge
              ? 'text-red-600 w-10 h-10 md:w-14 md:h-14'
              : 'text-red-600 w-9 h-9 md:w-12 md:h-12'
          }
        />

        <h1
          className={
            isLarge
              ? 'text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-neutral-950'
              : 'text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-neutral-950'
          }
        >
          Visionary AI
        </h1>

        <motion.div
          animate={{ rotate: [12, -12, 12] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-amber-500 drop-shadow-sm"
        >
          <Bell className={isLarge ? 'w-7 h-7 md:w-9 md:h-9 fill-amber-400' : 'w-6 h-6 md:w-7 md:h-7 fill-amber-400'} />
        </motion.div>
      </div>
    </div>
  );
}

// Gentle Background Snowfall
function Snowfall() {
  const flakes = [
    { left: '6%', size: 16, duration: 11, delay: 0 },
    { left: '18%', size: 12, duration: 14, delay: 2 },
    { left: '31%', size: 18, duration: 12, delay: 4 },
    { left: '47%', size: 14, duration: 15, delay: 1 },
    { left: '63%', size: 16, duration: 13, delay: 3 },
    { left: '78%', size: 12, duration: 10, delay: 5 },
    { left: '91%', size: 18, duration: 14, delay: 2.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {flakes.map((flake, i) => (
        <motion.div
          key={i}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: '105vh', opacity: [0, 0.45, 0.45, 0] }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            delay: flake.delay,
            ease: 'linear',
          }}
          style={{ left: flake.left }}
          className="absolute text-red-200"
        >
          <Snowflake style={{ width: flake.size, height: flake.size }} />
        </motion.div>
      ))}
    </div>
  );
}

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

      // ASLI AI BACKEND CALL (Render.com)
      try {
        const formData = new FormData();
        formData.append('image', file);

        const response = await axios.post(
          'https://macro-ai-backend-45rd.onrender.com/upload',
          formData
        );

        setResults(response.data);
        setIsScanning(false);
      } catch (error) {
        console.error('Error analyzing image:', error);
        alert('Server is waking up or too busy. Please try again in a few seconds!');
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
  // SCREEN 1: LANDING PAGE (Christmas Theme)
  // ==========================================
  if (!isSignedIn && !isGuest) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-100/70 text-neutral-900 font-sans p-4 flex flex-col items-center justify-center selection:bg-red-200 overflow-hidden relative">
        <Snowfall />

        {/* Top Christmas Ribbon Strip */}
        <div className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-white to-red-600 z-20" />

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center z-10 flex flex-col items-center bg-white/90 backdrop-blur-md border-2 border-red-200 rounded-3xl px-6 py-10 md:px-14 md:py-12 shadow-[0_20px_50px_rgba(220,38,38,0.12)] max-w-2xl w-full"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-red-600 bg-red-50 border border-red-200 px-3.5 py-1 rounded-full mb-4">
            <Snowflake className="w-3.5 h-3.5" /> Christmas Edition
          </span>

          <ChristmasHeading size="lg" />

          <p className="text-neutral-600 text-base md:text-lg max-w-lg text-center mb-9 mt-3">
            Elevate your photography with instant AI technical analysis, color grading feedback, and automated enhancements.
          </p>

          <SignInButton mode="modal">
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-lg shadow-[0_10px_25px_rgba(220,38,38,0.35)] hover:shadow-[0_14px_30px_rgba(220,38,38,0.45)] transition-all transform hover:scale-105 cursor-pointer">
              Sign In (Recommended)
            </button>
          </SignInButton>

          <div className="mt-7 flex flex-col items-center gap-3">
            <button
              onClick={() => setIsGuest(true)}
              className="text-neutral-600 hover:text-red-600 text-sm font-semibold transition-colors flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-50 cursor-pointer"
            >
              Continue without sign in
            </button>
            <p className="text-red-700 text-xs flex items-center gap-1.5 bg-red-50 py-1.5 px-3.5 rounded-full border border-red-200">
              <AlertCircle className="w-3.5 h-3.5" /> Warning: Your data will not be saved without sign in.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // SCREEN 2: MAIN APP WORKSPACE (Christmas Theme)
  // ==========================================
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-50/80 text-neutral-900 font-sans p-4 md:p-8 flex flex-col items-center selection:bg-red-200 overflow-x-hidden relative">
      <Snowfall />

      {/* Top Christmas Ribbon Strip */}
      <div className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-white to-red-600 z-50" />

      {/* CLERK USER BUTTON / GUEST SIGN IN BUTTON */}
      <div className="absolute top-5 right-4 md:top-8 md:right-8 z-50">
        {isSignedIn ? (
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: 'w-10 h-10 border-2 border-red-600 shadow-md',
              },
            }}
          />
        ) : (
          <SignInButton mode="modal">
            <button className="flex items-center gap-2 bg-white hover:bg-red-600 text-red-600 hover:text-white border-2 border-red-600 py-2 px-4 rounded-full text-sm font-bold transition-all shadow-sm cursor-pointer">
              <LogIn className="w-4 h-4" /> Sign in to Save
            </button>
          </SignInButton>
        )}
      </div>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 mt-12 md:mt-6 z-10"
      >
        <ChristmasHeading size="md" />

        <p className="text-neutral-600 text-base md:text-lg max-w-2xl text-center mx-auto mt-2">
          Upload any photo (Portraits, Landscapes, etc.). Get instant technical feedback and professional improvement tips.
        </p>
      </motion.div>

      {/* MAIN WORKSPACE */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* LEFT COLUMN: IMAGE UPLOAD */}
        <div className="lg:col-span-5 relative group">
          <div className="relative bg-white border-2 border-red-200 hover:border-red-400 rounded-3xl overflow-hidden flex flex-col items-center justify-center transition-all h-[400px] md:h-[500px] shadow-[0_12px_35px_rgba(220,38,38,0.08)]">
            {!image ? (
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full p-8 hover:bg-red-50/50 transition-colors">
                <div className="bg-red-100 p-6 rounded-full mb-6 border border-red-200">
                  <Upload className="w-12 h-12 text-red-600 animate-bounce" />
                </div>
                <span className="text-xl font-extrabold text-neutral-900 mb-2">
                  Drop Your Photo Here
                </span>
                <span className="text-sm text-neutral-500 mt-1">
                  Supports High-Res JPG & PNG
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center bg-neutral-950">
                <img src={image} alt="Preview" className="w-full h-full object-contain" />

                <AnimatePresence>
                  {isScanning && (
                    <motion.div
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 w-full h-1 bg-red-500 shadow-[0_0_25px_8px_rgba(239,68,68,0.65)] z-10"
                    >
                      <ScanLine className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-white w-6 h-6 animate-pulse" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {isScanning && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
                    <Sparkles className="w-12 h-12 text-red-600 animate-spin mb-4" />
                    <p className="text-red-700 font-extrabold tracking-widest uppercase text-sm animate-pulse">
                      AI is Analyzing...
                    </p>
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
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full border-2 border-dashed border-red-200 bg-white/80 rounded-3xl flex flex-col items-center justify-center p-12 text-neutral-500 min-h-[400px]"
              >
                <SlidersHorizontal className="w-16 h-16 mb-6 text-red-300" />
                <h3 className="text-2xl font-bold mb-2 text-neutral-800">Awaiting Image</h3>
                <p className="text-center max-w-sm text-neutral-500">
                  Upload any photo to generate a detailed breakdown of lighting, color grading, and actionable improvement steps.
                </p>
              </motion.div>
            )}

            {results && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* SCORES GRID */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      label: 'Isolation',
                      score: results.scores?.isolation || 'N/A',
                      color: 'text-red-600',
                      bg: 'bg-white',
                      border: 'border-red-200',
                    },
                    {
                      label: 'Color',
                      score: results.scores?.color || 'N/A',
                      color: 'text-emerald-600',
                      bg: 'bg-white',
                      border: 'border-emerald-200',
                    },
                    {
                      label: 'Sharpness',
                      score: results.scores?.sharpness || 'N/A',
                      color: 'text-amber-600',
                      bg: 'bg-white',
                      border: 'border-amber-200',
                    },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className={`${stat.bg} ${stat.border} border-2 rounded-2xl p-4 text-center shadow-sm`}
                    >
                      <div className="text-neutral-500 text-xs md:text-sm uppercase font-bold tracking-wider mb-1">
                        {stat.label}
                      </div>
                      <div className={`text-2xl md:text-4xl font-black ${stat.color}`}>
                        {stat.score}
                      </div>
                    </div>
                  ))}
                </div>

                {/* VERDICT */}
                <div className="bg-white border-2 border-red-100 rounded-2xl p-6 shadow-sm">
                  <p className="text-neutral-800 text-lg leading-relaxed border-l-4 border-red-600 pl-4 font-medium">
                    "{results.analysis}"
                  </p>
                </div>

                {/* ACTIONABLE IMPROVEMENT STEPS */}
                {results.improvements && results.improvements.length > 0 && (
                  <div className="bg-white border-2 border-red-100 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 right-0 p-6 opacity-10 text-red-500">
                      <Snowflake className="w-24 h-24" />
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-6 flex items-center gap-3">
                      <CheckCircle2 className="text-emerald-600 w-6 h-6" />
                      How To Improve This Shot
                    </h3>

                    <div className="space-y-4 relative z-10">
                      {results.improvements.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex gap-4 items-start bg-red-50/50 p-4 rounded-xl border border-red-100 hover:border-red-300 transition-colors"
                        >
                          <div className="bg-red-100 p-2 rounded-lg mt-0.5">
                            <AlertCircle className="w-5 h-5 text-red-600" />
                          </div>
                          <div>
                            <h4 className="text-neutral-900 font-bold text-base mb-1">
                              {item.title}
                            </h4>
                            <p className="text-neutral-600 text-sm leading-relaxed">
                              {item.tip}
                            </p>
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
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-neutral-950 hover:bg-red-600 text-white py-4 rounded-2xl font-bold transition-all shadow-md cursor-pointer"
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