import React, { useState } from 'react';
import './App.css';

function App() {
  const [amount, setAmount] = useState('');
  const [breakdown, setBreakdown] = useState([]);

  const denominations = [200, 100, 50, 20, 10,5]; 

  const handleDispense = () => {
    let remaining = parseInt(amount);
    const result = [];

    if (isNaN(remaining) || remaining <= 0) {
      setBreakdown([{ label: 'NUN' }]);
      return;
    }

    for (let denom of denominations) {
      const count = Math.floor(remaining / denom);
      if (count > 0) {
        result.push({ denom, count });
        remaining -= count * denom;
      }
    }

    if (remaining > 0) {
      result.push({ label: `المبلغ المتبقي ${remaining} لا يمكن صرفه بالفئات المتاحة ⚠️` });
    }

    setBreakdown(result);
  };

  return (
    <div className="atm-container">
      <div className="atm-header">
        <h1>ATM</h1>
      </div>
      <input
        type="number"
        placeholder="أدخل المبلغ"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleDispense}>صرف النقود</button>

      {breakdown.length > 0 && (
        <div className="atm-breakdown">
          <h3> توزيع الفئات:</h3>
          <ul>
            {breakdown.map((item, index) =>
              item.label ? (
                <li key={index}>{item.label}</li>
              ) : (
                <li key={index}>
                   {item.count} × {item.denom} = {item.count * item.denom}
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
