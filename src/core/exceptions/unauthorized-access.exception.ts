export class UnauthorizedAccessException extends Error {
  constructor() {
    super('Unauthorized access to this resource');
    this.name = 'UnauthorizedAccessException';
  }
}
