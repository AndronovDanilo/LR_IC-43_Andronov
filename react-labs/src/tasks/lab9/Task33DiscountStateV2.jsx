import { useState } from 'react';

// don't change the Component name "App"
export default function App() {
  const [price, setPrice] = useState(100);

  function clickHandler() {
    setPrice(75);
  }

  return (
    <div>
      <p className="price-display">${price}</p>
      <button onClick={clickHandler}>Apply Discount</button>
    </div>
  );
}
