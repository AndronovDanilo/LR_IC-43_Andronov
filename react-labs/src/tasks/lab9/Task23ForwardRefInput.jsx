import React from 'react';

export const Input = React.forwardRef(function Input({ label, ...props }, ref) {
  return (
    <p className="control">
      <label>{label}</label>
      <input ref={ref} {...props} />
    </p>
  );
});

export const userData = {
  name: '',
  email: '',
};

export function App() {
  const name = React.useRef();
  const email = React.useRef();
  const [savedData, setSavedData] = React.useState(null);

  function handleSaveData() {
    const enteredName = name.current.value;
    const enteredEmail = email.current.value;

    userData.name = enteredName;
    userData.email = enteredEmail;

    console.log(userData);
    setSavedData({ name: enteredName, email: enteredEmail });
  }

  return (
    <div id="app">
      <Input type="text" label="Your Name" ref={name} />
      <Input type="email" label="Your E-Mail" ref={email} />
      <p id="actions">
        <button onClick={handleSaveData}>Save Data</button>
      </p>
      {savedData && (
        <div className="task-inspector-dark">
          <strong>Збережено <code>userData</code>:</strong>{' '}
          <code>{JSON.stringify(savedData)}</code>
        </div>
      )}
    </div>
  );
}

export default App;
