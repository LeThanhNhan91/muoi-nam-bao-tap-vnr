"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const headerLines = ["MƯỜI NĂM BÃO TÁP", "(1975-1986)"];

export default function MainPage() {
  const scrollRef = useRef<HTMLElement | null>(null);
  const [bgOpacity, setBgOpacity] = useState(1); // 1: tối, 0.7: vừa, 0: sáng hoàn toàn
  const [textVisible, setTextVisible] = useState(false);
  const [headerDone, setHeaderDone] = useState(false);
  const [showIframe, setShowIframe] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setBgOpacity(0.7);
      setTimeout(() => {
        setTextVisible(true);
        setTimeout(() => {
          setHeaderDone(true);
          setBgOpacity(0);
        }, 2200);
      }, 800);
    }, 200);
  }, []);
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto:wght@400;700&display=swap'); body { background-color: #1c1917; } input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 16px; height: 16px; background: #fcd34d; border-radius: 50%; cursor: pointer; margin-top: -7px; transition: background-color 0.2s; } input[type="range"]::-webkit-slider-thumb:hover { background: #fbbf24; } input[type="range"]::-moz-range-thumb { width: 16px; height: 16px; background: #fcd34d; border-radius: 50%; cursor: pointer; }`}</style>
      <main
        className="bg-[#1c1917] text-stone-200 min-h-screen font-sans relative z-10"
        style={{ fontFamily: "'Roboto', sans-serif" }}
      >
        <header
          className="text-center h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
          style={{
            backgroundImage:
              "linear-gradient(rgba(28, 25, 23, 0.8), rgba(28, 25, 23, 1)), url('/main_bg@2x.webp')",
          }}
        >
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: bgOpacity }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              inset: 0,
              background: "#111",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", zIndex: 3 }}>
            {headerLines.map((line, idx) => (
              <motion.h1
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  textVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: 1.2,
                  delay: textVisible ? idx * 1.1 : 0,
                  ease: "easeOut",
                }}
                className="text-5xl md:text-7xl font-bold text-amber-100/95 mb-2 leading-tight px-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {line}
              </motion.h1>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={textVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 1.2,
              delay: textVisible ? headerLines.length * 1.1 : 0,
              ease: "easeOut",
            }}
            className="text-lg text-stone-400 max-w-2xl px-6"
            style={{ position: "relative", zIndex: 3 }}
          >
            Khám phá thập kỷ khủng hoảng kinh tế, từ cơ chế bao cấp đến "cú sốc"
            1985, và yêu cầu sống còn dẫn đến Đổi Mới.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={textVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 1.2,
              delay: textVisible ? headerLines.length * 1.1 + 0.5 : 0,
              ease: "easeOut",
            }}
            style={{ position: "relative", zIndex: 3 }}
            className="bg-amber-400 font-semibold rounded-lg p-2 text-white mt-6 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => setShowIframe(true)}
          >
            Khám phá ngay
          </motion.button>

          {/* Thêm iframe với animation */}
          <AnimatePresence>
            {showIframe && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
              >
                <div className="relative w-full max-w-7xl aspect-video">
                  <button
                    onClick={() => setShowIframe(false)}
                    className="absolute -top-10 right-0 text-white hover:text-amber-400"
                  >
                    Đóng ×
                  </button>
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.artsteps.com/embed/6905a8392912422eb73bc284/1280/720"
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </main>
    </>
  );
}
