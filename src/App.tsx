/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stage, STAGE_DATA } from './types';
import { HelloKittyIllustration } from './components/HelloKittyIllustration';
import { SpeechBubble } from './components/SpeechBubble';
import { FloatingElements } from './components/FloatingElements';
import { AcceptanceView } from './components/AcceptanceView';
import { soundManager } from './utils/audio';
import { Heart, Volume2, VolumeX, Sparkles, Music } from 'lucide-react';

export default function App() {
  const [stage, setStage] = useState<Stage>(0);
  const [isBgmActive, setIsBgmActive] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  // Position offsets for the runaway 'No' button in stage 4
  const [dodgeOffset, setDodgeOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState<number>(0);
  const interactiveAreaRef = useRef<HTMLDivElement>(null);

  const currentStageData = STAGE_DATA[stage];

  // Handle 'No' button click
  const handleNoClick = () => {
    if (stage < 4) {
      const nextStage = (stage + 1) as Stage;
      setStage(nextStage);
      soundManager.playSadWhine();
    } else {
      // In stage 4, dodging occurs
      triggerDodge();
    }
  };

  // Dodging function for Stage 4
  const triggerDodge = () => {
    soundManager.playCutePop();
    setDodgeCount((c) => c + 1);

    // Random safe offsets within bounded ranges
    const randomAngle = Math.random() * 2 * Math.PI;
    const distance = 110 + Math.random() * 110;
    const newX = Math.cos(randomAngle) * distance;
    const newY = Math.sin(randomAngle) * (distance * 0.7);

    setDodgeOffset({
      x: Math.max(-140, Math.min(140, newX)),
      y: Math.max(-120, Math.min(120, newY)),
    });
  };

  // Handle 'Yes' button click
  const handleYesClick = () => {
    setStage(5);
  };

  const handleRestart = () => {
    setStage(0);
    setDodgeOffset({ x: 0, y: 0 });
    setDodgeCount(0);
  };

  const toggleSound = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundManager.setMuted(nextMute);
    if (!nextMute) {
      soundManager.playCutePop();
    }
  };

  const toggleBgmMusic = () => {
    const active = soundManager.toggleBGM();
    setIsBgmActive(active);
  };

  return (
    <div
      className={`min-h-screen relative flex flex-col justify-between py-6 px-4 transition-colors duration-700 select-none ${
        stage === 3
          ? 'bg-gradient-to-b from-[#f3e5eb] via-[#e5d4de] to-[#fce4ec]'
          : stage === 5
          ? 'bg-gradient-to-b from-[#fff0f6] via-[#ffe4ee] to-[#fff5f9]'
          : 'bg-sanrio-pattern'
      }`}
    >
      {/* Background Floating Elements */}
      <FloatingElements stage={stage} />

      {/* Top Navigation & Sound Bar */}
      <header className="relative z-20 max-w-4xl w-full mx-auto flex items-center justify-between px-2 sm:px-4">
        {/* Hello Kitty Brand Badge */}
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-pink-200 shadow-sm">
          <span className="text-xl">🎀</span>
          <span className="font-mali text-xs sm:text-sm font-bold text-pink-700 tracking-wide">
            Sanrio Apology Corner
          </span>
        </div>

        {/* Audio / Music Controls */}
        <div className="flex items-center gap-2">
          <button
            id="btn-toggle-bgm"
            onClick={toggleBgmMusic}
            title="Toggle Music Box Melody"
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
              isBgmActive
                ? 'bg-rose-500 text-white border-rose-600 shadow-md shadow-pink-300 animate-pulse'
                : 'bg-white/80 text-pink-700 border-pink-200 hover:bg-pink-100'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isBgmActive ? 'Music On 🎵' : 'Play Melody 🎶'}</span>
          </button>

          <button
            id="btn-toggle-sound"
            onClick={toggleSound}
            title={isMuted ? 'Unmute SFX' : 'Mute SFX'}
            className="p-2 rounded-full bg-white/80 text-pink-700 border border-pink-200 hover:bg-pink-100 transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="relative z-10 max-w-3xl w-full mx-auto my-auto flex flex-col items-center justify-center py-4">
        {/* Stage 0 - 4 Header / Headline */}
        <div className="text-center space-y-2 mb-2 max-w-2xl px-2">
          {/* Prominent Headline */}
          <motion.h1
            key={`headline-${stage === 5 ? 'accepted' : 'asking'}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mali text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#75264b] leading-tight drop-shadow-sm"
          >
            {currentStageData.headline}
          </motion.h1>

          {/* Cute Quote Banner */}
          <motion.div
            key={`subhead-${stage === 5 ? 'accepted' : 'asking'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 bg-pink-100/90 border border-pink-200/80 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-rose-700 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{currentStageData.subhead}</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          </motion.div>
        </div>

        {/* Central Hello Kitty Artwork */}
        <div className="w-full my-2">
          <HelloKittyIllustration mood={currentStageData.kittyMood} />
        </div>

        {/* Speech Bubble with Rejection Dialogues */}
        <SpeechBubble message={currentStageData.popupMessage} stage={stage} />

        {/* INTERACTIVE ACTIONS / WORKFLOW */}
        {stage < 5 ? (
          <div
            ref={interactiveAreaRef}
            className="relative w-full max-w-md min-h-[140px] mt-3 flex items-center justify-center gap-4 sm:gap-6 flex-wrap px-4"
          >
            {/* 'YES' ACCEPTANCE BUTTON */}
            <motion.button
              id="btn-yes-forgive"
              onClick={handleYesClick}
              animate={{
                scale: stage === 4 ? [1.18, 1.28, 1.18] : [1, 1.05, 1],
              }}
              transition={{
                scale: {
                  repeat: Infinity,
                  duration: stage === 4 ? 1.2 : 2.5,
                  ease: 'easeInOut',
                },
              }}
              className={`font-bold rounded-full shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 ${
                stage === 4
                  ? 'px-8 sm:px-12 py-4 sm:py-5 text-xl sm:text-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white animate-pulse-glow border-2 border-white'
                  : 'px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-pink-300/60 active:scale-95'
              }`}
            >
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white shrink-0 animate-pulse" />
              <span>{currentStageData.yesButtonLabel}</span>
              {stage === 4 && <span>💖✨</span>}
            </motion.button>

            {/* 'NO' REJECTION BUTTON (Shrinks and dodges in Stage 4) */}
            <AnimatePresence>
              {stage < 4 ? (
                <motion.button
                  id="btn-no-reject"
                  onClick={handleNoClick}
                  initial={{ scale: 1 }}
                  animate={{
                    scale: 1 - stage * 0.12, // Shrinks progressively on each attempt
                    opacity: 1 - stage * 0.08,
                  }}
                  whileHover={{ scale: 0.95 }}
                  whileTap={{ scale: 0.9 }}
                  className="px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold bg-white/90 hover:bg-rose-50 text-slate-600 hover:text-rose-600 rounded-full border border-pink-300 shadow-sm transition-all cursor-pointer"
                >
                  <span>{currentStageData.noButtonLabel}</span>
                </motion.button>
              ) : (
                /* Stage 4: Runaway dodging button */
                <motion.div
                  animate={{
                    x: dodgeOffset.x,
                    y: dodgeOffset.y,
                    scale: Math.max(0.45, 0.65 - dodgeCount * 0.04), // Shrinks dramatically
                  }}
                  transition={{ type: 'spring', damping: 14, stiffness: 260 }}
                  className="absolute"
                >
                  <button
                    id="btn-no-dodging"
                    onMouseEnter={triggerDodge}
                    onTouchStart={triggerDodge}
                    onClick={triggerDodge}
                    className="px-3 py-1 text-xs font-medium bg-slate-200/90 text-slate-500 rounded-full border border-slate-300 shadow-sm cursor-not-allowed select-none opacity-60"
                  >
                    <span>No... (can't click! 🏃‍♀️💨)</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* FINAL ACCEPTANCE STATE */
          <div className="w-full mt-2">
            <AcceptanceView onRestart={handleRestart} />
          </div>
        )}

        {/* Stage Progression Dots */}
        {stage < 5 && (
          <div className="flex items-center gap-2 mt-4">
            {[0, 1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-500 ${
                  s === stage
                    ? 'w-6 bg-pink-500'
                    : s < stage
                    ? 'w-2 bg-pink-300'
                    : 'w-2 bg-pink-200/60'
                }`}
              />
            ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="relative z-20 text-center text-xs text-pink-700/80 font-medium py-2">
        <p className="flex items-center justify-center gap-1.5">
          <span>Made with endless love for Minahil (Gulabo)</span>
          <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 inline" />
          <span>Hello Kitty & Sanrio Universe</span>
        </p>
      </footer>
    </div>
  );
}
