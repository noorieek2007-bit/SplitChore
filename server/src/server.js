import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { connectDB } from './config/db.js';
import { startScheduler } from './jobs/scheduler.js';
import { initSocketServer } from './sockets/index.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  const dbConnected = await connectDB();
  if (dbConnected) {
    startScheduler();
  }

  const httpServer = http.createServer(app);
  initSocketServer(httpServer);

  httpServer.listen(PORT, () => {
    console.log(`[API] SplitChore server running at http://localhost:${PORT}`);
  });
}

startServer();
