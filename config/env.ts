import 'dotenv/config';

export const env = {
  salesforce: {
    loginUrl:
      process.env.SALESFORCE_LOGIN_URL ??
      'https://login.salesforce.com',

    signupUrl:
      process.env.SALESFORCE_SIGNUP_URL ??
      'https://developer.salesforce.com/signup',

    username: process.env.SALESFORCE_USERNAME ?? '',
    password: process.env.SALESFORCE_PASSWORD ?? ''
  },

  email: {
    host: process.env.IMAP_HOST ?? '',
    port: Number(process.env.IMAP_PORT ?? 993),
    user: process.env.IMAP_USER ?? '',
    password: process.env.IMAP_PASSWORD ?? ''
  }
};