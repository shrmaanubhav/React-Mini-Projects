import React, { useState } from "react";
import "./App.css";

export default function Feedback() {
  const [feedback, setfeedback] = useState("");
  const [feedbacks, setfeedbacks] = useState([]);

  const addFeedback = () => {
    if (feedback.trim() === "") return;
    setfeedbacks([...feedbacks, { text: feedback, done: false }]);
    setfeedback("");
  };

  const togglefeedback = (index) => {
    const newfeedback = [...feedback];
    newfeedback[index].done = !newfeedback[index].done;
    setfeedback(newfeedback);
  };

  return (
    <div className="feedback-container">
      <h1 className="feedback-title">FeedBack Form</h1>
      <div className="input-section">
        <input
          type="text"
          value={feedback}
          onChange={(e) => setfeedback(e.target.value)}
          placeholder="Enter a feedback"
        />
        <button onClick={addFeedback}>Submit</button>
      </div>
      <ul className="feedback-list">
        {feedbacks.map((t, index) => (
          <li key={index} className="feedback-item">
            <span
              onClick={() => togglefeedback(index)}
              className={t.done ? "completed" : ""}
            >
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
