(() => {
'use strict';

/* ---------------- Dados ---------------- */
const COLORS = ['#ff6b78','#4cb0ff','#ffc23d','#3ddc97','#bb85ff','#ff9248','#ff7fc0','#3fdbe6'];
const DEFAULT_KEYS = ['Q','P','Z','M','R','U','X','N'];
const ANSWER_TIME = 8000;   // ms para quem apertou responder
const INTRO_TIME = 3000;    // ms de leitura antes de liberar a campainha

// [pergunta, certa, errada, errada, errada]
const FILMES = [
  ['Qual foi o primeiro filme de língua não inglesa a vencer o Oscar de Melhor Filme?','Parasita','Roma','O Tigre e o Dragão','A Vida é Bela'],
  ['Qual filme brasileiro venceu o Oscar de Melhor Filme Internacional em 2025?','Ainda Estou Aqui','Central do Brasil','Cidade de Deus','O Auto da Compadecida'],
  ['Quem dirigiu "Titanic" (1997) e "Avatar" (2009)?','James Cameron','Steven Spielberg','Ridley Scott','Christopher Nolan'],
  ['Quem dirigiu "A Origem" e "Oppenheimer"?','Christopher Nolan','Denis Villeneuve','Quentin Tarantino','David Fincher'],
  ['Qual filme venceu o Oscar de Melhor Filme em 2024?','Oppenheimer','Barbie','Pobres Criaturas','Assassinos da Lua das Flores'],
  ['"O Auto da Compadecida" é baseado na obra de qual escritor?','Ariano Suassuna','Jorge Amado','Graciliano Ramos','João Cabral de Melo Neto'],
  ['Quem dirigiu "Cidade de Deus" (2002), indicado a 4 Oscars?','Fernando Meirelles','Walter Salles','José Padilha','Kleber Mendonça Filho'],
  ['Quem dirigiu "A Viagem de Chihiro"?','Hayao Miyazaki','Isao Takahata','Makoto Shinkai','Mamoru Hosoda'],
  ['Qual estúdio lançou "Toy Story" (1995), o primeiro longa feito todo por computador?','Pixar','DreamWorks','Studio Ghibli','Illumination'],
  ['Qual foi o primeiro longa-metragem de animação da Disney (1937)?','Branca de Neve e os Sete Anões','Pinóquio','Fantasia','Cinderela'],
  ['Em "Matrix", qual pílula Neo escolhe tomar?','A vermelha','A azul','A verde','A amarela'],
  ['Em "De Volta para o Futuro", a máquina do tempo é um carro de qual modelo?','DeLorean','Mustang','Cadillac','Fusca'],
  ['Qual diretor fez "Tubarão", "E.T." e "Jurassic Park"?','Steven Spielberg','George Lucas','James Cameron','Robert Zemeckis'],
  ['Quantos filmes tem a saga principal de Harry Potter?','8','7','6','9'],
  ['Em "O Rei Leão" (1994), qual é o nome do tio de Simba?','Scar','Mufasa','Rafiki','Zazu'],
  ['Quem interpretou Jack em "Titanic"?','Leonardo DiCaprio','Brad Pitt','Matt Damon','Johnny Depp'],
  ['Quem interpreta Tony Stark, o Homem de Ferro, nos filmes da Marvel?','Robert Downey Jr.','Chris Evans','Chris Hemsworth','Mark Ruffalo'],
  ['Em "Procurando Nemo", Dory é de qual espécie de peixe?','Cirurgião-azul','Peixe-palhaço','Baiacu','Peixe-anjo'],
  ['Qual atriz brasileira foi indicada ao Oscar de Melhor Atriz por "Ainda Estou Aqui"?','Fernanda Torres','Fernanda Montenegro','Sônia Braga','Alice Braga'],
  ['Em qual filme aparece a frase "Que a Força esteja com você"?','Star Wars','Star Trek','Duna','Matrix'],
];

const GEOGRAFIA = [
  ['Qual é a capital da Austrália?','Camberra','Sydney','Melbourne','Perth'],
  ['Qual é a capital do Canadá?','Ottawa','Toronto','Vancouver','Montreal'],
  ['Qual é a capital da Turquia?','Ancara','Istambul','Esmirna','Antália'],
  ['Qual é a capital da Nova Zelândia?','Wellington','Auckland','Christchurch','Queenstown'],
  ['Qual é a capital do Marrocos?','Rabat','Casablanca','Marrakech','Fez'],
  ['Qual é o ponto mais alto do Brasil?','Pico da Neblina','Pico da Bandeira','Monte Roraima','Pico Paraná'],
  ['Qual é a montanha mais alta das Américas?','Aconcágua','Denali','Chimborazo','Huascarán'],
  ['Qual é o país mais populoso do mundo hoje?','Índia','China','Estados Unidos','Indonésia'],
  ['Qual é o menor país do mundo?','Vaticano','Mônaco','San Marino','Liechtenstein'],
  ['Qual é o maior deserto quente do mundo?','Saara','Kalahari','Atacama','Arábia'],
  ['Qual é o maior lago do mundo em área?','Mar Cáspio','Lago Superior','Lago Vitória','Lago Baikal'],
  ['A Cordilheira dos Andes NÃO passa por qual país?','Brasil','Chile','Peru','Bolívia'],
  ['O Estreito de Gibraltar separa a Europa de qual continente?','África','Ásia','América','Oceania'],
  ['Qual linha imaginária passa pela cidade de Macapá?','Linha do Equador','Trópico de Capricórnio','Trópico de Câncer','Meridiano de Greenwich'],
  ['Em que país ficam as ruínas de Machu Picchu?','Peru','Bolívia','Equador','Colômbia'],
  ['Qual é o segundo maior país da América do Sul em área?','Argentina','Peru','Colômbia','Bolívia'],
  ['Qual oceano banha a costa leste da África e o sul da Ásia?','Índico','Pacífico','Atlântico','Ártico'],
  ['Quantos estados tem o Brasil, sem contar o Distrito Federal?','26','27','25','24'],
  ['Qual é o maior bioma do Nordeste brasileiro, exclusivo do Brasil?','Caatinga','Cerrado','Mata Atlântica','Pantanal'],
  ['Qual país tem mais ilhas no mundo, com centenas de milhares?','Suécia','Indonésia','Filipinas','Japão'],
];

const HISTORIA = [
  ['Em que ano caiu o Muro de Berlim?','1989','1991','1985','1961'],
  ['Qual foi o primeiro estado brasileiro a abolir a escravidão, em 1884?','Ceará','Bahia','Pernambuco','Rio de Janeiro'],
  ['Qual lei aboliu a escravidão em todo o Brasil, em 1888?','Lei Áurea','Lei do Ventre Livre','Lei dos Sexagenários','Lei Eusébio de Queirós'],
  ['Qual cidade foi a primeira capital do Brasil?','Salvador','Recife','Olinda','Rio de Janeiro'],
  ['Quem foi o primeiro imperador do Brasil?','Dom Pedro I','Dom Pedro II','Dom João VI','Deodoro da Fonseca'],
  ['Em que ano começou a Segunda Guerra Mundial?','1939','1914','1941','1945'],
  ['Em que ano terminou a Primeira Guerra Mundial?','1918','1914','1919','1945'],
  ['Em que ano começou a Revolução Francesa?','1789','1776','1815','1848'],
  ['Em que ano começou a ditadura militar no Brasil?','1964','1968','1954','1985'],
  ['Quem governou o Brasil no Estado Novo (1937–1945)?','Getúlio Vargas','Juscelino Kubitschek','Eurico Dutra','Washington Luís'],
  ['Qual presidente mandou construir Brasília?','Juscelino Kubitschek','Getúlio Vargas','Jânio Quadros','João Goulart'],
  ['Tiradentes participou de qual movimento?','Inconfidência Mineira','Conjuração Baiana','Revolta da Vacina','Cabanagem'],
  ['Qual guerra (1864–1870) reuniu Brasil, Argentina e Uruguai contra um país vizinho?','Guerra do Paraguai','Guerra dos Farrapos','Guerra de Canudos','Guerra da Cisplatina'],
  ['Quem liderava o Quilombo dos Palmares quando ele foi destruído, no fim do século XVII?','Zumbi','Ganga Zumba','Tiradentes','Chico Rei'],
  ['Quem foi o primeiro ser humano a pisar na Lua?','Neil Armstrong','Buzz Aldrin','Yuri Gagarin','Michael Collins'],
  ['Em que ano o ser humano pisou na Lua pela primeira vez?','1969','1961','1972','1957'],
  ['Qual civilização construiu Machu Picchu?','Inca','Asteca','Maia','Olmeca'],
  ['Quem liderou os bolcheviques na Revolução Russa de 1917?','Lênin','Stálin','Trótski','Nicolau II'],
  ['Quem foi a primeira mulher a ganhar um Prêmio Nobel?','Marie Curie','Rosalind Franklin','Ada Lovelace','Florence Nightingale'],
  ['Qual navegador português chegou às Índias por mar em 1498?','Vasco da Gama','Pedro Álvares Cabral','Bartolomeu Dias','Fernão de Magalhães'],
];

const CIENCIAS = [
  ['Qual elemento químico tem o símbolo "Au"?','Ouro','Prata','Alumínio','Argônio'],
  ['Qual é o símbolo químico do sódio?','Na','So','Sd','S'],
  ['Qual é o planeta mais quente do Sistema Solar?','Vênus','Mercúrio','Marte','Júpiter'],
  ['Qual é o osso mais longo do corpo humano?','Fêmur','Tíbia','Úmero','Rádio'],
  ['Qual é o maior órgão do corpo humano?','Pele','Fígado','Pulmão','Intestino'],
  ['Qual organela produz a maior parte da energia (ATP) da célula?','Mitocôndria','Ribossomo','Complexo de Golgi','Lisossomo'],
  ['Qual é o gás mais abundante na atmosfera da Terra?','Nitrogênio','Oxigênio','Gás carbônico','Argônio'],
  ['Quantos cromossomos tem uma célula humana comum?','46','23','44','48'],
  ['Qual é a velocidade aproximada da luz no vácuo?','300.000 km/s','30.000 km/s','3.000 km/s','3.000.000 km/s'],
  ['Quem formulou as três leis do movimento?','Isaac Newton','Albert Einstein','Johannes Kepler','Galileu Galilei'],
  ['Quem propôs a teoria da relatividade?','Albert Einstein','Isaac Newton','Stephen Hawking','Nikola Tesla'],
  ['Qual é o pH da água pura a 25 °C?','7','0','14','5'],
  ['Qual tipo sanguíneo é conhecido como doador universal?','O negativo','AB positivo','A negativo','B positivo'],
  ['Qual é a unidade de medida da resistência elétrica?','Ohm','Volt','Ampere','Watt'],
  ['Qual vitamina o corpo produz com a ajuda da luz do sol?','Vitamina D','Vitamina C','Vitamina A','Vitamina B12'],
];

const BASICO = [
  ['Qual é o maior planeta do Sistema Solar?','Júpiter','Saturno','Terra','Netuno'],
  ['Quantos lados tem um hexágono?','6','5','7','8'],
  ['Qual é a capital do Brasil?','Brasília','Rio de Janeiro','São Paulo','Salvador'],
  ['Que gás as plantas absorvem do ar para fazer fotossíntese?','Gás carbônico','Oxigênio','Nitrogênio','Hélio'],
  ['Em que ano o Brasil declarou a independência?','1822','1500','1889','1888'],
  ['Qual é o maior oceano do planeta?','Pacífico','Atlântico','Índico','Ártico'],
  ['Quanto é 7 × 8?','56','54','48','64'],
  ['Qual é o plural de "cidadão"?','Cidadãos','Cidadões','Cidadães','Cidadans'],
  ['Qual é o menor número primo?','2','1','3','0'],
  ['Quem escreveu "Dom Casmurro"?','Machado de Assis','José de Alencar','Monteiro Lobato','Carlos Drummond de Andrade'],
  ['Qual órgão bombeia o sangue pelo corpo?','Coração','Pulmão','Fígado','Rim'],
  ['Qual é o maior bioma brasileiro?','Amazônia','Cerrado','Caatinga','Pampa'],
  ['A água ferve a quantos graus Celsius ao nível do mar?','100 °C','90 °C','80 °C','120 °C'],
  ['Qual é a fórmula química da água?','H₂O','CO₂','O₂','NaCl'],
  ['Quanto é 15% de 200?','30','15','20','35'],
  ['Qual país tem o maior território do mundo?','Rússia','Canadá','China','Brasil'],
  ['Quantos minutos há em 3 horas?','180','160','120','200'],
  ['Qual é o sujeito em "Os alunos venceram o jogo"?','Os alunos','O jogo','Venceram','Não há sujeito'],
  ['Qual é a raiz quadrada de 81?','9','8','7','18'],
  ['Qual camada da Terra fica no centro?','Núcleo','Manto','Crosta','Atmosfera'],
  ['Qual instrumento mede a temperatura?','Termômetro','Barômetro','Anemômetro','Pluviômetro'],
  ['Quem foi o primeiro presidente do Brasil?','Deodoro da Fonseca','Getúlio Vargas','Floriano Peixoto','Dom Pedro II'],
  ['Qual é a capital da Argentina?','Buenos Aires','Montevidéu','Santiago','Lima'],
  ['Qual é o antônimo de "generoso"?','Egoísta','Bondoso','Gentil','Alegre'],
  ['Quantos ossos tem o corpo humano adulto?','206','186','226','300'],
  ['Qual é o satélite natural da Terra?','Lua','Sol','Marte','Vênus'],
  ['Quanto é 2³ (dois ao cubo)?','8','6','9','16'],
  ['Em que estado fica a cidade de Manaus?','Amazonas','Pará','Acre','Roraima'],
  ['Qual é a unidade de força no Sistema Internacional?','Newton','Joule','Watt','Pascal'],
  ['Qual figura tem 4 lados iguais e 4 ângulos retos?','Quadrado','Retângulo','Losango','Trapézio'],
  ['Qual é o estado físico da água no gelo?','Sólido','Líquido','Gasoso','Plasma'],
  ['Quantos segundos há em 1 minuto?','60','100','30','90'],
];

const CATS = {
  filmes:    {label:'Filmes',      icon:'🎬', q:FILMES},
  geografia: {label:'Geografia',   icon:'🌎', q:GEOGRAFIA},
  historia:  {label:'História',    icon:'📜', q:HISTORIA},
  ciencias:  {label:'Ciências',    icon:'🔬', q:CIENCIAS},
  contas:    {label:'Contas de matemática', icon:'🧮', gen:true},
  basico:    {label:'Aquecimento (fácil)',  icon:'🌱', q:BASICO},
};
const DEFAULT_CATS = ['filmes','geografia','historia','ciencias','contas'];

const CUSTOM_EXAMPLE =
`Quanto é 12 × 12? ; 144 ; 124 ; 132 ; 154
Qual é a capital de Portugal? ; Lisboa ; Porto ; Madri ; Coimbra
Qual animal é um mamífero? ; Baleia ; Tubarão ; Pinguim ; Sapo
O Sol é uma estrela? ; Sim ; Não`;

/* ---------------- Utilitários ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const fmt = n => Number(n).toLocaleString('pt-BR');
const store = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---------------- Som ---------------- */
let AC = null;
let soundOn = store.get('dt_sound', true);
function audio(){
  if(!AC){ try{ AC = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ AC=null; } }
  if(AC && AC.state==='suspended'){ AC.resume().catch(()=>{}); }
  return AC;
}
function tone(freq,dur,type='sine',vol=.14,when=0){
  if(!soundOn) return; const a=audio(); if(!a) return;
  try{
    const o=a.createOscillator(), g=a.createGain(), t=a.currentTime+when;
    o.type=type; o.frequency.setValueAtTime(freq,t);
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+dur+.03);
  }catch(e){}
}
const SFX = {
  count(){ tone(440,.12,'triangle',.12); },
  go(){ tone(880,.22,'triangle',.16); },
  buzz(){ tone(620,.1,'square',.09); tone(930,.2,'square',.09,.09); },
  ok(){ [523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.16,i*.08)); },
  bad(){ tone(196,.35,'sawtooth',.1); tone(147,.45,'sawtooth',.09,.14); },
  tick(){ tone(1100,.05,'sine',.08); },
  timeout(){ tone(330,.25,'triangle',.12); tone(262,.4,'triangle',.12,.2); },
  fanfare(){ [523,523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,.26,'triangle',.15,i*.13)); }
};

/* ---------------- Estado da configuração ---------------- */
let players = store.get('dt_players', null);
if(!Array.isArray(players) || players.length<2){
  players = [1,2,3,4].map((n,i)=>({name:`Jogador ${n}`, key:DEFAULT_KEYS[i]}));
}
let settings = Object.assign({source:'banco', cats:DEFAULT_CATS.slice(), level:'dificil', rounds:15, time:20}, store.get('dt_settings2', {}));
if(!['banco','custom'].includes(settings.source)) settings.source='banco';
settings.cats = (Array.isArray(settings.cats)?settings.cats:[]).filter(c=>CATS[c]);
if(!settings.cats.length) settings.cats = DEFAULT_CATS.slice();
if(!['medio','dificil','muito'].includes(settings.level)) settings.level='dificil';
let customText = store.get('dt_custom', CUSTOM_EXAMPLE);
let listening = null;
let screen = 'setup';

function saveSetup(){ store.set('dt_players', players); store.set('dt_settings2', settings); }

function showScreen(id){
  screen = id;
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active', s.id===id));
  window.scrollTo(0,0);
}

function renderPlayers(){
  const list = $('#playerList'); list.innerHTML='';
  players.forEach((p,i)=>{
    const row = document.createElement('div'); row.className='player-row';
    row.innerHTML = `<span class="dot" style="background:${COLORS[i]}"></span>
      <input type="text" maxlength="20" value="${esc(p.name)}" aria-label="Nome do jogador ${i+1}">
      <button class="keychip ${listening===i?'listening':''}" title="Clique e aperte outra tecla para trocar" aria-label="Tecla da campainha: ${esc(p.key)}">${listening===i?'…':esc(p.key)}</button>
      <button class="icon-btn" aria-label="Remover jogador" ${players.length<=2?'disabled':''}>✕</button>`;
    const [ , input, chip, rm ] = row.children;
    input.addEventListener('input', ()=>{ p.name = input.value; saveSetup(); });
    chip.addEventListener('click', ()=>{ listening = (listening===i?null:i); renderPlayers(); });
    rm.addEventListener('click', ()=>{ if(players.length>2){ players.splice(i,1); listening=null; saveSetup(); renderPlayers(); } });
    list.appendChild(row);
  });
  $('#addPlayer').disabled = players.length>=8;
  $('#playerCount').textContent = `${players.length} de 8`;
}

function freeKey(){
  const used = new Set(players.map(p=>p.key));
  return DEFAULT_KEYS.find(k=>!used.has(k)) || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find(k=>!used.has(k));
}

function renderSettings(){
  document.querySelectorAll('#sourceSeg button').forEach(b=>b.classList.toggle('on', b.dataset.v===settings.source));
  document.querySelectorAll('#levelSeg button').forEach(b=>b.classList.toggle('on', b.dataset.v===settings.level));
  const banco = settings.source==='banco';
  $('#catField').style.display = banco ? '' : 'none';
  $('#levelField').style.display = banco && settings.cats.includes('contas') ? '' : 'none';
  $('#customCard').style.display = banco ? 'none' : 'block';
  const seg = $('#catSeg'); seg.innerHTML='';
  Object.entries(CATS).forEach(([id,c])=>{
    const b = document.createElement('button');
    b.className = settings.cats.includes(id) ? 'on' : '';
    b.setAttribute('aria-pressed', settings.cats.includes(id));
    b.textContent = `${c.icon} ${c.label}`;
    b.addEventListener('click', ()=>{
      if(settings.cats.includes(id)){ if(settings.cats.length>1) settings.cats = settings.cats.filter(x=>x!==id); }
      else settings.cats.push(id);
      saveSetup(); renderSettings();
    });
    seg.appendChild(b);
  });
  const fixed = settings.cats.reduce((n,c)=>n+(CATS[c].q?CATS[c].q.length:0),0);
  const hasMath = settings.cats.includes('contas');
  $('#catInfo').textContent = hasMath
    ? `${fixed} perguntas prontas + contas geradas na hora (nunca acabam).`
    : `${fixed} perguntas prontas nessas categorias.` + (fixed<settings.rounds?` O jogo vai usar todas as ${fixed}.`:'');
  $('#rounds').value = String(settings.rounds);
  $('#time').value = String(settings.time);
  updateCustomStatus();
}

function parseCustom(text){
  const out=[]; let bad=0;
  text.split('\n').forEach(line=>{
    if(!line.trim()) return;
    const parts = line.split(/[;|]/).map(s=>s.trim()).filter(Boolean);
    if(parts.length>=3){ out.push({text:parts[0], options:parts.slice(1,5)}); } else bad++;
  });
  return {qs:out, bad};
}
function updateCustomStatus(){
  const {qs,bad} = parseCustom(customText);
  $('#customStatus').textContent = `${qs.length} pergunta${qs.length===1?'':'s'} válida${qs.length===1?'':'s'}` + (bad?` · ${bad} linha${bad>1?'s':''} com problema`:'');
}

/* ---------------- Geração de perguntas ---------------- */
function distractors(ans, traps){
  const out=[];
  const add = v => { if(Number.isInteger(v) && v>=0 && v!==ans && !out.includes(v) && out.length<3) out.push(v); };
  shuffle(traps.slice()).forEach(add);
  shuffle([1,-1,2,-2,10,-10,ans>40?-20:20]).forEach(d=>add(ans+d));
  while(out.length<3) add(ans+rnd(3,30));
  return out;
}
function mathQ(level){
  let text, ans, traps=[];
  if(level==='muito'){
    const kind = pick(['expr','ordem','pct','quad','raiz','div','frac']);
    if(kind==='expr'){ const a=rnd(12,25), b=rnd(11,19), c=rnd(11,99); ans=a*b-c; text=`${a} × ${b} − ${c}`; traps=[a*b+c, a*b-c+10, a*b-c-10]; }
    else if(kind==='ordem'){ const a=rnd(10,60), b=rnd(3,12), c=rnd(3,12); ans=a+b*c; text=`${a} + ${b} × ${c}`; traps=[(a+b)*c, a*b+c]; }
    else if(kind==='pct'){ const p=pick([5,15,25,35,45,65,75,85]); const n=20*rnd(3,40); ans=p*n/100; text=`${p}% de ${fmt(n)}`; traps=[ans*2, Math.round(ans/2), ans+p]; }
    else if(kind==='quad'){ const a=rnd(11,25); ans=a*a; text=`${a}²`; traps=[(a+1)*(a+1), (a-1)*(a-1), a*2]; }
    else if(kind==='raiz'){ const a=rnd(11,30); ans=a; text=`√${fmt(a*a)}`; traps=[a+1, a-1, a+10]; }
    else if(kind==='div'){ const b=rnd(11,25), q=rnd(12,40); ans=q; text=`${fmt(b*q)} ÷ ${b}`; traps=[q+1, q-1, q+10]; }
    else { const d=pick([3,4,5,6,8]), nmr=rnd(2,d-1), k=rnd(4,30); const n=d*k; ans=nmr*k; text=`${nmr}/${d} de ${fmt(n)}`; traps=[k, ans+k, n-ans]; }
  } else {
    const cfg = level==='medio' ? {add:100,mul:10} : {add:999,mul:15};
    const op = pick(['+','−','×','÷']); let a,b;
    if(op==='+'){ a=rnd(12,cfg.add); b=rnd(12,cfg.add); ans=a+b; traps=[ans+10, ans-10, ans+100]; }
    else if(op==='−'){ a=rnd(40,cfg.add); b=rnd(11,a-5); ans=a-b; traps=[ans+10, ans-10, a+b]; }
    else if(op==='×'){ a=rnd(level==='medio'?3:6,cfg.mul); b=rnd(level==='medio'?3:6,level==='medio'?10:15); ans=a*b; traps=[a*(b+1), a*(b-1), (a+1)*b]; }
    else { b=rnd(3,cfg.mul); ans=rnd(level==='medio'?3:6,cfg.mul); a=b*ans; traps=[ans+1, ans-1, ans+b]; }
    text = `${fmt(a)} ${op} ${fmt(b)}`;
  }
  return {text:`Quanto é ${text}?`, options:[fmt(ans), ...distractors(ans, traps).map(fmt)], tag:'🧮 Contas'};
}

function buildQuestions(){
  const n = settings.rounds;
  if(settings.source==='custom'){
    return shuffle(parseCustom(customText).qs.map(q=>({...q, tag:'✏️ Minhas perguntas'}))).slice(0,n);
  }
  const sel = settings.cats.filter(c=>CATS[c]);
  const pools = {};
  sel.forEach(c=>{ if(CATS[c].q) pools[c] = shuffle(CATS[c].q.map(r=>({text:r[0], options:r.slice(1), tag:`${CATS[c].icon} ${CATS[c].label}`}))); });
  const out = []; let order = [];
  const left = () => sel.some(c=>CATS[c].gen || pools[c].length);
  while(out.length<n && left()){
    if(!order.length) order = shuffle(sel.slice());
    const c = order.pop();
    if(CATS[c].gen) out.push(mathQ(settings.level));
    else if(pools[c].length) out.push(pools[c].pop());
  }
  return out;
}

/* ---------------- Jogo ---------------- */
let G = null;

function startGame(){
  audio();
  const err = $('#setupErr'); err.textContent='';
  const names = players.map(p=>p.name.trim());
  const qs = buildQuestions();
  if(!qs.length){ err.textContent='Adicione pelo menos uma pergunta válida em "Minhas perguntas".'; return; }
  G = {
    players: players.map((p,i)=>({id:i, name:names[i]||`Jogador ${i+1}`, key:p.key, color:COLORS[i],
      score:0, correct:0, wrong:0, streak:0, bestStreak:0, fastest:null})),
    qs, qi:-1, phase:'', paused:false, firstScorer:null,
    total: settings.time*1000,
    prevScores:{}
  };
  listening = null;
  showScreen('game');
  renderSoundBtn();
  renderPads(); renderBoard();
  nextQuestion();
}

function nextQuestion(){
  G.qi++;
  if(G.qi >= G.qs.length){ finish(); return; }
  const raw = G.qs[G.qi];
  const opts = shuffle(raw.options.map((t,i)=>({t, ok:i===0})));
  G.q = {text:raw.text, tag:raw.tag, options:opts.map(o=>o.t), correct:opts.findIndex(o=>o.ok)};
  G.locked = new Set(); G.out = new Set(); G.buzzer=null; G.elapsed=0; G.note=null;
  G.introLeft = INTRO_TIME; G.lastCount = null; G.lastTick = null; G.result = null;
  G.phase = 'intro';
  $('#qCounter').textContent = `Pergunta ${G.qi+1} de ${G.qs.length}`;
  $('#qSource').textContent = G.q.tag;
  $('#qText').textContent = G.q.text;
  renderAll();
}

function openQuestion(){
  G.phase = 'open'; $('#countWrap').innerHTML='';
  SFX.go(); renderAll();
}

function buzz(i){
  if(!G || G.paused || G.phase!=='open' || G.locked.has(i)) return;
  G.buzzer = i; G.buzzAt = G.elapsed; G.ansLeft = ANSWER_TIME; G.note=null;
  G.phase = 'answering';
  SFX.buzz(); renderAll();
}

function answer(idx){
  if(!G || G.phase!=='answering') return;
  const p = G.players[G.buzzer];
  if(idx===G.q.correct){
    const bonus = Math.round(50 * Math.max(0, (G.total - G.buzzAt) / G.total));
    p.streak++; p.bestStreak = Math.max(p.bestStreak, p.streak);
    const streakBonus = p.streak>=3 ? 25 : 0;
    const pts = 100 + bonus + streakBonus;
    p.score += pts; p.correct++;
    const secs = G.buzzAt/1000;
    if(p.fastest===null || secs<p.fastest) p.fastest = secs;
    if(G.firstScorer===null) G.firstScorer = p.id;
    G.result = {player:p, pts, bonus, streakBonus, chosen:idx};
    G.phase = 'reveal'; SFX.ok(); renderAll();
  } else {
    p.wrong++; p.streak = 0;   // errou: não perde ponto, só passa a vez
    G.locked.add(G.buzzer);
    if(idx>=0) G.out.add(idx);
    G.note = {player:p, timeout: idx<0};
    G.buzzer = null;
    SFX.bad();
    const remainingOpts = G.q.options.length - G.out.size;
    if(G.locked.size >= G.players.length || remainingOpts <= 1){
      G.result = {player:null, lastWrong:p, chosen:idx};
      G.phase = 'reveal';
    } else {
      G.phase = 'open';
    }
    renderAll();
  }
}

function timeUp(){
  G.result = {player:null, timeout:true};
  G.phase = 'reveal'; SFX.timeout(); renderAll();
}

/* ---------------- Render do jogo ---------------- */
function renderAll(){ renderBanner(); renderOptions(); renderFoot(); renderPads(); renderBoard(); renderTimer(); }

function renderBanner(){
  const b = $('#banner'); b.className='banner'; b.style.removeProperty('--c');
  if(G.phase==='intro'){
    b.innerHTML = `📖 Leiam com atenção… <span class="sub">a campainha libera em instantes</span>`;
  } else if(G.phase==='open'){
    b.classList.add('open');
    if(G.note){
      b.innerHTML = `${G.note.timeout?'⌛':'✗'} ${esc(G.note.player.name)} ${G.note.timeout?'não respondeu a tempo':'errou'}. <span class="sub">Campainha liberada para os outros!</span>`;
    } else {
      b.innerHTML = `🔔 Campainha liberada! <span class="sub">Quem souber, aperta a sua tecla.</span>`;
    }
  } else if(G.phase==='answering'){
    const p = G.players[G.buzzer];
    b.classList.add('player'); b.style.setProperty('--c', p.color);
    b.innerHTML = `🙋 ${esc(p.name)} responde! <span class="sub">Tecle 1–${G.q.options.length} ou clique</span><span class="r" id="ansLeft">${Math.ceil(G.ansLeft/1000)}s</span>`;
  } else if(G.phase==='reveal'){
    const r = G.result;
    if(r.player){
      b.classList.add('good');
      const parts = [`100 acerto`]; if(r.bonus) parts.push(`${r.bonus} rapidez`); if(r.streakBonus) parts.push(`25 sequência 🔥${r.player.streak}`);
      b.innerHTML = `🎉 ${esc(r.player.name)} acertou! <span class="sub">${parts.join(' + ')}</span><span class="r">+${r.pts}</span>`;
    } else {
      b.classList.add('bad');
      const right = esc(G.q.options[G.q.correct]);
      const why = r.timeout ? '⌛ Tempo esgotado!' : (r.lastWrong ? `✗ ${esc(r.lastWrong.name)} também errou.` : 'Ninguém acertou.');
      b.innerHTML = `${why} <span class="sub">A resposta certa era: <strong>${right}</strong></span>`;
    }
  }
}

function renderOptions(){
  const box = $('#options'); box.innerHTML='';
  const answering = G.phase==='answering';
  const buzzColor = answering ? G.players[G.buzzer].color : null;
  G.q.options.forEach((t,i)=>{
    const btn = document.createElement('button');
    btn.className='opt';
    btn.innerHTML = `<span class="n">${i+1}</span><span>${esc(t)}</span>`;
    if(G.phase==='intro') btn.classList.add('hidden');
    if(G.out.has(i)) btn.classList.add('out');
    if(G.phase==='reveal'){
      if(i===G.q.correct) btn.classList.add('correct');
      else { btn.classList.add('dim'); if(G.result && G.result.chosen===i && !G.result.player) btn.classList.add('chosen-wrong'); }
    }
    const can = answering && !G.out.has(i);
    btn.disabled = !can;
    if(can){ btn.classList.add('pickable'); btn.style.setProperty('--c', buzzColor); btn.addEventListener('click', ()=>answer(i)); }
    box.appendChild(btn);
  });
}

function renderFoot(){
  const f = $('#stageFoot'); f.innerHTML='';
  if(G.phase==='reveal'){
    const last = G.qi >= G.qs.length-1;
    const b = document.createElement('button');
    b.className='btn primary'; b.style.fontSize='18px';
    b.textContent = last ? 'Ver o pódio 🏆  (Enter)' : 'Próxima pergunta →  (Enter)';
    b.addEventListener('click', nextQuestion);
    f.appendChild(b);
  }
}

function renderTimer(){
  const fill = $('#timerFill'), num = $('#timeNum');
  let rem = G.total - G.elapsed;
  if(G.phase==='intro') rem = G.total;
  if(G.phase==='answering') rem = G.total - G.buzzAt;
  rem = Math.max(0, rem);
  const frac = rem / G.total;
  fill.style.width = (frac*100)+'%';
  fill.style.backgroundColor = frac>.5 ? 'var(--accent)' : frac>.25 ? '#ff9248' : 'var(--bad)';
  const secs = Math.ceil(rem/1000);
  num.textContent = G.phase==='reveal' ? '' : secs;
  num.classList.toggle('low', G.phase==='open' && secs<=3);
}

function renderPads(){
  const box = $('#pads'); const hits = new Set([...box.querySelectorAll('.pad.hit')].map(p=>p.dataset.id));
  box.innerHTML='';
  G.players.forEach((p,i)=>{
    const b = document.createElement('button');
    b.className='pad'; b.dataset.id=i; b.style.setProperty('--c', p.color);
    if(G.locked && G.locked.has(i) && G.phase!=='reveal') b.classList.add('locked');
    if(G.phase==='answering' && G.buzzer===i) b.classList.add('buzzing');
    if(hits.has(String(i))) b.classList.add('hit');
    b.innerHTML = `<span class="k">${esc(p.key)}</span><span class="pn">${esc(p.name)}</span>`;
    b.setAttribute('aria-label', `Campainha de ${p.name}`);
    b.addEventListener('pointerdown', e=>{ e.preventDefault(); hitPad(i); buzz(i); });
    box.appendChild(b);
  });
}
function hitPad(i){
  const el = document.querySelector(`.pad[data-id="${i}"]`); if(!el) return;
  el.classList.add('hit'); setTimeout(()=>{ const e2=document.querySelector(`.pad[data-id="${i}"]`); if(e2) e2.classList.remove('hit'); }, 140);
}

function ranked(list){
  return [...list].sort((a,b)=> b.score-a.score || b.correct-a.correct || (a.fastest??1e9)-(b.fastest??1e9) || a.id-b.id);
}
function rankOf(p, list){ return 1 + list.filter(o=>o.score>p.score).length; }

function rowHTML(p, list, extra=''){
  const rk = rankOf(p, list);
  const meta = [`tecla ${esc(p.key)}`, `${p.correct} acerto${p.correct===1?'':'s'}`];
  if(p.streak>=2) meta.push(`🔥${p.streak}`);
  return `<div class="brow ${rk===1 && p.score>0?'first':''} ${extra}" data-id="${p.id}" style="--c:${p.color}">
    <span class="rk">${rk}º</span>
    <span><div class="nm">${esc(p.name)}</div><div class="meta">${meta.join(' · ')}</div></span>
    <span class="sc">${fmt(p.score)}</span></div>`;
}

function renderBoard(){
  const el = $('#board');
  const before = {};
  el.querySelectorAll('.brow').forEach(r=>before[r.dataset.id]=r.getBoundingClientRect().top);
  const list = ranked(G.players);
  el.innerHTML = `<h3>Placar <small>${G.qi>=0?`rodada ${Math.min(G.qi+1,G.qs.length)}/${G.qs.length}`:''}</small></h3>` +
    list.map(p=>{
      const prev = G.prevScores[p.id]; let cls='';
      if(prev!==undefined && prev!==p.score) cls = p.score>prev ? 'bump' : 'drop';
      return rowHTML(p, G.players, cls);
    }).join('');
  G.players.forEach(p=>G.prevScores[p.id]=p.score);
  el.querySelectorAll('.brow').forEach(r=>{
    const top = before[r.dataset.id]; if(top==null) return;
    const d = top - r.getBoundingClientRect().top; if(!d) return;
    r.style.transition='none'; r.style.transform=`translateY(${d}px)`;
    void r.offsetHeight;
    r.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)'; r.style.transform='';
  });
}

/* ---------------- Loop de tempo ---------------- */
let lastNow = performance.now();
function loop(now){
  const dt = Math.min(100, now - lastNow); lastNow = now;
  if(G && screen==='game' && !G.paused){
    if(G.phase==='intro'){
      G.introLeft -= dt;
      const c = Math.ceil(G.introLeft/1000);
      if(c!==G.lastCount && c>0){ G.lastCount=c; SFX.count(); $('#countWrap').innerHTML = `<div class="countbig">${c}</div>`; }
      if(G.introLeft<=0) openQuestion();
    } else if(G.phase==='open'){
      G.elapsed += dt;
      const rem = G.total - G.elapsed;
      const s = Math.ceil(rem/1000);
      if(s<=3 && s>0 && s!==G.lastTick){ G.lastTick=s; SFX.tick(); }
      renderTimer();
      if(rem<=0) timeUp();
    } else if(G.phase==='answering'){
      G.ansLeft -= dt;
      const el = $('#ansLeft'); if(el) el.textContent = Math.max(0,Math.ceil(G.ansLeft/1000))+'s';
      if(G.ansLeft<=0) answer(-1);
    }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------------- Pausa ---------------- */
function setPause(on){
  if(!G || screen!=='game') return;
  G.paused = on;
  $('#pauseOverlay').classList.toggle('show', on);
  if(on) $('#resumeBtn').focus();
}
$('#pauseBtn').addEventListener('click', ()=>setPause(true));
$('#resumeBtn').addEventListener('click', ()=>setPause(false));
$('#skipBtn').addEventListener('click', ()=>{ setPause(false); $('#countWrap').innerHTML=''; nextQuestion(); });
$('#endBtn').addEventListener('click', ()=>{ setPause(false); finish(); });
$('#quitBtn').addEventListener('click', ()=>{ setPause(false); G=null; showScreen('setup'); renderPlayers(); });

/* ---------------- Final ---------------- */
function finish(){
  G.phase='end';
  const list = ranked(G.players);
  showScreen('final');
  const top = list[0];
  const tied = list.filter(p=>p.score===top.score);
  $('#winnerTitle').textContent = tied.length>1 ? 'Empate no topo!' : `${top.name} venceu!`;
  $('#winnerSub').textContent = tied.length>1
    ? `${tied.map(p=>p.name).join(' e ')} terminaram com ${fmt(top.score)} pontos.`
    : `${fmt(top.score)} pontos em ${G.qi>=G.qs.length?G.qs.length:G.qi+1} pergunta${G.qs.length===1?'':'s'}.`;

  const order = list.length>=3 ? [list[1], list[0], list[2]] : [list[1], list[0]].filter(Boolean);
  $('#podium').innerHTML = order.map(p=>{
    const r = rankOf(p, G.players);
    const pos = list.indexOf(p)+1;
    return `<div class="pcol">
      ${pos===1?'<div class="crown">👑</div>':''}
      <div class="pname">${esc(p.name)}</div>
      <div class="pscore">${fmt(p.score)} pts</div>
      <div class="stepblk r${pos}" style="--c:${p.color}">${r}º</div>
    </div>`;
  }).join('');

  const by = (fn, better) => G.players.reduce((best,p)=>{ const v=fn(p); if(v==null) return best; if(!best || better(v, fn(best))) return p; return best; }, null);
  const fastest = by(p=>p.fastest, (a,b)=>a<b);
  const streak = by(p=>p.bestStreak||null, (a,b)=>a>b);
  const most = by(p=>p.correct||null, (a,b)=>a>b);
  const first = G.firstScorer!=null ? G.players[G.firstScorer] : null;
  const award = (ic,t,p,d) => `<div class="award"><div class="ic">${ic}</div><div class="t">${t}</div><div class="v">${p?esc(p.name):'—'}</div><div class="d">${p?d:'ninguém ainda'}</div></div>`;
  $('#awards').innerHTML =
    award('⚡','Mais rápido', fastest, fastest?`apertou em ${fastest.fastest.toFixed(1).replace('.',',')} s e acertou`:'') +
    award('🔥','Maior sequência', streak, streak?`${streak.bestStreak} acertos seguidos`:'') +
    award('✅','Mais acertos', most, most?`${most.correct} de ${G.qs.length}`:'') +
    award('🎯','Primeiro a pontuar', first, 'abriu o placar');

  $('#ranking').innerHTML = list.map(p=>rowHTML({...p, streak:0}, G.players)).join('');
  SFX.fanfare(); confetti();
}
$('#againBtn').addEventListener('click', startGame);
$('#setupBtn').addEventListener('click', ()=>{ G=null; showScreen('setup'); renderPlayers(); });

/* ---------------- Confete ---------------- */
function confetti(){
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  const W = cv.width = innerWidth, H = cv.height = innerHeight;
  const parts = Array.from({length:180},()=>({x:Math.random()*W, y:-20-Math.random()*H*.6, vx:(Math.random()-.5)*3, vy:2+Math.random()*4,
    s:6+Math.random()*8, r:Math.random()*6, vr:(Math.random()-.5)*.3, c:pick(COLORS)}));
  const end = performance.now()+5500;
  (function frame(t){
    ctx.clearRect(0,0,W,H);
    parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; p.vy+=.03;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); });
    if(t<end) requestAnimationFrame(frame); else ctx.clearRect(0,0,W,H);
  })(performance.now());
}

/* ---------------- Teclado ---------------- */
document.addEventListener('keydown', e=>{
  if(screen==='setup'){
    if(listening===null) return;
    e.preventDefault();
    if(e.key==='Escape'){ listening=null; renderPlayers(); return; }
    const k = e.key.length===1 ? e.key.toUpperCase() : '';
    const err = $('#setupErr');
    if(!/^[A-Z0-9]$/.test(k) || ['1','2','3','4'].includes(k)){ err.textContent='Use uma letra ou um número de 5 a 9 (1–4 são para as respostas).'; return; }
    if(players.some((p,j)=>j!==listening && p.key===k)){ err.textContent=`A tecla ${k} já é de outro jogador.`; return; }
    err.textContent=''; players[listening].key=k; listening=null; saveSetup(); renderPlayers();
    return;
  }
  if(screen==='final'){ return; }
  if(screen!=='game' || !G) return;
  if(e.repeat) return;
  if(e.key==='Escape'){ setPause(!G.paused); return; }
  if(G.paused) return;
  if(G.phase==='reveal' && (e.key==='Enter' || e.key===' ')){ e.preventDefault(); nextQuestion(); return; }
  if(G.phase==='answering' && /^[1-4]$/.test(e.key)){
    const idx = +e.key-1;
    if(idx < G.q.options.length && !G.out.has(idx)) answer(idx);
    return;
  }
  const k = e.key.length===1 ? e.key.toUpperCase() : '';
  const pi = G.players.findIndex(p=>p.key===k);
  if(pi>=0){ e.preventDefault(); hitPad(pi); buzz(pi); }
});

/* ---------------- Controles ---------------- */
function renderSoundBtn(){ $('#soundBtn').textContent = soundOn ? '🔊 Som' : '🔇 Mudo'; }
$('#soundBtn').addEventListener('click', ()=>{ soundOn=!soundOn; store.set('dt_sound', soundOn); renderSoundBtn(); if(soundOn) SFX.count(); });
$('#fsBtn').addEventListener('click', ()=>{
  try{
    if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    else { const p = document.documentElement.requestFullscreen?.(); if(p && p.catch) p.catch(()=>{}); }
  }catch(e){}
});

$('#addPlayer').addEventListener('click', ()=>{
  if(players.length>=8) return;
  players.push({name:`Jogador ${players.length+1}`, key:freeKey()});
  saveSetup(); renderPlayers();
  const inputs = document.querySelectorAll('#playerList input'); inputs[inputs.length-1]?.select();
});
document.querySelectorAll('#sourceSeg button').forEach(b=>b.addEventListener('click',()=>{ settings.source=b.dataset.v; saveSetup(); renderSettings(); }));
document.querySelectorAll('#levelSeg button').forEach(b=>b.addEventListener('click',()=>{ settings.level=b.dataset.v; saveSetup(); renderSettings(); }));
$('#rounds').addEventListener('change', e=>{ settings.rounds=+e.target.value; saveSetup(); });
$('#time').addEventListener('change', e=>{ settings.time=+e.target.value; saveSetup(); });
$('#customText').value = customText;
$('#customText').addEventListener('input', e=>{ customText=e.target.value; store.set('dt_custom', customText); updateCustomStatus(); });
$('#startBtn').addEventListener('click', startGame);

renderPlayers(); renderSettings();
})();
