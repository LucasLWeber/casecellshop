import { Module } from '@nestjs/common';
import { CheckoutModule } from './modules/checkout/module';
import { ProductModule } from './modules/products/module';

@Module({
  imports: [CheckoutModule, ProductModule],
})
export class AppModule {}
