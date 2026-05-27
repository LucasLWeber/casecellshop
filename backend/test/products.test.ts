import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ProductService } from '../src/modules/products/service';
import { ProductRepository } from '../src/modules/products/repository';
import { Product } from '../src/modules/products/types';

const mockProducts: Product[] = [
  {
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
  {
    id: '2',
    sku: 'DEF456',
    name: 'IPhone 16e cinza',
    description: 'Capinha para IPhone 16e metálica.',
    quantity_in_stock: 80,
    color: 'gray',
    unit_price: 3500,
    formated_unit_price: 'R$ 35,00',
    image_url: '/assets/DEF456.webp',
    created_at: new Date('2022-12-20T00:00:00'),
    updated_at: null,
    deleted_at: null,
  },
  {
    id: '3',
    sku: 'GHI789',
    name: 'IPhone 16e preta e cinza',
    description: 'Capinha para IPhone 16e com suporte a carregação via indução',
    quantity_in_stock: 60,
    color: 'gray',
    unit_price: 3500,
    formated_unit_price: 'R$ 35,00',
    image_url: '/assets/GHI789.webp',
    created_at: new Date('2022-12-20T00:00:00'),
    updated_at: null,
    deleted_at: null,
  },
  {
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
];

describe('ProductService', () => {
  let service: ProductService;
  let repository: ProductRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        {
          provide: ProductRepository,
          useValue: {
            listAll: jest.fn().mockReturnValue(mockProducts),
            listBySku: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
    repository = module.get<ProductRepository>(ProductRepository);
  });

  describe('listAll', () => {
    it('deve retornar todos os produtos cadastrados', () => {
      const result = service.listAll();

      expect(result).toEqual(mockProducts);
      expect(result).toHaveLength(4);
    });

    it('deve retornar um array vazio quando não existem produtos', () => {
      jest.spyOn(repository, 'listAll').mockReturnValue([]);

      const result = service.listAll();

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });
  });

  describe('listBySku', () => {
    it('deve retornar o produto correspondente ao SKU informado', () => {
      jest.spyOn(repository, 'listBySku').mockReturnValue(mockProducts[0]);

      const result = service.listBySku('ABC123');

      expect(result).toEqual(mockProducts[0]);
      expect(result.sku).toBe('ABC123');
    });

    it('deve lançar NotFoundException quando o SKU não existe', () => {
      jest.spyOn(repository, 'listBySku').mockReturnValue(null);

      expect(() => service.listBySku('SKU_INEXISTENTE')).toThrow(
        NotFoundException,
      );
    });
  });
});
