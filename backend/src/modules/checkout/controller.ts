import { Body, Controller, Post } from '@nestjs/common';
import { CheckoutDto } from './dto';
import { CheckoutService } from './service';

@Controller('/checkout')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post()
  async create(@Body() body: CheckoutDto[]) {
    return this.checkoutService.create(body);
  }
}
