import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { CreationAttributes } from 'sequelize';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from 'src/products/entities/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { Category } from 'src/categories/entities/category.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order)
    private orderModel: typeof Order,

    @InjectModel(OrderItem)
    private orderItemModel: typeof OrderItem,

    @InjectModel(Product)
    private productModel: typeof Product,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    let total = 0;

    // 1. Validate products + calculate price
    const itemsWithPrice = await Promise.all(
      dto.items.map(async (item) => {
        const product = await this.productModel.findByPk(item.product_id, {
          raw: true,
        });

        if (!product) {
          throw new BadRequestException('Product not found');
        }

        const price = product.price * item.quantity;
        total += price;

        return {
          product_id: item.product_id,
          quantity: item.quantity,
          price: product.price,
        };
      }),
    );

    // 2. Create order
    const order = await this.orderModel.create({
      user_id: userId,
      total_amount: total,
      status: 'pending',
    } as CreationAttributes<Order>);

    // 3. Create order items
    for (const item of itemsWithPrice) {
      await this.orderItemModel.create({
        order_id: order.id,
        ...item,
      } as CreationAttributes<OrderItem>);
    }

    return order;
  }

  async findUserOrders(userId: string) {
    return this.orderModel.findAll({
      where: { user_id: userId },

      include: [
        {
          model: OrderItem,

          include: [
            {
              model: Product,
              attributes: ['title'],
              include: [{ model: Category, attributes: ['name'] }],
            },
          ],
        },
      ],

      order: [['createdAt', 'DESC']],
    });
  }

  async findAll() {
    return this.orderModel.findAll({
      include: [
        {
          model: OrderItem,

          include: [
            {
              model: Product,
            },
          ],
        },
      ],

      order: [['createdAt', 'DESC']],
    });
  }
}
