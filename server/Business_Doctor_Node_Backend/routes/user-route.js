// routes/user.ts
import express from "express";
import {
  assignCoachToClient,
  getUserData,
  registerClient,
  getUserDataByEmail,
  getMultipleClients,
} from "../controllers/user-controller.js";
import { requirePayment } from "../middleware/requirePayment.js";

const router = express.Router();
// router.use(requirePayment);

router.get("/find-user/:clerkId", getUserData);

router.post("/register", registerClient);

router.post("/assign-coach", assignCoachToClient);

router.get("/find-email/:email", getUserDataByEmail);
router.post("/find-clients", getMultipleClients);

export default router;
