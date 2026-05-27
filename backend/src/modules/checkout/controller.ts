import { Controller, Get, Param, Post } from '@nestjs/common';

@Controller('/checkout')
export class CheckoutController {
  @Get()
  async listAll() {
    return 'all';
  }

  @Get(':sku')
  async listBySku(@Param('sku') sku: string) {
    return sku;
  }

  @Post()
  async create() {
    return 'teste';
  }
}
