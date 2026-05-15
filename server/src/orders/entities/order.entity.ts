import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  HasMany,
  BelongsTo,
} from 'sequelize-typescript';

import { User } from 'src/users/entities/user.entity';
import { OrderItem } from './order-item.entity';

@Table({
  tableName: 'orders',
  paranoid: true,
})
export class Order extends Model<Order> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  user_id!: string;

  @BelongsTo(() => User)
  user!: User;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  total_amount!: number;

  @Column({
    type: DataType.ENUM('pending', 'confirmed', 'cancelled', 'delivered'),
    defaultValue: 'pending',
  })
  status!: string;

  @HasMany(() => OrderItem)
  items!: OrderItem[];
}
