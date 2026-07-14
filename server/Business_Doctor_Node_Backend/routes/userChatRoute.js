import express from 'express';
import { clientCoachchat } from '../controllers/clientCoachChatController.js';

const router = express.Router();


router.get("/get-token",clientCoachchat)

export default router;