// Level 4 — "Fair Share" (Division)
// Goal: Understand equal sharing, remainders, and grouping as two faces of division.

export default [
  // ─── Lesson 13: Split It ───────────────────────────────────────────
  {
    id: 13,
    title: "Split It",
    subtitle: "Share equally — everyone gets the same!",
    emoji: "🍰",
    color: "#42A5F5",
    colorLight: "#E3F2FD",
    objective:
      "Divide a collection into equal groups with no remainder (partition division).",
    readyWhen:
      "She solves sharing problems up to 20 without dealing one-by-one.",
    exercises: [
      // See It
      {
        name: "Fair Sharing",
        icon: "👁️",
        type: "see",
        goal: "Share things fairly — everyone gets the same amount!",
        howTo: [
          "12 cookies, 3 friends. Think: 3 × ___ = 12.",
          "3 × 4 = 12. Each friend gets 4!",
          "Sharing IS division. 12 ÷ 3 = 4.",
        ],
        visual: { type: "emoji", emoji: "🍪", count: 12, color: "#42A5F5" },
        positions: [
          {
            label: "12 ÷ 3 = 4",
            visual: { type: "emoji", emoji: "🍪", count: 12, color: "#42A5F5" },
            answer: "12 cookies shared among 3 friends = 4 each!",
          },
          {
            label: "10 ÷ 2 = 5",
            visual: { type: "emoji", emoji: "🍬", count: 10, color: "#1E88E5" },
            answer: "10 sweets, 2 people — 5 each. Easy!",
          },
          {
            label: "15 ÷ 5 = 3",
            visual: { type: "emoji", emoji: "⭐", count: 15, color: "#64B5F6" },
            answer: "15 stars split 5 ways — 3 each!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Watch whether she's mentally dealing one-by-one or jumping to the answer.",
      },

      // Spot It
      {
        name: "Share Flash",
        icon: "🔍",
        type: "spot",
        goal: "Quick share! How many does each person get?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 15, color: "#42A5F5" },
            question: "15 shared among 5 people. Each gets?",
            options: [2, 3, 4, 5],
            correct: 1,
          },
          {
            visual: { type: "number", value: 12, color: "#42A5F5" },
            question: "12 shared among 4 people. Each gets?",
            options: [2, 3, 4, 6],
            correct: 1,
          },
          {
            visual: { type: "number", value: 18, color: "#42A5F5" },
            question: "18 shared among 3 people. Each gets?",
            options: [4, 5, 6, 7],
            correct: 2,
          },
          {
            visual: { type: "number", value: 20, color: "#42A5F5" },
            question: "20 shared between 2 people. Each gets?",
            options: [8, 9, 10, 12],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "Watch whether she's mentally dealing one-by-one or jumping to the answer.",
      },

      // Do It
      {
        name: "Split Speed",
        icon: "⚡",
        type: "do",
        goal: "Share it out — quick and fair!",
        generator: "splitEvenly",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "Watch whether she's mentally dealing one-by-one or jumping to the answer.",
      },
    ],
    dailyPractice: {
      title: "Split It Daily",
      steps: [
        "Share snacks equally at the table. How many does each person get?",
        "Deal cards to family members — how many each if you deal the whole pack?",
      ],
    },
  },

  // ─── Lesson 14: Leftovers ─────────────────────────────────────────
  {
    id: 14,
    title: "Leftovers",
    subtitle: "Sometimes it doesn't share perfectly!",
    emoji: "🥧",
    color: "#42A5F5",
    colorLight: "#E3F2FD",
    objective:
      "Understand that division can leave a remainder, and that's perfectly fine.",
    readyWhen:
      "She can state both the quotient and the remainder for simple problems.",
    exercises: [
      // See It
      {
        name: "Remainders Are OK",
        icon: "👁️",
        type: "see",
        goal: "Sometimes there are leftovers — and that's totally fine!",
        howTo: [
          "7 cookies, 3 friends.",
          "Each gets 2… but there's 1 left over!",
          "That leftover is called a 'remainder'.",
          "7 ÷ 3 = 2 remainder 1.",
        ],
        visual: { type: "emoji", emoji: "🍪", count: 7, color: "#42A5F5" },
        positions: [
          {
            label: "7 ÷ 3 = 2 r1",
            visual: { type: "emoji", emoji: "🍪", count: 7, color: "#42A5F5" },
            answer: "Each gets 2 cookies (that's 6), with 1 leftover!",
          },
          {
            label: "11 ÷ 4 = 2 r3",
            visual: { type: "emoji", emoji: "🧁", count: 11, color: "#1E88E5" },
            answer: "Each of 4 friends gets 2 cupcakes (8 total), with 3 left over!",
          },
          {
            label: "13 ÷ 5 = 2 r3",
            visual: { type: "emoji", emoji: "🍎", count: 13, color: "#64B5F6" },
            answer: "5 friends, 2 apples each (10) — 3 apples left over!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Leftovers aren't a mistake — they're just what's left.",
      },

      // Spot It
      {
        name: "Even or Leftovers?",
        icon: "🔍",
        type: "spot",
        goal: "Does it share evenly, or are there leftovers?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 10, color: "#42A5F5" },
            question: "10 cookies, 3 friends. Even or leftovers?",
            options: ["Shares evenly!", "1 left over", "2 left over", "3 left over"],
            correct: 1,
          },
          {
            visual: { type: "number", value: 12, color: "#42A5F5" },
            question: "12 shared among 4. Even or leftovers?",
            options: ["Shares evenly!", "1 left over", "2 left over", "3 left over"],
            correct: 0,
          },
          {
            visual: { type: "number", value: 14, color: "#42A5F5" },
            question: "14 shared among 3. Even or leftovers?",
            options: ["Shares evenly!", "1 left over", "2 left over", "3 left over"],
            correct: 2,
          },
          {
            visual: { type: "number", value: 17, color: "#42A5F5" },
            question: "17 shared among 5. Even or leftovers?",
            options: ["Shares evenly!", "1 left over", "2 left over", "3 left over"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "Leftovers aren't a mistake — they're just what's left.",
      },

      // Do It
      {
        name: "Leftover Launch",
        icon: "⚡",
        type: "do",
        goal: "Share it out — how many each and how many left?",
        generator: "withLeftovers",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "Leftovers aren't a mistake — they're just what's left.",
      },
    ],
    dailyPractice: {
      title: "Leftovers Daily",
      steps: [
        "Share a snack between family members. Any left over? Who gets the extra?",
        "Count toys and try to split them into groups of 3. Any remainders?",
      ],
    },
  },

  // ─── Lesson 15: Groups Of ─────────────────────────────────────────
  {
    id: 15,
    title: "Groups Of",
    subtitle: "How many groups can you make?",
    emoji: "📦",
    color: "#42A5F5",
    colorLight: "#E3F2FD",
    objective:
      "Understand grouping (measurement) division: 'How many groups of N fit into M?'",
    readyWhen:
      "She sees that sharing and grouping give the same answer and can solve both.",
    exercises: [
      // See It
      {
        name: "Sharing vs Grouping",
        icon: "👁️",
        type: "see",
        goal: "Sharing and grouping are BOTH division — same answer!",
        howTo: [
          "20 sweets in groups of 4. How many groups?",
          "Count: 4, 8, 12, 16, 20 — that's 5 groups!",
          "Notice: 20 ÷ 4 = 5 — same as sharing 20 among 4 people!",
          "Sharing asks 'how many each?' Grouping asks 'how many groups?'",
        ],
        visual: { type: "emoji", emoji: "🍬", count: 20, color: "#42A5F5" },
        positions: [
          {
            label: "20 in groups of 4",
            visual: { type: "emoji", emoji: "🍬", count: 20, color: "#42A5F5" },
            answer: "20 ÷ 4 = 5 groups. Same answer as 20 shared among 4!",
          },
          {
            label: "12 in groups of 3",
            visual: { type: "emoji", emoji: "🏀", count: 12, color: "#1E88E5" },
            answer: "12 ÷ 3 = 4 groups. Count by 3s: 3, 6, 9, 12!",
          },
        ],
        successTarget: 2,
        parentNote:
          "This bridges sharing (partition) and grouping (measurement) division.",
      },

      // Spot It
      {
        name: "How Many Groups?",
        icon: "🔍",
        type: "spot",
        goal: "See the total and group size — how many groups?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 15, color: "#42A5F5" },
            question: "15 things in groups of 3. How many groups?",
            options: [3, 4, 5, 6],
            correct: 2,
          },
          {
            visual: { type: "number", value: 16, color: "#42A5F5" },
            question: "16 things in groups of 4. How many groups?",
            options: [3, 4, 5, 6],
            correct: 1,
          },
          {
            visual: { type: "number", value: 20, color: "#42A5F5" },
            question: "20 things in groups of 5. How many groups?",
            options: [2, 3, 4, 5],
            correct: 2,
          },
          {
            visual: { type: "number", value: 18, color: "#42A5F5" },
            question: "18 things in groups of 6. How many groups?",
            options: [2, 3, 4, 6],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote:
          "This bridges sharing (partition) and grouping (measurement) division.",
      },

      // Do It
      {
        name: "Group It Up!",
        icon: "⚡",
        type: "do",
        goal: "Make groups — how many fit?",
        generator: "groupsOf",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "This bridges sharing (partition) and grouping (measurement) division.",
      },
    ],
    dailyPractice: {
      title: "Groups Of Daily",
      steps: [
        "Line up toys in groups of 4. How many groups? Any left over?",
        "At the shop: 'If each bag holds 5, how many bags for 20 oranges?'",
      ],
    },
  },
];
