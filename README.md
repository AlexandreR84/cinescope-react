# CineScope

Catalogo de cinema e series desenvolvido como Trabalho Final da disciplina Linguagem de Programacao para Internet.

## Integrantes

- Nome: Alexandre Rezende Silva
- RA: 5127545
- Nome: Bruno Henrique Martins
- RA: 5168884
- Nome: Raul Fernandes Silva Melo
- RA: 5170007

## Tema

Catalogo de Cinema e Series.

## Descricao

O CineScope e uma Single Page Application feita em React. A aplicacao permite navegar por paginas, visualizar um catalogo mockado de filmes e series, filtrar titulos, salvar favoritos e interagir com um componente criativo chamado Roleta de Cena.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- CSS Modules
- lucide-react

## Principais funcionalidades

- Navegacao SPA entre Inicio, Catalogo, Favoritos e Sobre.
- Cards dinamicos renderizados a partir de dados mockados locais.
- Filtros por tipo, genero e busca textual.
- Lista de favoritos com estado compartilhado entre paginas.
- Renderizacao condicional para lista vazia e resultados nao encontrados.
- Navegacao programatica com `useNavigate`.
- Componente criativo interativo: Roleta de Cena.

## Componente criativo obrigatorio

O componente criativo escolhido foi a Roleta de Cena. Ele apresenta uma roda visual com climas narrativos, como Epico, Tenso, Romantico e Nostalgico. Ao clicar em Girar roleta, a interface altera a selecao da roda e exibe dinamicamente uma recomendacao do catalogo relacionada ao clima escolhido.

Outras ideias possiveis para apresentar ao professor:

- Mapa de Maratona: uma linha do tempo interativa para organizar a ordem dos filmes e series que o usuario pretende assistir.
- Laboratorio de Humor: controles de intensidade, suspense e leveza que recalculam recomendacoes.
- Cabine de Ingresso: um painel visual em formato de bilhete que muda conforme o usuario escolhe genero, duracao e nota minima.

## Instalacao

```bash
npm install
```

## Execucao

```bash
npm run dev
```

Depois acesse o endereco exibido no terminal, normalmente `http://localhost:5173`.

## Build

```bash
npm run build
```

## Repositorio GitHub

https://github.com/AlexandreR84/cinescope-react
