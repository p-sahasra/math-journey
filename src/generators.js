const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function makeOptions(correct, min, max, count = 4) {
  const opts = new Set([correct]);
  while (opts.size < count) {
    const n = rand(Math.max(1, min - 2), max + 2);
    if (n > 0 && n !== correct) opts.add(n);
  }
  const arr = shuffle([...opts]);
  return { options: arr, correct: arr.indexOf(correct) };
}

export function generateProblem(type, config = {}) {
  const generators = {
    dotFlash, groupSpot, closeToN, pairsTo10, pairsTo5, mixedPairs, breakTwo,
    bundleFlash, tensCompose, stretchCheck, patternNext, growShrink,
    splitEvenly, withLeftovers, groupsOf, closerTo, estimateCount, gapBetween,
    symmetryCheck, rotateMatch, weightCompare, durationMatch, daysMath,
    guessRule, ifThen, shapeCount, estimateLength, unitReason, orderEvents,
  };
  const gen = generators[type] || dotFlash;
  return gen(config);
}

// ─── A-0: Subitizing ────────────────────────────────────

function dotFlash({ minCount = 4, maxCount = 10, color = "#FF6B35" }) {
  const count = rand(minCount, maxCount);
  const layout = count <= 6 ? "dice" : pick(["grid", "random"]);
  const { options, correct } = makeOptions(count, minCount, maxCount);
  return { visual: { type: "dots", count, layout, color }, question: "How many dots?", options, correct };
}

function groupSpot({ minCount = 7, maxCount = 15, color = "#FF6B35" }) {
  const count = rand(minCount, maxCount);
  const g1 = rand(Math.floor(count / 3), Math.ceil(count * 2 / 3));
  const g2 = count - g1;
  const { options, correct } = makeOptions(count, minCount, maxCount);
  return { visual: { type: "dots", count, layout: "grouped", color, groups: [g1, g2] }, question: "How many in total?", options, correct };
}

function closeToN({ color = "#FF6B35" }) {
  const target = pick([5, 10]);
  const count = rand(target - 3, target + 3);
  const other = target === 5 ? 10 : 5;
  const answer = Math.abs(count - target) <= Math.abs(count - other) ? target : other;
  const opts = [target, other];
  return { visual: { type: "dots", count, layout: "random", color }, question: `Closer to ${target} or ${other}?`, options: opts, correct: opts.indexOf(answer) };
}

// ─── A-1: Number Bonds ──────────────────────────────────

function pairsTo10({ color = "#EC407A" }) {
  const n = rand(1, 9);
  const pair = 10 - n;
  const { options, correct } = makeOptions(pair, 1, 9);
  return { display: String(n), question: "What pairs with this to make 10?", options, correct };
}

function pairsTo5({ color = "#EC407A" }) {
  const n = rand(1, 4);
  const pair = 5 - n;
  const { options, correct } = makeOptions(pair, 1, 4);
  return { visual: { type: "hand", fingersUp: n, color }, question: "How many fingers hiding?", options, correct };
}

function mixedPairs({ color = "#EC407A" }) {
  return Math.random() < 0.5 ? pairsTo5({ color }) : pairsTo10({ color });
}

function breakTwo({ color = "#EC407A" }) {
  const n = rand(7, 15);
  const a = rand(1, n - 1);
  const b = n - a;
  const correctStr = `${a} + ${b}`;
  const wrongs = [`${a + 1} + ${b}`, `${a} + ${b + 1}`, `${Math.max(1, a - 1)} + ${Math.max(1, b - 1)}`];
  const opts = shuffle([correctStr, ...wrongs.slice(0, 3)]);
  return { display: String(n), question: `Which adds to ${n}?`, options: opts, correct: opts.indexOf(correctStr) };
}

// ─── A-2: Place Value ───────────────────────────────────

function bundleFlash({ minNum = 15, maxNum = 50, color = "#26A69A" }) {
  const n = rand(minNum, maxNum);
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const correctStr = `${tens} tens, ${ones} ones`;
  const wrongs = [
    `${tens + 1} tens, ${ones} ones`,
    `${tens} tens, ${ones + 1 > 9 ? ones - 1 : ones + 1} ones`,
    `${Math.max(0, tens - 1)} tens, ${ones + 10} ones`,
  ];
  const opts = shuffle([correctStr, ...wrongs.slice(0, 3)]);
  return { display: String(n), question: "Tens and ones?", options: opts, correct: opts.indexOf(correctStr) };
}

function tensCompose({ color = "#26A69A" }) {
  const tens = rand(1, 4);
  const ones = rand(0, 9);
  const n = tens * 10 + ones;
  const { options, correct } = makeOptions(n, 10, 50);
  return { visual: { type: "bundles", tens, ones, color }, question: "What number?", options, correct };
}

function stretchCheck({ color = "#26A69A" }) {
  const n = rand(20, 49);
  const isCorrect = Math.random() < 0.5;
  const a = rand(5, n - 5);
  const b = isCorrect ? n - a : n - a + pick([-1, 1, 2, -2]);
  const opts = ["Yes! ✓", "No! ✗"];
  return { display: `${n} = ${a} + ${b} ?`, question: "Is this right?", options: opts, correct: isCorrect ? 0 : 1 };
}

// ─── A-3: Patterns ──────────────────────────────────────

function patternNext({ color = "#7E57C2" }) {
  const patterns = [
    { seq: ["🔴", "🔵", "🔴", "🔵", "🔴"], next: "🔵", wrong: ["🔴", "🟢", "🟡"] },
    { seq: ["⭐", "🌙", "⭐", "🌙", "⭐"], next: "🌙", wrong: ["⭐", "☀️", "🌟"] },
    { seq: ["🔺", "🔺", "🔵", "🔺", "🔺"], next: "🔵", wrong: ["🔺", "🟢", "🟡"] },
    { seq: ["🍎", "🍌", "🍎", "🍌", "🍎"], next: "🍌", wrong: ["🍎", "🍇", "🍊"] },
    { seq: ["😊", "😊", "😢", "😊", "😊"], next: "😢", wrong: ["😊", "😄", "🥰"] },
    { seq: ["🟦", "🟦", "🟥", "🟦", "🟦"], next: "🟥", wrong: ["🟦", "🟨", "🟩"] },
  ];
  const p = pick(patterns);
  const opts = shuffle([p.next, ...p.wrong.slice(0, 3)]);
  return { visual: { type: "pattern", items: p.seq, blanks: [], color }, question: "What comes next?", options: opts, correct: opts.indexOf(p.next) };
}

function growShrink({ color = "#7E57C2" }) {
  const step = pick([1, 2, 3, 5, 10]);
  const growing = Math.random() < 0.7;
  const start = growing ? rand(1, 10) : rand(20, 40);
  const seq = Array.from({ length: 4 }, (_, i) => start + (growing ? i * step : -i * step));
  const next = seq[seq.length - 1] + (growing ? step : -step);
  const { options, correct } = makeOptions(next, Math.min(...seq) - 5, Math.max(...seq) + 10);
  return { display: seq.join(", ") + ", ?", question: "What comes next?", options, correct };
}

// ─── A-4: Division ──────────────────────────────────────

function splitEvenly({ color = "#42A5F5" }) {
  const people = pick([2, 3, 4, 5]);
  const each = rand(2, 6);
  const total = people * each;
  const { options, correct } = makeOptions(each, 1, 8);
  return { display: `${total} ÷ ${people}`, question: `${total} cookies, ${people} friends. How many each?`, options, correct };
}

function withLeftovers({ color = "#42A5F5" }) {
  const people = pick([3, 4, 5]);
  const each = rand(2, 5);
  const leftover = rand(1, people - 1);
  const total = people * each + leftover;
  const correctStr = `${each} each, ${leftover} left`;
  const wrongs = [`${each + 1} each, 0 left`, `${each} each, ${leftover + 1} left`, `${each - 1} each, ${leftover + people} left`];
  const opts = shuffle([correctStr, ...wrongs.slice(0, 3)]);
  return { display: `${total} shared by ${people}`, question: `How many each?`, options: opts, correct: opts.indexOf(correctStr) };
}

function groupsOf({ color = "#42A5F5" }) {
  const groupSize = pick([2, 3, 4, 5]);
  const numGroups = rand(2, 5);
  const total = groupSize * numGroups;
  const { options, correct } = makeOptions(numGroups, 1, 7);
  return { display: `${total} in groups of ${groupSize}`, question: "How many groups?", options, correct };
}

// ─── A-5: Comparison ────────────────────────────────────

function closerTo({ color = "#FFB300" }) {
  const n = rand(1, 19);
  const a = n <= 10 ? 0 : 10;
  const b = n <= 10 ? 10 : 20;
  const answer = Math.abs(n - a) <= Math.abs(n - b) ? a : b;
  const opts = [a, b];
  return { display: String(n), question: `Closer to ${a} or ${b}?`, options: opts, correct: opts.indexOf(answer) };
}

function estimateCount({ color = "#FFB300" }) {
  const count = rand(8, 40);
  const est = Math.round(count / 5) * 5 || 5;
  const wrong1 = Math.max(5, est - 10);
  const wrong2 = est + 10;
  const wrong3 = est + 20;
  const opts = shuffle([...new Set([est, wrong1, wrong2, wrong3])].slice(0, 4));
  return { visual: { type: "jar", count, maxCount: 50, color }, question: "About how many?", options: opts, correct: opts.indexOf(est) };
}

function gapBetween({ color = "#FFB300" }) {
  const a = rand(1, 15);
  const b = a + rand(2, 8);
  const gap = b - a;
  const { options, correct } = makeOptions(gap, 1, 12);
  return { display: `${a} ↔ ${b}`, question: "How far apart?", options, correct };
}

// ─── A-6: Geometry ──────────────────────────────────────

function shapeCount({ color = "#66BB6A" }) {
  const target = pick(["triangles", "squares", "circles"]);
  const count = rand(2, 5);
  const shapes = [];
  for (let i = 0; i < count; i++) {
    shapes.push({
      type: target === "triangles" ? "triangle" : target === "squares" ? "square" : "circle",
      x: 40 + rand(0, 140), y: 40 + rand(0, 120), w: rand(25, 40), h: rand(25, 40),
      fill: color + pick(["66", "88", "AA", "CC"]),
    });
  }
  // Add distractors
  const otherTypes = ["triangle", "square", "circle"].filter(t => t !== (target === "triangles" ? "triangle" : target === "squares" ? "square" : "circle"));
  for (let i = 0; i < rand(2, 4); i++) {
    shapes.push({
      type: pick(otherTypes), x: 30 + rand(0, 150), y: 30 + rand(0, 130),
      w: rand(20, 35), h: rand(20, 35), fill: "#99999966",
    });
  }
  const { options, correct } = makeOptions(count, 1, 6);
  return { visual: { type: "shapes", shapes: shuffle(shapes), color }, question: `How many ${target}?`, options, correct };
}

function symmetryCheck({ color = "#66BB6A" }) {
  const isSymm = Math.random() < 0.5;
  const shapes = isSymm ? [
    { type: "square", x: 100, y: 80, w: 50, h: 50, fill: color },
    { type: "circle", x: 70, y: 150, w: 18, fill: color + "88" },
    { type: "circle", x: 130, y: 150, w: 18, fill: color + "88" },
  ] : [
    { type: "triangle", x: 75, y: 80, w: 35, h: 35, fill: color },
    { type: "circle", x: 140, y: 150, w: 18, fill: color + "88" },
  ];
  const opts = ["Yes ✓", "No ✗"];
  return { visual: { type: "shapes", shapes, color, showSymmetryLine: true }, question: "Is this symmetrical?", options: opts, correct: isSymm ? 0 : 1 };
}

function rotateMatch({ color = "#66BB6A" }) {
  const shapeTypes = [
    { name: "L-shape", emoji: "⌐" },
    { name: "T-shape", emoji: "⊤" },
    { name: "Square", emoji: "□" },
    { name: "Triangle", emoji: "△" },
  ];
  const correct = pick(shapeTypes);
  const others = shapeTypes.filter(s => s.name !== correct.name);
  const opts = shuffle([correct.name, ...others.map(s => s.name)].slice(0, 4));
  return { display: `🔄 Rotated: ${correct.emoji}`, question: "Which shape is this?", options: opts, correct: opts.indexOf(correct.name) };
}

// ─── A-7: Measurement ───────────────────────────────────

function estimateLength({ color = "#29B6F6" }) {
  const items = [
    { name: "Pencil ✏️", cm: 18, wrong: [5, 50, 100] },
    { name: "Phone 📱", cm: 15, wrong: [3, 50, 80] },
    { name: "Book 📚", cm: 25, wrong: [5, 60, 100] },
    { name: "Banana 🍌", cm: 20, wrong: [3, 50, 80] },
    { name: "Hand span 🖐️", cm: 15, wrong: [3, 40, 75] },
  ];
  const item = pick(items);
  const opts = shuffle([`${item.cm} cm`, ...item.wrong.map(w => `${w} cm`)].slice(0, 4));
  return { display: item.name, question: "About how long?", options: opts, correct: opts.indexOf(`${item.cm} cm`) };
}

function weightCompare({ color = "#29B6F6" }) {
  const items = [
    { name: "🍎 Apple", w: 2 }, { name: "🍉 Watermelon", w: 5 }, { name: "🪶 Feather", w: 1 },
    { name: "📚 Book", w: 3 }, { name: "🧸 Teddy bear", w: 2 }, { name: "🪨 Rock", w: 4 },
  ];
  const pair = shuffle(items).slice(0, 2);
  const heavier = pair[0].w >= pair[1].w ? pair[0].name : pair[1].name;
  const opts = [pair[0].name, pair[1].name];
  return { display: `${pair[0].name}  vs  ${pair[1].name}`, question: "Which is heavier?", options: opts, correct: opts.indexOf(heavier) };
}

function unitReason({ color = "#29B6F6" }) {
  const problems = [
    { q: "Dad measures the table: 6 big steps. You measure: 12 small steps. Same table?", answer: "Yes — different steps!", wrong: ["No — different numbers!", "Dad made a mistake", "You made a mistake"] },
    { q: "A book is 3 big blocks long or 6 small blocks long. Which is correct?", answer: "Both!", wrong: ["3 blocks", "6 blocks", "Neither"] },
    { q: "Mom says the room is 4 meters. You say it's 13 feet. Who's right?", answer: "Both — different units!", wrong: ["Mom only", "You only", "Neither"] },
  ];
  const p = pick(problems);
  const opts = shuffle([p.answer, ...p.wrong]);
  return { display: p.q, question: "What do you think?", options: opts, correct: opts.indexOf(p.answer) };
}

// ─── A-8: Time ──────────────────────────────────────────

function orderEvents({ color = "#FF7043" }) {
  const sequences = [
    { events: ["Wake up", "Brush teeth", "Eat breakfast", "Go to school"], q: "What comes FIRST?" },
    { events: ["Put on socks", "Put on shoes", "Tie laces", "Walk outside"], q: "What comes LAST?" },
    { events: ["Get ingredients", "Mix batter", "Bake in oven", "Eat cake"], q: "What comes SECOND?" },
  ];
  const s = pick(sequences);
  const opts = shuffle([...s.events]);
  const idx = s.q.includes("FIRST") ? 0 : s.q.includes("LAST") ? 3 : 1;
  return { display: s.events.join(" → "), question: s.q, options: opts, correct: opts.indexOf(s.events[idx]) };
}

function durationMatch({ color = "#FF7043" }) {
  const activities = [
    { name: "Brushing teeth", d: "2 minutes", wrong: ["2 hours", "2 seconds", "20 minutes"] },
    { name: "Watching a movie", d: "2 hours", wrong: ["2 minutes", "2 days", "20 seconds"] },
    { name: "Eating lunch", d: "20 minutes", wrong: ["20 seconds", "20 hours", "2 minutes"] },
    { name: "Sleeping at night", d: "8 hours", wrong: ["8 minutes", "80 minutes", "8 seconds"] },
    { name: "Tying shoes", d: "30 seconds", wrong: ["30 minutes", "3 hours", "30 hours"] },
  ];
  const a = pick(activities);
  const opts = shuffle([a.d, ...a.wrong.slice(0, 3)]);
  return { display: a.name, question: "How long?", options: opts, correct: opts.indexOf(a.d) };
}

function daysMath({ color = "#FF7043" }) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const startIdx = rand(0, 6);
  const add = rand(1, 4);
  const resultIdx = (startIdx + add) % 7;
  const others = shuffle(days.filter(d => d !== days[resultIdx])).slice(0, 3);
  const opts = shuffle([days[resultIdx], ...others]);
  return { display: `${days[startIdx]} + ${add} days`, question: `What day is it?`, options: opts, correct: opts.indexOf(days[resultIdx]) };
}

// ─── A-9: Logic ─────────────────────────────────────────

function guessRule({ color = "#5C6BC0" }) {
  const rules = [
    { groups: [["🐕", "🐈", "🐇"], ["🚗", "🚌", "🚲"]], rule: "Animals vs Vehicles", wrong: ["Big vs Small", "Loud vs Quiet", "Fast vs Slow"] },
    { groups: [["🍎", "🍓", "🌹"], ["🍌", "🌽", "⭐"]], rule: "Red vs Yellow", wrong: ["Food vs Not food", "Round vs Pointy", "Big vs Small"] },
    { groups: [["🐘", "🏠", "🚌"], ["🐜", "💍", "🔑"]], rule: "Big vs Small", wrong: ["Alive vs Not alive", "Gray vs Gold", "Old vs New"] },
  ];
  const r = pick(rules);
  const opts = shuffle([r.rule, ...r.wrong]);
  return { display: `A: ${r.groups[0].join(" ")}    B: ${r.groups[1].join(" ")}`, question: "What's the rule?", options: opts, correct: opts.indexOf(r.rule) };
}

function ifThen({ color = "#5C6BC0" }) {
  const rules = [
    { rule: "IF wheels → ⭕  IF red → ❤️", item: "🚗 Red car", answer: "⭕ AND ❤️", wrong: ["⭕ only", "❤️ only", "Nothing"] },
    { rule: "IF flies → ⭐  IF small → 📦", item: "🐦 Small bird", answer: "⭐ AND 📦", wrong: ["⭐ only", "📦 only", "Nothing"] },
    { rule: "IF food → ✓  IF round → ✗", item: "📚 Book", answer: "Nothing", wrong: ["✓ only", "✗ only", "✓ AND ✗"] },
    { rule: "IF legs → 👆  IF swims → 👋", item: "🐸 Frog", answer: "👆 AND 👋", wrong: ["👆 only", "👋 only", "Nothing"] },
  ];
  const r = pick(rules);
  const opts = shuffle([r.answer, ...r.wrong]);
  return { display: `Rules: ${r.rule}\nItem: ${r.item}`, question: "What do you do?", options: opts, correct: opts.indexOf(r.answer) };
}
