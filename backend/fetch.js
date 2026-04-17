const defUrl = 'https://www.binance.com/api/v3/ticker/price?symbol=BTCUSDT';
async function fetchPrice(url = defUrl) {
    const response = await fetch(url);
    const data = await response.json();
    return {
        symbol: data.symbol,
        price: parseFloat(data.price)
    };
}
export { fetchPrice };
