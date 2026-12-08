import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../prisma";
import { emailOTP } from "better-auth/plugins";

const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  plugins : [
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      async sendVerificationOTP({email , otp , type}) {
        if(type === "email-verification") {
          //email sending logic comes here
        }
      },
    })
  ],
});
