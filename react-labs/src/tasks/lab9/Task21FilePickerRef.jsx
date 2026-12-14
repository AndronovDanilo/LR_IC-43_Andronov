import React from 'react';

function App() {
  const filePicker = React.useRef();
  const [pickedFile, setPickedFile] = React.useState(null);

  function handleStartPickImage() {
    filePicker.current.click();
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      setPickedFile({ name: file.name, sizeKb: (file.size / 1024).toFixed(1) });
    }
  }

  return (
    <div id="app">
      <p>Please select an image</p>
      <p>
        <input
          data-testid="file-picker"
          type="file"
          accept="image/*"
          ref={filePicker}
          onChange={handleFileChange}
        />
        <button onClick={handleStartPickImage}>Pick Image</button>
      </p>
      {pickedFile && (
        <div className="task-inspector-dark">
          Обрано файл: <strong>{pickedFile.name}</strong> ({pickedFile.sizeKb} KB)
        </div>
      )}
    </div>
  );
}

export default App;
