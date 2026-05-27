import { Injectable } from '@nestjs/common';
import DatabaseJson from '../../infraestructure/database.json';
import { Product, ProductDatabase } from './types';
import { ProductMapper } from './mapper';

type DatabaseSchema = {
  products: ProductDatabase[];
};

@Injectable()
export class ProductRepository {
  private readonly db = DatabaseJson as DatabaseSchema;

  listAll(): Product[] {
    return this.db.products.map(ProductMapper.toDomain);
  }

  listBySku(sku: string): Product | null {
    const product = this.db.products.find((product) => product.sku === sku);

    if (!product) {
      return null;
    }

    return ProductMapper.toDomain(product);
  }
}
