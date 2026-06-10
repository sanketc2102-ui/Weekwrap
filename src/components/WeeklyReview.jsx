import { useState } from "react";
import Section from "./Section";
import CustomQuestions from "./CustomQuestions";
import ExportButtons from "./ExportButtons";

const DEFAULT_SECTIONS = [
  {
    id: "remind",
    emoji: "🔁",
    title: "Remind",
    color: "coral",
    questions: [
      {
        id: "q1",
        label: "Quarterly Quests",
        prompt: "What were our quarterly quests? How're they going?",
      },
      {
        id: "q2",
        label: "Weekly Priorities",
        prompt: "What were last week's 3 priorities? How did they go?",
      },
    ],
  },
  {
    id: "reflect",
    emoji: "🪞",
    title: "Reflect",
    color: "peach",
    questions: [
      {
        id: "q3",
        label: "Celebrations",
        prompt: "What were the good and great things that happened last week?",
      },
      {
        id: "q4",
        label: "Challenges",
        prompt:
          "What were last week's challenges? In what ways did we not act in line with our intentions? What would we like to change next week?",
      },
    ],
  },
  {
    id: "plan",
    emoji: "🗓️",
    title: "Plan",
    color: "amber",
    questions: [
      {
        id: "q5",
        label: "Predict",
        prompt:
          "Look ahead to the next 2 weeks. Does anything need scheduling in the calendar, or any tasks need adding to our todo list?",
      },
      {
        id: "q6",
        label: "Weekly Priorities",
        prompt:
          "What are our top 3 outcomes for the upcoming week? Let's make sure those are in the calendar.",
      },
      {
        id: "q7",
        label: "Organise",
        prompt: "Have we updated our Tasks and Projects List?",
      },
    ],
  },
];

export default function WeeklyReview() {
  const [answers, setAnswers] = useState({});
  const [customQuestions, setCustomQuestions] = useState([]);
  const [weekDate, setWeekDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const handleAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-top">
            <div className="title-group">
              <span className="header-tag">Weekly Review</span>
              <h1 className="header-title">Your Week in Focus</h1>
            </div>
            <div className="date-picker-wrap">
              <label htmlFor="weekDate">Week of</label>
              <input
                id="weekDate"
                type="date"
                value={weekDate}
                onChange={(e) => setWeekDate(e.target.value)}
                className="date-input"
              />
            </div>
          </div>
          <p className="header-sub">
            Take a moment. Reflect on the past, celebrate wins, and set clear
            intentions.
          </p>
        </div>
      </header>

      <main className="main-content">
        {DEFAULT_SECTIONS.map((section, i) => (
          <Section
            key={section.id}
            section={section}
            answers={answers}
            onChange={handleAnswer}
            index={i}
          />
        ))}

        <CustomQuestions
          customQuestions={customQuestions}
          setCustomQuestions={setCustomQuestions}
          answers={answers}
          onChange={handleAnswer}
        />

        <ExportButtons
          answers={answers}
          sections={DEFAULT_SECTIONS}
          customQuestions={customQuestions}
          weekDate={weekDate}
        />
      </main>

      <footer className="app-footer">
        <p>Built with intention · Weekly Review</p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --coral:   #FF9A86;
          --peach:   #FFB399;
          --amber:   #FFD6A6;
          --cream:   #FFF0BE;
          --ink:     #2C1A10;
          --ink-mid: #6B3F28;
          --ink-light: #B07A60;
          --bg:      #FFF8F0;
          --white:   #FFFFFF;
          --radius:  16px;
          --shadow:  0 4px 24px rgba(255,154,134,0.13);
        }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg);
          color: var(--ink);
          min-height: 100vh;
        }

        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* HEADER */
        .app-header {
          background: linear-gradient(135deg, var(--coral) 0%, var(--peach) 60%, var(--amber) 100%);
          padding: 48px 24px 56px;
          position: relative;
          overflow: hidden;
        }
        .app-header::after {
          content: '';
          position: absolute;
          bottom: -30px;
          left: 0; right: 0;
          height: 60px;
          background: var(--bg);
          border-radius: 50% 50% 0 0 / 100% 100% 0 0;
        }
        .header-inner { max-width: 780px; margin: 0 auto; position: relative; z-index: 1; }
        .header-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
        .header-tag {
          display: inline-block;
          background: rgba(255,255,255,0.45);
          backdrop-filter: blur(6px);
          border-radius: 100px;
          padding: 4px 14px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink);
          margin-bottom: 10px;
        }
        .header-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 600;
          color: var(--ink);
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .header-sub {
          margin-top: 14px;
          font-size: 15px;
          color: var(--ink-mid);
          font-weight: 300;
          max-width: 440px;
          line-height: 1.6;
        }
        .date-picker-wrap {
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-end;
          min-width: 160px;
        }
        .date-picker-wrap label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--ink-mid);
          font-weight: 500;
        }
        .date-input {
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(8px);
          border: 1.5px solid rgba(255,255,255,0.7);
          border-radius: 10px;
          padding: 8px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--ink);
          outline: none;
          cursor: pointer;
        }
        .date-input:focus { border-color: var(--coral); }

        /* MAIN */
        .main-content {
          max-width: 780px;
          margin: 0 auto;
          padding: 40px 24px 60px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        /* FOOTER */
        .app-footer {
          text-align: center;
          padding: 20px;
          font-size: 12px;
          color: var(--ink-light);
          letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  );
}
