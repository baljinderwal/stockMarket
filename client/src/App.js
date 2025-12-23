import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [stockData, setStockData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/stocks');
        const data = await response.json();
        setStockData(data);
      } catch (error) {
        console.error('Error fetching stock data:', error);
      }
    };

    const interval = setInterval(fetchData, 5000);
    fetchData(); // Initial fetch

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>NSE Stock Volume Tracker</h1>
      </header>
      <div className="stock-container">
        <table>
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Total Volume</th>
              <th>Interval Volume</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(stockData).map(([symbol, data]) => (
              <tr key={symbol}>
                <td>{symbol}</td>
                <td>{data.volume}</td>
                <td>{data.volumeDiff}</td>
                <td>{new Date(data.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
