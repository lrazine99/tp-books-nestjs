export class EmailNotVerifiedException extends Error {
  constructor() {
    super('Email not verified');
    this.name = 'EmailNotVerifiedException';
  }
}
