import { Module } from '@nestjs/common';
import { CheckoutController } from './controller';
import { CheckoutService } from './service';

@Module({
  imports: [],
  controllers: [CheckoutController],
  providers: [CheckoutService],
})
export class CheckoutModule {}
