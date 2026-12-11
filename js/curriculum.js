/*
  curriculum.js
  -------------
  General learning structure in English. Classes, boards and chapters are
  generic placeholders for learning. They are NOT an official board syllabus.
  Admin can edit them from admin.html (saved in localStorage).
*/

const CLASSES = [
  { id: "c1", name: "Class 1", level: "Beginner" },
  { id: "c2", name: "Class 2", level: "Beginner" },
  { id: "c3", name: "Class 3", level: "Beginner" },
  { id: "c4", name: "Class 4", level: "Beginner" },
  { id: "c5", name: "Class 5", level: "Elementary" },
  { id: "c6", name: "Class 6", level: "Elementary" },
  { id: "c7", name: "Class 7", level: "Elementary" },
  { id: "c8", name: "Class 8", level: "Intermediate" },
  { id: "c9", name: "Class 9", level: "Intermediate" },
  { id: "c10", name: "Class 10", level: "Intermediate" },
  { id: "c11", name: "Class 11", level: "Advanced" },
  { id: "c12", name: "Class 12", level: "Advanced" },
  { id: "college", name: "College Level", level: "Advanced" },
  { id: "university", name: "University Level", level: "Expert" }
];

const BOARDS = [
  "Punjab Board",
  "Sindh Board",
  "Federal Board",
  "KPK Board",
  "Balochistan Board",
  "Cambridge / O Levels",
  "International Curriculum"
];

/* Chapters per class. Each chapter has topics; each topic has a short explanation,
   formulas and solved examples, all in English. */
const CHAPTERS = {
  c1: [
    { id: "numbers", title: "Numbers from 1 to 100", topics: [
      { id: "count", title: "Counting and Writing Numbers", explain: "Numbers tell us how many things there are. We count one by one: 1, 2, 3 ... 100. The number that comes next is always one more than the current number.", formulas: ["Next number = current number + 1"], examples: [{ q: "What comes after 39?", steps: ["Add one to 39: 39 + 1 = 40"], a: "40" }] }
    ]},
    { id: "addition-basic", title: "Simple Addition", topics: [
      { id: "add-small", title: "Adding Small Numbers", explain: "Addition means putting groups together to find the total.", formulas: ["a + b = total"], examples: [{ q: "What is 3 + 4?", steps: ["Start at 3 and count 4 more: 4, 5, 6, 7"], a: "7" }] }
    ]}
  ],
  c5: [
    { id: "fractions-5", title: "Fractions", topics: [
      { id: "fraction-basics", title: "Parts of a Whole", explain: "A fraction shows parts of a whole. The top number (numerator) is the number of parts we have. The bottom number (denominator) is the total number of equal parts.", formulas: ["Fraction = part ÷ whole"], examples: [{ q: "What is 1/2 + 1/2?", steps: ["Denominators are the same, so add the numerators: 1 + 1 = 2", "2/2 = 1"], a: "1" }] }
    ]}
  ],
  c10: [
    { id: "algebra-10", title: "Algebra", topics: [
      { id: "linear", title: "Linear Equations", explain: "A linear equation contains x to the power 1. Keep both sides of the equation balanced by doing the same operation to both sides.", formulas: ["ax + b = c  →  x = (c − b) ÷ a"], examples: [{ q: "Solve 2x + 5 = 17", steps: ["Subtract 5 from both sides: 2x = 12", "Divide both sides by 2: x = 6"], a: "x = 6" }] },
      { id: "quadratic-10", title: "Quadratic Equations", explain: "A quadratic equation contains x². The quadratic formula gives its roots (solutions).", formulas: ["x = (−b ± √(b² − 4ac)) ÷ (2a)"], examples: [{ q: "Solve x² − 5x + 6 = 0", steps: ["Factorise: (x − 2)(x − 3) = 0", "x = 2 or x = 3"], a: "x = 2 or x = 3" }] }
    ]}
  ],
  c12: [
    { id: "calculus-12", title: "Calculus", topics: [
      { id: "diff", title: "Differentiation", explain: "Differentiation finds how fast a function changes at any point.", formulas: ["d/dx (xⁿ) = n·xⁿ⁻¹"], examples: [{ q: "Differentiate x³", steps: ["Bring the power down: 3", "Reduce the power by 1: x²", "Result: 3x²"], a: "3x²" }] }
    ]}
  ]
};

/* Get chapters for a class; returns an empty list if none exist yet */
function chaptersFor(classId) {
  return CHAPTERS[classId] || [];
}