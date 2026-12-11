/*
  mcq-bank.js
  -----------
  Separate MCQ database for every class. Questions are NEVER shared between
  classes. Each class has chapters; each chapter has questions at three
  difficulty levels: easy, medium, advanced.

  Question format:
    q        : the question text
    options  : exactly four answer options (A, B, C, D)
    answer   : index (0-3) of the correct option
    explain  : why the answer is correct, in simple English
    steps    : optional step-by-step solution (array of strings)
*/

const MCQ_BANK = {
  "c1": {
    label: "Class 1",
    chapters: [
      { id: "c1-numbers", title: "Numbers from 1 to 100", questions: {
        easy: [
          { q: "What number comes after 39?", options: ["38", "40", "41", "49"], answer: 1, explain: "Counting forward, 39 is followed by 40.", steps: ["39 + 1 = 40"] },
          { q: "Which number is the smallest?", options: ["27", "72", "70", "17"], answer: 3, explain: "17 has the fewest tens, so it is the smallest of these numbers.", steps: [] },
          { q: "How many tens are in 60?", options: ["6", "60", "10", "600"], answer: 0, explain: "Each ten is a group of 10. 60 contains six groups of ten.", steps: ["60 ÷ 10 = 6"] }
        ],
        medium: [
          { q: "What is the number 10 more than 45?", options: ["55", "65", "35", "56"], answer: 0, explain: "Adding 10 to any number changes only the tens digit by 1.", steps: ["45 + 10 = 55"] },
          { q: "Which number is between 58 and 62?", options: ["50", "65", "60", "70"], answer: 2, explain: "60 is greater than 58 and smaller than 62.", steps: [] }
        ],
        advanced: [
          { q: "What is the value of 7 in the number 73?", options: ["7", "70", "3", "73"], answer: 1, explain: "The digit 7 is in the tens place, so its value is 7 × 10 = 70.", steps: ["Place value of 7 in 73 = 7 tens = 70"] }
        ]
      }}
    ]
  },

  "c5": {
    label: "Class 5",
    chapters: [
      { id: "c5-fractions", title: "Fractions", questions: {
        easy: [
          { q: "What is 1/2 + 1/2?", options: ["1/4", "2/4", "1", "2"], answer: 2, explain: "Two halves make one whole.", steps: ["1/2 + 1/2 = 2/2 = 1"] },
          { q: "In the fraction 3/5, what is the numerator?", options: ["5", "3", "8", "2"], answer: 1, explain: "The numerator is the top number, which is 3.", steps: [] }
        ],
        medium: [
          { q: "What is 2/3 of 12?", options: ["4", "6", "8", "9"], answer: 2, explain: "Find one third of 12 (which is 4), then multiply by 2.", steps: ["12 ÷ 3 = 4", "4 × 2 = 8"] },
          { q: "Which fraction is equal to 1/2?", options: ["2/3", "3/6", "2/5", "4/7"], answer: 1, explain: "Multiply the top and bottom of 1/2 by 3 to get 3/6.", steps: ["1 × 3 = 3", "2 × 3 = 6"] }
        ],
        advanced: [
          { q: "What is 3/4 − 1/8?", options: ["2/4", "5/8", "1/2", "2/8"], answer: 1, explain: "Convert 3/4 to 6/8, then subtract 1/8.", steps: ["3/4 = 6/8", "6/8 − 1/8 = 5/8"] }
        ]
      }}
    ]
  },

  "c9": {
    label: "Class 9",
    chapters: [
      { id: "c9-real", title: "Real Numbers", questions: {
        easy: [
          { q: "Which of these is a rational number?", options: ["√2", "π", "0.5", "√3"], answer: 2, explain: "0.5 equals 1/2, which is a fraction of two integers. √2, π and √3 are irrational.", steps: [] },
          { q: "What is the square root of 49?", options: ["6", "7", "8", "9"], answer: 1, explain: "7 × 7 = 49.", steps: ["√49 = 7"] }
        ],
        medium: [
          { q: "Simplify √72.", options: ["6√2", "3√8", "2√18", "8√9"], answer: 0, explain: "72 = 36 × 2, and √36 = 6.", steps: ["√72 = √(36 × 2)", "= √36 × √2 = 6√2"] }
        ],
        advanced: [
          { q: "Rationalise the denominator of 1/(√3 + 1).", options: ["(√3 − 1)/2", "(√3 + 1)/2", "√3 − 1", "(√3 − 1)/4"], answer: 0, explain: "Multiply top and bottom by (√3 − 1). The denominator becomes 3 − 1 = 2.", steps: ["1/(√3+1) × (√3−1)/(√3−1)", "= (√3−1)/((√3)² − 1²) = (√3−1)/2"] }
        ]
      }},
      { id: "c9-linear", title: "Linear Equations", questions: {
        easy: [
          { q: "Solve x + 4 = 9.", options: ["3", "5", "13", "4"], answer: 1, explain: "Subtract 4 from both sides.", steps: ["x = 9 − 4 = 5"] }
        ],
        medium: [
          { q: "Solve 3x − 6 = 12.", options: ["2", "6", "18", "4"], answer: 1, explain: "Add 6 to both sides, then divide by 3.", steps: ["3x = 18", "x = 6"] }
        ],
        advanced: [
          { q: "Solve 2(x − 3) = 4x − 10.", options: ["2", "4", "−2", "−4"], answer: 1, explain: "Expand, then collect like terms.", steps: ["2x − 6 = 4x − 10", "−6 + 10 = 4x − 2x", "4 = 2x", "x = 2"] }
        ]
      }}
    ]
  },

  "c10": {
    label: "Class 10",
    chapters: [
      { id: "c10-quadratic", title: "Quadratic Equations", questions: {
        easy: [
          { q: "Which equation is quadratic?", options: ["2x + 1 = 0", "x² − 4 = 0", "x³ = 2", "3 = 3"], answer: 1, explain: "A quadratic equation has the highest power of x equal to 2.", steps: [] }
        ],
        medium: [
          { q: "Solve x² − 5x + 6 = 0.", options: ["x = 1, 6", "x = 2, 3", "x = −2, −3", "x = 5, 1"], answer: 1, explain: "Factorise: (x − 2)(x − 3) = 0, because 2 × 3 = 6 and 2 + 3 = 5.", steps: ["(x − 2)(x − 3) = 0", "x = 2 or x = 3"] }
        ],
        advanced: [
          { q: "For x² + kx + 9 = 0 to have equal roots, what is k?", options: ["3 only", "6 only", "±6", "±3"], answer: 2, explain: "Equal roots mean the discriminant is zero: k² − 4(1)(9) = 0, so k² = 36 and k = ±6.", steps: ["D = k² − 36 = 0", "k = ±6"] }
        ]
      }},
      { id: "c10-trig", title: "Trigonometry", questions: {
        easy: [
          { q: "What is sin 90°?", options: ["0", "1/2", "1", "√3/2"], answer: 2, explain: "At 90° the sine of an angle reaches its maximum value of 1.", steps: [] }
        ],
        medium: [
          { q: "If sin θ = 3/5, what is cos θ (θ acute)?", options: ["4/5", "3/4", "5/3", "2/5"], answer: 0, explain: "Use sin²θ + cos²θ = 1: cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5.", steps: ["cos²θ = 1 − 9/25 = 16/25", "cos θ = 4/5"] }
        ],
        advanced: [
          { q: "Evaluate sin 30° + cos 60°.", options: ["1/2", "1", "√3/2", "2"], answer: 1, explain: "sin 30° = 1/2 and cos 60° = 1/2, so their sum is 1.", steps: ["1/2 + 1/2 = 1"] }
        ]
      }}
    ]
  },

  "c12": {
    label: "Class 12",
    chapters: [
      { id: "c12-diff", title: "Differentiation", questions: {
        easy: [
          { q: "What is the derivative of x²?", options: ["x", "2x", "2", "x²"], answer: 1, explain: "Power rule: bring the power down and reduce it by 1: 2x¹ = 2x.", steps: ["d/dx(x²) = 2x"] }
        ],
        medium: [
          { q: "Find d/dx (5x³ − 4x).", options: ["15x² − 4", "5x² − 4", "15x³ − 4", "15x² − 4x"], answer: 0, explain: "Differentiate each term: 5x³ → 15x², and −4x → −4.", steps: ["15x² − 4"] }
        ],
        advanced: [
          { q: "Find d/dx (x · sin x).", options: ["sin x + x cos x", "x cos x", "cos x − x sin x", "sin x"], answer: 0, explain: "Use the product rule: (uv)' = u'v + uv'.", steps: ["u = x, v = sin x", "u' = 1, v' = cos x", "1 · sin x + x · cos x"] }
        ]
      }}
    ]
  },

  "college": {
    label: "College Level",
    chapters: [
      { id: "col-limits", title: "Limits", questions: {
        easy: [
          { q: "What is the limit of x as x approaches 3?", options: ["0", "3", "x", "∞"], answer: 1, explain: "The value x approaches is 3, so the limit is 3.", steps: [] }
        ],
        medium: [
          { q: "Evaluate lim (x→2) (x² − 4)/(x − 2).", options: ["0", "2", "4", "undefined"], answer: 2, explain: "Factorise: (x² − 4) = (x − 2)(x + 2), so the expression equals x + 2 and the limit is 4.", steps: ["(x−2)(x+2)/(x−2) = x + 2", "lim = 2 + 2 = 4"] }
        ],
        advanced: [
          { q: "Evaluate lim (x→0) sin(x)/x.", options: ["0", "1", "∞", "does not exist"], answer: 1, explain: "This is a standard limit and equals 1.", steps: ["lim (x→0) sin x / x = 1"] }
        ]
      }}
    ]
  },

  "university": {
    label: "University Level",
    chapters: [
      { id: "uni-linalg", title: "Linear Algebra", questions: {
        easy: [
          { q: "What is the determinant of the 2×2 matrix [[1, 2], [3, 4]]?", options: ["−2", "2", "10", "−10"], answer: 0, explain: "det = (1)(4) − (2)(3) = 4 − 6 = −2.", steps: ["ad − bc = 4 − 6 = −2"] }
        ],
        medium: [
          { q: "What is the rank of the identity matrix I₃?", options: ["1", "2", "3", "0"], answer: 2, explain: "All three rows are linearly independent, so the rank is 3.", steps: [] }
        ],
        advanced: [
          { q: "Which statement about eigenvalues of a real symmetric matrix is always true?", options: ["They are all complex", "They are all real", "They are all zero", "They are all positive"], answer: 1, explain: "A real symmetric matrix always has real eigenvalues. Positivity is not guaranteed.", steps: [] }
        ]
      }}
    ]
  }
};