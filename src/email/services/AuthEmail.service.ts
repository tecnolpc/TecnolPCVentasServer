import { emailConfig } from "../config";
import { renderPasswordResetEmail, renderPasswordResetEmailText, renderVerificationEmail, renderVerificationEmailText } from "../templates";
import { PasswordResetEmailData, VerificationEmailData } from "../types/email.types";
import { EmailService } from "./Email.service";

const APP_NAME = process.env.APP_NAME;

export class AuthEmailService {
    static async sendVerificationEmail(data: VerificationEmailData) {
        await EmailService.send({
            from: emailConfig.from.verification,
            to: data.email,
            subject: `${APP_NAME} - Confirma tu cuenta`,
            text: renderVerificationEmailText(data),
            html: renderVerificationEmail(data)
        })
    }

    static async sendPasswordResetToken(data: PasswordResetEmailData) {
        await EmailService.send({
            from: emailConfig.from.passwordReset,
            to: data.email,
            subject: `${APP_NAME} - Restablece tu password `,
            text: renderPasswordResetEmailText(data),
            html: renderPasswordResetEmail(data)
        })
    }
}