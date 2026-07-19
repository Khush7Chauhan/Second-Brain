import dotenv from 'dotenv';
dotenv.config();
import path from 'path';
dotenv.config({ path: path.join(__dirname, '.env') });

import express from 'express';
const app = express();
import cors from 'cors'

import mongoose from 'mongoose';

import authRoutes from './routes/authRoutes';
import contentRoutes from './routes/contentRoutes'
import brainRoutes from './routes/brainRoutes'

app.use(express.json());
app.use(cors());

app.use("/api/v1/auth" , authRoutes);

app.use("/api/v1/content" , contentRoutes);

app.use("/api/v1/brain" , brainRoutes);

app.listen(3000, async() => {
  const dbLink = process.env.DB_LINK;
  if (!dbLink) {
    throw new Error('DB_LINK is not defined in environment variables');
  }
  await mongoose.connect(dbLink);
  console.log('Server listening on http://localhost:3000');
});

