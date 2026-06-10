import { useState } from "react";

// Builds a plain-text representation of the review
function buildContent(sections, customQuestions, answers, weekDate) {
  const lines = [];
  lines.push(`WEEKLY REVIEW — Week of ${weekDate}`);
  lines.push("=".repeat(50));
  lines.push("");

  for (const section of sections) {
    lines.push(`## ${section.title.toUpperCase()}`);
    lines.push("-".repeat(30));
    for (const q of section.questions) {
      lines.push(`\n[${q.label}]`);
      lines.push(q.prompt);
      lines.push("");
      lines.push(answers[q.id] || "(no answer)");
      lines.push("");
    }
    lines.push("");
  }

  if (customQuestions.length > 0) {
    lines.push("## CUSTOM QUESTIONS");
    lines.push("-".repeat(30));
    customQuestions.forEach((q, i) => {
      lines.push(`\n[Custom ${i + 1}]`);
      lines.push(q.prompt);
      lines.push("");
      lines.push(answers[q.id] || "(no answer)");
      lines.push("");
    });
  }

  return lines.join("\n");
}

export default function ExportButtons({ answers, sections, customQuestions, weekDate }) {
  const [status, setStatus] = useState("");

  // PDF Export using the browser's print dialog
  const handlePDF = () => {
    const content = buildContent(sections, customQuestions, answers, weekDate);

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>Weekly Review — ${weekDate}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: 'DM Sans', sans-serif; color: #2C1A10; background: #fff; padding: 40px 48px; }
          .cover { margin-bottom: 36px; padding-bottom: 24px; border-bottom: 2px solid #FFD6A6; }
          .cover h1 { font-family: 'Fraunces', serif; font-size: 28px; color: #2C1A10; margin-bottom: 4px; }
          .cover .date { font-size: 14px; color: #B07A60; }
          .section { margin-bottom: 32px; }
          .section-title { font-family: 'Fraunces', serif; font-size: 18px; color: #FF9A86; margin-bottom: 16px; padding-bottom: 6px; border-bottom: 1px solid #FFE9C2; }
          .question { margin-bottom: 20px; }
          .q-label { display: inline-block; background: #FFD6A6; color: #6B3F28; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 10px; border-radius: 100px; margin-bottom: 4px; }
          .q-prompt { font-size: 12px; color: #B07A60; margin-bottom: 8px; font-weight: 300; }
          .q-answer { font-size: 14px; color: #2C1A10; line-height: 1.7; white-space: pre-wrap; min-height: 60px; padding: 12px; background: #FFF8F4; border-radius: 8px; border: 1px solid #FFE9C2; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="cover">
          <h1>Weekly Review</h1>
          <div class="date">Week of ${weekDate}</div>
        </div>
        ${sections.map(s => `
          <div class="section">
            <div class="section-title">${s.emoji} ${s.title}</div>
            ${s.questions.map(q => `
              <div class="question">
                <div class="q-label">${q.label}</div>
                <div class="q-prompt">${q.prompt}</div>
                <div class="q-answer">${(answers[q.id] || "").replace(/</g, "&lt;") || ""}</div>
              </div>
            `).join("")}
          </div>
        `).join("")}
        ${customQuestions.length > 0 ? `
          <div class="section">
            <div class="section-title">✨ Custom Questions</div>
            ${customQuestions.map((q, i) => `
              <div class="question">
                <div class="q-label">Custom ${i + 1}</div>
                <div class="q-prompt">${q.prompt}</div>
                <div class="q-answer">${(answers[q.id] || "").replace(/</g, "&lt;") || ""}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
        <script>window.onload = () => { window.print(); }<\/script>
      </body>
      </html>
    `);
    printWindow.document.close();
    setStatus("PDF dialog opened!");
    setTimeout(() => setStatus(""), 3000);
  };

  // DOCX Export using docx library (installed as dependency)
  const handleDOCX = async () => {
    setStatus("Generating Word doc…");
    try {
      const {
        Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
        BorderStyle, ShadingType,
      } = await import("docx");

      const children = [];

      // Title
      children.push(
        new Paragraph({
          children: [new TextRun({ text: "Weekly Review", bold: true, size: 48, color: "FF9A86" })],
          heading: HeadingLevel.TITLE,
          spacing: { after: 120 },
        }),
        new Paragraph({
          children: [new TextRun({ text: `Week of ${weekDate}`, size: 24, color: "B07A60" })],
          spacing: { after: 400 },
        })
      );

      const COLORS = { remind: "FF9A86", reflect: "FFB399", plan: "FFD6A6" };

      for (const section of sections) {
        const color = COLORS[section.id] || "FF9A86";
        children.push(
          new Paragraph({
            children: [new TextRun({ text: `${section.emoji}  ${section.title}`, bold: true, size: 32, color })],
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 160 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "FFE9C2" } },
          })
        );

        for (const q of section.questions) {
          const answer = answers[q.id] || "";
          children.push(
            new Paragraph({
              children: [new TextRun({ text: q.label, bold: true, size: 20, color: "6B3F28", allCaps: true })],
              spacing: { before: 240, after: 80 },
            }),
            new Paragraph({
              children: [new TextRun({ text: q.prompt, size: 20, color: "B07A60", italics: true })],
              spacing: { after: 120 },
            }),
            new Paragraph({
              children: [new TextRun({ text: answer || " ", size: 22, color: "2C1A10" })],
              shading: { type: ShadingType.SOLID, color: "FFF8F4" },
              spacing: { after: 200 },
              indent: { left: 240 },
            })
          );
        }
      }

      if (customQuestions.length > 0) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: "✨  Custom Questions", bold: true, size: 32, color: "FF9A86" })],
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 400, after: 160 },
          })
        );
        customQuestions.forEach((q, i) => {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: `Custom ${i + 1}`, bold: true, size: 20, color: "6B3F28", allCaps: true })],
              spacing: { before: 240, after: 80 },
            }),
            new Paragraph({
              children: [new TextRun({ text: q.prompt, size: 20, color: "B07A60", italics: true })],
              spacing: { after: 120 },
            }),
            new Paragraph({
              children: [new TextRun({ text: answers[q.id] || " ", size: 22, color: "2C1A10" })],
              shading: { type: ShadingType.SOLID, color: "FFF8F4" },
              spacing: { after: 200 },
              indent: { left: 240 },
            })
          );
        });
      }

      const doc = new Document({ sections: [{ children }] });
      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `weekly-review-${weekDate}.docx`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("Word doc downloaded!");
    } catch (err) {
      console.error(err);
      setStatus("Error generating DOCX. Check console.");
    }
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="export-wrap">
      <div className="export-inner">
        <div className="export-text">
          <span className="export-title">Export your review</span>
          <span className="export-sub">Save it as a PDF or Word document to keep or share.</span>
        </div>
        <div className="export-btns">
          <button className="export-btn pdf-btn" onClick={handlePDF}>
            <span className="btn-icon">📄</span> Save as PDF
          </button>
          <button className="export-btn docx-btn" onClick={handleDOCX}>
            <span className="btn-icon">📝</span> Save as Word
          </button>
        </div>
      </div>
      {status && <div className="export-status">{status}</div>}

      <style>{`
        .export-wrap {
          background: linear-gradient(135deg, #FF9A86 0%, #FFB399 50%, #FFD6A6 100%);
          border-radius: 20px;
          padding: 28px;
        }
        .export-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .export-text {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .export-title {
          font-family: 'Fraunces', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: #2C1A10;
        }
        .export-sub {
          font-size: 13px;
          color: #6B3F28;
          font-weight: 300;
        }
        .export-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .export-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          border-radius: 100px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .export-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,0.12); }
        .pdf-btn {
          background: #2C1A10;
          color: #FFF0BE;
        }
        .docx-btn {
          background: rgba(255,255,255,0.6);
          backdrop-filter: blur(8px);
          color: #2C1A10;
          border: 1.5px solid rgba(255,255,255,0.8);
        }
        .btn-icon { font-size: 16px; }
        .export-status {
          margin-top: 14px;
          text-align: center;
          font-size: 13px;
          color: #2C1A10;
          font-weight: 500;
          background: rgba(255,255,255,0.5);
          border-radius: 100px;
          padding: 6px 20px;
          display: inline-block;
        }
      `}</style>
    </div>
  );
}
