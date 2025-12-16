import React from 'react';
import { KEYBOARD_LAYOUT, FINGER_COLOR_MAP } from '../constants';
import { KeyConfig } from '../types';

interface VirtualKeyboardProps {
  activeKey: string | null;
  pressedKeys: Set<string>;
}

const Key: React.FC<{ 
  config: KeyConfig; 
  isActive: boolean; 
  isPressed: boolean;
}> = ({ config, isActive, isPressed }) => {
  // Base width is usually 3rem (w-12). Multiplier applies to this.
  const widthStyle = config.width ? `${config.width * 3.5}rem` : '3.5rem';
  
  // Style Logic based on image provided: Cream/Beige keys, Serif font.
  // Active state: Highlighting the key the user *should* press.
  // Pressed state: Visual feedback for what is *currently* down.
  
  let bgClass = "bg-[#f3eacb] shadow-[0_4px_0_#b5a685]"; // Default cream key with 3D shadow
  let textClass = "text-slate-800";
  let transformClass = "translate-y-0";

  // Special styling for "Home Row" bumps (F and J) could be added via CSS pseudo-elements if needed, 
  // but we'll stick to color cues for now.
  
  // Red accents for specific keys like in the image (A, S, D, F, J, K, L etc used red distinct glyphs)
  // We will simulate this by making the active key red text.
  if (isActive) {
    bgClass = "bg-[#ffffff] shadow-[0_0_15px_rgba(251,191,36,0.6)] border-2 border-amber-400"; // Glowing
    textClass = "text-red-700 font-bold";
  } else if (['a','s','d','f','j','k','l',';'].includes(config.key.toLowerCase())) {
     // Subtle hint of the red letters from the image
     textClass = "text-red-900";
  }

  if (isPressed) {
    bgClass = "bg-[#e2d5b5] shadow-none mt-[4px]"; // Pressed effect
    transformClass = "translate-y-[4px]";
  }

  // Finger guide border (subtle)
  const fingerClass = isActive && config.finger ? FINGER_COLOR_MAP[config.finger] : 'border-transparent';

  return (
    <div
      className={`
        relative h-14 rounded-[4px] m-[2px] flex items-center justify-center
        transition-all duration-75 select-none
        ${bgClass} ${textClass} ${transformClass}
        border-b-4 border-r-2 ${fingerClass}
      `}
      style={{ width: widthStyle }}
    >
      <span className={`font-serif text-xl ${config.label ? 'text-sm' : ''}`}>
        {config.label || config.key.toUpperCase()}
      </span>
      
      {/* Screw/Rivet details for that steampunk/mechanical look */}
      <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-[#b5a685] opacity-50"></div>
      <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[#b5a685] opacity-50"></div>
    </div>
  );
};

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ activeKey, pressedKeys }) => {
  return (
    <div className="p-4 bg-[#2a2a2a] rounded-xl shadow-2xl border-t-4 border-[#3a3a3a] border-b-8 border-black w-fit mx-auto select-none">
        {/* Decorative Top Bar imitating the image */}
        <div className="flex justify-between items-center mb-4 px-2 opacity-50">
            <div className="h-2 w-full bg-gradient-to-r from-transparent via-[#b8860b] to-transparent rounded-full"></div>
        </div>

      <div className="flex flex-col items-center gap-1">
        {KEYBOARD_LAYOUT.map((row, rowIndex) => (
          <div key={rowIndex} className="flex">
            {row.map((keyConfig, keyIndex) => {
              // Normalize key comparison
              const isMatch = activeKey?.toLowerCase() === keyConfig.key.toLowerCase();
              const isPressed = pressedKeys.has(keyConfig.key.toLowerCase());
              
              // Handle special mapping for Shift
              const isShiftPressed = (keyConfig.key === 'Shift') && (pressedKeys.has('shift'));
              
              return (
                <Key 
                  key={`${rowIndex}-${keyIndex}`} 
                  config={keyConfig} 
                  isActive={isMatch}
                  isPressed={isPressed || isShiftPressed}
                />
              );
            })}
          </div>
        ))}
        {/* Space bar row handled in loop */}
      </div>
    </div>
  );
};