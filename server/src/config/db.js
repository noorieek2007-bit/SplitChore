import mongoose from 'mongoose';

export function getDbStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
}

export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    console.log(
      '[DB] MONGO_URI not set yet — running without database connection (will configure Atlas when needed).'
    );
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log('[DB] MongoDB connected');
    return true;
  } catch (err) {
    console.error('[DB] Connection failed:', err.message);
    process.exit(1);
  }
}
