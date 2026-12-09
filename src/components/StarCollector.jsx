import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TOTAL = 10;
export default function StarCollector({ onComplete }) {
  const [seconds, setSeconds] = useState(15);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [pos, setPos] = useState({ x: 48, y: 45 });

  useEffect(() => {
    if (!running || done) return;
    if (seconds <= 0) { setDone(true); setRunning(false); return; }
    const id = setTimeout(() => setSeconds(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, seconds, done]);

  function collect() {
    const next = score + 1;
    setScore(next);
    setPos({ x: 8 + Math.random() * 82, y: 10 + Math.random() * 75 });
    if (next >= TOTAL) { setDone(true); setRunning(false); }
  }

  return <motion.section className="panel challenge" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }}>
    <div className="challenge-top"><span className="eyebrow">LETZTES WARM-UP</span><span className="level hard">15 SEKUNDEN</span></div>
    <div className="challenge-number">03</div>
    <h2>Noch ein paar <span className="gradient-text">Hüpfer?</span></h2>
    <p className="lead">Fang {TOTAL} Sterne ein, bevor die Zeit um ist. Zum Glück ist unser Jumphouse-Ausflug nicht auf 15 Sekunden begrenzt.</p>
    <div className="game-stats"><span>⭐ {score}/{TOTAL}</span><span>⏱ {seconds}s</span></div>
    <div className="star-field">
      {!running && !done && <button className="button button-primary start-game" onClick={() => setRunning(true)}>SPIEL STARTEN</button>}
      {running && <motion.button aria-label="Stern fangen" className="floating-star" style={{ left: `${pos.x}%`, top: `${pos.y}%` }} onClick={collect} animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.15, 1] }} transition={{ duration: .6, repeat: Infinity }}>★</motion.button>}
      {done && <div className="game-finished">{score >= TOTAL ? "Geschafft! Das ging schnell. ✨" : "Zeit um – fürs echte Jumphouse nehmen wir uns länger. ❤️"}</div>}
    </div>
    {done && <button className="button button-primary full" onClick={onComplete}>Jetzt den Gutschein ansehen →</button>}
  </motion.section>;
}