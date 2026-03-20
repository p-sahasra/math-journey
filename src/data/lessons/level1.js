// Level 1 — "Break Apart" (Number Bonds)
// Goal: Fluent decomposition of numbers, especially pairs that make 5 and 10.

export default [
  // ─── Lesson 4: Pairs to 10 ────────────────────────────────────────
  {
    id: 4,
    title: "Pairs to 10",
    subtitle: "Every number has a partner that makes 10!",
    emoji: "🔟",
    color: "#EC407A",
    colorLight: "#FCE4EC",
    objective:
      "Instantly recall all number pairs that sum to 10 (1+9, 2+8, 3+7, 4+6, 5+5).",
    readyWhen:
      "She can say the pair-to-10 for any digit in under 2 seconds.",
    exercises: [
      // See It
      {
        name: "Ten-Frame Pairs",
        icon: "👁️",
        type: "see",
        goal: "See the filled spots AND the empty spots — they always add to 10!",
        howTo: [
          "A ten-frame has 10 spaces.",
          "If 6 are filled, 4 are empty.",
          "6 and 4 are PARTNERS — they make 10!",
        ],
        visual: { type: "tenFrame", filled: 6, color: "#EC407A" },
        positions: [
          {
            label: "6 + 4 = 10",
            visual: { type: "tenFrame", filled: 6, color: "#EC407A" },
            answer: "6 filled, 4 empty — snap! They're a pair to 10.",
          },
          {
            label: "3 + 7 = 10",
            visual: { type: "tenFrame", filled: 3, color: "#AD1457" },
            answer: "Only 3 filled — 7 empty spaces. 3 and 7 are best friends!",
          },
          {
            label: "8 + 2 = 10",
            visual: { type: "tenFrame", filled: 8, color: "#F06292" },
            answer: "8 filled, just 2 empty — 8 and 2 make 10!",
          },
        ],
        successTarget: 3,
        parentNote:
          "These pairs (3+7, 4+6, 2+8) are the most important facts in early math.",
      },

      // Spot It
      {
        name: "Empty Spots",
        icon: "🔍",
        type: "spot",
        goal: "Flash! How many empty spaces in the ten-frame?",
        flashDuration: 1500,
        problems: [
          {
            visual: { type: "tenFrame", filled: 7, color: "#EC407A" },
            question: "How many empty spots?",
            options: [2, 3, 4, 5],
            correct: 1,
          },
          {
            visual: { type: "tenFrame", filled: 4, color: "#EC407A" },
            question: "How many are empty?",
            options: [4, 5, 6, 7],
            correct: 2,
          },
          {
            visual: { type: "tenFrame", filled: 9, color: "#EC407A" },
            question: "How many empty spaces?",
            options: [0, 1, 2, 3],
            correct: 1,
          },
          {
            visual: { type: "tenFrame", filled: 2, color: "#EC407A" },
            question: "How many spots are empty?",
            options: [6, 7, 8, 9],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "These pairs (3+7, 4+6, 2+8) are the most important facts in early math.",
      },

      // Do It
      {
        name: "Pair Snap",
        icon: "⚡",
        type: "do",
        goal: "Name the pair to 10 — faster and faster!",
        generator: "pairsTo10",
        config: {},
        rounds: 5,
        startFlash: 2500,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "These pairs (3+7, 4+6, 2+8) are the most important facts in early math.",
      },
    ],
    dailyPractice: {
      title: "Pairs to 10 Daily",
      steps: [
        "Finger flash: hold up some fingers, other person says the pair to 10.",
        "In the car: I say 3, you say 7! I say 6, you say…?",
      ],
    },
  },

  // ─── Lesson 5: Pairs to 5 ─────────────────────────────────────────
  {
    id: 5,
    title: "Pairs to 5",
    subtitle: "One hand, five fingers — how many hiding?",
    emoji: "🖐️",
    color: "#EC407A",
    colorLight: "#FCE4EC",
    objective:
      "Instantly recall all pairs that sum to 5 (1+4, 2+3, 0+5).",
    readyWhen: "She flips between pairs-to-5 and pairs-to-10 without mixing up.",
    exercises: [
      // See It
      {
        name: "Finger Pairs",
        icon: "👁️",
        type: "see",
        goal: "Fingers up + fingers down = always 5!",
        howTo: [
          "Hold up one hand — you have 5 fingers.",
          "3 up? Then 2 are hiding.",
          "3 and 2 are a pair to 5!",
        ],
        visual: { type: "hand", fingersUp: 3, color: "#EC407A" },
        positions: [
          {
            label: "3 up, 2 hiding",
            visual: { type: "hand", fingersUp: 3, color: "#EC407A" },
            answer: "3 up and 2 hiding — always 5!",
          },
          {
            label: "1 up, 4 hiding",
            visual: { type: "hand", fingersUp: 1, color: "#AD1457" },
            answer: "Just 1 up — 4 are hiding! 1 + 4 = 5.",
          },
          {
            label: "4 up, 1 hiding",
            visual: { type: "hand", fingersUp: 4, color: "#F06292" },
            answer: "4 up, 1 tucked away. 4 + 1 = 5!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Pairs to 5 is easier but we put it after pairs to 10 intentionally — she already has the concept.",
      },

      // Spot It
      {
        name: "Hiding Fingers",
        icon: "🔍",
        type: "spot",
        goal: "Quick — how many fingers are hiding?",
        flashDuration: 1500,
        problems: [
          {
            visual: { type: "hand", fingersUp: 2, color: "#EC407A" },
            question: "How many fingers are hiding?",
            options: [1, 2, 3, 4],
            correct: 2,
          },
          {
            visual: { type: "hand", fingersUp: 4, color: "#EC407A" },
            question: "How many are tucked down?",
            options: [0, 1, 2, 3],
            correct: 1,
          },
          {
            visual: { type: "hand", fingersUp: 1, color: "#EC407A" },
            question: "How many fingers hiding?",
            options: [2, 3, 4, 5],
            correct: 2,
          },
          {
            visual: { type: "hand", fingersUp: 5, color: "#EC407A" },
            question: "Any fingers hiding?",
            options: [0, 1, 2, 3],
            correct: 0,
          },
        ],
        successTarget: 3,
        parentNote:
          "Pairs to 5 is easier but we put it after pairs to 10 intentionally — she already has the concept.",
      },

      // Do It
      {
        name: "Mixed Pairs",
        icon: "⚡",
        type: "do",
        goal: "Pairs to 5 AND pairs to 10 — keep them straight!",
        generator: "mixedPairs",
        config: {},
        rounds: 5,
        startFlash: 2500,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "Pairs to 5 is easier but we put it after pairs to 10 intentionally — she already has the concept.",
      },
    ],
    dailyPractice: {
      title: "Pairs to 5 Daily",
      steps: [
        "I say a number, you break it two ways before I count to 5.",
        "Hold up fingers behind your back — partner guesses how many are hiding!",
      ],
    },
  },

  // ─── Lesson 6: Break It Two Ways ──────────────────────────────────
  {
    id: 6,
    title: "Break It Two Ways",
    subtitle: "One number, many ways to split it!",
    emoji: "💔",
    color: "#EC407A",
    colorLight: "#FCE4EC",
    objective:
      "Decompose a single number into multiple valid pairs (e.g., 8 = 4+4 = 5+3 = 6+2).",
    readyWhen:
      "She can give at least 3 different breakdowns for numbers 6–10.",
    exercises: [
      // See It
      {
        name: "Many Ways to Break",
        icon: "👁️",
        type: "see",
        goal: "One number can break into LOTS of pairs!",
        howTo: [
          "8 can be 4 + 4.",
          "But also 5 + 3!",
          "And 6 + 2, and 7 + 1!",
          "They're ALL correct — 8 has many disguises.",
        ],
        visual: { type: "number", value: 8, color: "#EC407A" },
        positions: [
          {
            label: "8 = 4 + 4",
            visual: {
              type: "dots",
              count: 8,
              layout: "grouped",
              color: "#EC407A",
              groups: [4, 4],
            },
            answer: "Right down the middle — 4 and 4!",
          },
          {
            label: "8 = 5 + 3",
            visual: {
              type: "dots",
              count: 8,
              layout: "grouped",
              color: "#AD1457",
              groups: [5, 3],
            },
            answer: "A big group and a small group — 5 and 3!",
          },
          {
            label: "8 = 6 + 2",
            visual: {
              type: "dots",
              count: 8,
              layout: "grouped",
              color: "#F06292",
              groups: [6, 2],
            },
            answer: "Almost all on one side — 6 and 2!",
          },
        ],
        successTarget: 3,
        parentNote:
          "This flexible decomposition is the foundation of mental addition.",
      },

      // Spot It
      {
        name: "Missing Part",
        icon: "🔍",
        type: "spot",
        goal: "I broke the number — find the missing piece!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 9, color: "#EC407A" },
            question: "I broke 9 into two parts. One part is 6. What's the other?",
            options: [2, 3, 4, 5],
            correct: 1,
          },
          {
            visual: { type: "number", value: 7, color: "#EC407A" },
            question: "7 is broken into two parts. One part is 5. What's the other?",
            options: [1, 2, 3, 4],
            correct: 1,
          },
          {
            visual: { type: "number", value: 10, color: "#EC407A" },
            question: "10 split in two. One part is 3. The other?",
            options: [5, 6, 7, 8],
            correct: 2,
          },
          {
            visual: { type: "number", value: 8, color: "#EC407A" },
            question: "8 is split. One half is 3. What's the other half?",
            options: [3, 4, 5, 6],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "This flexible decomposition is the foundation of mental addition.",
      },

      // Do It
      {
        name: "Break It!",
        icon: "⚡",
        type: "do",
        goal: "Break each number two different ways — go!",
        generator: "breakTwo",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "This flexible decomposition is the foundation of mental addition.",
      },
    ],
    dailyPractice: {
      title: "Break It Daily",
      steps: [
        "I say a number, you break it two ways before I count to 5.",
        "At snack time: 'You have 9 grapes — how many ways can you share them onto two plates?'",
      ],
    },
  },
];
