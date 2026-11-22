/* ============================================================
   MAJESTADE FLUTUANTE — script unico, compartilhado pelas paginas.
   Todo bloco sai cedo se o elemento dele nao existir na pagina.
   ============================================================ */

/* ============================================================
   CONFIG — os dados do negocio ficam aqui, num lugar so
   ============================================================ */
const CONFIG = {
  /* o numero DELE, regra 3. +55 67 9206-3535 (Fabio).
     ⚠️ Os arquivos antigos do Corujao registram 99206-3535, com um 9 a
     mais. O WhatsApp so encontra a conversa por 9206-3535, entao e este
     que vale. Conferir com ele antes de publicar. */
  whatsapp: "556792063535",
  /* as mensagens em PORTUGUES. As de ingles e espanhol ficam no I18N,
     embaixo, com as mesmas chaves. */
  mensagens: {
    topo:      "Oi! Vi o site de vocês e queria saber sobre o flutuante.",
    hero:      "Oi! Queria saber se tem data livre no Majestade. Somos [nº] pessoas, de [data] a [data].",
    /* as duas abaixo eram NOTAS na tela ("ainda nao sabemos responder...").
       Viraram pergunta clicavel: o hospede pergunta, o Fabio responde. As
       respostas estao na pauta (comercial/pauta-reuniao.md). */
    regras:    "Oi! Antes de reservar: qual a diária mínima, como é o pagamento e como funciona o cancelamento?",
    bordo:     "Oi! Tenho umas dúvidas sobre o flutuante: tem energia a noite toda? O que é bom levar?",
    comer:     "Oi! Queria saber sobre as refeições a bordo: almoço, jantar e o que dá pra programar.",
    chegar:    "Oi! Queria saber como chego até o flutuante e onde deixo o carro.",
    fim:       "Oi! Queria reservar o Majestade. Entrada [data], saída [data], [nº] pessoas.",
    rodape:    "Oi! Queria falar com vocês sobre o flutuante.",
    dados:     "Oi! Tenho uma pergunta sobre os meus dados no site do Majestade.",
    pacote:    "Oi! Vi no site o pacote fechado de pesca: 4 noites e 3 dias de pesca, R$ 3.500 por pessoa para grupo de 16. Somos [nº] pessoas e queremos ir a partir de [data].",
    /* 18/11/2026: evento e pesca a noite. O que o site ainda nao sabe
       responder (tipos de evento, lotacao, valor, decoracao, horario da
       pesca a noite) vai como pergunta: o Fabio responde. */
    evento:    "Oi! Vi no site que o Majestade recebe eventos. Queria comemorar [o quê], com [nº] pessoas, em [data]. Como funciona e qual o valor?",
    decoracao: "Oi! Vi no site as fotos da festa no deck do Majestade. O que entra na decoração de um evento e o que a gente leva?",
    noite:     "Oi! Vi no site a pesca à noite. Como funciona, em que horário, e ela entra no pacote?"
  },
  /* O BOTAO DO QUADRO DE PERNOITE leva a opcao MARCADA para a mensagem.
     {preco} sai do texto da opcao na pagina: mudou o preco no HTML, a
     mensagem acompanha sozinha. {item} vem de ITENS, pelo value do radio. */
  mensagensDePreco: {
    pernoite: "Oi! Vi no site o pernoite em {item}, {preco} por pessoa com café da manhã. Tem data livre? Somos [nº] pessoas, de [data] a [data]."
  }
};

/* ============================================================
   INTEGRACOES — TODAS DESLIGADAS (regra 6 e regra 8 / LGPD)
   Nada aqui coleta dado. O formulario nao existe de proposito:
   tudo vai direto pro WhatsApp, entao nao ha o que guardar.

   GOOGLE ANALYTICS (o Joao escolheu ter, 06/10/2026 -- conta DELE):
   o aviso de cookies e a politica de privacidade JA ESTAO PRONTOS.
   Para ligar:
     1. id: "G-XXXXXXXXXX" (analytics.google.com > Administrador >
        Fluxos de dados > o site) e ativo: true, aqui embaixo
     2. no gerar-paginas.py, POLITICA_DATA_COM_GA = a data do dia
     3. python gerar-paginas.py  (a politica passa a falar do GA)
     4. publicar
   Ligado, o aviso aparece sozinho e o GA so carrega DEPOIS do
   "Aceitar"; "Recusar" e igual de facil (veja "AVISO DE COOKIES").

   metaPixel e mapa NAO tem codigo: ligar = pedir ao Claude, porque
   precisam entrar no aviso e na politica antes.
   ============================================================ */
const INTEGRACOES = {
  googleAnalytics: { ativo:true, id:"G-H3YVYRFYSD" },  /* ligado 22/11/2026, conta do Joao */
  metaPixel:       { ativo:false, id:"" },
  mapa:            { ativo:false },   /* embed do Google manda o IP pra fora */
  motorDeReserva:  { ativo:false, url:"" }
};

/* ============================================================
   IDIOMAS — cada lingua tem a SUA pagina: / (portugues), /en/ e /es/.
   O texto ja vem traduzido no HTML: o gerar-paginas.py le o traducoes.py
   e escreve site/en/ e site/es/ (06/10/2026; antes a troca era feita
   aqui, na tela, e o Google so via o portugues).
   Aqui ficam so as frases que o JS monta na hora: as mensagens de
   WhatsApp, a frase da barra de reserva e o botao do pernoite.
   A lingua da vez e a da pagina (<html lang>). Sem cookie e sem
   localStorage: o rodape diz "nao guarda nenhum dado seu", e continua
   verdade.
   ============================================================ */
const ITENS = {
  pt: { i1: "camarote para uma pessoa", i2: "camarote com 2 pessoas", i3: "camarote com 3 pessoas", i46: "camarote com 4, 5 ou 6 pessoas" },
  en: { i1: "a cabin for one person", i2: "a cabin for 2 people", i3: "a cabin for 3 people", i46: "a cabin for 4, 5 or 6 people" },
  es: { i1: "camarote para una persona", i2: "camarote para 2 personas", i3: "camarote para 3 personas", i46: "camarote para 4, 5 o 6 personas" }
};

const MESES = {
  pt: ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]
};

/* a frase de reserva: plural na tela e a mensagem que ela monta */
const FRASE = {
  pt: { pessoa: ["pessoa","pessoas"], noite: ["noite","noites"],
        abre: "Oi! Queria reservar o Majestade: ", fecha: ". Tem vaga?",
        abrePesca: "Oi! Queria reservar o pacote de pesca do Majestade: ",
        abreEvento: "Oi! Queria fazer um evento no Majestade: ",
        combinar: "em data a combinar",
        data: function (d, m, a) { return "a partir de " + d + "/" + m + "/" + a; } },
  en: { pessoa: ["person","people"], noite: ["night","nights"],
        abre: "Hi! I'd like to book the Majestade: ", fecha: ". Is there availability?",
        abrePesca: "Hi! I'd like to book the Majestade fishing package: ",
        abreEvento: "Hi! I'd like to hold an event on the Majestade: ",
        combinar: "dates to be arranged",
        data: function (d, m, a) { return "from " + Number(d) + " " + MESES.en[m - 1] + " " + a; } },
  es: { pessoa: ["persona","personas"], noite: ["noche","noches"],
        abre: "¡Hola! Quiero reservar el Majestade: ", fecha: ". ¿Hay lugar?",
        abrePesca: "¡Hola! Quiero reservar el paquete de pesca del Majestade: ",
        abreEvento: "¡Hola! Quiero hacer un evento en el Majestade: ",
        combinar: "fecha a coordinar",
        data: function (d, m, a) { return "a partir del " + Number(d) + " de " + MESES.es[m - 1] + " de " + a; } }
};

/* o botao do quadro de pernoite: "Reservar para 2 pessoas". O {q} e o
   texto da opcao marcada, ja na lingua da vez. */
const RESERVAR_PARA = { pt: "Reservar para {q}", en: "Book for {q}", es: "Reservar para {q}" };

/* as mensagens de WhatsApp em ingles e espanhol (as em portugues estao no
   CONFIG, la em cima), com as mesmas chaves */
const I18N = {
  en: {
    msg: {
      topo:      "Hi! I saw your website and would like to know more about the floating hotel.",
      hero:      "Hi! I'd like to know if Majestade has dates available. We are [number] people, from [date] to [date].",
      regras:    "Hi! Before booking: what is the minimum stay, how does payment work and what is the cancellation policy?",
      bordo:     "Hi! I have a few questions about the floating hotel: is there power all night? What should I bring?",
      comer:     "Hi! I'd like to know about meals on board: lunch, dinner and what can be arranged.",
      chegar:    "Hi! I'd like to know how to get to the floating hotel and where to leave the car.",
      fim:       "Hi! I'd like to book Majestade. Check-in [date], check-out [date], [number] people.",
      rodape:    "Hi! I'd like to talk to you about the floating hotel.",
      dados:     "Hi! I have a question about my data on the Majestade website.",
      pacote:    "Hi! I saw on the website the all-inclusive fishing package: 4 nights and 3 days of fishing, R$ 3,500 per person for a group of 16. We are [number] people and would like to go from [date].",
      evento:    "Hi! I saw on the website that Majestade hosts events. I'd like to celebrate [what], with [number] people, on [date]. How does it work and what is the price?",
      decoracao: "Hi! I saw the party photos on the Majestade website. What is included in the decoration for an event, and what should we bring?",
      noite:     "Hi! I saw night fishing on the website. How does it work, at what time, and is it part of the package?"
    },
    preco: { pernoite: "Hi! I saw on the website the overnight stay in {item}, {preco} per person with breakfast. Are there dates available? We are [number] people, from [date] to [date]." }
  },
  es: {
    msg: {
      topo:      "¡Hola! Vi su sitio y quería saber sobre el hotel flotante.",
      hero:      "¡Hola! Quería saber si hay fechas disponibles en el Majestade. Somos [nº] personas, del [fecha] al [fecha].",
      regras:    "¡Hola! Antes de reservar: ¿cuál es la estadía mínima, cómo es el pago y cómo funciona la cancelación?",
      bordo:     "¡Hola! Tengo algunas dudas sobre el hotel flotante: ¿hay energía toda la noche? ¿Qué conviene llevar?",
      comer:     "¡Hola! Quería saber sobre las comidas a bordo: almuerzo, cena y qué se puede coordinar.",
      chegar:    "¡Hola! Quería saber cómo llegar al hotel flotante y dónde dejar el auto.",
      fim:       "¡Hola! Quiero reservar el Majestade. Entrada [fecha], salida [fecha], [nº] personas.",
      rodape:    "¡Hola! Quería hablar con ustedes sobre el hotel flotante.",
      dados:     "¡Hola! Tengo una pregunta sobre mis datos en el sitio del Majestade.",
      pacote:    "¡Hola! Vi en el sitio el paquete cerrado de pesca: 4 noches y 3 días de pesca, R$ 3.500 por persona para grupo de 16. Somos [nº] personas y queremos ir a partir del [fecha].",
      evento:    "¡Hola! Vi en el sitio que el Majestade recibe eventos. Quiero celebrar [qué], con [nº] personas, el [fecha]. ¿Cómo funciona y cuál es el precio?",
      decoracao: "¡Hola! Vi en el sitio las fotos de la fiesta en la terraza del Majestade. ¿Qué incluye la decoración de un evento y qué llevamos nosotros?",
      noite:     "¡Hola! Vi en el sitio la pesca nocturna. ¿Cómo funciona, en qué horario, y entra en el paquete?"
    },
    preco: { pernoite: "¡Hola! Vi en el sitio la estadía en {item}, {preco} por persona con desayuno. ¿Hay fechas disponibles? Somos [nº] personas, del [fecha] al [fecha]." }
  }
};

/* a lingua da PAGINA: <html lang="en"> em /en/, "es" em /es/, "pt-BR" no resto */
var LANG = (document.documentElement.lang || "pt").slice(0, 2);
if (LANG !== "en" && LANG !== "es") LANG = "pt";

function linkZap(texto) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto);
}

/* ---- os botoes de WhatsApp: mensagem da secao, na lingua da vez (regra 5).
   O href ja vem do HTML com o numero; se o JS falhar, abre a conversa
   do mesmo jeito, so que sem a mensagem escrita. ---- */
function atualizarZaps() {
  var msg = LANG === "pt" ? CONFIG.mensagens : I18N[LANG].msg;
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var chave = el.getAttribute("data-wa");
    el.href = linkZap(msg[chave] || msg.topo);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
  /* o botao do quadro de pernoite: item e preco vem da opcao marcada,
     que o bloco "escolhe e reserva" (embaixo) copia para data-item e
     data-preco */
  var modelos = LANG === "pt" ? CONFIG.mensagensDePreco : I18N[LANG].preco;
  document.querySelectorAll("[data-wa-preco]").forEach(function (a) {
    var modelo = modelos[a.getAttribute("data-wa-preco")];
    var valor = a.getAttribute("data-preco");
    var item = ITENS[LANG][a.getAttribute("data-item")];
    if (!modelo || !valor || !item) return;
    a.href = linkZap(modelo.replace("{item}", item).replace("{preco}", valor));
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

/* ---- cabecalho ganha fundo ao descolar do topo ---- */
(function () {
  var topo = document.querySelector(".topo");
  if (!topo) return;
  var pedido = null;
  function pinta() {
    pedido = null;
    topo.classList.toggle("preso", window.scrollY > 30);
  }
  window.addEventListener("scroll", function () {
    if (pedido === null) pedido = requestAnimationFrame(pinta);
  }, { passive: true });
  pinta();
})();

/* ⚠️ SEM "APARECER AO ROLAR" E SEM TITULO PALAVRA POR PALAVRA.
   Os dois existiam aqui ate 24/09/2026 e sairam de proposito: a pesquisa
   sobre "cara de IA" (Anthropic, Impeccable, 34 comentarios no Reddit)
   aponta os dois como assinatura de site gerado. A pagina tinha 48
   elementos subindo ao rolar. Movimento agora e UM so: a entrada da capa,
   feita no CSS (.hero__in). Nao recolocar sem motivo que o visitante sinta. */

/* ---- o quadro de pernoite: escolhe e reserva (opcao D, 25/09/2026) ----
   As opcoes sao radio de verdade; o botao embaixo diz para quantos e a
   reserva e leva a opcao marcada para a mensagem do WhatsApp. Serve a
   home e a pagina de camarotes (o gerador copia o bloco da home). */
(function () {
  var quadros = document.querySelectorAll(".escolha");
  if (!quadros.length) return;

  function atualizar() {
    quadros.forEach(function (q) {
      var marcado = q.querySelector("input:checked");
      var bt = q.querySelector(".escolha__bt");
      if (!marcado || !bt) return;
      var opcao = q.querySelector('label[for="' + marcado.id + '"]');
      bt.setAttribute("data-item", marcado.value);
      bt.setAttribute("data-preco", opcao.querySelector("b").textContent.trim());
      bt.querySelector(".escolha__txt").textContent =
        RESERVAR_PARA[LANG].replace("{q}", opcao.querySelector(".lugar__q").textContent.trim());
    });
  }
  quadros.forEach(function (q) {
    q.addEventListener("change", function () { atualizar(); atualizarZaps(); });
  });
  atualizar();
})();

/* ---- a barra de reserva ----
   Pessoas, noites e chegada viram a mensagem do WhatsApp. NADA e guardado nem enviado a lugar nenhum:
   o site so monta o texto e abre a conversa (regra 8).

   ⚠️ DIA E MES EM LISTA, NAO <input type="date">. O campo de data do
   navegador mostra o formato da lingua do COMPUTADOR de quem visita -- num
   Windows em ingles aparecia mm/dd/yyyy, e brasileiro le 10/12 como 10 de
   dezembro. Em lista, e sempre "12 de outubro", em qualquer navegador.
   O ano nao se pergunta: se o dia ja passou este ano, e o do ano que vem. */
/* desde a capa E (08/11/2026) sao DUAS barras na home: a da capa e a do
   fim. O mesmo codigo serve as duas. */
document.querySelectorAll("form.pedido").forEach(function (f) {

  function anoDe(dia, mes) {
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var a = hoje.getFullYear();
    return new Date(a, mes - 1, dia) < hoje ? a + 1 : a;
  }

  /* 31 de fevereiro nao existe: os dias que o mes nao tem ficam desligados */
  function ajustarDias() {
    var mes = parseInt(f.mes.value, 10);
    var diaEscolhido = parseInt(f.dia.value, 10);
    var ultimo = 31;
    if (mes) {
      var ano = anoDe(1, mes);
      ultimo = new Date(ano, mes, 0).getDate();
    }
    Array.prototype.forEach.call(f.dia.options, function (o) {
      if (o.value) o.disabled = parseInt(o.value, 10) > ultimo;
    });
    if (diaEscolhido > ultimo) f.dia.value = "";
  }

  /* pesca, so hospedagem ou evento (18/11/2026): muda o comeco da mensagem
     e o numero de noites que ja vem marcado (4 no pacote, 2 no pernoite,
     1 no evento) */
  function tipoAtual() {
    var m = f.querySelector('input[name="tipo"]:checked');
    return m ? m.value : "hospedagem";
  }
  Array.prototype.forEach.call(f.querySelectorAll('input[name="tipo"]'), function (r) {
    r.addEventListener("change", function () {
      var t = tipoAtual();
      f.noites.value = t === "pesca" ? "4" : t === "evento" ? "1" : "2";
    });
  });

  f.addEventListener("change", function (e) { if (e.target === f.mes) ajustarDias(); });

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var F = FRASE[LANG];
    var p = parseInt(f.pessoas.value, 10), n = parseInt(f.noites.value, 10);
    var dia = parseInt(f.dia.value, 10), mes = parseInt(f.mes.value, 10);
    /* sem verbo conjugado: em lista, qualquer numero funciona, e campo
       apagado so some da frase em vez de entorta-la */
    var partes = [];
    if (p > 0) partes.push(p + " " + (p === 1 ? F.pessoa[0] : F.pessoa[1]));
    if (n > 0) partes.push(n + " " + (n === 1 ? F.noite[0] : F.noite[1]));
    if (dia && mes) {
      var dd = dia < 10 ? "0" + dia : String(dia), mm = mes < 10 ? "0" + mes : String(mes);
      partes.push(F.data(dd, LANG === "pt" ? mm : mes, anoDe(dia, mes)));
    } else {
      partes.push(F.combinar);
    }
    var tipo = tipoAtual();
    var abre = tipo === "pesca" ? F.abrePesca : tipo === "evento" ? F.abreEvento : F.abre;
    window.open(linkZap(abre + partes.join(", ") + F.fecha), "_blank", "noopener");
  });

  ajustarDias();
});

/* ---- AVISO DE COOKIES (regra 8, LGPD) ----
   So existe com o Google Analytics LIGADO no INTEGRACOES. Desligado, o site
   nao pergunta nada, porque nao ha o que perguntar.
   - O GA so carrega DEPOIS do "Aceitar". Antes disso, nenhum pedido sai
     para o Google (nem preconnect).
   - "Recusar" e "Aceitar": mesmo desenho, mesmo tamanho, lado a lado.
   - A escolha fica no navegador (localStorage "majestade-cookies"), com a
     data e a VERSAO da politica: e o registro do consentimento. Mudou a
     politica de um jeito que pede novo aceite, suba a VERSAO.
   - "Preferencias de cookies", no rodape, reabre o aviso: retirar e tao
     facil quanto dar. Recusou depois de aceitar: o GA para na hora e os
     cookies dele (_ga, _ga_XXXX) sao apagados.
   O texto do aviso e do botao mora no HTML (<template>), traduzido pelo
   gerar-paginas.py como o resto da pagina. ---- */
(function () {
  if (!INTEGRACOES.googleAnalytics.ativo) return;
  var ga = INTEGRACOES.googleAnalytics;
  if (!/^G-[A-Z0-9]{4,}$/.test(ga.id)) return;
  var CHAVE = "majestade-cookies", VERSAO = 1;
  var raiz = document.documentElement, quemAbriu = null;

  function ler() {
    try {
      var v = JSON.parse(localStorage.getItem(CHAVE));
      return v && v.versao === VERSAO ? v : null;
    } catch (e) { return null; }
  }
  function gravar(escolha) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ escolha: escolha, data: new Date().toISOString(), versao: VERSAO }));
    } catch (e) { /* navegador sem localStorage: pergunta de novo na proxima pagina */ }
  }

  function ligarGA() {
    if (!INTEGRACOES.googleAnalytics.ativo || window.__gaMajestade) return;  /* portao: so depois do Aceitar */
    window.__gaMajestade = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga.id, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 395 * 24 * 60 * 60 });
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga.id); document.head.appendChild(s);
  }
  function desligarGA() {
    window["ga-disable-" + ga.id] = true;   /* para de medir nesta pagina */
    var partes = location.hostname.split(".");
    document.cookie.split(";").forEach(function (c) {
      var nome = c.split("=")[0].trim();
      if (nome !== "_ga" && nome.indexOf("_ga_") !== 0) return;
      document.cookie = nome + "=; Max-Age=0; path=/";
      for (var i = 0; i < partes.length - 1; i++) {
        document.cookie = nome + "=; Max-Age=0; path=/; domain=." + partes.slice(i).join(".");
      }
    });
  }

  /* a altura do aviso, para o botao do WhatsApp e o fim da pagina nao
     ficarem escondidos atras dele no celular */
  function medir() {
    var a = document.querySelector(".aviso-cookies");
    if (a) raiz.style.setProperty("--aviso-h", a.offsetHeight + "px");
  }
  function fechar() {
    var a = document.querySelector(".aviso-cookies");
    if (a) a.remove();
    raiz.classList.remove("com-aviso-cookies");
    window.removeEventListener("resize", medir);
    if (quemAbriu) { quemAbriu.focus(); quemAbriu = null; }
  }
  function escolher(escolha) {
    gravar(escolha);
    if (escolha === "aceito") ligarGA(); else desligarGA();
    fechar();
  }
  function mostrar(origem) {
    var t = document.getElementById("aviso-cookies");
    if (!t || document.querySelector(".aviso-cookies")) return;
    var aviso = t.content.firstElementChild.cloneNode(true);
    aviso.querySelectorAll("[data-escolha]").forEach(function (b) {
      b.addEventListener("click", function () { escolher(b.getAttribute("data-escolha")); });
    });
    /* primeiro no corpo da pagina: e o primeiro lugar que o Tab e o leitor
       de tela encontram. Na tela, ele fica embaixo (position: fixed). */
    document.body.insertBefore(aviso, document.body.firstChild);
    raiz.classList.add("com-aviso-cookies");
    medir();
    window.addEventListener("resize", medir, { passive: true });
    if (origem) { quemAbriu = origem; aviso.querySelector("[data-escolha]").focus(); }
  }

  /* rodape: "Preferencias de cookies" */
  var tb = document.getElementById("botao-cookies"), fim = document.querySelector(".rod__fim");
  if (tb && fim) {
    var bt = tb.content.firstElementChild.cloneNode(true);
    bt.addEventListener("click", function () { mostrar(bt); });
    fim.appendChild(bt);
  }

  var atual = ler();
  if (!atual) mostrar(null);
  else if (atual.escolha === "aceito") ligarGA();
})();

/* ---- FOTO GRANDE: tocar numa foto abre ela maior (pedido do Joao, 06/10/2026) ----
   E o <dialog> do proprio navegador, sem biblioteca (regra 1): ele prende o
   foco e fecha no Esc. Fecha tambem no X, tocando fora da foto e no "voltar"
   do celular -- quem aperta voltar espera fechar a foto, nao sair do site.
   NUNCA AMPLIA a foto alem dos pixels dela (memoria "nunca ampliar imagem"):
   o maximo na tela e a largura do maior arquivo dividida pela densidade da
   tela (num Mac, 1600px viram 800 na tela, nitidos). Sem animacao: o site tem
   um movimento so, o da capa. Sem legenda, como no resto do site.
   So as fotos dentro de <figure>: a capa fica de fora, ela ja e grande.
   Os textos (Fechar, Ver foto maior) moram no <template id="foto-grande">,
   traduzidos pelo gerar-paginas.py. ---- */
(function () {
  var molde = document.getElementById("foto-grande");
  var fotos = document.querySelectorAll("figure picture");
  if (!molde || !fotos.length || !window.HTMLDialogElement) return;
  var rotulo = molde.content.querySelector("[data-rotulo]").textContent.trim();
  var caixa = molde.content.querySelector("dialog").cloneNode(true);
  var fechar = caixa.querySelector(".foto-grande__fechar");
  document.body.appendChild(caixa);
  var aberta = null, quemAbriu = null, comHistorico = false;

  function maiorArquivo(img) {
    var maior = 0;
    (img.getAttribute("srcset") || "").split(",").forEach(function (c) {
      var w = parseInt((c.trim().split(/\s+/)[1] || ""), 10);
      if (w > maior) maior = w;
    });
    return maior || img.naturalWidth || img.width;
  }

  function abrir(pic, origem) {
    var img = pic.querySelector("img");
    /* o width/height do HTML dizem o formato da foto (3:2, 4:5, 4:3) */
    var proporcao = Number(img.getAttribute("width")) / Number(img.getAttribute("height"));
    /* ...mas nunca MENOR do que ela ja aparece na pagina (o beliche tem 960px:
       num iPhone, 960 / 3 daria 320, menos que os 335 da pagina) */
    var limite = Math.max(maiorArquivo(img) / (window.devicePixelRatio || 1), img.getBoundingClientRect().width);
    /* no celular, de ponta a ponta; em cima e embaixo fica a faixa do X (72px),
       para ele nunca cobrir a foto */
    var lados = window.innerWidth < 600 ? 0 : 48;
    var w = Math.floor(Math.min(limite, window.innerWidth - lados, (window.innerHeight - 144) * proporcao));
    var copia = pic.cloneNode(true);
    copia.querySelectorAll("source, img").forEach(function (el) { el.setAttribute("sizes", w + "px"); });
    var grande = copia.querySelector("img");
    grande.removeAttribute("loading");
    grande.style.width = w + "px";
    grande.style.height = Math.round(w / proporcao) + "px";
    /* enquanto a grande chega (4G), a da pagina, que ja esta baixada, segura o lugar */
    if (img.currentSrc) grande.style.background = 'center / cover no-repeat url("' + img.currentSrc + '")';
    caixa.insertBefore(copia, fechar);
    caixa.setAttribute("aria-label", img.alt);
    aberta = copia;
    quemAbriu = origem;
    document.documentElement.classList.add("com-foto-grande");
    caixa.showModal();
    fechar.focus();
    try { history.pushState({ fotoGrande: true }, ""); comHistorico = true; } catch (e) { comHistorico = false; }
  }

  caixa.addEventListener("close", function () {
    document.documentElement.classList.remove("com-foto-grande");
    if (aberta) { aberta.remove(); aberta = null; }
    if (comHistorico) { comHistorico = false; history.back(); }
    if (quemAbriu) { quemAbriu.focus(); quemAbriu = null; }
  });
  /* o "voltar" do celular fecha a foto */
  window.addEventListener("popstate", function () {
    if (caixa.open) { comHistorico = false; caixa.close(); }
  });
  fechar.addEventListener("click", function () { caixa.close(); });
  /* tocar no escuro em volta fecha; tocar na foto nao (da para dar zoom) */
  caixa.addEventListener("click", function (e) { if (e.target === caixa) caixa.close(); });

  fotos.forEach(function (pic) {
    var img = pic.querySelector("img");
    if (!img) return;
    var bt = document.createElement("button");
    bt.type = "button";
    bt.className = "ampliar";
    bt.setAttribute("aria-label", rotulo + ": " + img.alt);
    pic.parentNode.insertBefore(bt, pic);
    bt.appendChild(pic);
    bt.insertAdjacentHTML("beforeend", '<span class="ampliar__icone" aria-hidden="true"><svg><use href="#i-ampliar"/></svg></span>');
    bt.addEventListener("click", function () { abrir(pic, bt); });
  });
})();

/* ---- as mensagens de WhatsApp na lingua da pagina. Depois do quadro de
   pernoite, que acerta o item e o preco do botao dele. ---- */
atualizarZaps();

/* ---- link antigo com ?lang=en numa pagina em portugues vai para a versao
   certa (ate 06/10/2026 o site trocava de lingua assim) ---- */
(function () {
  if (LANG !== "pt") return;
  try {
    var q = new URL(window.location.href).searchParams.get("lang");
    if (q === "en" || q === "es") window.location.replace("/" + q + window.location.pathname + window.location.hash);
  } catch (e) {}
})();

/* ---- ano do rodape ---- */
(function () {
  var a = document.getElementById("ano");
  if (a) a.textContent = new Date().getFullYear();
})();

/* ============================================================
   VIDEO DA CAPA (08/11/2026). O <video> do index.html vem com
   preload="none": nada e baixado ate aqui. So liga se:
   - a pessoa NAO pediu movimento reduzido no celular/computador;
   - NAO esta em economia de dados nem em internet 2G;
   - a pagina ja terminou de carregar (o video nao disputa a capa e as
     fontes na primeira visita em 4G).
   Fora isso, fica a foto (o primeiro quadro) e pronto.
   O botao pausa/continua (WCAG 2.2.2) e a escolha vale ate sair da pagina.
   Fora da tela, o video para sozinho (bateria e dados) e volta ao reaparecer.
   ============================================================ */
(function () {
  var caixa = document.querySelector(".hero__bg");
  var video = caixa && caixa.querySelector(".hero__video");
  if (!video || !video.play) return;
  var rede = navigator.connection || {};
  if (rede.saveData || /(^|-)2g$/.test(rede.effectiveType || "")) return;
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (calmo.matches) return;

  var TXT = {
    pt: { pausar: "Pausar o vídeo", tocar: "Continuar o vídeo" },
    en: { pausar: "Pause the video", tocar: "Play the video" },
    es: { pausar: "Pausar el video", tocar: "Reanudar el video" }
  }[LANG];
  var ICONE = {
    pausar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
    tocar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>'
  };
  var pausadoPelaPessoa = false, naTela = true, bt = null;

  function desenhar() {
    var parado = video.paused;
    bt.innerHTML = parado ? ICONE.tocar : ICONE.pausar;
    bt.setAttribute("aria-label", parado ? TXT.tocar : TXT.pausar);
  }
  function tocar() {
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* o navegador recusou o autoplay: fica a foto */ });
  }

  function ligar() {
    video.addEventListener("playing", function () { caixa.classList.add("tocando"); desenhar(); });
    video.addEventListener("pause", desenhar);
    bt = document.createElement("button");
    bt.type = "button";
    bt.className = "hero__pausa";
    bt.addEventListener("click", function () {
      if (video.paused) { pausadoPelaPessoa = false; tocar(); }
      else { pausadoPelaPessoa = true; video.pause(); }
    });
    caixa.appendChild(bt);
    desenhar();
    tocar();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        naTela = e[0].isIntersecting;
        if (!naTela) video.pause();
        else if (!pausadoPelaPessoa) tocar();
      }).observe(caixa);
    }
    /* se a pessoa ligar o movimento reduzido com a pagina aberta, para tudo */
    if (calmo.addEventListener) calmo.addEventListener("change", function (m) {
      if (m.matches) { video.pause(); caixa.classList.remove("tocando"); bt.remove(); }
    });
  }

  if (document.readyState === "complete") ligar();
  else window.addEventListener("load", ligar);
})();

/* ---- o botao verde do WhatsApp some enquanto a barra de reserva da capa
   esta na tela (auditoria 18/11/2026: no celular ele cobria "Pessoas") ---- */
(function () {
  var zap = document.querySelector(".zap");
  var barra = document.querySelector(".pedido--capa");
  if (!zap || !barra || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(function (e) {
    zap.classList.toggle("zap--longe", e[0].isIntersecting);
  }).observe(barra);
})();
