const defUrl: string = 'https://www.binance.com/api/v3/ticker/price?symbol=BTCUSDT';

interface CoinData {
    symbol: string,
    price: number
}

async function fetchPrice(url = defUrl) {
    const response = await fetch(url);
    const data = await response.json();

    return {
        symbol: data.symbol,
        price: parseFloat(data.price)
    } as CoinData
}

export { fetchPrice };