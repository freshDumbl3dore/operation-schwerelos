import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import GiftIntro from "./components/GiftIntro";
import Countdown from "./components/Countdown";
import Voucher from "./components/Voucher";

export default function App() {
  const [stage, setStage] = useState("gift");

  return <main className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="main-content">
      <AnimatePresence mode="wait">
        {stage === "gift" && <GiftIntro key="gift" onOpen={() => setStage("countdown")}/>}
        {stage === "countdown" && <Countdown key="countdown" onComplete={() => setStage("voucher")}/>}
        {stage === "voucher" && <Voucher key="voucher"/>}
      </AnimatePresence>
    </div>
  </main>;
}