import React from 'react';
import { createPortal } from 'react-dom';

export function Toast({ message }) {
  const portalRoot = document.getElementById('modal') || document.body;

  return createPortal(
    <aside className="toast" data-testid="toast">
      <p>{message}</p>
    </aside>,
    portalRoot
  );
}

function App() {
  const [toastVisible, setToastVisible] = React.useState(false);
  const timerRef = React.useRef();

  React.useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  function handleEnrol() {
    clearTimeout(timerRef.current);
    setToastVisible(true);

    timerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  }

  return (
    <div id="app">
      {toastVisible && <Toast message="Enrolled successfully!" />}
      <article>
        <h2>React Course</h2>
        <p>
          A course that teaches you React from the ground up and in great depth!
        </p>
        <button onClick={handleEnrol}>Enrol</button>
      </article>
      <div className="task-inspector-dark">
        Portal <code>#modal</code> статус:{' '}
        <strong>{toastVisible ? 'Toast активний (зникне через 3 с)' : 'Очікує натискання Enrol'}</strong>
      </div>
    </div>
  );
}

export default App;
