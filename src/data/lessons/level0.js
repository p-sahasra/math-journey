// Level 0 — "How Many?" (Subitizing)
// She can count. Goal: STOP counting, start SEEING quantity as a whole.

export default [
  // ─── Lesson 1: Dot Flash ───────────────────────────────────────────
  {
    id: 1,
    title: "Dot Flash",
    subtitle: "See the number — don't count!",
    emoji: "🎯",
    color: "#FF6B35",
    colorLight: "#FFF3E0",
    objective:
      "Instantly recognise dot quantities up to 12 without counting one-by-one.",
    readyWhen: "She calls out 6–10 dot counts in under 2 seconds.",
    exercises: [
      // See It
      {
        name: "Dice Patterns",
        icon: "👁️",
        type: "see",
        goal: "See that you already KNOW small numbers — no counting needed!",
        howTo: [
          "Look at the dots — don't count them!",
          "Your brain already knows dice patterns.",
          "We'll use that superpower for bigger numbers too.",
        ],
        visual: { type: "dots", count: 5, layout: "dice", color: "#FF6B35" },
        positions: [
          {
            label: "Five",
            visual: { type: "dots", count: 5, layout: "dice", color: "#FF6B35" },
            answer: "You see 5 without counting — four corners and one in the middle!",
          },
          {
            label: "Six",
            visual: { type: "dots", count: 6, layout: "dice", color: "#FF6B35" },
            answer: "Two rows of 3 — your brain sees 6 instantly!",
          },
          {
            label: "Four",
            visual: { type: "dots", count: 4, layout: "dice", color: "#FF6B35" },
            answer: "Four corners — you just KNOW it's 4!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Ask her: how did you know that was 5 without counting?",
      },

      // Spot It
      {
        name: "Flash Count",
        icon: "🔍",
        type: "spot",
        goal: "See a flash of dots and name the count — fast!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "dots", count: 6, layout: "grid", color: "#FF6B35" },
            question: "How many dots did you see?",
            options: [5, 6, 7, 8],
            correct: 1,
          },
          {
            visual: { type: "dots", count: 8, layout: "random", color: "#FF6B35" },
            question: "How many dots flashed?",
            options: [6, 7, 8, 9],
            correct: 2,
          },
          {
            visual: { type: "dots", count: 10, layout: "grid", color: "#FF6B35" },
            question: "How many dots were there?",
            options: [8, 9, 10, 11],
            correct: 2,
          },
          {
            visual: { type: "dots", count: 12, layout: "grid", color: "#FF6B35" },
            question: "How many dots this time?",
            options: [10, 11, 12, 13],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "If she's counting one-by-one, tell her to squint and see groups.",
      },

      // Do It
      {
        name: "Speed Flash",
        icon: "⚡",
        type: "do",
        goal: "Beat the flash! See the dots before they vanish.",
        generator: "dotFlash",
        config: { minCount: 6, maxCount: 12 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "If she's stuck, tell her: 'Is there a group of 3 and another group of 3? That's 6!'",
      },
    ],
    dailyPractice: {
      title: "Dot Flash Daily",
      steps: [
        "Before you count the stairs: GUESS how many. Then count. How close were you?",
        "Grab a handful of raisins — guess first, then count.",
      ],
    },
  },

  // ─── Lesson 2: Group Spotting ──────────────────────────────────────
  {
    id: 2,
    title: "Group Spotting",
    subtitle: "See small groups inside big groups",
    emoji: "🍎",
    color: "#FF6B35",
    colorLight: "#FFF3E0",
    objective:
      "Break a collection into visible sub-groups and add them mentally.",
    readyWhen:
      "She describes what she sees as '5 and 3' instead of counting to 8.",
    exercises: [
      // See It
      {
        name: "Groups Inside Groups",
        icon: "👁️",
        type: "see",
        goal: "See small groups hiding inside big groups!",
        howTo: [
          "Big numbers are just small groups stuck together.",
          "8 apples? Your brain sees 5 and 3.",
          "That's faster than counting 1, 2, 3, 4, 5, 6, 7, 8!",
        ],
        visual: {
          type: "dots",
          count: 8,
          layout: "grouped",
          color: "#FF6B35",
          groups: [5, 3],
        },
        positions: [
          {
            label: "8 as 5 + 3",
            visual: {
              type: "dots",
              count: 8,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 3],
            },
            answer: "5 and 3 make 8 — you can see both groups!",
          },
          {
            label: "10 as 5 + 5",
            visual: {
              type: "dots",
              count: 10,
              layout: "grouped",
              color: "#E65100",
              groups: [5, 5],
            },
            answer: "Two groups of 5 — that's 10!",
          },
          {
            label: "9 as 4 + 5",
            visual: {
              type: "dots",
              count: 9,
              layout: "grouped",
              color: "#FF8F00",
              groups: [4, 5],
            },
            answer: "4 and 5 — that's 9!",
          },
        ],
        successTarget: 3,
        parentNote:
          "There's no single 'right' way to group. Praise the strategy, not just the answer.",
      },

      // Spot It
      {
        name: "Group Flash",
        icon: "🔍",
        type: "spot",
        goal: "See the groups, add them up — fast!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "dots",
              count: 7,
              layout: "grouped",
              color: "#FF6B35",
              groups: [4, 3],
            },
            question: "How many dots in total?",
            options: [6, 7, 8, 9],
            correct: 1,
          },
          {
            visual: {
              type: "dots",
              count: 9,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 4],
            },
            question: "What's the total?",
            options: [7, 8, 9, 10],
            correct: 2,
          },
          {
            visual: {
              type: "dots",
              count: 11,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 6],
            },
            question: "How many did you see?",
            options: [9, 10, 11, 12],
            correct: 2,
          },
          {
            visual: {
              type: "dots",
              count: 15,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 5, 5],
            },
            question: "How many altogether?",
            options: [12, 13, 14, 15],
            correct: 3,
          },
        ],
        successTarget: 3,
        parentNote:
          "There's no single 'right' way to group. Praise the strategy, not just the answer.",
      },

      // Do It
      {
        name: "Group Speed",
        icon: "⚡",
        type: "do",
        goal: "Spot the groups and add them before time runs out!",
        generator: "groupSpot",
        config: { minCount: 7, maxCount: 15 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "There's no single 'right' way to group. Praise the strategy, not just the answer.",
      },
    ],
    dailyPractice: {
      title: "Group Spotting Daily",
      steps: [
        "Count things in groups: 'I see 4 and 3 — that's 7!'",
        "At the dinner table, group the peas on your plate before counting.",
      ],
    },
  },

  // ─── Lesson 3: More or Less ────────────────────────────────────────
  {
    id: 3,
    title: "More or Less",
    subtitle: "Which group is bigger? Trust your eyes!",
    emoji: "⚖️",
    color: "#FF6B35",
    colorLight: "#FFF3E0",
    objective:
      "Compare two groups at a glance and decide which has more without counting both.",
    readyWhen:
      "She can glance at two groups and confidently say which is more within 2 seconds.",
    exercises: [
      // See It
      {
        name: "Side by Side",
        icon: "👁️",
        type: "see",
        goal: "See two groups — which side has more?",
        howTo: [
          "Don't count every dot on both sides!",
          "Just look and feel which side is bigger.",
          "Your brain is GREAT at this — trust it!",
        ],
        visual: {
          type: "dots",
          count: 7,
          layout: "grouped",
          color: "#FF6B35",
          groups: [7],
        },
        positions: [
          {
            label: "8 vs 5",
            visual: {
              type: "dots",
              count: 8,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 3],
            },
            answer: "The left group (8) is clearly more than 5 — no counting needed!",
          },
          {
            label: "6 vs 9",
            visual: {
              type: "dots",
              count: 9,
              layout: "grouped",
              color: "#E65100",
              groups: [4, 5],
            },
            answer: "9 is more — your eyes just know!",
          },
        ],
        successTarget: 2,
        parentNote:
          "This estimation skill is what adults use every day.",
      },

      // Spot It
      {
        name: "Quick Compare",
        icon: "🔍",
        type: "spot",
        goal: "Flash! Which group had more dots?",
        flashDuration: 1500,
        problems: [
          {
            visual: {
              type: "dots",
              count: 11,
              layout: "grouped",
              color: "#FF6B35",
              groups: [7, 4],
            },
            question: "Which group had more: the 7-group or the 4-group?",
            options: ["First group", "Second group", "They're equal", "Can't tell"],
            correct: 0,
          },
          {
            visual: {
              type: "dots",
              count: 13,
              layout: "grouped",
              color: "#FF6B35",
              groups: [5, 8],
            },
            question: "Which group was bigger?",
            options: ["First (5)", "Second (8)", "Same size", "Not sure"],
            correct: 1,
          },
          {
            visual: {
              type: "dots",
              count: 12,
              layout: "grouped",
              color: "#FF6B35",
              groups: [6, 6],
            },
            question: "Which group had more?",
            options: ["First group", "Second group", "They're equal!", "I missed it"],
            correct: 2,
          },
          {
            visual: {
              type: "dots",
              count: 15,
              layout: "grouped",
              color: "#FF6B35",
              groups: [9, 6],
            },
            question: "Which side had more dots?",
            options: ["First (about 9)", "Second (about 6)", "Same", "Too fast!"],
            correct: 0,
          },
        ],
        successTarget: 3,
        parentNote:
          "This estimation skill is what adults use every day.",
      },

      // Do It
      {
        name: "Estimation Race",
        icon: "⚡",
        type: "do",
        goal: "Trust your gut — which group is bigger?",
        generator: "closeToN",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "This estimation skill is what adults use every day.",
      },
    ],
    dailyPractice: {
      title: "More or Less Daily",
      steps: [
        "Grab a handful of raisins — guess first, then count.",
        "At the store: which bag looks like it has more? Check the label!",
      ],
    },
  },
];
