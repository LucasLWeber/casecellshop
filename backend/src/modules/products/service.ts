import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from './repository';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  listAll() {
    return this.productRepository.listAll();
  }

  listBySku(sku: string) {
    const product = this.productRepository.listBySku(sku);
    if (!product) throw new NotFoundException(`SKU ${sku} não encontrado.`);
    return product;
  }
}
