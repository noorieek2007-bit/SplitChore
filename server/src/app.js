import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { getDbStatus } from './config/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import householdRoutes from './routes/household.routes.js';
import taskRoutes from './routes/task.routes.js';
import notificationRoutes from './routes/notification.routes.js';
import chatRoutes from './routes/chat.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import aiRoutes from './routes/ai.routes.js';
import wrappedRoutes from './routes/wrapped.routes.js';
import expenseRoutes from './routes/expense.routes.js';
import settlementRoutes from './routes/settlement.routes.js';

const app = express();

// Basic security headers
app.use(helmet());

// Allow the frontend to call this API (and send cookies later)
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

// Parse JSON request bodies and cookies
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Health check endpoint to verify server & DB status
app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    service: 'SplitChore API',
    environment: process.env.NODE_ENV || 'development',
    database: getDbStatus(),
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/households', householdRoutes);
app.use('/api/households/:householdId', taskRoutes);
app.use('/api/households/:householdId', notificationRoutes);
app.use('/api/households/:householdId', chatRoutes);
app.use('/api/households/:householdId', analyticsRoutes);
app.use('/api/households/:householdId', aiRoutes);
app.use('/api/households/:householdId', wrappedRoutes);
app.use('/api/households/:householdId', expenseRoutes);
app.use('/api/households/:householdId', settlementRoutes);

// Fallback handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
