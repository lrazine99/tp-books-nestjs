import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../core/value-objects/user-role';

export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
