import { Clerk } from "@clerk/clerk-sdk-node";

// Initialize Clerk Client with your secret key
export const clerkClient = new Clerk({ secretKey: process.env.CLERK_SECRET_KEY });
