import { useState } from 'react';

// don't change the Component name "App"
export default function App() {
  const [storedCount, setStoredCount] = useState(0);

  const clickHandler = () => {
    console.log('Stored!');
    setStoredCount((prev) => prev + 1);
  };

  return (
    <div>
      <button onClick={clickHandler}>Bookmark</button>
      {storedCount > 0 && (
        <div className="task-inspector-dark">
          <code>console.log(&apos;Stored!&apos;)</code> · закладок додано: <strong>{storedCount}</strong>
        </div>
      )}
    </div>
  );
}
