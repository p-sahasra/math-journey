// Level 2 — "Tens & Ones" (Place Value)
// Goal: Understand that multi-digit numbers are made of tens and ones.

export default [
  // ─── Lesson 7: Bundle Flash ────────────────────────────────────────
  {
    id: 7,
    title: "Bundle Flash",
    subtitle: "Every teen number is one ten and some ones!",
    emoji: "📦",
    color: "#26A69A",
    colorLight: "#E0F2F1",
    objective:
      "Recognise teen numbers as 1 ten + some ones, and read bundle diagrams up to 50.",
    readyWhen:
      "She sees bundles and names the number within 3 seconds.",
    exercises: [
      // See It
      {
        name: "Tens and Ones",
        icon: "👁️",
        type: "see",
        goal: "A bundle of 10 + extra ones = a teen number!",
        howTo: [
          "10 things bundled together make ONE ten.",
          "14 means 1 ten and 4 extra ones.",
          "Quick shortcut: the tens digit tells you bundles, the ones digit tells you extras!",
        ],
        visual: { type: "bundles", tens: 1, ones: 4, color: "#26A69A" },
        positions: [
          {
            label: "14 = 1 ten + 4 ones",
            visual: { type: "bundles", tens: 1, ones: 4, color: "#26A69A" },
            answer: "1 bundle of ten, plus 4 loose ones — that's 14!",
          },
          {
            label: "17 = 1 ten + 7 ones",
            visual: { type: "bundles", tens: 1, ones: 7, color: "#00897B" },
            answer: "1 bundle and 7 extras — 17!",
          },
          {
            label: "23 = 2 tens + 3 ones",
            visual: { type: "bundles", tens: 2, ones: 3, color: "#4DB6AC" },
            answer: "2 full bundles and 3 loose — that's 23!",
          },
        ],
        successTarget: 3,
        parentNote:
          "If struggling, use real objects: stack 10 LEGO bricks — that's a ten.",
      },

      // Spot It
      {
        name: "Bundle Count",
        icon: "🔍",
        type: "spot",
        goal: "See the bundles flash — what's the number?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "bundles", tens: 1, ones: 6, color: "#26A69A" },
            question: "What number is this?",
            options: [15, 16, 17, 18],
            correct: 1,
          },
          {
            visual: { type: "bundles", tens: 2, ones: 5, color: "#26A69A" },
            question: "How many altogether?",
            options: [23, 24, 25, 26],
            correct: 2,
          },
          {
            visual: { type: "bundles", tens: 3, ones: 1, color: "#26A69A" },
            question: "What's the total?",
            options: [21, 31, 13, 30],
            correct: 1,
          },
          {
            visual: { type: "bundles", tens: 4, ones: 7, color: "#26A69A" },
            question: "Name this number!",
            options: [45, 46, 47, 48],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "If struggling, use real objects: stack 10 LEGO bricks — that's a ten.",
      },

      // Do It
      {
        name: "Speed Bundles",
        icon: "⚡",
        type: "do",
        goal: "Name the number from its bundles — beat the clock!",
        generator: "bundleFlash",
        config: { minNum: 15, maxNum: 50 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "If struggling, use real objects: stack 10 LEGO bricks — that's a ten.",
      },
    ],
    dailyPractice: {
      title: "Bundle Flash Daily",
      steps: [
        "Pick a number between 10 and 50. Draw it as bundles and loose ones.",
        "Count LEGO bricks in stacks of 10: how many stacks? How many left over?",
      ],
    },
  },

  // ─── Lesson 8: Tens Train ─────────────────────────────────────────
  {
    id: 8,
    title: "Tens Train",
    subtitle: "Full carriages + extra passengers = your number!",
    emoji: "🚂",
    color: "#26A69A",
    colorLight: "#E0F2F1",
    objective:
      "Compose and decompose two-digit numbers into tens and ones in both directions.",
    readyWhen:
      "She answers both '3 tens + 2 ones = ?' and '32 = ? tens + ? ones' fluently.",
    exercises: [
      // See It
      {
        name: "Carriage Counting",
        icon: "👁️",
        type: "see",
        goal: "Each train carriage holds 10 people. Extras wait on the platform!",
        howTo: [
          "Imagine a train where each carriage fits exactly 10.",
          "32 people? That fills 3 carriages with 2 waiting.",
          "The tens digit = full carriages. The ones digit = waiting passengers.",
        ],
        visual: { type: "bundles", tens: 3, ones: 2, color: "#26A69A" },
        positions: [
          {
            label: "32 = 3 carriages + 2 waiting",
            visual: { type: "bundles", tens: 3, ones: 2, color: "#26A69A" },
            answer: "3 full carriages (30) + 2 waiting = 32!",
          },
          {
            label: "45 = 4 carriages + 5 waiting",
            visual: { type: "bundles", tens: 4, ones: 5, color: "#00897B" },
            answer: "4 full carriages (40) + 5 on the platform = 45!",
          },
        ],
        successTarget: 2,
        parentNote:
          "The reverse question (tens + ones to number) is actually harder.",
      },

      // Spot It
      {
        name: "Tens & Ones Quiz",
        icon: "🔍",
        type: "spot",
        goal: "How many tens? How many ones? Or what's the total?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "bundles", tens: 2, ones: 8, color: "#26A69A" },
            question: "How many tens?",
            options: [1, 2, 3, 8],
            correct: 1,
          },
          {
            visual: { type: "bundles", tens: 3, ones: 6, color: "#26A69A" },
            question: "How many ones?",
            options: [3, 4, 5, 6],
            correct: 3,
          },
          {
            visual: { type: "number", value: 5, color: "#26A69A" },
            question: "5 tens + 3 ones = ?",
            options: [35, 53, 50, 503],
            correct: 1,
          },
          {
            visual: { type: "number", value: 4, color: "#26A69A" },
            question: "4 tens + 0 ones = ?",
            options: [4, 14, 40, 44],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "The reverse question (tens + ones to number) is actually harder.",
      },

      // Do It
      {
        name: "Compose It!",
        icon: "⚡",
        type: "do",
        goal: "Build and break numbers with tens and ones!",
        generator: "tensCompose",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "The reverse question (tens + ones to number) is actually harder.",
      },
    ],
    dailyPractice: {
      title: "Tens Train Daily",
      steps: [
        "Pick any page number in a book. Say: '__ tens and __ ones!'",
        "Collect coins (or buttons): group into piles of 10. How many piles? How many left?",
      ],
    },
  },

  // ─── Lesson 9: Stretch Numbers ────────────────────────────────────
  {
    id: 9,
    title: "Stretch Numbers",
    subtitle: "25 = 20 + 5 … but also 10 + 15!",
    emoji: "🔄",
    color: "#26A69A",
    colorLight: "#E0F2F1",
    objective:
      "Understand flexible place value — a number can be decomposed in non-standard ways.",
    readyWhen:
      "She can agree or disagree that 34 = 20 + 14 and explain why.",
    exercises: [
      // See It
      {
        name: "Standard & Stretchy",
        icon: "👁️",
        type: "see",
        goal: "Numbers can stretch into different shapes — and they're ALL correct!",
        howTo: [
          "25 is normally 20 + 5. That's the standard way.",
          "But you can also say 25 = 10 + 15. Still 25!",
          "Or 25 = 5 + 20. The order doesn't matter!",
          "This 'stretching' helps with hard addition later.",
        ],
        visual: { type: "number", value: 25, color: "#26A69A" },
        positions: [
          {
            label: "25 = 20 + 5",
            visual: { type: "bundles", tens: 2, ones: 5, color: "#26A69A" },
            answer: "Standard way: 2 tens and 5 ones.",
          },
          {
            label: "25 = 10 + 15",
            visual: { type: "bundles", tens: 1, ones: 15, color: "#00897B" },
            answer: "Stretchy way: 1 ten and 15 ones — still 25!",
          },
        ],
        successTarget: 2,
        parentNote:
          "This 'flexible place value' is advanced. If she's not ready, come back later.",
      },

      // Spot It
      {
        name: "Same or Different?",
        icon: "🔍",
        type: "spot",
        goal: "Does this stretchy breakdown equal the number?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 34, color: "#26A69A" },
            question: "Is 34 the same as 20 + 14?",
            options: ["Yes!", "No — too much", "No — too little", "Not sure"],
            correct: 0,
          },
          {
            visual: { type: "number", value: 47, color: "#26A69A" },
            question: "Is 47 the same as 30 + 17?",
            options: ["Yes!", "No — too much", "No — too little", "Not sure"],
            correct: 0,
          },
          {
            visual: { type: "number", value: 29, color: "#26A69A" },
            question: "Is 29 the same as 10 + 18?",
            options: ["Yes — same!", "No — that's 28", "No — that's 30", "No — that's 19"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 53, color: "#26A69A" },
            question: "Is 53 the same as 40 + 13?",
            options: ["Yes!", "No — too much", "No — too little", "Not sure"],
            correct: 0,
          },
        ],
        successTarget: 3,
        parentNote:
          "This 'flexible place value' is advanced. If she's not ready, come back later.",
      },

      // Do It
      {
        name: "Stretch Check",
        icon: "⚡",
        type: "do",
        goal: "True or false — does this stretchy breakdown work?",
        generator: "stretchCheck",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "This 'flexible place value' is advanced. If she's not ready, come back later.",
      },
    ],
    dailyPractice: {
      title: "Stretch Numbers Daily",
      steps: [
        "Pick a number. Break it the normal way AND a stretchy way.",
        "'I have 36p. That's 30p + 6p… or 20p + 16p. What's another way?'",
      ],
    },
  },
];
