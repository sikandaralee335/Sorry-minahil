import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/audio';
import { Heart, Sparkles, Gift, Music, RotateCcw, Award } from 'lucide-react';

interface Props {
  onRestart: () => void;
}

export const AcceptanceView: React.FC<Props> = ({ onRestart }) => {
  const [hugCount, setHugCount] = useState<number>(100);
  const [activeTab, setActiveTab] = useState<'letter' | 'promises' | 'coupons'>('letter');

  useEffect(() => {
    soundManager.playSuccessFanfare();

    // Trigger multi-stage vibrant pastel confetti
    const triggerConfetti = () => {
      // Pink and Gold sparkles
      confetti({
        particleCount: 70,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff758f', '#ff4d6d', '#ffb703', '#ffd166', '#ffffff', '#ff9ebb'],
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff758f', '#ffb3c6', '#fb6f92', '#ffffff'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff758f', '#ffb3c6', '#fb6f92', '#ffffff'],
        });
      }, 350);
    };

    triggerConfetti();
    const timer = setTimeout(triggerConfetti, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleSendExtraLove = () => {
    setHugCount((prev) => prev + 1);
    soundManager.playCutePop();
    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#ff758f', '#ffb3c6', '#ffd166'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto space-y-6 text-center"
    >
      {/* Love Meter Bar */}
      <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl border-2 border-pink-300 shadow-md">
        <div className="flex items-center justify-between text-xs font-bold text-pink-700 mb-1.5 px-2">
          <span className="flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 inline" />
            Minahil's Love & Forgiveness Meter:
          </span>
          <span className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">
            1000% MAX OVERFLOW 💖
          </span>
        </div>
        <div className="w-full bg-pink-100 rounded-full h-4 overflow-hidden p-0.5 border border-pink-200">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 rounded-full relative"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </motion.div>
        </div>
      </div>

      {/* Nav Tabs for Sweet Apology Deliverables */}
      <div className="flex justify-center gap-2">
        <button
          id="btn-tab-letter"
          onClick={() => {
            setActiveTab('letter');
            soundManager.playCutePop();
          }}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'letter'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
              : 'bg-white/80 text-pink-700 hover:bg-pink-100'
          }`}
        >
          💌 Sweet Love Letter
        </button>
        <button
          id="btn-tab-promises"
          onClick={() => {
            setActiveTab('promises');
            soundManager.playCutePop();
          }}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'promises'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
              : 'bg-white/80 text-pink-700 hover:bg-pink-100'
          }`}
        >
          ✨ My Promises To You
        </button>
        <button
          id="btn-tab-coupons"
          onClick={() => {
            setActiveTab('coupons');
            soundManager.playCutePop();
          }}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'coupons'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
              : 'bg-white/80 text-pink-700 hover:bg-pink-100'
          }`}
        >
          🎟️ Gulabo Love Coupons
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border-2 border-pink-300 shadow-xl shadow-pink-200/60 text-left relative overflow-hidden">
        {/* Decorative corner bows */}
        <span className="absolute top-3 left-3 text-lg opacity-60">🎀</span>
        <span className="absolute top-3 right-3 text-lg opacity-60">🎀</span>

        {activeTab === 'letter' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3.5 text-[#58293e]"
          >
            <div className="border-b border-pink-200 pb-2 flex items-center justify-between">
              <h3 className="font-mali text-lg sm:text-xl font-bold text-rose-600 flex items-center gap-2">
                <span>To My Dearest Minahil</span>
                <span className="text-sm font-normal text-pink-500">(My Gulabo, My Jaan)</span>
              </h3>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-sm sm:text-base leading-relaxed">
              Thank you with all my heart for your kindness and forgiveness. When you are upset, my entire world dims down, and seeing you smile is truly the brightest part of my day.
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              I never want to make my sweet cupcake sad again. You are so special, precious, and cherished beyond words. Hello Kitty and I promise to bring you endless laughter, hugs, and sweetness every single day! 🍓🎀
            </p>
            <div className="pt-2 text-right">
              <p className="font-script text-rose-500 text-lg sm:text-xl">
                Endlessly yours with all my love ❤️
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === 'promises' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="font-mali text-lg font-bold text-rose-600 mb-2 flex items-center gap-1.5">
              <Award className="w-5 h-5 text-rose-500" />
              <span>Sacred Promises to My Gulabo:</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { title: 'Zero Unanswered Texts', desc: 'Always quick to reply & reassure you 💕', icon: '📱' },
                { title: 'Unlimited Sweet Cupcakes', desc: 'Sweet treats anytime you want one 🧁', icon: '🍓' },
                { title: 'Active Listening Ears', desc: 'Attentive, caring, and always understanding 🧸', icon: '🎀' },
                { title: 'Infinite Hugs on Demand', desc: 'Warm cozy cuddles whenever needed 🫂', icon: '💖' },
              ].map((p, idx) => (
                <div
                  key={idx}
                  className="bg-pink-50/80 rounded-2xl p-3 border border-pink-200 flex items-start gap-2.5"
                >
                  <span className="text-2xl">{p.icon}</span>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-pink-900">{p.title}</h4>
                    <p className="text-xs text-pink-700">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'coupons' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="font-mali text-lg font-bold text-rose-600 mb-2 flex items-center gap-1.5">
              <Gift className="w-5 h-5 text-rose-500" />
              <span>Redeemable Gulabo Love Passes:</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { name: '100 Tight Hugs & Cuddles', exp: 'Never Expires', code: 'MINAHIL-HUG' },
                { name: 'Win Any Argument Free Pass', exp: 'Valid 24/7 Forever', code: 'QUEEN-MINAHIL' },
                { name: 'Special Dessert / Ice Cream Date', exp: 'Unlimited Uses', code: 'SWEET-GULABO' },
                { name: 'Full Foot & Head Massage', exp: 'On Demand', code: 'COZY-JAAN' },
              ].map((c, idx) => (
                <div
                  key={idx}
                  className="border-2 border-dashed border-rose-300 rounded-2xl p-3 bg-pink-50/60 relative flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-rose-500 uppercase tracking-wide">
                      Redeemable Coupon
                    </span>
                    <h4 className="font-bold text-sm text-rose-900 mt-0.5">{c.name}</h4>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-pink-600 font-mono">
                    <span>{c.code}</span>
                    <span className="text-[10px] bg-pink-200/80 px-1.5 py-0.5 rounded text-pink-800">
                      {c.exp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Extra Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          id="btn-send-virtual-hug"
          onClick={handleSendExtraLove}
          className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-full shadow-lg shadow-pink-300/50 flex items-center gap-2 transform active:scale-95 transition-all text-sm sm:text-base cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-white animate-pulse" />
          <span>Send Virtual Hug & Kiss ({hugCount})</span>
        </button>

        <button
          id="btn-restart-experience"
          onClick={() => {
            soundManager.playCutePop();
            onRestart();
          }}
          className="px-4 py-2.5 bg-white/90 hover:bg-pink-100 text-pink-700 font-bold rounded-full border border-pink-300 shadow-sm flex items-center gap-1.5 text-xs sm:text-sm cursor-pointer transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Apology Journey</span>
        </button>
      </div>
    </motion.div>
  );
};
