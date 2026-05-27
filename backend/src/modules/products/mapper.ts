import { formatCents } from 'src/shared/utils';
import { Product, ProductDatabase } from './types';

export class ProductMapper {
  static toDomain(data: ProductDatabase): Product {
    return {
      ...data,
      formated_unit_price: formatCents(data.unit_price),
      created_at: new Date(data.created_at),
      updated_at: data.updated_at ? new Date(data.updated_at) : null,
      deleted_at: data.deleted_at ? new Date(data.deleted_at) : null,
    };
  }
}
