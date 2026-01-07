export class UserNotFoundException extends Error {
  constructor(public readonly userId?: string) {
    super(userId ? `User with id ${userId} not found` : 'User not found');
    this.name = 'UserNotFoundException';
  }
}
