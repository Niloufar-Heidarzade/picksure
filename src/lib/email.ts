import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";

// mailersend client
const mailersend = new MailerSend({
  apiKey: process.env.MAILERSEND_API_KEY!,
});

// email sending utility function
export async function sendVerificationEmail(email: string, otp: string) {
  const sentFrom = new Sender(
    "hello@	test-ywj2lpnmqxmg7oqz.mlsender.net",
    "PickSure",
  );
  const recipients = [new Recipient(email, "PickSure User")];
  const emailParams = new EmailParams()
    .setFrom(sentFrom)
    .setTo(recipients)
    .setSubject("Verify your PickSure email").setHtml(`
    <h2>Welcome to PickSure</h2>
    <p>your verification code is :</p>
    <p>${otp}</p>
    <p>this code expires in 5 minutes</p>
    `);
  await mailersend.email.send(emailParams);
}
