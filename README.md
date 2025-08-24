# Recomendador de Produtos — RD Station

Aplicação React que recomenda produtos da RD Station com base nas preferências e funcionalidades 
selecionadas pelo usuário. Backend simulado com json-server.

# Requisitos

-Node.js ≥ 18.3
-Yarn (recomendado)
-Ambiente testado em: Node 18 / Yarn 1.22

# Como rodar/Instalar

## instalar dependências (frontend e backend)
yarn install

## rodar frontend e backend juntos
yarn dev

## ou separar:
yarn start:frontend
yarn start:backend

Frontend em http://localhost:3000
Backend (json-server) em http://localhost:3001

# Testes

## rodar todos os testes do frontend
cd frontend
yarn test

## rodar apenas o serviço de recomendação
yarn test src/services/recommendation.service.test.js

# Testes cobrem:

-SingleProduct (produto único)
-MultipleProducts (lista de produtos)
-Empate → retorna o último produto válido
-Preferências vs Features
-Extra: Categoria como preferência (ex.: “Vendas”)

# Arquitetura

frontend/
  src/
    components/
      Form/
        Form.js
        Fields/
          Preferences.js
          Features.js
          RecommendationType.js
          index.js
      RecommendationList/RecommendationList.js
    hooks/
      useProducts.js
      useForm.js
      useRecommendations.js
    services/
      recommendation.service.js
      recommendation.service.test.js
    mocks/
      mockProducts.js
    assets/
      rd-station-default.svg


# Lógica de recomendação

Arquivo: src/services/recommendation.service.js

## Pontuação:

-Match com preferências do produto: +2 cada
-Match com categoria do produto (se marcada como preferência): +2
-Match com funcionalidades: +1 cada
-(Opcional) minRating (se existir nos dados): +2 quando satisfaz

## Modos:

-SingleProduct: retorna apenas 1 produto
-Empate: retorna o último produto com maior score (regra do desafio)
-MultipleProducts: retorna lista ordenada por score (desc), preservando a ordem de inserção em caso de empate

## Normalização de entradas:

-Todas as strings relevantes passam por trim().toLowerCase() (preferências, funcionalidades e categoria).
-Evita divergências por maiúsculas/minúsculas e espaços extras.
-Ex.: " Vendas ", "vendas" e "VENdas" são tratados como o mesmo valor.

# Casos de uso cobertos (README → critérios de aceite)

-Recebe preferências e funcionalidades via formulário
-Modo “SingleProduct” vs “MultipleProducts”
-Empate: último produto válido
-Categoria usada como preferência (ex.: marcar “Vendas” retorna produtos dessa categoria)
-Serviço modular e extensível

# E2E manual (UI)

## 1. Produto único (SingleProduct)
Preferências: Automação de marketing
Funcionalidades: Rastreamento de comportamento do usuário
Tipo: Produto Único
Esperado: RD Station Marketing

## 2. Múltiplos Produtos (MultipleProducts)
Preferências: Integração fácil com ferramentas de e-mail, Automação de marketing
Funcionalidades: Rastreamento de interações com clientes, Rastreamento de comportamento do usuário
Tipo: Múltiplos Produtos
Esperado (ordem): RD Station CRM, RD Station Marketing


# UI/UX & Acessibilidade

-Form com Preferences, Features e RecommendationType
-Ícones leves (lucide-react) em títulos:
  -Preferências: 🎯 Target
  -Funcionalidades: ⚙️ Settings
  -(Lista sem ícone para manter clean)
-Tipografia maior nos títulos (text-xl) e labels (text-base) para legibilidade
-RecommendationList com aria-live="polite" (anuncia atualizações)
-Estado vazio amigável (“Nenhum produto recomendado ainda…”)
-Botão “Limpar seleção” para agilizar novos cenários


# Branding (favicon & logo)

-Favicon da RD Station incluído
-Logo RD (SVG) usado no header

# Decisões de design

-Código legível > esperto (Clean Code, funções curtas e nomeadas)
-Normalização (trim/case-insensitive) para robustez em matching de texto
-Desempate explícito (retornar o último) documentado e testado
-Extensibilidade: serviço isolado (recommendation.service.js) facilita novas regras/pesos
-Performance: matching linear por produto (O(n)), simples e suficiente para o escopo

 # Ideias de melhoria (fora do escopo)

-Ajustar pesos dinamicamente (ex.: preferências do negócio > features)
-Botão “Copiar cenário” (compartilhar critérios via URL query string)
-Paginação/limite no modo MultipleProducts
-Testes adicionais:
  -Nenhuma seleção → []
  -Preferências desconhecidas → []
  -Prioridade de pesos configurável

## Autor

Desenvolvido por Daniel Salgado

## Licença

Este projeto está licenciado sob a [Licença MIT](LICENSE).
