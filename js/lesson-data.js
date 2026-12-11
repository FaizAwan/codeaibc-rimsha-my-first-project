/*
  lesson-data.js
  --------------
  Full lessons for every topic in CURRICULUM (js/curriculum.js).
  LESSON_DATA[topicId] = [ lesson, lesson, ... ]
  Each lesson follows the 7-part teaching format:
    problem, given, find, formula, steps[], explanation, answer, trick
  Original sample content. Adapt to your board and textbook in the admin panel.
*/

const LESSON_DATA = {

  /* ---------- CLASS 1 ---------- */
  "c1-count": [
    {
      problem: "Count the stars: ★ ★ ★ ★ ★",
      given: "There are 5 stars in a row.",
      find: "How many stars there are.",
      formula: "Counting: say each number in order, one per object.",
      steps: ["Point to the first star and say 1.", "Point to the second and say 2.", "Continue to the fifth: 3, 4, 5.", "Total = 5 stars."],
      explanation: "Counting means touching each object once and saying the next number in order. The last number you say is how many there are.",
      answer: "5 stars",
      trick: "Move objects to one side as you count so you do not count any twice."
    }
  ],
  "c1-compare": [
    {
      problem: "Which is bigger, 8 or 5?",
      given: "Two numbers: 8 and 5.",
      find: "The bigger number.",
      formula: "On a number line, the number further to the right is bigger.",
      steps: ["Count from 5 up: 6, 7, 8.", "8 is reached after 5, so 8 is bigger.", "Use the sign: 8 > 5."],
      explanation: "Numbers that come later when counting are larger. 8 comes after 5, so it is bigger.",
      answer: "8 is bigger than 5",
      trick: "The mouth of the sign '>' always opens toward the bigger number."
    }
  ],
  "c1-add": [
    {
      problem: "Ali has 3 red balls and 2 blue balls. How many balls in all?",
      given: "3 red balls and 2 blue balls.",
      find: "Total balls.",
      formula: "a + b = total",
      steps: ["Start at 3.", "Count on 2: 4, 5.", "3 + 2 = 5 balls."],
      explanation: "Adding joins two groups to make one bigger group. Start with the larger number and count on.",
      answer: "5 balls",
      trick: "Start with the bigger number and count on the smaller one."
    }
  ],
  "c1-sub": [
    {
      problem: "There are 6 birds on a tree. 2 fly away. How many are left?",
      given: "6 birds, 2 fly away.",
      find: "Birds left on the tree.",
      formula: "a − b = difference",
      steps: ["Start with 6.", "Take away 2: 5, 4.", "6 − 2 = 4 birds."],
      explanation: "Taking away removes some objects from a group. What remains is the difference.",
      answer: "4 birds",
      trick: "Count backwards from the starting number."
    }
  ],
  "c1-2d": [
    {
      problem: "How many sides does a triangle have?",
      given: "The shape is a triangle.",
      find: "Number of sides.",
      formula: "Triangle = 3 sides, Square = 4 sides, Circle = 0 sides.",
      steps: ["Look at the shape.", "Trace each straight edge with your finger.", "A triangle has 3 sides."],
      explanation: "Each flat shape is named by its number of straight sides. A circle has a curved edge and no straight sides.",
      answer: "3 sides",
      trick: "Tri means three: triangle, tricycle, three sides."
    }
  ],

  /* ---------- CLASS 2 ---------- */
  "c2-tens": [
    {
      problem: "What is the value of the digit 4 in 47?",
      given: "The number is 47.",
      find: "Value of the digit 4.",
      formula: "Place value: tens digit × 10, ones digit × 1.",
      steps: ["47 = 4 tens + 7 ones.", "Digit 4 is in the tens place.", "Value = 4 × 10 = 40."],
      explanation: "Each digit has a value depending on its place. The left digit in a two-digit number is worth ten times its face value.",
      answer: "40",
      trick: "Write the number with spaces: 4 tens and 7 ones."
    }
  ],
  "c2-mul": [
    {
      problem: "There are 3 bags with 4 apples each. How many apples?",
      given: "3 equal groups of 4 apples.",
      find: "Total apples.",
      formula: "3 × 4 = 4 + 4 + 4",
      steps: ["Write 4 + 4 + 4.", "Add: 8, 12.", "So 3 × 4 = 12 apples."],
      explanation: "Multiplication is repeated addition of equal groups. Three groups of four is written 3 × 4.",
      answer: "12 apples",
      trick: "Count in equal jumps on your fingers."
    }
  ],
  "c2-half": [
    {
      problem: "A pizza is cut into 2 equal parts. What is one part called?",
      given: "The pizza is split into 2 equal parts.",
      find: "The name of one part.",
      formula: "1/2 means one of two equal parts (a half).",
      steps: ["There are 2 equal parts.", "One part is 1 out of 2.", "We call it one half, written 1/2."],
      explanation: "A fraction names equal parts of a whole. The bottom number shows how many equal parts; the top number shows how many we have.",
      answer: "One half (1/2)",
      trick: "Each half must be exactly the same size."
    }
  ],

  /* ---------- CLASS 3 ---------- */
  "c3-hundreds": [
    {
      problem: "Write 345 as place values.",
      given: "Number = 345.",
      find: "Hundreds, tens and ones.",
      formula: "345 = 3 × 100 + 4 × 10 + 5 × 1",
      steps: ["Hundreds digit: 3 → 300.", "Tens digit: 4 → 40.", "Ones digit: 5 → 5.", "300 + 40 + 5 = 345."],
      explanation: "Each place is ten times the place on its right. Breaking a number into place values helps with reading and comparing.",
      answer: "3 hundreds, 4 tens, 5 ones",
      trick: "Read the digits from left to right and give each its place."
    }
  ],
  "c3-tables": [
    {
      problem: "What is 5 × 6?",
      given: "5 groups of 6.",
      find: "Product.",
      formula: "Times table of 5: 5, 10, 15, 20, 25, 30.",
      steps: ["Count in fives six times.", "5, 10, 15, 20, 25, 30.", "5 × 6 = 30."],
      explanation: "Learning times tables makes multiplication and division quick. Division is the reverse: 30 ÷ 5 = 6.",
      answer: "30",
      trick: "Any number times 5 ends in 0 or 5."
    }
  ],
  "c3-shape-frac": [
    {
      problem: "A rectangle is split into 3 equal parts. What fraction is one part?",
      given: "The rectangle has 3 equal parts.",
      find: "Fraction of one part.",
      formula: "One part of 3 equal parts = 1/3.",
      steps: ["Total equal parts = 3.", "One part is 1 of 3.", "Fraction = 1/3."],
      explanation: "When a shape is divided into equal parts, each part is a fraction of the whole. The parts must be the same size.",
      answer: "1/3",
      trick: "The bottom number counts all equal parts."
    }
  ],

  /* ---------- CLASS 4 ---------- */
  "c4-fac": [
    {
      problem: "List all factors of 12.",
      given: "Number = 12.",
      find: "All numbers that divide 12 exactly.",
      formula: "A factor divides the number with no remainder.",
      steps: ["1 × 12 = 12, so 1 and 12.", "2 × 6 = 12, so 2 and 6.", "3 × 4 = 12, so 3 and 4.", "Factors: 1, 2, 3, 4, 6, 12."],
      explanation: "Factors come in pairs that multiply to the number. Checking pairs up to the square root finds them all.",
      answer: "1, 2, 3, 4, 6, 12",
      trick: "Find factor pairs: multiply to get the number."
    }
  ],
  "c4-mult": [
    {
      problem: "List the first five multiples of 4.",
      given: "Number = 4.",
      find: "Multiples 4, 8, 12, 16, 20.",
      formula: "Multiples = number × 1, × 2, × 3 ...",
      steps: ["4 × 1 = 4", "4 × 2 = 8", "4 × 3 = 12", "4 × 4 = 16", "4 × 5 = 20"],
      explanation: "A multiple is the product of a number and a whole number. Multiples never end before the number itself.",
      answer: "4, 8, 12, 16, 20",
      trick: "Keep adding the number to get the next multiple."
    }
  ],
  "c4-tenths": [
    {
      problem: "Write 3/10 as a decimal.",
      given: "Fraction = 3/10.",
      find: "Decimal value.",
      formula: "Tenths: 1/10 = 0.1",
      steps: ["3/10 means 3 tenths.", "One tenth is 0.1.", "So 3/10 = 0.3."],
      explanation: "A decimal is another way to write a fraction with denominator 10, 100 or 1000. The first digit after the point is tenths.",
      answer: "0.3",
      trick: "Put the numerator after the decimal point when the denominator is 10."
    }
  ],
  "c4-perim": [
    {
      problem: "Find the perimeter of a rectangle 7 cm long and 3 cm wide.",
      given: "Length = 7 cm, width = 3 cm.",
      find: "Perimeter.",
      formula: "Perimeter = 2 × (length + width)",
      steps: ["Add length and width: 7 + 3 = 10.", "Double it: 2 × 10 = 20.", "Perimeter = 20 cm."],
      explanation: "Perimeter is the total distance around the outside of a shape. A rectangle has two lengths and two widths.",
      answer: "20 cm",
      trick: "Add all four sides once, or use 2 × (length + width)."
    }
  ],

  /* ---------- CLASS 5 ---------- */
  "c5-ops": [
    {
      problem: "Calculate 4 + 3 × 5 − 6 ÷ 2.",
      given: "Expression: 4 + 3 × 5 − 6 ÷ 2.",
      find: "Final value.",
      formula: "BODMAS: Brackets, Orders, Division/Multiplication, Addition/Subtraction.",
      steps: ["Multiply: 3 × 5 = 15.", "Divide: 6 ÷ 2 = 3.", "Now: 4 + 15 − 3.", "4 + 15 = 19, then 19 − 3 = 16."],
      explanation: "Multiplication and division come before addition and subtraction. Work left to right inside each group.",
      answer: "16",
      trick: "Do × and ÷ first, then + and −."
    }
  ],
  "c5-pct": [
    {
      problem: "What percent is 1/4?",
      given: "Fraction = 1/4.",
      find: "Percentage.",
      formula: "Percent = fraction × 100",
      steps: ["1/4 = 0.25", "0.25 × 100 = 25", "So 1/4 = 25%."],
      explanation: "Percent means out of 100. Multiplying a decimal by 100 converts it to a percentage.",
      answer: "25%",
      trick: "Quarter = 25%, half = 50%, whole = 100%."
    }
  ],
  "c5-area": [
    {
      problem: "Find the area of a rectangle 6 m long and 4 m wide.",
      given: "Length = 6 m, width = 4 m.",
      find: "Area.",
      formula: "Area = length × width",
      steps: ["Multiply 6 × 4 = 24.", "Area = 24 m²."],
      explanation: "Area is the amount of surface inside a shape. It is measured in square units.",
      answer: "24 m²",
      trick: "Always write the unit as square metres, m²."
    }
  ],

  /* ---------- CLASS 6 ---------- */
  "c6-int-ops": [
    {
      problem: "Find (−7) + 3.",
      given: "Integers: −7 and 3.",
      find: "Sum.",
      formula: "Different signs: subtract the smaller absolute value and keep the sign of the larger.",
      steps: ["|−7| = 7, |3| = 3.", "7 − 3 = 4.", "Keep the sign of −7 (larger absolute value): −4."],
      explanation: "On a number line, adding a positive moves right and adding a negative moves left. Starting at −7 and moving 3 steps right gives −4.",
      answer: "−4",
      trick: "Use the number line: move right for positive, left for negative."
    }
  ],
  "c6-add-frac": [
    {
      problem: "Add 1/2 + 1/3.",
      given: "Fractions 1/2 and 1/3.",
      find: "Sum in simplest form.",
      formula: "a/b + c/d = (ad + bc)/bd, or use a common denominator.",
      steps: ["Common denominator: 6.", "1/2 = 3/6.", "1/3 = 2/6.", "3/6 + 2/6 = 5/6."],
      explanation: "Fractions must have the same denominator before adding. Multiply each fraction so the bottoms match.",
      answer: "5/6",
      trick: "The lowest common denominator is the LCM of the denominators."
    }
  ],
  "c6-expr": [
    {
      problem: "Solve x + 3 = 7.",
      given: "Equation: x + 3 = 7.",
      find: "Value of x.",
      formula: "Subtract the same number from both sides.",
      steps: ["x + 3 − 3 = 7 − 3.", "x = 4.", "Check: 4 + 3 = 7 ✓."],
      explanation: "A variable is a letter that stands for an unknown number. We find it by keeping both sides balanced.",
      answer: "x = 4",
      trick: "Undo addition with subtraction."
    }
  ],

  /* ---------- CLASS 7 ---------- */
  "c7-rat-cmp": [
    {
      problem: "Which is greater: −3/4 or −1/2?",
      given: "Two negative rational numbers.",
      find: "The greater number.",
      formula: "Convert to a common denominator: −3/4 = −3/4, −1/2 = −2/4.",
      steps: ["−1/2 = −2/4.", "Compare −3/4 and −2/4.", "−2/4 is closer to zero, so it is greater.", "−1/2 > −3/4."],
      explanation: "For negative numbers, the one closer to zero is greater.",
      answer: "−1/2 is greater",
      trick: "Negative numbers: bigger absolute value means smaller value."
    }
  ],
  "c7-expand": [
    {
      problem: "Expand 2(x + 3).",
      given: "Expression: 2(x + 3).",
      find: "Expanded form.",
      formula: "a(b + c) = ab + ac",
      steps: ["Multiply 2 by x: 2x.", "Multiply 2 by 3: 6.", "Result: 2x + 6."],
      explanation: "The number outside the bracket multiplies every term inside it. This is the distributive property.",
      answer: "2x + 6",
      trick: "Multiply every term inside the bracket."
    }
  ],
  "c7-prop": [
    {
      problem: "If 2 : 3 = x : 12, find x.",
      given: "Proportion 2 : 3 = x : 12.",
      find: "Value of x.",
      formula: "Cross multiply: a/b = c/d → ad = bc.",
      steps: ["2/3 = x/12.", "Cross multiply: 2 × 12 = 3 × x.", "24 = 3x.", "x = 8."],
      explanation: "A proportion says two ratios are equal. Cross multiplication finds the missing value.",
      answer: "x = 8",
      trick: "The product of extremes equals the product of means."
    }
  ],

  /* ---------- CLASS 8 ---------- */
  "c8-irr": [
    {
      problem: "Is √2 rational or irrational?",
      given: "Number: √2.",
      find: "Classification.",
      formula: "Irrational numbers cannot be written as p/q with integers.",
      steps: ["Assume √2 = p/q in lowest terms.", "Then 2q² = p², so p is even.", "This leads to a contradiction.", "So √2 is irrational."],
      explanation: "A rational number can be written as a fraction. √2 cannot, because its decimal expansion never ends or repeats.",
      answer: "Irrational",
      trick: "Square roots of non-perfect squares are irrational."
    }
  ],
  "c8-solve": [
    {
      problem: "Solve 3x − 5 = 10.",
      given: "Equation: 3x − 5 = 10.",
      find: "Value of x.",
      formula: "ax + b = c → x = (c − b)/a",
      steps: ["3x = 10 + 5 = 15.", "x = 15 ÷ 3 = 5.", "Check: 3(5) − 5 = 10 ✓."],
      explanation: "Keep both sides balanced. Undo the subtraction first, then divide by the coefficient.",
      answer: "x = 5",
      trick: "Undo operations in reverse order."
    }
  ],
  "c8-circle": [
    {
      problem: "Find the area of a circle with radius 7 cm. (Use π = 22/7)",
      given: "Radius r = 7 cm, π = 22/7.",
      find: "Area.",
      formula: "Area = πr²",
      steps: ["r² = 49.", "Area = 22/7 × 49.", "= 22 × 7 = 154 cm²."],
      explanation: "The area of a circle depends on the square of its radius. π is approximately 3.14 or 22/7.",
      answer: "154 cm²",
      trick: "Choose π = 22/7 when the radius is a multiple of 7."
    }
  ],

  /* ---------- CLASS 9 ---------- */
  "c9-exp": [
    {
      problem: "Simplify 2³ × 2⁴.",
      given: "Expression: 2³ × 2⁴.",
      find: "Simplified form.",
      formula: "aᵐ × aⁿ = aᵐ⁺ⁿ",
      steps: ["Same base 2.", "Add exponents: 3 + 4 = 7.", "2⁷ = 128."],
      explanation: "When multiplying powers with the same base, add the exponents.",
      answer: "2⁷ = 128",
      trick: "Multiplying same bases: add powers."
    }
  ],
  "c9-logbasic": [
    {
      problem: "Evaluate log₃(81).",
      given: "Base 3, number 81.",
      find: "The power of 3 that gives 81.",
      formula: "logₐ(b) = c means aᶜ = b",
      steps: ["3¹ = 3, 3² = 9, 3³ = 27, 3⁴ = 81.", "So log₃(81) = 4."],
      explanation: "A logarithm asks which exponent gives the number. Here 3 must be raised to the power 4.",
      answer: "4",
      trick: "Repeatedly multiply the base until you reach the number."
    }
  ],
  "c9-ident": [
    {
      problem: "Expand (a + b)².",
      given: "Expression: (a + b)².",
      find: "Expanded form.",
      formula: "(a + b)² = a² + 2ab + b²",
      steps: ["Write (a + b)(a + b).", "a·a + a·b + b·a + b·b.", "a² + 2ab + b²."],
      explanation: "This identity is used often. The middle term is twice the product of a and b.",
      answer: "a² + 2ab + b²",
      trick: "Square the first, square the second, double the product in the middle."
    }
  ],

  /* ---------- CLASS 10 ---------- */
  "c10-factor": [
    {
      problem: "Solve x² − 5x + 6 = 0 by factoring.",
      given: "Equation: x² − 5x + 6 = 0.",
      find: "Roots.",
      formula: "Find two numbers with product c and sum b.",
      steps: ["Product 6, sum −5: −2 and −3.", "(x − 2)(x − 3) = 0.", "x = 2 or x = 3."],
      explanation: "If a product is zero, one of its factors must be zero.",
      answer: "x = 2 or x = 3",
      trick: "Check: 2 + 3 = 5 and 2 × 3 = 6."
    }
  ],
  "c10-disc": [
    {
      problem: "Find the nature of roots of 2x² + 3x + 5 = 0.",
      given: "a = 2, b = 3, c = 5.",
      find: "Nature of roots.",
      formula: "D = b² − 4ac",
      steps: ["D = 3² − 4(2)(5).", "D = 9 − 40 = −31.", "D < 0, so no real roots."],
      explanation: "The discriminant tells whether roots are real and distinct, real and equal, or not real.",
      answer: "No real roots (D = −31)",
      trick: "D > 0: two real roots. D = 0: equal roots. D < 0: no real roots."
    }
  ],
  "c10-ratios": [
    {
      problem: "In a right triangle, opposite = 3 and hypotenuse = 5. Find sin θ.",
      given: "Opposite = 3, hypotenuse = 5.",
      find: "sin θ.",
      formula: "sin θ = opposite / hypotenuse (SOH)",
      steps: ["sin θ = 3/5.", "= 0.6."],
      explanation: "Trigonometric ratios link angles to side lengths in right triangles.",
      answer: "sin θ = 3/5 = 0.6",
      trick: "SOH CAH TOA."
    }
  ],

  /* ---------- CLASS 11 ---------- */
  "c11-complex": [
    {
      problem: "Find (2 + 3i) + (1 − i).",
      given: "Complex numbers 2 + 3i and 1 − i.",
      find: "Sum.",
      formula: "(a + bi) + (c + di) = (a + c) + (b + d)i",
      steps: ["Real parts: 2 + 1 = 3.", "Imaginary parts: 3 + (−1) = 2.", "Result: 3 + 2i."],
      explanation: "Add real parts and imaginary parts separately, since i² = −1 only matters when multiplying.",
      answer: "3 + 2i",
      trick: "Group real and imaginary parts."
    }
  ],
  "c11-setops": [
    {
      problem: "If A = {1, 2, 3} and B = {2, 3, 4}, find A ∪ B and A ∩ B.",
      given: "Two sets A and B.",
      find: "Union and intersection.",
      formula: "A ∪ B = all elements in A or B. A ∩ B = elements in both.",
      steps: ["A ∪ B = {1, 2, 3, 4}.", "A ∩ B = {2, 3}."],
      explanation: "Union combines sets; intersection keeps only shared elements.",
      answer: "A ∪ B = {1,2,3,4}, A ∩ B = {2,3}",
      trick: "Union: 'or'. Intersection: 'and'."
    }
  ],
  "c11-det": [
    {
      problem: "Find the determinant of [[4, 2], [1, 3]].",
      given: "Matrix [[4, 2], [1, 3]].",
      find: "Determinant.",
      formula: "det [[a,b],[c,d]] = ad − bc",
      steps: ["a = 4, b = 2, c = 1, d = 3.", "ad = 12, bc = 2.", "det = 12 − 2 = 10."],
      explanation: "The determinant of a 2×2 matrix is a single number that tells whether the matrix is invertible.",
      answer: "10",
      trick: "Multiply the main diagonal, subtract the other diagonal product."
    }
  ],

  /* ---------- CLASS 12 ---------- */
  "c12-lim": [
    {
      problem: "Evaluate lim (x→2) (x² + 1).",
      given: "Function x² + 1, x approaches 2.",
      find: "The limit.",
      formula: "For polynomials, lim = f(a).",
      steps: ["Substitute x = 2.", "2² + 1 = 5.", "Limit = 5."],
      explanation: "A limit describes the value a function approaches. For continuous functions, substitution gives the answer.",
      answer: "5",
      trick: "Try direct substitution first."
    }
  ],
  "c12-power": [
    {
      problem: "Differentiate f(x) = 4x³ − 2x.",
      given: "f(x) = 4x³ − 2x.",
      find: "f'(x).",
      formula: "d/dx xⁿ = n·xⁿ⁻¹",
      steps: ["4x³ → 12x².", "−2x → −2.", "f'(x) = 12x² − 2."],
      explanation: "The derivative gives the rate of change. Apply the power rule term by term.",
      answer: "f'(x) = 12x² − 2",
      trick: "The derivative of a constant is 0."
    }
  ],
  "c12-powint": [
    {
      problem: "Find ∫ 3x² dx.",
      given: "Integrand 3x².",
      find: "Antiderivative.",
      formula: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C",
      steps: ["Increase power: 2 → 3.", "Divide by 3: 3x³/3 = x³.", "Add C: x³ + C."],
      explanation: "Integration reverses differentiation. The constant of integration C is always added.",
      answer: "x³ + C",
      trick: "Differentiate your answer to check it."
    }
  ],

  /* ---------- COLLEGE ---------- */
  "col-partial": [
    {
      problem: "Find ∂/∂x (x²y) and ∂/∂y (x²y).",
      given: "f(x, y) = x²y.",
      find: "Partial derivatives.",
      formula: "Treat other variables as constants.",
      steps: ["∂/∂x: treat y as constant → 2xy.", "∂/∂y: treat x as constant → x²."],
      explanation: "A partial derivative measures change with respect to one variable while holding the others fixed.",
      answer: "2xy and x²",
      trick: "Hold other variables constant like numbers."
    }
  ],
  "col-vec": [
    {
      problem: "Find the dot product of u = (1, 2, 3) and v = (4, −1, 2).",
      given: "Vectors u and v in ℝ³.",
      find: "u · v.",
      formula: "u·v = u₁v₁ + u₂v₂ + u₃v₃",
      steps: ["1×4 = 4.", "2×(−1) = −2.", "3×2 = 6.", "Sum: 4 − 2 + 6 = 8."],
      explanation: "The dot product is a scalar that measures how much two vectors point in the same direction.",
      answer: "8",
      trick: "Multiply matching components, then add."
    }
  ],
  "col-sep": [
    {
      problem: "Solve dy/dx = 2y with y(0) = 3.",
      given: "dy/dx = 2y, y(0) = 3.",
      find: "y(x).",
      formula: "dy/dx = ky → y = Ceᵏˣ",
      steps: ["Separate: dy/y = 2 dx.", "Integrate: ln|y| = 2x + c.", "y = Ce²ˣ.", "y(0) = 3 gives C = 3.", "y = 3e²ˣ."],
      explanation: "Separable equations are solved by separating variables and integrating both sides.",
      answer: "y = 3e²ˣ",
      trick: "Use the initial condition to find the constant."
    }
  ],

  /* ---------- UNIVERSITY ---------- */
  "uni-seq": [
    {
      problem: "Show that the sequence aₙ = 1/n converges to 0.",
      given: "aₙ = 1/n.",
      find: "The limit.",
      formula: "aₙ → L means for every ε > 0 there is N with |aₙ − L| < ε for n > N.",
      steps: ["Let ε > 0.", "Choose N > 1/ε.", "For n > N: |1/n − 0| = 1/n < ε."],
      explanation: "Convergence is defined with epsilon and N. This gives a rigorous proof of the limit.",
      answer: "Converges to 0",
      trick: "Pick N larger than 1/ε."
    }
  ],
  "uni-group": [
    {
      problem: "Is (Z, +) a group?",
      given: "Set of integers with addition.",
      find: "Whether the group axioms hold.",
      formula: "Closure, associativity, identity, inverses.",
      steps: ["Closure: sum of integers is an integer.", "Associativity holds.", "Identity is 0.", "Inverse of n is −n.", "So (Z, +) is a group."],
      explanation: "A group is a set with an operation satisfying four axioms. (Z, +) satisfies all four.",
      answer: "Yes, (Z, +) is a group",
      trick: "Check the four axioms one by one."
    }
  ],
  "uni-fourier": [
    {
      problem: "Find the Fourier coefficient a₀ for f(x) = 1 on (−π, π).",
      given: "f(x) = 1 on (−π, π).",
      find: "a₀.",
      formula: "a₀ = (1/π) ∫ from −π to π f(x) dx",
      steps: ["a₀ = (1/π) ∫ 1 dx.", "∫ from −π to π of 1 dx = 2π.", "a₀ = (1/π)(2π) = 2."],
      explanation: "Fourier coefficients measure how much each sine and cosine contributes to a periodic function.",
      answer: "a₀ = 2",
      trick: "Constant functions have only a₀ term."
    }
  ]
};