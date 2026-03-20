// Level 8 — "Time & Order" (Sequencing & Duration)
// She can measure. Goal: understand sequences, duration, and calendar reasoning.

export default [
  // ─── Lesson 25: What Comes First? ────────────────────────────────────
  {
    id: 25,
    title: "What Comes First?",
    subtitle: "Some things MUST go in order!",
    emoji: "1️⃣",
    color: "#FF7043",
    colorLight: "#FBE9E7",
    objective:
      "Sequence events logically and distinguish between fixed-order and flexible-order steps.",
    readyWhen: "She can sequence 5 daily events and explain which order is flexible.",
    exercises: [
      // See It
      {
        name: "Morning Order",
        icon: "👁️",
        type: "see",
        goal: "Some things MUST go in order — you can't eat breakfast before waking up!",
        howTo: [
          "Wake up → get dressed → eat breakfast → brush teeth → go to school.",
          "You MUST wake up first. But could you brush teeth BEFORE breakfast?",
          "Some steps are fixed, some are flexible — think about which!",
        ],
        visual: {
          type: "pattern",
          items: ["🛏️ Wake up", "👕 Get dressed", "🥣 Eat breakfast", "🪥 Brush teeth", "🎒 Go to school"],
          blanks: [],
          color: "#FF7043",
        },
        positions: [
          {
            label: "Fixed order",
            visual: {
              type: "pattern",
              items: ["🛏️ Wake up", "→", "🎒 Go to school"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "You MUST wake up before going to school — that's fixed order!",
          },
          {
            label: "Flexible order",
            visual: {
              type: "pattern",
              items: ["👕 Get dressed", "⟷", "🥣 Eat breakfast"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "You COULD eat breakfast in pyjamas then get dressed — flexible!",
          },
          {
            label: "Recipe order",
            visual: {
              type: "pattern",
              items: ["🥚 Crack egg", "→", "🍳 Cook egg", "→", "🍽️ Eat egg"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "You can't cook an egg before cracking it — this order is fixed!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Flexible-order questions teach that some constraints are real, some are habit.",
      },

      // Spot It
      {
        name: "Sequence Flash",
        icon: "🔍",
        type: "spot",
        goal: "Events flash in scrambled order — what comes FIRST?",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "pattern",
              items: ["🍽️ Eat dinner", "🛒 Buy food", "👨‍🍳 Cook food", "🧹 Wash dishes"],
              blanks: [],
              color: "#FF7043",
            },
            question: "What must happen FIRST?",
            options: ["Eat dinner", "Buy food", "Cook food", "Wash dishes"],
            correct: 1,
          },
          {
            visual: {
              type: "pattern",
              items: ["📖 Read the book", "📚 Go to library", "🏠 Return home", "📝 Write a report"],
              blanks: [],
              color: "#FF7043",
            },
            question: "What comes first?",
            options: ["Write a report", "Read the book", "Go to library", "Return home"],
            correct: 2,
          },
          {
            visual: {
              type: "pattern",
              items: ["🌱 Plant grows", "💧 Water the seed", "🌻 Flower blooms", "🌰 Plant a seed"],
              blanks: [],
              color: "#FF7043",
            },
            question: "What's the very first step?",
            options: ["Water the seed", "Flower blooms", "Plant a seed", "Plant grows"],
            correct: 2,
          },
          {
            visual: {
              type: "pattern",
              items: ["🎂 Eat cake", "🎈 Decorate", "🎁 Open presents", "📨 Send invitations"],
              blanks: [],
              color: "#FF7043",
            },
            question: "For a birthday party, what must happen first?",
            options: ["Eat cake", "Open presents", "Decorate", "Send invitations"],
            correct: 3,
          },
        ],
        successTarget: 3,
        parentNote:
          "Flexible-order questions teach that some constraints are real, some are habit.",
      },

      // Do It
      {
        name: "Order Up!",
        icon: "⚡",
        type: "do",
        goal: "Put scrambled events in order — faster each round!",
        generator: "orderEvents",
        config: { eventCount: 4 },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "Flexible-order questions teach that some constraints are real, some are habit.",
      },
    ],
    dailyPractice: {
      title: "Sequence Detective",
      steps: [
        "Name 5 things you did this morning — in order!",
        "Which of those steps could you swap around?",
        "Tell a story backwards — start from the end!",
      ],
    },
  },

  // ─── Lesson 26: How Long Does It Take? ───────────────────────────────
  {
    id: 26,
    title: "How Long Does It Take?",
    subtitle: "Seconds, minutes, hours — feel the time!",
    emoji: "⏱️",
    color: "#FF7043",
    colorLight: "#FBE9E7",
    objective:
      "Build duration intuition using anchors (1 clap = 1 second, Happy Birthday = 20 seconds).",
    readyWhen: "She matches activities to reasonable durations and catches silly answers.",
    exercises: [
      // See It
      {
        name: "Time Anchors",
        icon: "👁️",
        type: "see",
        goal: "Build a FEEL for how long things take!",
        howTo: [
          "1 second = one clap. Try it!",
          "1 minute = sing 'Happy Birthday' about 3 times.",
          "1 hour = watch 2 TV episodes. A whole school day = about 6 hours.",
        ],
        visual: {
          type: "pattern",
          items: ["👏 1 second", "🎵 1 minute ≈ 60 seconds", "📺 1 hour ≈ 60 minutes"],
          blanks: [],
          color: "#FF7043",
        },
        positions: [
          {
            label: "One second",
            visual: { type: "emoji", emoji: "👏", count: 1, color: "#FF7043" },
            answer: "One clap — that's about 1 second. Super fast!",
          },
          {
            label: "One minute",
            visual: { type: "emoji", emoji: "🎵", count: 3, color: "#FF7043" },
            answer: "Sing Happy Birthday 3 times — that's roughly 1 minute.",
          },
          {
            label: "One hour",
            visual: { type: "emoji", emoji: "📺", count: 2, color: "#FF7043" },
            answer: "Two TV episodes (30 min each) — that's about 1 hour!",
          },
        ],
        successTarget: 3,
        parentNote: "Silly wrong answers build the 'that can't be right' filter.",
      },

      // Spot It
      {
        name: "Duration Match",
        icon: "🔍",
        type: "spot",
        goal: "How long does this take? Watch out for silly answers!",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "emoji", emoji: "🪥", count: 1, color: "#FF7043" },
            question: "How long does brushing teeth take?",
            options: ["2 seconds", "2 minutes", "2 hours", "2 days"],
            correct: 1,
          },
          {
            visual: { type: "emoji", emoji: "🎬", count: 1, color: "#FF7043" },
            question: "How long is a movie?",
            options: ["2 minutes", "2 hours", "2 days", "2 seconds"],
            correct: 1,
          },
          {
            visual: { type: "emoji", emoji: "😴", count: 1, color: "#FF7043" },
            question: "How long do you sleep at night?",
            options: ["8 minutes", "8 seconds", "8 hours", "8 days"],
            correct: 2,
          },
          {
            visual: { type: "emoji", emoji: "🤧", count: 1, color: "#FF7043" },
            question: "How long does a sneeze last?",
            options: ["About 1 second", "About 1 minute", "About 1 hour", "About 1 day"],
            correct: 0,
          },
        ],
        successTarget: 3,
        parentNote: "Silly wrong answers build the 'that can't be right' filter.",
      },

      // Do It
      {
        name: "Time Sense",
        icon: "⚡",
        type: "do",
        goal: "Match activities to durations — catch the silly ones!",
        generator: "durationMatch",
        config: { includeSilly: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote: "Silly wrong answers build the 'that can't be right' filter.",
      },
    ],
    dailyPractice: {
      title: "Time Challenge",
      steps: [
        "Close your eyes — tell me when you think 10 seconds have passed.",
        "How many times can you clap in 1 minute? Guess first, then try!",
        "Time how long it takes to put on your shoes — was it more or less than a minute?",
      ],
    },
  },

  // ─── Lesson 27: Days & Weeks ─────────────────────────────────────────
  {
    id: 27,
    title: "Days & Weeks",
    subtitle: "Days go in a circle — they repeat!",
    emoji: "📅",
    color: "#FF7043",
    colorLight: "#FBE9E7",
    objective:
      "Navigate days of the week as a cycle and calculate simple forward/backward day offsets.",
    readyWhen: "She answers 'what day is 3 days after Wednesday?' without counting on fingers.",
    exercises: [
      // See It
      {
        name: "Day Circle",
        icon: "👁️",
        type: "see",
        goal: "The days of the week go in a circle — after Sunday comes Monday again!",
        howTo: [
          "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday — then back to Monday!",
          "If today is Wednesday, tomorrow is Thursday.",
          "If today is Sunday, tomorrow starts the week again — Monday!",
        ],
        visual: {
          type: "pattern",
          items: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "→ Mon again!"],
          blanks: [],
          color: "#FF7043",
        },
        positions: [
          {
            label: "After Wednesday?",
            visual: {
              type: "pattern",
              items: ["Wed", "→", "Thu"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "After Wednesday comes Thursday — just one step forward!",
          },
          {
            label: "After Sunday?",
            visual: {
              type: "pattern",
              items: ["Sun", "→", "Mon"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "After Sunday we loop back to Monday — the circle continues!",
          },
          {
            label: "2 days after Friday?",
            visual: {
              type: "pattern",
              items: ["Fri", "→", "Sat", "→", "Sun"],
              blanks: [],
              color: "#FF7043",
            },
            answer: "Friday + 2 = Sunday! Count: Saturday (1), Sunday (2).",
          },
        ],
        successTarget: 3,
        parentNote: "Calendar arithmetic is where time meets number sense.",
      },

      // Spot It
      {
        name: "Day Jump",
        icon: "🔍",
        type: "spot",
        goal: "Jump forward in the week — what day do you land on?",
        flashDuration: 2000,
        problems: [
          {
            visual: { type: "emoji", emoji: "📅", count: 1, color: "#FF7043" },
            question: "Today is Friday. What is 2 days from now?",
            options: ["Saturday", "Sunday", "Monday", "Thursday"],
            correct: 1,
          },
          {
            visual: { type: "emoji", emoji: "📅", count: 1, color: "#FF7043" },
            question: "Today is Monday. What is 3 days from now?",
            options: ["Wednesday", "Thursday", "Tuesday", "Friday"],
            correct: 1,
          },
          {
            visual: { type: "emoji", emoji: "📅", count: 1, color: "#FF7043" },
            question: "Today is Saturday. What was 2 days AGO?",
            options: ["Monday", "Thursday", "Sunday", "Friday"],
            correct: 1,
          },
          {
            visual: { type: "emoji", emoji: "📅", count: 1, color: "#FF7043" },
            question: "Today is Wednesday. What is 7 days from now?",
            options: ["Thursday", "Saturday", "Wednesday again!", "Monday"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote: "Calendar arithmetic is where time meets number sense.",
      },

      // Do It
      {
        name: "Calendar Math",
        icon: "⚡",
        type: "do",
        goal: "Jump forward and backward through the week — get faster!",
        generator: "daysMath",
        config: { maxJump: 7, includeBackward: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote: "Calendar arithmetic is where time meets number sense.",
      },
    ],
    dailyPractice: {
      title: "Day Detective",
      steps: [
        "What day is it today? What day will it be in 3 days?",
        "Your birthday is coming — how many days until the next Saturday?",
        "If you skip a day, what TWO days of the week do you miss?",
      ],
    },
  },
];
