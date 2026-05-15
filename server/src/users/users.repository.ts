import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { CreationAttributes } from 'sequelize';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async create(data: CreateUserDto) {
    return this.userModel.create(data as CreationAttributes<User>);
  }

  async findAll() {
    return this.userModel.findAll({
      attributes: { exclude: ['password'] },
    });
  }

  async findById(id: string) {
    return this.userModel.findByPk(id, {
      attributes: { exclude: ['password'] },
    });
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ where: { email } });
  }

  async update(id: string, data: UpdateUserDto) {
    await this.userModel.update(data, { where: { id } });
    return this.findById(id);
  }

  async delete(id: string) {
    return this.userModel.destroy({ where: { id } });
  }

  async updateRefreshToken(id: string, refreshToken: string | null) {
    return this.userModel.update(
      { refresh_token: refreshToken },
      { where: { id: id } },
    );
  }

  async updateLastLogin(userId: string) {
    return this.userModel.update(
      {
        last_login: new Date(),
      },
      {
        where: { id: userId },
      },
    );
  }
}
