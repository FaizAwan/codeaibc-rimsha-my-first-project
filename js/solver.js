/*
  solver.js
  ---------
  Contains:
  1. A lesson library (topics -> problems), each with the 7-part teaching format.
  2. A small solver for typed problems: arithmetic, percentage,
     linear equations (ax + b = c) and quadratic equations (ax^2 + bx + c = 0).
*/

const TOPICS = [
  { id: "basic", name: "Basic Math", desc: "Addition, subtraction, multiplication and division. The foundation of everything!" },
  { id: "fractions", name: "Fractions & Decimals", desc: "Parts of a whole. Learn to add and compare fractions easily." },
  { id: "percentage", name: "Percentage", desc: "Percent means 'out of 100'. Find discounts, profit and more." },
  { id: "algebra", name: "Algebra", desc: "Use letters like x to find unknown numbers." },
  { id: "quadratic", name: "Quadratic Equations", desc: "Equations with x². Solve them with the formula." },
  { id: "geometry", name: "Geometry", desc: "Shapes, area and perimeter." },
  { id: "trigonometry", name: "Trigonometry", desc: "Sides and angles of triangles using sin, cos and tan." },
  { id: "calculus", name: "Calculus", desc: "Differentiation: how fast things change." },
  { id: "statistics", name: "Statistics & Probability", desc: "Mean, median and chance." },
  { id: "logarithms", name: "Logarithms", desc: "The reverse of powers." }
];

const LESSONS = {
  basic: [
    {
      problem: "Ali has 12 apples. He buys 8 more. How many apples does he have now?",
      given: "Ali starts with 12 apples. He buys 8 more apples.",
      find: "Total number of apples Ali has now.",
      formula: "Total = Start + Added\n(Addition: a + b = total)",
      steps: [
        "Write the start amount: 12",
        "Write the amount added: 8",
        "Add them: 12 + 8 = 20",
        "Check: 20 − 8 = 12 ✓"
      ],
      urdu: "علی کے پاس 12 سیب ہیں۔ وہ 8 مزید خریدتا ہے۔ کل سیب = 12 + 8 = 20۔ جمع (Addition) کا مطلب ہے چیزوں کو ملانا۔",
      answer: "20 apples",
      trick: "For addition, start with the bigger number and count up the smaller one. 12 → 13 → 14 … → 20 (8 steps).",
      practice: { q: "Sara has 15 pens and gets 9 more. How many pens now?", a: "24" }
    },
    {
      problem: "A shop had 50 eggs and sold 18. How many eggs are left?",
      given: "Shop starts with 50 eggs. 18 eggs are sold.",
      find: "Number of eggs left.",
      formula: "Remaining = Start − Sold\n(Subtraction: a − b = difference)",
      steps: [
        "Start: 50",
        "Sold: 18",
        "Subtract: 50 − 18 = 32",
        "Check: 32 + 18 = 50 ✓"
      ],
      urdu: "دکان میں 50 انڈے تھے اور 18 بِک گئے۔ باقی انڈے = 50 − 18 = 32۔ تفریق (Subtraction) کا مطلب ہے کچھ کم کرنا۔",
      answer: "32 eggs",
      trick: "To check subtraction, add the answer back to the amount subtracted. It must give the start number.",
      practice: { q: "There are 40 books and 13 are borrowed. How many are left?", a: "27" }
    },
    {
      problem: "Each box has 6 chocolates. How many chocolates are in 7 boxes?",
      given: "1 box = 6 chocolates. Number of boxes = 7.",
      find: "Total chocolates in 7 boxes.",
      formula: "Total = Groups × Items per group\n(Multiplication: a × b)",
      steps: [
        "Items per box: 6",
        "Number of boxes: 7",
        "Multiply: 6 × 7 = 42",
        "Check by adding: 6+6+6+6+6+6+6 = 42 ✓"
      ],
      urdu: "ہر ڈبے میں 6 چاکلیٹ ہیں۔ 7 ڈبوں میں کل چاکلیٹ = 6 × 7 = 42۔ ضرب (Multiplication) بار بار جمع کرنے کا آسان طریقہ ہے۔",
      answer: "42 chocolates",
      trick: "Multiply by 9 quickly: multiply by 10 and subtract the number once. 9 × 7 = 70 − 7 = 63.",
      practice: { q: "What is 8 × 9?", a: "72" }
    },
    {
      problem: "48 students are divided equally into 6 teams. How many students in each team?",
      given: "Total students = 48. Number of teams = 6.",
      find: "Students in each team.",
      formula: "Each group = Total ÷ Number of groups",
      steps: [
        "Total: 48",
        "Teams: 6",
        "Divide: 48 ÷ 6 = 8",
        "Check: 8 × 6 = 48 ✓"
      ],
      urdu: "48 طلباء کو 6 ٹیموں میں برابر تقسیم کیا گیا۔ ہر ٹیم میں 48 ÷ 6 = 8 طلباء۔ تقسیم (Division) کا مطلب برابر حصوں میں بانٹنا ہے۔",
      answer: "8 students",
      trick: "Division is the reverse of multiplication. Ask: 6 times what makes 48? Answer: 8.",
      practice: { q: "What is 56 ÷ 7?", a: "8" }
    }
  ],

  fractions: [
    {
      problem: "What is 1/4 + 1/4?",
      given: "Two fractions: 1/4 and 1/4. Same denominator (4).",
      find: "The sum of the two fractions.",
      formula: "a/c + b/c = (a + b)/c\n(Same denominator: add the tops only)",
      steps: [
        "Denominators are the same (4), so keep it.",
        "Add the numerators: 1 + 1 = 2",
        "Result: 2/4",
        "Simplify: divide top and bottom by 2 → 1/2"
      ],
      urdu: "ایک چوتھائی + ایک چوتھائی = دو چوتھائی، جو آدھا (1/2) ہے۔ نیچے کا عدد (مخرج) وہی رہتا ہے، اوپر کے عدد جمع ہوتے ہیں۔",
      answer: "1/2",
      trick: "Fraction simplification: if top and bottom are both even, divide both by 2.",
      practice: { q: "What is 2/5 + 1/5? (write as a/b)", a: "3/5" }
    },
    {
      problem: "Convert 3/4 to a decimal.",
      given: "Fraction = 3/4.",
      find: "Decimal value.",
      formula: "Decimal = Numerator ÷ Denominator",
      steps: [
        "Write: 3 ÷ 4",
        "4 goes into 3 zero times, so write 0.",
        "30 ÷ 4 = 7 remainder 2 → 0.7",
        "20 ÷ 4 = 5 → 0.75"
      ],
      urdu: "کسر کو اعشاریہ میں بدلنے کے لیے اوپر کے عدد کو نیچے کے عدد سے تقسیم کریں۔ 3 ÷ 4 = 0.75۔",
      answer: "0.75",
      trick: "Memorize: 1/4 = 0.25, 1/2 = 0.5, 3/4 = 0.75.",
      practice: { q: "Convert 1/2 to a decimal.", a: "0.5" }
    }
  ],

  percentage: [
    {
      problem: "What is 25% of 80?",
      given: "Percentage = 25%. Number = 80.",
      find: "25% of 80.",
      formula: "Percent of a number = (Percent ÷ 100) × Number",
      steps: [
        "Write percent as fraction: 25% = 25/100",
        "Multiply: 25/100 × 80",
        "= 25 × 80 ÷ 100 = 2000 ÷ 100 = 20",
        "Check: 20 is one quarter of 80 (80 ÷ 4 = 20) ✓"
      ],
      urdu: "پچیس فیصد کا مطلب ہے 100 میں سے 25۔ 80 کا 25% = 80 کا چوتھائی = 20۔ فیصد (Percentage) ہمیشہ 'سو میں سے' ہوتا ہے۔",
      answer: "20",
      trick: "25% = divide by 4. 10% = divide by 10. 50% = divide by 2.",
      practice: { q: "What is 10% of 350?", a: "35" }
    },
    {
      problem: "A shirt costs Rs 800. It is 20% off. What is the final price?",
      given: "Original price = Rs 800. Discount = 20%.",
      find: "Final price after discount.",
      formula: "Discount = (Percent ÷ 100) × Price\nFinal = Price − Discount",
      steps: [
        "Discount: 20% of 800 = 0.20 × 800 = 160",
        "Final price: 800 − 160 = 640",
        "Check: 640 is 80% of 800 (800 × 0.8 = 640) ✓"
      ],
      urdu: "قمیص کی قیمت 800 روپے ہے۔ 20% رعایت = 160 روپے۔ آخری قیمت = 800 − 160 = 640 روپے۔",
      answer: "Rs 640",
      trick: "Final price = Price × (100 − discount)/100. For 20% off, just multiply by 0.8.",
      practice: { q: "A book costs Rs 500 with 10% off. Final price?", a: "450" }
    }
  ],

  algebra: [
    {
      problem: "Solve for x: 2x + 5 = 17",
      given: "Equation: 2x + 5 = 17.",
      find: "The value of x.",
      formula: "Balance rule: do the SAME thing to both sides.\nax + b = c → x = (c − b) ÷ a",
      steps: [
        "Start: 2x + 5 = 17",
        "Subtract 5 from both sides: 2x + 5 − 5 = 17 − 5",
        "So: 2x = 12",
        "Divide both sides by 2: 2x ÷ 2 = 12 ÷ 2",
        "x = 6",
        "Check: 2(6) + 5 = 12 + 5 = 17 ✓"
      ],
      urdu: "مساوات (Equation) ایک ترازو کی طرح ہے۔ دونوں طرف برابر رہنا چاہیے۔ پہلے 5 نکالا، پھر 2 سے تقسیم کیا تو x = 6 ملا۔",
      answer: "x = 6",
      trick: "Undo operations in reverse order: first undo + or −, then undo × or ÷.",
      practice: { q: "Solve: 3x − 4 = 11. What is x?", a: "5" }
    }
  ],

  quadratic: [
    {
      problem: "Solve: x² − 5x + 6 = 0",
      given: "Equation: x² − 5x + 6 = 0. So a = 1, b = −5, c = 6.",
      find: "Values of x (roots).",
      formula: "Quadratic formula:\nx = (−b ± √(b² − 4ac)) ÷ (2a)",
      steps: [
        "Identify: a = 1, b = −5, c = 6",
        "Discriminant: b² − 4ac = (−5)² − 4(1)(6) = 25 − 24 = 1",
        "√1 = 1",
        "x = (5 ± 1) ÷ 2",
        "x₁ = (5 + 1) ÷ 2 = 3",
        "x₂ = (5 − 1) ÷ 2 = 2",
        "Check: 3² − 5(3) + 6 = 9 − 15 + 6 = 0 ✓"
      ],
      urdu: "دو درجی مساوات میں x² ہوتا ہے۔ ڈسکریمینینٹ (b² − 4ac) بتاتا ہے کہ جڑیں کتنی ہیں۔ یہاں جڑیں 2 اور 3 ہیں۔",
      answer: "x = 2 or x = 3",
      trick: "Factor first! x² − 5x + 6 = (x − 2)(x − 3). Numbers that multiply to 6 and add to −5 are −2 and −3.",
      practice: { q: "Solve x² − 7x + 12 = 0. Give the two roots (e.g. 3,4).", a: "3,4" }
    }
  ],

  geometry: [
    {
      problem: "Find the area of a rectangle with length 8 cm and width 5 cm.",
      given: "Length = 8 cm. Width = 5 cm.",
      find: "Area of the rectangle.",
      formula: "Area of rectangle = length × width",
      steps: [
        "Length = 8 cm",
        "Width = 5 cm",
        "Area = 8 × 5 = 40 cm²"
      ],
      urdu: "مستطیل کا رقبہ = لمبائی × چوڑائی۔ یہاں 8 × 5 = 40 مربع سینٹی میٹر۔ رقبہ ہمیشہ مربع اکائی (cm²) میں ہوتا ہے۔",
      answer: "40 cm²",
      trick: "Area of a square = side × side. Perimeter of rectangle = 2 × (length + width).",
      practice: { q: "Area of a rectangle 9 by 4?", a: "36" }
    }
  ],

  trigonometry: [
    {
      problem: "In a right triangle, opposite = 3, hypotenuse = 5. Find sin θ.",
      given: "Opposite side = 3. Hypotenuse = 5.",
      find: "sin θ.",
      formula: "sin θ = Opposite ÷ Hypotenuse\n(SOH CAH TOA)",
      steps: [
        "Write: sin θ = Opposite / Hypotenuse",
        "sin θ = 3 / 5",
        "sin θ = 0.6"
      ],
      urdu: "قائم زاویہ مثلث میں sin = مخالف ÷ وتر۔ SOH یعنی Sin = Opposite / Hypotenuse۔ یہاں 3 ÷ 5 = 0.6۔",
      answer: "sin θ = 3/5 = 0.6",
      trick: "Remember SOH CAH TOA: Sin = Opp/Hyp, Cos = Adj/Hyp, Tan = Opp/Adj.",
      practice: { q: "If adjacent = 4 and hypotenuse = 5, what is cos θ? (decimal)", a: "0.8" }
    }
  ],

  calculus: [
    {
      problem: "Differentiate f(x) = x³",
      given: "Function: f(x) = x³.",
      find: "f'(x), the derivative.",
      formula: "Power rule: d/dx (xⁿ) = n·xⁿ⁻¹",
      steps: [
        "Power n = 3",
        "Bring the power down: 3 · x³⁻¹",
        "Reduce power by 1: 3x²",
        "So f'(x) = 3x²"
      ],
      urdu: "ڈیفرنشی ایشن یہ بتاتا ہے کہ کوئی چیز کتنی تیزی سے بدل رہی ہے۔ پاور رول: طاقت نیچے لاؤ، پھر طاقت ایک کم کرو۔",
      answer: "f'(x) = 3x²",
      trick: "Derivative of a constant is 0. Derivative of 5x is 5.",
      practice: { q: "Differentiate x². (Write as 2x or similar)", a: "2x" }
    }
  ],

  statistics: [
    {
      problem: "Find the mean of 4, 8, 6, 10, 12.",
      given: "Numbers: 4, 8, 6, 10, 12. Count = 5.",
      find: "Mean (average).",
      formula: "Mean = Sum of values ÷ Number of values",
      steps: [
        "Add: 4 + 8 + 6 + 10 + 12 = 40",
        "Count = 5",
        "Mean = 40 ÷ 5 = 8"
      ],
      urdu: "اوسط (Mean) تمام اعداد کا مجموعہ ہے، جسے اعداد کی تعداد سے تقسیم کیا جاتا ہے۔ یہاں 40 ÷ 5 = 8۔",
      answer: "Mean = 8",
      trick: "For median, sort the numbers first and pick the middle one.",
      practice: { q: "Mean of 2, 4, 6?", a: "4" }
    }
  ],

  logarithms: [
    {
      problem: "What is log₂(8)?",
      given: "Base = 2. Number = 8.",
      find: "The power to which 2 must be raised to get 8.",
      formula: "logₐ(b) = c  means  aᶜ = b",
      steps: [
        "Question: 2 to what power gives 8?",
        "2¹ = 2, 2² = 4, 2³ = 8",
        "So log₂(8) = 3"
      ],
      urdu: "لوگارتھم بتاتا ہے کہ کسی عدد کو کتنی بار طاقت پر چڑھانا ہے۔ log₂(8) = 3 کیونکہ 2³ = 8۔",
      answer: "3",
      trick: "Log is the reverse of power. Ask: base to what power equals the number?",
      practice: { q: "What is log₁₀(100)?", a: "2" }
    }
  ]
};

/* ---------- Free-input solver ---------- */

/* Safe arithmetic evaluator (no eval). Supports + - * / ^ ( ) and % */
function evaluateArithmetic(expr) {
  const tokens = expr.replace(/\s+/g, "").match(/\d+(\.\d+)?|[+\-*/^()%]/g);
  if (!tokens || tokens.join("") !== expr.replace(/\s+/g, "")) {
    throw new Error("Only numbers and + - * / ^ ( ) % are allowed.");
  }
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function parseExpr() {
    let v = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = next();
      const r = parseTerm();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function parseTerm() {
    let v = parsePower();
    while (peek() === "*" || peek() === "/") {
      const op = next();
      const r = parsePower();
      if (op === "/" && r === 0) throw new Error("Cannot divide by zero.");
      v = op === "*" ? v * r : v / r;
    }
    return v;
  }
  function parsePower() {
    let base = parseFactor();
    if (peek() === "^") {
      next();
      base = Math.pow(base, parsePower());
    }
    return base;
  }
  function parseFactor() {
    const t = next();
    if (t === "-") return -parseFactor();
    if (t === "(") {
      const v = parseExpr();
      if (next() !== ")") throw new Error("Missing closing bracket ).");
      return v;
    }
    if (t !== undefined && /^\d/.test(t)) {
      let v = parseFloat(t);
      if (peek() === "%") { next(); v = v / 100; }
      return v;
    }
    throw new Error("Unexpected input near: " + (t || "end"));
  }

  const result = parseExpr();
  if (pos !== tokens.length) throw new Error("Something is extra at the end.");
  return result;
}

/* Build a 7-part solution for a free arithmetic expression */
function solveArithmetic(expr) {
  const value = evaluateArithmetic(expr);
  const pretty = Number.isInteger(value) ? String(value) : parseFloat(value.toFixed(6)).toString();
  return {
    problem: expr,
    given: "Expression: " + expr,
    find: "The value of the whole expression.",
    formula: "BODMAS: Brackets → Orders (powers) → Division/Multiplication → Addition/Subtraction",
    steps: [
      "Look at the brackets and powers first.",
      "Then do × and ÷ from left to right.",
      "Then do + and − from left to right.",
      "Result = " + pretty
    ],
    urdu: "پہلے قوسین ( ) حل کریں، پھر طاقت (^)، پھر ضرب و تقسیم، آخر میں جمع و تفریق۔ اس کو BODMAS کہتے ہیں۔",
    answer: pretty,
    trick: "Remember BODMAS: Brackets, Orders, Division & Multiplication, Addition & Subtraction.",
    practice: null
  };
}

/* Solve ax^2 + bx + c = 0 or ax + b = c from typed text */
function solveEquation(text) {
  const clean = text.replace(/\s+/g, "").replace(/−/g, "-");
  const parts = clean.split("=");
  if (parts.length !== 2) throw new Error("Use one '=' sign, e.g. 2x+5=17");
  const left = parts[0];
  const right = parts[1] || "0";
  // Move everything to one side: left - right
  const poly = parsePolynomial(left) ;
  const rightPoly = parsePolynomial(right);
  const a2 = (poly.a2 || 0) - (rightPoly.a2 || 0);
  const a1 = (poly.a1 || 0) - (rightPoly.a1 || 0);
  const a0 = (poly.a0 || 0) - (rightPoly.a0 || 0);

  if (a2 !== 0) {
    const a = a2, b = a1, c = a0;
    const disc = b * b - 4 * a * c;
    const r = (n) => parseFloat(n.toFixed(4)).toString();
    let answer, detail;
    if (disc < 0) {
      answer = "No real roots (discriminant < 0)";
      detail = [`Discriminant D = b² − 4ac = ${b*b} − 4(${a})(${c}) = ${disc}`, "D is negative, so there are no real solutions."];
    } else {
      const sq = Math.sqrt(disc);
      const x1 = (-b + sq) / (2 * a);
      const x2 = (-b - sq) / (2 * a);
      answer = `x = ${r(x1)} or x = ${r(x2)}`;
      detail = [
        `a = ${a}, b = ${b}, c = ${c}`,
        `Discriminant D = b² − 4ac = ${b*b} − 4(${a})(${c}) = ${disc}`,
        `√D = ${r(sq)}`,
        `x = (−b ± √D) ÷ (2a) = (${-b} ± ${r(sq)}) ÷ ${2*a}`,
        `x₁ = ${r(x1)}, x₂ = ${r(x2)}`
      ];
    }
    return {
      problem: text,
      given: `Quadratic equation: ${a}x² ${b >= 0 ? "+ " + b : "− " + Math.abs(b)}x ${c >= 0 ? "+ " + c : "− " + Math.abs(c)} = 0`,
      find: "Value(s) of x.",
      formula: "x = (−b ± √(b² − 4ac)) ÷ (2a)",
      steps: detail,
      urdu: "یہ دو درجی مساوات ہے۔ ڈسکریمینینٹ D = b² − 4ac سے جڑیں معلوم ہوتی ہیں۔ D مثبت ہو تو دو جڑیں، صفر ہو تو ایک، منفی ہو تو کوئی حقیقی جڑ نہیں۔",
      answer,
      trick: "Try factoring first: find two numbers that multiply to c and add to b.",
      practice: null
    };
  }

  // Linear: a1*x + a0 = 0
  if (a1 === 0) throw new Error("This equation has no x, so there is nothing to solve.");
  const x = -a0 / a1;
  const xs = parseFloat(x.toFixed(6)).toString();
  return {
    problem: text,
    given: `Linear equation: ${a1}x ${a0 >= 0 ? "+ " + a0 : "− " + Math.abs(a0)} = 0`,
    find: "The value of x.",
    formula: "ax + b = 0  →  x = −b ÷ a",
    steps: [
      `Move constant to the other side: ${a1}x = ${-a0}`,
      `Divide both sides by ${a1}: x = ${-a0} ÷ ${a1}`,
      `x = ${xs}`,
      `Check: ${a1}(${xs}) ${a0 >= 0 ? "+ " + a0 : "− " + Math.abs(a0)} = 0 ✓`
    ],
    urdu: "مساوات کے دونوں طرف ایک جیسا عمل کریں۔ پہلے مستقل عدد منتقل کریں، پھر x کے عدد سے تقسیم کریں۔",
    answer: `x = ${xs}`,
    trick: "Undo the operations in reverse: first undo + or −, then undo × or ÷.",
    practice: null
  };
}

/* Parse a simple polynomial like 2x^2-5x+6 into {a2,a1,a0} */
function parsePolynomial(s) {
  const res = { a2: 0, a1: 0, a0: 0 };
  const str = s.replace(/−/g, "-");
  const terms = str.match(/[+-]?[^+-]+/g) || [];
  for (let t of terms) {
    let m;
    if ((m = t.match(/^([+-]?\d*\.?\d*)x\^?2$/))) {
      res.a2 += coef(m[1]);
    } else if ((m = t.match(/^([+-]?\d*\.?\d*)x$/))) {
      res.a1 += coef(m[1]);
    } else if ((m = t.match(/^([+-]?\d+\.?\d*)$/))) {
      res.a0 += parseFloat(m[1]);
    } else {
      throw new Error("Could not read the term: " + t);
    }
  }
  return res;
}
function coef(c) {
  if (c === "" || c === "+") return 1;
  if (c === "-") return -1;
  return parseFloat(c);
}

/* Main entry used by app.js */
function solveAnything(text) {
  const t = text.trim();
  if (!t) throw new Error("Please type a problem first.");
  if (t.includes("=")) return solveEquation(t);
  if (/x/i.test(t)) throw new Error("Try an equation with '=' sign, e.g. 2x+5=17");
  return solveArithmetic(t);
}