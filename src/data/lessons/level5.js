// Level 5 — "More or Less" (Comparison & Estimation)
// She knows numbers. Goal: build a FEEL for where numbers live and how far apart they are.

export default [
  // ─── Lesson 16: Number Line Jump ─────────────────────────────────────
  {
    id: 16,
    title: "Number Line Jump",
    subtitle: "Where does a number live?",
    emoji: "📍",
    color: "#FFB300",
    colorLight: "#FFF8E1",
    objective:
      "Locate numbers on a number line and judge which benchmark they're closest to.",
    readyWhen: "She can place any number 0-20 on a blank line and name the nearest 5.",
    exercises: [
      // See It
      {
        name: "Number Neighbourhood",
        icon: "👁️",
        type: "see",
        goal: "See where numbers live on the number line — are they closer to 10 or 15?",
        howTo: [
          "A number line is like a street — each number has an address.",
          "13 lives between 10 and 15, but it's closer to 15!",
          "When you know the neighbours, you can estimate fast.",
        ],
        visual: {
          type: "numberLine",
          max: 20,
          markers: [
            { value: 0, label: "0", color: "#9E9E9E" },
            { value: 5, label: "5", color: "#9E9E9E" },
            { value: 10, label: "10", color: "#9E9E9E" },
            { value: 13, label: "13", color: "#FFB300" },
            { value: 15, label: "15", color: "#9E9E9E" },
            { value: 20, label: "20", color: "#9E9E9E" },
          ],
          highlights: [{ from: 10, to: 13 }, { from: 13, to: 15 }],
          color: "#FFB300",
        },
        positions: [
          {
            label: "Where does 13 live?",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 10, label: "10", color: "#9E9E9E" },
                { value: 13, label: "13", color: "#FFB300" },
                { value: 15, label: "15", color: "#9E9E9E" },
              ],
              highlights: [{ from: 13, to: 15 }],
              color: "#FFB300",
            },
            answer: "13 is only 2 away from 15, but 3 away from 10 — closer to 15!",
          },
          {
            label: "Where does 7 live?",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 5, label: "5", color: "#9E9E9E" },
                { value: 7, label: "7", color: "#FFB300" },
                { value: 10, label: "10", color: "#9E9E9E" },
              ],
              highlights: [{ from: 5, to: 7 }],
              color: "#FFB300",
            },
            answer: "7 is 2 away from 5 and 3 away from 10 — closer to 5!",
          },
          {
            label: "Where does 16 live?",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 15, label: "15", color: "#9E9E9E" },
                { value: 16, label: "16", color: "#FFB300" },
                { value: 20, label: "20", color: "#9E9E9E" },
              ],
              highlights: [{ from: 15, to: 16 }],
              color: "#FFB300",
            },
            answer: "16 is just 1 away from 15 — super close neighbour!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Mental number line precision is one of the strongest predictors of math ability.",
      },

      // Spot It
      {
        name: "Closer To…",
        icon: "🔍",
        type: "spot",
        goal: "See two numbers and decide which is closer to 10 — fast!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 8, color: "#FFB300" },
            question: "8 and 14 — which is closer to 10?",
            options: ["8", "14", "They're the same", "Neither"],
            correct: 0,
          },
          {
            visual: { type: "number", value: 12, color: "#FFB300" },
            question: "12 and 6 — which is closer to 10?",
            options: ["6", "12", "They're the same", "Neither"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 9, color: "#FFB300" },
            question: "9 and 11 — which is closer to 10?",
            options: ["9", "11", "They're the same!", "Can't tell"],
            correct: 2,
          },
          {
            visual: { type: "number", value: 3, color: "#FFB300" },
            question: "3 and 17 — which is closer to 10?",
            options: ["3", "17", "They're the same", "Both far away"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "Mental number line precision is one of the strongest predictors of math ability.",
      },

      // Do It
      {
        name: "Quick Closer",
        icon: "⚡",
        type: "do",
        goal: "Pick which benchmark a number is closest to — get faster each round!",
        generator: "closerTo",
        config: { min: 0, max: 20, benchmarks: [0, 5, 10, 15, 20] },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "Mental number line precision is one of the strongest predictors of math ability.",
      },
    ],
    dailyPractice: {
      title: "Number Line Walk",
      steps: [
        "Guess how many steps from here to the car — then count.",
        "Was your guess too high, too low, or just right?",
        "Try again tomorrow and see if your guesses get better!",
      ],
    },
  },

  // ─── Lesson 17: Estimation Station ───────────────────────────────────
  {
    id: 17,
    title: "Estimation Station",
    subtitle: "Don't count — FEEL the number!",
    emoji: "🏺",
    color: "#FFB300",
    colorLight: "#FFF8E1",
    objective:
      "Estimate quantities using anchor amounts (10, 20, 30) without counting one by one.",
    readyWhen: "She estimates within 5 of the real count for jars up to 30.",
    exercises: [
      // See It
      {
        name: "Anchor Guessing",
        icon: "👁️",
        type: "see",
        goal: "Use what you KNOW to guess what you don't — anchoring!",
        howTo: [
          "First, look at a jar with exactly 10 — FEEL how full that is.",
          "Now look at the mystery jar. Is it more or less than 10?",
          "Does it look like TWO groups of 10? Then it's about 20!",
        ],
        visual: { type: "jar", count: 18, maxCount: 30, color: "#FFB300" },
        positions: [
          {
            label: "Anchor: 10",
            visual: { type: "jar", count: 10, maxCount: 30, color: "#FFB300" },
            answer: "This is 10. Remember how this looks — it's your anchor!",
          },
          {
            label: "Mystery jar",
            visual: { type: "jar", count: 18, maxCount: 30, color: "#FFB300" },
            answer: "It looks like almost two jars of 10 — about 18 or 20!",
          },
          {
            label: "Big jar",
            visual: { type: "jar", count: 27, maxCount: 30, color: "#FFB300" },
            answer: "Nearly full! That's close to 30 — almost three groups of 10.",
          },
        ],
        successTarget: 3,
        parentNote:
          "If she picks the wild answer, ask 'does 50 sound right for that little jar?'",
      },

      // Spot It
      {
        name: "Jar Flash",
        icon: "🔍",
        type: "spot",
        goal: "A jar flashes for 2 seconds — pick the best estimate!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "jar", count: 8, maxCount: 30, color: "#FFB300" },
            question: "About how many are in the jar?",
            options: ["About 8", "About 20", "About 50", "About 2"],
            correct: 0,
          },
          {
            visual: { type: "jar", count: 15, maxCount: 30, color: "#FFB300" },
            question: "How many in this jar?",
            options: ["About 5", "About 100", "About 15", "About 30"],
            correct: 2,
          },
          {
            visual: { type: "jar", count: 22, maxCount: 30, color: "#FFB300" },
            question: "Quick guess — how many?",
            options: ["About 3", "About 22", "About 50", "About 10"],
            correct: 1,
          },
          {
            visual: { type: "jar", count: 12, maxCount: 30, color: "#FFB300" },
            question: "Best estimate?",
            options: ["About 60", "About 25", "About 12", "About 1"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "If she picks the wild answer, ask 'does 50 sound right for that little jar?'",
      },

      // Do It
      {
        name: "Estimate Dash",
        icon: "⚡",
        type: "do",
        goal: "Estimate jar counts with speed — trust your gut!",
        generator: "estimateCount",
        config: { minCount: 5, maxCount: 30 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "If she picks the wild answer, ask 'does 50 sound right for that little jar?'",
      },
    ],
    dailyPractice: {
      title: "Grocery Guess",
      steps: [
        "At the grocery store: this bag of apples or this bag — which has more?",
        "Before you count, guess how many oranges are in the bag.",
        "Were you close? Try again with a different fruit!",
      ],
    },
  },

  // ─── Lesson 18: How Far Apart? ───────────────────────────────────────
  {
    id: 18,
    title: "How Far Apart?",
    subtitle: "Find the gap between numbers!",
    emoji: "↔️",
    color: "#FFB300",
    colorLight: "#FFF8E1",
    objective:
      "Determine the distance (gap) between two numbers using a number line or mental counting.",
    readyWhen: "She finds the gap between any two numbers up to 20 in under 3 seconds.",
    exercises: [
      // See It
      {
        name: "Gap Spotter",
        icon: "👁️",
        type: "see",
        goal: "See the gap between two numbers — it's just a little hop!",
        howTo: [
          "7 and 10 — how far apart? Count the hops: 8, 9, 10… that's 3!",
          "The highlighted part shows the gap on the number line.",
          "Bigger gap = numbers are further apart. Small gap = close neighbours!",
        ],
        visual: {
          type: "numberLine",
          max: 20,
          markers: [
            { value: 7, label: "7", color: "#FFB300" },
            { value: 10, label: "10", color: "#FFB300" },
          ],
          highlights: [{ from: 7, to: 10 }],
          color: "#FFB300",
        },
        positions: [
          {
            label: "Gap: 7 to 10",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 7, label: "7", color: "#FFB300" },
                { value: 10, label: "10", color: "#FFB300" },
              ],
              highlights: [{ from: 7, to: 10 }],
              color: "#FFB300",
            },
            answer: "The gap is 3! Count: 8, 9, 10 — three hops.",
          },
          {
            label: "Gap: 3 to 8",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 3, label: "3", color: "#FFB300" },
                { value: 8, label: "8", color: "#FFB300" },
              ],
              highlights: [{ from: 3, to: 8 }],
              color: "#FFB300",
            },
            answer: "The gap is 5! That's a bigger hop than 7 to 10.",
          },
          {
            label: "Gap: 14 to 18",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 14, label: "14", color: "#FFB300" },
                { value: 18, label: "18", color: "#FFB300" },
              ],
              highlights: [{ from: 14, to: 18 }],
              color: "#FFB300",
            },
            answer: "The gap is 4! Even with bigger numbers, the gap is easy to find.",
          },
        ],
        successTarget: 3,
        parentNote:
          "This distance sense is what she'll need for subtraction without borrowing.",
      },

      // Spot It
      {
        name: "Gap Flash",
        icon: "🔍",
        type: "spot",
        goal: "Flash two numbers — what's the gap between them?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 5, color: "#FFB300" },
            question: "5 and 9 — what's the gap?",
            options: ["3", "4", "5", "6"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 12, color: "#FFB300" },
            question: "12 and 17 — how far apart?",
            options: ["3", "4", "5", "6"],
            correct: 2,
          },
          {
            visual: { type: "number", value: 2, color: "#FFB300" },
            question: "2 and 10 — what's the gap?",
            options: ["6", "7", "8", "9"],
            correct: 2,
          },
          {
            visual: { type: "number", value: 15, color: "#FFB300" },
            question: "15 and 19 — how far apart?",
            options: ["2", "3", "4", "5"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "This distance sense is what she'll need for subtraction without borrowing.",
      },

      // Do It
      {
        name: "Gap Race",
        icon: "⚡",
        type: "do",
        goal: "Find the gap between two numbers — speed it up!",
        generator: "gapBetween",
        config: { min: 0, max: 20 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "This distance sense is what she'll need for subtraction without borrowing.",
      },
    ],
    dailyPractice: {
      title: "Gap Game",
      steps: [
        "Which pair is further apart: 5 & 8, or 12 & 18?",
        "Pick two house numbers on your street — what's the gap?",
        "Can you find two numbers with a gap of exactly 7?",
      ],
    },
  },
];
