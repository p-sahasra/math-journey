// Level 6 — "Shape World" (Geometry)
// She knows numbers. Goal: see shapes EVERYWHERE and understand their properties.

export default [
  // ─── Lesson 19: Shape Hunt ───────────────────────────────────────────
  {
    id: 19,
    title: "Shape Hunt",
    subtitle: "Shapes are hiding everywhere!",
    emoji: "🔍",
    color: "#66BB6A",
    colorLight: "#E8F5E9",
    objective:
      "Identify basic shapes (triangles, squares, circles) embedded in real-world compound scenes.",
    readyWhen: "She spots hidden shapes in buildings, signs, and everyday objects.",
    exercises: [
      // See It
      {
        name: "Shape Scenes",
        icon: "👁️",
        type: "see",
        goal: "A house is a triangle on a square! Find shapes hiding in pictures.",
        howTo: [
          "Look at this house — a triangle roof on a square body!",
          "A window? That's a rectangle. A wheel? That's a circle.",
          "Shapes stack together to make everything you see.",
        ],
        visual: {
          type: "shapes",
          shapes: [
            { type: "rect", x: 30, y: 50, w: 40, h: 40, fill: "#A5D6A7" },
            { type: "triangle", x: 50, y: 50, w: 44, h: 30, fill: "#EF5350" },
            { type: "rect", x: 42, y: 65, w: 10, h: 15, fill: "#8D6E63" },
            { type: "circle", x: 55, y: 62, w: 8, h: 8, fill: "#42A5F5" },
          ],
          color: "#66BB6A",
        },
        positions: [
          {
            label: "The House",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 30, y: 50, w: 40, h: 40, fill: "#A5D6A7" },
                { type: "triangle", x: 50, y: 50, w: 44, h: 30, fill: "#EF5350" },
                { type: "rect", x: 42, y: 65, w: 10, h: 15, fill: "#8D6E63" },
              ],
              color: "#66BB6A",
            },
            answer: "1 triangle (roof) + 2 rectangles (walls + door) = 3 shapes!",
          },
          {
            label: "The Robot",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 40, y: 20, w: 20, h: 20, fill: "#90A4AE" },
                { type: "rect", x: 35, y: 42, w: 30, h: 35, fill: "#78909C" },
                { type: "circle", x: 45, y: 27, w: 5, h: 5, fill: "#F44336" },
                { type: "circle", x: 55, y: 27, w: 5, h: 5, fill: "#F44336" },
                { type: "triangle", x: 50, y: 20, w: 10, h: 8, fill: "#FFB300" },
              ],
              color: "#66BB6A",
            },
            answer: "2 rectangles (head + body), 2 circles (eyes), 1 triangle (hat) — 5 shapes!",
          },
          {
            label: "The Tree",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 47, y: 60, w: 6, h: 25, fill: "#8D6E63" },
                { type: "circle", x: 50, y: 45, w: 30, h: 30, fill: "#4CAF50" },
              ],
              color: "#66BB6A",
            },
            answer: "1 rectangle (trunk) + 1 circle (leafy top) = 2 shapes!",
          },
        ],
        successTarget: 3,
        parentNote:
          "If she sees embedded shapes, she's developing architect-level spatial reasoning.",
      },

      // Spot It
      {
        name: "Shape Count",
        icon: "🔍",
        type: "spot",
        goal: "A shape scene flashes — how many triangles are hiding?",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 30, y: 50, w: 40, h: 40, fill: "#A5D6A7" },
                { type: "triangle", x: 50, y: 50, w: 44, h: 30, fill: "#EF5350" },
                { type: "triangle", x: 20, y: 70, w: 15, h: 20, fill: "#42A5F5" },
              ],
              color: "#66BB6A",
            },
            question: "How many triangles were hiding?",
            options: ["1", "2", "3", "0"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "circle", x: 30, y: 40, w: 20, h: 20, fill: "#FFB300" },
                { type: "circle", x: 60, y: 40, w: 15, h: 15, fill: "#42A5F5" },
                { type: "rect", x: 40, y: 65, w: 25, h: 20, fill: "#A5D6A7" },
                { type: "circle", x: 45, y: 30, w: 10, h: 10, fill: "#EF5350" },
              ],
              color: "#66BB6A",
            },
            question: "How many circles did you spot?",
            options: ["1", "2", "3", "4"],
            correct: 2,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 20, y: 30, w: 25, h: 20, fill: "#78909C" },
                { type: "rect", x: 55, y: 30, w: 25, h: 20, fill: "#90A4AE" },
                { type: "rect", x: 37, y: 55, w: 25, h: 30, fill: "#B0BEC5" },
                { type: "triangle", x: 50, y: 25, w: 60, h: 20, fill: "#EF5350" },
              ],
              color: "#66BB6A",
            },
            question: "How many rectangles in this building?",
            options: ["1", "2", "3", "4"],
            correct: 2,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "triangle", x: 25, y: 40, w: 20, h: 25, fill: "#4CAF50" },
                { type: "triangle", x: 50, y: 35, w: 25, h: 30, fill: "#388E3C" },
                { type: "triangle", x: 40, y: 50, w: 15, h: 20, fill: "#66BB6A" },
                { type: "rect", x: 38, y: 70, w: 8, h: 15, fill: "#8D6E63" },
              ],
              color: "#66BB6A",
            },
            question: "This is a pine tree — how many triangles make it up?",
            options: ["1", "2", "3", "4"],
            correct: 2,
          },
        ],
        successTarget: 3,
        parentNote:
          "If she sees embedded shapes, she's developing architect-level spatial reasoning.",
      },

      // Do It
      {
        name: "Shape Spotter",
        icon: "⚡",
        type: "do",
        goal: "Count the shapes in scenes — faster each round!",
        generator: "shapeCount",
        config: { maxShapes: 6, shapeTypes: ["triangle", "rect", "circle"] },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "If she sees embedded shapes, she's developing architect-level spatial reasoning.",
      },
    ],
    dailyPractice: {
      title: "Shape Safari",
      steps: [
        "Walk around the room — how many rectangles can you find?",
        "Look outside — can you find a triangle? A circle?",
        "Draw a picture using ONLY triangles, squares, and circles.",
      ],
    },
  },

  // ─── Lesson 20: Mirror Mirror ────────────────────────────────────────
  {
    id: 20,
    title: "Mirror Mirror",
    subtitle: "Both halves match!",
    emoji: "🦋",
    color: "#66BB6A",
    colorLight: "#E8F5E9",
    objective:
      "Identify symmetrical shapes and tell whether a line of symmetry divides a shape into two matching halves.",
    readyWhen: "She can draw the other half of a symmetrical shape given one half.",
    exercises: [
      // See It
      {
        name: "Butterfly Test",
        icon: "👁️",
        type: "see",
        goal: "A butterfly is the same on both sides — that's symmetry!",
        howTo: [
          "Fold a butterfly in half — both sides match perfectly!",
          "The fold line is called the line of symmetry.",
          "Not everything is symmetrical — a hand waving is NOT the same on both sides.",
        ],
        visual: {
          type: "shapes",
          shapes: [
            { type: "triangle", x: 30, y: 40, w: 20, h: 30, fill: "#AB47BC" },
            { type: "triangle", x: 70, y: 40, w: 20, h: 30, fill: "#AB47BC" },
            { type: "circle", x: 50, y: 45, w: 8, h: 8, fill: "#8D6E63" },
          ],
          showSymmetryLine: true,
          color: "#66BB6A",
        },
        positions: [
          {
            label: "Butterfly wings",
            visual: {
              type: "shapes",
              shapes: [
                { type: "triangle", x: 30, y: 40, w: 20, h: 30, fill: "#AB47BC" },
                { type: "triangle", x: 70, y: 40, w: 20, h: 30, fill: "#AB47BC" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            answer: "Both wings are the same — perfectly symmetrical!",
          },
          {
            label: "Lopsided shape",
            visual: {
              type: "shapes",
              shapes: [
                { type: "triangle", x: 30, y: 40, w: 20, h: 30, fill: "#EF5350" },
                { type: "circle", x: 70, y: 50, w: 15, h: 15, fill: "#42A5F5" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            answer: "Nope! One side is a triangle, the other is a circle — NOT symmetrical.",
          },
          {
            label: "Heart shape",
            visual: {
              type: "shapes",
              shapes: [
                { type: "circle", x: 38, y: 40, w: 18, h: 18, fill: "#EF5350" },
                { type: "circle", x: 62, y: 40, w: 18, h: 18, fill: "#EF5350" },
                { type: "triangle", x: 50, y: 55, w: 30, h: 25, fill: "#EF5350" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            answer: "A heart is symmetrical — fold it down the middle and both sides match!",
          },
        ],
        successTarget: 3,
        parentNote: "Symmetry is foundational for fractions and art/design.",
      },

      // Spot It
      {
        name: "Symmetry Flash",
        icon: "🔍",
        type: "spot",
        goal: "Is this shape symmetrical? Decide fast!",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 35, y: 35, w: 30, h: 30, fill: "#42A5F5" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            question: "Is this square symmetrical?",
            options: ["Yes!", "No!", "Only sideways", "Can't tell"],
            correct: 0,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "triangle", x: 35, y: 35, w: 30, h: 30, fill: "#FFB300" },
                { type: "circle", x: 70, y: 60, w: 12, h: 12, fill: "#EF5350" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            question: "Is this arrangement symmetrical?",
            options: ["Yes!", "No!", "Almost", "Only if rotated"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "circle", x: 35, y: 50, w: 20, h: 20, fill: "#AB47BC" },
                { type: "circle", x: 65, y: 50, w: 20, h: 20, fill: "#AB47BC" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            question: "Two circles, one on each side — symmetrical?",
            options: ["No", "Yes!", "Only one is", "Need more circles"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 25, y: 40, w: 20, h: 30, fill: "#4CAF50" },
                { type: "rect", x: 55, y: 40, w: 20, h: 15, fill: "#4CAF50" },
              ],
              showSymmetryLine: true,
              color: "#66BB6A",
            },
            question: "Two rectangles, but different sizes — symmetrical?",
            options: ["Yes!", "No!", "Half symmetrical", "They're both green"],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote: "Symmetry is foundational for fractions and art/design.",
      },

      // Do It
      {
        name: "Symmetry Sprint",
        icon: "⚡",
        type: "do",
        goal: "Decide if shapes are symmetrical — get faster!",
        generator: "symmetryCheck",
        config: { includeNear: true },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote: "Symmetry is foundational for fractions and art/design.",
      },
    ],
    dailyPractice: {
      title: "Symmetry Search",
      steps: [
        "Fold a piece of paper in half, cut a shape, unfold — it's symmetrical!",
        "Look at your face in a mirror — is it perfectly symmetrical?",
        "Find 3 things in the house that are symmetrical.",
      ],
    },
  },

  // ─── Lesson 21: Rotate It ───────────────────────────────────────────
  {
    id: 21,
    title: "Rotate It",
    subtitle: "Same shape, different angle!",
    emoji: "🔄",
    color: "#66BB6A",
    colorLight: "#E8F5E9",
    objective:
      "Recognise that a shape remains the same shape even when rotated or flipped.",
    readyWhen: "She identifies rotated shapes as 'same' 4 out of 5 times.",
    exercises: [
      // See It
      {
        name: "Spin & Match",
        icon: "👁️",
        type: "see",
        goal: "Turning a shape doesn't change WHAT it is — just how it looks!",
        howTo: [
          "Look at this L-shape. Now I rotate it 90°.",
          "It looks different, but it's the SAME shape — just turned!",
          "Your brain can learn to 'spin' shapes in your mind.",
        ],
        visual: {
          type: "shapes",
          shapes: [
            { type: "rect", x: 20, y: 40, w: 10, h: 30, fill: "#42A5F5" },
            { type: "rect", x: 20, y: 60, w: 25, h: 10, fill: "#42A5F5" },
            { type: "rect", x: 60, y: 40, w: 30, h: 10, fill: "#66BB6A" },
            { type: "rect", x: 80, y: 40, w: 10, h: 25, fill: "#66BB6A" },
          ],
          color: "#66BB6A",
        },
        positions: [
          {
            label: "L rotated",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 20, y: 40, w: 10, h: 30, fill: "#42A5F5" },
                { type: "rect", x: 20, y: 60, w: 25, h: 10, fill: "#42A5F5" },
              ],
              color: "#66BB6A",
            },
            answer: "This L-shape goes down then right.",
          },
          {
            label: "Same L, turned",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 60, y: 40, w: 30, h: 10, fill: "#66BB6A" },
                { type: "rect", x: 80, y: 40, w: 10, h: 25, fill: "#66BB6A" },
              ],
              color: "#66BB6A",
            },
            answer: "Same L-shape! Just rotated — it now goes right then down.",
          },
          {
            label: "Square stays square",
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 40, y: 35, w: 25, h: 25, fill: "#FFB300", rotate: 45 },
              ],
              color: "#66BB6A",
            },
            answer: "A rotated square looks like a diamond — but it's STILL a square!",
          },
        ],
        successTarget: 3,
        parentNote:
          "Mental rotation is trainable and predicts success in STEM fields.",
      },

      // Spot It
      {
        name: "Same or Different?",
        icon: "🔍",
        type: "spot",
        goal: "Two shapes flash — same shape rotated, or totally different?",
        flashDuration: 2000,
        problems: [
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "triangle", x: 25, y: 40, w: 20, h: 25, fill: "#42A5F5" },
                { type: "triangle", x: 65, y: 40, w: 20, h: 25, fill: "#42A5F5", rotate: 90 },
              ],
              color: "#66BB6A",
            },
            question: "Same shape rotated, or different shapes?",
            options: ["Same, rotated!", "Different shapes", "Same, not rotated", "Can't tell"],
            correct: 0,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 25, y: 40, w: 15, h: 25, fill: "#EF5350" },
                { type: "triangle", x: 65, y: 40, w: 20, h: 25, fill: "#EF5350" },
              ],
              color: "#66BB6A",
            },
            question: "Same shape rotated, or different?",
            options: ["Same, rotated!", "Different shapes", "Mirror image", "Same colour means same"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "rect", x: 20, y: 45, w: 25, h: 12, fill: "#FFB300" },
                { type: "rect", x: 60, y: 35, w: 12, h: 25, fill: "#FFB300" },
              ],
              color: "#66BB6A",
            },
            question: "Same rectangle, or different?",
            options: ["Different rectangles", "Same, rotated 90°!", "Same, not rotated", "One is a square"],
            correct: 1,
          },
          {
            visual: {
              type: "shapes",
              shapes: [
                { type: "circle", x: 30, y: 50, w: 20, h: 20, fill: "#AB47BC" },
                { type: "circle", x: 70, y: 50, w: 20, h: 20, fill: "#AB47BC", rotate: 180 },
              ],
              color: "#66BB6A",
            },
            question: "Is a rotated circle still the same?",
            options: ["No, it's upside down", "Yes — circles always look the same!", "Only if same colour", "It's an oval now"],
            correct: 1,
          },
        ],
        successTarget: 3,
        parentNote:
          "Mental rotation is trainable and predicts success in STEM fields.",
      },

      // Do It
      {
        name: "Rotation Race",
        icon: "⚡",
        type: "do",
        goal: "Match rotated shapes faster and faster!",
        generator: "rotateMatch",
        config: { shapeTypes: ["triangle", "rect", "L", "T"] },
        rounds: 5,
        startFlash: 3000,
        minFlash: 1000,
        successTarget: 4,
        parentNote:
          "Mental rotation is trainable and predicts success in STEM fields.",
      },
    ],
    dailyPractice: {
      title: "Spin & Find",
      steps: [
        "Take a block or toy — rotate it. Is it the same shape?",
        "Draw a simple shape. Can you draw it rotated 90°?",
        "Find a letter that looks different when rotated (like b and d).",
      ],
    },
  },
];
