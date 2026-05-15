import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';

import { OrdersService } from './orders.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import type { ICurrentUser } from 'src/users/interfaces/user.interface';

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  // USER - create order
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@CurrentUser() user: ICurrentUser, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(user.userId, dto);
  }

  // USER - own orders
  @UseGuards(JwtAuthGuard)
  @Get('my')
  getMyOrders(@CurrentUser() user: ICurrentUser) {
    return this.ordersService.findUserOrders(user.userId);
  }

  // ADMIN - all orders
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  findAll() {
    return this.ordersService.findAll();
  }
}
