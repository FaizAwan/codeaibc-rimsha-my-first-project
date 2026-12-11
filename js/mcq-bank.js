/*
  mcq-bank.js
  -----------
  Separate MCQ database for every class / level.
  Structure:
    MCQ_BANK[classId] = {
      chapters: [ { id, name, questions: { easy: [], medium: [], advanced: [] } } ]
    }
  Each question:
    { q: "question text", options: ["A","B","C","D"], answer: 0-3,
      explanation: "why the answer is correct", steps: ["step", ...] (optional) }
  Questions are never shared between classes.
*/

const MCQ_BANK = {

  class1: {
    chapters: [
      {
        id: "numbers-1-20", name: "Numbers 1 to 20",
        questions: {
          easy: [
            { q: "Which number comes after 7?", options: ["6", "8", "9", "5"], answer: 1,
              explanation: "Counting forward, the number after 7 is 8.", steps: ["7 → 8"] },
            { q: "How many fingers are on one hand?", options: ["4", "6", "5", "10"], answer: 2,
              explanation: "Each hand has 5 fingers.", steps: [] },
            { q: "What is 3 + 2?", options: ["4", "5", "6", "1"], answer: 1,
              explanation: "Start at 3 and count 2 more: 4, 5. So 3 + 2 = 5.", steps: ["3 + 2 = 5"] }
          ],
          medium: [
            { q: "What number is between 12 and 14?", options: ["11", "15", "13", "16"], answer: 2,
              explanation: "The numbers in order are 12, 13, 14. So 13 is between them.", steps: [] },
            { q: "What is 10 − 4?", options: ["5", "6", "7", "4"], answer: 1,
              explanation: "Start at 10 and take away 4: 9, 8, 7, 6. So the answer is 6.", steps: ["10 − 4 = 6"] }
          ],
          advanced: [
            { q: "What is 9 + 6 − 5?", options: ["8", "10", "11", "12"], answer: 2,
              explanation: "Add first: 9 + 6 = 15. Then subtract: 15 − 5 = 10. Left to right gives 10.", steps: ["9 + 6 = 15", "15 − 5 = 10"] }
          ]
        }
      },
      {
        id: "shapes-1", name: "Basic Shapes",
        questions: {
          easy: [
            { q: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1,
              explanation: "The word triangle means three angles, and a triangle has 3 sides.", steps: [] },
            { q: "Which shape is round?", options: ["Square", "Triangle", "Circle", "Rectangle"], answer: 2,
              explanation: "A circle has no corners and is perfectly round.", steps: [] }
          ],
          medium: [
            { q: "How many corners does a square have?", options: ["3", "4", "5", "6"], answer: 1,
              explanation: "A square has 4 equal sides and 4 corners.", steps: [] }
          ],
          advanced: [
            { q: "A rectangle has 4 sides. If two sides are 5 cm long, what is the total length of all four sides if the other two are 3 cm each?", options: ["10 cm", "13 cm", "16 cm", "11 cm"], answer: 2,
              explanation: "Add all four sides: 5 + 5 + 3 + 3 = 16 cm.", steps: ["5 + 5 = 10", "3 + 3 = 6", "10 + 6 = 16"] }
          ]
        }
      }
    ]
  },

  class2: {
    chapters: [
      {
        id: "addition-100", name: "Addition up to 100",
        questions: {
          easy: [
            { q: "What is 24 + 15?", options: ["38", "39", "49", "40"], answer: 1,
              explanation: "Add tens: 20 + 10 = 30. Add ones: 4 + 5 = 9. Total = 39.", steps: ["20 + 10 = 30", "4 + 5 = 9", "30 + 9 = 39"] },
            { q: "What is 50 + 20?", options: ["60", "70", "80", "30"], answer: 1,
              explanation: "5 tens plus 2 tens equals 7 tens, which is 70.", steps: ["50 + 20 = 70"] }
          ],
          medium: [
            { q: "What is 47 + 36?", options: ["73", "83", "74", "84"], answer: 1,
              explanation: "Tens: 40 + 30 = 70. Ones: 7 + 6 = 13. Total: 70 + 13 = 83.", steps: ["40 + 30 = 70", "7 + 6 = 13", "70 + 13 = 83"] }
          ],
          advanced: [
            { q: "Ali has 35 marbles. He wins 28 more. How many marbles does he have now?", options: ["53", "63", "62", "73"], answer: 1,
              explanation: "35 + 28: tens 30 + 20 = 50, ones 5 + 8 = 13, total 63.", steps: ["35 + 28", "50 + 13 = 63"] }
          ]
        }
      },
      {
        id: "time-2", name: "Time",
        questions: {
          easy: [
            { q: "How many minutes are in one hour?", options: ["50", "100", "60", "24"], answer: 2,
              explanation: "One hour has 60 minutes.", steps: [] }
          ],
          medium: [
            { q: "If it is 3 o'clock, what time will it be 2 hours later?", options: ["4 o'clock", "5 o'clock", "1 o'clock", "6 o'clock"], answer: 1,
              explanation: "3 + 2 = 5, so it will be 5 o'clock.", steps: ["3 + 2 = 5"] }
          ],
          advanced: [
            { q: "A movie starts at 4:30 and lasts 90 minutes. What time does it end?", options: ["5:30", "6:00", "6:30", "5:00"], answer: 1,
              explanation: "90 minutes = 1 hour 30 minutes. 4:30 + 1 h = 5:30, + 30 min = 6:00.", steps: ["4:30 + 1 hour = 5:30", "5:30 + 30 min = 6:00"] }
          ]
        }
      }
    ]
  },

  class3: {
    chapters: [
      {
        id: "multiplication-basics", name: "Multiplication",
        questions: {
          easy: [
            { q: "What is 4 × 3?", options: ["7", "12", "10", "14"], answer: 1,
              explanation: "4 groups of 3 equals 12.", steps: ["3 + 3 + 3 + 3 = 12"] },
            { q: "What is 5 × 5?", options: ["10", "20", "25", "15"], answer: 2,
              explanation: "5 multiplied by 5 equals 25.", steps: [] }
          ],
          medium: [
            { q: "What is 6 × 7?", options: ["36", "42", "48", "49"], answer: 1,
              explanation: "6 × 7 = 42.", steps: ["6 × 7 = 42"] }
          ],
          advanced: [
            { q: "A box holds 8 pencils. How many pencils are in 9 boxes?", options: ["72", "63", "81", "78"], answer: 0,
              explanation: "Multiply the pencils per box by the number of boxes: 8 × 9 = 72.", steps: ["8 × 9 = 72"] }
          ]
        }
      },
      {
        id: "fractions-3", name: "Simple Fractions",
        questions: {
          easy: [
            { q: "In the fraction 1/2, what is the denominator?", options: ["1", "2", "3", "12"], answer: 1,
              explanation: "The denominator is the bottom number, which is 2.", steps: [] }
          ],
          medium: [
            { q: "Which fraction is equal to a half?", options: ["2/4", "1/4", "3/4", "2/3"], answer: 0,
              explanation: "2/4 divided by 2 top and bottom gives 1/2.", steps: ["2 ÷ 2 = 1", "4 ÷ 2 = 2", "so 2/4 = 1/2"] }
          ],
          advanced: [
            { q: "What is 1/3 + 1/3?", options: ["2/6", "2/3", "1/6", "1/3"], answer: 1,
              explanation: "The denominators match (3), so add the numerators: 1 + 1 = 2. Result 2/3.", steps: ["1 + 1 = 2", "2/3"] }
          ]
        }
      }
    ]
  },

  class4: {
    chapters: [
      {
        id: "place-value-4", name: "Place Value and Large Numbers",
        questions: {
          easy: [
            { q: "In the number 4,562, what is the value of the digit 5?", options: ["5", "50", "500", "5000"], answer: 2,
              explanation: "The digit 5 is in the hundreds place, so its value is 500.", steps: [] }
          ],
          medium: [
            { q: "Write 3,408 in words.", options: ["Three thousand four hundred eight", "Three hundred forty eight", "Thirty four hundred eight", "Three thousand forty eight"], answer: 0,
              explanation: "3 thousands, 4 hundreds, 0 tens, 8 ones: three thousand four hundred eight.", steps: [] }
          ],
          advanced: [
            { q: "What is 1,250 × 4?", options: ["4,000", "5,000", "6,000", "5,500"], answer: 1,
              explanation: "1,250 × 4 = 1,000 × 4 + 250 × 4 = 4,000 + 1,000 = 5,000.", steps: ["1,000 × 4 = 4,000", "250 × 4 = 1,000", "4,000 + 1,000 = 5,000"] }
          ]
        }
      },
      {
        id: "area-4", name: "Area and Perimeter",
        questions: {
          easy: [
            { q: "What is the perimeter of a square with side 4 cm?", options: ["8 cm", "12 cm", "16 cm", "4 cm"], answer: 2,
              explanation: "Perimeter = 4 × side = 4 × 4 = 16 cm.", steps: ["4 × 4 = 16"] }
          ],
          medium: [
            { q: "What is the area of a rectangle 6 cm by 3 cm?", options: ["9 cm²", "18 cm²", "12 cm²", "36 cm²"], answer: 1,
              explanation: "Area = length × width = 6 × 3 = 18 cm².", steps: ["6 × 3 = 18"] }
          ],
          advanced: [
            { q: "A rectangle has perimeter 20 cm and length 6 cm. What is its width?", options: ["4 cm", "6 cm", "8 cm", "14 cm"], answer: 0,
              explanation: "Perimeter = 2(length + width). 20 = 2(6 + w), so 6 + w = 10, w = 4 cm.", steps: ["20 ÷ 2 = 10", "10 − 6 = 4"] }
          ]
        }
      }
    ]
  },

  class5: {
    chapters: [
      {
        id: "decimals-5", name: "Decimals",
        questions: {
          easy: [
            { q: "What is 0.5 + 0.3?", options: ["0.8", "0.53", "0.35", "0.2"], answer: 0,
              explanation: "5 tenths + 3 tenths = 8 tenths = 0.8.", steps: ["0.5 + 0.3 = 0.8"] }
          ],
          medium: [
            { q: "Which is larger: 0.7 or 0.65?", options: ["0.65", "0.7", "They are equal", "Cannot tell"], answer: 1,
              explanation: "0.70 is greater than 0.65 because 70 hundredths is more than 65 hundredths.", steps: ["0.70 > 0.65"] }
          ],
          advanced: [
            { q: "What is 2.5 × 4?", options: ["8", "10", "12", "9"], answer: 1,
              explanation: "2.5 × 4 = 2 × 4 + 0.5 × 4 = 8 + 2 = 10.", steps: ["2 × 4 = 8", "0.5 × 4 = 2", "8 + 2 = 10"] }
          ]
        }
      },
      {
        id: "fractions-5", name: "Fractions: Adding and Comparing",
        questions: {
          easy: [
            { q: "Which fraction is bigger, 1/2 or 1/4?", options: ["1/4", "1/2", "Equal", "Cannot tell"], answer: 1,
              explanation: "A half is two quarters, so 1/2 is bigger than 1/4.", steps: ["1/2 = 2/4 > 1/4"] }
          ],
          medium: [
            { q: "What is 1/2 + 1/3?", options: ["2/5", "5/6", "1/5", "2/6"], answer: 1,
              explanation: "LCD = 6. 1/2 = 3/6 and 1/3 = 2/6. Sum = 5/6.", steps: ["1/2 = 3/6", "1/3 = 2/6", "3/6 + 2/6 = 5/6"] }
          ],
          advanced: [
            { q: "What is 3/4 − 1/8?", options: ["2/4", "5/8", "1/2", "3/8"], answer: 1,
              explanation: "3/4 = 6/8. Then 6/8 − 1/8 = 5/8.", steps: ["3/4 = 6/8", "6/8 − 1/8 = 5/8"] }
          ]
        }
      }
    ]
  },

  class6: {
    chapters: [
      {
        id: "integers-6", name: "Integers",
        questions: {
          easy: [
            { q: "What is (−3) + 5?", options: ["−8", "2", "8", "−2"], answer: 1,
              explanation: "Start at −3 and move 5 steps right: 2.", steps: ["−3 + 5 = 2"] }
          ],
          medium: [
            { q: "What is (−4) × (−6)?", options: ["−24", "24", "−10", "10"], answer: 1,
              explanation: "A negative times a negative gives a positive: 4 × 6 = 24.", steps: ["(−)(−) = (+)", "4 × 6 = 24"] }
          ],
          advanced: [
            { q: "What is −12 ÷ 4 + (−3)?", options: ["−6", "6", "−9", "0"], answer: 0,
              explanation: "−12 ÷ 4 = −3. Then −3 + (−3) = −6.", steps: ["−12 ÷ 4 = −3", "−3 + (−3) = −6"] }
          ]
        }
      },
      {
        id: "ratio-6", name: "Ratio and Proportion",
        questions: {
          easy: [
            { q: "Simplify the ratio 6 : 9.", options: ["2 : 3", "3 : 2", "6 : 3", "1 : 2"], answer: 0,
              explanation: "Divide both terms by 3: 6 ÷ 3 = 2 and 9 ÷ 3 = 3, so 2 : 3.", steps: ["HCF of 6 and 9 is 3", "2 : 3"] }
          ],
          medium: [
            { q: "If 2 pens cost Rs 60, how much do 5 pens cost at the same rate?", options: ["Rs 120", "Rs 150", "Rs 200", "Rs 90"], answer: 1,
              explanation: "One pen = Rs 30. Five pens = 5 × 30 = Rs 150.", steps: ["60 ÷ 2 = 30", "30 × 5 = 150"] }
          ],
          advanced: [
            { q: "The ratio of boys to girls is 3 : 5. If there are 40 students in total, how many girls are there?", options: ["15", "25", "20", "24"], answer: 1,
              explanation: "Total parts = 8. Each part = 40 ÷ 8 = 5. Girls = 5 × 5 = 25.", steps: ["3 + 5 = 8", "40 ÷ 8 = 5", "5 × 5 = 25"] }
          ]
        }
      }
    ]
  },

  class7: {
    chapters: [
      {
        id: "algebra-7", name: "Simple Linear Equations",
        questions: {
          easy: [
            { q: "Solve x + 4 = 9.", options: ["x = 5", "x = 13", "x = 4", "x = 9"], answer: 0,
              explanation: "Subtract 4 from both sides: x = 9 − 4 = 5.", steps: ["x = 9 − 4", "x = 5"] }
          ],
          medium: [
            { q: "Solve 3x = 21.", options: ["x = 7", "x = 18", "x = 24", "x = 3"], answer: 0,
              explanation: "Divide both sides by 3: x = 21 ÷ 3 = 7.", steps: ["x = 21 ÷ 3", "x = 7"] }
          ],
          advanced: [
            { q: "Solve 2x + 7 = 19.", options: ["x = 6", "x = 13", "x = 5", "x = 12"], answer: 0,
              explanation: "2x = 19 − 7 = 12, so x = 12 ÷ 2 = 6.", steps: ["2x = 12", "x = 6"] }
          ]
        }
      },
      {
        id: "percent-7", name: "Percentage",
        questions: {
          easy: [
            { q: "What is 50% of 200?", options: ["50", "100", "150", "20"], answer: 1,
              explanation: "50% is half, and half of 200 is 100.", steps: ["200 ÷ 2 = 100"] }
          ],
          medium: [
            { q: "What is 15% of 60?", options: ["6", "9", "12", "15"], answer: 1,
              explanation: "15% of 60 = 0.15 × 60 = 9.", steps: ["0.15 × 60 = 9"] }
          ],
          advanced: [
            { q: "A jacket costs Rs 1,200 after a 25% discount. What was its original price?", options: ["Rs 1,500", "Rs 1,600", "Rs 900", "Rs 1,400"], answer: 1,
              explanation: "Paying 75% of the original price = 1,200. Original = 1,200 ÷ 0.75 = Rs 1,600.", steps: ["0.75 × P = 1,200", "P = 1,600"] }
          ]
        }
      }
    ]
  },

  class8: {
    chapters: [
      {
        id: "linear-8", name: "Linear Equations in One Variable",
        questions: {
          easy: [
            { q: "Solve 5x = 35.", options: ["x = 7", "x = 30", "x = 40", "x = 5"], answer: 0,
              explanation: "x = 35 ÷ 5 = 7.", steps: ["x = 35 ÷ 5", "x = 7"] }
          ],
          medium: [
            { q: "Solve 4x − 6 = 18.", options: ["x = 6", "x = 3", "x = 12", "x = 24"], answer: 0,
              explanation: "4x = 18 + 6 = 24, so x = 24 ÷ 4 = 6.", steps: ["4x = 24", "x = 6"] }
          ],
          advanced: [
            { q: "Solve 3(x + 2) = 2x + 11.", options: ["x = 5", "x = 7", "x = 4", "x = 6"], answer: 0,
              explanation: "Expand: 3x + 6 = 2x + 11. Subtract 2x: x + 6 = 11. So x = 5.", steps: ["3x + 6 = 2x + 11", "x = 5"] }
          ]
        }
      },
      {
        id: "pythagoras-8", name: "Pythagoras Theorem",
        questions: {
          easy: [
            { q: "In a right triangle, legs are 3 and 4. What is the hypotenuse?", options: ["5", "7", "6", "12"], answer: 0,
              explanation: "c² = 3² + 4² = 9 + 16 = 25, so c = 5.", steps: ["9 + 16 = 25", "√25 = 5"] }
          ],
          medium: [
            { q: "Hypotenuse = 13, one leg = 5. Find the other leg.", options: ["8", "12", "10", "18"], answer: 1,
              explanation: "b² = 13² − 5² = 169 − 25 = 144, so b = 12.", steps: ["169 − 25 = 144", "√144 = 12"] }
          ],
          advanced: [
            { q: "A ladder 10 m long leans against a wall, its foot 6 m from the wall. How high does it reach?", options: ["8 m", "7 m", "9 m", "16 m"], answer: 0,
              explanation: "h² = 10² − 6² = 100 − 36 = 64, so h = 8 m.", steps: ["100 − 36 = 64", "√64 = 8"] }
          ]
        }
      }
    ]
  },

  class9: {
    chapters: [
      {
        id: "real-numbers-9", name: "Real Numbers",
        questions: {
          easy: [
            { q: "Which of these is an irrational number?", options: ["1/2", "√2", "0.75", "−3"], answer: 1,
              explanation: "√2 cannot be written as a fraction of integers, so it is irrational.", steps: [] }
          ],
          medium: [
            { q: "What is the HCF of 24 and 36?", options: ["6", "12", "8", "4"], answer: 1,
              explanation: "24 = 2³ × 3, 36 = 2² × 3². Common lowest powers: 2² × 3 = 12.", steps: ["24 = 2³ × 3", "36 = 2² × 3²", "HCF = 12"] }
          ],
          advanced: [
            { q: "Using Euclid's algorithm, the HCF of 56 and 98 is:", options: ["7", "14", "2", "28"], answer: 1,
              explanation: "98 = 56 × 1 + 42; 56 = 42 × 1 + 14; 42 = 14 × 3 + 0. HCF = 14.", steps: ["98 = 56 × 1 + 42", "56 = 42 × 1 + 14", "42 = 14 × 3", "HCF = 14"] }
          ]
        }
      },
      {
        id: "logarithms-9", name: "Logarithms",
        questions: {
          easy: [
            { q: "What is log₁₀(1000)?", options: ["2", "3", "4", "10"], answer: 1,
              explanation: "10³ = 1000, so log₁₀(1000) = 3.", steps: ["10³ = 1000"] }
          ],
          medium: [
            { q: "What is log₂(32)?", options: ["4", "5", "6", "16"], answer: 1,
              explanation: "2⁵ = 32, so log₂(32) = 5.", steps: ["2 × 2 × 2 × 2 × 2 = 32"] }
          ],
          advanced: [
            { q: "Simplify log₁₀(4) + log₁₀(25).", options: ["log₁₀(29)", "2", "log₁₀(100)", "1"], answer: 1,
              explanation: "log a + log b = log(ab) = log(100) = 2.", steps: ["log(4 × 25)", "log(100) = 2"] }
          ]
        }
      },
      {
        id: "sets-9", name: "Sets and Functions",
        questions: {
          easy: [
            { q: "If A = {1, 2, 3} and B = {3, 4}, what is A ∪ B?", options: ["{3}", "{1, 2, 3, 4}", "{1, 2}", "{4}"], answer: 1,
              explanation: "A union B contains all elements of both sets: {1, 2, 3, 4}.", steps: [] }
          ],
          medium: [
            { q: "If f(x) = 2x + 3, what is f(4)?", options: ["8", "11", "14", "12"], answer: 1,
              explanation: "f(4) = 2 × 4 + 3 = 8 + 3 = 11.", steps: ["2 × 4 = 8", "8 + 3 = 11"] }
          ],
          advanced: [
            { q: "If A = {1, 2, 3, 4} and B = {3, 4, 5}, what is A ∩ B?", options: ["{1, 2, 5}", "{3, 4}", "{3, 4, 5}", "{1, 2}"], answer: 1,
              explanation: "The intersection holds elements common to both sets: 3 and 4.", steps: ["Common elements: 3, 4"] }
          ]
        }
      },
      {
        id: "algebra-9", name: "Algebraic Expressions and Factorization",
        questions: {
          easy: [
            { q: "Expand (x + 3)(x + 2).", options: ["x² + 5x + 6", "x² + 6", "x² + 5x + 5", "x² + 6x + 5"], answer: 0,
              explanation: "x·x + 2x + 3x + 6 = x² + 5x + 6.", steps: ["x² + 2x + 3x + 6", "x² + 5x + 6"] }
          ],
          medium: [
            { q: "Factorise x² − 9.", options: ["(x − 3)²", "(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x + 9)(x − 1)"], answer: 1,
              explanation: "This is a difference of squares: a² − b² = (a − b)(a + b).", steps: ["x² − 3²", "(x − 3)(x + 3)"] }
          ],
          advanced: [
            { q: "Factorise x² + 7x + 12.", options: ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x + 1)(x + 12)", "(x + 3)(x + 5)"], answer: 0,
              explanation: "Find two numbers with product 12 and sum 7: 3 and 4. So (x + 3)(x + 4).", steps: ["3 × 4 = 12", "3 + 4 = 7"] }
          ]
        }
      },
      {
        id: "linear-9", name: "Linear Equations and Coordinate Geometry",
        questions: {
          easy: [
            { q: "Solve 2x − 4 = 10.", options: ["x = 3", "x = 7", "x = 6", "x = 14"], answer: 1,
              explanation: "2x = 14, so x = 7.", steps: ["2x = 14", "x = 7"] }
          ],
          medium: [
            { q: "The point (3, 4) lies in which quadrant?", options: ["First", "Second", "Third", "Fourth"], answer: 0,
              explanation: "Both x and y are positive, which is the first quadrant.", steps: [] }
          ],
          advanced: [
            { q: "What is the distance between the points (0, 0) and (3, 4)?", options: ["5", "7", "1", "12"], answer: 0,
              explanation: "Distance = √(3² + 4²) = √25 = 5.", steps: ["√(9 + 16)", "√25 = 5"] }
          ]
        }
      },
      {
        id: "geometry-9", name: "Geometry: Triangles and Circles",
        questions: {
          easy: [
            { q: "The angles of a triangle add up to:", options: ["90°", "180°", "270°", "360°"], answer: 1,
              explanation: "The sum of interior angles of any triangle is 180°.", steps: [] }
          ],
          medium: [
            { q: "Two angles of a triangle are 50° and 60°. What is the third angle?", options: ["60°", "70°", "80°", "90°"], answer: 1,
              explanation: "180 − (50 + 60) = 70°.", steps: ["50 + 60 = 110", "180 − 110 = 70"] }
          ],
          advanced: [
            { q: "A circle has radius 7 cm. What is its circumference? (Use π = 22/7)", options: ["22 cm", "44 cm", "154 cm", "49 cm"], answer: 1,
              explanation: "C = 2πr = 2 × 22/7 × 7 = 44 cm.", steps: ["2 × 22/7 × 7", "44 cm"] }
          ]
        }
      }
    ]
  },

  class10: {
    chapters: [
      {
        id: "quadratic-10", name: "Quadratic Equations",
        questions: {
          easy: [
            { q: "Which is a quadratic equation?", options: ["2x + 3 = 0", "x² + 2x = 0", "x³ = 1", "3 = 3"], answer: 1,
              explanation: "A quadratic has the highest power of x equal to 2.", steps: [] }
          ],
          medium: [
            { q: "Solve x² − 5x + 6 = 0.", options: ["x = 2, 3", "x = 1, 6", "x = −2, −3", "x = 5, 6"], answer: 0,
              explanation: "(x − 2)(x − 3) = 0, so x = 2 or x = 3.", steps: ["(x − 2)(x − 3) = 0"] }
          ],
          advanced: [
            { q: "For x² + kx + 9 = 0 to have equal roots, the value of k is:", options: ["±3", "±6", "±9", "0"], answer: 1,
              explanation: "Equal roots require discriminant = 0: k² − 36 = 0, so k = ±6.", steps: ["k² − 4(1)(9) = 0", "k² = 36", "k = ±6"] }
          ]
        }
      },
      {
        id: "trig-10", name: "Trigonometry",
        questions: {
          easy: [
            { q: "What is sin 30°?", options: ["1/2", "√3/2", "1", "0"], answer: 0,
              explanation: "sin 30° = 1/2, a standard value.", steps: [] }
          ],
          medium: [
            { q: "What is cos 60°?", options: ["√3/2", "1/2", "0", "1"], answer: 1,
              explanation: "cos 60° = 1/2.", steps: [] }
          ],
          advanced: [
            { q: "What is the value of sin²30° + cos²30°?", options: ["0", "1/2", "1", "2"], answer: 2,
              explanation: "The identity sin²θ + cos²θ = 1 holds for every angle.", steps: ["sin²θ + cos²θ = 1"] }
          ]
        }
      },
      {
        id: "stats-10", name: "Statistics",
        questions: {
          easy: [
            { q: "Find the mean of 2, 4, 6, 8.", options: ["4", "5", "6", "20"], answer: 1,
              explanation: "Sum = 20, count = 4, mean = 20 ÷ 4 = 5.", steps: ["2 + 4 + 6 + 8 = 20", "20 ÷ 4 = 5"] }
          ],
          medium: [
            { q: "What is the median of 3, 7, 1, 9, 5?", options: ["5", "7", "3", "9"], answer: 0,
              explanation: "Sorted: 1, 3, 5, 7, 9. Middle value is 5.", steps: ["1, 3, 5, 7, 9", "median = 5"] }
          ],
          advanced: [
            { q: "A fair die is rolled. What is the probability of getting an even number?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2,
              explanation: "Even outcomes: 2, 4, 6 (3 outcomes) out of 6. Probability = 3/6 = 1/2.", steps: ["3 favourable / 6 total", "= 1/2"] }
          ]
        }
      }
    ]
  },

  class11: {
    chapters: [
      {
        id: "sequences-11", name: "Sequences and Series",
        questions: {
          easy: [
            { q: "What is the 5th term of the AP 2, 4, 6, ...?", options: ["8", "10", "12", "9"], answer: 1,
              explanation: "aₙ = a + (n − 1)d = 2 + 4 × 2 = 10.", steps: ["a = 2, d = 2", "a₅ = 2 + 4(2) = 10"] }
          ],
          medium: [
            { q: "Sum of the first 10 natural numbers?", options: ["45", "50", "55", "100"], answer: 2,
              explanation: "S = n(n + 1)/2 = 10 × 11 / 2 = 55.", steps: ["10 × 11 / 2 = 55"] }
          ],
          advanced: [
            { q: "The sum of an infinite GP with a = 1 and r = 1/2 is:", options: ["1", "2", "1/2", "∞"], answer: 1,
              explanation: "S∞ = a / (1 − r) = 1 / (1/2) = 2.", steps: ["S∞ = 1 / (1 − 1/2)", "= 2"] }
          ]
        }
      },
      {
        id: "limits-11", name: "Limits",
        questions: {
          easy: [
            { q: "What is the limit of x as x approaches 3?", options: ["0", "3", "6", "Does not exist"], answer: 1,
              explanation: "For a polynomial, substitute the value: the limit is 3.", steps: [] }
          ],
          medium: [
            { q: "Evaluate lim (x→2) (x² − 4)/(x − 2).", options: ["0", "2", "4", "Undefined"], answer: 2,
              explanation: "Factor: (x − 2)(x + 2)/(x − 2) = x + 2, which tends to 4.", steps: ["(x − 2)(x + 2)/(x − 2)", "= x + 2 → 4"] }
          ],
          advanced: [
            { q: "Evaluate lim (x→0) sin(x)/x.", options: ["0", "1", "∞", "Does not exist"], answer: 1,
              explanation: "This is a standard limit and equals 1.", steps: ["lim sin x / x = 1"] }
          ]
        }
      }
    ]
  },

  class12: {
    chapters: [
      {
        id: "differentiation-12", name: "Differentiation",
        questions: {
          easy: [
            { q: "What is the derivative of x²?", options: ["x", "2x", "2", "x²"], answer: 1,
              explanation: "Power rule: d/dx(x²) = 2x.", steps: ["2 · x²⁻¹ = 2x"] }
          ],
          medium: [
            { q: "What is the derivative of 3x⁴ − 2x?", options: ["12x³ − 2", "12x³ − 2x", "3x³ − 2", "12x⁴ − 2"], answer: 0,
              explanation: "d/dx(3x⁴) = 12x³ and d/dx(−2x) = −2.", steps: ["12x³ − 2"] }
          ],
          advanced: [
            { q: "Find dy/dx if y = x·sin(x).", options: ["sin x + x cos x", "cos x − x sin x", "x cos x", "sin x"], answer: 0,
              explanation: "Product rule: (uv)' = u'v + uv' = 1·sin x + x·cos x.", steps: ["u = x, v = sin x", "u'v + uv' = sin x + x cos x"] }
          ]
        }
      },
      {
        id: "integration-12", name: "Integration",
        questions: {
          easy: [
            { q: "What is ∫ 2x dx?", options: ["x² + C", "2x² + C", "x + C", "2 + C"], answer: 0,
              explanation: "∫2x dx = 2 · x²/2 + C = x² + C.", steps: ["2 · x²/2 = x²"] }
          ],
          medium: [
            { q: "Evaluate ∫ from 0 to 2 of x dx.", options: ["1", "2", "4", "8"], answer: 1,
              explanation: "Antiderivative x²/2. At 2: 2. At 0: 0. Result 2.", steps: ["[x²/2] from 0 to 2", "2 − 0 = 2"] }
          ],
          advanced: [
            { q: "Find ∫ cos x dx.", options: ["sin x + C", "−sin x + C", "cos x + C", "tan x + C"], answer: 0,
              explanation: "The antiderivative of cos x is sin x, plus the constant of integration.", steps: [] }
          ]
        }
      },
      {
        id: "probability-12", name: "Probability",
        questions: {
          easy: [
            { q: "What is the probability of getting a head when a fair coin is tossed?", options: ["0", "1/2", "1", "1/4"], answer: 1,
              explanation: "There are 2 equally likely outcomes, one of which is heads: 1/2.", steps: [] }
          ],
          medium: [
            { q: "Two fair coins are tossed. What is the probability of getting exactly one head?", options: ["1/4", "1/2", "3/4", "1"], answer: 1,
              explanation: "Outcomes: HH, HT, TH, TT. Exactly one head: HT, TH = 2/4 = 1/2.", steps: ["2 of 4 outcomes"] }
          ],
          advanced: [
            { q: "P(A) = 0.5, P(B) = 0.4 and A and B are independent. What is P(A and B)?", options: ["0.9", "0.2", "0.1", "0.45"], answer: 1,
              explanation: "For independent events, P(A and B) = P(A) × P(B) = 0.5 × 0.4 = 0.2.", steps: ["0.5 × 0.4 = 0.2"] }
          ]
        }
      }
    ]
  },

  college: {
    chapters: [
      {
        id: "functions-college", name: "Functions and Graphs",
        questions: {
          easy: [
            { q: "If f(x) = x² − 1, what is f(3)?", options: ["8", "9", "10", "2"], answer: 0,
              explanation: "f(3) = 3² − 1 = 9 − 1 = 8.", steps: ["3² = 9", "9 − 1 = 8"] }
          ],
          medium: [
            { q: "What is the domain of f(x) = √(x − 2)?", options: ["x ≥ 2", "x ≤ 2", "x > 0", "All real numbers"], answer: 0,
              explanation: "The expression under the square root must be non-negative: x − 2 ≥ 0, so x ≥ 2.", steps: ["x − 2 ≥ 0", "x ≥ 2"] }
          ],
          advanced: [
            { q: "If f(x) = 2x + 1 and g(x) = x², what is (f ∘ g)(3)?", options: ["18", "19", "10", "7"], answer: 1,
              explanation: "(f ∘ g)(3) = f(g(3)) = f(9) = 2 × 9 + 1 = 19.", steps: ["g(3) = 9", "f(9) = 19"] }
          ]
        }
      },
      {
        id: "matrices-college", name: "Matrices and Determinants",
        questions: {
          easy: [
            { q: "What is the determinant of [[2, 0], [0, 3]]?", options: ["5", "6", "1", "0"], answer: 1,
              explanation: "ad − bc = 2 × 3 − 0 × 0 = 6.", steps: ["6 − 0 = 6"] }
          ],
          medium: [
            { q: "What is the determinant of [[1, 2], [3, 4]]?", options: ["−2", "2", "10", "−10"], answer: 0,
              explanation: "ad − bc = 1×4 − 2×3 = 4 − 6 = −2.", steps: ["4 − 6 = −2"] }
          ],
          advanced: [
            { q: "If A = [[1, 2], [3, 4]], what is the trace of A?", options: ["5", "10", "2", "7"], answer: 0,
              explanation: "Trace is the sum of diagonal entries: 1 + 4 = 5.", steps: ["1 + 4 = 5"] }
          ]
        }
      },
      {
        id: "calculus-college", name: "Limits and Continuity",
        questions: {
          easy: [
            { q: "What is lim (x→1) (3x + 2)?", options: ["3", "5", "2", "1"], answer: 1,
              explanation: "Substitute x = 1: 3(1) + 2 = 5.", steps: ["3 + 2 = 5"] }
          ],
          medium: [
            { q: "Evaluate lim (x→3) (x² − 9)/(x − 3).", options: ["0", "3", "6", "9"], answer: 2,
              explanation: "(x−3)(x+3)/(x−3) = x + 3 → 6.", steps: ["x + 3", "3 + 3 = 6"] }
          ],
          advanced: [
            { q: "Evaluate lim (x→∞) (3x² + 1)/(x² − 4).", options: ["0", "3", "∞", "1/4"], answer: 1,
              explanation: "Divide top and bottom by x²: (3 + 1/x²)/(1 − 4/x²) → 3.", steps: ["Divide by x²", "→ 3/1 = 3"] }
          ]
        }
      }
    ]
  },

  university: {
    chapters: [
      {
        id: "linear-algebra-uni", name: "Vectors and Linear Algebra",
        questions: {
          easy: [
            { q: "What is the dot product of (1, 2) and (3, 4)?", options: ["11", "10", "7", "9"], answer: 0,
              explanation: "1·3 + 2·4 = 3 + 8 = 11.", steps: ["3 + 8 = 11"] }
          ],
          medium: [
            { q: "Which of these is an eigenvalue of [[2, 0], [0, 5]]?", options: ["1", "2", "3", "4"], answer: 1,
              explanation: "For a diagonal matrix, the diagonal entries are the eigenvalues: 2 and 5. Only 2 is listed.", steps: ["eigenvalues: 2, 5"] }
          ],
          advanced: [
            { q: "What is the rank of the matrix [[1, 2], [2, 4]]?", options: ["0", "1", "2", "4"], answer: 1,
              explanation: "Row 2 is 2 times row 1, so only one independent row remains. Rank = 1.", steps: ["R2 = 2·R1", "rank = 1"] }
          ]
        }
      },
      {
        id: "multivariable-uni", name: "Partial Derivatives",
        questions: {
          easy: [
            { q: "If f(x, y) = x² + y², what is ∂f/∂x?", options: ["2x", "2y", "x + y", "2x + 2y"], answer: 0,
              explanation: "Treat y as constant: ∂/∂x (x²) = 2x, and ∂/∂x (y²) = 0.", steps: ["2x"] }
          ],
          medium: [
            { q: "If f(x, y) = xy, what is ∂²f/∂x∂y?", options: ["0", "1", "x", "y"], answer: 1,
              explanation: "∂f/∂y = x, then ∂/∂x(x) = 1.", steps: ["∂f/∂y = x", "∂/∂x(x) = 1"] }
          ],
          advanced: [
            { q: "Find the gradient of f(x, y) = x²y at (1, 2).", options: ["(4, 1)", "(2, 1)", "(4, 2)", "(2, 4)"], answer: 0,
              explanation: "∂f/∂x = 2xy = 4 at (1,2); ∂f/∂y = x² = 1. Gradient = (4, 1).", steps: ["∂f/∂x = 2xy → 4", "∂f/∂y = x² → 1"] }
          ]
        }
      },
      {
        id: "real-analysis-uni", name: "Sequences and Convergence",
        questions: {
          easy: [
            { q: "Does the sequence 1/n converge as n → ∞?", options: ["Yes, to 0", "Yes, to 1", "No", "Yes, to ∞"], answer: 0,
              explanation: "1/n gets arbitrarily close to 0 as n grows.", steps: [] }
          ],
          medium: [
            { q: "What is the limit of (n² + 1)/(2n² + 3) as n → ∞?", options: ["1/2", "1", "0", "∞"], answer: 0,
              explanation: "Divide by n²: (1 + 1/n²)/(2 + 3/n²) → 1/2.", steps: ["→ 1/2"] }
          ],
          advanced: [
            { q: "Is the series Σ 1/n² convergent?", options: ["Yes", "No", "Only for even n", "Cannot be determined"], answer: 0,
              explanation: "Σ 1/n² is a p-series with p = 2 > 1, so it converges (to π²/6).", steps: ["p-series, p = 2 > 1"] }
          ]
        }
      }
    ]
  }
};

/* Helper: get chapters for a class id (always from that class only) */
function getMcqChapters(classId) {
  return (MCQ_BANK[classId] && MCQ_BANK[classId].chapters) || [];
}