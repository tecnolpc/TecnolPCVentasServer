import { emailConfig } from "../config";
import { renderPasswordResetEmail, renderPasswordResetEmailText, renderVerificationEmail, renderVerificationEmailText } from "../templates";
import { PasswordResetEmailData, VerificationEmailData } from "../types/email.types";
import { EmailService } from "./Email.service";

const appName = process.env.APP_NAME;

export class AuthEmailService {
    static async sendVerificationEmail(data: VerificationEmailData) {
        await EmailService.send({
            from: emailConfig.from.verification,
            to: data.email,
            subject: `${appName} - Confirma tu cuenta`,
            text: renderVerificationEmailText(data),
            html: renderVerificationEmail(data)
        })
    }

    static async sendPasswordResetToken(data: PasswordResetEmailData) {
        await EmailService.send({
            from: emailConfig.from.passwordReset,
            to: data.email,
            subject: `${appName} - Restablece tu password `,
            text: renderPasswordResetEmailText(data),
            html: renderPasswordResetEmail(data)
        })
    }
}