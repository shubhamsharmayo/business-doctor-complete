import express from "express";
const router = express.Router();

import {
  createSubscription,
  checkSuccess,
  checkCancel,
} from "../controllers/stripeController.js";

router.post("/subscribe", createSubscription);
router.get("/success", checkSuccess);
router.get("/cancel", checkCancel);

export default router;
