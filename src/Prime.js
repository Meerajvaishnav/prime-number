import React, { useState } from "react";

export default function PrimeCheck() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkPrime = () => {
    let n = parseInt(num);
    if (n <= 1) {
      setResult("Not a Prime Number");
      return;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        setResult("Not a Prime Number");
        return;
      }
    }
    setResult("Prime Number");
  };

  return (
    <div className="factorial-container">
      <h2>Prime Number Checker</h2>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter a number"
      />
      <br /><br />
      <button onClick={checkPrime}>Check</button>
      <br /><br />
      {result && <h3>{result}</h3>}
    </div>
  );
}
