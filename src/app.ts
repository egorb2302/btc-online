import { WebSocketServer } from 'ws';
import { fetchPrice } from './fetch.js';

const PORT: number = 8080;
const POLL_INTERVAL: number = 2000;

const wss = new WebSocketServer({ port: PORT });
console.log(`WebSocket server running on ws://localhost:${PORT}`)

let clients: any[] = [];

wss.on('connection', (ws) => {
    clients.push(ws);
    console.log('client connected')
    
    ws.on('close', () => {
        clients = clients.filter(client => client !== ws);
        console.log('client disconnected')
    });
})

setInterval(async () => {
    try {
        const priceData = await fetchPrice()
        const message: string = JSON.stringify({ type: 'btc_price', data: {priceData}})
        
        clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message)
            }
        })

        console.log(`coin: ${priceData.symbol}, price: ${priceData.price}`)

    } catch(er) {
        console.log(er)
    }
}, POLL_INTERVAL)

