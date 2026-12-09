import { motion } from "framer-motion";
import { CalendarDays, Heart, Ticket, MoveUp } from "lucide-react";
import { missionConfig } from "../data/missionConfig";

export default function MissionBriefing({ onContinue }) {
  return <motion.section className="panel briefing" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }}>
    <div className="eyebrow">DIE IDEE</div>
    <div className="brief-icon"><MoveUp size={34}/></div>
    <h2>Zusammen ins <span className="gradient-text">Jumphouse?</span></h2>
    <p className="lead">Ich schenke uns einen Ausflug ins Jumphouse. Wir suchen einen passenden Tag aus und schauen vor Ort, worauf wir Lust haben.</p>
    <div className="brief-grid">
      <div><Ticket/><b>FÜR UNS ZWEI</b><span>Ein Gutschein für einen gemeinsamen Besuch.</span></div>
      <div><CalendarDays/><b>WANN?</b><span>{missionConfig.date}.</span></div>
      <div><Heart/><b>DER REST</b><span>Hauptsache zusammen. Den Muskelkater teilen wir uns.</span></div>
    </div>
    <button className="button button-primary full" onClick={onContinue}>Klingt gut – weiter <span>→</span></button>
  </motion.section>;
}