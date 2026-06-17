const jsonServer = require('json-server');
const fs = require('fs');
const path = require('path');
const server = jsonServer.create();
const dbPath = path.join(__dirname, 'db.json');
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults({ noCors: false });

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.use((req, res, next) => {
  if (req.method === 'POST' && req.path === '/customers') {
    const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
    const customers = db.customers || [];
    const maxNum = customers.reduce((max, c) => {
      const num = parseInt(c.id?.replace('CUS-', ''), 10);
      return num > max ? num : max;
    }, 0);
    req.body.id = `CUS-${String(maxNum + 1).padStart(4, '0')}`;
    req.body.revenue = Math.floor(Math.random() * 5000) + 100;
    req.body.orders = Math.floor(Math.random() * 50) + 1;
    req.body.status = 'Active';
    req.body.lastActive = new Date().toISOString().split('T')[0];
  }
  next();
});

server.use(router);

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`JSON Server running on http://localhost:${PORT}`);
});
