import { useState } from "react";

export default function CustomQuestions({ customQuestions, setCustomQuestions, answers, onChange }) {
  const [newQuestion, setNewQuestion] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    const id = `custom_${Date.now()}`;
    setCustomQuestions((prev) => [...prev, { id, prompt: trimmed }]);
    setNewQuestion("");
    setIsAdding(false);
  };

  const handleRemove = (id) => {
    setCustomQuestions((prev) => prev.filter((q) => q.id !== id));
    onChange(id, undefined);
  };

  return (
    <div className="custom-wrap">
      <div className="custom-header">
        <div className="custom-title-row">
          <span className="custom-emoji">✨</span>
          <h2 className="custom-title">Your Questions</h2>
        </div>
        {!isAdding && (
          <button className="add-btn" onClick={() => setIsAdding(true)}>
            + Add Question
          </button>
        )}
      </div>

      {customQuestions.length === 0 && !isAdding && (
        <p className="custom-empty">
          Want to explore something extra this week? Add your own questions here.
        </p>
      )}

      {customQuestions.map((q, i) => (
        <div className="custom-question" key={q.id}>
          <div className="custom-q-top">
            <span className="custom-q-label">Custom {i + 1}</span>
            <button className="remove-btn" onClick={() => handleRemove(q.id)} title="Remove question">
              ×
            </button>
          </div>
          <p className="q-prompt-text">{q.prompt}</p>
          <textarea
            className="q-textarea"
            rows={3}
            placeholder="Write your thoughts here…"
            value={answers[q.id] || ""}
            onChange={(e) => onChange(q.id, e.target.value)}
          />
        </div>
      ))}

      {isAdding && (
        <div className="add-form">
          <textarea
            className="new-q-input"
            rows={2}
            placeholder="Type your question…"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            autoFocus
          />
          <div className="add-form-actions">
            <button className="confirm-btn" onClick={handleAdd}>Add</button>
            <button className="cancel-btn" onClick={() => { setIsAdding(false); setNewQuestion(""); }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <style>{`
        .custom-wrap {
          background: #FFF8F4;
          border: 1.5px dashed #FFB399;
          border-radius: 20px;
          padding: 24px 28px;
        }
        .custom-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }
        .custom-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .custom-emoji { font-size: 1.8rem; }
        .custom-title {
          font-family: 'Fraunces', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: #2C1A10;
        }
        .add-btn {
          background: #FF9A86;
          color: #fff;
          border: none;
          border-radius: 100px;
          padding: 8px 18px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .add-btn:hover { background: #FF8470; transform: translateY(-1px); }
        .custom-empty {
          font-size: 14px;
          color: #B07A60;
          font-style: italic;
          text-align: center;
          padding: 12px 0;
        }
        .custom-question {
          background: #fff;
          border: 1.5px solid #FFD9C9;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 14px;
        }
        .custom-q-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .custom-q-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #FF9A86;
        }
        .remove-btn {
          background: none;
          border: none;
          color: #C9A898;
          font-size: 18px;
          cursor: pointer;
          line-height: 1;
          padding: 0 4px;
          transition: color 0.2s;
        }
        .remove-btn:hover { color: #FF9A86; }
        .q-prompt-text {
          font-size: 14px;
          color: #6B3F28;
          margin-bottom: 10px;
          font-weight: 300;
          line-height: 1.5;
        }
        .q-textarea {
          width: 100%;
          background: #FFF8F4;
          border: 1.5px solid #f0e0d6;
          border-radius: 10px;
          padding: 12px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #2C1A10;
          resize: vertical;
          outline: none;
          transition: border-color 0.2s;
          line-height: 1.6;
        }
        .q-textarea::placeholder { color: #C9A898; }
        .q-textarea:focus { border-color: #FFB399; }
        .add-form {
          background: #fff;
          border: 1.5px solid #FFD9C9;
          border-radius: 12px;
          padding: 16px;
          margin-top: 8px;
        }
        .new-q-input {
          width: 100%;
          border: 1.5px solid #FFD9C9;
          border-radius: 10px;
          padding: 12px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #2C1A10;
          resize: none;
          outline: none;
          margin-bottom: 12px;
          transition: border-color 0.2s;
        }
        .new-q-input:focus { border-color: #FFB399; }
        .add-form-actions { display: flex; gap: 10px; }
        .confirm-btn {
          background: #FF9A86;
          color: #fff;
          border: none;
          border-radius: 100px;
          padding: 8px 20px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        }
        .confirm-btn:hover { background: #FF8470; }
        .cancel-btn {
          background: none;
          color: #B07A60;
          border: 1.5px solid #FFD9C9;
          border-radius: 100px;
          padding: 8px 20px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .cancel-btn:hover { border-color: #FFB399; color: #6B3F28; }
      `}</style>
    </div>
  );
}
