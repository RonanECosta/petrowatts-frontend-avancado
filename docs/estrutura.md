# Estrutura do projeto Petrowatts

Este documento apresenta a organização do MVP e o caminho que os dados percorrem
até aparecerem nas telas. Para conhecer os conceitos de React usados no código,
consulte [React para desenvolvedores](./react-para-desenvolvedores.md).

## Visão geral das pastas

```text
petrowatts-frontend-avancado/
├── .github/skills/             # Instruções de trabalho para ferramentas de desenvolvimento
├── .specify/                   # Templates, scripts e memória do fluxo Spec Kit
├── docs/                       # Documentação para quem desenvolve o projeto
├── public/
│   └── vehicles/               # Imagens servidas diretamente pelo Vite
├── specs/
│   └── 001-petrowatts-dashboard/ # Requisitos, plano e tarefas da funcionalidade
├── stackeholders/              # Diretrizes fornecidas pelas partes interessadas
├── src/
│   ├── assets/img/             # Recursos visuais importados pelo código
│   ├── components/             # Peças reutilizáveis da interface
│   ├── data/                   # Dados locais em JSON e ponto de agregação
│   ├── hooks/                  # Estado e comportamento reutilizável do React
│   ├── models/                 # Exemplos da estrutura esperada para os dados
│   ├── pages/                  # Telas associadas às rotas
│   ├── styles/                 # Estilos globais e responsivos
│   ├── utils/                  # Cálculos, formatação e validação
│   ├── App.jsx                 # Rotas da aplicação
│   └── main.jsx                # Inicialização do React e do roteador
├── AGENTS.md                   # Regras de preservação e trabalho no repositório
├── index.html                  # Documento HTML que recebe a aplicação React
├── package.json                # Dependências e comandos npm
└── package-lock.json           # Versões resolvidas das dependências
```

`node_modules/` é criado pelo `npm install`. `dist/` é gerado por `npm run build`;
ambos são artefatos locais, não código-fonte.

## Código da aplicação (`src/`)

### Inicialização e rotas

- [`main.jsx`](../src/main.jsx) carrega os estilos, cria a raiz React no elemento
  `#root` de `index.html` e envolve a aplicação com `BrowserRouter`.
- [`App.jsx`](../src/App.jsx) associa URLs às páginas:

  | Rota | Página |
  | --- | --- |
  | `/` | Introdução |
  | `/veiculo-atual` | Dados do veículo a combustão e cálculo mensal |
  | `/veiculos-eletricos` | Catálogo de veículos elétricos |
  | `/dashboard/:veiculoId` | Comparação com o elétrico escolhido |
  | `/404` | Página não encontrada |

- [`AppShell.jsx`](../src/components/AppShell.jsx) envolve todas as rotas com o
  cabeçalho e a navegação inferior, que são compartilhados entre as telas.

### Pastas de implementação

- [`components/`](../src/components/) contém elementos reaproveitados, como
  cartões, controles de formulário, mensagens de estado e resumo da comparação.
- [`pages/`](../src/pages/) contém as telas completas. Cada página coordena os
  componentes, os dados e as ações daquela rota.
- [`hooks/`](../src/hooks/) concentra comportamento React reutilizável.
  `useLocalData` fornece dados e estados de carregamento/erro; `useVehicleUsage`
  mantém as escolhas da simulação.
- [`data/`](../src/data/) separa os conjuntos de dados por assunto:
  `fossil-vehicles.json`, `electric-vehicles.json` e `tariffs.json`. O
  [`index.js`](../src/data/index.js) os reúne no objeto usado pelas páginas.
- [`models/`](../src/models/) descreve exemplos de formato por meio de objetos
  JavaScript. Como o projeto usa JavaScript, esses objetos não funcionam como
  validação de tipos em tempo de compilação.
- [`utils/`](../src/utils/) guarda funções sem interface, como cálculos,
  formatação de moeda e validação dos campos.
- [`styles/`](../src/styles/) define a aparência geral e os ajustes para telas
  menores.
- [`assets/img/`](../src/assets/img/) reúne imagens que podem ser importadas
  pelos módulos da aplicação. Já os arquivos em `public/vehicles/` são servidos
  diretamente em URLs como `/vehicles/byd-dolphin-gs.png`.

## Caminho dos dados

1. `main.jsx` monta `App` dentro do roteador.
2. `App.jsx` escolhe a página conforme a URL.
3. Uma página usa os hooks para obter dados ou estado de entrada.
4. Os componentes recebem valores e ações por propriedades (*props*).
5. As funções de `utils/` calculam ou formatam os resultados que a interface
   apresenta.

Os veículos e as tarifas são importados de arquivos locais; não é necessário consultar uma API para montar o catálogo. As escolhas da simulação são guardadas em `sessionStorage` por `useVehicleUsage`, portanto permanecem disponíveis durante a sessão da aba do navegador.

## Arquivos de configuração e documentação

- `package.json` define React, React DOM, React Router DOM e Vite, além dos comandos `npm run dev`, `npm run build` e `npm run preview`.
- `README.md` contém o resumo do sistema, os pré-requisitos e os passos para executá-lo.
- `.specify/`, `specs/` e `stackeholders/` guardam materiais de especificação e diretrizes do projeto; não fazem parte do bundle servido ao navegador.
- `.github/skills/` contém instruções auxiliares para tarefas de desenvolvimento.

## Onde fazer mudanças comuns

| Mudança | Local inicial |
| --- | --- |
| Criar ou alterar uma tela | `src/pages/` e a rota em `src/App.jsx` |
| Reutilizar um elemento de interface | `src/components/` |
| Alterar dados de veículos ou tarifas | O JSON correspondente em `src/data/` |
| Alterar um cálculo | `src/utils/calculations.js` |
| Alterar validação do formulário | `src/utils/validation.js` |
| Alterar navegação compartilhada | `src/components/AppShell.jsx` |
| Alterar estado persistido da simulação | `src/hooks/useVehicleUsage.js` |
