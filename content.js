/* =====================================================
   CONTEÚDO DO SITE — edite aqui textos, links e imagens.
   Imagens: coloque os arquivos na pasta /images e
   troque o caminho (ex.: "images/minha-foto.jpg").
   Parágrafos: separe com uma linha em branco (\n\n).
   ===================================================== */
window.SITE = {
  nome: "Nome do Artista",
  logoImg: "",                       // opcional: "images/logo.png" (substitui o nome)
  titulo: "Nome do Artista – Website do artista",
  menu: [
    { label: "Trabalhos", href: "#/trabalhos" },
    { label: "Textos",    href: "#/textos" },
    { label: "Notícias",  href: "#/noticias" },
    { label: "Currículo", href: "#/curriculo" }
  ],

  // Slides da página inicial (link = slug de um trabalho)
  destaques: [
    { img: "images/hero-1.svg", titulo: "Trabalho 1", link: "#/trabalho/trabalho-1" },
    { img: "images/hero-2.svg", titulo: "Trabalho 2", link: "#/trabalho/trabalho-2" },
    { img: "images/hero-3.svg", titulo: "Trabalho 3", link: "#/trabalho/trabalho-3" }
  ],

  tituloTrabalhos: "Trabalhos",
  trabalhos: [
    { slug: "trabalho-1", titulo: "Trabalho 1", ano: "2024", capa: "images/obra-1.svg",
      imagens: ["images/obra-1.svg", "images/hero-1.svg"],
      texto: "Descrição do trabalho. Técnica, dimensões, local e contexto.\n\nUm segundo parágrafo, se quiser." },
    { slug: "trabalho-2", titulo: "Trabalho 2", ano: "2023", capa: "images/obra-2.svg",
      imagens: ["images/obra-2.svg"], texto: "Descrição do trabalho." },
    { slug: "trabalho-3", titulo: "Trabalho 3", ano: "2022", capa: "images/obra-3.svg",
      imagens: ["images/obra-3.svg"], texto: "Descrição do trabalho." },
    { slug: "trabalho-4", titulo: "Trabalho 4", ano: "2021", capa: "images/obra-4.svg",
      imagens: ["images/obra-4.svg"], texto: "Descrição do trabalho." },
    { slug: "trabalho-5", titulo: "Trabalho 5", ano: "2020", capa: "images/obra-5.svg",
      imagens: ["images/obra-5.svg"], texto: "Descrição do trabalho." },
    { slug: "trabalho-6", titulo: "Trabalho 6", ano: "2019", capa: "images/obra-6.svg",
      imagens: ["images/obra-6.svg"], texto: "Descrição do trabalho." }
  ],

  tituloTextos: "Textos",
  textos: [
    { titulo: "Título do texto", autor: "Autor(a)", corpo: "Primeiro parágrafo do texto crítico.\n\nSegundo parágrafo." },
    { titulo: "Outro texto", autor: "Autor(a)", corpo: "Conteúdo do texto." }
  ],

  tituloNoticias: "Notícias",
  noticias: [
    { data: "10 de dezembro de 2026", titulo: "Nova exposição", img: "images/obra-2.svg",
      texto: "Resumo da notícia: local, data de abertura e visitação." },
    { data: "15 de outubro de 2026", titulo: "Residência artística", img: "",
      texto: "Resumo da notícia." }
  ],

  tituloCurriculo: "Currículo",
  curriculo: {
    intro: "Nome do Artista (Cidade, ano). Breve biografia em dois ou três parágrafos.",
    secoes: [
      { titulo: "Exposições individuais", itens: ["2024 – Título da mostra, Galeria, Cidade", "2021 – Título da mostra, Instituto, Cidade"] },
      { titulo: "Exposições coletivas",   itens: ["2023 – Título da mostra, Museu, Cidade"] },
      { titulo: "Prêmios e residências",  itens: ["2022 – Nome do prêmio"] }
    ]
  },

  newsletter: { label: "Assine minha newsletter", url: "#" },
  redes: [
    { label: "Facebook",  url: "https://facebook.com" },
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Vimeo",     url: "https://vimeo.com" }
  ],
  rodape: "© 2026 Nome do Artista. Todos os direitos reservados."
};
