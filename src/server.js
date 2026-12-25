import { createServer } from 'node:http';
import { openFile } from './files.js';

export const app = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://hotel.invalid');
  try {
    if (url.pathname === '/file') {
      const text = await openFile(url.searchParams.get('name') ?? '');
      return res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(text);
    }
    if (url.pathname === '/hello') {
      return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end('<h1>Hello ' + url.searchParams.get('guest') + '</h1>');
    }
    res.writeHead(404).end();
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain' }).end('No such file.');
  }
});
