/* desenhos-PLAY — catálogo de desenhos
   Para adicionar um desenho, copie uma linha da lista e edite.
   Um desenho pode ter várias categorias: ele aparecerá em todas elas. */

const CATEGORIAS = ["Ação", "Aventura", "Esportes", "Drama", "Ficção", "Comédia"];

const ICONES = { "Ação": "💥", "Aventura": "🧭", "Esportes": "⚽", "Drama": "🎭", "Ficção": "🚀", "Comédia": "😂" };

const DESENHOS = [
  // titulo, ano, categorias, descrição
  { t: "Avatar: A Lenda de Aang", a: 2005, c: ["Ação", "Aventura", "Drama"], d: "Um garoto que domina os quatro elementos precisa trazer o equilíbrio de volta ao mundo em meio a uma guerra." },
  { t: "Dragon Ball Z", a: 1989, c: ["Ação", "Aventura", "Ficção"], d: "Goku e seus amigos defendem a Terra de guerreiros alienígenas cada vez mais poderosos." },
  { t: "Naruto", a: 2002, c: ["Ação", "Aventura"], d: "Um jovem ninja sonha em se tornar o líder da sua vila e ser reconhecido por todos." },
  { t: "Pokémon", a: 1997, c: ["Aventura", "Ação"], d: "Ash viaja pelo mundo com seus companheiros para capturar, treinar e fazer amizade com Pokémon." },
  { t: "Os Cavaleiros do Zodíaco", a: 1986, c: ["Ação", "Drama"], d: "Guerreiros protegidos por armaduras sagradas lutam para proteger a deusa Atena." },
  { t: "Samurai X", a: 1996, c: ["Ação", "Drama"], d: "Um ex-assassino promete nunca mais matar e vaga pelo Japão protegendo quem precisa." },
  { t: "One Piece", a: 1999, c: ["Aventura", "Ação", "Comédia"], d: "Luffy e sua tripulação pirata navegam em busca do maior tesouro do mundo." },
  { t: "Hora de Aventura", a: 2010, c: ["Aventura", "Comédia", "Ficção"], d: "Finn e seu cão Jake exploram a Terra de Ooo vivendo aventuras malucas." },
  { t: "Ben 10", a: 2005, c: ["Ação", "Ficção", "Aventura"], d: "Um relógio alienígena permite que Ben se transforme em diferentes heróis extraterrestres." },
  { t: "Jovens Titãs", a: 2003, c: ["Ação", "Comédia"], d: "Cinco jovens heróis combatem vilões e ainda tentam lidar com a vida em grupo." },
  { t: "Batman: A Série Animada", a: 1992, c: ["Ação", "Drama"], d: "O Cavaleiro das Trevas protege Gotham em histórias sombrias e marcantes." },
  { t: "Liga da Justiça", a: 2001, c: ["Ação", "Ficção"], d: "Os maiores super-heróis se unem para enfrentar ameaças que nenhum deles vence sozinho." },
  { t: "Kim Possible", a: 2002, c: ["Ação", "Comédia", "Aventura"], d: "Entre a escola e as provas, uma adolescente salva o mundo de vilões excêntricos." },
  { t: "Samurai Jack", a: 2001, c: ["Ação", "Ficção", "Aventura"], d: "Lançado ao futuro por um demônio, um samurai tenta voltar ao passado para consertar tudo." },
  { t: "Gravity Falls", a: 2012, c: ["Aventura", "Comédia", "Ficção"], d: "Dois irmãos passam o verão numa cidade cheia de mistérios e criaturas estranhas." },
  { t: "Steven Universo", a: 2013, c: ["Ficção", "Drama", "Aventura"], d: "Um garoto meio humano, meio Gema, descobre o legado de sua mãe e protege a Terra." },
  { t: "Os Jetsons", a: 1962, c: ["Ficção", "Comédia"], d: "Uma família comum vive num futuro cheio de carros voadores e robôs domésticos." },
  { t: "Tom e Jerry", a: 1940, c: ["Comédia"], d: "A eterna perseguição entre um gato e um rato esperto, sem uma palavra de diálogo." },
  { t: "Looney Tunes", a: 1930, c: ["Comédia"], d: "Pernalonga, Patolino e companhia em gags clássicas da animação." },
  { t: "Os Simpsons", a: 1989, c: ["Comédia"], d: "A rotina caótica de uma família de Springfield, cheia de sátiras do dia a dia." },
  { t: "Bob Esponja", a: 1999, c: ["Comédia", "Aventura"], d: "Uma esponja animada trabalha numa lanchonete no fundo do mar e vive confusões com os amigos." },
  { t: "Turma da Mônica", c: ["Comédia", "Aventura"], d: "Mônica, Cebolinha, Cascão e Magali em brincadeiras e aventuras no bairro do Limoeiro." },
  { t: "Chaves em Desenho", a: 2006, c: ["Comédia"], d: "As trapalhadas do garoto da vila numa versão animada do clássico seriado." },
  { t: "Scooby-Doo", a: 1969, c: ["Aventura", "Comédia"], d: "Uma turma e seu cachorro medroso desvendam mistérios de supostos fantasmas." },
  { t: "Capitão Planeta", a: 1990, c: ["Ação", "Ficção"], d: "Cinco jovens com anéis elementais chamam um herói para defender o meio ambiente." },
  { t: "O Laboratório de Dexter", a: 1996, c: ["Ficção", "Comédia"], d: "Um gênio mirim esconde um laboratório secreto, mas sua irmã sempre atrapalha." },
  { t: "Os Padrinhos Mágicos", a: 2001, c: ["Comédia", "Ficção"], d: "Timmy ganha duas fadas que realizam desejos, quase sempre com resultados confusos." },
  { t: "Super Campeões", a: 1983, c: ["Esportes", "Ação"], d: "Tsubasa sonha em ser craque e levar o Japão ao topo do futebol mundial." },
  { t: "Hajime no Ippo", a: 2000, c: ["Esportes", "Drama"], d: "Um jovem tímido encontra no boxe a força para mudar sua vida." },
  { t: "Haikyuu!!", a: 2014, c: ["Esportes", "Drama"], d: "Um baixinho apaixonado por vôlei luta para provar seu valor ao lado da equipe." },
  { t: "Slam Dunk", a: 1993, c: ["Esportes", "Comédia", "Drama"], d: "Um delinquente entra no time de basquete do colégio e se descobre no esporte." },
  { t: "Kuroko no Basket", a: 2012, c: ["Esportes", "Ação"], d: "Um jogador discreto e seus companheiros enfrentam os melhores times do basquete colegial." },
  { t: "Yuri!!! on Ice", a: 2016, c: ["Esportes", "Drama"], d: "Um patinador que perdeu a confiança recebe a ajuda de um campeão para voltar às pistas." },
  { t: "Corrida Maluca", a: 1968, c: ["Esportes", "Comédia", "Aventura"], d: "Pilotos trapaceiros e bem-humorados disputam corridas absurdas ao redor do mundo." },
  { t: "Your Lie in April", a: 2014, c: ["Drama"], d: "Um pianista prodígio que perdeu a música reencontra o sentido da vida ao conhecer uma violinista livre." },
  { t: "Violet Evergarden", a: 2018, c: ["Drama", "Ficção"], d: "Uma ex-soldado escreve cartas para os outros enquanto tenta entender o que são os sentimentos." },
  { t: "Clannad", a: 2007, c: ["Drama"], d: "Um estudante desiludido ajuda garotas com seus problemas e descobre o valor da família." },
  { t: "Neon Genesis Evangelion", a: 1995, c: ["Ficção", "Drama", "Ação"], d: "Jovens pilotam robôs gigantes contra criaturas misteriosas enquanto enfrentam seus próprios medos." },
  { t: "Cowboy Bebop", a: 1998, c: ["Ficção", "Ação", "Aventura"], d: "Caçadores de recompensas viajam pelo espaço, cada um fugindo do próprio passado." },
  { t: "Steins;Gate", a: 2011, c: ["Ficção", "Drama"], d: "Um grupo de amigos descobre como mandar mensagens ao passado, com consequências enormes." },
  { t: "Pica-Pau", a: 1940, c: ["Comédia"], d: "Um pássaro de risada inconfundível apronta com todo mundo à sua volta." },
  { t: "Hey Arnold!", a: 1996, c: ["Comédia", "Drama"], d: "Um garoto de cabeça oval vive histórias do cotidiano na cidade grande." },
  { t: "Bluey", a: 2018, c: ["Comédia", "Drama"], d: "Uma cachorrinha e sua família transformam o dia a dia em brincadeiras criativas." }
];

/* ---------- utilidades ---------- */
const $ = (s) => document.querySelector(s);
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// nome do arquivo de imagem: "Avatar: A Lenda de Aang" -> imagens/avatar-a-lenda-de-aang.jpg
function slug(t) {
  return norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function imgDe(d) {
  return d.img || `imagens/${slug(d.t)}.jpg`;
}

function corDe(texto) {
  let h = 0;
  for (const ch of texto) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `linear-gradient(145deg, hsl(${h} 70% 55%), hsl(${(h + 50) % 360} 75% 40%))`;
}

/* ---------- estado ---------- */
let categoria = "Todos";
let termo = "";

/* ---------- categorias (chips) ---------- */
function montarChips() {
  const nav = $("#chips");
  nav.innerHTML = "";
  ["Todos", ...CATEGORIAS].forEach((nome) => {
    const qtd = nome === "Todos" ? DESENHOS.length : DESENHOS.filter((d) => d.c.includes(nome)).length;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (nome === categoria ? " ativo" : "");
    b.innerHTML = `${nome === "Todos" ? "🎬" : ICONES[nome]} ${nome}<small>${qtd}</small>`;
    b.onclick = () => { categoria = nome; montarChips(); desenhar(); };
    nav.appendChild(b);
  });
}

/* ---------- lista ---------- */
function filtrar() {
  const q = norm(termo.trim());
  return DESENHOS.filter((d) => {
    const okCat = categoria === "Todos" || d.c.includes(categoria);
    const okBusca = !q || norm(d.t).includes(q) || norm(d.d).includes(q) || d.c.some((c) => norm(c).includes(q));
    return okCat && okBusca;
  }).sort((a, b) => a.t.localeCompare(b.t, "pt-BR"));
}

function desenhar() {
  const lista = filtrar();
  const grade = $("#grade");
  grade.innerHTML = "";
  lista.forEach((d) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "cartao";
    el.innerHTML = `
      <div class="capa" style="background:${corDe(d.t)}">${ICONES[d.c[0]]}<img src="${imgDe(d)}" alt="" loading="lazy" onerror="this.remove()"></div>
      <div class="info">
        <h3></h3>
        <div class="tags">${d.c.map((c) => `<span class="tag">${c}</span>`).join("")}</div>
      </div>`;
    el.querySelector("h3").textContent = d.t;
    el.onclick = () => abrirDetalhe(d);
    grade.appendChild(el);
  });
  $("#vazio").hidden = lista.length > 0;
  const rotulo = categoria === "Todos" ? "no catálogo" : `em ${categoria}`;
  $("#resumo").textContent = `${lista.length} ${lista.length === 1 ? "desenho" : "desenhos"} ${rotulo}`;
}

/* ---------- detalhe ---------- */
function abrirDetalhe(d) {
  const box = $("#detalheConteudo");
  box.innerHTML = `
    <div class="det-capa" style="background:${corDe(d.t)}">
      ${ICONES[d.c[0]]}
      <img src="${imgDe(d)}" alt="" onerror="this.remove()">
      <button class="det-fechar" type="button" aria-label="Fechar">✕</button>
    </div>
    <div class="det-corpo">
      <h2></h2>
      <div class="det-meta">${d.a ? "Desde " + d.a : "Clássico"}</div>
      <div class="tags">${d.c.map((c) => `<span class="tag">${ICONES[c]} ${c}</span>`).join("")}</div>
      <p></p>
    </div>`;
  box.querySelector("h2").textContent = d.t;
  box.querySelector("p").textContent = d.d;
  box.querySelector(".det-fechar").onclick = () => $("#detalhe").close();
  $("#detalhe").showModal();
}
$("#detalhe").addEventListener("click", (e) => { if (e.target.id === "detalhe") e.target.close(); });

/* ---------- busca ---------- */
const campo = $("#busca");
campo.addEventListener("input", () => {
  termo = campo.value;
  $("#limpar").hidden = !termo;
  desenhar();
});
$("#limpar").onclick = () => { campo.value = ""; termo = ""; $("#limpar").hidden = true; desenhar(); campo.focus(); };

/* ---------- tema claro/escuro ---------- */
function aplicarTema(t) {
  document.documentElement.dataset.tema = t;
  try { localStorage.setItem("dplay-tema", t); } catch (e) {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t === "escuro" ? "#0e0b1a" : "#7c3aed";
}
$("#btnTema").onclick = () => aplicarTema(document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro");
aplicarTema(document.documentElement.dataset.tema);

/* ---------- início ---------- */
montarChips();
desenhar();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
