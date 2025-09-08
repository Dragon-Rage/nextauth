import User from '@/models/userModel';
import nodemailer from 'nodemailer';
import bcryptjs from 'bcryptjs';

interface SendEmailParams {
  email: string;
  emailType: 'VERIFY' | 'RESET';
  userId: string;
}

export const sendEmail = async({email, emailType, userId}: SendEmailParams)=>{
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(),10)

    if(emailType === "VERIFY"){
      await User.findByIdAndUpdate(userId, {verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000}) //1hr
    } else if(emailType === "RESET"){
      await User.findByIdAndUpdate(userId, {forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry: Date.now() + 3600000}) //1hr

    }


    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER!,
        pass: process.env.MAILTRAP_PASS!
      }
    });


      const mailOptions = { //object
      from: 'ayman@ayman.ai',
      to: email,
      subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      //text: "Hello world?", // plain‑text body
      html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}"> Here</a> to 
      ${emailType === "VERIFY" ? "verify your email" : "reset your password"} or copy paste the link 
      below in your browser.<br>${process.env.DOMAIN}/verifyemail?token=${hashedToken}</p>`,
    }

    await transport.sendMail(mailOptions)

  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error('An unknown error occurred while sending email');
  }
}