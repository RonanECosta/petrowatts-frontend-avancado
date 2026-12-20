# Rotas do frontend Petrowatts

Neste projeto, as rotas são caminhos de navegação do React Router, declarados
em [`src/App.jsx`](../src/App.jsx). Elas não são endpoints de uma API REST: o
frontend carrega veículos e tarifas de arquivos JSON locais e calcula os
resultados no navegador.

## Rotas declaradas em `App.jsx`

| Caminho | Tela | O que apresenta |
| --- | --- | --- |
| `/` | Introdução | Apresentação do MVP e ação para iniciar o fluxo. |
| `/veiculo-atual` | Dados do veículo atual | Seleção do veículo a combustão, rodagem mensal e UF; calcula o custo mensal estimado. |
| `/veiculos-eletricos` | Veículos elétricos | Lista e busca de opções elétricas; selecionar uma opção abre seu dashboard. |
| `/dashboard/:veiculoId` | Dashboard | Compara os custos mensais e indicadores do veículo atual com o elétrico indicado por `veiculoId`. |
| `/404` | Página não encontrada | Mostra a mensagem de endereço não encontrado e uma ação para voltar ao início. |
| `*` | Redirecionamento | Qualquer caminho sem correspondência navega para `/404` usando `replace`. |

### Fluxo de navegação

1. `/` inicia a experiência e navega para `/veiculo-atual`.
2. Em `/veiculo-atual`, o usuário preenche os dados. Após um cálculo válido,
   pode seguir para `/veiculos-eletricos`.
3. Em `/veiculos-eletricos`, a seleção guarda o identificador do elétrico e
   navega para `/dashboard/:veiculoId`.
4. O dashboard procura o veículo pelo `veiculoId` da URL e combina os dados
   com o uso salvo na sessão. Se faltarem dados, apresenta orientação para
   completar o fluxo.
5. `/404` pode ser aberto diretamente; caminhos desconhecidos são redirecionados
   para ele pela rota `*`.

O estado da simulação é mantido por `useVehicleUsage` em `sessionStorage`.
Portanto, abrir o dashboard diretamente em uma nova sessão pode mostrar a
orientação de dados insuficientes.

## Sobre a coleção Bruno

A pasta [`collection/`](../collection/) contém uma requisição GET para cada
caminho nomeado e uma para exercitar o fallback com um caminho desconhecido.
O ambiente **Local** usa `http://127.0.0.1:4173`, endereço padrão de
`npm run preview`; para usar o servidor de `npm run dev`, altere `baseUrl` para
`http://127.0.0.1:5173`.

Essas requisições verificam apenas se o servidor local entrega o HTML inicial
do aplicativo para os caminhos da SPA. O React Router interpreta a URL e
renderiza a tela no navegador depois que o JavaScript carrega; o Bruno não
executa esse código nem valida o conteúdo visual da página. Use o navegador
para conferir telas, navegação e estado da simulação.

## Não há API REST neste frontend

As rotas acima não recebem parâmetros de query nem retornam objetos JSON por
HTTP. `:veiculoId` é um parâmetro de caminho interpretado pelo React Router,
não um endpoint de consulta no servidor. Os dados usados pelas telas vêm de
[`src/data/`](../src/data/) e os cálculos são feitos pelo próprio frontend.
