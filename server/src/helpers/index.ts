import { User } from 'src/users/entities/user.entity';
import { IUser } from 'src/users/interfaces/user.interface';

export function sanitizeUser(data: User): IUser {
  const { id, name, email, role, avatar, phone, is_email_verified } = data;
  return { id, name, email, role, avatar, phone, is_email_verified };
}

/* export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
} */
