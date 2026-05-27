# Arquitetura do projeto

O projeto consiste em um mono-repo, divididos em /backend e /frontend. O Back-end é construído com Nest.js e o Front-end é construído com React + Typescript + Vite.

## Back-end

Para o back-end espera-se que sejam implementados 3 funcionalidades principais:
- Listagem de produtos disponíveis
- Listagem de produto por identificador (sku)
- Criação do checkout 

Eles devem ser separados por módulos dentro da aplicação: módulo de `checkout` e módulo de `products`. Não haverá camada de persistência, deve-se trabalhar com um arquivo .json para simular o banco de dados. O contrato de cada entidade pode ser mapeada e inserida dentro do contexto de cada módulo, e isso deve ser respeitado durante todo o desenvolvimento.

### Products

A entidade products deve conter os atributos: id, sku, name, description, quantity_in_stock, color, unit_price (in cents), image_url, created_at, updated_at, deleted_at

### Checkout

O checkout será construído com base em um carrinho, que consiste em uma lista de `products`, deste modo a criação de um checkout deve iniciar por meio do recebimento de uma lista de objetos contento sku e quantity. E o sistema (back-end) deve validar as seguintes regras de negócio: O item possui estoque? A quantidade a ser comprada é maior que 0 e menor do que a quantidade em estoque? Ao finalizar com sucesso o checkout o sistema deve retribuir ao usuário o número do pedido (pode ser gerado aleatoriamente no back-end) simulando a compra realizada com sucesso, em caso de falhas, o sistema deve: retribuir ao usuário o status code coerente com o problema + uma mensagem semântica sem comprometer a integridade dos dados e domínio interno.

---

## Front-end

Para o front-end deve ser implementados 2 telas principais, consumindo as informações oriundas do back-end:

- Tela de listagem de todos os produtos (home, localizada em: "/")
- Tela de checkout (localizada em: "/checkout")

### Conceitos importantes

- A criação do carrinho, deve ser construída via ContextAPI nativo do React. Cada nova iteração deve ser alterada diretamente no contexto, sendo ele responsável por gerenciar o estado global do carrinho. Não se preocupe neste primeiro momento com refresh e perca de sessão, caso haja problemas de conexão/refresh na página.
- As telas devem ser construídas com React + Typescript + Tailwind para estilização.
- O roteamento deve ser feito com o pacote react router dom.
- Utilize o pacote react-toastify para tornar os feedbacks da aplicação e interações que foram feitas com o back-end.
- Para interação com back-end utilize a biblioteca axios + tanstack query para realizar as consultas e mutações.