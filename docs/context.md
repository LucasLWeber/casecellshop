Esta é uma tarefa de código para uma vaga de desenvolvedor Full Stack na empresa Supero.

Abaixo está inserido a descrição da tarefa:

# Desafio Técnico CaseCellShop — Nível Júnior | Fullstack

### Parte 1.B — Mini-tarefa de Código
Orientação: suba o código em um repositório público pessoal no GitHub e cole o link no final da sua resposta.

### Contexto do case
Empresa fictícia. Caso usado exclusivamente para fins de avaliação técnica.

Você foi contratado(a) como Desenvolvedor(a) na CaseCellShop, uma empresa varejista focada na venda de capinhas para celular. A empresa está passando por um período de hipercrescimento: o que antes eram milhares de acessos diários na loja virtual, hoje se transformaram em milhões.

### Arquitetura atual
| Componente  | Descrição |
|-------------|-----------|
| ERP Central |ERP monolítico que gerencia estoque, faturamento, financeiro e contábil. É o coração da empresa.|
| Loja Virtual|E-commerce que consome dados (produtos, preços, estoque) diretamente do ERP via API RESTful síncrona.|
| Banco de dados|ERP utiliza MySQL. Temos acesso de leitura, mas não podemos alterar rotinas, tabelas ou código interno do ERP.|
| Infraestrutura |Tudo hospedado em datacenter próprio (on-premise) na sede.|
| Monitoramento |Ferramentas que monitoram performance e enviam alertas críticos.|

### Os 3 problemas identificados
**01 | Performance da vitrine** — A vitrine demora muitos segundos para carregar produtos, frustrando clientes logo no início da jornada.

**02 | Consistência de estoque** — Vários clientes conseguem comprar o mesmo produto quando o estoque acaba. A empresa está vendendo itens que não possui.

**03 | Resiliência do checkout** — Ao finalizar a compra, a API do ERP demora para processar o pedido e gerar faturamento. A requisição sofre timeout e o cliente perde a compra.

---

### Escopo da mini-tarefa
Implemente um pequeno fluxo de checkout para compra de capinhas de celular.

O sistema deve permitir que um usuário tente comprar um produto informando uma quantidade. A aplicação deve lidar com sucesso, falhas de validação e indisponibilidade da API de forma compreensível para o usuário.

Você pode usar dados em memória. Não é necessário usar banco real, autenticação, pagamento, Docker, deploy ou layout elaborado.

### O que esperamos observar na entrega

#### Back-end
- [] Existe uma API para criar uma tentativa de compra.
- [] A API valida entradas inválidas.
- [] A API diferencia cenários de sucesso e erro com respostas HTTP adequadas.
- [] Existe alguma representação simples de produtos e estoque.

#### Front-end
- [] Existe uma tela simples para iniciar a compra.
- [] A interface informa ao usuário quando a compra está em andamento.
- [] A interface evita ações duplicadas durante o processamento.
- [] A interface exibe mensagens compreensíveis em caso de sucesso ou erro.

#### Qualidade e entrega
- [] O projeto possui README explicando como rodar.
- [] O código está organizado de forma compreensível.
- [] Desejável: incluir testes automatizados.
- [] Bônus: registrar decisões, trade-offs ou prompts de IA utilizados.

#### Como entregar
- [] Respostas das 5 perguntas conceituais (Parte 1.A).
- [] Link do repositório GitHub público (Parte 1.B).
- [] Conteúdo do `PROMPTS.md`, quando aplicável.



