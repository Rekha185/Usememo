import React, { useState, useMemo } from 'react';

function App() {
   const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Expensive calculation
  const factorial = useMemo(() => {
    console.log("Calculating factorial...");
    const computeFactorial = (n) => {
      if (n <= 0) return 1;
      return n * computeFactorial(n - 1);
    };
    return computeFactorial(count);
  }, [count]); // Recompute only when count changes

  return (
    <div>
      <h2>Factorial of {count}: {factorial}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <hr />
    <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..." 
      />
      <p>Text: {text}</p>
    </div>
  );
}
export default App;