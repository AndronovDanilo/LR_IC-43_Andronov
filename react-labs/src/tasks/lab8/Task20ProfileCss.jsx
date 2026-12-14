import React from 'react';

// don't change the Component name "App"
export default function App() {
  const [clicks, setClicks] = React.useState(0);

  const clickHandler = () => {
    console.log('Clicked!');
    setClicks((prev) => prev + 1);
  };

  return (
    <div>
      <h2>You&apos;re logged in!</h2>
      <p>Welcome to your user profile!</p>
      <button onClick={clickHandler}>Click me!</button>
      {clicks > 0 && (
        <div className="task-inspector-dark">
          <code>console.log(&apos;Clicked!&apos;)</code> · викликів: <strong>{clicks}</strong>
        </div>
      )}
    </div>
  );
}
