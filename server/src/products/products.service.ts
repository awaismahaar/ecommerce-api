import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { CreationAttributes } from 'sequelize';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product)
    private productModel: typeof Product,
  ) {}

  async create(dto: CreateProductDto) {
    return this.productModel.create(dto as CreationAttributes<Product>);
  }

  async findAll() {
    return this.productModel.findAll({
      include: { all: true },
    });
  }

  async findOne(id: string) {
    const product = await this.productModel.findByPk(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.productModel.update(dto, {
      where: { id },
    });

    return this.findOne(id);
  }

  async remove(id: string) {
    return this.productModel.destroy({
      where: { id },
    });
  }
}
