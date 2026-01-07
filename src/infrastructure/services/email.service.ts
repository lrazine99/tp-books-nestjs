import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { IEmailService } from '../../core/interfaces/email.service.interface';

@Injectable()
export class EmailService implements IEmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAILDEV_HOST', 'localhost'),
      port: this.configService.get<number>('MAILDEV_SMTP_PORT', 1025),
      secure: false,
      auth: {
        user: this.configService.get<string>('MAILDEV_USER', 'maildev'),
        pass: this.configService.get<string>('MAILDEV_PASS', 'maildev'),
      },
    });
  }

  async sendVerificationEmail(email: string, token: string): Promise<void> {
    const appUrl = this.configService.get<string>('APP_URL', 'http://localhost:3000');
    const verificationUrl = `${appUrl}/auth/verify-email?token=${token}`;

    const mailOptions = {
      from: 'noreply@bookmanagement.com',
      to: email,
      subject: 'Vérification de votre email',
      html: `
        <h1>Bienvenue !</h1>
        <p>Merci de vous être inscrit. Veuillez cliquer sur le lien ci-dessous pour vérifier votre email :</p>
        <p><a href="${verificationUrl}">${verificationUrl}</a></p>
        <p>Ou utilisez ce token : <strong>${token}</strong></p>
        <p>Ce lien expire dans 24 heures.</p>
      `,
      text: `
        Bienvenue !
        Merci de vous être inscrit. Veuillez cliquer sur le lien ci-dessous pour vérifier votre email :
        ${verificationUrl}
        Ou utilisez ce token : ${token}
        Ce lien expire dans 24 heures.
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      this.logger.log(`Verification email sent to ${email}`);
      this.logger.log(`View in MailDev: http://localhost:${this.configService.get<number>('MAILDEV_PORT', 1080)}`);
    } catch (error) {
      this.logger.error(`Failed to send verification email to ${email}`, error);
      throw error;
    }
  }

  async sendTwoFactorCode(email: string, code: string): Promise<void> {
    const mailOptions = {
      from: 'noreply@bookmanagement.com',
      to: email,
      subject: 'Code de vérification à 2 facteurs',
      html: `
        <h1>Code de vérification</h1>
        <p>Votre code de vérification à 2 facteurs est :</p>
        <h2 style="font-size: 32px; letter-spacing: 5px; color: #007bff;">${code}</h2>
        <p>Ce code expire dans 10 minutes.</p>
        <p>Si vous n'avez pas demandé ce code, ignorez cet email.</p>
      `,
      text: `
        Code de vérification
        Votre code de vérification à 2 facteurs est : ${code}
        Ce code expire dans 10 minutes.
        Si vous n'avez pas demandé ce code, ignorez cet email.
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      this.logger.log(`Two-factor code sent to ${email}`);
      this.logger.log(`View in MailDev: http://localhost:${this.configService.get<number>('MAILDEV_PORT', 1080)}`);
    } catch (error) {
      this.logger.error(`Failed to send 2FA code to ${email}`, error);
      throw error;
    }
  }
}
