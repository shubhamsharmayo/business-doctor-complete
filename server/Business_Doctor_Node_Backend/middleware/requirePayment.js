// middlewares/requirePayment.js
import User from "../models/user-model.js"; // your Mongoose model

export async function requirePayment(req, res, next) {
  try {
    // Assuming you already attached `req.clerkUserId` from `requireAuth`
    const clerkId = req.clerkUserId;

    console.log(clerkId);

    if (!clerkId) {
      return res
        .status(401)
        .json({ error: "Unauthorized. No Clerk ID found." });
    }

    // Fetch user from DB
    const user = await User.findOne({ clerkId });

    if (!user) {
      return res.status(404).json({ error: "User not found in database." });
    }

    // Check if user has paid
    if (!user.isPurchased) {
      return res
        .status(403)
        .json({ error: "Payment required to access this route." });
    }

    // Optionally attach user info to request for later use
    req.user = user;

    next();
  } catch (err) {
    console.error("requirePayment error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
}
