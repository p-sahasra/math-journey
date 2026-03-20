import { useState } from "react";
import { THEME } from "../styles/theme";
import { MiniMath } from "./MiniMath";
import { SpotIt } from "./SpotIt";
import { DoIt } from "./DoIt";

export function Exercise({ ex, lessonColor }) {
  const [showAnswer, setShowAnswer] = useState({});
  const toggleAnswer = (i) => setShowAnswer(p => ({ ...p, [i]: !p[i] }));

  return (
    <div style={{
      background: THEME.colors.cardBg, borderRadius: THEME.radii.card, padding: "24px 24px 20px",
      boxShadow: THEME.shadows.card, borderLeft: `5px solid ${lessonColor}`, marginBottom: 16,
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div style={{
          fontSize: 30, minWidth: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center",
          background: lessonColor + "15", borderRadius: THEME.radii.icon,
        }}>{ex.icon}</div>
        <div>
          <div style={{ fontFamily: THEME.fonts.heading, fontSize: 22, fontWeight: 700, color: THEME.colors.text }}>{ex.name}</div>
          <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, color: THEME.colors.textMuted }}>{ex.goal}</div>
        </div>
      </div>

      {/* See It: howTo steps */}
      {ex.type === "see" && ex.howTo && (
        <div style={{ marginBottom: 16 }}>
          {ex.howTo.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "5px 0" }}>
              <div style={{ fontFamily: THEME.fonts.heading, fontSize: 15, fontWeight: 700, color: lessonColor, minWidth: 26, textAlign: "right" }}>{i + 1}.</div>
              <div style={{ fontFamily: THEME.fonts.body, fontSize: 17, color: "#444", lineHeight: 1.55 }}>{step}</div>
            </div>
          ))}
        </div>
      )}

      {/* See It: static visual */}
      {ex.type === "see" && ex.visual && (
        <div style={{ textAlign: "center", margin: "16px 0" }}>
          <MiniMath visual={ex.visual} size={240} />
        </div>
      )}

      {/* See It: examples with blurred answers */}
      {ex.type === "see" && ex.positions && ex.positions.map((pos, i) => (
        <div key={i} style={{ background: "#FAFAFA", borderRadius: 16, padding: 16, marginBottom: 12 }}>
          <div style={{ fontFamily: THEME.fonts.heading, fontSize: 17, fontWeight: 600, color: "#555", marginBottom: 10 }}>{pos.label}</div>
          {pos.visual && (
            <div style={{ textAlign: "center", marginBottom: 10 }}>
              <MiniMath visual={pos.visual} size={220} />
            </div>
          )}
          <div onClick={() => toggleAnswer(i)} style={{
            fontFamily: THEME.fonts.body, fontSize: 16, color: "#555", lineHeight: 1.5,
            background: lessonColor + "10", borderRadius: 12, padding: "12px 16px", marginTop: 10,
            position: "relative", cursor: "pointer", userSelect: showAnswer[i] ? "auto" : "none",
            filter: showAnswer[i] ? "none" : "blur(6px)",
            WebkitFilter: showAnswer[i] ? "none" : "blur(6px)",
            transition: "filter 0.3s ease",
          }}>
            {pos.answer}
            {!showAnswer[i] && (
              <div style={{
                position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                borderRadius: 12, background: "rgba(255,255,255,0.1)",
              }}>
                <span style={{
                  fontFamily: THEME.fonts.heading, fontSize: 15, fontWeight: 600, color: lessonColor,
                  background: "white", padding: "8px 20px", borderRadius: 12,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)", filter: "none", WebkitFilter: "none",
                }}>Tap to See Answer</span>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Spot It: interactive flash exercise */}
      {ex.type === "spot" && ex.problems && (
        <SpotIt problems={ex.problems} flashDuration={ex.flashDuration || 2000} color={lessonColor} />
      )}

      {/* Do It: rapid fire exercise */}
      {ex.type === "do" && ex.generator && (
        <DoIt
          generator={ex.generator}
          config={ex.config || {}}
          rounds={ex.rounds || 5}
          startFlash={ex.startFlash || 3000}
          minFlash={ex.minFlash || 1000}
          color={lessonColor}
        />
      )}

      {/* Success target */}
      {ex.successTarget && (
        <div style={{ background: THEME.colors.successLight, borderRadius: 14, padding: "12px 16px", marginTop: 12, border: `2px dashed ${THEME.colors.success}44` }}>
          <span style={{ fontFamily: THEME.fonts.heading, fontSize: 16, fontWeight: 700, color: "#43A047" }}>✅ Goal: </span>
          <span style={{ fontFamily: THEME.fonts.body, fontSize: 17, color: "#444" }}>{ex.successTarget}</span>
        </div>
      )}

      {/* Parent note */}
      {ex.parentNote && (
        <div style={{ background: THEME.colors.warningLight, borderRadius: 14, padding: "12px 16px", marginTop: 8, border: `2px dashed ${THEME.colors.warning}33` }}>
          <span style={{ fontFamily: THEME.fonts.heading, fontSize: 16, fontWeight: 700, color: THEME.colors.warning }}>👩‍👧 Parent Note: </span>
          <span style={{ fontFamily: THEME.fonts.body, fontSize: 16, color: THEME.colors.textMuted }}>{ex.parentNote}</span>
        </div>
      )}
    </div>
  );
}
