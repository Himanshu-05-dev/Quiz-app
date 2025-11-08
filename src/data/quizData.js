
export const subjects = {
  6: ['Mathematics', 'Science', 'English', 'Social Studies'],
  7: ['Mathematics', 'Science', 'English', 'Social Studies'],
  8: ['Mathematics', 'Science', 'English', 'Social Studies'],
  9: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  10: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  11: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
  12: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science']
};

export const difficultyMultipliers = {
  easy: 1,
  medium: 1.5,
  hard: 2
};

export const quizData = {
  'Mathematics': {
    easy: [
      { question: 'What is 15 × 12?', options: ['150', '180', '160', '170'], correct: 1 },
      { question: 'What is 20 + 30?', options: ['40', '50', '60', '70'], correct: 1 },
      { question: 'What is 100 ÷ 10?', options: ['5', '10', '15', '20'], correct: 1 },
      { question: 'What is 5 × 5?', options: ['20', '25', '30', '35'], correct: 1 },
      { question: 'What is 50 - 20?', options: ['20', '30', '40', '50'], correct: 1 }
    ],
    medium: [
      { question: 'What is the square root of 144?', options: ['10', '11', '12', '13'], correct: 2 },
      { question: 'If x + 5 = 12, what is x?', options: ['5', '6', '7', '8'], correct: 2 },
      { question: 'What is 20% of 200?', options: ['30', '40', '50', '60'], correct: 1 },
      { question: 'What is 15² (15 squared)?', options: ['200', '215', '225', '235'], correct: 2 },
      { question: 'Solve: 3x = 27', options: ['7', '8', '9', '10'], correct: 2 }
    ],
    hard: [
      { question: 'What is the value of π (pi) to 3 decimal places?', options: ['3.141', '3.142', '3.143', '3.144'], correct: 1 },
      { question: 'If 2^x = 128, what is x?', options: ['6', '7', '8', '9'], correct: 1 },
      { question: 'What is the derivative of x²?', options: ['x', '2x', 'x²', '2x²'], correct: 1 },
      { question: 'Calculate: (25 × 4) ÷ (5 + 5)', options: ['8', '10', '12', '15'], correct: 1 },
      { question: 'What is the sum of angles in a pentagon?', options: ['360°', '450°', '540°', '630°'], correct: 2 }
    ]
  },
  'Science': {
    easy: [
      { question: 'What is the chemical symbol for water?', options: ['O2', 'H2O', 'CO2', 'HO'], correct: 1 },
      { question: 'How many legs does a spider have?', options: ['6', '8', '10', '12'], correct: 1 },
      { question: 'What do plants need to make food?', options: ['Oxygen', 'Sunlight', 'Meat', 'Soil only'], correct: 1 },
      { question: 'What is the largest planet?', options: ['Earth', 'Mars', 'Jupiter', 'Saturn'], correct: 2 },
      { question: 'What do we breathe in?', options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], correct: 1 }
    ],
    medium: [
      { question: 'What planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], correct: 2 },
      { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'], correct: 1 },
      { question: 'What force keeps us on the ground?', options: ['Magnetism', 'Friction', 'Gravity', 'Tension'], correct: 2 },
      { question: 'How many bones are in the adult human body?', options: ['196', '206', '216', '226'], correct: 1 },
      { question: 'What is the boiling point of water?', options: ['90°C', '100°C', '110°C', '120°C'], correct: 1 }
    ],
    hard: [
      { question: 'What is the speed of light in vacuum?', options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁷ m/s', '3 × 10⁹ m/s'], correct: 0 },
      { question: 'What is the pH of pure water?', options: ['5', '7', '9', '10'], correct: 1 },
      { question: 'What is the atomic mass of Carbon-12?', options: ['6', '12', '14', '16'], correct: 1 },
      { question: 'What organelle performs photosynthesis?', options: ['Mitochondria', 'Chloroplast', 'Nucleus', 'Ribosome'], correct: 1 },
      { question: 'What is the smallest unit of life?', options: ['Atom', 'Molecule', 'Cell', 'Organ'], correct: 2 }
    ]
  },
  'Physics': {
    easy: [
      { question: 'What makes things fall down?', options: ['Wind', 'Gravity', 'Magnetism', 'Electricity'], correct: 1 },
      { question: 'What is energy from the sun called?', options: ['Solar energy', 'Wind energy', 'Water energy', 'Sound energy'], correct: 0 },
      { question: 'What unit measures temperature?', options: ['Meter', 'Kilogram', 'Celsius', 'Liter'], correct: 2 },
      { question: 'Light travels in what?', options: ['Circles', 'Straight lines', 'Zigzag', 'Curves'], correct: 1 },
      { question: 'What produces sound?', options: ['Silence', 'Vibrations', 'Light', 'Heat'], correct: 1 }
    ],
    medium: [
      { question: 'What is Newton\'s first law called?', options: ['Law of Action', 'Law of Inertia', 'Law of Acceleration', 'Law of Force'], correct: 1 },
      { question: 'What unit measures electric current?', options: ['Volt', 'Ohm', 'Ampere', 'Watt'], correct: 2 },
      { question: 'What type of energy does a moving object have?', options: ['Potential', 'Kinetic', 'Thermal', 'Chemical'], correct: 1 },
      { question: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Pascal', 'Watt'], correct: 1 },
      { question: 'What is the speed of sound in air (approx)?', options: ['300 m/s', '343 m/s', '400 m/s', '500 m/s'], correct: 1 }
    ],
    hard: [
      { question: 'What is Planck\'s constant approximately?', options: ['6.626 × 10⁻³⁴ J·s', '3.0 × 10⁸ m/s', '9.8 m/s²', '1.6 × 10⁻¹⁹ C'], correct: 0 },
      { question: 'What principle explains airplane lift?', options: ['Newton\'s law', 'Bernoulli\'s principle', 'Archimedes principle', 'Pascal\'s law'], correct: 1 },
      { question: 'What is the work-energy theorem?', options: ['E=mc²', 'W=Fd', 'F=ma', 'P=VI'], correct: 1 },
      { question: 'What is the unit of magnetic flux?', options: ['Tesla', 'Weber', 'Henry', 'Gauss'], correct: 1 },
      { question: 'What is the de Broglie wavelength formula?', options: ['λ = h/p', 'E = hf', 'F = ma', 'V = IR'], correct: 0 }
    ]
  },
  'Chemistry': {
    easy: [
      { question: 'What is water made of?', options: ['Oxygen only', 'Hydrogen and Oxygen', 'Carbon and Oxygen', 'Nitrogen and Hydrogen'], correct: 1 },
      { question: 'What is table salt called?', options: ['Sugar', 'Sodium Chloride', 'Calcium', 'Iron'], correct: 1 },
      { question: 'What gas do plants give out?', options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], correct: 1 },
      { question: 'What is the chemical symbol for Gold?', options: ['Go', 'Gd', 'Au', 'Ag'], correct: 2 },
      { question: 'What state is ice?', options: ['Liquid', 'Solid', 'Gas', 'Plasma'], correct: 1 }
    ],
    medium: [
      { question: 'What is the atomic number of Carbon?', options: ['4', '6', '8', '12'], correct: 1 },
      { question: 'What is the most abundant gas in Earth\'s atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'], correct: 2 },
      { question: 'What is the pH of pure water?', options: ['5', '7', '9', '10'], correct: 1 },
      { question: 'What is the chemical formula for table salt?', options: ['NaCl', 'KCl', 'CaCl2', 'MgCl2'], correct: 0 },
      { question: 'What type of bond involves sharing electrons?', options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'], correct: 1 }
    ],
    hard: [
      { question: 'What is Avogadro\'s number?', options: ['6.022 × 10²³', '3.0 × 10⁸', '9.8 × 10⁹', '1.6 × 10⁻¹⁹'], correct: 0 },
      { question: 'What is the hybridization of carbon in methane?', options: ['sp', 'sp²', 'sp³', 'sp³d'], correct: 2 },
      { question: 'What is the first law of thermodynamics?', options: ['Energy conservation', 'Entropy increases', 'Enthalpy change', 'Pressure-volume work'], correct: 0 },
      { question: 'What is the oxidation state of Cr in K2Cr2O7?', options: ['+3', '+6', '+7', '+2'], correct: 1 },
      { question: 'What is the IUPAC name of CH3COOH?', options: ['Acetic acid', 'Ethanoic acid', 'Formic acid', 'Propanoic acid'], correct: 1 }
    ]
  },
  'Biology': {
    easy: [
      { question: 'What is the basic unit of life?', options: ['Tissue', 'Organ', 'Cell', 'Atom'], correct: 2 },
      { question: 'How many legs does an insect have?', options: ['4', '6', '8', '10'], correct: 1 },
      { question: 'What do fish use to breathe?', options: ['Lungs', 'Gills', 'Skin', 'Nose'], correct: 1 },
      { question: 'What is the largest mammal?', options: ['Elephant', 'Blue Whale', 'Giraffe', 'Hippo'], correct: 1 },
      { question: 'What color is chlorophyll?', options: ['Red', 'Blue', 'Green', 'Yellow'], correct: 2 }
    ],
    medium: [
      { question: 'What process do plants use to make food?', options: ['Respiration', 'Photosynthesis', 'Digestion', 'Fermentation'], correct: 1 },
      { question: 'What is DNA short for?', options: ['Deoxyribonucleic Acid', 'Dinitrogen Acid', 'Double Nitrogen Acid', 'Deoxynitric Acid'], correct: 0 },
      { question: 'How many chambers does a human heart have?', options: ['2', '3', '4', '5'], correct: 2 },
      { question: 'What is the largest organ in the human body?', options: ['Liver', 'Brain', 'Skin', 'Lungs'], correct: 2 },
      { question: 'What is the study of plants called?', options: ['Zoology', 'Botany', 'Ecology', 'Geology'], correct: 1 }
    ],
    hard: [
      { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'], correct: 1 },
      { question: 'What is the process of cell division called?', options: ['Meiosis', 'Mitosis', 'Both', 'Neither'], correct: 2 },
      { question: 'What enzyme breaks down starch?', options: ['Lipase', 'Protease', 'Amylase', 'Pepsin'], correct: 2 },
      { question: 'What is the basic unit of heredity?', options: ['Chromosome', 'Gene', 'DNA', 'RNA'], correct: 1 },
      { question: 'What is osmosis?', options: ['Movement of water', 'Movement of solute', 'Cell division', 'Energy production'], correct: 0 }
    ]
  },
  'English': {
    easy: [
      { question: 'What is a noun?', options: ['An action word', 'A describing word', 'A person, place, or thing', 'A connecting word'], correct: 2 },
      { question: 'What is the opposite of "hot"?', options: ['Warm', 'Cool', 'Cold', 'Freezing'], correct: 2 },
      { question: 'How many vowels are there?', options: ['3', '4', '5', '6'], correct: 2 },
      { question: 'What is a sentence?', options: ['A word', 'A complete thought', 'A letter', 'A paragraph'], correct: 1 },
      { question: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childes', 'Childrens'], correct: 1 }
    ],
    medium: [
      { question: 'What is the past tense of "go"?', options: ['Goed', 'Went', 'Gone', 'Going'], correct: 1 },
      { question: 'Which is a synonym for "happy"?', options: ['Sad', 'Angry', 'Joyful', 'Tired'], correct: 2 },
      { question: 'What is an adjective?', options: ['A word that describes a noun', 'A word that shows action', 'A word that connects sentences', 'A word that replaces a noun'], correct: 0 },
      { question: 'What punctuation mark ends a question?', options: ['Period', 'Exclamation mark', 'Question mark', 'Comma'], correct: 2 },
      { question: 'What is a simile?', options: ['A comparison using like or as', 'A direct comparison', 'An exaggeration', 'A sound word'], correct: 0 }
    ],
    hard: [
      { question: 'What is a gerund?', options: ['A verb acting as a noun', 'A verb acting as adjective', 'A noun acting as verb', 'An adverb'], correct: 0 },
      { question: 'What is the subjunctive mood?', options: ['Expresses wishes or hypotheticals', 'States facts', 'Gives commands', 'Asks questions'], correct: 0 },
      { question: 'What is an oxymoron?', options: ['Contradictory terms together', 'Exaggeration', 'Comparison', 'Repetition'], correct: 0 },
      { question: 'What is alliteration?', options: ['Rhyming words', 'Repetition of consonant sounds', 'Comparison', 'Exaggeration'], correct: 1 },
      { question: 'What is iambic pentameter?', options: ['10 syllables per line', '8 syllables per line', '12 syllables per line', '6 syllables per line'], correct: 0 }
    ]
  },
  'Social Studies': {
    easy: [
      { question: 'What is the capital of India?', options: ['Mumbai', 'Kolkata', 'New Delhi', 'Chennai'], correct: 2 },
      { question: 'How many continents are there?', options: ['5', '6', '7', '8'], correct: 2 },
      { question: 'What is the largest ocean?', options: ['Atlantic', 'Pacific', 'Indian', 'Arctic'], correct: 1 },
      { question: 'Who discovered America?', options: ['Columbus', 'Magellan', 'Vasco da Gama', 'Marco Polo'], correct: 0 },
      { question: 'What is the capital of France?', options: ['London', 'Paris', 'Berlin', 'Rome'], correct: 1 }
    ],
    medium: [
      { question: 'Who is known as the Father of the Nation in India?', options: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Sardar Patel', 'Dr. Ambedkar'], correct: 1 },
      { question: 'What is the longest river in the world?', options: ['Amazon', 'Nile', 'Ganges', 'Mississippi'], correct: 1 },
      { question: 'In which year did India gain independence?', options: ['1945', '1947', '1950', '1952'], correct: 1 },
      { question: 'What is the currency of Japan?', options: ['Yuan', 'Won', 'Yen', 'Ringgit'], correct: 2 },
      { question: 'Who wrote the Indian National Anthem?', options: ['Tagore', 'Nehru', 'Gandhi', 'Bose'], correct: 0 }
    ],
    hard: [
      { question: 'What year did World War I begin?', options: ['1912', '1914', '1916', '1918'], correct: 1 },
      { question: 'What was the ancient name of Tokyo?', options: ['Kyoto', 'Edo', 'Osaka', 'Nara'], correct: 1 },
      { question: 'Who was the first emperor of Rome?', options: ['Julius Caesar', 'Augustus', 'Nero', 'Tiberius'], correct: 1 },
      { question: 'What is the Magna Carta?', options: ['A treaty', 'A charter of rights', 'A battle', 'A city'], correct: 1 },
      { question: 'When did the French Revolution begin?', options: ['1776', '1789', '1793', '1804'], correct: 1 }
    ]
  },
  'Computer Science': {
    easy: [
      { question: 'What does CPU stand for?', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Personal Unit', 'Central Processor Unity'], correct: 1 },
      { question: 'What is a computer mouse used for?', options: ['Typing', 'Pointing and clicking', 'Printing', 'Storing'], correct: 1 },
      { question: 'What is the brain of the computer?', options: ['Monitor', 'Keyboard', 'CPU', 'Mouse'], correct: 2 },
      { question: 'What does WWW stand for?', options: ['World Wide Web', 'World Web Wide', 'Wide World Web', 'Web World Wide'], correct: 0 },
      { question: 'What is used to type on a computer?', options: ['Mouse', 'Monitor', 'Keyboard', 'Printer'], correct: 2 }
    ],
    medium: [
      { question: 'What is the binary equivalent of decimal 10?', options: ['1010', '1100', '1001', '1110'], correct: 0 },
      { question: 'Which programming language is known for web development?', options: ['Python', 'Java', 'JavaScript', 'C++'], correct: 2 },
      { question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], correct: 0 },
      { question: 'What is the main function of RAM?', options: ['Permanent storage', 'Temporary storage', 'Processing data', 'Display output'], correct: 1 },
      { question: 'What is an algorithm?', options: ['A programming language', 'A step-by-step procedure', 'A computer part', 'A type of software'], correct: 1 }
    ],
    hard: [
      { question: 'What is Big O notation used for?', options: ['Memory usage', 'Algorithm complexity', 'Code readability', 'Variable naming'], correct: 1 },
      { question: 'What is polymorphism in OOP?', options: ['Multiple forms', 'Single form', 'No form', 'Data hiding'], correct: 0 },
      { question: 'What is a hash table?', options: ['A data structure', 'A programming language', 'A sorting algorithm', 'A design pattern'], correct: 0 },
      { question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'Sequential Query Language'], correct: 0 },
      { question: 'What is recursion?', options: ['A function calling itself', 'A loop', 'A variable', 'A data type'], correct: 0 }
    ]
  }
};