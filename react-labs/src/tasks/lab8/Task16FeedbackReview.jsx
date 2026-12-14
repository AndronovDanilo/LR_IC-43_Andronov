import { useState } from 'react';

export function Review({ feedback, student }) {
  return (
    <figure>
      <blockquote>
        <p>{feedback}</p>
      </blockquote>
      <figcaption>{student}</figcaption>
    </figure>
  );
}

export default function App() {
  const [studentName, setStudentName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  function handleChangeName(event) {
    setStudentName(event.target.value);
    setSavedNotice(false);
  }

  function handleChangeFeedback(event) {
    setFeedback(event.target.value);
    setSavedNotice(false);
  }

  function handleSave() {
    setSavedNotice(true);
  }

  return (
    <>
      <section id="feedback">
        <h2>Please share some feedback</h2>
        <p>
          <label>Your Feedback</label>
          <textarea onChange={handleChangeFeedback} value={feedback} />
        </p>
        <p>
          <label>Your Name</label>
          <input type="text" onChange={handleChangeName} value={studentName} />
        </p>
      </section>
      <section id="draft">
        <h2>Your feedback</h2>

        <Review feedback={feedback} student={studentName} />

        <p>
          <button type="button" onClick={handleSave}>Save</button>
        </p>
        {savedNotice && (
          <div className="saved-feedback-note">
            Відгук збережено: <strong>{studentName || 'Анонім'}</strong>
          </div>
        )}
      </section>
    </>
  );
}
