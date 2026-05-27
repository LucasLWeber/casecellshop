import { Module } from '@nestjs/common';
import { CheckoutController } from './controller';
import { CheckoutService } from './service';
import { ProductModule } from '../products/module';

@Module({
  imports: [ProductModule],
  controllers: [CheckoutController],
  providers: [CheckoutService],
})
export class CheckoutModule {}
