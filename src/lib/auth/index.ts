import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../prisma";
import { emailOTP, username } from "better-auth/plugins";
import { sendVerificationEmail } from "../email";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  plugins : [
    username(),
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      async sendVerificationOTP({email , otp , type}) {
        if(type === "email-verification") {
          await sendVerificationEmail(email , otp);
        }
      },
    })
  ],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  
});
