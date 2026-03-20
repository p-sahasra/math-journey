import { useState } from "react";
import { THEME } from "../styles/theme";
import { MiniMath } from "./MiniMath";
import { FlashCard } from "./FlashCard";

export function SpotIt({ problems, flashDuration = 2000, color }) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("ready");
  const [selected, setSelected] = useState(null);
  const [streak, setStreak] = useState(0);

  const problem = problems[idx];
  if (!problem) return null;

  const handleAnswer = (optIdx) => {
    setSelected(optIdx);
    setStreak(s => optIdx === problem.correct ? Math.min(s + 1, 5) : 0);
    setPhase("result");
  };

  const next = () => {
    setIdx(i => (i + 1) % problems.length);
    setPhase("ready");
    setSelected(null);
  };

  return (
    <div style={{ textAlign: "center", padding: "12px 0" }}>
      {/* Streak dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 12 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{
            width: 12, height: 12, borderRadius: "50%",
            background: i < streak ? color : "#E0E0E0",
            transition: "background 0.3s",
          }} />
        ))}
        {streak >= 3 && <span style={{ fontSize: 13, color, fontFamily: THEME.fonts.heading, marginLeft: 4 }}>On a roll!</span>}
      </div>

      {/* Problem counter */}
      <div style={{ fontFamily: THEME.fonts.body, fontSize: 13, color: "#BBB", marginBottom: 8 }}>
        {idx + 1} of {problems.length}
      </div>

      {phase === "ready" && (
        <button onClick={() => setPhase("flashing")} style={{
          fontFamily: THEME.fonts.heading, fontSize: 22, fontWeight: 700,
          padding: "16px 40px", borderRadius: 20, border: "none", cursor: "pointer",
          background: color, color: "white", boxShadow: `0 4px 16px ${color}33`,
          animation: "flashPulse 2s ease-in-out infinite",
        }}>
          📸 Can your brain take a photo?
        </button>
      )}

      {phase === "flashing" && (
        <FlashCard duration={flashDuration} onHidden={() => setPhase("answering")}>
          <MiniMath visual={problem.visual} size={220} />
        </FlashCard>
      )}

      {(phase === "answering" || phase === "result") && (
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
                  fontFamily: THEME.fonts.heading, fontSize: 24, fontWeight: 700,
                  minWidth: 64, minHeight: 52, padding: "12px 20px", borderRadius: 16,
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
                {selected === problem.correct ? "🎉 Yes!" : `Not quite — it was ${problem.options[problem.correct]}`}
              </div>
              <button onClick={next} style={{
                fontFamily: THEME.fonts.heading, fontSize: 18, fontWeight: 600,
                padding: "10px 28px", borderRadius: 16, border: "none", cursor: "pointer",
                background: color + "20", color,
              }}>{idx < problems.length - 1 ? "Next →" : "Try Again 🔄"}</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
