import React, { useMemo } from 'react';
import { KEYBOARD_LAYOUT, FINGER_TEXT_MAP } from '../constants';

interface FingerGuideProps {
  activeKey: string | null;
}

export const FingerGuide: React.FC<FingerGuideProps> = ({ activeKey }) => {
  const guideInfo = useMemo(() => {
    if (!activeKey) return null;
    
    // Flatten layout to find key
    for (const row of KEYBOARD_LAYOUT) {
      const found = row.find(k => k.key.toLowerCase() === activeKey.toLowerCase());
      if (found) {
        return {
          hand: found.hand,
          finger: found.finger
        };
      }
    }
    // Handle Space
    if (activeKey === ' ') return { hand: 'either', finger: 'thumb' };
    
    return null;
  }, [activeKey]);

  if (!guideInfo || !guideInfo.finger) return <div className="h-8"></div>;

  return (
    <div className="flex justify-center items-center gap-2 h-8 text-amber-800 font-display tracking-widest animate-fade-in">
      <span className="uppercase text-sm opacity-70">{guideInfo.hand} hand</span>
      <span className="text-xl font-bold">•</span>
      <span className="uppercase text-lg font-bold">{FINGER_TEXT_MAP[guideInfo.finger]}</span>
    </div>
  );
};