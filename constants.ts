import { KeyConfig } from './types';

// Visual configuration for the keyboard to match the provided image aesthetic
export const KEYBOARD_LAYOUT: KeyConfig[][] = [
  [
    { key: '`', finger: 'pinky', hand: 'left', row: 0 },
    { key: '1', finger: 'pinky', hand: 'left', row: 0 },
    { key: '2', finger: 'ring', hand: 'left', row: 0 },
    { key: '3', finger: 'middle', hand: 'left', row: 0 },
    { key: '4', finger: 'index', hand: 'left', row: 0 },
    { key: '5', finger: 'index', hand: 'left', row: 0 },
    { key: '6', finger: 'index', hand: 'right', row: 0 },
    { key: '7', finger: 'index', hand: 'right', row: 0 },
    { key: '8', finger: 'middle', hand: 'right', row: 0 },
    { key: '9', finger: 'ring', hand: 'right', row: 0 },
    { key: '0', finger: 'pinky', hand: 'right', row: 0 },
    { key: '-', finger: 'pinky', hand: 'right', row: 0 },
    { key: '=', finger: 'pinky', hand: 'right', row: 0 },
    { key: 'Backspace', width: 2, finger: 'pinky', hand: 'right', row: 0 }
  ],
  [
    { key: 'Tab', width: 1.5, finger: 'pinky', hand: 'left', row: 1 },
    { key: 'q', finger: 'pinky', hand: 'left', row: 1 },
    { key: 'w', finger: 'ring', hand: 'left', row: 1 },
    { key: 'e', finger: 'middle', hand: 'left', row: 1 },
    { key: 'r', finger: 'index', hand: 'left', row: 1 },
    { key: 't', finger: 'index', hand: 'left', row: 1 },
    { key: 'y', finger: 'index', hand: 'right', row: 1 },
    { key: 'u', finger: 'index', hand: 'right', row: 1 },
    { key: 'i', finger: 'middle', hand: 'right', row: 1 },
    { key: 'o', finger: 'ring', hand: 'right', row: 1 },
    { key: 'p', finger: 'pinky', hand: 'right', row: 1 },
    { key: '[', finger: 'pinky', hand: 'right', row: 1 },
    { key: ']', finger: 'pinky', hand: 'right', row: 1 },
    { key: '\\', width: 1.5, finger: 'pinky', hand: 'right', row: 1 }
  ],
  [
    { key: 'CapsLock', width: 1.75, finger: 'pinky', hand: 'left', row: 2 },
    { key: 'a', finger: 'pinky', hand: 'left', row: 2 },
    { key: 's', finger: 'ring', hand: 'left', row: 2 },
    { key: 'd', finger: 'middle', hand: 'left', row: 2 },
    { key: 'f', finger: 'index', hand: 'left', row: 2 },
    { key: 'g', finger: 'index', hand: 'left', row: 2 },
    { key: 'h', finger: 'index', hand: 'right', row: 2 },
    { key: 'j', finger: 'index', hand: 'right', row: 2 },
    { key: 'k', finger: 'middle', hand: 'right', row: 2 },
    { key: 'l', finger: 'ring', hand: 'right', row: 2 },
    { key: ';', finger: 'pinky', hand: 'right', row: 2 },
    { key: "'", finger: 'pinky', hand: 'right', row: 2 },
    { key: 'Enter', width: 2.25, finger: 'pinky', hand: 'right', row: 2 }
  ],
  [
    { key: 'Shift', width: 2.25, finger: 'pinky', hand: 'left', row: 3 },
    { key: 'z', finger: 'pinky', hand: 'left', row: 3 },
    { key: 'x', finger: 'ring', hand: 'left', row: 3 },
    { key: 'c', finger: 'middle', hand: 'left', row: 3 },
    { key: 'v', finger: 'index', hand: 'left', row: 3 },
    { key: 'b', finger: 'index', hand: 'left', row: 3 },
    { key: 'n', finger: 'index', hand: 'right', row: 3 },
    { key: 'm', finger: 'index', hand: 'right', row: 3 },
    { key: ',', finger: 'middle', hand: 'right', row: 3 },
    { key: '.', finger: 'ring', hand: 'right', row: 3 },
    { key: '/', finger: 'pinky', hand: 'right', row: 3 },
    { key: 'Shift', width: 2.75, finger: 'pinky', hand: 'right', row: 3 }
  ],
  [
    { key: ' ', label: '', width: 6.25, finger: 'thumb', hand: 'left', row: 4 }
    // Simplified bottom row for aesthetic purposes
  ]
];

export const FALLBACK_LESSONS = {
  BEGINNER: "ad ads dad fad sad lads lass",
  INTERMEDIATE: "The quick brown fox jumps over the lazy dog.",
  ADVANCED: "It was the best of times, it was the worst of times, it was the age of wisdom.",
  CODING: "const sum = (a, b) => { return a + b; };"
};

export const FINGER_COLOR_MAP: Record<string, string> = {
  pinky: 'border-pink-400',
  ring: 'border-blue-400',
  middle: 'border-emerald-400',
  index: 'border-amber-400',
  thumb: 'border-slate-400',
};

export const FINGER_TEXT_MAP: Record<string, string> = {
  pinky: 'Pinky Finger',
  ring: 'Ring Finger',
  middle: 'Middle Finger',
  index: 'Index Finger',
  thumb: 'Thumb',
};