import React, { useEffect, useState } from 'react';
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
  Aperture,
  Image as ImageIcon,
  Zap,
  Palette,
  Focus,
  ArrowUpRight,
  ShieldCheck,
  Stars,
  X,
  History,
  Clock,
} from 'lucide-react';

import axios from 'axios';
import {
  SignInButton,
  UserButton,
  useUser,
} from '@clerk/clerk-react';

const BACKEND_URL = 'https://macro-ai-backend-45rd.onrender.com';

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ==========================================
// BACKGROUND EFFECTS
// ==========================================

function AmbientBackground() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: (i % 8) * 0.4,
    duration: 4 + (i % 5),
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#050611]">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(109,40,217,0.24),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(8,145,255,0.20),transparent_45%)]" />

      {/* Moving purple orb */}
      <motion.div
        animate={{
          x: [0, 80, -30, 0],
          y: [0, 60, -40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-48 -left-40 w-[550px] h-[550px] rounded-full bg-purple-700/20 blur-[120px]"
      />

      {/* Moving cyan orb */}
      <motion.div
        animate={{
          x: [0, -70, 40, 0],
          y: [0, -50, 60, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-48 -right-40 w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[130px]"
      />

      {/* Floating particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan-300"
          style={{
            left: particle.left,
            top: particle.top,
            boxShadow: '0 0 12px rgba(34,211,238,0.8)',
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
            scale: [0.7, 1.5, 0.7],
            y: [0, -25, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '55px 55px',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050611]/80" />
    </div>
  );
}

// ==========================================
// PREMIUM VISIONARY AI LOGO
// ==========================================

function BrandHeading({ size = 'large' }) {
  const large = size === 'large';

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative inline-flex flex-col items-center"
    >
      <div className="flex items-center gap-3 md:gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="relative"
        >
          <Aperture
            className={`${
              large ? 'w-11 h-11 md:w-16 md:h-16' : 'w-9 h-9 md:w-12 md:h-12'
            } text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]`}
          />
        </motion.div>

        <h1
          className={`${
            large
              ? 'text-4xl sm:text-5xl md:text-7xl'
              : 'text-3xl sm:text-4xl md:text-5xl'
          } font-black tracking-tight text-white`}
        >
          Visionary{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400">
            AI
          </span>
        </h1>
      </div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '75%' }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="h-[2px] mt-3 rounded-full bg-gradient-to-r from-transparent via-purple-500 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.8)]"
      />
    </motion.div>
  );
}

// ==========================================
// FLOATING PHOTO CARDS
// ==========================================

function FloatingGallery() {
  const cards = [
    {
      icon: Camera,
      label: 'Portrait',
      color: 'from-purple-500 to-pink-500',
      position: 'top-5 left-3 md:left-12',
      rotate: -12,
    },
    {
      icon: ImageIcon,
      label: 'Landscape',
      color: 'from-blue-500 to-cyan-400',
      position: 'bottom-8 right-3 md:right-12',
      rotate: 10,
    },
    {
      icon: Sparkles,
      label: 'AI Enhance',
      color: 'from-fuchsia-500 to-purple-500',
      position: 'top-16 right-4 md:right-20',
      rotate: 8,
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {cards.map((card, i) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={i}
            animate={{
              y: [0, -14, 0],
              rotate: [card.rotate, card.rotate + 3, card.rotate],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
            className={`absolute ${card.position} hidden md:flex flex-col items-center justify-center w-24 h-28 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.18)]`}
          >
            <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-lg`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <span className="text-[10px] text-white/80 mt-2 font-semibold tracking-wider">
              {card.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

// ==========================================
// LANDING PAGE
// ==========================================

function LandingPage({ onGuest }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden text-white">
      <AmbientBackground />
      <FloatingGallery />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-[#101127]/75 backdrop-blur-2xl p-7 sm:p-10 md:p-14 text-center shadow-[0_25px_100px_rgba(0,0,0,0.5)]">
          {/* Card glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-80 bg-purple-600/20 blur-[100px] pointer-events-none" />

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative inline-flex items-center gap-2 px-4 py-2 mb-7 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-300 text-xs font-bold uppercase tracking-[0.2em]"
          >
            <Sparkles className="w-4 h-4" />
            Next Generation Photography
          </motion.div>

          <div className="relative">
            <BrandHeading size="large" />
          </div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="relative text-gray-300 text-base md:text-lg max-w-xl mx-auto mt-7 leading-relaxed"
          >
            Elevate your photography with intelligent AI technical analysis,
            professional color grading feedback, and automated improvement tips.
          </motion.p>

          {/* Feature chips */}
          <div className="relative flex flex-wrap justify-center gap-3 mt-8 mb-9">
            {[
              { icon: Zap, text: 'Instant Analysis' },
              { icon: Palette, text: 'Pro Color Grading' },
              { icon: Focus, text: 'Smart Feedback' },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/[0.05] text-gray-300 text-xs md:text-sm"
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  {item.text}
                </motion.div>
              );
            })}
          </div>

          {/* Sign in button */}
          <SignInButton mode="modal">
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: '0 0 40px rgba(139,92,246,0.55)',
              }}
              whileTap={{ scale: 0.97 }}
              className="relative w-full sm:w-auto px-10 py-4 rounded-full font-bold text-white text-base md:text-lg bg-gradient-to-r from-purple-600 via-fuchsia-600 to-blue-500 shadow-[0_0_30px_rgba(139,92,246,0.35)] border border-white/20 cursor-pointer"
            >
              <span className="flex items-center justify-center gap-3">
                <LogIn className="w-5 h-5" />
                Sign In (Recommended)
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </motion.button>
          </SignInButton>

          {/* Guest option */}
          <div className="relative mt-7 flex flex-col items-center gap-4">
            <button
              onClick={onGuest}
              className="text-gray-400 hover:text-white text-sm font-semibold transition-colors px-5 py-2 rounded-full hover:bg-white/5 cursor-pointer"
            >
              Continue without sign in
              <span className="ml-2">→</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-amber-300/90 bg-amber-400/[0.07] border border-amber-400/20 rounded-full px-4 py-2">
              <AlertCircle className="w-4 h-4" />
              Your data will not be saved without sign in.
            </div>
          </div>

          {/* Bottom branding */}
          <div className="relative flex justify-center items-center gap-2 mt-9 text-[10px] text-gray-500 uppercase tracking-[0.25em]">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
            Intelligent Photography Experience
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ==========================================
// UPLOAD PANEL
// ==========================================

function UploadPanel({ image, isScanning, onUpload, onReset }) {
  return (
    <motion.div variants={fadeUp} className="relative group">
      <div className="absolute -inset-[1px] rounded-[28px] bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 opacity-50 blur-[2px] group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative h-[400px] md:h-[520px] rounded-[27px] overflow-hidden bg-[#0D1025] border border-white/10">
        {!image ? (
          <label className="relative cursor-pointer flex flex-col items-center justify-center w-full h-full p-8 group/upload">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative p-7 rounded-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 shadow-[0_0_45px_rgba(99,102,241,0.45)] mb-8"
            >
              <Upload className="w-12 h-12 text-white" />

              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-cyan-300"
              />
            </motion.div>

            <h2 className="text-xl md:text-2xl font-extrabold text-white mb-3">
              Drop Your Photo Here
            </h2>

            <p className="text-gray-400 text-sm text-center">
              Upload your image and let AI analyze it.
            </p>

            <div className="flex gap-2 mt-6">
              {['JPG', 'PNG', 'JPEG'].map((format) => (
                <span
                  key={format}
                  className="text-[10px] font-bold text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1.5 rounded-lg"
                >
                  {format}
                </span>
              ))}
            </div>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onUpload(e.target.files?.[0])}
            />

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-70" />
          </label>
        ) : (
          <div className="relative w-full h-full bg-black flex items-center justify-center">
            <img
              src={image}
              alt="Uploaded preview"
              className={`w-full h-full object-contain transition-all duration-500 ${
                isScanning ? 'opacity-50 blur-[2px]' : ''
              }`}
            />

            {/* Scanning laser */}
            <AnimatePresence>
              {isScanning && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute left-0 w-full h-1 bg-cyan-400 shadow-[0_0_25px_8px_rgba(34,211,238,0.7)] z-20"
                >
                  <ScanLine className="absolute -top-3 left-1/2 -translate-x-1/2 text-white w-7 h-7" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI scanning overlay */}
            {isScanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#08091c]/55 backdrop-blur-sm z-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Aperture className="w-16 h-16 text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.9)]" />
                </motion.div>

                <h3 className="text-white font-extrabold tracking-[0.2em] uppercase mt-6">
                  AI is Analyzing
                </h3>

                <p className="text-cyan-300 text-sm mt-2">
                  Examining lighting, colors and sharpness...
                </p>

                <div className="w-48 h-1 bg-white/10 rounded-full mt-5 overflow-hidden">
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="w-1/2 h-full bg-gradient-to-r from-purple-500 to-cyan-400"
                  />
                </div>
              </div>
            )}

            {/* Image controls */}
            {!isScanning && (
              <button
                onClick={onReset}
                className="absolute top-4 right-4 p-3 rounded-full bg-black/70 text-white hover:bg-red-500 transition-colors z-30 cursor-pointer"
                title="Remove image"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ==========================================
// EMPTY ANALYSIS PANEL
// ==========================================

function EmptyAnalysis() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-[400px] md:min-h-[520px] h-full rounded-[28px] border border-dashed border-purple-400/40 bg-[#0D1025]/75 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/10 blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 blur-[80px]" />

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 3, -3, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="relative p-6 rounded-3xl bg-gradient-to-br from-purple-500/20 to-cyan-500/10 border border-white/10 mb-7"
      >
        <SlidersHorizontal className="w-14 h-14 text-purple-300" />

        <motion.div
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-2 -right-2"
        >
          <Sparkles className="w-6 h-6 text-cyan-300" />
        </motion.div>
      </motion.div>

      <h3 className="relative text-2xl font-bold text-white mb-3">
        Awaiting Image
      </h3>

      <p className="relative max-w-sm text-gray-400 text-sm md:text-base leading-relaxed">
        Upload any photograph to receive a detailed breakdown of lighting,
        color grading, sharpness and actionable improvement steps.
      </p>

      <div className="relative mt-8 flex items-center gap-2 text-xs text-cyan-300 font-semibold tracking-wider">
        <Stars className="w-4 h-4" />
        AI POWERED PHOTO ANALYSIS
      </div>
    </motion.div>
  );
}

// ==========================================
// ANALYSIS RESULTS
// ==========================================

function AnalysisResults({ results, onReset }) {
  const stats = [
    {
      label: 'Isolation',
      score: results.scores?.isolation ?? 'N/A',
      color: 'text-purple-300',
      glow: 'from-purple-500/20',
      icon: Focus,
    },
    {
      label: 'Color',
      score: results.scores?.color ?? 'N/A',
      color: 'text-cyan-300',
      glow: 'from-cyan-500/20',
      icon: Palette,
    },
    {
      label: 'Sharpness',
      score: results.scores?.sharpness ?? 'N/A',
      color: 'text-blue-300',
      glow: 'from-blue-500/20',
      icon: Camera,
    },
  ];

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Score cards */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.03 }}
              className={`relative overflow-hidden bg-gradient-to-br ${stat.glow} to-[#101127] border border-white/10 rounded-2xl p-3 shadow-[0_8px_30px_rgba(0,0,0,0.2)]`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] to-transparent pointer-events-none" />

              <div className="relative flex flex-col items-center text-center">
                <div className="p-2 rounded-xl bg-white/[0.07] border border-white/10 mb-3">
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>

                <p className="text-gray-400 text-[10px] md:text-xs uppercase font-bold tracking-wider mb-2">
                  {stat.label}
                </p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15 + 0.3 }}
                  className={`text-2xl md:text-4xl font-black ${stat.color}`}
                >
                  {stat.score}
                </motion.div>
              </div>

              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width:
                    typeof stat.score === 'number'
                      ? `${Math.min(Math.max(stat.score, 0), 100)}%`
                      : '0%',
                }}
                transition={{ duration: 1, delay: i * 0.15 + 0.4 }}
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-500 to-cyan-400"
              />
            </motion.div>
          );
        })}
      </div>

      {/* AI VERDICT */}
      <motion.div
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#17152f] to-[#0D1025] p-6 shadow-lg"
      >
        <div className="absolute -top-16 -right-16 w-40 h-40 bg-purple-500/10 blur-[70px]" />

        <div className="relative flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-400/20">
            <Sparkles className="w-5 h-5 text-purple-300" />
          </div>

          <h3 className="text-lg font-extrabold text-white">
            AI Photography Verdict
          </h3>
        </div>

        <p className="relative text-gray-300 text-sm md:text-base leading-relaxed border-l-2 border-cyan-400 pl-4">
          {results.analysis || 'No analysis available.'}
        </p>
      </motion.div>

      {/* IMPROVEMENT SUGGESTIONS */}
      {results.improvements && results.improvements.length > 0 && (
        <motion.div
          variants={fadeUp}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101127]/90 backdrop-blur-xl p-6 md:p-8"
        >
          <div className="absolute -top-20 right-0 w-48 h-48 bg-cyan-500/10 blur-[80px]" />

          <div className="relative flex items-center gap-3 mb-7">
            <div className="p-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20">
              <CheckCircle2 className="w-6 h-6 text-cyan-400" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white">
                How To Improve This Shot
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                AI-powered professional recommendations
              </p>
            </div>
          </div>

          <div className="relative space-y-4">
            {results.improvements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.12 }}
                whileHover={{ x: 5 }}
                className="flex gap-4 items-start rounded-xl border border-white/10 bg-white/[0.035] hover:bg-white/[0.07] p-4 transition-colors"
              >
                <div className="shrink-0 p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10">
                  <AlertCircle className="w-5 h-5 text-cyan-300" />
                </div>

                <div>
                  <h4 className="text-white font-bold text-sm md:text-base mb-1">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ANALYZE ANOTHER IMAGE */}
      <motion.button
        variants={fadeUp}
        whileHover={{
          scale: 1.02,
          boxShadow: '0 0 35px rgba(139,92,246,0.3)',
        }}
        whileTap={{ scale: 0.97 }}
        onClick={onReset}
        className="w-full mt-3 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-blue-500 text-white py-4 rounded-2xl font-bold shadow-lg border border-white/15 transition-all cursor-pointer"
      >
        <RefreshCw className="w-5 h-5" />
        Analyze Another Image
        <ArrowUpRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  const { isSignedIn, user } = useUser();

  const [isGuest, setIsGuest] = useState(false);
  const [image, setImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState(null);

  // History states
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // ==========================================
  // FETCH USER HISTORY
  // ==========================================

  const fetchHistory = async () => {
    if (!user?.id) return;
    setLoadingHistory(true);
    try {
      const res = await axios.get(`${BACKEND_URL}/history/${user.id}`);
      setHistory(res.data || []);
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    if (isSignedIn && user?.id) {
      fetchHistory();
    }
  }, [isSignedIn, user?.id]);

  // ==========================================
  // IMAGE UPLOAD AND AI ANALYSIS
  // ==========================================

  const handleImageUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    if (image && image.startsWith('blob:')) {
      URL.revokeObjectURL(image);
    }

    const previewUrl = URL.createObjectURL(file);

    setImage(previewUrl);
    setIsScanning(true);
    setResults(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      if (user?.id) {
        formData.append('userId', user.id);
      }

      const response = await axios.post(`${BACKEND_URL}/upload`, formData);

      setResults(response.data);

      // Refresh history after saving new analysis
      if (user?.id) {
        fetchHistory();
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Server is waking up or too busy. Please try again in a few seconds!');
    } finally {
      setIsScanning(false);
    }
  };

  // ==========================================
  // SELECT PAST ANALYSIS FROM HISTORY
  // ==========================================

  const handleSelectHistoryItem = (item) => {
    if (image && image.startsWith('blob:')) {
      URL.revokeObjectURL(image);
    }
    setImage(item.originalImage);
    setResults({
      scores: item.scores,
      analysis: item.analysis,
      improvements: item.improvements,
      originalImage: item.originalImage,
      editedImage: item.editedImage,
    });
    setIsScanning(false);
    setShowHistory(false);
  };

  // ==========================================
  // RESET APPLICATION
  // ==========================================

  const handleReset = () => {
    if (image && image.startsWith('blob:')) {
      URL.revokeObjectURL(image);
    }

    setImage(null);
    setResults(null);
    setIsScanning(false);
  };

  // ==========================================
  // LANDING SCREEN
  // ==========================================

  if (!isSignedIn && !isGuest) {
    return <LandingPage onGuest={() => setIsGuest(true)} />;
  }

  // ==========================================
  // MAIN WORKSPACE
  // ==========================================

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#050611] text-white font-sans selection:bg-purple-500/30">
      <AmbientBackground />

      {/* TOP NAVIGATION */}
      <nav className="relative z-30 w-full px-5 md:px-10 py-5 flex items-center justify-between border-b border-white/[0.07] bg-[#08091c]/50 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <Aperture className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <span className="text-lg md:text-xl font-black tracking-tight">
            Visionary{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              AI
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <>
              <button
                onClick={() => {
                  setShowHistory(true);
                  fetchHistory();
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs md:text-sm font-bold transition-all cursor-pointer"
              >
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">My History</span>
                {history.length > 0 && (
                  <span className="bg-cyan-400/20 text-cyan-200 text-xs px-2 py-0.5 rounded-full font-extrabold">
                    {history.length}
                  </span>
                )}
              </button>

              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox:
                      'w-10 h-10 border-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]',
                  },
                }}
              />
            </>
          ) : (
            <SignInButton mode="modal">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 text-xs md:text-sm font-bold transition-all cursor-pointer">
                <LogIn className="w-4 h-4" />
                Sign in to Save
              </button>
            </SignInButton>
          )}
        </div>
      </nav>

      {/* HISTORY SLIDE-OVER DRAWER */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0D1025]/95 backdrop-blur-2xl border-l border-white/15 shadow-2xl z-50 flex flex-col"
            >
              <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
                <div className="flex items-center gap-2.5">
                  <History className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-lg font-extrabold text-white">Your Past Analyses</h2>
                </div>
                <button
                  onClick={() => setShowHistory(false)}
                  className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {loadingHistory ? (
                  <div className="flex flex-col items-center justify-center h-40 text-gray-400 gap-2">
                    <Aperture className="w-7 h-7 text-cyan-400 animate-spin" />
                    <p className="text-sm font-semibold">Loading your history...</p>
                  </div>
                ) : history.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-52 text-center text-gray-400 px-6">
                    <Clock className="w-10 h-10 text-purple-400/50 mb-3" />
                    <p className="font-bold text-white">No history yet</p>
                    <p className="text-sm mt-1">
                      Upload and analyze a photo while signed in—it will appear here automatically.
                    </p>
                  </div>
                ) : (
                  history.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => handleSelectHistoryItem(item)}
                      className="flex gap-3.5 p-3 rounded-2xl border border-white/10 hover:border-cyan-400/50 bg-white/[0.04] hover:bg-white/[0.08] transition-all cursor-pointer"
                    >
                      <img
                        src={item.originalImage}
                        alt="Past upload"
                        className="w-20 h-20 object-cover rounded-xl bg-black shrink-0 border border-white/10"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
                            <Clock className="w-3 h-3 text-cyan-400" />
                            {new Date(item.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                          <p className="text-xs text-gray-300 line-clamp-2 font-medium">
                            {item.analysis}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-[11px] font-bold">
                          <span className="bg-purple-500/15 text-purple-300 px-2 py-0.5 rounded-md border border-purple-400/20">
                            Iso: {item.scores?.isolation || '-'}
                          </span>
                          <span className="bg-cyan-500/15 text-cyan-300 px-2 py-0.5 rounded-md border border-cyan-400/20">
                            Col: {item.scores?.color || '-'}
                          </span>
                          <span className="bg-blue-500/15 text-blue-300 px-2 py-0.5 rounded-md border border-blue-400/20">
                            Shp: {item.scores?.sharpness || '-'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <motion.header
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 pt-12 pb-10 md:pt-16"
      >
        <BrandHeading size="large" />

        <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
          Upload any photograph and unlock intelligent AI technical analysis,
          professional color grading feedback, and personalized improvement tips.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {[
            { icon: Zap, text: 'Instant Analysis' },
            { icon: Palette, text: 'Color Intelligence' },
            { icon: Focus, text: 'Smart Feedback' },
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                whileHover={{ y: -3 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 text-xs md:text-sm"
              >
                <Icon className="w-4 h-4 text-cyan-400" />
                {item.text}
              </motion.div>
            );
          })}
        </div>
      </motion.header>

      {/* MAIN WORKSPACE */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-7"
        >
          {/* LEFT: UPLOAD PANEL */}
          <div className="lg:col-span-5">
            <UploadPanel
              image={image}
              isScanning={isScanning}
              onUpload={handleImageUpload}
              onReset={handleReset}
            />
          </div>

          {/* RIGHT: ANALYSIS PANEL */}
          <div className="lg:col-span-7 min-w-0">
            <AnimatePresence mode="wait">
              {results ? (
                <AnalysisResults
                  key="results"
                  results={results}
                  onReset={handleReset}
                />
              ) : (
                <EmptyAnalysis key="empty" />
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* FOOTER */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-7 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-xs"
        >
          <div className="flex items-center gap-2">
            <Aperture className="w-4 h-4 text-cyan-400" />
            <span className="font-bold tracking-wider">VISIONARY AI</span>
          </div>

          <p>Intelligent Photography Experience</p>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-500" />
            AI-Powered Image Analysis
          </div>
        </motion.footer>
      </main>
    </div>
  );
}