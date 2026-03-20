import { useState, useCallback } from "react";
import { THEME } from "../styles/theme";
import { MiniMath } from "./MiniMath";
import { FlashCard } from "./FlashCard";
import { generateProblem } from "../generators";

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function DoIt({ generator, config = {}, rounds = 5, startFlash = 3000, minFlash = 1000, color }) {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState("ready");
  const [problem, setProblem] = useState(null);
  const [selected, setSelected] = useState(null);
  const [streak, setStreak] = useState(0);
  const [flashMs, setFlashMs] = useState(startFlash);
  const [score, setScore] = useState(0);

  const startRound = useCallback(() => {
    const p = generateProblem(generator, { ...config, color });
    setProblem(p);
    setSelected(null);
    setPhase("flashing");
  }, [generator, config, color]);

  const handleAnswer = (optIdx) => {
    setSelected(optIdx);
    const correct = optIdx === problem.correct;
    if (correct) {
      setStreak(s => Math.min(s + 1, 5));
      setScore(s => s + 1);
      setFlashMs(ms => Math.max(minFlash, ms - 200));
    } else {
      setStreak(0);
      setFlashMs(startFlash);
    }
    setPhase("result");
  };

  const next = () => {
    if (round + 1 >= rounds) {
      setPhase("done");
    } else {
      setRound(r => r + 1);
      startRound();
    }
  };

  const restart = () => {
    setRound(0);
    setScore(0);
    setStreak(0);
    setFlashMs(startFlash);
    setPhase("ready");
    setProblem(null);
  };

  return (
    <div style={{ textAlign: "center", padding: "12px 0" }}>
      {/* Streak dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 8 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{
            width: 12, height: 12, borderRadius: "50%",
            background: i < streak ? color : "#E0E0E0",
            transition: "background 0.3s",
          }} />
        ))}
        {streak >= 3 && <span style={{ fontSize: 13, color, fontFamily: THEME.fonts.heading, marginLeft: 4 }}>On a roll!</span>}
      </div>

      {phase !== "ready" && phase !== "done" && (
        <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, color: "#BBB", marginBottom: 8 }}>
          Round {round + 1} of {rounds}
        </div>
      )}

      {phase === "ready" && (
        <button onClick={startRound} style={{
          fontFamily: THEME.fonts.heading, fontSize: 22, fontWeight: 700,
          padding: "16px 40px", borderRadius: 20, border: "none", cursor: "pointer",
          background: color, color: "white", boxShadow: `0 4px 16px ${color}33`,
        }}>⚡ Let's Go!</button>
      )}

      {phase === "flashing" && problem && (
        <FlashCard duration={flashMs} onHidden={() => setPhase("answering")}>
          {problem.visual ? (
            <MiniMath visual={problem.visual} size={200} />
          ) : problem.display ? (
            <div style={{ fontFamily: THEME.fonts.heading, fontSize: 52, fontWeight: 700, color, padding: 24 }}>
              {problem.display}
            </div>
          ) : null}
        </FlashCard>
      )}

      {(phase === "answering" || phase === "result") && problem && (
        <div>
          {problem.question && (
            <div style={{ fontFamily: THEME.fonts.heading, fontSize: 20, fontWeight: 600, color: "#333", marginBottom: 14 }}>
              {problem.question}
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 16 }}>
            {problem.options.map((opt, i) => {
              const isCorrect = i === problem.correct;
              const isSelected = i === selected;
              let bg = "white";
              let border = `2px solid ${color}33`;
              if (phase === "result") {
                if (isCorrect) { bg = "#E8F5E9"; border = "2px solid #66BB6A"; }
                else if (isSelected && !isCorrect) { bg = "#FFEBEE"; border = "2px solid #EF5350"; }
              }
              return (
                <button key={i} onClick={() => phase === "answering" && handleAnswer(i)} style={{
                  fontFamily: THEME.fonts.heading, fontSize: 22, fontWeight: 700,
                  minWidth: 60, minHeight: 48, padding: "10px 18px", borderRadius: 16,
                  background: bg, border, color: "#333",
                  cursor: phase === "answering" ? "pointer" : "default",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.2s",
                }}>{opt}</button>
              );
            })}
          </div>

          {phase === "result" && (
            <div>
              <div style={{
                fontFamily: THEME.fonts.heading, fontSize: 22, fontWeight: 700,
                color: selected === problem.correct ? "#43A047" : "#E53935",
                marginBottom: 12, animation: selected === problem.correct ? "popIn 0.4s ease" : "none",
              }}>
                {selected === problem.correct
                  ? pick(["🎉 Yes!", "⭐ Great!", "🌟 Perfect!", "💪 Nailed it!"])
                  : `It was ${problem.options[problem.correct]}`}
              </div>
              <button onClick={next} style={{
                fontFamily: THEME.fonts.heading, fontSize: 18, fontWeight: 600,
                padding: "10px 28px", borderRadius: 16, border: "none", cursor: "pointer",
                background: color + "20", color,
              }}>{round + 1 < rounds ? "Next →" : "See Results"}</button>
            </div>
          )}
        </div>
      )}

      {phase === "done" && (
        <div style={{ padding: 20 }}>
          <div style={{ fontSize: 50, marginBottom: 10, animation: "popIn 0.5s ease" }}>
            {score >= rounds ? "🌟" : score >= rounds * 0.6 ? "💪" : "🧠"}
          </div>
          <div style={{ fontFamily: THEME.fonts.heading, fontSize: 26, fontWeight: 700, color: "#333", marginBottom: 8 }}>
            {score}/{rounds} correct!
          </div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 18, color: "#666", marginBottom: 16 }}>
            {score >= rounds ? "Perfect round!" : score >= rounds * 0.6 ? "Great job!" : "Keep practicing!"}
          </div>
          <button onClick={restart} style={{
            fontFamily: THEME.fonts.heading, fontSize: 18, fontWeight: 600,
            padding: "12px 30px", borderRadius: 16, border: "none", cursor: "pointer",
            background: color, color: "white",
          }}>Play Again 🔄</button>
        </div>
      )}
    </div>
  );
}
