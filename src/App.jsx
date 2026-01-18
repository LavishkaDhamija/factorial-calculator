import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  // Factorial
  const factorial = () => {
    let fact = 1;
    for (let i = 1; i <= number; i++) {
      fact *= i;
    }
    setResult(`Factorial of ${number} is ${fact}`);
  };

  // Fibonacci
  const fibonacci = () => {
    let a = 0, b = 1, series = [];
    for (let i = 0; i < number; i++) {
      series.push(a);
      let temp = a + b;
      a = b;
      b = temp;
    }
    setResult(`Fibonacci Series: ${series.join(", ")}`);
  };

  // Prime Check
  const primeCheck = () => {
    let isPrime = number > 1;
    for (let i = 2; i < number; i++) {
      if (number % i === 0) {
        isPrime = false;
        break;
      }
    }
    setResult(
      isPrime
        ? `${number} is a Prime Number`
        : `${number} is NOT a Prime Number`
    );
  };

  return (
    <div className="container">
      <h2>Number Operations</h2>

      <input
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <div className="buttons">
        <button onClick={factorial}>Factorial</button>
        <button onClick={fibonacci}>Fibonacci</button>
        <button onClick={primeCheck}>Prime Check</button>
      </div>

      <p className="output">{result}</p>
    </div>
  );
}

export default App;
