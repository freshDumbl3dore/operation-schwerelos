import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function ReactionGame({ onComplete }) {
  const [phase, setPhase] = useState("ready");
  const [time, setTime] = useState(null);
  const [count, setCount] = useState(0);
  const started = useRef(0);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  function start() {
    setPhase("waiting"); setTime(null);
    const delay = 1300 + Math.random() * 2600;
    timer.current = setTimeout(() => { started.current = performance.now(); setPhase("go"); }, delay);
  }
  function tap() {
    if (phase === "waiting") { clearTimeout(timer.current); setPhase("early"); }
    else if (phase === "go") {
      const ms = Math.round(performance.now() - started.current);
      setTime(ms); setCount(c => c + 1);
      if (count >= 1) setPhase("result"); else setPhase("again");
    }
  }

  return <motion.section className="panel challenge" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
    <div className="challenge-top"><span className="eyebrow">NOCH EIN KLEINER CHECK</span><span className="level medium">2 / 2</span></div>
    <div className="challenge-number">02</div>
    <h2>Bereit zum <span className="gradient-text">Abheben?</span></h2>
    <p className="lead">Tippe, sobald das Feld die Farbe wechselt. Keine Sorge – der echte Sprung kommt erst im Jumphouse.</p>
    <button className={`reaction-zone ${phase}`} onClick={tap} disabled={phase === "ready" || phase === "result"}>
      {phase === "ready" && "ZUM START BEREITMACHEN"}
      {phase === "waiting" && "WART NOCH ..."}
      {phase === "go" && "JETZT!"}
      {phase === "early" && "ZU FRÜH – PROBIER'S NOCH MAL"}
      {phase === "again" && `TREFFER IN ${time} MS · NOCH EINE RUNDE`}
      {phase === "result" && `GESCHAFFT IN ${time} MS`}
    </button>
    {phase === "result" ? <div className="feedback">Na bitte. Das schaffen wir auch ohne Training. 🙂</div> : <button className="button button-primary full" onClick={phase === "again" ? start : phase === "ready" || phase === "early" ? start : undefined} disabled={phase === "waiting" || phase === "go"}>{phase === "again" ? "Nochmal" : phase === "ready" || phase === "early" ? "Los geht's" : "Warten ..."}</button>}
    {phase === "result" && <button className="button button-primary full" onClick={onComplete}>Weiter zum Hüpfen →</button>}
  </motion.section>;
}