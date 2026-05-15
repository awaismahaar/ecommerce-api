import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { CreationAttributes } from 'sequelize';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category)
    private categoryModel: typeof Category,
  ) {}

  async create(dto: CreateCategoryDto) {
    return this.categoryModel.create(dto as CreationAttributes<Category>);
  }

  async findAll() {
    return this.categoryModel.findAll({
      include: { all: true },
    });
  }

  async findOne(id: string) {
    const category = await this.categoryModel.findByPk(id);

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.categoryModel.update(dto, {
      where: { id },
    });

    return this.findOne(id);
  }

  async remove(id: string) {
    return this.categoryModel.destroy({
      where: { id },
    });
  }
}
