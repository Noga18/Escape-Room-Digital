export const planetColors = {
  jupiter: 'var(--planet-jupiter)',
  saturn: 'var(--planet-saturn)',
  mars: 'var(--planet-mars)',
  uranus: 'var(--planet-uranus)',
  earth: 'var(--planet-earth)',
  neptune: 'var(--planet-neptune)',
  venus: 'var(--planet-venus)',
  mercury: 'var(--planet-mercury)',
};

export const jupiterQuestions = [
  { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Utility", "Core Processing Unit"], a: "Central Processing Unit" },
  { q: "What is the speed of light approximately?", options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "500,000 km/s"], a: "300,000 km/s" },
  { q: "What element has atomic number 1?", options: ["Helium", "Oxygen", "Hydrogen", "Carbon"], a: "Hydrogen" },
  { q: "What does DNA stand for?", options: ["Deoxyribonucleic Acid", "Dinucleic Acid", "Deoxyribose Neutral Acid", "Dual Nucleus Acid"], a: "Deoxyribonucleic Acid" },
  { q: "Which planet is largest?", options: ["Saturn", "Earth", "Jupiter", "Neptune"], a: "Jupiter" },
  { q: "What is photosynthesis?", options: ["Process plants use to make food", "Process of cell division", "Process of breathing", "Process of burning energy"], a: "Process plants use to make food" },
  { q: "What is Newton's first law?", options: ["F = ma", "Every action has an equal opposite reaction", "Object in motion stays in motion", "Gravity attracts all matter"], a: "Object in motion stays in motion" },
  { q: "What does LED stand for?", options: ["Light Emitting Diode", "Low Energy Display", "Light Energy Device", "Linear Emission Diode"], a: "Light Emitting Diode" },
  { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], a: "Mitochondria" },
  { q: "What is binary code based on?", options: ["Base 10", "Base 2, ones and zeros", "Hexadecimal", "Base 8"], a: "Base 2, ones and zeros" },
];

export const morseCodeTable: Record<string, string> = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..',
  'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..'
};

export const saturnChallenges = [
  { word: "DAY ON VENUS IS LONGER THAN A YEAR ON VENUS", morse: "-.. .- -.--   --- -.   ...- . -. ..- ...   .. ...   .-.. --- -. --. . .-.   - .... .- -.   .-   -.-- . .- .-.   --- -.   ...- . -. ..- ..." }
];

export const marsRounds = [
  { elements: [{ s: 'H', n: 'Hydrogen', a: 1 }, { s: 'He', n: 'Helium', a: 2 }, { s: 'Li', n: 'Lithium', a: 3 }, { s: 'Be', n: 'Beryllium', a: 4 }], cols: 2, time: 5 },
  { elements: [{ s: 'B', n: 'Boron', a: 5 }, { s: 'C', n: 'Carbon', a: 6 }, { s: 'N', n: 'Nitrogen', a: 7 }, { s: 'O', n: 'Oxygen', a: 8 }, { s: 'F', n: 'Fluorine', a: 9 }, { s: 'Ne', n: 'Neon', a: 10 }], cols: 3, time: 4 },
  { elements: [{ s: 'Na', n: 'Sodium', a: 11 }, { s: 'Mg', n: 'Magnesium', a: 12 }, { s: 'Al', n: 'Aluminum', a: 13 }, { s: 'Si', n: 'Silicon', a: 14 }, { s: 'P', n: 'Phosphorus', a: 15 }, { s: 'S', n: 'Sulfur', a: 16 }, { s: 'Cl', n: 'Chlorine', a: 17 }, { s: 'Ar', n: 'Argon', a: 18 }], cols: 4, time: 3 }
];

export const uranusScenarios = [
  { 
    desc: "Mom has blue eyes (bb), Dad has brown eyes (Bb). What are the possible child eye colors?", 
    options: ["only brown", "only blue", "brown or blue", "green or blue"], 
    answer: "brown or blue"
  },
  { 
    desc: "Mom has brown eyes (BB), Dad has brown eyes (Bb). What are the possible child eye colors?", 
    options: ["only brown", "only blue", "brown or blue", "green or brown"], 
    answer: "only brown"
  },
  { 
    desc: "Mom has green eyes (Gg), Dad has blue eyes (bb). What are the possible child eye colors?", 
    options: ["only green", "green or blue", "brown or blue", "only blue"], 
    answer: "green or blue"
  }
];

export const earthSolution = [
  "move_forward()",
  "move_forward()",
  "move_forward()",
  "move_forward()",
  "turn_left()",
  "move_forward()",
  "move_forward()",
  "move_forward()",
  "move_forward()"
];

export const neptuneSolution = {
  Fluffy: { color: 'white', wool: 'soft', age: '2' },
  Curly: { color: 'gray', wool: 'silky', age: '3' },
  Spotty: { color: 'brown', wool: 'thick', age: '1' },
  Woolly: { color: 'black', wool: 'rough', age: '4' }
};

export const robotParts = [
  { id: 'head', label: 'Head' },
  { id: 'torso', label: 'Torso' },
  { id: 'leftArm', label: 'Left Arm' },
  { id: 'rightArm', label: 'Right Arm' },
  { id: 'leftLeg', label: 'Left Leg' },
  { id: 'rightLeg', label: 'Right Leg' },
  { id: 'antenna', label: 'Antenna' }
];
