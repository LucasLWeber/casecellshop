import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './service';

@Controller('/products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async listAll() {
    return this.productService.listAll();
  }

  @Get(':sku')
  async listBySku(@Param('sku') sku: string) {
    return this.productService.listBySku(sku);
  }
}
