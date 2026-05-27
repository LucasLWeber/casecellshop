import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CheckoutService } from '../src/modules/checkout/service';
import { ProductService } from '../src/modules/products/service';
import { CheckoutDto } from '../src/modules/checkout/dto';
import { Product } from '../src/modules/products/types';

const mockProducts: Record<string, Product> = {
  ABC123: {
    id: '1',
    sku: 'ABC123',
    name: 'IPhone 16e fosco',
    description: 'Capinha para IPhone16e com suporte a carregação via indução.',
    quantity_in_stock: 100,
    color: 'gray',
    unit_price: 5000,
    formated_unit_price: 'R$ 50,00',
    image_url: '/assets/ABC123.webp',
    created_at: new Date('2022-12-20T00:00:00'),
    updated_at: null,
    deleted_at: null,
  },
  JKL012: {
    id: '4',
    sku: 'JKL012',
    name: 'IPhone 16e cinza',
    description: 'Capinha para IPhone 16e com detalhes pretos e vermelho',
    quantity_in_stock: 30,
    color: 'gray',
    unit_price: 2500,
    formated_unit_price: 'R$ 25,00',
    image_url: '/assets/JKL012.webp',
    created_at: new Date('2022-12-20T00:00:00'),
    updated_at: null,
    deleted_at: null,
  },
};

describe('CheckoutService', () => {
  let service: CheckoutService;
  let productService: ProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CheckoutService,
        {
          provide: ProductService,
          useValue: {
            listBySku: jest.fn().mockImplementation((sku: string) => {
              const product = mockProducts[sku];
              if (!product)
                throw new NotFoundException(`SKU ${sku} não encontrado.`);
              return product;
            }),
          },
        },
      ],
    }).compile();

    service = module.get<CheckoutService>(CheckoutService);
    productService = module.get<ProductService>(ProductService);
  });

  describe('create', () => {
    it('deve retornar número do pedido ao finalizar o checkout com sucesso', () => {
      const items: CheckoutDto[] = [{ sku: 'ABC123', quantity: 2 }];

      const result = service.create(items);

      expect(result).toHaveProperty('order');
      expect(typeof result.order).toBe('string');
    });

    it('deve processar múltiplos itens válidos e retornar número do pedido', () => {
      const items: CheckoutDto[] = [
        { sku: 'ABC123', quantity: 3 },
        { sku: 'JKL012', quantity: 5 },
      ];

      const result = service.create(items);

      expect(result).toHaveProperty('order');
      expect(result).toHaveProperty('total');
      expect(result.items).toHaveLength(2);
    });

    it('deve lançar NotFoundException quando o SKU informado não existe no catálogo', () => {
      const items: CheckoutDto[] = [{ sku: 'SKU_INEXISTENTE', quantity: 1 }];

      expect(() => service.create(items)).toThrow(NotFoundException);
    });

    it('deve lançar BadRequestException quando a quantidade informada é zero', () => {
      const items: CheckoutDto[] = [{ sku: 'ABC123', quantity: 0 }];

      expect(() => service.create(items)).toThrow(BadRequestException);
    });

    it('deve lançar BadRequestException quando a quantidade informada é negativa', () => {
      const items: CheckoutDto[] = [{ sku: 'ABC123', quantity: -5 }];

      expect(() => service.create(items)).toThrow(BadRequestException);
    });

    it('deve lançar BadRequestException quando a quantidade excede o estoque disponível', () => {
      // JKL012 possui apenas 30 unidades em estoque
      const items: CheckoutDto[] = [{ sku: 'JKL012', quantity: 31 }];

      expect(() => service.create(items)).toThrow(BadRequestException);
    });

    it('deve lançar BadRequestException quando o produto está sem estoque', () => {
      jest.spyOn(productService, 'listBySku').mockReturnValue({
        ...mockProducts['ABC123'],
        quantity_in_stock: 0,
      });

      const items: CheckoutDto[] = [{ sku: 'ABC123', quantity: 1 }];

      expect(() => service.create(items)).toThrow(BadRequestException);
    });

    it('deve lançar BadRequestException quando um dos itens do carrinho não possui estoque suficiente', () => {
      const items: CheckoutDto[] = [
        { sku: 'ABC123', quantity: 1 },
        { sku: 'JKL012', quantity: 999 },
      ];

      expect(() => service.create(items)).toThrow(BadRequestException);
    });
  });
});
