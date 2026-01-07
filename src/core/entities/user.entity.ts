import { UserRole } from '../value-objects/user-role';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly name: string,
    public readonly role: UserRole,
    public readonly emailVerified: boolean,
    public readonly emailVerificationToken: string | null,
    public readonly twoFactorCode: string | null,
    public readonly twoFactorCodeExpiresAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(
    id: string,
    email: string,
    passwordHash: string,
    name: string,
    emailVerificationToken: string,
  ): User {
    const now = new Date();
    return new User(
      id,
      email,
      passwordHash,
      name,
      UserRole.CLASSIC,
      false,
      emailVerificationToken,
      null,
      null,
      now,
      now,
    );
  }

  verifyEmail(): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.name,
      this.role,
      true,
      null,
      this.twoFactorCode,
      this.twoFactorCodeExpiresAt,
      this.createdAt,
      new Date(),
    );
  }

  setTwoFactorCode(code: string, expiresAt: Date): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.name,
      this.role,
      this.emailVerified,
      this.emailVerificationToken,
      code,
      expiresAt,
      this.createdAt,
      new Date(),
    );
  }

  clearTwoFactorCode(): User {
    return new User(
      this.id,
      this.email,
      this.passwordHash,
      this.name,
      this.role,
      this.emailVerified,
      this.emailVerificationToken,
      null,
      null,
      this.createdAt,
      new Date(),
    );
  }

  isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }
}
