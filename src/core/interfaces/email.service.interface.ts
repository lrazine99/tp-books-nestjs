export interface IEmailService {
  sendVerificationEmail(email: string, token: string): Promise<void>;
  sendTwoFactorCode(email: string, code: string): Promise<void>;
}
