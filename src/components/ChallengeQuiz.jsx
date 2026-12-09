import { useState } from "react";
import { motion } from "framer-motion";

const questions = [
  { q: "Worauf hast du beim Jumphouse am meisten Lust?", a: ["Einfach drauflosspringen", "Neue Sprünge ausprobieren", "Mal sehen, worauf wir dann Lust haben"], notes: ["Das klingt nach einem guten Plan. Ich springe mit!", "Dann üben wir zusammen – und lachen über die Versuche.", "Genau so machen wir's. Kein Plan nötig."] },
  { q: "Was darf nach dem Springen nicht fehlen?", a: ["Ein Getränk und kurz verschnaufen", "Noch eine Runde", "Das entscheiden wir spontan"], notes: ["Gute Idee – das klingt nach einer verdienten Pause.", "Ich wusste, dass du noch nicht fertig bist!", "Abgemacht. Wir schauen einfach, wie viel Energie noch übrig ist."] }
];

export default function ChallengeQuiz({ onComplete }) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const item = questions[step];

  function next() {
    if (step < questions.length - 1) { setStep(step + 1); setChoice(null); setConfirmed(false); }
    else onComplete();
  }

  return <motion.section className="panel challenge" key={step} initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }}>
    <div className="challenge-top"><span className="eyebrow">KLEINES WARM-UP</span><span className="level">{step + 1} / {questions.length}</span></div>
    <div className="challenge-number">0{step + 1}</div>
    <h2>Dein Jumphouse-<span className="gradient-text">Vibe?</span></h2>
    <p className="lead">{item.q}</p>
    <div className="answers">{item.a.map((a, i) => <button key={a} className={`answer ${choice === i ? "selected" : ""}`} onClick={() => {setChoice(i); setConfirmed(false);}}><span>{String.fromCharCode(65+i)}</span>{a}</button>)}</div>
    {confirmed && <motion.p className="feedback" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{item.notes[choice]}</motion.p>}
    <button className="button button-primary full" disabled={choice === null} onClick={() => confirmed ? next() : setConfirmed(true)}>{confirmed ? (step === questions.length - 1 ? "Zum kleinen Reflex-Check" : "Noch eine Frage") : "Das klingt nach mir"} →</button>
  </motion.section>;
}