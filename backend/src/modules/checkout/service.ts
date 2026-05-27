import { BadRequestException, Injectable } from '@nestjs/common';
import { CheckoutDto } from './dto';
import { ProductService } from '../products/service';
import { formatCents } from 'src/shared/utils';
import { randomInt } from 'crypto';
import { Checkout } from './types';

@Injectable()
export class CheckoutService {
  constructor(private readonly productService: ProductService) {}

  create(body: CheckoutDto[]): Checkout {
    const checkoutItems = body.map((item) => {
      const product = this.productService.listBySku(item.sku);

      this.validateQuantity(
        product.sku,
        product.quantity_in_stock,
        item.quantity,
      );

      return {
        product,
        quantity: item.quantity,
        subtotal: product.unit_price * item.quantity,
      };
    });

    const totalInCents = checkoutItems.reduce(
      (acc, curr) => acc + curr.subtotal,
      0,
    );

    return {
      items: checkoutItems.map((item) => item.product),
      total: formatCents(totalInCents),
      order: this.generateRandomOrderNumber(),
    };
  }

  private validateQuantity(sku: string, inStock: number, incoming: number) {
    if (incoming <= 0)
      throw new BadRequestException(
        `A quantidade informada para o SKU ${sku} deve ser maior que zero.`,
      );

    if (inStock === 0)
      throw new BadRequestException(`SKU ${sku} está sem estoque.`);

    if (incoming > inStock)
      throw new BadRequestException(
        `SKU ${sku} não possui estoque suficiente para completar o checkout.`,
      );
  }

  private generateRandomOrderNumber() {
    return Array.from({ length: 8 }, () => randomInt(0, 10)).join('');
  }
}
