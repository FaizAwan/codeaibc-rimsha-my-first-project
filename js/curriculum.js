/*
  curriculum.js
  -------------
  Single source of truth for the class-wise curriculum:
    CLASSES -> chapters -> topics -> lessons -> solved examples -> MCQs.
  Each class has its OWN chapters. Content is original sample material.
  These are sample chapter structures; always adapt them to the selected
  education board and textbook. They are not an official syllabus.
  Admin edits are stored in localStorage (CURRICULUM_STORE_KEY) and merged
  over these defaults.
*/

const CLASSES = [
  { id: "class1", name: "Class 1" },
  { id: "class2", name: "Class 2" },
  { id: "class3", name: "Class 3" },
  { id: "class4", name: "Class 4" },
  { id: "class5", name: "Class 5" },
  { id: "class6", name: "Class 6" },
  { id: "class7", name: "Class 7" },
  { id: "class8", name: "Class 8" },
  { id: "class9", name: "Class 9" },
  { id: "class10", name: "Class 10" },
  { id: "class11", name: "Class 11" },
  { id: "class12", name: "Class 12" },
  { id: "college", name: "College Level" },
  { id: "university", name: "University Level" }
];

const BOARDS = [
  { id: "general", name: "General Syllabus" },
  { id: "cambridge", name: "Cambridge" },
  { id: "ib", name: "International Baccalaureate (IB)" },
  { id: "national", name: "National Board" }
];

const CURRICULUM_STORE_KEY = "mgp_curriculum_v1";

/*
  CURRICULUM[classId] = [ chapter, chapter, chapter ]
  chapter = { id, name, icon, intro, objectives[], definitions[], formulas[],
              topics: [ { id, name } ], summary }
  Lessons live in js/lesson-data.js (LESSON_DATA, keyed by topic id).
  MCQs live in js/chapter-mcq.js (CHAPTER_MCQS, keyed by chapter id).
*/
const CURRICULUM = {
  class1: [
    { id: "c1-numbers", name: "Numbers and Counting", icon: "1", intro: "Learn to count, read and write numbers up to 20.",
      objectives: ["Count objects one by one", "Read and write numbers 1 to 20", "Compare two numbers"],
      definitions: ["Number: a word or symbol that tells how many."],
      formulas: ["Next number = current number + 1"],
      topics: [{ id: "c1-count", name: "Counting Forward" }, { id: "c1-compare", name: "Comparing Numbers" }],
      summary: "Counting moves forward one step at a time." },
    { id: "c1-addsub", name: "Addition and Subtraction", icon: "+", intro: "Combine groups and take objects away.",
      objectives: ["Add small numbers", "Subtract small numbers"],
      definitions: ["Sum: the result of adding."],
      formulas: ["a + b = sum", "a − b = difference"],
      topics: [{ id: "c1-add", name: "Adding Small Numbers" }, { id: "c1-sub", name: "Taking Away" }],
      summary: "Adding makes more; subtracting takes away." },
    { id: "c1-shapes", name: "Basic Shapes", icon: "△", intro: "Recognise circles, squares and triangles around you.",
      objectives: ["Name basic shapes", "Count sides and corners"],
      definitions: ["Side: a straight edge of a shape.", "Corner: where two sides meet."],
      formulas: ["Triangle has 3 sides", "Square has 4 equal sides"],
      topics: [{ id: "c1-2d", name: "Flat Shapes" }],
      summary: "Shapes have sides and corners." }
  ],

  class2: [
    { id: "c2-place", name: "Place Value", icon: "10", intro: "Understand tens and ones in two-digit numbers.",
      objectives: ["Identify tens and ones", "Build numbers with blocks"],
      definitions: ["Place value: the value of a digit based on its position."],
      formulas: ["34 = 3 tens + 4 ones"],
      topics: [{ id: "c2-tens", name: "Tens and Ones" }],
      summary: "The position of a digit gives its value." },
    { id: "c2-muldiv", name: "Multiplication and Division", icon: "×", intro: "Meet equal groups and sharing.",
      objectives: ["Multiply using equal groups", "Share items equally"],
      definitions: ["Multiplication: repeated addition of equal groups."],
      formulas: ["3 × 4 = 4 + 4 + 4"],
      topics: [{ id: "c2-mul", name: "Equal Groups" }],
      summary: "Multiplication counts equal groups." },
    { id: "c2-fractions", name: "Fractions", icon: "½", intro: "Share a whole into equal parts.",
      objectives: ["Name halves and quarters"],
      definitions: ["Fraction: a part of a whole."],
      formulas: ["1/2 = one of two equal parts"],
      topics: [{ id: "c2-half", name: "Halves and Quarters" }],
      summary: "A fraction names equal parts of a whole." }
  ],

  class3: [
    { id: "c3-large", name: "Large Numbers", icon: "100", intro: "Work with numbers up to 1000.",
      objectives: ["Read numbers up to 1000", "Compare hundreds"],
      definitions: ["Hundred: ten tens."],
      formulas: ["345 = 3 hundreds + 4 tens + 5 ones"],
      topics: [{ id: "c3-hundreds", name: "Hundreds, Tens and Ones" }],
      summary: "Each place is worth ten times the place to its right." },
    { id: "c3-muldiv", name: "Multiplication and Division", icon: "÷", intro: "Multiply and divide with small tables.",
      objectives: ["Use the 2, 5 and 10 times tables"],
      definitions: ["Division: sharing into equal groups."],
      formulas: ["12 ÷ 3 = 4 because 3 × 4 = 12"],
      topics: [{ id: "c3-tables", name: "Times Tables" }],
      summary: "Division is the reverse of multiplication." },
    { id: "c3-fg", name: "Fractions and Geometry", icon: "▭", intro: "Fractions of shapes and simple lines.",
      objectives: ["Find a fraction of a shape"],
      definitions: ["Line segment: part of a line with two ends."],
      formulas: ["1/3 of 9 = 3"],
      topics: [{ id: "c3-shape-frac", name: "Fractions of Shapes" }],
      summary: "Shapes can be split into equal fractional parts." }
  ],

  class4: [
    { id: "c4-factors", name: "Factors and Multiples", icon: "×", intro: "Find numbers that divide evenly and multiples.",
      objectives: ["List factors", "List multiples"],
      definitions: ["Factor: a number that divides another exactly."],
      formulas: ["Factors of 6: 1, 2, 3, 6"],
      topics: [{ id: "c4-fac", name: "Finding Factors" }, { id: "c4-mult", name: "Finding Multiples" }],
      summary: "Factors divide evenly; multiples are times tables." },
    { id: "c4-decimals", name: "Fractions and Decimals", icon: "0.5", intro: "Connect fractions with decimals.",
      objectives: ["Write tenths as decimals"],
      definitions: ["Decimal: a number written with a point."],
      formulas: ["1/10 = 0.1"],
      topics: [{ id: "c4-tenths", name: "Tenths and Decimals" }],
      summary: "Decimals are another way to write fractions." },
    { id: "c4-geo", name: "Basic Geometry", icon: "∠", intro: "Angles, lines and perimeter.",
      objectives: ["Identify right angles", "Find perimeter"],
      definitions: ["Perimeter: the distance around a shape."],
      formulas: ["Perimeter of square = 4 × side"],
      topics: [{ id: "c4-perim", name: "Perimeter" }],
      summary: "Perimeter is the total length of the outside edges." }
  ],

  class5: [
    { id: "c5-whole", name: "Whole Numbers and Operations", icon: "∑", intro: "Add, subtract, multiply and divide larger numbers.",
      objectives: ["Use the four operations", "Follow the order of operations"],
      definitions: ["Operation: addition, subtraction, multiplication or division."],
      formulas: ["BODMAS: Brackets, Orders, Division/Multiplication, Addition/Subtraction"],
      topics: [{ id: "c5-ops", name: "Four Operations" }],
      summary: "Follow BODMAS when several operations appear." },
    { id: "c5-percent", name: "Fractions and Percentages", icon: "%", intro: "Percent means out of one hundred.",
      objectives: ["Convert fractions to percentages"],
      definitions: ["Percent: out of 100."],
      formulas: ["25% = 25/100 = 1/4"],
      topics: [{ id: "c5-pct", name: "Percent Basics" }],
      summary: "Percentages are fractions with denominator 100." },
    { id: "c5-measure", name: "Measurement and Geometry", icon: "📏", intro: "Measure length, area and angles.",
      objectives: ["Find area of rectangles"],
      definitions: ["Area: the surface inside a shape."],
      formulas: ["Area = length × width"],
      topics: [{ id: "c5-area", name: "Area of Rectangles" }],
      summary: "Area is measured in square units." }
  ],

  class6: [
    { id: "c6-integers", name: "Integers", icon: "±", intro: "Positive and negative whole numbers.",
      objectives: ["Add and subtract integers on a number line"],
      definitions: ["Integer: a whole number that can be negative."],
      formulas: ["(−) × (−) = (+)"],
      topics: [{ id: "c6-int-ops", name: "Operations with Integers" }],
      summary: "Use the number line to work with signs." },
    { id: "c6-frac", name: "Fractions and Decimals", icon: "¾", intro: "Operations with fractions and decimals.",
      objectives: ["Add unlike fractions"],
      definitions: ["Common denominator: a shared bottom number."],
      formulas: ["1/2 + 1/3 = 5/6"],
      topics: [{ id: "c6-add-frac", name: "Adding Fractions" }],
      summary: "Find a common denominator before adding." },
    { id: "c6-alg", name: "Basic Algebra", icon: "x", intro: "Use letters to represent numbers.",
      objectives: ["Simplify expressions", "Solve one-step equations"],
      definitions: ["Variable: a letter that stands for a number."],
      formulas: ["If x + 3 = 7, then x = 4"],
      topics: [{ id: "c6-expr", name: "Simple Expressions" }],
      summary: "Algebra uses variables to describe patterns." }
  ],

  class7: [
    { id: "c7-rational", name: "Rational Numbers", icon: "ℚ", intro: "Numbers written as fractions, including negatives.",
      objectives: ["Compare rational numbers"],
      definitions: ["Rational number: a number that can be written as p/q with q ≠ 0."],
      formulas: ["−3/4 < −1/2"],
      topics: [{ id: "c7-rat-cmp", name: "Comparing Rational Numbers" }],
      summary: "Every integer is a rational number." },
    { id: "c7-algexp", name: "Algebraic Expressions", icon: "2x", intro: "Combine like terms and expand brackets.",
      objectives: ["Combine like terms", "Expand 2(x + 3)"],
      definitions: ["Like terms: terms with the same variable part."],
      formulas: ["2(x + 3) = 2x + 6"],
      topics: [{ id: "c7-expand", name: "Expanding Brackets" }],
      summary: "Multiply each term inside the bracket." },
    { id: "c7-ratio", name: "Ratio and Proportion", icon: ":", intro: "Compare quantities and keep them in proportion.",
      objectives: ["Simplify ratios", "Solve proportions"],
      definitions: ["Ratio: a comparison of two quantities."],
      formulas: ["a : b = a/b"],
      topics: [{ id: "c7-prop", name: "Solving Proportions" }],
      summary: "Equal ratios keep the same relationship." }
  ],

  class8: [
    { id: "c8-real", name: "Real Numbers", icon: "ℝ", intro: "Rational and irrational numbers and square roots.",
      objectives: ["Identify irrational numbers"],
      definitions: ["Irrational number: cannot be written as a simple fraction."],
      formulas: ["√2 is irrational"],
      topics: [{ id: "c8-irr", name: "Rational and Irrational" }],
      summary: "Real numbers include rational and irrational numbers." },
    { id: "c8-linear", name: "Linear Equations", icon: "=", intro: "Solve equations with one unknown.",
      objectives: ["Solve linear equations"],
      definitions: ["Linear equation: an equation with a variable to the power 1."],
      formulas: ["ax + b = c  →  x = (c − b)/a"],
      topics: [{ id: "c8-solve", name: "Solving Linear Equations" }],
      summary: "Keep both sides balanced when solving." },
    { id: "c8-geo", name: "Geometry and Mensuration", icon: "◯", intro: "Area and volume of common shapes.",
      objectives: ["Find area of a circle", "Find volume of a cube"],
      definitions: ["Volume: space occupied by a solid."],
      formulas: ["Area of circle = πr²", "Volume of cube = a³"],
      topics: [{ id: "c8-circle", name: "Circles and Cubes" }],
      summary: "Mensuration gives measurements of shapes." }
  ],

  class9: [
    { id: "c9-numsys", name: "Number Systems", icon: "ℕ", intro: "Natural, whole, integer, rational and real numbers.",
      objectives: ["Classify numbers", "Use laws of exponents"],
      definitions: ["Exponent: how many times a number is multiplied by itself."],
      formulas: ["aᵐ × aⁿ = aᵐ⁺ⁿ"],
      topics: [{ id: "c9-exp", name: "Laws of Exponents" }],
      summary: "Exponent laws simplify repeated multiplication." },
    { id: "c9-log", name: "Logarithms", icon: "log", intro: "The inverse of exponentiation.",
      objectives: ["Evaluate simple logarithms"],
      definitions: ["Logarithm: the power to which a base is raised."],
      formulas: ["log₂ 8 = 3 because 2³ = 8"],
      topics: [{ id: "c9-logbasic", name: "Basic Logarithms" }],
      summary: "Logarithms answer 'what power?'." },
    { id: "c9-alg", name: "Algebraic Expressions and Formulas", icon: "a²", intro: "Identities and factorisation.",
      objectives: ["Use (a + b)² identity", "Factorise quadratics"],
      definitions: ["Identity: an equation true for all values."],
      formulas: ["(a + b)² = a² + 2ab + b²"],
      topics: [{ id: "c9-ident", name: "Algebraic Identities" }],
      summary: "Identities speed up expansion and factorisation." }
  ],

  class10: [
    { id: "c10-quad", name: "Quadratic Equations", icon: "x²", intro: "Equations of the form ax² + bx + c = 0.",
      objectives: ["Solve quadratics by factoring"],
      definitions: ["Quadratic: a polynomial of degree 2."],
      formulas: ["x = (−b ± √(b²−4ac)) / 2a"],
      topics: [{ id: "c10-factor", name: "Solving by Factoring" }],
      summary: "Factor, or use the quadratic formula." },
    { id: "c10-theory", name: "Theory of Quadratic Equations", icon: "Δ", intro: "The discriminant and nature of roots.",
      objectives: ["Use the discriminant"],
      definitions: ["Discriminant: b² − 4ac."],
      formulas: ["D > 0: two real roots"],
      topics: [{ id: "c10-disc", name: "The Discriminant" }],
      summary: "The discriminant predicts the type of roots." },
    { id: "c10-trig", name: "Trigonometry", icon: "sin", intro: "Ratios in right triangles.",
      objectives: ["Use SOH CAH TOA"],
      definitions: ["Sine: opposite over hypotenuse."],
      formulas: ["sin²θ + cos²θ = 1"],
      topics: [{ id: "c10-ratios", name: "Trig Ratios" }],
      summary: "Trig ratios link angles and side lengths." }
  ],

  class11: [
    { id: "c11-numsys", name: "Number Systems", icon: "ℂ", intro: "Complex numbers and their operations.",
      objectives: ["Add and multiply complex numbers"],
      definitions: ["Complex number: a + bi, where i² = −1."],
      formulas: ["(a+bi)(c+di) = (ac−bd) + (ad+bc)i"],
      topics: [{ id: "c11-complex", name: "Complex Numbers" }],
      summary: "Complex numbers extend the real number system." },
    { id: "c11-sets", name: "Sets, Functions and Groups", icon: "∪", intro: "Set operations and basic functions.",
      objectives: ["Perform union and intersection"],
      definitions: ["Set: a collection of distinct objects."],
      formulas: ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B)"],
      topics: [{ id: "c11-setops", name: "Set Operations" }],
      summary: "Sets are combined with union and intersection." },
    { id: "c11-matrix", name: "Matrices and Determinants", icon: "[ ]", intro: "Arrays of numbers and their determinants.",
      objectives: ["Compute a 2×2 determinant"],
      definitions: ["Determinant: a number computed from a square matrix."],
      formulas: ["det [[a,b],[c,d]] = ad − bc"],
      topics: [{ id: "c11-det", name: "2×2 Determinants" }],
      summary: "The determinant tells whether a matrix is invertible." }
  ],

  class12: [
    { id: "c12-limits", name: "Functions and Limits", icon: "lim", intro: "Behaviour of functions as inputs approach a value.",
      objectives: ["Evaluate simple limits"],
      definitions: ["Limit: the value a function approaches."],
      formulas: ["lim (x→a) x² = a²"],
      topics: [{ id: "c12-lim", name: "Evaluating Limits" }],
      summary: "Limits describe behaviour near a point." },
    { id: "c12-diff", name: "Differentiation", icon: "d/dx", intro: "Rates of change of functions.",
      objectives: ["Apply the power rule"],
      definitions: ["Derivative: the rate of change of a function."],
      formulas: ["d/dx xⁿ = n·xⁿ⁻¹"],
      topics: [{ id: "c12-power", name: "Power Rule" }],
      summary: "Differentiation finds slopes of curves." },
    { id: "c12-int", name: "Integration", icon: "∫", intro: "Antiderivatives and areas under curves.",
      objectives: ["Integrate power functions"],
      definitions: ["Integral: the reverse of differentiation."],
      formulas: ["∫ xⁿ dx = xⁿ⁺¹/(n+1) + C"],
      topics: [{ id: "c12-powint", name: "Power Integration" }],
      summary: "Integration sums small pieces to find totals." }
  ],

  college: [
    { id: "col-calc", name: "Advanced Calculus", icon: "∂", intro: "Multivariable functions and partial derivatives.",
      objectives: ["Compute partial derivatives"],
      definitions: ["Partial derivative: derivative with respect to one variable, others held constant."],
      formulas: ["∂/∂x (x²y) = 2xy"],
      topics: [{ id: "col-partial", name: "Partial Derivatives" }],
      summary: "Partials isolate the effect of one variable." },
    { id: "col-linalg", name: "Linear Algebra", icon: "Av", intro: "Vector spaces and linear transformations.",
      objectives: ["Compute dot products"],
      definitions: ["Vector: an object with magnitude and direction."],
      formulas: ["u·v = u₁v₁ + u₂v₂"],
      topics: [{ id: "col-vec", name: "Vectors and Dot Product" }],
      summary: "Linear algebra studies vectors and matrices." },
    { id: "col-de", name: "Differential Equations", icon: "y′", intro: "Equations involving derivatives.",
      objectives: ["Solve first-order separable equations"],
      definitions: ["Differential equation: an equation involving derivatives."],
      formulas: ["dy/dx = ky  →  y = Ceᵏˣ"],
      topics: [{ id: "col-sep", name: "Separable Equations" }],
      summary: "Model change with differential equations." }
  ],

  university: [
    { id: "uni-analysis", name: "Real Analysis", icon: "ε", intro: "Rigorous foundations of calculus.",
      objectives: ["Understand sequence convergence"],
      definitions: ["Convergence: a sequence approaches a limit."],
      formulas: ["lim (1/n) = 0"],
      topics: [{ id: "uni-seq", name: "Sequences and Convergence" }],
      summary: "Analysis proves why calculus works." },
    { id: "uni-abstract", name: "Abstract Algebra", icon: "G", intro: "Groups, rings and fields.",
      objectives: ["Identify a group"],
      definitions: ["Group: a set with an associative operation, identity and inverses."],
      formulas: ["(Z, +) is a group"],
      topics: [{ id: "uni-group", name: "Groups" }],
      summary: "Abstract algebra studies algebraic structures." },
    { id: "uni-methods", name: "Advanced Mathematical Methods", icon: "F", intro: "Transforms and series methods.",
      objectives: ["Use Fourier series basics"],
      definitions: ["Fourier series: representation of a periodic function as sines and cosines."],
      formulas: ["f(x) = a₀/2 + Σ(aₙcos nx + bₙ sin nx)"],
      topics: [{ id: "uni-fourier", name: "Fourier Series" }],
      summary: "Methods extend calculus to periodic and transformed problems." }
  ]
};

/* ---------- Admin overrides (localStorage) ---------- */
function loadCurriculumOverrides() {
  try {
    const raw = localStorage.getItem(CURRICULUM_STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function saveCurriculumOverrides(data) {
  try { localStorage.setItem(CURRICULUM_STORE_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
}

/* Effective curriculum: defaults merged with admin changes. */
function getCurriculum() {
  const o = loadCurriculumOverrides();
  if (o && o.curriculum) return o.curriculum;
  return CURRICULUM;
}

/* Effective chapter list for a class id. Never returns other classes' chapters. */
function getChaptersForClass(classId) {
  return (getCurriculum()[classId] || []).slice();
}

/* Find a chapter by id and the class it belongs to. */
function findChapter(chapterId) {
  const cur = getCurriculum();
  for (const classId of Object.keys(cur)) {
    const ch = (cur[classId] || []).find((c) => c.id === chapterId);
    if (ch) return { classId, chapter: ch };
  }
  return null;
}

/* Topics of a chapter. */
function getTopicsForChapter(chapterId) {
  const found = findChapter(chapterId);
  return found ? (found.chapter.topics || []).slice() : [];
}

/* Lessons for a topic id: admin override first, then built-in LESSON_DATA. */
function getLessonsForTopic(topicId) {
  const ov = loadCurriculumOverrides();
  if (ov && ov.lessons && ov.lessons[topicId]) return ov.lessons[topicId];
  if (typeof LESSON_DATA !== "undefined" && LESSON_DATA[topicId]) return LESSON_DATA[topicId];
  return [];
}

/* Chapter-wise MCQ set: { easy: [], medium: [], advanced: [] }. */
function getChapterMcqs(chapterId) {
  const ov = loadCurriculumOverrides();
  if (ov && ov.chapterMcqs && ov.chapterMcqs[chapterId]) return ov.chapterMcqs[chapterId];
  if (typeof CHAPTER_MCQS !== "undefined" && CHAPTER_MCQS[chapterId]) return CHAPTER_MCQS[chapterId];
  return { easy: [], medium: [], advanced: [] };
}