import React from 'react';
import { Stats } from '../types';

interface StatsDisplayProps {
  stats: Stats;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  return (
    <div className="flex gap-8 justify-center items-center py-6 font-mono-custom text-[#2a2a2a]">
      <div className="flex flex-col items-center bg-[#e8e4d9] p-4 rounded-lg border-2 border-[#b5a685] shadow-inner min-w-[120px]">
        <span className="text-xs uppercase tracking-widest text-slate-500 mb-1">Speed</span>
        <span className="text-3xl font-bold">{Math.round(stats.wpm)}</span>
        <span className="text-xs text-slate-400">WPM</span>
      </div>

      <div className="h-12 w-[1px] bg-[#b5a685]"></div>

      <div className="flex flex-col items-center bg-[#e8e4d9] p-4 rounded-lg border-2 border-[#b5a685] shadow-inner min-w-[120px]">
        <span className="text-xs uppercase tracking-widest text-slate-500 mb-1">Accuracy</span>
        <span className="text-3xl font-bold">{Math.round(stats.accuracy)}%</span>
        <span className="text-xs text-slate-400">AVG</span>
      </div>

      <div className="h-12 w-[1px] bg-[#b5a685]"></div>

      <div className="flex flex-col items-center bg-[#e8e4d9] p-4 rounded-lg border-2 border-[#b5a685] shadow-inner min-w-[120px]">
        <span className="text-xs uppercase tracking-widest text-slate-500 mb-1">Mistakes</span>
        <span className="text-3xl font-bold text-red-700">{stats.mistakes}</span>
        <span className="text-xs text-slate-400">COUNT</span>
      </div>
    </div>
  );
};