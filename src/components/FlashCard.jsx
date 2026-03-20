import { useState, useEffect, useRef } from "react";

export function FlashCard({ children, duration = 2000, onHidden }) {
  const [phase, setPhase] = useState("showing");
  const t1 = useRef(null);
  const t2 = useRef(null);

  useEffect(() => {
    t1.current = setTimeout(() => setPhase("blurring"), duration);
    t2.current = setTimeout(() => {
      setPhase("hidden");
      if (onHidden) onHidden();
    }, duration + 300);

    return () => {
      clearTimeout(t1.current);
      clearTimeout(t2.current);
    };
  }, [duration, onHidden]);

  const styles = {
    showing: { filter: "none", opacity: 1, transition: "all 0.3s ease" },
    blurring: { filter: "blur(8px)", opacity: 0.4, transition: "all 0.3s ease" },
    hidden: { filter: "blur(20px)", opacity: 0, height: 0, overflow: "hidden", transition: "all 0.3s ease" },
  };

  return <div style={styles[phase]}>{children}</div>;
}
