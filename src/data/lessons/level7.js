// Level 7 — "Measure It" (Estimation & Units)
// She can compare. Goal: measure the world using her body and everyday anchors.

export default [
  // ─── Lesson 22: How Long? ────────────────────────────────────────────
  {
    id: 22,
    title: "How Long?",
    subtitle: "Use your body as a ruler!",
    emoji: "📐",
    color: "#29B6F6",
    colorLight: "#E1F5FE",
    objective:
      "Estimate lengths using body-based references (handspan ≈ 15 cm, arm ≈ 50 cm).",
    readyWhen: "She estimates everyday objects within 10 cm using her handspan.",
    exercises: [
      // See It
      {
        name: "Body Ruler",
        icon: "👁️",
        type: "see",
        goal: "Your hand is a ruler you always have with you!",
        howTo: [
          "Your handspan (thumb to pinky, stretched) is about 15 cm.",
          "If a table is 6 handspans long, it's about 6 × 15 = 90 cm!",
          "You can measure ANYTHING, ANYWHERE — no ruler needed.",
        ],
        visual: {
          type: "shapes",
          shapes: [
            { type: "rect", x: 10, y: 50, w: 80, h: 8, fill: "#8D6E63" },
            { type: "rect", x: 10, y: 45, w: 13, h: 5, fill: "#29B6F6" },
            { type: "rect", x: 24, y: 45, w: 13, h: 5, fill: "#42A5F5" },
            { type: "rect", x: 38, y: 45, w: 13, h: 5, fill: "#29B6F6" },
            { type: "rect", x: 52, y: 45, w: 13, h: 5, fill: "#42A5F5" },
            { type: "rect", x: 66, y: 45, w: 13, h: 5, fill: "#29B6F6" },
            { type: "rect", x: 80, y: 45, w: 10, h: 5, fill: "#42A5F5" },
          ],
          color: "#29B6F6",
        },
        positions: [
          {
            label: "Your handspan",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 30, y: 50, w: 40, h: 8, fill: "#29B6F6" },
              ],
              color: "#29B6F6",
            },
            answer: "About 15 cm — stretch from thumb to pinky!",
          },
          {
            label: "A book",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 25, y: 35, w: 50, h: 30, fill: "#EF5350" },
              ],
              color: "#29B6F6",
            },
            answer: "About 2 handspans wide — roughly 30 cm!",
          },
          {
            label: "A pencil",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 25, y: 48, w: 50, h: 4, fill: "#FFB300" },
                { type: "triangle", x: 75, y: 50, w: 6, h: 4, fill: "#8D6E63" },
              ],
              color: "#29B6F6",
            },
            answer: "A pencil is about 1 handspan — roughly 15-19 cm!",
          },
        ],
        successTarget: 3,
        parentNote: "Build the body-reference habit: handspan ≈ 15 cm.",
      },

      // Spot It
      {
        name: "Length Flash",
        icon: "🔍",
        type: "spot",
        goal: "How long is this object? Use your body-ruler sense!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 25, y: 48, w: 50, h: 4, fill: "#FFB300" },
              ],
              color: "#29B6F6",
            },
            question: "A pencil — closer to 10 cm or 30 cm?",
            options: ["About 3 cm", "About 10 cm", "About 30 cm", "About 1 metre"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 10, y: 40, w: 80, h: 20, fill: "#8D6E63" },
              ],
              color: "#29B6F6",
            },
            question: "A dining table — closer to 50 cm or 150 cm?",
            options: ["About 15 cm", "About 50 cm", "About 150 cm", "About 5 metres"],
            correct: 2,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 35, y: 30, w: 30, h: 40, fill: "#42A5F5" },
              ],
              color: "#29B6F6",
            },
            question: "A textbook — closer to 25 cm or 100 cm tall?",
            options: ["About 5 cm", "About 25 cm", "About 100 cm", "About 2 metres"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 30, y: 45, w: 40, h: 10, fill: "#AB47BC" },
              ],
              color: "#29B6F6",
            },
            question: "A banana — closer to 20 cm or 60 cm?",
            options: ["About 2 cm", "About 20 cm", "About 60 cm", "About 1 metre"],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote: "Build the body-reference habit: handspan ≈ 15 cm.",
      },

      // Do It
      {
        name: "Length Guess",
        icon: "⚡",
        type: "do",
        goal: "Estimate the length of objects — trust your inner ruler!",
        generator: "estimateLength",
        config: { units: "cm", minLength: 5, maxLength: 200 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote: "Build the body-reference habit: handspan ≈ 15 cm.",
      },
    ],
    dailyPractice: {
      title: "Handspan Measuring",
      steps: [
        "Measure your desk with handspans — how many?",
        "Now multiply by 15 cm. That's your estimate!",
        "Check with a real ruler — how close were you?",
      ],
    },
  },

  // ─── Lesson 23: Heavier or Lighter? ──────────────────────────────────
  {
    id: 23,
    title: "Heavier or Lighter?",
    subtitle: "Big doesn't always mean heavy!",
    emoji: "⚖️",
    color: "#29B6F6",
    colorLight: "#E1F5FE",
    objective:
      "Compare weights using intuition and balance-scale reasoning, learning that size ≠ weight.",
    readyWhen: "She correctly predicts heavier/lighter for tricky pairs like pillow vs rock.",
    exercises: [
      // See It
      {
        name: "Balance Scale",
        icon: "👁️",
        type: "see",
        goal: "The heavier side goes DOWN — that's how a balance works!",
        howTo: [
          "A balance scale tips toward the heavier side.",
          "A watermelon vs an apple — you already KNOW which is heavier!",
          "But careful: a BIG pillow is lighter than a SMALL rock!",
        ],
        visual: {
          type: "balance",
          left: [{ emoji: "🍉", weight: 5 }],
          right: [{ emoji: "🍎", weight: 1 }],
          color: "#29B6F6",
        },
        positions: [
          {
            label: "Watermelon vs Apple",
            visual: {
              type: "balance",
              left: [{ emoji: "🍉", weight: 5 }],
              right: [{ emoji: "🍎", weight: 1 }],
              color: "#29B6F6",
            },
            answer: "The watermelon is WAY heavier — the scale tips left!",
          },
          {
            label: "Pillow vs Rock",
            visual: {
              type: "balance",
              left: [{ emoji: "🛏️", weight: 1 }],
              right: [{ emoji: "🪨", weight: 4 }],
              color: "#29B6F6",
            },
            answer: "The pillow is BIG but light! The small rock is heavier.",
          },
          {
            label: "Two apples vs Banana",
            visual: {
              type: "balance",
              left: [{ emoji: "🍎", weight: 1 }, { emoji: "🍎", weight: 1 }],
              right: [{ emoji: "🍌", weight: 1 }],
              color: "#29B6F6",
            },
            answer: "Two apples together weigh more than one banana!",
          },
        ],
        successTarget: 3,
        parentNote:
          "The big-doesn't-always-mean-heavy lesson is a genuine scientific insight.",
      },

      // Spot It
      {
        name: "Weight Flash",
        icon: "🔍",
        type: "spot",
        goal: "Flash two objects — which is heavier? Watch out for tricks!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "balance",
              left: [{ emoji: "🎈", weight: 0 }],
              right: [{ emoji: "📚", weight: 3 }],
              color: "#29B6F6",
            },
            question: "A balloon or a stack of books — which is heavier?",
            options: ["Balloon", "Books", "Same weight", "Depends on the colour"],
            correct: 1,
          },
          {
            visual: {
              type: "balance",
              left: [{ emoji: "🧸", weight: 1 }],
              right: [{ emoji: "🔑", weight: 1 }],
              color: "#29B6F6",
            },
            question: "A big teddy bear or a small metal key — which is heavier?",
            options: ["Teddy bear", "Key", "About the same!", "The fluffy one"],
            correct: 2,
          },
          {
            visual: {
              type: "balance",
              left: [{ emoji: "🪶", weight: 0 }],
              right: [{ emoji: "🧱", weight: 5 }],
              color: "#29B6F6",
            },
            question: "A feather or a brick?",
            options: ["Feather", "They're equal", "Brick", "Feather if it's big"],
            correct: 2,
          },
          {
            visual: {
              type: "balance",
              left: [{ emoji: "🎒", weight: 4 }],
              right: [{ emoji: "🧤", weight: 0 }],
              color: "#29B6F6",
            },
            question: "A full backpack or a glove?",
            options: ["Glove", "Backpack", "Same", "Need a scale"],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote:
          "The big-doesn't-always-mean-heavy lesson is a genuine scientific insight.",
      },

      // Do It
      {
        name: "Weight Wars",
        icon: "⚡",
        type: "do",
        goal: "Compare weights quickly — don't be fooled by size!",
        generator: "weightCompare",
        config: { includeTricky: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "The big-doesn't-always-mean-heavy lesson is a genuine scientific insight.",
      },
    ],
    dailyPractice: {
      title: "Kitchen Scale",
      steps: [
        "Hold an apple in one hand, an orange in the other — which feels heavier?",
        "Find something BIG that's light and something SMALL that's heavy.",
        "Try to find two things that weigh about the same.",
      ],
    },
  },

  // ─── Lesson 24: Same Size, Different Number ──────────────────────────
  {
    id: 24,
    title: "Same Size, Different Number",
    subtitle: "The unit changes the count!",
    emoji: "📏",
    color: "#29B6F6",
    colorLight: "#E1F5FE",
    objective:
      "Understand that the same length can be measured with different-sized units, giving different numbers.",
    readyWhen: "She explains why 'big steps give small numbers' for the same distance.",
    exercises: [
      // See It
      {
        name: "Block Measuring",
        icon: "👁️",
        type: "see",
        goal: "Same book, different blocks — the number changes but the book doesn't!",
        howTo: [
          "Measure a book with BIG blocks — you need 3.",
          "Measure the SAME book with SMALL blocks — you need 6.",
          "The book didn't grow! The unit changed, so the number changed.",
        ],
        visual: {
          type: "shapes",
          shapes: [
            { type: "rect", x: 15, y: 30, w: 70, h: 10, fill: "#EF5350" },
            { type: "rect", x: 15, y: 45, w: 23, h: 8, fill: "#29B6F6" },
            { type: "rect", x: 39, y: 45, w: 23, h: 8, fill: "#42A5F5" },
            { type: "rect", x: 63, y: 45, w: 22, h: 8, fill: "#29B6F6" },
            { type: "rect", x: 15, y: 60, w: 11, h: 6, fill: "#FFB300" },
            { type: "rect", x: 27, y: 60, w: 11, h: 6, fill: "#FFC107" },
            { type: "rect", x: 39, y: 60, w: 11, h: 6, fill: "#FFB300" },
            { type: "rect", x: 51, y: 60, w: 11, h: 6, fill: "#FFC107" },
            { type: "rect", x: 63, y: 60, w: 11, h: 6, fill: "#FFB300" },
            { type: "rect", x: 75, y: 60, w: 10, h: 6, fill: "#FFC107" },
          ],
          color: "#29B6F6",
        },
        positions: [
          {
            label: "3 big blocks",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 15, y: 40, w: 70, h: 10, fill: "#EF5350" },
                { type: "rect", x: 15, y: 55, w: 23, h: 8, fill: "#29B6F6" },
                { type: "rect", x: 39, y: 55, w: 23, h: 8, fill: "#42A5F5" },
                { type: "rect", x: 63, y: 55, w: 22, h: 8, fill: "#29B6F6" },
              ],
              color: "#29B6F6",
            },
            answer: "3 big blocks long. Big unit → small number!",
          },
          {
            label: "6 small blocks",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 15, y: 40, w: 70, h: 10, fill: "#EF5350" },
                { type: "rect", x: 15, y: 55, w: 11, h: 6, fill: "#FFB300" },
                { type: "rect", x: 27, y: 55, w: 11, h: 6, fill: "#FFC107" },
                { type: "rect", x: 39, y: 55, w: 11, h: 6, fill: "#FFB300" },
                { type: "rect", x: 51, y: 55, w: 11, h: 6, fill: "#FFC107" },
                { type: "rect", x: 63, y: 55, w: 11, h: 6, fill: "#FFB300" },
                { type: "rect", x: 75, y: 55, w: 10, h: 6, fill: "#FFC107" },
              ],
              color: "#29B6F6",
            },
            answer: "6 small blocks! Small unit → bigger number. Same book!",
          },
          {
            label: "Giant steps vs baby steps",
            visual: {
              type: "numberLine",
              max: 12,
              markers: [
                { value: 0, label: "Start", color: "#29B6F6" },
                { value: 4, label: "4 giant", color: "#EF5350" },
                { value: 12, label: "12 baby", color: "#FFB300" },
              ],
              highlights: [{ from: 0, to: 4 }, { from: 0, to: 12 }],
              color: "#29B6F6",
            },
            answer: "4 giant steps = 12 baby steps. Bigger steps → fewer needed!",
          },
        ],
        successTarget: 3,
        parentNote:
          "This unit awareness is foundational for metric/imperial, currency, fractions.",
      },

      // Spot It
      {
        name: "Unit Puzzle",
        icon: "🔍",
        type: "spot",
        goal: "Think about why the number changes when the unit changes!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 4, color: "#29B6F6" },
            question: "Dad: 4 big steps across the room. Kid: 7 small steps. Who has longer legs?",
            options: ["The kid", "Dad", "Same legs", "Can't tell"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 3, color: "#29B6F6" },
            question: "A table is 3 big blocks or 6 small blocks long. Did the table change size?",
            options: ["Yes, it grew", "Yes, it shrank", "No, same table!", "Tables can't change"],
            correct: 2,
          },
          {
            visual: { type: "number", value: 10, color: "#29B6F6" },
            question: "You measured a path: 10 footsteps. With a ruler it's 300 cm. Which number is bigger?",
            options: ["10 footsteps", "300 cm", "They're equal", "Need more info"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 2, color: "#29B6F6" },
            question: "A rope measured 2 with big sticks but 8 with small sticks. Which stick is bigger?",
            options: ["The small stick", "They're the same", "The big stick (count of 2)", "Can't tell"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "This unit awareness is foundational for metric/imperial, currency, fractions.",
      },

      // Do It
      {
        name: "Unit Whiz",
        icon: "⚡",
        type: "do",
        goal: "Solve unit reasoning puzzles — big units vs small units!",
        generator: "unitReason",
        config: { maxUnit: 12 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "This unit awareness is foundational for metric/imperial, currency, fractions.",
      },
    ],
    dailyPractice: {
      title: "Step Counting",
      steps: [
        "Measure the hallway in YOUR steps. How many?",
        "Now measure it in heel-to-toe tiny steps. How many now?",
        "Why is the number different? The hallway didn't change!",
      ],
    },
  },
];
