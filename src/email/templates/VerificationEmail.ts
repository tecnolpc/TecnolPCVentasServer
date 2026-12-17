import { VerificationEmailData } from "../types/email.types";
import { emailConfig } from "../config";

const APP_NAME = process.env.APP_NAME;
const FRONTEND_URL = process.env.FRONTEND_URL;
const CONFIRM_ACCOUNT_URL = process.env.CONFIRM_ACCOUNT_URL;
const VERIFICATION_URL = `${FRONTEND_URL}${CONFIRM_ACCOUNT_URL}`;

export function renderVerificationEmail(data: VerificationEmailData): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Confirma tu Cuenta</title> 
      </head>
      <body>
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1>Bienvenido a ${APP_NAME}</h1>
          <p>Hola <strong>${data.name}</strong>,</p>
          <p>Has creado tu cuenta en ${APP_NAME}. Ya está casi todo listo, solo debes confirmar tu cuenta.</p>
          
          <div style="margin: 30px 0;">
            <a 
              href="${VERIFICATION_URL ?? data.url}" 
              style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;"
            >
              Ir a confirmar cuenta
            </a>
          </div>
          <p>
           Código de verificación: <strong> ${data.token} </strong>
          </p>
          <p style="color: #666; font-size: 14px;">
            Este enlace es válido por ${emailConfig.tokenExpiration}.
          </p>
          
          <p style="color: #999; font-size: 12px; margin-top: 40px;">
            Si no creaste esta cuenta, ignorar este email.
          </p>
        </div>
      </body>
    </html>
  `;
}

export function renderVerificationEmailText(
  data: VerificationEmailData,
): string {
  return `
    Hola ${data.name},
    
    Has creado tu cuenta en ${APP_NAME}. Para confirmar tu cuenta, visita el siguiente enlace:
    
    ${CONFIRM_ACCOUNT_URL ?? data.url}
    
    Este enlace es válido por ${emailConfig.tokenExpiration}.
  `;
}
