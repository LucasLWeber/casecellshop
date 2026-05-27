import { Module } from '@nestjs/common';
import { ProductController } from './controller';
import { ProductService } from './service';
import { ProductRepository } from './repository';

@Module({
  imports: [],
  controllers: [ProductController],
  providers: [ProductService, ProductRepository],
  exports: [ProductService],
})
export class ProductModule {}
