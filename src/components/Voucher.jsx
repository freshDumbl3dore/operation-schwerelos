import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, Ticket } from "lucide-react";
import { missionConfig } from "../data/missionConfig";

const jumphouseImage = `${import.meta.env.BASE_URL}jumphouse.jpg`;
const holidayGreeting = "Frohe Weihnachten";
const closingText = "Ich freu mich drauf!";

async function getJumphouseImageData() {
  const image = new Image();
  image.src = jumphouseImage;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 600;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare the voucher photo.");

  const imageAspect = image.naturalWidth / image.naturalHeight;
  const targetAspect = canvas.width / canvas.height;
  let sx = 0;
  let sy = 0;
  let sw = image.naturalWidth;
  let sh = image.naturalHeight;

  if (imageAspect > targetAspect) {
    sw = image.naturalHeight * targetAspect;
    sx = (image.naturalWidth - sw) / 2;
  } else {
    sh = image.naturalWidth / targetAspect;
    sy = (image.naturalHeight - sh) / 2;
  }

  context.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.92);
}

function renderEmoji(emoji) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not prepare the voucher decorations.");

  context.font = '72px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(emoji, 48, 48);
  return canvas.toDataURL("image/png");
}

export default function Voucher() {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const secretMessageTimeout = useRef(null);
  const heartRainInterval = useRef(null);

  useEffect(() => {
    const duration = 2800;
    const end = Date.now() + duration;
    const colors = ["#a83b43", "#c59b4b", "#ffffff", "#286c4d"];
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0 }, colors });
      confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    return () => {
      clearTimeout(secretMessageTimeout.current);
      clearInterval(heartRainInterval.current);
    };
  }, []);

  function revealSecretMessage() {
    clearTimeout(secretMessageTimeout.current);
    clearInterval(heartRainInterval.current);
    setShowSecretMessage(true);
    secretMessageTimeout.current = setTimeout(() => setShowSecretMessage(false), 1500);

    const heart = confetti.shapeFromText({ text: "❤️", scalar: 1.4 });
    const rainEndsAt = Date.now() + 1500;
    heartRainInterval.current = setInterval(() => {
      if (Date.now() >= rainEndsAt) {
        clearInterval(heartRainInterval.current);
        return;
      }

      confetti({
        particleCount: 50,
        angle: 90,
        spread: 22,
        shapes: [heart],
        origin: { x: Math.random(), y: 0 },
        startVelocity: 0,
        gravity: 1.0,
        ticks: 240,
        scalar: 1.2,
        drift: (Math.random() - 0.5) * 0.5,
        flat: true
      });
    }, 125);
  }

  async function downloadPdf() {
    setIsGeneratingPdf(true);
    setPdfError("");

    try {
      const { jsPDF } = await import("jspdf");
      const photo = await getJumphouseImageData();
      const treeEmoji = renderEmoji("🎄");
      const sparkleEmoji = renderEmoji("✨");
      const heartEmoji = renderEmoji("❤️");
      const snowflakeEmoji = renderEmoji("❄");
      const pdf = new jsPDF({ unit: "mm", format: "a5" });
      const pageWidth = 148;
      const center = pageWidth / 2;
      const cardX = 8;
      const cardY = 8;
      const cardWidth = 132;
      const contentX = 18;
      const contentWidth = 112;
      let y = 23;

      pdf.setFillColor(244, 243, 234);
      pdf.rect(0, 0, pageWidth, 210, "F");
      pdf.setDrawColor(40, 108, 77);
      pdf.setLineWidth(0.35);
      pdf.roundedRect(cardX - 2, cardY - 2, cardWidth + 4, 198, 6, 6, "S");
      pdf.setFillColor(255, 254, 249);
      pdf.setDrawColor(214, 189, 130);
      pdf.setLineWidth(0.6);
      pdf.roundedRect(cardX, cardY, cardWidth, 194, 5, 5, "FD");

      pdf.addImage(snowflakeEmoji, "PNG", cardX + 4, cardY + 4, 4, 4);
      pdf.addImage(snowflakeEmoji, "PNG", cardX + cardWidth - 8, cardY + 4, 4, 4);

      pdf.setTextColor(168, 59, 67);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.text(`Für meine ${missionConfig.recipient} <3`, center, y, { align: "center" });

      y += 15;
      pdf.setTextColor(38, 57, 46);
      pdf.setFontSize(22);
      const title = pdf.splitTextToSize(missionConfig.voucherTitle, contentWidth);
      pdf.text(title, center, y, { align: "center" });
      y += title.length * 9 + 1;

      pdf.setTextColor(40, 108, 77);
      pdf.setFontSize(9);
      pdf.text(holidayGreeting, center, y, { align: "center" });
      const holidayGreetingWidth = pdf.getTextWidth(holidayGreeting);
      pdf.addImage(treeEmoji, "PNG", center - holidayGreetingWidth / 2 - 5, y - 3.2, 4, 4);
      pdf.addImage(sparkleEmoji, "PNG", center + holidayGreetingWidth / 2 + 1, y - 3.2, 4, 4);
      y += 6;

      pdf.setDrawColor(201, 171, 98);
      pdf.setLineWidth(0.4);
      pdf.line(contentX, y, contentX + contentWidth, y);
      y += 5;

      const photoHeight = contentWidth * 2 / 3;
      pdf.addImage(photo, "JPEG", contentX, y, contentWidth, photoHeight);
      y += photoHeight + 8;

      pdf.setTextColor(80, 93, 81);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);
      const description = pdf.splitTextToSize(missionConfig.voucherDescription, contentWidth);
      pdf.text(description, center, y, { align: "center", lineHeightFactor: 1.4 });
      y += description.length * 5 + 6;

      pdf.setDrawColor(227, 223, 209);
      pdf.line(contentX, y, contentX + contentWidth, y);
      y += 8;

      for (const [label, value] of [["Wann", missionConfig.date], ["Wo", missionConfig.location]]) {
        pdf.setTextColor(168, 59, 67);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(9);
        pdf.text(label, contentX, y);

        pdf.setTextColor(55, 67, 55);
        pdf.setFont("helvetica", "normal");
        const lines = pdf.splitTextToSize(value, contentWidth - 17);
        pdf.text(lines, contentX + 17, y, { lineHeightFactor: 1.3 });
        y += Math.max(6, lines.length * 4.5) + 3;
      }

      y += 1;
      pdf.setTextColor(40, 108, 77);
      pdf.setFont("times", "italic");
      pdf.setFontSize(11);
      const closingTextWidth = pdf.getTextWidth(closingText);
      pdf.text(closingText, center, y, { align: "center" });
      pdf.addImage(heartEmoji, "PNG", center - closingTextWidth / 2 - 6, y - 3.5, 4.5, 4.5);
      pdf.addImage(sparkleEmoji, "PNG", center + closingTextWidth / 2 + 1.5, y - 3.5, 4.5, 4.5);

      pdf.save("Operation-Schwerelos-Gutschein.pdf");
    } catch (error) {
      console.error("Could not generate the voucher PDF.", error);
      setPdfError("Der Gutschein konnte nicht als PDF erstellt werden. Bitte versuche es erneut.");
    } finally {
      setIsGeneratingPdf(false);
    }
  }

  return <motion.section className="reveal-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <motion.div className="vault" initial={{ rotateY: 90, scale: .7 }} animate={{ rotateY: 0, scale: 1 }} transition={{ type: "spring", stiffness: 90, delay: .2 }}>
      <div className="vault-glow"><Ticket size={28}/></div>
      <div className="voucher-card">
        <button
          className="voucher-topline"
          type="button"
          onClick={revealSecretMessage}
          aria-label="Geheime Nachricht anzeigen"
          aria-live="polite"
        >
          {showSecretMessage ? "Ich liebe dich ❤️" : `Für meine ${missionConfig.recipient} <3`}
        </button>
        <div className="voucher-title">{missionConfig.voucherTitle}</div>
        <div className="voucher-subtitle">
          <span aria-hidden="true">🎄</span> {holidayGreeting} <span aria-hidden="true">✨</span>
        </div>
        <div className="voucher-divider"/>
        <div className="voucher-photo">
          <img className="voucher-image" src={jumphouseImage} alt="Trampolinpark von JUMP House" referrerPolicy="no-referrer"/>
        </div>
        <p className="voucher-description">{missionConfig.voucherDescription}</p>
        <div className="voucher-footer">
          <span><b>Wann</b>{missionConfig.date}</span>
          <span><b>Wo</b>{missionConfig.location}</span>
        </div>
        <div className="voucher-love"><span aria-hidden="true">❤️</span><span>{closingText}</span><span aria-hidden="true">✨</span></div>
      </div>
      <button className="button button-primary download-button" onClick={downloadPdf} disabled={isGeneratingPdf}><Download size={18}/> {isGeneratingPdf ? "PDF wird erstellt ..." : "Gutschein herunterladen"}</button>
      {pdfError && <p className="pdf-error" role="alert">{pdfError}</p>}
    </motion.div>
  </motion.section>;
}