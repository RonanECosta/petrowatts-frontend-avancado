# Petrowatts

Este é um MVP que será apresentado como Trabalho de Conclusão de Curso (TCC) da Pós-graduação da PUC-Rio.

## Sobre o sistema

Petrowatts compara o custo mensal de um veículo a combustível fóssil com opções de veículos elétricos usando dados locais simulados.

O objetivo do sistema é apresentar ao usuário de maneira clara e intuitiva os custos necessários e a possível economia na troca de seu veículo a combustão por um elétrico, assim como o tempo que levará para que o investimento inicial seja "recuperado".

### Tecnologias Utilizadas

* **React** e **React DOM** para a construção e renderização da interface.
* **React Router DOM** para navegação entre as páginas.
* **Vite** como servidor de desenvolvimento e ferramenta de build.
* **JavaScript com módulos ES** para a implementação da aplicação.
* **JSON local** como fonte dos dados de veículos; o sistema não depende de uma API externa.

### Pré-requisitos

* **Node.js 20.19 ou superior**, ou **22.12 ou superior**. Recomenda-se instalar uma versão LTS compatível.
* **npm**, incluído na instalação do Node.js.
* Navegador atualizado para acessar a aplicação.

No Windows, baixe e instale uma versão LTS compatível pela página oficial: [nodejs.org](https://nodejs.org/). Depois, abra um novo terminal e confirme a instalação:

```shell
node --version
npm --version
```

## Instalação

1. Execute `npm install`.
2. Execute `npm run dev`.
3. Abra o endereço exibido pelo Vite.

## Scripts

* `npm run dev`: servidor de desenvolvimento.
* `npm run build`: compilação de produção.
* `npm run preview`: serve a compilação local.

## Estrutura

* `src/components`: componentes reutilizáveis.
* `src/pages`: páginas do fluxo.
* `src/hooks`: dados locais e estado.
* `src/utils`: cálculos e validações.
* `src/data`: dados simulados.

## Diferencial original

A interface combina uma linha visual de decisão em três etapas, indicadores
de conforto e desempenho e navegação direta entre cadastro, opções e dashboard.
