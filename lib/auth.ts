import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins"
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { resend } from "./resend";
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    socialProviders: {
        github: {
            clientId: env.AUTH_GITHUB_CLIENT_ID,
            clientSecret: env.AUTH_GITHUB_CLIENT_SECRET,
        },
    },
    plugins: [
        emailOTP({
            async sendVerificationOTP({email, otp}) {
                // send the OTP to the user's email address using your preferred email service
                await resend.emails.send({
                    from: 'Shilpaveda LMS <onboarding@resend.dev>',
                    to: [email],
                    subject: 'Shilpaveda LMS - Verification OTP',
                    // react: EmailTemplate({ firstName: 'John' }), // you can also use a React component as the email body
                    html: `<p>Your OTP is: <strong>${otp}</strong></p>`, // or a simple HTML string
                });
            },
        })
    ]
});