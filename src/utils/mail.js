import Mailgen from "mailgen";
import nodemailer from "nodemailer"

const sendEmail=async (options)=>{
  const mailGenerator=new Mailgen({
      theme:"default",
      product:{
        name: "Project Management",
        link: "https://projmanagement.com"
      }
  })

  const emailText=mailGenerator.generatePlaintext(options.mailgenContent)
  const emailHTML=mailGenerator.generate(options.mailgenContent)

  console.log("SMTP Host:", process.env.MAILTRAP_SMTP_HOST);
console.log("SMTP Port:", process.env.MAILTRAP_SMTP_PORT);

  const transporter=nodemailer.createTransport({
    host:process.env.MAILTRAP_SMTP_HOST,
    port:process.env.MAILTRAP_SMTP_PORT,
    auth:{
      user: process.env.MAILTRAP_SMTP_USER,
      pass:process.env.MAILTRAP_SMTP_PASS,
    }
  })

  const mail={
    from: "mail.projmanagement@gmail.com",
    to: options.email,
    subject:options.subject,
    text: emailText,
    html: emailHTML
  }

  try{
    await transporter.sendMail(mail)
  }catch(err){
    console.error(err);
    console.error("Failed to send email");
    process.exit(1);
  }


}
const emailVerificationMail=(username,verificationURL)=>{
  return{
    body: {
      name: username,
      intro: "Welcome! Excited to have you on board",
      action: {
          instructions: 'To verify your email, click this button',
          button: {
              color: '#22BC66',
              text: 'Verify your email',
              link: verificationURL
          }
      },
      outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
  
    }
  }
}

const passwordResetMail=(username,passwordResetURL)=>{
  return{
    body: {
      name: username,
      intro: "You have received this email because a password reset request for your account was received.",
      action: {
          instructions: 'To reset password, click this button',
          button: {
              color: '#22BC66',
              text: 'Reset password',
              link: passwordResetURL
          }
      },
      outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
  
    }
  }
}

export {emailVerificationMail,passwordResetMail,sendEmail}