const TOTAL = 182;
const pagePath = n => `assets/pages/page-${String(n).padStart(3,'0')}.webp`;

const reviewNotes = {
  1:[{kind:'context',tag:'PRECISÃO COSMOLÓGICA',title:'O Big Bang não foi uma explosão num espaço vazio',body:'A imagem pode sugerir matéria a explodir a partir de um ponto num espaço preexistente. O modelo descreve a expansão do próprio espaço a partir de um estado inicial extremamente quente e denso.',suggestion:'Explicitar que não se trata de uma explosão convencional a partir de um centro no espaço.'}],
  8:[{kind:'context',tag:'NUCLEOSSÍNTESE ESTELAR',title:'A origem dos elementos está simplificada',body:'A fusão estelar produz elementos até ao grupo do ferro em diferentes fases. Muitos elementos mais pesados dependem de processos de captura de neutrões e de outros eventos astrofísicos.',suggestion:'Distinguir a fusão no interior das estrelas dos processos que produzem elementos mais pesados.'}],
  9:[{kind:'correction',tag:'CORREÇÃO CIENTÍFICA',title:'O esgotamento do combustível não conduz sempre a uma supernova',body:'A sequência pode sugerir que o esgotamento de hidrogénio e hélio provoca diretamente o colapso. Nas estrelas massivas, o colapso está associado à evolução do núcleo, incluindo a formação de um núcleo de ferro que já não consegue sustentar a estrela por fusão. Nem todas as estrelas terminam em supernovas.',suggestion:'Descrever a evolução do núcleo e limitar a sequência às estrelas massivas que podem sofrer colapso do núcleo.'}],
  10:[{kind:'correction',tag:'CORREÇÃO CIENTÍFICA',title:'As supernovas não são a única via de dispersão',body:'A página atribui às supernovas, de forma demasiado abrangente, a dispersão dos elementos químicos produzidos pelas estrelas.',suggestion:'Incluir também ventos estelares, estrelas evoluídas e fusões de estrelas de neutrões, entre outros processos.'}],
  23:[{kind:'context',tag:'RESSALVA DINÂMICA',title:'O efeito estabilizador da Lua exige qualificação',body:'A Lua pode contribuir para a estabilidade da obliquidade terrestre em escalas longas. A magnitude desse efeito, porém, depende dos modelos dinâmicos considerados.',suggestion:'Evitar apresentar a estabilização do eixo como consequência direta, absoluta e sem incerteza.'}],
  25:[{kind:'context',tag:'HIPÓTESE EM DEBATE',title:'Grande Bombardeamento Tardio',body:'O intervalo de 4,1 a 3,8 mil milhões de anos não deve ser apresentado como uma cronologia definitivamente estabelecida. A própria existência, intensidade e delimitação do chamado bombardeamento tardio são debatidas.',suggestion:'Manter explícito o caráter hipotético e controverso do modelo.'}],
  26:[{kind:'correction',tag:'CORREÇÃO CIENTÍFICA',title:'Composição da atmosfera primitiva',body:'A atmosfera primitiva era praticamente desprovida de oxigénio livre, mas não existe consenso que permita fixar uma composição percentual única ou descrevê-la simplesmente como fortemente redutora.',suggestion:'Retirar percentagens excessivamente específicas ou identificá-las claramente como um cenário hipotético.'}],
  27:[{kind:'context',tag:'CRONOLOGIA ESTIMADA',title:'Formação dos primeiros oceanos',body:'O intervalo de 4,2–4,0 mil milhões de anos deve ser tratado como estimativa. É necessário distinguir evidências de água líquida muito antiga da data exata em que se formaram oceanos globais estáveis.',suggestion:'Apresentar a data como aproximação, não como marco cronológico fechado.'}],
  29:[{kind:'context',tag:'ORIGEM DA VIDA',title:'As etapas não são uma reconstrução histórica observada',body:'A sequência de etapas sobre a origem da vida deve ser lida como modelo explicativo. Moléculas orgânicas, protocélulas e sistemas pré-celulares não constituem uma sequência histórica diretamente observada. Os exemplos de metano e amónia também exigem contextualização quanto aos ambientes propostos.',suggestion:'Separar claramente evidência experimental, hipótese científica e desconhecido.'}],
  40:[{kind:'context',tag:'CONTEXTUALIZAÇÃO',title:'Evitar sugerir um único cenário oceânico',body:'A expressão “oceano primitivo” pode induzir a ideia de que o ambiente dominante da origem da vida é conhecido. Há hipóteses que envolvem ambientes oceânicos, fontes hidrotermais, superfícies minerais e ambientes com ciclos de hidratação e secagem.',suggestion:'Indicar que não existe consenso sobre o cenário ambiental dominante.'}],
  41:[{kind:'editorial',tag:'CORREÇÃO EDITORIAL / DIAGRAMAÇÃO',title:'Sobreposição entre o texto e a nota científica',body:'Na página 41, o texto da coluna “O que acontece nesta etapa” invade a coluna “Nota científica”. A leitura fica comprometida e algumas palavras parecem fundidas. O conteúdo científico da nota — evolução parcialmente conjunta de replicação, metabolismo e compartimentalização — é pertinente, mas a composição precisa de ser refeita.',suggestion:'Aumentar a separação entre colunas, rever largura e corpo tipográfico e confirmar a exportação final.'}],
  47:[{kind:'context',tag:'EVIDÊNCIA E INFERÊNCIA',title:'As primeiras células são reconstruídas indiretamente',body:'É plausível que os primeiros organismos fossem unicelulares e sem núcleo, mas a organização concreta dessas células não é diretamente conhecida. Convém distinguir evidência fóssil, inferência filogenética e hipótese sobre o metabolismo inicial.',suggestion:'Manter a ressalva de que a interpretação das evidências mais antigas continua em debate.'}],
  50:[{kind:'context',tag:'ENDOSSIMBIOSE',title:'Mitocôndrias e plastídios: eventos distintos',body:'A nota atual refere características de origem bacteriana, mas a explicação está demasiado compacta. A origem das mitocôndrias e a origem dos plastídios (incluindo os cloroplastos) correspondem a eventos endossimbióticos distintos, ocorridos em linhagens e contextos diferentes.',suggestion:'Separar os dois processos e evitar sugerir que mitocôndrias e cloroplastos surgiram no mesmo evento.'}],
  62:[{kind:'correction',tag:'ATUALIZAÇÃO CRONOLÓGICA',title:'Atualizar o início do Cambriano',body:'O texto indica “por volta de 541 milhões de anos”. A escala estratigráfica internacional atualmente utilizada situa o início do Cambriano em aproximadamente 538,8 milhões de anos.',suggestion:'Substituir 541 Ma por cerca de 538,8 Ma e atualizar a referência à escala da International Commission on Stratigraphy.'}],
  63:[{kind:'correction',tag:'ATUALIZAÇÃO CRONOLÓGICA',title:'Rever o intervalo do período Cambriano',body:'A auditoria anterior assinalou a indicação aproximada de 520–490 milhões de anos como desatualizada. Se esta página pretende indicar a duração do período geológico, a referência atual é aproximadamente 538,8–486,9 milhões de anos.',suggestion:'Atualizar os limites cronológicos e indicar a escala estratigráfica consultada.'}],
  65:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Distinguir os grandes grupos de vertebrados',body:'A sequência entre cordados, vertebrados, vertebrados com mandíbulas, peixes e tetrápodes exige nomenclatura consistente. Formas transicionais não devem ser apresentadas como antepassados diretos comprovados.',suggestion:'Usar relações de parentesco e ramificações, em vez de uma cadeia linear de “elos”.'}],
  66:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Evitar uma escala evolutiva linear',body:'A auditoria anterior identificou a necessidade de distinguir os principais grupos e as relações evolutivas entre eles. A representação deve deixar claro que linhagens atuais e fósseis partilham antepassados, sem transformar uma forma conhecida no antepassado direto de outra.',suggestion:'Rever rótulos, setas e árvores filogenéticas.'}],
  67:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Relações entre linhagens',body:'Confirmar se os grupos apresentados são cordados, vertebrados ou vertebrados com mandíbulas e se a sequência visual representa corretamente relações de parentesco.',suggestion:'Identificar cada grupo com a categoria taxonómica adequada.'}],
  68:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Formas transicionais não são degraus',body:'A sequência de evolução dos vertebrados deve evitar sugerir que os fósseis apresentados formam uma linha direta de antepassados e descendentes.',suggestion:'Representar a diversificação como uma árvore com ramos e extinções.'}],
  69:[{kind:'context',tag:'EVOLUÇÃO RAMIFICADA',title:'Transição para a vida terrestre',body:'A passagem da água para ambientes terrestres não foi uma marcha única e linear. Diferentes linhagens de tetrápodes desenvolveram adaptações distintas, em momentos diferentes.',suggestion:'Explicar a evolução ramificada e as várias adaptações ao ambiente terrestre.'}],
  70:[{kind:'context',tag:'EVOLUÇÃO RAMIFICADA',title:'Evitar uma sequência única de conquista terrestre',body:'A auditoria anterior assinalou que a organização da transição para a vida terrestre pode transmitir uma progressão linear. A evolução dos tetrápodes envolveu diferentes linhagens e adaptações.',suggestion:'Distinguir a origem dos tetrápodes da evolução posterior dos diferentes grupos terrestres.'}],
  71:[{kind:'context',tag:'EVOLUÇÃO RAMIFICADA',title:'Diversidade de linhagens terrestres',body:'Confirmar que a página não apresenta os grupos fósseis como uma sequência obrigatória rumo aos vertebrados atuais. A evolução inclui ramificações, coexistência e extinções.',suggestion:'Usar linguagem de parentesco evolutivo, não de progresso inevitável.'}],
  72:[{kind:'context',tag:'EVOLUÇÃO RAMIFICADA',title:'Adaptações não ocorreram todas ao mesmo tempo',body:'A transição para ambientes terrestres envolveu diferentes adaptações e linhagens. Evitar resumir o processo a uma única passagem linear da água para a terra.',suggestion:'Distinguir adaptações locomotoras, respiratórias, reprodutivas e ecológicas.'}],
  75:[{kind:'correction',tag:'ERRO FACTUAL IDENTIFICADO',title:'Dicinodontes e répteis marinhos',body:'A auditoria anterior identificou duas afirmações factualmente incorretas: alguns dicinodontes sobreviveram à extinção Permiano–Triássico e persistiram durante o Triássico; os principais grupos de répteis marinhos mesozoicos diversificaram-se no Triássico, depois da extinção do final do Permiano. A estimativa de 70% de espécies terrestres extintas também é demasiado abrangente sem especificar a categoria.',suggestion:'Corrigir os grupos listados como sobreviventes e extintos e especificar a população a que se aplica a estimativa percentual.'}],
  86:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Primatas, antropoides e hominínios',body:'A nomenclatura entre primatas, antropoides, grandes símios e hominínios precisa de ser uniformizada. Os seres humanos não descendem dos grandes símios atuais; partilham com eles antepassados comuns.',suggestion:'Rever as categorias taxonómicas e as relações de parentesco.'}],
  87:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Grandes símios atuais não são antepassados humanos',body:'Confirmar se o esquema distingue corretamente os grandes símios atuais dos antepassados comuns partilhados com a linhagem humana.',suggestion:'Representar relações filogenéticas ramificadas.'}],
  88:[{kind:'context',tag:'REVISÃO TAXONÓMICA',title:'Uniformizar a nomenclatura evolutiva',body:'A classificação dos grupos de primatas e hominínios deve ser consistente ao longo da sequência.',suggestion:'Verificar nomes, categorias e relações filogenéticas.'}],
  89:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'A evolução humana não é uma escada',body:'A história evolutiva dos hominínios é ramificada. Diferentes espécies humanas coexistiram; algumas linhagens extinguiram-se e outras contribuíram geneticamente para populações posteriores.',suggestion:'Evitar uma sequência linear que sugira substituição simples e inevitável.'}],
  90:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Coexistência de espécies',body:'Verificar se a página deixa claro que diferentes espécies de hominínios puderam coexistir no tempo e no espaço.',suggestion:'Indicar intervalos temporais sobrepostos quando sustentados pela evidência.'}],
  91:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Ramos evolutivos e extinções',body:'A evolução humana deve ser apresentada como uma árvore com múltiplos ramos, e não como uma fila de espécies que se transformam umas nas outras.',suggestion:'Distinguir antepassados prováveis, parentes próximos e linhagens colaterais.'}],
  92:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Não confundir semelhança com descendência direta',body:'A semelhança anatómica entre espécies não demonstra, por si só, uma relação direta de ancestralidade.',suggestion:'Usar relações filogenéticas sustentadas por evidências anatómicas, fósseis e genéticas.'}],
  93:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Reforçar o modelo ramificado',body:'A representação da evolução dos hominínios pode induzir uma progressão linear. Várias espécies humanas coexistiram e a evolução foi ramificada.',suggestion:'Rever a árvore temporal e assinalar coexistências.'}],
  94:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Várias linhagens humanas',body:'Evitar que os diferentes hominínios sejam lidos como etapas sucessivas de uma única linha evolutiva.',suggestion:'Mostrar ramificações, coexistência e extinções.'}],
  95:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Coexistência e distribuição geográfica',body:'As espécies humanas tiveram distribuições geográficas e intervalos temporais distintos, por vezes sobrepostos.',suggestion:'Distinguir o local dos achados fósseis do alcance geográfico conhecido de cada espécie.'}],
  96:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Evitar uma narrativa teleológica',body:'A evolução não caminhava inevitavelmente para o Homo sapiens. A representação deve evitar uma narrativa de progresso predeterminado.',suggestion:'Descrever adaptações em relação aos ambientes e pressões seletivas de cada linhagem.'}],
  97:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Relações entre espécies',body:'Confirmar que a página diferencia parentesco evolutivo, coexistência e ancestralidade direta.',suggestion:'Identificar explicitamente quando uma relação é hipótese ou consenso.'}],
  98:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'Rever a cronologia e as sobreposições',body:'A auditoria anterior assinalou que a sequência dos hominínios pode sugerir uma progressão linear.',suggestion:'Rever intervalos e sobreposições temporais com base em evidência fóssil atualizada.'}],
  99:[{kind:'context',tag:'EVOLUÇÃO HUMANA',title:'A árvore humana deve permanecer ramificada',body:'A representação deve preservar a diversidade de linhagens humanas e não reduzir a história evolutiva a uma sucessão de formas.',suggestion:'Distinguir linhagens extintas, possíveis ancestrais e populações que contribuíram geneticamente.'}],
  100:[{kind:'context',tag:'REVISÃO DE DETALHE',title:'Comparações físicas exigem fontes específicas',body:'Altura, massa corporal e outras características variam entre indivíduos e populações fósseis. Estimativas não devem ser apresentadas como valores exatos de toda uma espécie.',suggestion:'Indicar intervalos estimados, amostra e margem de incerteza.'}],
  101:[{kind:'context',tag:'REVISÃO DE DETALHE',title:'Capacidades e características não são uniformes',body:'Confirmar se as características atribuídas a cada espécie são sustentadas por evidência e se distinguem estimativas de observações diretas.',suggestion:'Qualificar capacidades inferidas e evitar generalizações excessivas.'}],
  102:[{kind:'context',tag:'REVISÃO DE DETALHE',title:'Distribuições geográficas e datas',body:'A distribuição geográfica conhecida depende dos locais onde foram encontrados fósseis. As datas são estimativas e podem ser revistas com novas descobertas.',suggestion:'Identificar as datas como aproximações e indicar a evidência usada.'}],
  103:[{kind:'context',tag:'RESSALVA CRONOLÓGICA',title:'Homo sapiens: cerca de 300 mil anos',body:'A aproximação de cerca de 300 mil anos para a origem de Homo sapiens é aceitável, desde que associada à evidência fóssil africana e apresentada como estimativa.',suggestion:'Manter a formulação aproximada e incluir referência a fósseis africanos.'}],
  105:[{kind:'context',tag:'GENÉTICA E COEXISTÊNCIA',title:'Distinguir encontros, cruzamentos e contribuição genética',body:'Os encontros entre linhagens humanas exigem distinção entre coexistência geográfica, cruzamentos e contribuição genética para populações posteriores.',suggestion:'Explicar que coexistência não implica automaticamente cruzamento; quando há introgressão, indicar a evidência genética.'}],
  133:[{kind:'context',tag:'RASTREABILIDADE DOS DADOS',title:'Acrescentar a referência ao Censo 2022',body:'A auditoria anterior confrontou os números apresentados — 391 povos, etnias ou grupos indígenas; 295 línguas indígenas; 1.694.836 pessoas indígenas — com os dados do IBGE. Os valores foram considerados corretos, mas precisam de referência explícita ao Censo Demográfico de 2022 e à divulgação de outubro de 2025.',suggestion:'Manter os dados e acrescentar a fonte e o ano de referência.'}],
  152:[{kind:'correction',tag:'CORREÇÃO HISTÓRICA',title:'1492 não iniciou a ligação entre todos os continentes',body:'A afirmação de que as viagens europeias iniciadas em 1492 começaram a conexão permanente entre todos os continentes é historicamente incorreta. Já existiam redes comerciais entre Europa, África e Ásia, rotas no Índico, redes associadas à Rota da Seda e contactos nórdicos com a América do Norte por volta do ano 1000.',suggestion:'Título sugerido: “1492 — O início da conexão transatlântica duradoura e da expansão colonial europeia”.'}],
  154:[{kind:'context',tag:'CONTEXTUALIZAÇÃO HISTÓRICA',title:'Distinguir escravidão, tráfico atlântico e diáspora',body:'A abordagem da escravização africana deve distinguir diferentes sistemas históricos de escravidão, o tráfico transatlântico e a diáspora africana. Reduzir toda a história da escravidão africana a um único sistema é impreciso.',suggestion:'Manter o foco no tráfico atlântico sem apagar a diversidade histórica dos sistemas de escravização.'}],
  177:[{kind:'editorial',tag:'SEPARAÇÃO EPISTEMOLÓGICA',title:'Separar ciência, filosofia e especulação',body:'A discussão sobre consciência, a sua origem e o futuro humano deve distinguir resultados científicos, hipóteses testáveis, questões filosóficas e especulações.',suggestion:'Identificar explicitamente o estatuto epistemológico de cada afirmação.'}],
  178:[{kind:'editorial',tag:'SEPARAÇÃO EPISTEMOLÓGICA',title:'Não apresentar questões filosóficas como resultados científicos',body:'Quando o texto aborda consciência ou dimensões não materiais, deve esclarecer se está a apresentar evidência empírica, hipótese científica ou reflexão filosófica.',suggestion:'Criar uma separação editorial clara entre ciência e reflexão metafísica.'}],
  179:[{kind:'editorial',tag:'SEPARAÇÃO EPISTEMOLÓGICA',title:'Identificar o que não é verificável cientificamente',body:'Afirmações metafísicas ou espirituais não devem ser apresentadas como conclusões da ciência experimental quando não dispõem de método de verificação empírica.',suggestion:'Assinalar a mudança de campo de discussão e a natureza das fontes.'}],
  180:[{kind:'editorial',tag:'SEPARAÇÃO EPISTEMOLÓGICA',title:'Distinguir hipótese, interpretação e crença',body:'A página deve deixar claro quando abandona a descrição científica e passa a uma interpretação filosófica ou espiritual.',suggestion:'Usar enquadramentos e secções editoriais distintos.'}],
  181:[{kind:'editorial',tag:'SEPARAÇÃO EPISTEMOLÓGICA',title:'Preparar a transição para a Parte II',body:'A auditoria anterior recomendou separar a discussão “O Ser Humano Além da Matéria?” do arquivo de conhecimento científico. A transição deve ser explícita e não sugerir que a parte metafísica é uma continuação de resultados científicos.',suggestion:'Introduzir uma nota editorial que delimite os campos científico, filosófico e espiritual.'}]
};

const bookEl = document.getElementById('book');
const loading = document.getElementById('loading');
const pageInput = document.getElementById('pageInput');
const reviewPanel = document.getElementById('reviewPanel');
const reviewContent = document.getElementById('reviewContent');
let pageFlip;
let currentPage = 1;

function buildPages(){
  const frag = document.createDocumentFragment();
  for(let n=1;n<=TOTAL;n++){
    const page=document.createElement('div'); page.className='page';
    const img = document.createElement('img');
    img.src = pagePath(n);
    img.alt = `Página ${n} de Da Química à Vida`;
    img.draggable = false;
    img.decoding = 'async';
    img.loading = n <= 4 ? 'eager' : 'lazy';
    img.dataset.page = String(n);
    page.appendChild(img); frag.appendChild(page);
  }
  bookEl.appendChild(frag);
}
function renderNotes(page){
  const notes=reviewNotes[page]||[];
  if(!notes.length){reviewContent.innerHTML='<div class="empty-note"><strong>Sem nota específica nesta página.</strong>Esta página não foi assinalada na auditoria consultada. Isso não equivale a uma validação científica integral.</div>';return;}
  reviewContent.innerHTML=notes.map(note=>`<article class="note-card ${note.kind}"><div class="note-top"><span class="note-tag">${note.tag}</span></div><h3 class="note-title">${note.title}</h3><p>${note.body}</p><p class="suggestion"><strong>REVISÃO SUGERIDA</strong><br>${note.suggestion}</p></article>`).join('');
}
function updateUI(page){
  currentPage = Math.max(1, Math.min(TOTAL, page));
  pageInput.value = currentPage;
  preloadAround(currentPage);
  document.getElementById('captionPage').textContent=`PÁGINA ${String(currentPage).padStart(2,'0')}`;
  document.getElementById('progressText').textContent=`${currentPage} de ${TOTAL}`;
  document.getElementById('progressBar').style.width=`${currentPage/TOTAL*100}%`;
  document.getElementById('noteCount').textContent=Object.keys(reviewNotes).length;
  const section=currentPage<=32?'COSMOLOGIA E FORMAÇÃO DA TERRA':currentPage<=62?'ORIGEM E EVOLUÇÃO DA VIDA':currentPage<=85?'DIVERSIFICAÇÃO DOS ANIMAIS':currentPage<=132?'EVOLUÇÃO HUMANA':currentPage<=176?'HISTÓRIA E CIVILIZAÇÕES':'REFLEXÃO E PARTE II';
  document.getElementById('sectionLabel').textContent=section;
  renderNotes(currentPage);
}
function preloadAround(page) {
  const first = Math.max(1, page - 2);
  const last = Math.min(TOTAL, page + 3);
  for (let number = first; number <= last; number += 1) {
    const image = bookEl.querySelector(`img[data-page="${number}"]`);
    if (image) image.loading = 'eager';
  }
}

function goTo(page) {
  const number = Math.max(1, Math.min(TOTAL, Number(page) || 1));
  if (pageFlip) pageFlip.turnToPage(number - 1);
  updateUI(number);
}

function initBook() {
  const Flip = window.St?.PageFlip || window.PageFlip;
  if (!Flip) {
    loading.innerHTML = '<strong>Não foi possível carregar o leitor.</strong><small>Verifique a ligação à Internet e volte a tentar.</small>';
    return;
  }
  pageFlip=new Flip(bookEl,{width:1000,height:1413,size:'stretch',minWidth:400,maxWidth:1600,minHeight:565,maxHeight:2260,drawShadow:true,flippingTime:850,usePortrait:true,startPage:0,autoSize:true,maxShadowOpacity:.28,showCover:true,mobileScrollSupport:true,clickEventForward:true,disableFlipByClick:false,swipeDistance:30,showPageCorners:true,useMouseEvents:true});
  pageFlip.loadFromHTML(document.querySelectorAll('.book .page'));
  pageFlip.on('flip',e=>updateUI(e.data+1));
  bookEl.style.visibility='visible';loading.style.display='none';updateUI(1);
}

buildPages();
document.getElementById('prevBtn').addEventListener('click',()=>pageFlip&&pageFlip.flipPrev());
document.getElementById('nextBtn').addEventListener('click',()=>pageFlip&&pageFlip.flipNext());
pageInput.addEventListener('change',()=>goTo(pageInput.value));
pageInput.addEventListener('keydown',e=>{if(e.key==='Enter')goTo(pageInput.value)});
document.getElementById('notesToggle').addEventListener('click',e=>{const hidden=reviewPanel.classList.toggle('collapsed');document.getElementById('readerLayout').classList.toggle('panel-hidden',hidden&&window.innerWidth>760);e.currentTarget.setAttribute('aria-expanded',String(!hidden));});
document.getElementById('fullscreenBtn').addEventListener('click',()=>{const el=document.querySelector('.reader-shell');if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.();});
document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;if(e.key==='ArrowRight')pageFlip?.flipNext();if(e.key==='ArrowLeft')pageFlip?.flipPrev();if(e.key==='Home')goTo(1);if(e.key==='End')goTo(TOTAL)});
window.addEventListener('resize', () => {
  const layout = document.getElementById('readerLayout');
  const hidden = reviewPanel.classList.contains('collapsed');
  layout.classList.toggle('panel-hidden', hidden && window.innerWidth > 760);
});
initBook();


/* Botão flutuante para regressar ao topo */
const backToTopButton = document.getElementById('backToTop');
function updateBackToTopVisibility() {
  backToTopButton.classList.toggle('is-visible', window.scrollY > 420);
}
backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();
