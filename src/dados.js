// Todo o conteúdo da página fica neste arquivo.

export const pessoa = {
  nome: 'Alessandro',
  titulo: 'Técnico em Informática',
  frase:
    'Crio sites simples e funcionais e ajudo com suporte técnico em computadores.',
  foto: '/foto.jpg',
  fotoAlt: 'Retrato de Alessandro, jovem de cabelo curto e camiseta preta',
  cidade: 'Pau dos Ferros, RN',
  ano: 2026,
}

export const menu = [
  { id: 1, texto: 'Início', href: '#inicio' },
  { id: 2, texto: 'Sobre', href: '#sobre' },
  { id: 3, texto: 'Serviços', href: '#servicos' },
  { id: 4, texto: 'Habilidades', href: '#habilidades' },
  { id: 5, texto: 'Projetos', href: '#projetos' },
  { id: 6, texto: 'Trajetória', href: '#trajetoria' },
  { id: 7, texto: 'Contato', href: '#contato' },
]

export const sobre = {
  texto:
    'Sou de Pau dos Ferros, no Rio Grande do Norte, e estudo no curso Técnico Integrado em Informática do IFRN, campus Pau dos Ferros. Gosto de aprender tecnologia e de resolver problemas na prática. Meu objetivo é conseguir o primeiro estágio em desenvolvimento web, onde eu possa contribuir com o time e crescer profissionalmente.',
}

export const servicos = [
  {
    id: 1,
    nome: 'Criação de sites',
    descricao: 'Páginas simples e responsivas, que funcionam bem no celular.',
  },
  {
    id: 2,
    nome: 'Manutenção de computadores',
    descricao: 'Limpeza, formatação e instalação de programas.',
  },
  {
    id: 3,
    nome: 'Redes',
    descricao: 'Configuração básica de Wi-Fi e de redes domésticas.',
  },
  {
    id: 4,
    nome: 'Suporte técnico',
    descricao: 'Ajuda para resolver problemas do dia a dia com computadores.',
  },
]

export const habilidades = [
  {
    id: 1,
    grupo: 'Desenvolvimento',
    itens: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 2,
    grupo: 'Infraestrutura',
    itens: ['Montagem de computadores', 'Instalação de sistemas', 'Redes básicas'],
  },
  {
    id: 3,
    grupo: 'Ferramentas',
    itens: ['Git e GitHub', 'VS Code', 'Vercel'],
  },
  {
    id: 4,
    grupo: 'Comportamentais',
    itens: [
      'Boa comunicação',
      'Trabalho em equipe',
      'Aprendizado rápido',
      'Responsabilidade',
    ],
  },
]

export const projetos = [
  {
    id: 1,
    nome: 'Conversor de armazenamento',
    descricao:
      'Aplicação em React que converte tamanhos de armazenamento e calcula quantos arquivos cabem em um pendrive.',
    imagem: '/projetos/projeto-conversor.png',
    alt: 'Imagem do projeto Conversor de armazenamento mostrando os campos e o resultado',
    tecnologias: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/alessandro12662/Trabalho-conversor-de-armazenamento-atualizado',
    online: '',
  },
  {
    id: 2,
    nome: 'Lista de usuários',
    descricao:
      'Aplicação em React que busca usuários em uma API e apresenta os dados de cada pessoa em uma lista.',
    imagem: '/projetos/projeto-users.png',
    alt: 'Imagem do projeto Lista de usuários mostrando cartões com dados de usuários',
    tecnologias: ['React', 'JavaScript', 'API'],
    github: 'https://github.com/alessandro12662/Lista-Users',
    online: '',
  },
  {
    id: 3,
    nome: 'Lista de estados',
    descricao:
      'Aplicação em React que apresenta estados brasileiros com suas siglas e regiões.',
    imagem: '/projetos/projeto-estados.png',
    alt: 'Imagem do projeto Lista de estados mostrando cards com siglas, nomes e regiões',
    tecnologias: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/alessandro12662/Lista-Estados',
    online: '',
  },
]

export const trajetoria = [
  {
    id: 1,
    ano: '2026',
    titulo: 'Entrada no curso',
    descricao: 'Comecei o Técnico Integrado em Informática no IFRN, em Pau dos Ferros.',
  },
  {
    id: 2,
    ano: '2026',
    titulo: 'Primeiros projetos',
    descricao: 'Criei minhas primeiras páginas com HTML, CSS e JavaScript.',
  },
  {
    id: 3,
    ano: 'Em breve',
    titulo: 'Projeto Integrador',
    descricao: 'Vou trabalhar em equipe em um projeto que junta o que aprendi nas disciplinas.',
  },
  {
    id: 4,
    ano: 'Próximos passos',
    titulo: 'Primeiro estágio',
    descricao: 'Quero conseguir um estágio em desenvolvimento web e seguir aprendendo.',
  },
]

export const contatos = [
  {
    id: 1,
    nome: 'E-mail',
    texto: 'alessandrohrego@gmail.com',
    link: 'mailto:alessandrohrego@gmail.com',
  },
  {
    id: 2,
    nome: 'GitHub',
    texto: 'github.com/alessandro12662',
    link: 'https://github.com/alessandro12662',
  },
]
