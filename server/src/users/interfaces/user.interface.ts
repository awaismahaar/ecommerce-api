export interface IUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone: string | undefined | null;
  avatar: string | undefined | null;
  is_email_verified: boolean;
}

export enum Role {
  USER = 'user',
  ADMIN = 'admin',
}

export type PayloadJWT = {
  sub: string;
  email: string;
  role: Role;
};
export interface ICurrentUser {
  userId: string;
  email: string;
  role: Role;
}
