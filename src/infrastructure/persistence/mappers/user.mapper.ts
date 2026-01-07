import { User } from '../../../core/entities/user.entity';
import { UserEntity } from '../entities/user.entity';

export class UserMapper {
  static toDomain(entity: UserEntity): User {
    return new User(
      entity.id,
      entity.email,
      entity.passwordHash,
      entity.name,
      entity.role,
      entity.emailVerified,
      entity.emailVerificationToken,
      entity.twoFactorCode,
      entity.twoFactorCodeExpiresAt,
      entity.createdAt,
      entity.updatedAt,
    );
  }

  static toPersistence(user: User): UserEntity {
    const entity = new UserEntity();
    entity.id = user.id;
    entity.email = user.email;
    entity.passwordHash = user.passwordHash;
    entity.name = user.name;
    entity.role = user.role;
    entity.emailVerified = user.emailVerified;
    entity.emailVerificationToken = user.emailVerificationToken;
    entity.twoFactorCode = user.twoFactorCode;
    entity.twoFactorCodeExpiresAt = user.twoFactorCodeExpiresAt;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    return entity;
  }
}
