const appName = process.env.APP_NAME;
const appEmail = process.env.APP_EMAIL;

export const emailConfig = {
  from: {
    verification: `${appName} <${appEmail}>`,
    passwordReset: `${appName} <admin@tecnolpc.com>`,
    default: `${appName} <noreply@tecnolpc.com>`
  },
  tokenExpiration: '15 min'
} as const