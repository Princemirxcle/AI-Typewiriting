import React, { useRef, useEffect } from 'react';

interface TypingAreaProps {
  targetText: string;
  userInput: string;
  currentIndex: number;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ targetText, userInput, currentIndex }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic if the text gets too long
  useEffect(() => {
    if (containerRef.current) {
        // Simple logic: scroll so current character is roughly centered vertically if possible
        // or just ensure it is in view.
        const activeSpan = containerRef.current.querySelector('.active-char');
        if (activeSpan) {
            activeSpan.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
  }, [currentIndex]);

  return (
    <div 
        className="w-full max-w-4xl mx-auto h-32 bg-[#fdfaf5] border-4 border-double border-[#b5a685] rounded-sm p-6 overflow-hidden relative shadow-inner"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-900 to-transparent opacity-20"></div>
      
      <div 
        ref={containerRef}
        className="text-3xl leading-relaxed break-words whitespace-pre-wrap text-slate-300"
      >
        {targetText.split('').map((char, index) => {
          let statusClass = "text-slate-300"; // Pending
          let cursorClass = "";

          if (index < currentIndex) {
            // Completed
            if (userInput[index] === char) {
              statusClass = "text-emerald-700 opacity-80";
            } else {
              statusClass = "text-red-600 bg-red-100 decoration-wavy underline decoration-red-400";
            }
          } else if (index === currentIndex) {
            // Current cursor
            statusClass = "text-slate-900 active-char relative z-10";
            cursorClass = "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-amber-500 after:animate-pulse";
          }

          return (
            <span key={index} className={`${statusClass} ${cursorClass} transition-colors duration-100`}>
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};