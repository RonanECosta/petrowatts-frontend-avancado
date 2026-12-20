# React para desenvolvedores

Este guia introduz os conceitos de React usados no Petrowatts. Pressupõe
familiaridade com JavaScript moderno, módulos ES e funções, mas não exige
experiência prévia com React.

## O que React faz neste projeto

React permite descrever a interface como uma árvore de componentes. Em vez de
alterar elementos HTML manualmente, o código informa como a tela deve ser para
um determinado estado. Quando esse estado muda, React atualiza a parte
necessária da interface.

O Petrowatts usa:

- **React** para declarar componentes e estado;
- **React DOM** para renderizar esses componentes no navegador;
- **React Router DOM** para escolher a página de acordo com a URL;
- **Vite** para iniciar o servidor de desenvolvimento e gerar a versão de
  produção.

## Componentes e JSX

Um componente React é normalmente uma função JavaScript que retorna JSX:

```jsx
function Titulo({ texto }) {
  return <h1>{texto}</h1>;
}
```

JSX parece HTML, mas é uma sintaxe JavaScript. Expressões JavaScript ficam entre
chaves (`{}`), atributos usam nomes como `className`, e cada elemento precisa
ser fechado corretamente. O JSX é transformado durante o build; o navegador
recebe JavaScript.

No projeto, `App` compõe o layout compartilhado e as páginas:

```jsx
<AppShell>
  <Routes>
    <Route path="/veiculos-eletricos" element={<ElectricVehiclesPage />} />
  </Routes>
</AppShell>
```

Veja [`App.jsx`](../src/App.jsx) para a lista completa de rotas.

## Propriedades (*props*)

Props são valores que um componente recebe do componente que o renderiza. São
úteis para reutilizar uma mesma interface com dados diferentes. Por convenção,
um componente não altera suas props.

[`VehicleCard`](../src/components/VehicleCard.jsx) recebe `vehicle` e `onSelect`:

```jsx
<VehicleCard
  vehicle={vehicle}
  onSelect={(veiculoId) => navigate(`/dashboard/${veiculoId}`)}
/>
```

O cartão exibe os dados recebidos e chama `onSelect` quando a pessoa escolhe a
opção. A ação pertence ao componente pai, que decide para onde navegar.

## Estado e renderização

Estado (*state*) representa informação que pode mudar durante o uso da tela.
`useState` cria o valor e a função que o atualiza:

```jsx
const [search, setSearch] = useState('');
```

Ao chamar `setSearch`, React agenda uma nova renderização com o valor atualizado.
Não altere diretamente objetos ou arrays do estado; crie um novo valor. Por
exemplo, [`ElectricVehiclesPage`](../src/pages/ElectricVehiclesPage.jsx) mantém
o termo de busca e filtra a lista com base nele.

Para formulários controlados, o valor do campo vem do estado e cada alteração
atualiza esse estado:

```jsx
<input
  value={usage.monthlyMileageKm}
  onChange={(event) => updateUsage({ monthlyMileageKm: event.target.value })}
/>
```

Assim, React é a fonte de verdade do campo. Evite ler ou alterar campos por
`document.getElementById` nesta aplicação.

## Hooks

Hooks são funções do React que permitem usar estado e outros recursos dentro de
componentes funcionais. Hooks próprios do projeto começam com `use`:

- [`useLocalData`](../src/hooks/useLocalData.js) expõe os dados locais e os
  estados `loading` e `error`, além de uma ação para tentar novamente.
- [`useVehicleUsage`](../src/hooks/useVehicleUsage.js) guarda rodagem, UF e
  veículos selecionados em `sessionStorage`.

`useEffect` executa um efeito depois da renderização, por exemplo iniciar um
temporizador ou assinar uma fonte externa. Ele também pode devolver uma função
de limpeza. Em `useLocalData`, o efeito simula um carregamento assíncrono e
limpa o temporizador se a tela for desmontada.

Regras práticas: chame hooks no nível superior do componente, não dentro de
condições ou loops; chame-os apenas em componentes React ou em outros hooks.

## Listas e condições

Uma lista de elementos costuma ser renderizada com `map`. Cada item precisa de
uma `key` estável para React acompanhar inserções e mudanças:

```jsx
data.electricVehicles.map((vehicle) => (
  <VehicleCard key={vehicle.id} vehicle={vehicle} onSelect={handleSelect} />
))
```

Condições podem decidir qual interface mostrar:

```jsx
if (loading) return <FeedbackMessage type="loading" />;
if (error) return <FeedbackMessage type="error" message={error} />;
```

As páginas usam esse padrão para estados de carregamento, erro, ausência de
resultados e conteúdo pronto.

## Navegação

[`main.jsx`](../src/main.jsx) envolve `App` com `BrowserRouter`. Em
[`App.jsx`](../src/App.jsx), `Routes` e `Route` relacionam caminhos a páginas.
Dentro delas:

- `Link` e `NavLink` navegam sem recarregar o documento;
- `useNavigate` navega em resposta a uma ação, como selecionar um veículo;
- `useParams` lê valores que fazem parte da rota, como `veiculoId` em
  `/dashboard/:veiculoId`.

O layout [`AppShell`](../src/components/AppShell.jsx) permanece em volta da rota
ativa, mantendo cabeçalho e rodapé compartilhados.

## Como os dados chegam à tela

Os arquivos JSON ficam em `src/data/`; [`data/index.js`](../src/data/index.js)
os reúne em um único objeto. Uma página chama `useLocalData`, seleciona os dados
de que precisa e passa valores aos componentes. Os cálculos ficam em funções
separadas, em [`utils/calculations.js`](../src/utils/calculations.js), por
exemplo:

```text
custo mensal a combustão =
  (quilômetros por mês ÷ consumo em km/L) × preço por litro
```

Essa divisão mantém a apresentação nos componentes, o estado nos hooks e a
lógica de cálculo nas funções utilitárias.

## Adicionar uma pequena funcionalidade

1. Identifique se a mudança pertence a uma página, componente, hook, dado ou
   função utilitária.
2. Mantenha estado e manipuladores perto do componente que os utiliza; extraia
   um hook quando o comportamento for compartilhado ou tiver responsabilidade
   própria.
3. Se criar uma página, registre sua rota em `src/App.jsx` e, quando aplicável,
   o link em `AppShell`.
4. Atualize os dados locais no JSON correspondente e mantenha
   `src/data/index.js` consistente caso crie outro conjunto de dados.
5. Execute `npm run dev` para conferir a interação e `npm run build` para
   verificar a compilação.
