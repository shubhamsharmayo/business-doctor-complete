// backend/routes/token.ts
import { StreamChat } from "stream-chat";

import dotenv from 'dotenv';

dotenv.config();


const serverClient = StreamChat.getInstance(
  process.env.STREAM_API_KEY,
  process.env.STREAM_API_SECRET
);

// API endpoint for frontend to request a token
export const clientCoachchat = async (req, res) => {
  const { userId } = req.query;
  console.log(userId)

  if (!userId) return res.status(400).json({ error: "Missing userId" });

  // Ensure user exists
  await serverClient.upsertUser({ id: userId });

  // Generate token
  const token = serverClient.createToken(userId);
  res.json({ token });
};

