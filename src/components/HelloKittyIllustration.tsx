import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  mood: 'sad_sign' | 'drooping' | 'crying_cupcake' | 'dark_corner' | 'pleading_desperate' | 'happy_giant_heart';
}

export const HelloKittyIllustration: React.FC<Props> = ({ mood }) => {
  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[360px] h-[300px] sm:h-[340px] mx-auto flex items-center justify-center select-none">
      {/* Background glow or clouds according to mood */}
      <AnimatePresence mode="wait">
        {mood === 'dark_corner' && (
          <motion.div
            key="rain_cloud"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-0 z-0 flex flex-col items-center pointer-events-none"
          >
            {/* Darker pastel rain cloud */}
            <div className="relative w-56 h-16 bg-slate-300/80 rounded-full shadow-inner blur-[1px]">
              <div className="absolute -top-6 left-8 w-20 h-20 bg-slate-300/80 rounded-full" />
              <div className="absolute -top-8 left-20 w-24 h-24 bg-slate-400/80 rounded-full" />
              <div className="absolute -top-4 right-6 w-16 h-16 bg-slate-300/80 rounded-full" />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-slate-600 tracking-wider">
                Gloom Cloud 🌧️
              </span>
            </div>

            {/* Raindrops falling */}
            <div className="flex gap-4 mt-2">
              <span className="w-1.5 h-4 bg-sky-400/70 rounded-full animate-rain [animation-delay:0ms]" />
              <span className="w-1.5 h-5 bg-sky-400/70 rounded-full animate-rain [animation-delay:200ms]" />
              <span className="w-1.5 h-3 bg-sky-400/70 rounded-full animate-rain [animation-delay:400ms]" />
              <span className="w-1.5 h-5 bg-sky-400/70 rounded-full animate-rain [animation-delay:150ms]" />
              <span className="w-1.5 h-4 bg-sky-400/70 rounded-full animate-rain [animation-delay:300ms]" />
            </div>
          </motion.div>
        )}

        {mood === 'happy_giant_heart' && (
          <motion.div
            key="happy_halo"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [1, 1.08, 1], opacity: 1 }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute -inset-4 bg-gradient-to-r from-pink-300/40 via-yellow-200/40 to-pink-300/40 rounded-full blur-xl z-0"
          />
        )}
      </AnimatePresence>

      {/* Main Hello Kitty Character container with subtle motion */}
      <motion.div
        key={mood}
        initial={{ scale: 0.92, y: 8, opacity: 0 }}
        animate={{
          scale: mood === 'happy_giant_heart' ? [1, 1.04, 1] : 1,
          y: mood === 'happy_giant_heart' ? [0, -8, 0] : [0, -4, 0],
          opacity: 1,
        }}
        transition={{
          y: { repeat: Infinity, duration: mood === 'happy_giant_heart' ? 2 : 3, ease: 'easeInOut' },
          scale: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
        }}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        <svg
          viewBox="0 0 300 280"
          className="w-full h-full drop-shadow-md overflow-visible"
        >
          <defs>
            {/* Soft gradients for bows and hearts */}
            <linearGradient id="kittyRedBow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff4d6d" />
              <stop offset="50%" stopColor="#e63946" />
              <stop offset="100%" stopColor="#c1121f" />
            </linearGradient>

            <linearGradient id="droopBow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e07a8b" />
              <stop offset="100%" stopColor="#a84e62" />
            </linearGradient>

            <linearGradient id="goldNose" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe66d" />
              <stop offset="100%" stopColor="#ffb703" />
            </linearGradient>

            <linearGradient id="heartPink" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff758f" />
              <stop offset="100%" stopColor="#ff477e" />
            </linearGradient>

            <linearGradient id="giantHeart" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff5d8f" />
              <stop offset="50%" stopColor="#ff1493" />
              <stop offset="100%" stopColor="#c9184a" />
            </linearGradient>
            
            <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#f48fb1" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* SITTING SHADOW */}
          <ellipse
            cx="150"
            cy="260"
            rx={mood === 'dark_corner' ? '70' : '85'}
            ry="14"
            fill="#e2b4c5"
            opacity="0.35"
          />

          {/* BODY / OUTFIT */}
          {mood === 'happy_giant_heart' ? (
            /* Happy Body Behind Giant Heart */
            <g id="happy_body">
              {/* Little blue overalls or cute pink dress */}
              <path
                d="M 110 180 Q 90 220 100 250 Q 150 255 200 250 Q 210 220 190 180 Z"
                fill="#ff9ebb"
                stroke="#332233"
                strokeWidth="3.5"
              />
              {/* Little feet */}
              <ellipse cx="120" cy="254" rx="20" ry="12" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
              <ellipse cx="180" cy="254" rx="20" ry="12" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
            </g>
          ) : mood === 'dark_corner' ? (
            /* Curled up in dark corner */
            <g id="corner_body" transform="translate(10, 10)">
              <path
                d="M 105 170 Q 80 210 95 245 Q 140 250 180 245 Q 195 210 175 170 Z"
                fill="#d4a5b8"
                stroke="#332233"
                strokeWidth="3.5"
              />
              <ellipse cx="115" cy="246" rx="18" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
              <ellipse cx="165" cy="246" rx="18" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
            </g>
          ) : (
            /* Standard sitting body with pink pinafore dress */
            <g id="standard_body">
              <path
                d="M 112 170 Q 95 215 105 245 Q 150 250 195 245 Q 205 215 188 170 Z"
                fill="#ff85a1"
                stroke="#332233"
                strokeWidth="3.5"
              />
              {/* Inner yellow collar/shirt */}
              <path
                d="M 130 170 Q 150 185 170 170 Z"
                fill="#fff3b0"
                stroke="#332233"
                strokeWidth="2.5"
              />
              {/* Little feet */}
              <ellipse cx="120" cy="248" rx="18" ry="11" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
              <ellipse cx="180" cy="248" rx="18" ry="11" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
            </g>
          )}

          {/* HEAD WITH EARS */}
          <g id="head_group" transform={mood === 'dark_corner' ? 'rotate(-6 150 120)' : mood === 'drooping' ? 'rotate(4 150 120)' : ''}>
            {/* Left Ear */}
            <path
              d="M 75 75 C 65 35 90 20 110 40"
              fill="#ffffff"
              stroke="#332233"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Right Ear */}
            <path
              d="M 190 40 C 210 20 235 35 225 75"
              fill="#ffffff"
              stroke="#332233"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Main Round Head (Classic Hello Kitty oval) */}
            <ellipse
              cx="150"
              cy="110"
              rx="82"
              ry="65"
              fill="#ffffff"
              stroke="#332233"
              strokeWidth="4"
            />

            {/* EYES */}
            {mood === 'happy_giant_heart' ? (
              /* Happy curved closed sparkling anime eyes */
              <g id="happy_eyes">
                <path
                  d="M 112 112 Q 120 100 128 112"
                  fill="none"
                  stroke="#332233"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 172 112 Q 180 100 188 112"
                  fill="none"
                  stroke="#332233"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {/* Blushing cheeks with cute hearts */}
                <ellipse cx="106" cy="122" rx="12" ry="7" fill="#ff758f" opacity="0.65" />
                <ellipse cx="194" cy="122" rx="12" ry="7" fill="#ff758f" opacity="0.65" />
                <text x="102" y="126" fontSize="10" fill="#ffffff">✨</text>
                <text x="190" y="126" fontSize="10" fill="#ffffff">✨</text>
              </g>
            ) : mood === 'pleading_desperate' ? (
              /* Pleading huge sparkling anime eyes */
              <g id="pleading_eyes">
                {/* Left Eye */}
                <ellipse cx="118" cy="112" rx="9" ry="13" fill="#221122" />
                <circle cx="115" cy="107" r="4.5" fill="#ffffff" />
                <circle cx="121" cy="118" r="2.5" fill="#ffffff" />
                {/* Right Eye */}
                <ellipse cx="182" cy="112" rx="9" ry="13" fill="#221122" />
                <circle cx="179" cy="107" r="4.5" fill="#ffffff" />
                <circle cx="185" cy="118" r="2.5" fill="#ffffff" />
                {/* Cheeks */}
                <ellipse cx="106" cy="125" rx="10" ry="6" fill="#ff85a1" opacity="0.6" />
                <ellipse cx="194" cy="125" rx="10" ry="6" fill="#ff85a1" opacity="0.6" />
              </g>
            ) : mood === 'crying_cupcake' ? (
              /* Crying teary eyes with streaming tears */
              <g id="crying_eyes">
                <ellipse cx="118" cy="112" rx="7.5" ry="9.5" fill="#332233" />
                <ellipse cx="182" cy="112" rx="7.5" ry="9.5" fill="#332233" />
                {/* Animated Teardrops */}
                <g className="animate-tear">
                  <path d="M 118 118 Q 112 132 118 140 Q 124 132 118 118 Z" fill="#64b5f6" />
                  <path d="M 182 118 Q 176 132 182 140 Q 188 132 182 118 Z" fill="#64b5f6" />
                </g>
                <ellipse cx="106" cy="125" rx="10" ry="6" fill="#ff8da1" opacity="0.5" />
                <ellipse cx="194" cy="125" rx="10" ry="6" fill="#ff8da1" opacity="0.5" />
              </g>
            ) : mood === 'dark_corner' ? (
              /* Downcast gloomy eyes */
              <g id="gloomy_eyes">
                <path d="M 112 114 Q 120 120 128 114" fill="none" stroke="#332233" strokeWidth="4" strokeLinecap="round" />
                <path d="M 172 114 Q 180 120 188 114" fill="none" stroke="#332233" strokeWidth="4" strokeLinecap="round" />
                {/* Single sad tear drop */}
                <circle cx="114" cy="126" r="3" fill="#64b5f6" />
                <ellipse cx="106" cy="126" rx="8" ry="4" fill="#d8a4b8" opacity="0.4" />
                <ellipse cx="194" cy="126" rx="8" ry="4" fill="#d8a4b8" opacity="0.4" />
              </g>
            ) : mood === 'drooping' ? (
              /* Drooping sad puppy-dog eyes */
              <g id="droop_eyes">
                <ellipse cx="118" cy="114" rx="7" ry="10" fill="#332233" />
                <circle cx="116" cy="110" r="3" fill="#ffffff" />
                <ellipse cx="182" cy="114" rx="7" ry="10" fill="#332233" />
                <circle cx="180" cy="110" r="3" fill="#ffffff" />
                {/* Sad teardrop shimmer */}
                <circle cx="122" cy="122" r="3" fill="#90caf9" />
                <ellipse cx="106" cy="125" rx="9" ry="5" fill="#ff85a1" opacity="0.5" />
                <ellipse cx="194" cy="125" rx="9" ry="5" fill="#ff85a1" opacity="0.5" />
              </g>
            ) : (
              /* Initial Sad Teary Eyes with shine */
              <g id="sad_initial_eyes">
                <ellipse cx="118" cy="112" rx="7" ry="10" fill="#332233" />
                <circle cx="116" cy="108" r="3" fill="#ffffff" />
                <ellipse cx="182" cy="112" rx="7" ry="10" fill="#332233" />
                <circle cx="180" cy="108" r="3" fill="#ffffff" />
                {/* Tear sparkle */}
                <circle cx="122" cy="120" r="2.5" fill="#90caf9" />
                <ellipse cx="106" cy="123" rx="9" ry="5" fill="#ff85a1" opacity="0.5" />
                <ellipse cx="194" cy="123" rx="9" ry="5" fill="#ff85a1" opacity="0.5" />
              </g>
            )}

            {/* YELLOW OVAL NOSE */}
            <ellipse
              cx="150"
              cy="120"
              rx="7"
              ry="5"
              fill="url(#goldNose)"
              stroke="#332233"
              strokeWidth="2.5"
            />

            {/* CUTE MOUTH (Subtle depending on mood) */}
            {mood === 'happy_giant_heart' && (
              <path
                d="M 144 128 Q 150 136 156 128"
                fill="none"
                stroke="#332233"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
            {(mood === 'drooping' || mood === 'crying_cupcake') && (
              <path
                d="M 145 132 Q 150 128 155 132"
                fill="none"
                stroke="#332233"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}

            {/* WHISKERS (3 on each side) */}
            {/* Left Whiskers */}
            <path d="M 68 108 Q 88 110 100 112" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 66 120 Q 88 120 100 120" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 70 132 Q 88 128 100 126" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />
            {/* Right Whiskers */}
            <path d="M 200 112 Q 212 110 232 108" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 200 120 Q 212 120 234 120" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 200 126 Q 212 128 230 132" stroke="#332233" strokeWidth="3.5" strokeLinecap="round" />

            {/* ICONIC BOW */}
            {mood === 'dark_corner' ? (
              /* Drooping, faded bow */
              <g id="droop_bow_corner" transform="translate(182, 38) rotate(24)">
                <ellipse cx="-16" cy="0" rx="14" ry="10" fill="url(#droopBow)" stroke="#332233" strokeWidth="3" />
                <ellipse cx="16" cy="0" rx="14" ry="10" fill="url(#droopBow)" stroke="#332233" strokeWidth="3" />
                <circle cx="0" cy="0" r="9" fill="url(#droopBow)" stroke="#332233" strokeWidth="3" />
              </g>
            ) : mood === 'drooping' ? (
              /* Slightly tilted / sad bow */
              <g id="tilted_sad_bow" transform="translate(196, 48) rotate(16)">
                <ellipse cx="-18" cy="0" rx="17" ry="12" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <ellipse cx="18" cy="0" rx="17" ry="12" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="10" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
              </g>
            ) : mood === 'happy_giant_heart' ? (
              /* Sparkly perky bow with strawberry/star badge */
              <g id="happy_bow" transform="translate(202, 44) rotate(-5)">
                <ellipse cx="-20" cy="0" rx="19" ry="14" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <ellipse cx="20" cy="0" rx="19" ry="14" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="11" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <text x="-6" y="5" fontSize="11" fill="#fff">✨</text>
              </g>
            ) : (
              /* Classic Hello Kitty Red Bow */
              <g id="classic_bow" transform="translate(198, 46) rotate(6)">
                <ellipse cx="-19" cy="0" rx="18" ry="13" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <ellipse cx="19" cy="0" rx="18" ry="13" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
                <circle cx="0" cy="0" r="10" fill="url(#kittyRedBow)" stroke="#332233" strokeWidth="3.5" />
              </g>
            )}
          </g>

          {/* FRONT PROPS & ACCESSORIES (Heart Sign, Lonely Cupcake, Giant Hug Heart) */}
          {mood === 'sad_sign' && (
            <g id="forgive_me_sign" transform="translate(150, 195)">
              {/* Hands holding sign */}
              <ellipse cx="-45" cy="0" rx="12" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="45" cy="0" rx="12" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              {/* Heart Sign */}
              <path
                d="M 0 -15 C -25 -45 -65 -20 -60 15 C -55 45 0 65 0 70 C 0 65 55 45 60 15 C 65 -20 25 -45 0 -15 Z"
                fill="url(#heartPink)"
                stroke="#332233"
                strokeWidth="3.5"
                filter="url(#softShadow)"
              />
              <text
                x="0"
                y="15"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="13"
                fontWeight="bold"
                fontFamily="'Fredoka', sans-serif"
              >
                Forgive Me 🥺
              </text>
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill="#fff0f5"
                fontSize="10"
                fontWeight="600"
                fontFamily="'Fredoka', sans-serif"
              >
                Minahil 💖
              </text>
            </g>
          )}

          {mood === 'crying_cupcake' && (
            <g id="lonely_cupcake" transform="translate(150, 198)">
              {/* Paws */}
              <ellipse cx="-35" cy="10" rx="12" ry="9" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="35" cy="10" rx="12" ry="9" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              
              {/* Cupcake Liner */}
              <path d="M -18 10 L -13 32 L 13 32 L 18 10 Z" fill="#ffd166" stroke="#332233" strokeWidth="2.5" />
              {/* Cupcake Frosting */}
              <path
                d="M -22 10 Q -24 -6 0 -14 Q 24 -6 22 10 Z"
                fill="#ff9ebb"
                stroke="#332233"
                strokeWidth="2.5"
              />
              {/* Candle */}
              <rect x="-2.5" y="-24" width="5" height="11" fill="#48cae4" stroke="#332233" strokeWidth="1.5" />
              {/* Candle flame */}
              <circle cx="0" cy="-28" r="4" fill="#ffb703" className="animate-pulse" />
              {/* Sad face on cupcake */}
              <circle cx="-6" cy="0" r="1.5" fill="#332233" />
              <circle cx="6" cy="0" r="1.5" fill="#332233" />
              <path d="M -4 5 Q 0 2 4 5" fill="none" stroke="#332233" strokeWidth="1.2" />
            </g>
          )}

          {mood === 'drooping' && (
            <g id="drooping_hands" transform="translate(150, 195)">
              {/* Clutching hands close to chest */}
              <ellipse cx="-16" cy="0" rx="12" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="16" cy="0" rx="12" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              {/* Tiny broken heart icon */}
              <text x="0" y="4" textAnchor="middle" fontSize="16">💔</text>
            </g>
          )}

          {mood === 'pleading_desperate' && (
            <g id="pleading_hands" transform="translate(150, 185)">
              {/* Pleading outstretched paws */}
              <ellipse cx="-28" cy="8" rx="13" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="28" cy="8" rx="13" ry="10" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="-6" cy="4" rx="11" ry="9" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <ellipse cx="6" cy="4" rx="11" ry="9" fill="#ffffff" stroke="#332233" strokeWidth="3" />
              <text x="0" y="-8" textAnchor="middle" fontSize="18" className="animate-bounce">🥺🙏</text>
            </g>
          )}

          {mood === 'happy_giant_heart' && (
            <g id="giant_hug_heart" transform="translate(150, 190)">
              {/* Giant Hugged Heart */}
              <path
                d="M 0 -35 C -45 -80 -105 -40 -95 15 C -85 65 0 100 0 105 C 0 100 85 65 95 15 C 105 -40 45 -80 0 -35 Z"
                fill="url(#giantHeart)"
                stroke="#332233"
                strokeWidth="4"
                filter="url(#softShadow)"
              />
              {/* Bow on Giant Heart */}
              <g transform="translate(0, -20) scale(0.6)">
                <ellipse cx="-20" cy="0" rx="18" ry="13" fill="#ffffff" stroke="#332233" strokeWidth="4" />
                <ellipse cx="20" cy="0" rx="18" ry="13" fill="#ffffff" stroke="#332233" strokeWidth="4" />
                <circle cx="0" cy="0" r="10" fill="#ffffff" stroke="#332233" strokeWidth="4" />
              </g>
              {/* Kitty's cute paws wrapping around the front */}
              <ellipse cx="-65" cy="5" rx="14" ry="12" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
              <ellipse cx="65" cy="5" rx="14" ry="12" fill="#ffffff" stroke="#332233" strokeWidth="3.5" />
              
              {/* Golden banner text on the heart */}
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15"
                fontWeight="900"
                fontFamily="'Fredoka', sans-serif"
              >
                MINAHIL & ME
              </text>
              <text
                x="0"
                y="40"
                textAnchor="middle"
                fill="#ffe0ec"
                fontSize="12"
                fontWeight="bold"
                fontFamily="'Fredoka', sans-serif"
              >
                FOREVER & ALWAYS 🍓✨
              </text>
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  );
};
