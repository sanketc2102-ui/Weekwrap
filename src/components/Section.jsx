const COLOR_MAP = {
  coral: {
    bg: "#FFF4F2",
    accent: "#FF9A86",
    border: "#FFCEC5",
    badge: "#FF9A86",
    badgeText: "#fff",
    focusBorder: "#FF9A86",
  },
  peach: {
    bg: "#FFF6F2",
    accent: "#FFB399",
    border: "#FFD9C9",
    badge: "#FFB399",
    badgeText: "#fff",
    focusBorder: "#FFB399",
  },
  amber: {
    bg: "#FFFBF0",
    accent: "#FFD6A6",
    border: "#FFE9C2",
    badge: "#FFD6A6",
    badgeText: "#6B3F28",
    focusBorder: "#FFD6A6",
  },
};

export default function Section({ section, answers, onChange, index }) {
  const c = COLOR_MAP[section.color] || COLOR_MAP.coral;

  return (
    <div className="section-card" style={{ "--acc": c.accent, "--border": c.border, "--bg": c.bg }}>
      <div className="section-header">
        <span className="section-emoji">{section.emoji}</span>
        <div>
          <div className="section-index">0{index + 1}</div>
          <h2 className="section-title">{section.title}</h2>
        </div>
      </div>

      <div className="questions-list">
        {section.questions.map((q) => (
          <div className="question-item" key={q.id}>
            <label className="question-label">
              <span
                className="q-badge"
                style={{
                  background: c.badge,
                  color: c.badgeText,
                }}
              >
                {q.label}
              </span>
              <span className="q-prompt">{q.prompt}</span>
            </label>
            <textarea
              className="q-textarea"
              rows={4}
              placeholder="Write your thoughts here…"
              value={answers[q.id] || ""}
              onChange={(e) => onChange(q.id, e.target.value)}
              style={{ "--focus-border": c.focusBorder }}
            />
          </div>
        ))}
      </div>

      <style>{`
        .section-card {
          background: var(--bg);
          border: 1.5px solid var(--border);
          border-radius: 20px;
          padding: 28px 28px 24px;
          transition: box-shadow 0.2s;
        }
        .section-card:hover {
          box-shadow: 0 8px 32px rgba(255,154,134,0.12);
        }
        .section-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          padding-bottom: 18px;
          border-bottom: 1px dashed var(--border);
        }
        .section-emoji {
          font-size: 2.2rem;
          line-height: 1;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.08));
        }
        .section-index {
          font-size: 11px;
          letter-spacing: 0.15em;
          color: var(--acc);
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .section-title {
          font-family: 'Fraunces', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #2C1A10;
          letter-spacing: -0.02em;
        }
        .questions-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .question-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .question-label {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .q-badge {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          padding: 3px 12px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .q-prompt {
          font-size: 14px;
          color: #6B3F28;
          line-height: 1.55;
          font-weight: 300;
        }
        .q-textarea {
          width: 100%;
          background: #fff;
          border: 1.5px solid #f0e0d6;
          border-radius: 12px;
          padding: 14px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #2C1A10;
          resize: vertical;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          line-height: 1.6;
        }
        .q-textarea::placeholder { color: #C9A898; }
        .q-textarea:focus {
          border-color: var(--focus-border);
          box-shadow: 0 0 0 3px rgba(255,154,134,0.15);
        }
      `}</style>
    </div>
  );
}
