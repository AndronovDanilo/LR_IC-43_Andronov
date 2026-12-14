import { useState } from 'react';

export const user = {
  name: '',
};

function App() {
  const [userSnapshot, setUserSnapshot] = useState({ ...user });

  function handleCreateUser(name) {
    user.name = name;
    setUserSnapshot({ ...user });
  }

  return (
    <div id="app">
      <h1>User Login</h1>
      <p>
        <label>Name</label>
        {/* You don't need to do anything with this input! You'll learn how to handle user input later */}
        <input type="text" />
      </p>

      <p id="actions">
        <button onClick={() => handleCreateUser('Max')}>Create User</button>
      </p>

      <div className="task-inspector-dark">
        <strong>Стан об&apos;єкта <code>user</code>:</strong>{' '}
        <code>{JSON.stringify(userSnapshot)}</code>
      </div>
    </div>
  );
}

export default App;
