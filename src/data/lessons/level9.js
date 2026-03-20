// Level 9 — "Sort & Reason" (Logic)
// She can measure and sequence. Goal: classify, sort, and apply conditional reasoning.

export default [
  // ─── Lesson 28: Guess My Rule ────────────────────────────────────────
  {
    id: 28,
    title: "Guess My Rule",
    subtitle: "What's the secret sorting rule?",
    emoji: "🔎",
    color: "#5C6BC0",
    colorLight: "#E8EAF6",
    objective:
      "Identify the sorting rule behind pre-sorted groups, including unexpected rules like colour or size.",
    readyWhen: "She guesses tricky rules (e.g., 'sorted by number of legs') within 2 attempts.",
    exercises: [
      // See It
      {
        name: "Rule Revealer",
        icon: "👁️",
        type: "see",
        goal: "Two groups are sorted — but WHY? Find the hidden rule!",
        howTo: [
          "Group A: 🐕 🐈 🐇  Group B: 🚗 🚌 🚲 — Rule: animals vs vehicles! Easy.",
          "But what if Group A: 🍎 🚗 🌹  Group B: 🌊 🐋 🫐 ?",
          "Not category — it's COLOUR! Red things vs blue things. Sneaky!",
        ],
        visual: {
          type: "pattern",
          items: ["🍎 🚗 🌹 = Red things", "|", "🌊 🐋 🫐 = Blue things"],
          blanks: [],
          color: "#5C6BC0",
        },
        positions: [
          {
            label: "Easy rule",
            visual: {
              type: "pattern",
              items: ["🐕 🐈 🐇", "vs", "🚗 🚌 🚲"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "Animals vs vehicles — you spotted that rule instantly!",
          },
          {
            label: "Tricky rule",
            visual: {
              type: "pattern",
              items: ["🍎 🚗 🌹", "vs", "🌊 🐋 🫐"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "Red things vs blue things — sorted by COLOUR, not category!",
          },
          {
            label: "Sneaky rule",
            visual: {
              type: "pattern",
              items: ["🐜 🐁 🔑", "vs", "🐘 🏠 🌳"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "Small things vs big things — sorted by SIZE!",
          },
        ],
        successTarget: 3,
        parentNote:
          "When the sort rule is unexpected, she's learning to check assumptions.",
      },

      // Spot It
      {
        name: "Rule Flash",
        icon: "🔍",
        type: "spot",
        goal: "Two sorted groups flash — pick the secret rule!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "pattern",
              items: ["🍕 🍔 🌮", "|", "⚽ 🎾 🏀"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Group A: 🍕🍔🌮  Group B: ⚽🎾🏀 — what's the rule?",
            options: ["Food vs sports", "Round vs not round", "Big vs small", "Yummy vs not yummy"],
            correct: 0,
          },
          {
            visual: {
              type: "pattern",
              items: ["🌙 ⭐ 🦉", "|", "☀️ 🌻 🐓"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Group A: 🌙⭐🦉  Group B: ☀️🌻🐓 — what's the rule?",
            options: ["Sky vs ground", "Night things vs day things", "Pretty vs plain", "Yellow vs white"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🐕 🐈 🐘", "|", "🪨 📚 🧱"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Group A: 🐕🐈🐘  Group B: 🪨📚🧱 — what's the rule?",
            options: ["Big vs small", "Alive vs not alive", "Soft vs hard", "Indoor vs outdoor"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🔵 🧊 🫧", "|", "🟠 🔥 🌅"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Group A: 🔵🧊🫧  Group B: 🟠🔥🌅 — what's the rule?",
            options: ["Hot vs cold", "Big vs small", "Nature vs not nature", "Cold/blue vs hot/orange"],
            correct: 3,
          },
        ],
        successTarget: 3,
        parentNote:
          "When the sort rule is unexpected, she's learning to check assumptions.",
      },

      // Do It
      {
        name: "Rule Race",
        icon: "⚡",
        type: "do",
        goal: "Identify sorting rules faster and faster!",
        generator: "guessRule",
        config: { includeTricky: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "When the sort rule is unexpected, she's learning to check assumptions.",
      },
    ],
    dailyPractice: {
      title: "Sorting Game",
      steps: [
        "Sort your toys into two groups — but use a SURPRISING rule!",
        "Ask someone to guess your rule. Was it hard?",
        "Can you sort the same toys a DIFFERENT way?",
      ],
    },
  },

  // ─── Lesson 29: Venn World ───────────────────────────────────────────
  {
    id: 29,
    title: "Venn World",
    subtitle: "Some things belong to BOTH groups!",
    emoji: "⭕",
    color: "#5C6BC0",
    colorLight: "#E8EAF6",
    objective:
      "Place items in a Venn diagram — left only, right only, overlap, or neither.",
    readyWhen: "She correctly places items in the overlap zone and identifies 'neither' items.",
    exercises: [
      // See It
      {
        name: "Overlap Zone",
        icon: "👁️",
        type: "see",
        goal: "Two circles overlap — some things fit in BOTH!",
        howTo: [
          "Left circle: things that fly. Right circle: things with legs.",
          "A bird FLIES and HAS LEGS — it goes in the OVERLAP!",
          "A fish? Neither flies nor has legs — it goes OUTSIDE both circles.",
        ],
        visual: {
          type: "venn",
          leftLabel: "Can Fly",
          rightLabel: "Has Legs",
          items: [
            { x: 25, y: 50, text: "✈️ Plane", size: 14 },
            { x: 50, y: 50, text: "🐦 Bird", size: 14 },
            { x: 75, y: 50, text: "🐕 Dog", size: 14 },
            { x: 50, y: 85, text: "🐟 Fish", size: 12 },
          ],
          color: "#5C6BC0",
        },
        positions: [
          {
            label: "Flies only",
            visual: {
              type: "venn",
              leftLabel: "Can Fly",
              rightLabel: "Has Legs",
              items: [{ x: 25, y: 50, text: "✈️ Plane", size: 14 }],
              color: "#5C6BC0",
            },
            answer: "A plane flies but has no legs — left circle only!",
          },
          {
            label: "The overlap",
            visual: {
              type: "venn",
              leftLabel: "Can Fly",
              rightLabel: "Has Legs",
              items: [{ x: 50, y: 50, text: "🐦 Bird", size: 14 }],
              color: "#5C6BC0",
            },
            answer: "A bird flies AND has legs — it goes in the middle where circles overlap!",
          },
          {
            label: "Neither!",
            visual: {
              type: "venn",
              leftLabel: "Can Fly",
              rightLabel: "Has Legs",
              items: [{ x: 50, y: 85, text: "🐟 Fish", size: 14 }],
              color: "#5C6BC0",
            },
            answer: "A fish doesn't fly or have legs — it goes OUTSIDE both circles!",
          },
        ],
        successTarget: 3,
        parentNote:
          "The 'neither' category is where kids get stuck — 'doesn't fit' is valid.",
      },

      // Spot It
      {
        name: "Where Does It Go?",
        icon: "🔍",
        type: "spot",
        goal: "An item flashes with two categories — where does it belong?",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "venn",
              leftLabel: "Has Wheels",
              rightLabel: "Has Engine",
              items: [{ x: 50, y: 50, text: "🚗 Car", size: 14 }],
              color: "#5C6BC0",
            },
            question: "Has Wheels / Has Engine — where does a car go?",
            options: ["Wheels only", "Engine only", "BOTH — in the overlap!", "Neither"],
            correct: 2,
          },
          {
            visual: {
              type: "venn",
              leftLabel: "Has Wheels",
              rightLabel: "Has Engine",
              items: [{ x: 25, y: 50, text: "🚲 Bicycle", size: 14 }],
              color: "#5C6BC0",
            },
            question: "Has Wheels / Has Engine — where does a bicycle go?",
            options: ["Wheels only", "Engine only", "Both", "Neither"],
            correct: 0,
          },
          {
            visual: {
              type: "venn",
              leftLabel: "Sweet",
              rightLabel: "Cold",
              items: [{ x: 50, y: 50, text: "🍦 Ice cream", size: 14 }],
              color: "#5C6BC0",
            },
            question: "Sweet / Cold — where does ice cream go?",
            options: ["Sweet only", "Cold only", "Both — sweet AND cold!", "Neither"],
            correct: 2,
          },
          {
            visual: {
              type: "venn",
              leftLabel: "Sweet",
              rightLabel: "Cold",
              items: [{ x: 50, y: 85, text: "🥖 Bread", size: 14 }],
              color: "#5C6BC0",
            },
            question: "Sweet / Cold — where does plain bread go?",
            options: ["Sweet only", "Cold only", "Both", "Neither — outside both!"],
            correct: 3,
          },
        ],
        successTarget: 3,
        parentNote:
          "The 'neither' category is where kids get stuck — 'doesn't fit' is valid.",
      },

      // Do It
      {
        name: "Venn Sprint",
        icon: "⚡",
        type: "do",
        goal: "Sort items into Venn diagrams — faster each time!",
        generator: "guessRule",
        config: { mode: "venn", includeNeither: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "The 'neither' category is where kids get stuck — 'doesn't fit' is valid.",
      },
    ],
    dailyPractice: {
      title: "Venn Fun",
      steps: [
        "Draw two overlapping circles: 'Things I Like' and 'Things That Are Green'.",
        "Place 5 items — can any go in the overlap?",
        "Can you find something that goes in NEITHER circle?",
      ],
    },
  },

  // ─── Lesson 30: If-Then Puzzles ──────────────────────────────────────
  {
    id: 30,
    title: "If-Then Puzzles",
    subtitle: "Follow the rules — some things trigger TWO!",
    emoji: "🧩",
    color: "#5C6BC0",
    colorLight: "#E8EAF6",
    objective:
      "Apply conditional rules (if-then) to objects and handle cases where multiple rules trigger.",
    readyWhen: "She correctly applies 2 overlapping rules to the same object.",
    exercises: [
      // See It
      {
        name: "Rule Machine",
        icon: "👁️",
        type: "see",
        goal: "IF wheels → circle it. IF red → underline it. A red wagon? BOTH!",
        howTo: [
          "Rule 1: IF it has wheels → draw a circle around it.",
          "Rule 2: IF it is red → underline it.",
          "A red wagon has wheels AND is red — so you circle AND underline!",
        ],
        visual: {
          type: "pattern",
          items: ["🔴🚗 → ⭕ + __", "🟢🌳 → nothing", "🔴🍎 → __", "🚲 → ⭕"],
          blanks: [],
          color: "#5C6BC0",
        },
        positions: [
          {
            label: "Red car",
            visual: {
              type: "pattern",
              items: ["IF wheels → ⭕", "IF red → __", "🔴🚗 = both!"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "Red car has wheels (circle!) and is red (underline!) — BOTH rules apply!",
          },
          {
            label: "Green tree",
            visual: {
              type: "pattern",
              items: ["IF wheels → ⭕", "IF red → __", "🟢🌳 = ???"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "No wheels, not red — NEITHER rule applies. Nothing to do!",
          },
          {
            label: "Red apple",
            visual: {
              type: "pattern",
              items: ["IF wheels → ⭕", "IF red → __", "🔴🍎 = ???"],
              blanks: [],
              color: "#5C6BC0",
            },
            answer: "No wheels, but it IS red — just underline. Only one rule fires!",
          },
        ],
        successTarget: 3,
        parentNote:
          "This is literal conditional logic — she's running if-statements in her head.",
      },

      // Spot It
      {
        name: "Rule Check",
        icon: "🔍",
        type: "spot",
        goal: "Given an object and rules — what do you do?",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "pattern",
              items: ["Rule: IF food → 👏", "Rule: IF round → 🔔", "Item: 🍕 Pizza"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Pizza is food AND round. What do you do?",
            options: ["Just 👏", "Just 🔔", "Both 👏 and 🔔!", "Nothing"],
            correct: 2,
          },
          {
            visual: {
              type: "pattern",
              items: ["Rule: IF alive → ✋", "Rule: IF small → 🫰", "Item: 🏔️ Mountain"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "A mountain is not alive and not small. What do you do?",
            options: ["Just ✋", "Just 🫰", "Both", "Nothing — no rules match!"],
            correct: 3,
          },
          {
            visual: {
              type: "pattern",
              items: ["Rule: IF has wings → 🙌", "Rule: IF is yellow → ✌️", "Item: 🐝 Bee"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "A bee has wings AND is yellow. What do you do?",
            options: ["Just 🙌", "Just ✌️", "Both 🙌 and ✌️!", "Neither"],
            correct: 2,
          },
          {
            visual: {
              type: "pattern",
              items: ["Rule: IF cold → 🧤", "Rule: IF sweet → 😋", "Rule: IF white → ⬜", "Item: 🍦 Vanilla ice cream"],
              blanks: [],
              color: "#5C6BC0",
            },
            question: "Vanilla ice cream is cold, sweet, AND white. How many rules fire?",
            options: ["1 rule", "2 rules", "All 3 rules!", "No rules"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "This is literal conditional logic — she's running if-statements in her head.",
      },

      // Do It
      {
        name: "If-Then Sprint",
        icon: "⚡",
        type: "do",
        goal: "Apply if-then rules to objects — speed up!",
        generator: "ifThen",
        config: { maxRules: 3, includeMultiTrigger: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "This is literal conditional logic — she's running if-statements in her head.",
      },
    ],
    dailyPractice: {
      title: "Rule of the Day",
      steps: [
        "Make a rule: IF you see a dog on your walk, clap twice!",
        "Add a second rule: IF you see something red, jump once.",
        "What if you see a red dog? Both rules fire — clap AND jump!",
      ],
    },
  },
];
