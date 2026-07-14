import dotenv from "dotenv";
import User from "../models/user-model.js";
import { clerkClient } from "@clerk/clerk-sdk-node";
dotenv.config();

import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const createSubscription = async (req, res) => {
  const { plan, clerkId } = req.body;
  if (!plan || !clerkId) {
    return res.send("Subscription plan not found");
  }

  let priceId;

  switch (plan.toLowerCase()) {
    case "basic":
      priceId = "price_1S0fmxRXnjeDilLnLEcDxw0O";

      break;

    case "pro":
      priceId = "price_1S0fnMRXnjeDilLntsMOW1te";
      break;
  }
  // console.log(clerkid);

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/cancel`,
      metadata: { clerkId, plan },
    });

    // 👉 Send user to Stripe checkout
    return res.json({ id: session.id });
  } catch (error) {
    console.error("Stripe error:", error.message);
    return res.status(500).send("An error occurred creating the session.");
  }
};

const checkSuccess = async (req, res) => {
  const session = await stripe.checkout.sessions.retrieve(req.query.session_id);
  const clientClerkId = session.metadata?.clerkId;
  const purchasedPlan = session.metadata?.plan;

  if (!clientClerkId) {
    return res
      .status(400)
      .json({ error: "Missing clerkId in session metadata" });
  }

  const client = await User.findOne({ clerkId: clientClerkId });

  if (!client) {
    return res.status(404).json({ error: "Client not found" });
  }

  if (session.status === "complete" && session.payment_status === "paid") {
    const updateClient = await User.findOneAndUpdate(
      { clerkId: clientClerkId },
      { isPurchased: true, plan: purchasedPlan.toLowerCase() },
      { new: true }
    );
    console.log(updateClient);

    await clerkClient.users.updateUser(clientClerkId, {
      publicMetadata: {
        isPurchased: true,
        plan: purchasedPlan?.toLowerCase(),
      },
    });
  }

  res.json(session);
};

const checkCancel = async (req, res) => {
  res.redirect("/");
};

export { createSubscription, checkSuccess, checkCancel };
