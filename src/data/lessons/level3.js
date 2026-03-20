// Level 3 — "What Comes Next?" (Patterns)
// Goal: Recognise, extend, and predict repeating and growing/shrinking patterns.

export default [
  // ─── Lesson 10: Repeat & Predict ───────────────────────────────────
  {
    id: 10,
    title: "Repeat & Predict",
    subtitle: "Find the rule, predict the next!",
    emoji: "🔁",
    color: "#7E57C2",
    colorLight: "#EDE7F6",
    objective:
      "Identify the repeating unit in AB, ABC, and AABB patterns and predict the next element.",
    readyWhen:
      "She can name the repeating unit and predict 2–3 elements ahead.",
    exercises: [
      // See It
      {
        name: "Pattern Rules",
        icon: "👁️",
        type: "see",
        goal: "Every pattern has a rule — find it and you can predict forever!",
        howTo: [
          "🔴🔵🔴🔵🔴🔵 — the rule is: red, blue, repeating!",
          "🟡🟡🟢🟡🟡🟢 — the rule is: yellow, yellow, green!",
          "Once you know the rule, you know what comes next!",
        ],
        visual: {
          type: "pattern",
          items: ["🔴", "🔵", "🔴", "🔵", "🔴", "🔵"],
          blanks: [],
          color: "#7E57C2",
        },
        positions: [
          {
            label: "AB pattern",
            visual: {
              type: "pattern",
              items: ["🔴", "🔵", "🔴", "🔵", "🔴", "🔵"],
              blanks: [],
              color: "#7E57C2",
            },
            answer: "Red, blue repeating — the unit is just 2: red, blue!",
          },
          {
            label: "ABC pattern",
            visual: {
              type: "pattern",
              items: ["🟡", "🟢", "🔵", "🟡", "🟢", "🔵"],
              blanks: [],
              color: "#7E57C2",
            },
            answer: "Yellow, green, blue — a 3-part repeating unit!",
          },
          {
            label: "AABB pattern",
            visual: {
              type: "pattern",
              items: ["🔴", "🔴", "🔵", "🔵", "🔴", "🔴", "🔵", "🔵"],
              blanks: [],
              color: "#7E57C2",
            },
            answer: "Two reds, two blues — the unit is 4 long!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Middle-of-pattern blanks are a step up from 'what comes next.'",
      },

      // Spot It
      {
        name: "What Comes Next?",
        icon: "🔍",
        type: "spot",
        goal: "See the pattern, pick what comes next!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "pattern",
              items: ["⭐", "🌙", "⭐", "🌙", "⭐", "?"],
              blanks: [5],
              color: "#7E57C2",
            },
            question: "What comes next: ⭐🌙⭐🌙⭐ ___?",
            options: ["⭐", "🌙", "☀️", "🌟"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🍎", "🍎", "🍌", "🍎", "🍎", "?"],
              blanks: [5],
              color: "#7E57C2",
            },
            question: "What comes next: 🍎🍎🍌🍎🍎 ___?",
            options: ["🍎", "🍌", "🍇", "🍊"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🔵", "🔵", "🔴", "🔴", "🔵", "🔵", "?", "?"],
              blanks: [6, 7],
              color: "#7E57C2",
            },
            question: "AABB: 🔵🔵🔴🔴🔵🔵 ___ ___?",
            options: ["🔵🔵", "🔴🔴", "🔵🔴", "🔴🔵"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🟢", "🟡", "🔴", "🟢", "🟡", "?"],
              blanks: [5],
              color: "#7E57C2",
            },
            question: "What completes the pattern: 🟢🟡🔴🟢🟡 ___?",
            options: ["🟢", "🟡", "🔴", "🟠"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "Middle-of-pattern blanks are a step up from 'what comes next.'",
      },

      // Do It
      {
        name: "Pattern Predict",
        icon: "⚡",
        type: "do",
        goal: "Predict the next piece — faster and faster!",
        generator: "patternNext",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "Middle-of-pattern blanks are a step up from 'what comes next.'",
      },
    ],
    dailyPractice: {
      title: "Pattern Daily",
      steps: [
        "Clap a pattern: clap-snap-clap-snap. Can she continue it?",
        "Spot patterns on clothes, tiles, or fences. What's the repeating unit?",
      ],
    },
  },

  // ─── Lesson 11: Growing & Shrinking ────────────────────────────────
  {
    id: 11,
    title: "Growing & Shrinking",
    subtitle: "Numbers go up or down by a rule!",
    emoji: "📈",
    color: "#7E57C2",
    colorLight: "#EDE7F6",
    objective:
      "Identify the constant difference in growing (+) and shrinking (-) number sequences.",
    readyWhen:
      "She can state the rule ('add 2' or 'subtract 3') and predict the next number.",
    exercises: [
      // See It
      {
        name: "Up and Down Rules",
        icon: "👁️",
        type: "see",
        goal: "Find the hidden rule: what do we add or subtract each time?",
        howTo: [
          "2, 4, 6, 8 … each time we ADD 2!",
          "20, 17, 14, 11 … each time we SUBTRACT 3!",
          "Find the jump, and you can predict forever.",
        ],
        visual: {
          type: "numberLine",
          max: 20,
          markers: [
            { value: 2, label: "2", color: "#7E57C2" },
            { value: 4, label: "4", color: "#7E57C2" },
            { value: 6, label: "6", color: "#7E57C2" },
            { value: 8, label: "8", color: "#7E57C2" },
          ],
          highlights: [
            { from: 2, to: 4 },
            { from: 4, to: 6 },
            { from: 6, to: 8 },
          ],
          color: "#7E57C2",
        },
        positions: [
          {
            label: "+2 pattern",
            visual: {
              type: "numberLine",
              max: 20,
              markers: [
                { value: 2, label: "2", color: "#7E57C2" },
                { value: 4, label: "4", color: "#7E57C2" },
                { value: 6, label: "6", color: "#7E57C2" },
                { value: 8, label: "8", color: "#7E57C2" },
              ],
              highlights: [{ from: 2, to: 4 }, { from: 4, to: 6 }, { from: 6, to: 8 }],
              color: "#7E57C2",
            },
            answer: "Each jump is +2. Next comes 10, then 12!",
          },
          {
            label: "-3 pattern",
            visual: {
              type: "numberLine",
              max: 25,
              markers: [
                { value: 20, label: "20", color: "#B39DDB" },
                { value: 17, label: "17", color: "#B39DDB" },
                { value: 14, label: "14", color: "#B39DDB" },
                { value: 11, label: "11", color: "#B39DDB" },
              ],
              highlights: [{ from: 17, to: 20 }, { from: 14, to: 17 }, { from: 11, to: 14 }],
              color: "#B39DDB",
            },
            answer: "Each jump goes back 3. Next is 8, then 5!",
          },
        ],
        successTarget: 2,
        parentNote:
          "If she spots the 'growing add' pattern, that's exceptional.",
      },

      // Spot It
      {
        name: "Next Number",
        icon: "🔍",
        type: "spot",
        goal: "What number comes next in the sequence?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "number", value: 10, color: "#7E57C2" },
            question: "5, 10, 15, 20, ___?",
            options: [22, 24, 25, 30],
            correct: 2,
          },
          {
            visual: { type: "number", value: 18, color: "#7E57C2" },
            question: "30, 27, 24, 21, ___?",
            options: [17, 18, 19, 20],
            correct: 1,
          },
          {
            visual: { type: "number", value: 16, color: "#7E57C2" },
            question: "4, 8, 12, 16, ___?",
            options: [17, 18, 20, 24],
            correct: 2,
          },
          {
            visual: { type: "number", value: 50, color: "#7E57C2" },
            question: "10, 20, 30, 40, ___?",
            options: [45, 50, 55, 60],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote:
          "If she spots the 'growing add' pattern, that's exceptional.",
      },

      // Do It
      {
        name: "Grow & Shrink",
        icon: "⚡",
        type: "do",
        goal: "Find the rule and predict the next number!",
        generator: "growShrink",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "If she spots the 'growing add' pattern, that's exceptional.",
      },
    ],
    dailyPractice: {
      title: "Growing & Shrinking Daily",
      steps: [
        "Count by 2s while walking up stairs. Then count back down by 2s!",
        "Skip-count by 5s to 50 — then try shrinking back to 0.",
      ],
    },
  },

  // ─── Lesson 12: Shape Shift ────────────────────────────────────────
  {
    id: 12,
    title: "Shape Shift",
    subtitle: "Two rules at once — size AND colour!",
    emoji: "🎭",
    color: "#7E57C2",
    colorLight: "#EDE7F6",
    objective:
      "Track patterns that change two attributes simultaneously (e.g., color + size, shape + count).",
    readyWhen:
      "She names both rules in a two-attribute pattern.",
    exercises: [
      // See It
      {
        name: "Double Rules",
        icon: "👁️",
        type: "see",
        goal: "Some patterns change TWO things at once. Find both rules!",
        howTo: [
          "🔴⬛ 🔵⬛ 🔴⬛ — colour changes, shape stays!",
          "But what if BOTH change?",
          "Big-red, small-blue, big-red, small-blue — two rules: size AND colour!",
        ],
        visual: {
          type: "pattern",
          items: ["🔴", "🔹", "🔴", "🔹", "🔴", "🔹"],
          blanks: [],
          color: "#7E57C2",
        },
        positions: [
          {
            label: "Colour + Shape",
            visual: {
              type: "pattern",
              items: ["🔴", "🔹", "🔴", "🔹", "🔴", "🔹"],
              blanks: [],
              color: "#7E57C2",
            },
            answer: "Two rules at once: colour alternates (red/blue) AND shape alternates (circle/diamond)!",
          },
          {
            label: "Emoji + Count",
            visual: {
              type: "pattern",
              items: ["⭐", "⭐⭐", "🌙", "⭐", "⭐⭐", "🌙"],
              blanks: [],
              color: "#B39DDB",
            },
            answer: "The type cycles (star, double-star, moon) AND the count changes!",
          },
        ],
        successTarget: 2,
        parentNote:
          "Tracking two attributes simultaneously is genuine cognitive load.",
      },

      // Spot It
      {
        name: "Find Both Rules",
        icon: "🔍",
        type: "spot",
        goal: "What are the TWO rules? Predict the blank!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "pattern",
              items: ["🔴", "🔹", "🔴", "🔹", "?", "🔹"],
              blanks: [4],
              color: "#7E57C2",
            },
            question: "🔴🔹🔴🔹 ___ 🔹 — what fills the blank?",
            options: ["🔹", "🔴", "🟢", "🔵"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["⬆️", "⬇️", "⬆️", "⬇️", "⬆️", "?"],
              blanks: [5],
              color: "#7E57C2",
            },
            question: "⬆️⬇️⬆️⬇️⬆️ ___?",
            options: ["⬆️", "⬇️", "➡️", "⬅️"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["🐱", "🐶", "🐱", "🐶", "🐱", "🐶", "?", "?"],
              blanks: [6, 7],
              color: "#7E57C2",
            },
            question: "🐱🐶🐱🐶🐱🐶 ___ ___?",
            options: ["🐱🐶", "🐶🐱", "🐱🐱", "🐶🐶"],
            correct: 0,
          },
          {
            visual: {
              type: "pattern",
              items: ["🟥", "🟦", "🟨", "🟥", "🟦", "?"],
              blanks: [5],
              color: "#7E57C2",
            },
            question: "🟥🟦🟨🟥🟦 ___? (3-part cycle)",
            options: ["🟥", "🟦", "🟨", "🟩"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "Tracking two attributes simultaneously is genuine cognitive load.",
      },

      // Do It
      {
        name: "Shape Shift Speed",
        icon: "⚡",
        type: "do",
        goal: "Multi-rule patterns — predict and win!",
        generator: "patternNext",
        config: {},
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 3,
        parentNote:
          "Tracking two attributes simultaneously is genuine cognitive load.",
      },
    ],
    dailyPractice: {
      title: "Shape Shift Daily",
      steps: [
        "Make a pattern with two rules using toys or crayons (e.g., big-red, small-blue).",
        "Look at floor tiles or wallpaper — can you find patterns with TWO changing things?",
      ],
    },
  },
];
