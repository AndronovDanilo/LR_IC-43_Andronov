import { useState } from 'react';

export const user = {
  email: '',
  password: '',
  loggedIn: false,
};

// Please note: The login does not actually work!
// This exercise is just about practicing event handling
// You'll learn how to add user authentication to React apps later in the course!
function App() {
  const [userSnapshot, setUserSnapshot] = useState({ ...user });

  function handleLogin() {
    user.email = 'test@example.com';
    user.password = 'test';
    user.loggedIn = true;
    setUserSnapshot({ ...user });
  }

  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>Email</label>
        {/* You don't need to do anything with those inputs! You'll learn how to handle user input later */}
        <input type="email" />
      </p>

      <p>
        <label>Password</label>
        {/* You don't need to do anything with those inputs! You'll learn how to handle user input later */}
        <input type="password" />
      </p>

      <p id="actions">
        <button onClick={handleLogin}>Login</button>
      </p>

      <div className="task-inspector-dark">
        <strong>Стан об&apos;єкта <code>user</code>:</strong>{' '}
        <code>{JSON.stringify(userSnapshot)}</code>
      </div>
    </div>
  );
}

export default App;
