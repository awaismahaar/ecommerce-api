import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Category } from 'src/categories/entities/category.entity';

@Table({
  tableName: 'products',
  paranoid: true,
})
export class Product extends Model<Product> {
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
  title!: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  slug!: string;

  @Column(DataType.TEXT)
  description!: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  price!: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
  })
  stock!: number;

  @Column(DataType.ARRAY(DataType.STRING))
  images!: string[];

  @ForeignKey(() => Category)
  @Column(DataType.UUID)
  category_id!: string;

  @BelongsTo(() => Category)
  category!: Category;
}
