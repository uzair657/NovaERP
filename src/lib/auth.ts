import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  appName: "NovaERP",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true,
    // Wire a real transactional email provider (Resend, SES, etc.) here.
    // For local development the reset link is logged to the server console.
    sendResetPassword: async ({ user, url }) => {
      if (process.env.NODE_ENV !== "production") {
        console.info(`[NovaERP] Password reset for ${user.email}: ${url}`);
        return;
      }
      // TODO: replace with your email service in production.
      // await sendEmail({ to: user.email, subject: "Reset your password", url });
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // refresh once per day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 min optimistic cache for fast session reads
    },
  },

  // nextCookies() must be the LAST plugin so cookies set by server actions persist.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
