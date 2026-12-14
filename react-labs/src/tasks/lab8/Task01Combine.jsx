import { useState } from 'react';

export function combine(a, b, c) {
  return (a * b) / c;
}

export default function App() {
  const [a, setA] = useState('10');
  const [b, setB] = useState('5');
  const [c, setC] = useState('2');

  const numA = Number(a);
  const numB = Number(b);
  const numC = Number(c);
  const isValid = a !== '' && b !== '' && c !== '' && !Number.isNaN(numA) && !Number.isNaN(numB) && !Number.isNaN(numC);
  const result = isValid ? combine(numA, numB, numC) : null;

  function applyPreset(pa, pb, pc) {
    setA(String(pa));
    setB(String(pb));
    setC(String(pc));
  }

  return (
    <div className="js-runner">
      <h2>combine(a, b, c) =&gt; a * b / c</h2>
      <p className="js-runner-sub">
        Введіть три числа для перевірки JS-функції <code>combine(a, b, c)</code>:
      </p>

      <div className="js-inputs-grid">
        <label>
          <span>a</span>
          <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label>
          <span>b</span>
          <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} />
        </label>
        <label>
          <span>c</span>
          <input type="number" step="any" value={c} onChange={(e) => setC(e.target.value)} />
        </label>
      </div>

      <div className="js-presets">
        <button type="button" onClick={() => applyPreset(10, 5, 2)}>
          combine(10, 5, 2)
        </button>
        <button type="button" onClick={() => applyPreset(6, 7, 3)}>
          combine(6, 7, 3)
        </button>
        <button type="button" onClick={() => applyPreset(4, 0.5, 2)}>
          combine(4, 0.5, 2)
        </button>
        <button type="button" onClick={() => applyPreset(5, 2, 0)}>
          combine(5, 2, 0)
        </button>
      </div>

      <div className="js-output-box">
        <div>
          Виклик: <code>combine({a || '?'}, {b || '?'}, {c || '?'})</code>
        </div>
        <div className="js-output-val">
          Результат:{' '}
          <strong>
            {!isValid
              ? 'Введіть коректні числа'
              : Number.isNaN(result)
                ? 'NaN'
                : String(result)}
          </strong>
        </div>
      </div>
    </div>
  );
}
