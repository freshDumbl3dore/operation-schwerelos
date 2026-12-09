import { useState } from "react";
import { motion } from "framer-motion";
import { missionConfig } from "../data/missionConfig";

export default function GiftIntro({ onOpen }) {
  const [opening, setOpening] = useState(false);

  function openGift() {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 700);
  }

  return <motion.section
    className="panel gift-intro"
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: .35 }}
  >
    <div className="gift-copy">
      <div className="eyebrow">Frohe Weihnachten <span aria-hidden="true">🎄</span></div>
      <h1>Für meine <span className="gradient-text">{missionConfig.recipient} &lt;3</span></h1>
      <p className="gift-note">Dieses Jahr gibt es dein Geschenk digital. <span aria-hidden="true">✨</span></p>
      <motion.div
        className={`wrapped-gift${opening ? " opening" : ""}`}
        animate={opening ? { y: -10, scale: 1.04 } : { y: [0, -5, 0] }}
        transition={opening ? { duration: .45 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <motion.div
          className="gift-lid"
          animate={opening ? { y: -55, rotate: -13, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: .55, ease: "easeOut" }}
        >
          <span className="gift-bow"/>
        </motion.div>
        <div className="gift-box">
          <span className="gift-ribbon"/>
          <span className="gift-star">✦</span>
        </div>
      </motion.div>
      <button className="button button-primary gift-open-button" onClick={openGift} disabled={opening}>
        {opening ? "Einen Moment …" : "Mach's auf"}
        {!opening && <span aria-hidden="true">→</span>}
      </button>
    </div>
  </motion.section>;
}
