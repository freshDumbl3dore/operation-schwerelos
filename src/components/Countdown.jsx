import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Countdown({ onComplete }) {
  const [n, setN] = useState(3);
  useEffect(() => {
    if (n === 0) { const t = setTimeout(onComplete, 900); return () => clearTimeout(t); }
    const t = setTimeout(() => setN(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [n, onComplete]);
  return <div className="countdown-screen">
    <div className="eyebrow">DAS WAR'S MIT DEM WARM-UP</div>
    <p>DEIN WEIHNACHTSGUTSCHEIN IST GLEICH DA</p>
    <AnimatePresence mode="wait"><motion.div key={n} className="count-number" initial={{ scale: .3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.7, opacity: 0 }} transition={{ duration: .45 }}>{n === 0 ? "GO!" : n}</motion.div></AnimatePresence>
    <div className="count-caption">ICH FREU MICH AUF UNSEREN AUSFLUG</div>
  </div>;
}