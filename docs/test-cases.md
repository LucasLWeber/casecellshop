# Cenários de teste

O projeto deve conter testes unitários para validar as regras de negócio implementadas. 
Escreva os cenários de testes dentro da estrutura de pastas localizada em `@backend/src/test/{module}.test.ts`

---

## Módulo: Products

Arquivo: `backend/src/test/products.test.ts`

### ProductsService › findAll

| # | Cenário | Entrada | Resultado esperado |
|---|---------|---------|-------------------|
| 1 | Deve retornar todos os produtos cadastrados | — | Array com todos os produtos do banco |
| 2 | Deve retornar array vazio quando não existem produtos | Repositório vazio | `[]` |

### ProductsService › findBySku

| # | Cenário | Entrada | Resultado esperado |
|---|---------|---------|-------------------|
| 3 | Deve retornar o produto correspondente ao SKU informado | `sku: "ABC123"` | Objeto `Product` com `sku === "ABC123"` |
| 4 | Deve lançar `NotFoundException` quando o SKU não existe | `sku: "SKU_INEXISTENTE"` | Exceção `404 Not Found` |

---

## Módulo: Checkout

Arquivo: `backend/src/test/checkout.test.ts`

### CheckoutService › createCheckout

| # | Cenário | Entrada | Resultado esperado |
|---|---------|---------|-------------------|
| 5 | Deve retornar número de pedido ao finalizar checkout com sucesso | `[{ sku: "ABC123", quantity: 2 }]` | Objeto com propriedade `order_number` do tipo `string` |
| 6 | Deve processar múltiplos itens válidos e retornar número de pedido | `[{ sku: "ABC123", quantity: 3 }, { sku: "JKL012", quantity: 5 }]` | Objeto com propriedade `order_number` |
| 7 | Deve lançar `NotFoundException` quando o SKU não existe no catálogo | `[{ sku: "SKU_INEXISTENTE", quantity: 1 }]` | Exceção `404 Not Found` |
| 8 | Deve lançar `BadRequestException` quando a quantidade informada é zero | `[{ sku: "ABC123", quantity: 0 }]` | Exceção `400 Bad Request` |
| 9 | Deve lançar `BadRequestException` quando a quantidade informada é negativa | `[{ sku: "ABC123", quantity: -5 }]` | Exceção `400 Bad Request` |
| 10 | Deve lançar `UnprocessableEntityException` quando quantidade excede o estoque | `[{ sku: "JKL012", quantity: 31 }]` (estoque: 30) | Exceção `422 Unprocessable Entity` |
| 11 | Deve lançar `UnprocessableEntityException` quando o produto está sem estoque | `[{ sku: "ABC123", quantity: 1 }]` com `quantity_in_stock: 0` | Exceção `422 Unprocessable Entity` |
| 12 | Deve falhar quando um dos itens do carrinho não possui estoque suficiente | `[{ sku: "ABC123", quantity: 1 }, { sku: "JKL012", quantity: 999 }]` | Exceção de erro |
