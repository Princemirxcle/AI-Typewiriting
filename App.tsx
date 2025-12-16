import React, { useState, useEffect, useCallback, useReducer } from 'react';
import { generateLesson } from './services/geminiService';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { TypingArea } from './components/TypingArea';
import { StatsDisplay } from './components/StatsDisplay';
import { FingerGuide } from './components/FingerGuide';
import { Difficulty, GameStatus, Lesson, Stats } from './types';
import { Play, RotateCcw, Award } from 'lucide-react';

// Initial stats state
const initialStats: Stats = {
  wpm: 0,
  accuracy: 100,
  charsTyped: 0,
  mistakes: 0,
  startTime: null,
  endTime: null,
};

export default function App() {
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.BEGINNER);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  
  // Game State
  const [targetText, setTargetText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stats, setStats] = useState<Stats>(initialStats);
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());

  // Helper to load a new lesson
  const loadLesson = async (diff: Difficulty) => {
    setStatus(GameStatus.LOADING);
    const newLesson = await generateLesson(diff);
    setLesson(newLesson);
    setTargetText(newLesson.text);
    setUserInput("");
    setCurrentIndex(0);
    setStats(initialStats);
    setStatus(GameStatus.PLAYING);
    // Explicitly focus window to capture keys immediately
    window.focus();
  };

  // Keyboard Event Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for Space
      if (e.key === ' ' && status === GameStatus.PLAYING) {
        e.preventDefault();
      }

      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.add(e.key.toLowerCase());
        if (e.key === 'Shift') newSet.add('shift');
        return newSet;
      });

      if (status !== GameStatus.PLAYING) return;

      // Handle typing logic
      const key = e.key;

      // Ignore modifiers for typing logic
      if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab'].includes(key)) return;

      if (key === 'Backspace') {
        if (currentIndex > 0) {
          setUserInput(prev => prev.slice(0, -1));
          setCurrentIndex(prev => prev - 1);
        }
        return;
      }

      // Check for completion
      if (currentIndex >= targetText.length) return;

      const expectedChar = targetText[currentIndex];
      const isCorrect = key === expectedChar;

      // Update input history
      setUserInput(prev => prev + key);
      setCurrentIndex(prev => prev + 1);

      // Update Stats
      setStats(prev => {
        const now = Date.now();
        const startTime = prev.startTime || now;
        const charsTyped = prev.charsTyped + 1;
        const mistakes = isCorrect ? prev.mistakes : prev.mistakes + 1;
        
        // Calculate WPM
        const timeElapsedMin = (now - startTime) / 60000;
        // WPM formula: (Characters / 5) / Minutes. Protect against div by zero.
        const wpm = timeElapsedMin > 0 ? (charsTyped / 5) / timeElapsedMin : 0;
        
        // Accuracy
        const accuracy = ((charsTyped - mistakes) / charsTyped) * 100;

        return {
          ...prev,
          startTime,
          charsTyped,
          mistakes,
          wpm,
          accuracy: Math.max(0, accuracy)
        };
      });

      // Check if finished
      if (currentIndex + 1 === targetText.length) {
        setStatus(GameStatus.COMPLETED);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(e.key.toLowerCase());
        if (e.key === 'Shift') newSet.delete('shift');
        return newSet;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [status, currentIndex, targetText]);

  // Determine active key for visualizer
  const activeKey = status === GameStatus.PLAYING && currentIndex < targetText.length 
    ? targetText[currentIndex] 
    : null;

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-display text-slate-800 mb-2 drop-shadow-sm">Beacon Typewriter</h1>
        <p className="text-amber-800 italic font-serif opacity-80">"Master the art of keystrokes through classical conditioning"</p>
      </header>

      {/* Main Game Container */}
      <div className="w-full max-w-5xl flex flex-col gap-6">
        
        {/* Controls */}
        <div className="bg-[#f3f0e6] p-4 rounded-lg border border-[#d4cfc0] shadow-md flex flex-wrap justify-between items-center gap-4">
          <div className="flex gap-2">
            {Object.values(Difficulty).map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficulty(diff as Difficulty)}
                className={`px-4 py-2 rounded-sm text-sm font-semibold transition-all duration-200 border
                  ${difficulty === diff 
                    ? 'bg-slate-800 text-[#f3f0e6] border-slate-800 shadow-lg' 
                    : 'bg-transparent text-slate-600 border-[#b5a685] hover:bg-[#e8e4d9]'
                  }`}
              >
                {diff.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
             {status === GameStatus.IDLE || status === GameStatus.COMPLETED ? (
                 <button 
                  onClick={() => loadLesson(difficulty)}
                  className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-sm shadow-lg transform active:scale-95 transition-all font-display"
                 >
                   <Play size={18} />
                   Start Lesson
                 </button>
             ) : (
                <button 
                  onClick={() => setStatus(GameStatus.IDLE)}
                  className="flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-sm shadow-lg font-display"
                 >
                   Stop
                 </button>
             )}
             
             <button 
                onClick={() => loadLesson(difficulty)}
                className="p-2 text-slate-600 hover:text-slate-900 transition-colors"
                title="New Lesson"
             >
               <RotateCcw size={20} />
             </button>
          </div>
        </div>

        {/* Game Area */}
        <div className="relative">
             {status === GameStatus.LOADING && (
                 <div className="absolute inset-0 z-50 bg-[#f3f0e6]/80 flex flex-col items-center justify-center backdrop-blur-sm">
                     <div className="animate-spin text-4xl mb-2">⚙️</div>
                     <span className="font-display text-slate-700">Composing Lesson...</span>
                 </div>
             )}

             <StatsDisplay stats={stats} />
             
             <div className="my-6">
                <TypingArea 
                    targetText={targetText || "Select a difficulty and press Start Lesson to begin typing..."} 
                    userInput={userInput}
                    currentIndex={currentIndex}
                />
             </div>

             <FingerGuide activeKey={activeKey} />

             <div className="mt-8 transform scale-90 sm:scale-100 transition-transform origin-top">
                <VirtualKeyboard activeKey={activeKey} pressedKeys={pressedKeys} />
             </div>
        </div>

        {/* Completion Modal / Overlay */}
        {status === GameStatus.COMPLETED && (
             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                 <div className="bg-[#f3f0e6] p-8 rounded-lg shadow-2xl border-4 border-double border-[#b5a685] max-w-md w-full text-center">
                     <Award size={48} className="mx-auto text-amber-500 mb-4" />
                     <h2 className="text-3xl font-display text-slate-800 mb-2">Lesson Complete</h2>
                     <p className="text-slate-600 mb-6 font-serif italic">"Consistency is the foundation of virtue."</p>
                     
                     <div className="grid grid-cols-2 gap-4 mb-8">
                         <div className="bg-white p-3 border border-[#d4cfc0]">
                             <div className="text-sm text-slate-400 uppercase">Final Speed</div>
                             <div className="text-2xl font-bold text-slate-800">{Math.round(stats.wpm)} WPM</div>
                         </div>
                         <div className="bg-white p-3 border border-[#d4cfc0]">
                             <div className="text-sm text-slate-400 uppercase">Accuracy</div>
                             <div className="text-2xl font-bold text-slate-800">{Math.round(stats.accuracy)}%</div>
                         </div>
                     </div>

                     <button 
                        onClick={() => loadLesson(difficulty)}
                        className="w-full bg-slate-800 text-[#f3f0e6] py-3 rounded-sm font-display hover:bg-slate-900 transition-colors shadow-lg"
                     >
                        Next Exercise
                     </button>
                 </div>
             </div>
        )}
      </div>

      <footer className="mt-auto pt-10 text-slate-400 text-sm font-serif">
        <p>Inspired by the classics. Powered by Gemini.</p>
      </footer>
    </div>
  );
}