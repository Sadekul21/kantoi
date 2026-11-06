import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Better Auth answers every request under /api/auth/* (sign in, callback, sign out…)
export const { GET, POST } = toNextJsHandler(auth);
