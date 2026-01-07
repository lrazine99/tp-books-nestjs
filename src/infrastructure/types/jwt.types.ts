import { JwtPayload } from '../strategies/jwt.strategy';

export interface JwtServiceInterface {
  sign(payload: JwtPayload): string;
}
