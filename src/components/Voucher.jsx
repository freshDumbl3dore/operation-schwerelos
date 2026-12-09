import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, Ticket } from "lucide-react";
import { jsPDF } from "jspdf";
import { missionConfig } from "../data/missionConfig";

const jumphouseImage = "https://www.jumphouse.de/wp-content/uploads/2024/09/1627391794_HHStellingen_Home.jpg";

function pdfText(text) {
  return text.replace(/[äöüÄÖÜß]/g, character => ({
    ä: "ae", ö: "oe", ü: "ue", Ä: "Ae", Ö: "Oe", Ü: "Ue", ß: "ss"
  })[character]);
}

export default function Voucher() {
  useEffect(() => {
    const duration = 2800;
    const end = Date.now() + duration;
    const colors = ["#a83b43", "#c59b4b", "#ffffff", "#286c4d"];
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, []);

  function downloadPdf() {
    const pdf = new jsPDF({ unit: "mm", format: "a5" });
    const w = 148, h = 210, center = w / 2;
    pdf.setFillColor(248, 247, 239);
    pdf.rect(0, 0, w, h, "F");
    pdf.setDrawColor(40, 88, 63);
    pdf.setLineWidth(1.2);
    pdf.roundedRect(9, 9, w - 18, h - 18, 5, 5);
    pdf.setDrawColor(198, 169, 98);
    pdf.setLineWidth(.35);
    pdf.roundedRect(13, 13, w - 26, h - 26, 4, 4);

    pdf.setFillColor(168, 59, 67);
    pdf.circle(24, 24, 1.4, "F");
    pdf.circle(w - 24, 24, 1.4, "F");
    pdf.setFillColor(40, 108, 77);
    pdf.circle(29, 24, 1, "F");
    pdf.circle(w - 29, 24, 1, "F");

    pdf.setTextColor(168, 59, 67);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("FROHE WEIHNACHTEN", center, 30, { align: "center" });

    pdf.setTextColor(38, 57, 46);
    pdf.setFont("times", "bold");
    pdf.setFontSize(22);
    const title = pdf.splitTextToSize(pdfText(missionConfig.voucherTitle), 112);
    pdf.text(title, center, 51, { align: "center" });

    pdf.setTextColor(168, 59, 67);
    pdf.setFont("times", "italic");
    pdf.setFontSize(14);
    pdf.text(pdfText(`Fuer meine ${missionConfig.recipient} <3`), center, 68, { align: "center" });

    pdf.setFillColor(40, 88, 63);
    pdf.roundedRect(49, 77, 50, 10, 5, 5, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.text("GUTSCHEIN", center, 83.5, { align: "center" });

    pdf.setFillColor(239, 241, 229);
    pdf.roundedRect(22, 95, 104, 42, 4, 4, "F");
    pdf.setTextColor(55, 67, 55);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    const description = pdf.splitTextToSize(pdfText(missionConfig.voucherDescription), 88);
    pdf.text(description, center, 111, { align: "center" });

    pdf.setFillColor(255, 254, 248);
    pdf.setDrawColor(224, 220, 203);
    pdf.roundedRect(22, 144, 104, 42, 4, 4, "FD");
    pdf.setTextColor(168, 59, 67);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.text("WANN", 30, 153);
    pdf.setTextColor(38, 57, 46);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    const date = pdf.splitTextToSize(pdfText(missionConfig.date), 84);
    pdf.text(date, 30, 159);
    pdf.setTextColor(168, 59, 67);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.text("WO", 30, 173);
    pdf.setTextColor(38, 57, 46);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.text(pdf.splitTextToSize(pdfText(missionConfig.location), 84), 30, 179);

    pdf.setTextColor(40, 88, 63);
    pdf.setFont("times", "italic");
    pdf.setFontSize(11);
    pdf.text("Ich freu mich auf uns!", center, 195, { align: "center" });
    pdf.save("Operation-Schwerelos-Gutschein.pdf");
  }

  return <motion.section className="reveal-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <motion.div className="vault" initial={{ rotateY: 90, scale: .7 }} animate={{ rotateY: 0, scale: 1 }} transition={{ type: "spring", stiffness: 90, delay: .2 }}>
      <div className="vault-glow"><Ticket size={28}/></div>
      <div className="voucher-card">
          <div className="voucher-topline">Für meine {missionConfig.recipient} &lt;3</div>
        <div className="voucher-title">{missionConfig.voucherTitle}</div>
          <div className="voucher-subtitle">Frohe Weihnachten</div>
        <div className="voucher-divider"/>
        <div className="voucher-photo">
          <img className="voucher-image" src={jumphouseImage} alt="Trampolinpark von JUMP House" loading="lazy" referrerPolicy="no-referrer"/>
        </div>
        <p className="voucher-description">{missionConfig.voucherDescription}</p>
        <div className="voucher-footer">
          <span><b>Wann</b>{missionConfig.date}</span>
          <span><b>Wo</b>{missionConfig.location}</span>
        </div>
      </div>
      <button className="button button-primary download-button" onClick={downloadPdf}><Download size={18}/> Gutschein herunterladen</button>
    </motion.div>
  </motion.section>;
}