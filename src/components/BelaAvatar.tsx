/**
 * Bela-AI Animated SVG Anime Girl Avatar
 * File: src/components/BelaAvatar.tsx
 */

import { motion } from "motion/react";
import React, { useEffect, useState } from "react";
import { BelaEmotion } from "../types";

interface BelaAvatarProps {
  emotion: BelaEmotion;
  isSpeaking: boolean;
}

export default function BelaAvatar({ emotion, isSpeaking }: BelaAvatarProps) {
  const [blink, setBlink] = useState(false);
  const [heartOffset, setHeartOffset] = useState<number[]>([]);

  // Natural blinking interval
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Floating hearts for "Caring" emotion
  useEffect(() => {
    if (emotion === "Caring") {
      const interval = setInterval(() => {
        setHeartOffset((prev) => [...prev, Date.now()].slice(-5));
      }, 1500);
      return () => clearInterval(interval);
    } else {
      setHeartOffset([]);
    }
  }, [emotion]);

  return (
    <div id="bela_avatar_container" className="relative w-72 h-72 mx-auto flex items-center justify-center bg-slate-900/60 rounded-3xl border border-pink-500/30 overflow-hidden shadow-[0_0_25px_rgba(244,63,94,0.15)]">
      {/* Decorative Cybernetic Background Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-4 left-4 flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
        <span className="text-[10px] font-mono text-pink-400 tracking-wider">BELA-SYS-V1</span>
      </div>

      <div className="absolute top-4 right-4 text-[10px] font-mono text-cyan-400 tracking-wider">
        EMO: {emotion.toUpperCase()}
      </div>

      {/* Floating Hearts for Caring Mode */}
      {heartOffset.map((id) => (
        <motion.div
          key={id}
          initial={{ opacity: 1, y: 120, x: Math.random() * 40 - 20, scale: 0.5 }}
          animate={{ opacity: 0, y: -40, x: Math.random() * 80 - 40, scale: 1.2 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute text-pink-400 text-lg pointer-events-none z-10"
        >
          ❤️
        </motion.div>
      ))}

      {/* Primary SVG Canvas */}
      <motion.svg
        viewBox="0 0 200 200"
        className="w-64 h-64 select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
        animate={{
          y: isSpeaking ? [0, -3, 0] : [0, -1.5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: isSpeaking ? 0.35 : 3.5,
          ease: "easeInOut",
        }}
      >
        {/* Hair Backing (Twin Tails) */}
        <motion.path
          d="M 40,85 C 10,120 5,160 15,180 C 25,180 35,140 45,100 Z"
          fill="#f43f5e"
          animate={{ rotate: isSpeaking ? [0, -4, 0] : [0, -1.5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M 160,85 C 190,120 195,160 185,180 C 175,180 165,140 155,100 Z"
          fill="#f43f5e"
          animate={{ rotate: isSpeaking ? [0, 4, 0] : [0, 1.5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Neck */}
        <rect x="92" y="125" width="16" height="25" rx="4" fill="#ffe4e6" />
        
        {/* Clothes (Sailor Collar / Cute Outfit) */}
        <path d="M 70,145 L 130,145 L 140,180 L 60,180 Z" fill="#1e293b" />
        <path d="M 85,145 L 100,165 L 115,145 Z" fill="#f43f5e" /> {/* Pink Ribbon */}
        <circle cx="100" cy="148" r="4" fill="#f1f5f9" />

        {/* Face Shape */}
        <rect x="65" y="65" width="70" height="70" rx="35" fill="#ffe4e6" />

        {/* Blushing Cheeks */}
        <ellipse cx="78" cy="108" rx="8" ry="4" fill="#fda4af" opacity="0.6" />
        <ellipse cx="122" cy="108" rx="8" ry="4" fill="#fda4af" opacity="0.6" />

        {/* Cute Ears */}
        <circle cx="62" cy="100" r="7" fill="#ffe4e6" />
        <circle cx="138" cy="100" r="7" fill="#ffe4e6" />

        {/* Eyebrows */}
        <motion.path
          d="M 72,86 Q 78,83 84,86"
          stroke="#e11d48"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{
            y: emotion === "Surprised" ? -3 : emotion === "Caring" ? 1 : 0,
            rotate: emotion === "Thinking" ? -5 : 0,
          }}
        />
        <motion.path
          d="M 116,86 Q 122,83 128,86"
          stroke="#e11d48"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{
            y: emotion === "Surprised" ? -3 : emotion === "Caring" ? 1 : 0,
            rotate: emotion === "Thinking" ? 5 : 0,
          }}
        />

        {/* Eyes */}
        {blink ? (
          <>
            {/* Blinking eyes (flat lines) */}
            <line x1="72" y1="96" x2="86" y2="96" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
            <line x1="114" y1="96" x2="128" y2="96" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Left Eye */}
            <motion.g
              animate={{
                scale: emotion === "Surprised" ? 1.15 : 1,
              }}
            >
              {/* Happy Eye (Charming Semicircle) */}
              {emotion === "Happy" || emotion === "Caring" ? (
                <path d="M 70,96 Q 79,88 88,96" stroke="#1e293b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              ) : (
                <>
                  {/* Normal/Thinking/Surprised Eye */}
                  <circle cx="79" cy="97" r="8" fill="#1e293b" />
                  <circle cx="79" cy="97" r="7" fill="#f43f5e" />
                  <circle cx="79" cy="97" r="4" fill="#9f1239" />
                  {/* Eye Highlights */}
                  <circle cx="76" cy="94" r="2.5" fill="#ffffff" />
                  <circle cx="81" cy="99" r="1" fill="#ffffff" />
                </>
              )}
            </motion.g>

            {/* Right Eye */}
            <motion.g
              animate={{
                scale: emotion === "Surprised" ? 1.15 : 1,
              }}
            >
              {emotion === "Happy" || emotion === "Caring" ? (
                <path d="M 112,96 Q 121,88 130,96" stroke="#1e293b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <circle cx="121" cy="97" r="8" fill="#1e293b" />
                  <circle cx="121" cy="97" r="7" fill="#f43f5e" />
                  <circle cx="121" cy="97" r="4" fill="#9f1239" />
                  <circle cx="118" cy="94" r="2.5" fill="#ffffff" />
                  <circle cx="123" cy="99" r="1" fill="#ffffff" />
                </>
              )}
            </motion.g>
          </>
        )}

        {/* Small Adorable Nose */}
        <circle cx="100" cy="107" r="1.5" fill="#e11d48" opacity="0.6" />

        {/* Dynamic Mouth with Lip Sync / Emotion States */}
        <motion.path
          d={
            isSpeaking
              ? "M 93,118 Q 100,128 107,118"  // Speaking open mouth
              : emotion === "Happy"
              ? "M 93,117 Q 100,124 107,117"  // Smiling
              : emotion === "Thinking"
              ? "M 95,119 Q 100,119 105,119"  // Flat straight line
              : emotion === "Surprised"
              ? "M 96,118 Q 100,126 104,118"  // Tiny circle/oval mouth
              : "M 94,118 Q 100,122 106,118"  // Gentle curve
          }
          stroke="#1e293b"
          strokeWidth="3"
          fill={isSpeaking || emotion === "Surprised" ? "#f43f5e" : "none"}
          strokeLinecap="round"
          animate={
            isSpeaking
              ? { scaleY: [1, 1.8, 1, 1.4, 1] }
              : { scaleY: 1 }
          }
          transition={
            isSpeaking
              ? { repeat: Infinity, duration: 0.22, ease: "easeInOut" }
              : {}
          }
        />

        {/* Hair Bangs (Front Hair) */}
        <path d="M 60,75 C 75,55 125,55 140,75 C 135,68 115,62 100,74 C 85,62 65,68 60,75 Z" fill="#f43f5e" />
        <path d="M 60,75 L 70,95 L 75,85 L 85,100 L 92,85 L 100,102 L 108,85 L 115,100 L 125,85 L 130,95 L 140,75 Z" fill="#f43f5e" />
        
        {/* Cute Hair Clip */}
        <motion.g
          animate={{ rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <path d="M 120,68 L 130,64 L 128,74 Z" fill="#22d3ee" />
          <circle cx="125" cy="68" r="3" fill="#fbbf24" />
        </motion.g>
      </motion.svg>
    </div>
  );
}
