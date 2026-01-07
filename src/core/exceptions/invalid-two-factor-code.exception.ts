export class InvalidTwoFactorCodeException extends Error {
  constructor() {
    super('Invalid or expired two-factor code');
    this.name = 'InvalidTwoFactorCodeException';
  }
}
