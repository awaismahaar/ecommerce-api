import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
} from 'sequelize-typescript';
import { Role } from '../interfaces/user.interface';

@Table({
  tableName: 'users',
  paranoid: true, // enables deletedAt (soft delete)
})
export class User extends Model<User> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password!: string;

  @Column({
    type: DataType.ENUM('user', 'admin'),
    defaultValue: 'user',
    allowNull: false,
  })
  role!: Role;

  @Column({
    type: DataType.STRING,
  })
  phone?: string;

  @Column(DataType.TEXT)
  avatar?: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  is_email_verified!: boolean;

  @Column({ type: DataType.TEXT, allowNull: true })
  refresh_token!: string | null;

  @Column
  last_login!: Date;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;

  @DeletedAt
  deleted_at!: Date;
}
