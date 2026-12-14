import React from 'react';

// don't change the Component name "App"
export default function App() {
  const [messageValidity, setMessageValidity] = React.useState('Invalid');

  function messageChangeHandler(event) {
    const value = event.target.value;
    if (value.trim().length < 3) {
      setMessageValidity('Invalid');
    } else {
      setMessageValidity('Valid');
    }
  }

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label>Your message</label>
      <input type="text" onChange={messageChangeHandler} placeholder="Введіть хоча б 3 символи..." />
      <p className={messageValidity === 'Valid' ? 'msg-valid' : 'msg-invalid'}>
        {messageValidity} message
      </p>
    </form>
  );
}
