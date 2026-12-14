import React from 'react';

export const Form = React.forwardRef(function Form({ onSubmitFeedback }, ref) {
  const form = React.useRef();
  React.useImperativeHandle(ref, () => {
    return {
      clear() {
        form.current.reset();
      },
    };
  });

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(form.current);
    onSubmitFeedback?.({
      name: formData.get('name') || '',
      email: formData.get('email') || '',
    });
  }

  return (
    <form ref={form} onSubmit={handleSubmit}>
      <p>
        <label>Name</label>
        <input type="text" name="name" />
      </p>

      <p>
        <label>Email</label>
        <input type="email" name="email" />
      </p>
      <p id="actions">
        <button type="submit">Save</button>
      </p>
    </form>
  );
});

export function App() {
  const form = React.useRef();
  const [submitted, setSubmitted] = React.useState(null);

  function handleRestart() {
    form.current.clear();
    setSubmitted(null);
  }

  return (
    <div id="app">
      <button type="button" onClick={handleRestart}>Restart</button>
      <Form ref={form} onSubmitFeedback={setSubmitted} />
      {submitted && (
        <div className="task-inspector-dark">
          Надіслано: <code>{JSON.stringify(submitted)}</code>
        </div>
      )}
    </div>
  );
}

export default App;
