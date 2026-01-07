/**
 * Script pour créer un utilisateur admin
 * Usage: npx ts-node scripts/create-admin.ts admin@example.com "Admin User" "password123"
 */

import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { UserRepository } from '../src/infrastructure/repositories/user.repository';
import { USER_REPOSITORY_TOKEN } from '../src/application/ports/tokens';
import { User } from '../src/core/entities/user.entity';
import { UserRole } from '../src/core/value-objects/user-role';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';

async function createAdmin() {
  const email = process.argv[2];
  const name = process.argv[3];
  const password = process.argv[4];

  if (!email || !name || !password) {
    console.error('Usage: npx ts-node scripts/create-admin.ts <email> <name> <password>');
    process.exit(1);
  }

  const app = await NestFactory.createApplicationContext(AppModule);
  const userRepository = app.get<UserRepository>(USER_REPOSITORY_TOKEN);

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      console.log(`User with email ${email} already exists.`);
      console.log('To make this user an admin, update the database:');
      console.log(`UPDATE users SET role = 'admin' WHERE email = '${email}';`);
      process.exit(0);
    }

    // Créer l'utilisateur admin
    const passwordHash = await bcrypt.hash(password, 10);
    const user = User.create(
      randomUUID(),
      email,
      passwordHash,
      name,
      randomUUID(), // emailVerificationToken
    );

    // Marquer comme admin et email vérifié
    const adminUser = new User(
      user.id,
      user.email,
      user.passwordHash,
      user.name,
      UserRole.ADMIN,
      true, // emailVerified
      null, // emailVerificationToken
      null, // twoFactorCode
      null, // twoFactorCodeExpiresAt
      user.createdAt,
      new Date(),
    );

    await userRepository.save(adminUser);

    console.log(`✅ Admin user created successfully!`);
    console.log(`Email: ${email}`);
    console.log(`Name: ${name}`);
    console.log(`Role: admin`);
    console.log(`Email verified: true`);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  } finally {
    await app.close();
  }
}

createAdmin();
