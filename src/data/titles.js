export const titles = [
  {
    id: 1,
    title: 'Duna: Parte Dois',
    type: 'Filme',
    genre: 'Ficcao cientifica',
    mood: 'Epico',
    year: 2024,
    rating: 8.5,
    duration: '2h 46min',
    image: 'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    synopsis:
      'Paul Atreides se une aos Fremen em uma jornada de vinganca, destino e poder no deserto de Arrakis.',
    featured: true,
  },
  {
    id: 2,
    title: 'Interestelar',
    type: 'Filme',
    genre: 'Ficcao cientifica',
    mood: 'Emocionante',
    year: 2014,
    rating: 8.7,
    duration: '2h 49min',
    image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    synopsis:
      'Exploradores atravessam um buraco de minhoca em busca de um novo lar para a humanidade.',
  },
  {
    id: 3,
    title: 'Stranger Things',
    type: 'Serie',
    genre: 'Suspense',
    mood: 'Nostalgico',
    year: 2016,
    rating: 8.6,
    duration: '4 temporadas',
    image: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    synopsis:
      'Um grupo de amigos enfrenta eventos sobrenaturais, laboratorios secretos e ameacas de outra dimensao.',
  },
  {
    id: 4,
    title: 'The Last of Us',
    type: 'Serie',
    genre: 'Drama',
    mood: 'Tenso',
    year: 2023,
    rating: 8.7,
    duration: '1 temporada',
    image: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg',
    synopsis:
      'Joel e Ellie cruzam um mundo devastado enquanto constroem uma relacao marcada por risco e afeto.',
  },
  {
    id: 5,
    title: 'Tudo em Todo Lugar ao Mesmo Tempo',
    type: 'Filme',
    genre: 'Aventura',
    mood: 'Surpreendente',
    year: 2022,
    rating: 7.8,
    duration: '2h 20min',
    image: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
    synopsis:
      'Uma dona de lavanderia descobre multiversos improvaveis em uma aventura caotica e afetiva.',
  },
  {
    id: 6,
    title: 'Round 6',
    type: 'Serie',
    genre: 'Suspense',
    mood: 'Tenso',
    year: 2021,
    rating: 7.8,
    duration: '1 temporada',
    image: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg',
    synopsis:
      'Participantes endividados entram em jogos mortais por um premio milionário.',
  },
  {
    id: 7,
    title: 'La La Land',
    type: 'Filme',
    genre: 'Musical',
    mood: 'Romantico',
    year: 2016,
    rating: 7.9,
    duration: '2h 08min',
    image: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/nWs0auTqn2UaFGfTKtUE5tlTeBu.jpg',
    synopsis:
      'Uma atriz e um pianista tentam conciliar amor, ambicao e sonhos em Los Angeles.',
  },
  {
    id: 8,
    title: 'Dark',
    type: 'Serie',
    genre: 'Misterio',
    mood: 'Complexo',
    year: 2017,
    rating: 8.4,
    duration: '3 temporadas',
    image: 'https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/original/3lBDg3i6nn5R2NKFCJ6oKyUo2j5.jpg',
    synopsis:
      'O desaparecimento de criancas revela segredos familiares e ciclos temporais em uma cidade alemã.',
  },
]

export const genres = ['Todos', ...new Set(titles.map(({ genre }) => genre))]
export const types = ['Todos', 'Filme', 'Serie']
