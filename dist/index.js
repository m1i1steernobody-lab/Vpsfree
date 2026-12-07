import { createServer } from 'node:http';
import service from './service.js';
const server = createServer((_req, res) => {
    res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('vpsfree is running\n');
});
server.listen(service.port(), '0.0.0.0', () => {
    console.log(`vpsfree web listening on port ${service.port()}`);
});
