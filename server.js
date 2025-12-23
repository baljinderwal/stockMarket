const express = require('express');
const yahooFinance = require('yahoo-finance2').default;

const app = express();
const port = process.env.PORT || 5000;

// 1. Define a list of NSE stock symbols
const symbols = ['RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS'];
let stockData = {};

// Function to fetch stock data
async function fetchStockData() {
  try {
    const results = await Promise.all(
      symbols.map(symbol => yahooFinance.quote(symbol, { fields: ['regularMarketVolume', 'symbol'] }))
    );

    const now = new Date();
    results.forEach(quote => {
      if (quote) {
        const symbol = quote.symbol;
        const currentVolume = quote.regularMarketVolume;

        if (stockData[symbol]) {
          const previousVolume = stockData[symbol].volume;
          const volumeDiff = currentVolume - previousVolume;
          stockData[symbol].volume = currentVolume;
          stockData[symbol].volumeDiff = volumeDiff;
          stockData[symbol].timestamp = now;
        } else {
          stockData[symbol] = {
            volume: currentVolume,
            volumeDiff: 0,
            timestamp: now,
          };
        }
      }
    });
    console.log('Updated stock data:', stockData);
  } catch (error) {
    console.error('Error fetching stock data:', error);
  }
}

// 3. Fetch data every 5 seconds
setInterval(fetchStockData, 5000);

// Initial fetch
fetchStockData();


// 2. Create a /api/stocks endpoint
app.get('/api/stocks', (req, res) => {
  res.json(stockData);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
