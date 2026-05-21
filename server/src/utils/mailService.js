const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

// Nodemailer setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "saif.khan@neuralnexuslab.com",
    pass: process.env.APP_PASSWORD,
  },
});

const mailService = {
  // Forget Password Email
  // async forgetPasswordMail(toEmail, username, templatePath, resetLink) {
  //   let template = fs.readFileSync(templatePath, "utf8");
  //   template = template.replace(/{{username}}/g, username);
  //   template = template.replace(/{{resetLink}}/g, resetLink);

  //   const mailOptions = {
  //     from: '"Ababeel Support" <yourgmail@example.com>',
  //     to: toEmail,
  //     subject: "Reset Your Password - Ababeel",
  //     html: template,
  //   };

  //   try {
  //     await transporter.sendMail(mailOptions);
  //     console.log("Reset password email sent to:", toEmail);
  //   } catch (err) {
  //     console.error("Error sending reset email:", err.message);
  //     throw new Error("Failed to send reset email");
  //   }
  // },

  async forgetPasswordMail(toEmail, username, templatePath, resetLink) {
    try {
      // Read template
      let template = fs.readFileSync(templatePath, "utf8");

      // Defensive username
      const safeUsername = username
        ? String(username)
        : toEmail
        ? toEmail.split("@")[0]
        : "User";

      // Replace placeholders
      const html = template
        .replace(/{{username}}/g, safeUsername)
        .replace(/{{resetLink}}/g, resetLink)
        .replace(/{{supportEmail}}/g, "support@ababeelbuilders.com") // optionally
        .replace(/{{year}}/g, new Date().getFullYear());

      // Mail options (inline CID logo)
      const mailOptions = {
        from: '"Ababeel Support" <no-reply@ababeelbuilders.com>',
        to: toEmail,
        subject: "Reset Your Password - Ababeel",
        html,
        attachments: [
          {
            filename: "ababeel-logo.png",
            path: path.join(__dirname, "LogoSvg.png"), // adjust if logo is elsewhere
            cid: "logo", // referenced as <img src="cid:logo" />
          },
        ],
      };

      // Optional debug to check logo path
      console.log("Logo path:", path.join(__dirname, "LogoSvg.png"));

      await transporter.sendMail(mailOptions);
      console.log("Reset password email sent to:", toEmail);
    } catch (err) {
      console.error("Error sending reset email:", err);
      throw new Error("Failed to send reset email");
    }
  },
  
  // Reply to User Query Email
  async replyToQueryMail(toEmail, subject, query, reply) {
    const templatePath = path.join(__dirname, "./templates/replyTemplate.html");

    let template = fs.readFileSync(templatePath, "utf8");
    template = template
      .replace(/{{query}}/g, query)
      .replace(/{{reply}}/g, reply);

    const mailOptions = {
      from: '"Ababeel Support" <yourgmail@example.com>',
      to: toEmail,
      subject,
      html: template,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log("Reply sent to:", toEmail);
    } catch (err) {
      console.error("Error sending reply:", err.message);
      throw new Error("Failed to send reply email");
    }
  },

  // Send query detail pdf via email
  async sendQueryPDFMail(toEmail, subject, pdfBuffer, queryId) {
    const mailOptions = {
      from: '"Ababeel Support" <Ababeelgmail@example.com>',
      to: toEmail,
      subject: subject || `Query #${queryId} Details`,
      text: "Please find the attached query details PDF.",
      attachments: [
        {
          filename: `query_${queryId}.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`Query PDF email sent to: ${toEmail}`);
    } catch (err) {
      console.error("Error sending PDF email:", err.message);
      throw new Error("Failed to send PDF email");
    }
  },

  // Send Staff Password Email
  async sendStaffPasswordEmail(to, name, templatePath, plainPassword) {
    try {
      let template = fs.readFileSync(templatePath, "utf8");
      const html = template
        .replace(/{{email}}/g, to)
        .replace(/{{name}}/g, name)
        .replace(/{{password}}/g, plainPassword);

      const mailOptions = {
        from: '"Ababeel Admin" <saif.khan@neuralnexuslab.com>',
        to,
        subject: "Your Staff Account Credentials",
        html,
        attachments: [
          {
            filename: "LogoSvg.png",
            path: path.join(__dirname, "LogoSvg.png"),
            cid: "logo",
          },
        ],
      };
      // i want to log the path to check
      console.log(path.join(__dirname, "LogoSvg.png"));

      await transporter.sendMail(mailOptions);
      console.log("Staff password email sent to:", to);
    } catch (error) {
      console.error("Error sending staff password email:", error);
      throw error;
    }
  },

  async sendOtpMail(toEmail, name, otp) {
    const templatePath = path.join(__dirname, "./templates/otpTemplate.html"); // Assuming this template exists

    let htmlContent;
    try {
      // Load and replace placeholders in an HTML template
      let template = fs.readFileSync(templatePath, "utf8");
      htmlContent = template
        .replace(/{{name}}/g, name)
        .replace(/{{otp}}/g, otp);
    } catch (e) {
      // Fallback to simple text email if template is not found
      console.warn(
        "OTP HTML template not found. Falling back to plain text email."
      );
      htmlContent = `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <p>Hello ${name},</p>
            <p>Thank you for signing up with Ababeel. Please use the following code to verify your account:</p>
            <h2 style="color: #7065F0; background-color: #f4f4f4; padding: 10px; border-radius: 4px; text-align: center;">${otp}</h2>
            <p>This code is valid for 5 minutes.</p>
            <p>If you did not request this, please ignore this email.</p>
            <p>Best Regards,<br>The Ababeel Team</p>
        </div>
      `;
    }

    const mailOptions = {
      from: '"Ababeel Verification" <saif.khan@neuralnexuslab.com>',
      to: toEmail,
      subject: "Verify Your Ababeel Account - Your OTP Code",
      html: htmlContent,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`OTP email sent successfully to: ${toEmail}`);
    } catch (err) {
      console.error("Error sending OTP email:", err.message);
      throw new Error("Failed to send OTP email");
    }
  },
};

module.exports = mailService;
