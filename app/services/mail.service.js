
const nodemailer = require('nodemailer');

class MailService {

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: Number(process.env.EMAIL_PORT),
            secure: Number(process.env.EMAIL_PORT) === 465,

            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS.replace(/\s/g, '')
            }
        });
    }

    // VERIFY EMAIL CONNECTION
    async verifyConnection() {
        try {
            await this.transporter.verify();

            console.log('Gmail SMTP Connected Successfully');

            return true;

        } catch (error) {
            console.log('Gmail SMTP Error:', error.message);

            return false;
        }
    }

    // SEND EMAIL
    async sendMail(to, subject, html) {
        try {
            const info = await this.transporter.sendMail({
                from: process.env.EMAIL_FROM,
                to,
                subject,
                html
            });

            console.log('Email sent successfully:', info.messageId);

            return info;

        } catch (error) {
            console.log('Email sending failed:', error.message);

            throw error;
        }
    }

    // SEND PASSWORD RESET EMAIL
    async sendResetPasswordEmail(email, resetLink) {

        const html = `
            <div style="font-family: Arial; padding: 20px;">

                <h2>Password Reset Request</h2>

                <p>You requested to reset your password.</p>

                <p>Click the button below to reset your password.</p>

                <a href="${resetLink}"
                   style="
                   display: inline-block;
                   padding: 12px 20px;
                   background: #2563eb;
                   color: white;
                   text-decoration: none;
                   border-radius: 5px;
                   ">
                   Reset Password
                </a>

                <p>This reset link expires in 10 minutes.</p>

                <p>If you did not request this, ignore this email.</p>

            </div>
        `;

        return this.sendMail(
            email,
            'Password Reset Request',
            html
        );
    }
}

module.exports = new MailService();
