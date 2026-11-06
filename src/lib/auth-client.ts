"use client";

import { createAuthClient } from "better-auth/react";

// Used in the browser: sign in, sign out and read the current session.
export const authClient = createAuthClient();
