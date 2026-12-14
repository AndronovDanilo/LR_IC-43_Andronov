import { useState } from 'react';

export function transformToObjects(numberArray) {
  return numberArray.map((number) => {
    return { val: number };
  });
}

export default function App() {
  const [rawInput, setRawInput] = useState('1, 2, 3');

  const parts = rawInput
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  const parsed = parts.map((item) => Number(item));
  const hasInvalid = parsed.some((num) => Number.isNaN(num));
  const output = hasInvalid ? null : transformToObjects(parsed);

  return (
    <div className="js-runner">
      <h2>transformToObjects(numberArray)</h2>
      <p className="js-runner-sub">
        Перетворює масив чисел на масив об&apos;єктів вигляду <code>{'{ val: number }'}</code> через <code>.map()</code>:
      </p>

      <div className="js-single-input">
        <label>
          <span>Числа через кому:</span>
          <input
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Наприклад: 1, 2, 3"
          />
        </label>
      </div>

      <div className="js-presets">
        <button type="button" onClick={() => setRawInput('1, 2, 3')}>
          [1, 2, 3]
        </button>
        <button type="button" onClick={() => setRawInput('10, 20, 30, 40')}>
          [10, 20, 30, 40]
        </button>
        <button type="button" onClick={() => setRawInput('-5, 0, 5')}>
          [-5, 0, 5]
        </button>
        <button type="button" onClick={() => setRawInput('')}>
          Порожній []
        </button>
      </div>

      <div className="js-output-box">
        <div>
          Вхідний масив:{' '}
          <code>{hasInvalid ? 'Помилка парсингу чисел' : JSON.stringify(parsed)}</code>
        </div>
        <pre className="js-json-out">
          {hasInvalid
            ? 'Перевірте введені дані: допускаються лише числа через кому.'
            : JSON.stringify(output, null, 2)}
        </pre>
      </div>
    </div>
  );
}
