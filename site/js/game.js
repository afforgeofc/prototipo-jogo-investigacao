'use strict';
(()=>{
const $=i=>document.getElementById(i);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- personagens ---------- */
const PEOPLE={
 helena:{n:'Helena Costa',r:'Curadora',hi:'Quinze anos a cuidar desta coleção e agora sou suspeita. Pergunte, inspetor. Quanto mais depressa, melhor.',skin:'#e8b99a',bg:'#3a1a2a',
   hair:'<path d="M28 58c-4-34 18-46 32-46s36 12 32 46c-2 18-4 26-8 30l-2-36c-8-6-36-6-44 0l-2 36c-4-4-6-12-8-30z" fill="#2a1410"/>',
   body:'<path d="M14 140c4-26 22-36 46-36s42 10 46 36z" fill="#7a1a2e"/><path d="M44 106l16 18 16-18" fill="#e8b99a"/><circle cx="60" cy="124" r="3" fill="#f2e4d0"/>',
   extra:'<circle cx="34" cy="74" r="3" fill="#f2e4d0"/><circle cx="86" cy="74" r="3" fill="#f2e4d0"/>',lips:'#b02a3a'},
 nuno:{n:'Nuno Reis',r:'Guarda noturno',hi:'Boa noite, inspetor. Desculpe as mãos a tremer. É o café... e o resto.',skin:'#c68b62',bg:'#1e2636',
   hair:'<path d="M30 44c0-18 14-26 30-26s30 8 30 26z" fill="#1f2a44"/><rect x="26" y="40" width="68" height="8" rx="3" fill="#141c30"/><circle cx="60" cy="31" r="6" fill="#c9a86a"/>',
   body:'<path d="M14 140c4-26 22-36 46-36s42 10 46 36z" fill="#2d3a4f"/><path d="M48 104l12 14 12-14" fill="#9aa8b8"/><rect x="74" y="116" width="12" height="14" rx="2" fill="#c9a86a"/>',
   extra:'<path d="M48 84c6-5 18-5 24 0c-6 2-18 2-24 0z" fill="#8a8a8a"/><path d="M42 66c4 3 8 3 12 0M66 66c4 3 8 3 12 0" stroke="#8a5a40" stroke-width="1.5" fill="none" opacity=".7"/>',lips:'#7a4a3a'},
 chief:{n:'Inspetor-chefe Duarte',r:'',skin:'#d9a07a',bg:'#1e1418',
   hair:'<path d="M32 56c-2-28 14-38 28-38s32 8 30 38c-4-14-10-20-30-20s-24 6-28 20z" fill="#9a9a9a"/>',
   body:'<path d="M14 140c4-26 22-36 46-36s42 10 46 36z" fill="#3a3a40"/><path d="M48 104l12 14 12-14z" fill="#f2e4d0"/><path d="M57 114h6l3 26h-12z" fill="#8a1a28"/>',
   extra:'<path d="M40 48l14 2M80 48l-14 2" stroke="#6a6a6a" stroke-width="4" stroke-linecap="round"/>',lips:'#7a4a3a'},
 tomas:{n:'Tomás Lima',r:'Restaurador',hi:'Isto é um mal-entendido, de certeza. Eu só restauro molduras, sabe?',skin:'#f0c8a8',bg:'#2e2418',
   hair:'<g fill="#5a3418"><circle cx="38" cy="38" r="11"/><circle cx="52" cy="28" r="12"/><circle cx="68" cy="28" r="12"/><circle cx="82" cy="38" r="11"/><circle cx="32" cy="52" r="8"/><circle cx="88" cy="52" r="8"/></g>',
   body:'<path d="M14 140c4-26 22-36 46-36s42 10 46 36z" fill="#4a5a6a"/><path d="M36 112h48l6 28h-60z" fill="#b9a27f"/><g fill="#fff" opacity=".85"><circle cx="48" cy="124" r="4"/><circle cx="56" cy="130" r="2.5"/><circle cx="74" cy="120" r="3"/></g><rect x="84" y="40" width="4" height="22" fill="#e8c030" transform="rotate(20 86 50)"/>',
   extra:'<g fill="none" stroke="#2a1a10" stroke-width="2.5"><circle cx="48" cy="62" r="9"/><circle cx="72" cy="62" r="9"/><path d="M57 62h6"/></g><path d="M36 82c6 20 42 20 48 0" stroke="#5a3418" stroke-width="3" stroke-dasharray="1 3" fill="none" opacity=".6"/>',lips:'#a05a4a'}
};
function face(id,mood,w){
 const p=PEOPLE[id],m=mood||0;
 const brows=m>=2?'<path d="M40 50l14 4M80 50l-14 4" stroke="#2a1a10" stroke-width="3" stroke-linecap="round"/>':m===1?'<path d="M40 54l14-3M80 54l-14-3" stroke="#2a1a10" stroke-width="3" stroke-linecap="round"/>':'<path d="M40 52h14M66 52h14" stroke="#2a1a10" stroke-width="3" stroke-linecap="round"/>';
 const mouth=m>=2?`<ellipse cx="60" cy="92" rx="6" ry="5" fill="#3a1010"/>`:m===1?`<path d="M52 93c4-3 12-3 16 0" stroke="${p.lips}" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<path d="M52 90c4 4 12 4 16 0" stroke="${p.lips}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const sweat=m>=1?'<path d="M88 50c3 6 4 9 0 11c-4-2-3-5 0-11z" fill="#9fd8ff"/>':'';
 const sweat2=m>=2?'<path d="M30 60c3 6 4 9 0 11c-4-2-3-5 0-11z" fill="#9fd8ff"/>':'';
 return `<svg viewBox="0 0 120 140" ${w?`width="${w}"`:''} aria-hidden="true"><rect width="120" height="140" fill="${p.bg}"/>
 ${p.body}<rect x="52" y="90" width="16" height="18" fill="${p.skin}"/>
 <ellipse cx="60" cy="68" rx="28" ry="32" fill="${p.skin}"/><ellipse cx="32" cy="70" rx="5" ry="8" fill="${p.skin}"/><ellipse cx="88" cy="70" rx="5" ry="8" fill="${p.skin}"/>
 ${p.hair}<circle cx="48" cy="63" r="3.5" fill="#1a0a0a"/><circle cx="72" cy="63" r="3.5" fill="#1a0a0a"/><circle cx="49" cy="62" r="1" fill="#fff"/><circle cx="73" cy="62" r="1" fill="#fff"/>
 <path d="M60 66l-4 12h7" stroke="#00000033" stroke-width="2" fill="none"/>${brows}${mouth}${p.extra}${sweat}${sweat2}</svg>`;
}
function chief(){
 return `<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#1e1418"/>
 <rect x="20" y="30" width="150" height="110" fill="#8a5a34"/><rect x="30" y="40" width="40" height="30" fill="#f2e4d0" transform="rotate(-5 50 55)"/><rect x="90" y="50" width="50" height="34" fill="#f2e4d0" transform="rotate(4 115 67)"/><path d="M50 55L115 67L80 110" stroke="#c0201a" stroke-width="2" fill="none"/><rect x="60" y="96" width="40" height="30" fill="#fff" transform="rotate(-3 80 111)"/>
 <rect x="250" y="20" width="120" height="90" fill="#0c1420"/><path d="M310 20v90M250 65h120" stroke="#1e1418" stroke-width="5"/>
 <circle cx="230" cy="40" r="70" fill="#ffe7b0" opacity=".06"/>
 ${face('chief',0).replace('<svg ','<svg x="140" y="110" width="120" height="140" ')}
 <rect y="250" width="400" height="50" fill="#3a2418"/><rect x="40" y="236" width="90" height="16" fill="#f2e4d0" transform="rotate(-4 85 244)"/><rect x="290" y="230" width="20" height="22" rx="3" fill="#c9a86a"/><path d="M310 236h8v10h-8" stroke="#c9a86a" stroke-width="3" fill="none"/>
 <text x="200" y="285" text-anchor="middle" font-family="Special Elite,serif" font-size="16" fill="#cbb3ab">Inspetor-chefe Duarte</text></svg>`;
}

/* ---------- dados do caso ---------- */
const ICON={
 vitrine:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 20h18" stroke="currentColor" stroke-width="2"/></svg>',
 porta:'<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 10h16" stroke="currentColor" stroke-width="2"/></svg>',
 camara:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M17 10l4-2v8l-4-2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 chao:'<svg viewBox="0 0 24 24"><ellipse cx="9" cy="15" rx="4" ry="6" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="16" cy="9" rx="3" ry="5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};
const LENS='<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" fill="none" stroke="#3fd0c9" stroke-width="2.5"/><path d="M15 15l6 6" stroke="#3fd0c9" stroke-width="2.5" stroke-linecap="round"/></svg>';
const CLUES={
 vitrine:{th:'Ninguém força uma fechadura destas. Quem abriu tinha a chave mestra, e sabia onde ela estava.',x:50,y:44,t:'Vitrine aberta',d:'O vidro rachou ao fechar com força, mas a fechadura está intacta. Quem abriu usou a chave mestra, guardada na sala de segurança.',
  art:'<rect width="300" height="120" fill="#e6d3b8"/><rect x="110" y="20" width="80" height="80" fill="none" stroke="#2a1a14" stroke-width="3"/><rect x="186" y="54" width="14" height="10" fill="#c9a86a" stroke="#2a1a14"/><circle cx="210" cy="59" r="26" fill="none" stroke="#a3201a" stroke-width="3"/><text x="150" y="114" text-anchor="middle" font-size="11" font-family="Special Elite" fill="#2a1a14">fechadura intacta</text>'},
 porta:{th:'O cartão da curadora... ou alguém que quer que eu pense isso.',x:84,y:53,t:'Registo do cartão',d:'O leitor da porta mostra: cartão de Helena Costa usado às 23:38.',
  art:'<rect width="300" height="120" fill="#e6d3b8"/><rect x="70" y="18" width="160" height="84" rx="6" fill="#2b2f35"/><rect x="80" y="28" width="140" height="44" fill="#0a1a10"/><text x="150" y="46" text-anchor="middle" font-size="12" fill="#40ff90" font-family="monospace">ACESSO OK 23:38</text><text x="150" y="62" text-anchor="middle" font-size="12" fill="#40ff90" font-family="monospace">H. COSTA #0417</text><circle cx="150" cy="88" r="5" fill="#40ff90"/>'},
 camara:{th:'Oito minutos entre a câmara e a porta. Quem fez isto conhecia a rotina do guarda.',x:80,y:9,t:'Câmara desligada',d:'Foi desligada às 23:30 na sala de segurança, que fica mesmo ao lado do bengaleiro.',
  art:'<rect width="300" height="120" fill="#e6d3b8"/><rect x="60" y="14" width="180" height="92" fill="#111"/><g stroke="#333">'+Array.from({length:9},(_,i)=>`<line x1="60" y1="${20+i*10}" x2="240" y2="${20+i*10}"/>`).join('')+'</g><text x="150" y="58" text-anchor="middle" font-size="14" fill="#ddd" font-family="monospace">SEM SINAL</text><text x="150" y="78" text-anchor="middle" font-size="11" fill="#ff6a5a" font-family="monospace">23:30:12</text>'},
 chao:{th:'Gesso fresco. Neste museu, só uma pessoa trabalha com gesso.',x:72,y:84,t:'Pegadas de gesso',d:'Pó de gesso fresco, igual ao da oficina de restauro. As pegadas vão da vitrine até à porta.',
  art:'<rect width="300" height="120" fill="#3a1d14"/><g fill="#f2e4d0">'+[40,90,140,190,240].map((x,i)=>`<ellipse cx="${x}" cy="${i%2?72:52}" rx="14" ry="8" opacity="${1-i*.15}"/>`).join('')+'</g><text x="150" y="110" text-anchor="middle" font-size="11" font-family="Special Elite" fill="#f2e4d0">gesso de restauro</text>'}
};
const SUS=[
 {id:'helena',q:[
   {q:'Onde estava ontem à noite?',a:'Na gala da câmara municipal, das nove até à meia-noite. Há dezenas de fotografias minhas.',m:0},
   {q:'O seu cartão abriu a porta às 23:38. Como explica?',need:'porta',a:'Impossível! Deixei o casaco no bengaleiro do museu à tarde, com o cartão no bolso. Qualquer um podia tê-lo tirado.',m:1},
   {q:'O que significa a Dama de Prata para si?',a:'Fui eu que a trouxe para Lisboa. Dormi duas noites no armazém quando ela chegou. Não se rouba aquilo que se ama, inspetor.',m:0}]},
 {id:'nuno',q:[
   {q:'O que fez durante o turno?',a:'Fiz a ronda às onze. Às 23:30 fui buscar um café à esquina. Dez minutos, juro.',m:1},
   {q:'Quem desligou a câmara?',need:'camara',k:'tnuno',a:'Não fui eu! Quando voltei, a sala de segurança estava aberta. E vi o Tomás a sair pelas traseiras, com as mãos todas brancas.',m:1},
   {q:'Há quanto tempo trabalha aqui?',a:'Vinte e dois anos. Tenho uma filha a acabar o curso em Coimbra. Acha que eu deitava isso fora por uma estatueta?',m:0}]},
 {id:'tomas',q:[
   {q:'A que horas saiu do museu?',a:'Às dez, como sempre. Fui direto para casa.',m:0},
   {q:'Tem trabalhado com gesso?',need:'chao',a:'Gesso? Não... não toco em gesso há semanas. Estou só a pintar molduras.',m:1},
   {q:'O Nuno viu-o sair pelas traseiras perto da meia-noite.',need:'tnuno',k:'ttomas',a:'...Está bem. Voltei para buscar umas ferramentas. Só isso. Não tenho mais nada a dizer.',m:2},
   {q:'Porque voltou mesmo, Tomás?',need:'ttomas',a:'Tenho dívidas, está bem? A oficina vai fechar e há gente à espera do dinheiro. Mas ter dívidas não faz de ninguém ladrão.',m:2}]}
];
const TOTALQ=SUS.reduce((a,s)=>a+s.q.length,0);
const PROOF={chao:'Pegadas de gesso',porta:'Registo do cartão',camara:'Câmara desligada',vitrine:'Vitrine aberta'};
const BRIEF='Inspetor(a),\n\nEsta noite, entre as 23:00 e a meia-noite, roubaram a “Dama de Prata” do Museu de Arte de Lisboa. A peça vale mais de 200 mil euros.\n\nTrês pessoas tinham acesso à sala: a curadora, o guarda noturno e o restaurador. Examine a sala, ouça os três e traga-me uma prova que aguente em tribunal.\n\nConto consigo.\nDuarte';

const VIEWS=['menu','ajuda','casos','brief','cena','interro','caderno','acusar','fim'];
let S={view:'menu',clues:[],says:[],sel:null,acS:null,acP:null,done:null};
function save(){try{localStorage.setItem('cf2',JSON.stringify(S))}catch(e){}}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)}
function has(k){return S.clues.includes(k)||S.says.some(s=>s.k===k)}
function bump(){const b=$('nb');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
let tyT=null;
let tyEl=null,tyTxt='';
function say(txt){const s=$('sr');s.textContent='';setTimeout(()=>{s.textContent=txt},50)}
function finishType(){clearInterval(tyT);if(tyEl){tyEl.textContent=tyTxt;tyEl.classList.remove('caret')}tyEl=null}
/* efeito de máquina de escrever: o texto completo é anunciado uma vez ao leitor de ecrã */
function type(el,txt,done){
 finishType();say(txt);el.classList.add('caret');
 if(RM){el.textContent=txt;el.classList.remove('caret');done&&done();return}
 tyEl=el;tyTxt=txt;let i=0;el.textContent='';
 tyT=setInterval(()=>{i+=2;el.textContent=txt.slice(0,i);if(i>=txt.length){finishType();done&&done()}},18);
}
function go(v,focus){
 if(!VIEWS.includes(v))v='menu';
 if(v==='fim'&&!S.done)v='menu';
 if(['cena','interro','caderno','acusar','brief'].includes(v)&&!S.started)v='casos';
 if(S.view!==v)$('hintt').hidden=true;
 S.view=v;$('bg').style.backgroundImage=`url(img/${{menu:'menu',fim:'menu',casos:'escritorio',brief:'escritorio',ajuda:'escritorio',caderno:'escritorio',cena:'cena',interro:'sala',acusar:'sala'}[v]}.jpg)`;if(['cena','interro','caderno','acusar'].includes(v))S.last=v;
 document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===v));
 $('nav').hidden=!S.started||['menu','casos','ajuda','fim','brief'].includes(v);
 document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===v?'page':'false'));
 $('cont').hidden=!S.started||!!S.done;
 if(v==='brief'){$('chief').innerHTML=chief();type($('btxt'),BRIEF)}
 render();scrollTo(0,0);save();
 if(focus){const h=document.querySelector('#'+v+' h1, #'+v+' h2');const t=h||$('main');if(h)h.tabIndex=-1;t.focus({preventScroll:true})}
}
/* os botões são recriados em cada render: devolver o foco ao botão equivalente */
const KEYS=['c','s','q','as','ap'];
function render(){
 const a=document.activeElement,k=a&&a.dataset&&KEYS.find(x=>a.dataset[x]!==undefined),v=k&&a.dataset[k];
 draw();
 if(!k||document.activeElement!==document.body)return;
 let t=document.querySelector(`[data-${k}="${CSS.escape(v)}"]`);
 if(!t||t.disabled)t=k==='q'?document.querySelector('#talk .qs button:not([disabled])')||$('talk'):null;
 if(t){if(t.id==='talk')t.tabIndex=-1;t.focus({preventScroll:true})}
}
function draw(){
 $('nb').textContent=S.clues.length+S.says.length;
 $('pc').textContent=S.clues.length;
 $('prog').innerHTML=Object.keys(CLUES).map(k=>`<i class="${S.clues.includes(k)?'on':''}"></i>`).join('');
 $('hots').innerHTML=Object.entries(CLUES).map(([k,c])=>`<button class="hot ${S.clues.includes(k)?'got':''}" data-c="${k}" style="left:${c.x}%;top:${c.y}%" aria-label="Examinar: ${c.t}">${S.clues.includes(k)?ICON[k].replace('<svg','<svg style="color:#062523"'):LENS}</button>`).join('');
 // suspeitos
 $('sus').innerHTML=SUS.map(s=>{const p=PEOPLE[s.id];const nw=s.q.some((q,i)=>q.need&&has(q.need)&&!S.says.some(x=>x.s===s.id&&x.i===i));return `<button data-s="${s.id}" aria-pressed="${S.sel===s.id}">${face(s.id,0)}<b>${p.n}${nw?' <span class="badge">!</span>':''}</b><small>${p.r}</small></button>`}).join('');
 const s=SUS.find(x=>x.id===S.sel);
 if(s){
  const p=PEOPLE[s.id],mine=S.says.filter(x=>x.s===s.id),last=mine.slice(-1)[0];
  const mood=last?s.q[last.i].m:0, stress=Math.round(mine.reduce((a,x)=>a+s.q[x.i].m+1,0)/s.q.reduce((a,q)=>a+q.m+1,0)*100);
  const locked=s.q.filter(q=>q.need&&!has(q.need)).length;
  $('talk').innerHTML=`<div class="room"><div class="big mood-${mood}">${face(s.id,mood)}<div class="ask">Nervosismo</div><div class="stress"><i style="width:${stress}%"></i></div></div><div>
   <h3>${p.n} <small class="mut" style="font-family:Inter;font-size:14px">· ${p.r}</small></h3>
   ${last?`<div class="ask">Tu: ${s.q[last.i].q}</div>`:''}<div class="bubble" id="say"></div>
   <div class="qs">${s.q.map((q,i)=>{if(q.need&&!has(q.need))return '';const d=mine.some(x=>x.i===i);return `<button data-q="${i}" class="${!d&&q.need?'new':''}" ${d?'disabled':''}>${d?'✓':'›'} ${q.q}</button>`}).join('')}</div>
   ${locked?`<p class="mut" style="margin-top:10px;font-size:14px">${locked} pergunta${locked>1?'s':''} por desbloquear. Procura mais pistas.</p>`:''}</div></div>`;
  const say=$('say'),txt=last?'“'+s.q[last.i].a+'”':'“'+p.hi+'”';
  if(S._fresh){S._fresh=false;type(say,txt)}else say.textContent=txt;
 }else $('talk').innerHTML='<p class="mut">Nenhum suspeito na sala. Escolhe um acima.</p>';
 // quadro
 const rot=i=>`--r:${[-2.5,1.8,-1,2.6,-1.6,1][i%6]}deg`;
 $('cork').innerHTML='<p class="lbl">Pistas</p>'+(S.clues.length?S.clues.map((k,i)=>`<div class="pin" style="${rot(i)}"><b>${CLUES[k].t}</b>${CLUES[k].d}</div>`).join(''):'<div class="pin empty">Ainda sem pistas. Examina a cena do crime.</div>')+
  '<p class="lbl">Depoimentos</p>'+(S.says.length?S.says.map((x,i)=>{const q=SUS.find(y=>y.id===x.s).q[x.i];return `<div class="pin say" style="${rot(i+3)}">${face(x.s,q.m)}<b>${PEOPLE[x.s].n}</b>“${q.a}”</div>`}).join(''):'<div class="pin empty">Ainda sem depoimentos. Vai à sala de interrogatório.</div>');
 // acusação
 $('ps').innerHTML=SUS.map((s,i)=>`<button data-as="${s.id}" aria-pressed="${S.acS===s.id}">${face(s.id,S.acS===s.id?1:0)}<span class="num">${i+1} · ${PEOPLE[s.id].n}</span></button>`).join('');
 $('pp').innerHTML=S.clues.length?S.clues.map(k=>`<button data-ap="${k}" aria-pressed="${S.acP===k}"><span style="color:var(--paper)">${ICON[k]}</span>${PROOF[k]}</button>`).join(''):'<span class="mut">Precisas de pistas no quadro para acusar.</span>';
 $('go').disabled=!(S.acS&&S.acP);
 $('aw').textContent=S.clues.length<4?`Ainda faltam ${4-S.clues.length} pistas na cena. Podes acusar na mesma.`:'';
 if(S.done)result();
 objective();
}
function newQs(){let n=0;SUS.forEach(s=>s.q.forEach((q,i)=>{if((!q.need||has(q.need))&&!S.says.some(x=>x.s===s.id&&x.i===i))n++}));return n}
const WHERE={vitrine:'A peça estava no centro da sala, debaixo do holofote. Começa por aí.',porta:'Quem entrou teve de passar por alguma porta. Os leitores de cartão guardam tudo.',camara:'Olha para os cantos do teto. As câmaras também contam histórias.',chao:'Baixa a lanterna. O chão perto da vitrine tem marcas claras.'};
function hint(){
 const miss=Object.keys(CLUES).find(k=>!S.clues.includes(k));
 if(miss)return WHERE[miss];
 if(newQs())return 'Confronta os suspeitos com o que encontraste. Uma pista nova abre perguntas novas, e um depoimento pode abrir outro.';
 return 'Quem tinha motivo, oportunidade e deixou rasto? A prova tem de o ligar à vitrine, não só à porta.';
}
function objective(){
 const game=S.started&&!S.done&&['cena','interro','caderno','acusar'].includes(S.view);
 $('obj').hidden=!game;if(!game){$('hintt').hidden=true;return}
 const hb=$('hintt');if(!hb.hidden)hb.textContent='Duarte: “'+hint()+'”';
 const n=newQs();let t,to,lab;
 if(S.clues.length<4){t=`Examina a sala e encontra as 4 pistas (${S.clues.length}/4).`;to='cena';lab='Ir para a cena'}
 else if(n){t=`Interroga os suspeitos: tens ${n} pergunta${n>1?'s':''} por fazer.`;to='interro';lab='Interrogar'}
 else{t='Já tens tudo. Revê o quadro e faz a acusação.';to='acusar';lab='Acusar'}
 $('objt').textContent=t;const ob=$('objb');ob.textContent=lab;ob.dataset.to=to;ob.hidden=S.view===to;
 $('coach').hidden=S.clues.length>0;
}
function result(){
 const ok=S.done==='ok',part=S.done==='part',who=PEOPLE[S.acS]||PEOPLE.tomas;
 const head=ok?'Restaurador detido pelo roubo da Dama de Prata':part?'Suspeito libertado por falta de provas':(S.acS==='helena'?'Curadora acusada injustamente; ladrão à solta':'Guarda noturno acusado injustamente; ladrão à solta');
 const body=ok?'Tomás Lima voltou ao museu perto da meia-noite, tirou o cartão do casaco da curadora no bengaleiro, desligou a câmara e levou a estatueta. As pegadas de gesso, iguais às da oficina de restauro, ligaram-no à vitrine. A peça foi encontrada na sua oficina.'
  :part?'A polícia deteve Tomás Lima, mas a prova apresentada não o ligava diretamente à vitrine. O juiz mandou-o em liberdade. Fontes dizem que as pegadas de gesso no chão da sala nunca chegaram ao processo.'
  :`A investigação apontou para ${who.n}, mas o álibi resistiu. Entretanto, a Dama de Prata continua desaparecida e o verdadeiro culpado anda à solta.`;
 const stars=(ok?2:part?1:0)+(S.clues.length===4?1:0);
 const rank=['Estagiário(a)','Agente','Inspetor(a)','Detetive lendário(a)'][stars];
 const d=new Date();
 $('res').innerHTML=`<article class="paper"><div class="mast">Jornal da Ribeira</div><div class="dl"><span>Lisboa · ${d.toLocaleDateString('pt-PT',{day:'numeric',month:'long',year:'numeric'})}</span><span>Edição da manhã</span></div>
 <h2 class="head">${head}</h2><div class="cols"><div>${face(ok||part?'tomas':S.acS,ok?2:0)}<div class="cap">${ok||part?'Tomás Lima à saída da esquadra.':who.n+' nega tudo.'}</div></div><p>${body}</p></div></article>
 <div class="score"><div><b>${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</b>${rank}</div><div><b>${S.clues.length}/4</b>pistas</div><div><b>${S.says.length}/${TOTALQ}</b>depoimentos</div><div><b>${S.hints||0}</b>dicas pedidas</div></div>
 <aside class="letter epi"><p>${ok?'Bom trabalho, inspetor(a). A Dama de Prata volta amanhã à sala 3, e a Helena já me ligou duas vezes a agradecer. O Tomás pediu para falar consigo. Acho que quer pedir desculpa.':part?'Tinha o homem certo, mas um juiz precisa de mais do que palpites. Da próxima vez, traga-me a prova que o liga à vitrine.':'Às vezes o culpado mais óbvio é só o mais cansado. Volte à cena, inspetor(a). As pegadas ainda lá estão.'}\n\nDuarte</p></aside>
 <div class="stackb" style="margin:22px auto"><button class="pri" id="again">Jogar de novo</button><button class="sec" data-go="menu">Menu principal</button></div>`;
}
// lanterna
const sc=$('scene');
sc.addEventListener('pointermove',e=>{const r=sc.getBoundingClientRect();sc.style.setProperty('--mx',(e.clientX-r.left)+'px');sc.style.setProperty('--my',(e.clientY-r.top)+'px')});
sc.addEventListener('pointerleave',()=>{sc.style.setProperty('--mx','50%');sc.style.setProperty('--my','50%')});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go)return go(b.dataset.go,true);
 if(b.id==='cont')return go(S.last||'cena',true);
 if(b.id==='start'){S={view:'brief',clues:[],says:[],sel:null,acS:null,acP:null,done:null,started:true,hints:0};return go('brief',true)}
 if(b.id==='skip'){finishType();return}
 if(b.id==='tocena'){finishType();return go('cena',true)}
 if(b.id==='again'){S={view:'casos',clues:[],says:[],sel:null,done:null};return go('casos',true)}
 if(b.dataset.c){const k=b.dataset.c,c=CLUES[k];
   $('det').innerHTML=`<div class="clue"><div class="zoom" aria-hidden="true"><span class="lupa" style="background-position:${c.x}% ${c.y}%"></span><svg viewBox="0 0 300 120">${c.art}</svg></div><h3>${c.t}</h3><p id="cd"></p><p class="th">${c.th}</p></div>`;
   type($('cd'),c.d);
   if(!S.clues.includes(k)){S.clues.push(k);toast('Pista presa no quadro');bump()}
   render();save();if(innerWidth<760)$('det').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});return}
 if(b.dataset.s){S.sel=b.dataset.s;S._fresh=true;render();save();if(innerWidth<760)$('talk').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});return}
 if(b.dataset.q){const i=+b.dataset.q,q=SUS.find(x=>x.id===S.sel).q[i];if(!S.says.some(x=>x.s===S.sel&&x.i===i)){S.says.push({s:S.sel,i,k:q.k||null});toast(q.k?'Depoimento novo: perguntas desbloqueadas':'Depoimento preso no quadro');bump()}S._fresh=true;render();save();return}
 if(b.dataset.as){S.acS=b.dataset.as;render();return}
 if(b.dataset.ap){S.acP=b.dataset.ap;render();return}
 if(b.id==='go'){$('mtx').textContent=`Vais acusar ${PEOPLE[S.acS].n} com a prova “${PROOF[S.acP]}”. Não podes voltar atrás.`;openModal();return}
 if(b.id==='no'){closeModal();return}
 if(b.id==='yes'){closeModal(false);S.done=S.acS==='tomas'?(S.acP==='chao'?'ok':'part'):'bad';go('fim',true);return}
 if(b.id==='objb'){return go(b.dataset.to,true)}
 if(b.id==='hint'){S.hints=(S.hints||0)+1;const h=$('hintt');h.hidden=false;h.textContent='Duarte: “'+hint()+'”';save();return}
});
function openModal(){$('modal').hidden=false;$('yes').focus()}
function closeModal(back=true){$('modal').hidden=true;if(back)$('go').focus()}
document.addEventListener('keydown',e=>{
 if($('modal').hidden)return;
 if(e.key==='Escape'){e.preventDefault();closeModal();return}
 if(e.key==='Tab'){const f=[$('yes'),$('no')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
});
/* estado guardado: só aceita valores conhecidos (o localStorage pode ter sido alterado) */
function clean(x){
 const sus=SUS.map(s=>s.id),keys=Object.keys(CLUES),one=(v,l)=>l.includes(v)?v:null;
 if(!x||typeof x!=='object')return null;
 const clues=Array.isArray(x.clues)?[...new Set(x.clues.filter(k=>keys.includes(k)))]:[];
 const says=Array.isArray(x.says)?x.says.filter(o=>o&&sus.includes(o.s)&&Number.isInteger(o.i)&&SUS.find(s=>s.id===o.s).q[o.i]).map(o=>({s:o.s,i:o.i,k:SUS.find(s=>s.id===o.s).q[o.i].k||null})):[];
 const seen=new Set();
 return {view:one(x.view,VIEWS)||'menu',started:x.started===true,clues,says:says.filter(o=>{const id=o.s+o.i;if(seen.has(id))return false;seen.add(id);return true}),
  sel:one(x.sel,sus),acS:one(x.acS,sus),acP:one(x.acP,clues),done:one(x.done,['ok','part','bad']),last:one(x.last,['cena','interro','caderno','acusar']),hints:Number.isInteger(x.hints)&&x.hints>=0&&x.hints<1e4?x.hints:0};
}
function start(){
 try{const x=clean(JSON.parse(localStorage.getItem('cf2')));if(x)S=x}catch(e){}
 if(S.done&&!S.acS)S.done=null;
 go(S.view);
}
start();
})();
