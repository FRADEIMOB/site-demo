'use strict';
{
const ZAP='5583987699382',$=i=>document.getElementById(i),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=m=>'https://wa.me/'+ZAP+'?text='+encodeURIComponent(m);
const prc=x=>(x.apd?'<small>a partir de</small> ':'')+brl(x.preco),prt=x=>(x.apd?'a partir de ':'')+brl(x.preco);
const brl=n=>'R$\u00a0'+Number(n).toLocaleString('pt-BR');
const ic=(n,c='ic')=>`<svg class="${c}"><use href="#${n}"/></svg>`;
qa('.zap').forEach(a=>{a.href=link(a.dataset.m);a.target='_blank';a.rel='noopener';});

/* ---------- memória do aparelho (favoritos) ---------- */
let fav=[];try{fav=JSON.parse(localStorage.getItem('frade_fav')||'[]');if(!Array.isArray(fav))fav=[];}catch(e){}
const guarda=()=>{try{localStorage.setItem('frade_fav',JSON.stringify(fav));}catch(e){}};
let tMsg;const avisa=t=>{const m=$('msg');m.textContent=t;m.classList.add('on');clearTimeout(tMsg);tMsg=setTimeout(()=>m.classList.remove('on'),2200);};

/* ---------- imóveis ---------- */
let L=[],F={tipo:'',bairro:'',max:'',q:'',ord:'d',tag:''},N=innerWidth<=640?6:9;
const PG0=N;
/* ordem dos destaques: os de melhor foto primeiro (número da foto no catálogo); sem foto fica no fim */
const DEST='61 21 n164 32 9 67 41 53 90 n156 57 25 n165 85 74 92 42 54 11 2 30 n185 63 72 n148 77 81 83 44 91 93'.split(' '),lug=x=>{if(x.dest)return x.dest;if(!x.fotos.length)return 999;const i=DEST.indexOf(String(x.fotos[0]).split('_')[0]);return i<0?500:i;};
const mini=(x,p='')=>x.fotos.length?`<img class="mini" src="im/${x.fotos[0]}.webp" alt=""${p}>`:`<i class="mini">${ic('casa','')}</i>`;
const placa=(x,m='')=>`<b>${esc(x.bairro)}</b><span>${esc(x.tipo)}${x.cidade!=='João Pessoa'?', '+esc(x.cidade):''}</span>${m}`;
const TAGS=[['','Todos'],['pronto','Pronto para morar'],['obra','Na planta'],['Piscina','Com piscina'],['Suíte','Com suíte'],['casa','Casas'],['Vaga privativa','Vaga privativa']];
const nome=x=>`${x.tipo} em ${x.bairro}`;
const quartos=x=>x.quartos?x.quartos+(x.quartos==='1'?' quarto':' quartos'):'';
const area=x=>x.area?x.area+' m²':'';
const prazo=x=>x.pronto?'Pronto para morar':x.entrega?(/^\w{3}\/\d{4}$/.test(x.entrega)?'Entrega '+x.entrega.toLowerCase():x.entrega):'';
const temTag=(x,t)=>!t||(t==='pronto'?x.pronto:t==='obra'?!!x.entrega&&!x.pronto:t==='casa'?x.tipo==='Casa':x.itens.some(i=>i.toLowerCase().includes(t.toLowerCase())));
const passa=x=>(!F.tipo||x.tipo===F.tipo)&&(!F.bairro||x.bairro===F.bairro)&&(!F.max||x.preco<=+F.max)&&(!F.q||x.q.includes(+F.q))&&temTag(x,F.tag);
const ordena=l=>l.sort((a,b)=>F.ord==='d'?lug(a)-lug(b)||a.preco-b.preco:F.ord==='M'?b.preco-a.preco:F.ord==='p'?(b.pronto-a.pronto)||a.preco-b.preco:a.preco-b.preco);
const dados=x=>{const d=[[quartos(x),'cama'],[area(x),'area']].filter(d=>d[0]),r=x.itens.slice(0,Math.max(1,3-d.length));return d.map(d=>`<span>${ic(d[1],'')}${esc(d[0])}</span>`).join('')+r.map(i=>`<span>${esc(i)}</span>`).join('');};
const VZ='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const cartao=(x,i,g)=>`<article class="cd${g?' g':''}">
<button class="hb${x.fotos.length?'':' pl'}" data-fav="${x.id}" aria-pressed="${fav.includes(x.id)}" aria-label="Guardar nos favoritos">${ic('cor','')}</button>
${x.fotos.length?`<div class="f"><div class="fs" data-ab="${x.id}">${x.fotos.map((f,k)=>k?`<img src="${VZ}" data-s="im/${f}.webp" alt="">`:`<img src="im/${f}.webp" alt="${esc(nome(x))}" loading="lazy" decoding="async">`).join('')}</div>`:`<div class="f placa" data-ab="${x.id}">${placa(x)}`}${prazo(x)?`<span class="sel">${esc(prazo(x))}</span>`:''}${x.fotos.length>1?`<div class="pt">${x.fotos.map((f,k)=>`<i${k?'':' class="on"'}></i>`).join('')}</div><button class="sf e" data-sf="-1" aria-label="Foto anterior" tabindex="-1">${ic('sx')}</button><button class="sf d" data-sf="1" aria-label="Próxima foto" tabindex="-1">${ic('sx')}</button>`:''}</div>
<div class="pr">${prc(x)}</div><h3><a href="#${x.id}">${esc(nome(x))}</a></h3><p class="esp">${dados(x)}</p></article>`;
function pinta(){
  const l=ordena(L.filter(passa)),n=l.length;
  const livre=!F.tag&&!F.tipo&&!F.bairro&&!F.max&&!F.q,gd=F.ord==='d'&&livre,T=L.length;
  $('gr').innerHTML=n?l.slice(0,N).map((x,i)=>cartao(x,i,gd&&!i)).join(''):`<div class="nada"><h3>Nenhum imóvel com esses filtros</h3><a class="bt b1" target="_blank" rel="noopener" href="${link(pedido())}">${ic('wa')}Pedir para o corretor procurar</a></div>`;
  $('nTot').textContent=T;$('nImv').textContent=livre?'':n===T?`Todos os ${T} imóveis`:n===1?`1 de ${T} imóveis com esses filtros`:`${n} de ${T} imóveis com esses filtros`;
  $('bVer').textContent=livre?`Ver ${T} imóveis`:n?`Ver ${n} de ${T}`:'Ver opções';
  const falta=n-N;$('maisCx').style.display=falta<=0?'none':'';$('maisN').textContent=`${Math.min(N,n)} de ${n}`;
  $('fil').innerHTML=TAGS.map(([k,t])=>`<button aria-pressed="${F.tag===k}" data-tag="${k}">${t}</button>`).join('');
  $('favN').textContent=fav.length||'';
  $('act').innerHTML=[['tipo',F.tipo],['bairro',F.bairro],['max',F.max&&'Até '+brl(F.max)],['q',F.q&&F.q+(F.q==='1'?' quarto':' quartos')]].filter(a=>a[1]).map(([k,t])=>`<button data-tir="${k}" aria-label="Tirar filtro ${esc(t)}">${esc(t)}${ic('xis','')}</button>`).join('');
}
$('act').addEventListener('click',e=>{const b=e.target.closest('[data-tir]');if(b){F[b.dataset.tir]='';N=PG0;sinc();pinta();lembra();}});
function pedido(){const p=[F.tipo||'Imóvel',F.bairro&&'em '+F.bairro,F.max&&'até '+brl(F.max),F.q&&`com ${F.q} quarto${F.q>1?'s':''}`,F.tag&&(TAGS.find(t=>t[0]===F.tag)||[])[1]?.toLowerCase()].filter(Boolean).join(', ');return `Olá! Vim pelo site da Frade Imóveis e estou procurando: ${p}.`;}
function campos(){const o=(l,t)=>`<option value="">${t}</option>`+l.map(v=>`<option>${esc(v)}</option>`).join(''),u=k=>[...new Set(L.map(x=>x[k]))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  $('fTipo').innerHTML=o(u('tipo'),'Todos');$('fBairro').innerHTML=o(u('bairro'),'Todos');sinc();}
function sinc(){$('fTipo').value=F.tipo;$('fBairro').value=F.bairro;$('fMax').value=F.max;$('fQ').value=F.q;$('fOrd').value=F.ord;}
[['fTipo','tipo'],['fBairro','bairro'],['fMax','max'],['fQ','q'],['fOrd','ord']].forEach(([i,k])=>$(i).addEventListener('change',e=>{F[k]=e.target.value;N=PG0;pinta();lembra();}));
$('busca').addEventListener('submit',e=>{e.preventDefault();$('imoveis').scrollIntoView();});
$('fil').addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(!b)return;F.tag=b.dataset.tag;N=PG0;const s=$('fil').scrollLeft;pinta();$('fil').scrollLeft=s;lembra();});
$('mais').addEventListener('click',()=>{const y=scrollY;N+=24;pinta();scrollTo({top:y,behavior:'instant'});lembra();});
/* fotos do cartão: as outras só carregam quando a pessoa chega perto delas */
const solta=c=>qa('img[data-s]',c).forEach(i=>{i.src=i.dataset.s;i.removeAttribute('data-s');});
for(const ev of ['pointerover','touchstart','focusin'])document.addEventListener(ev,e=>{const c=e.target.closest?.('.cd');if(c)solta(c);},{passive:true});
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList?.contains('fs'))return;const k=Math.round(t.scrollLeft/t.clientWidth);qa('.pt i',t.parentNode).forEach((p,i)=>p.classList.toggle('on',i===k));},{capture:true,passive:true});
document.addEventListener('click',e=>{const s=e.target.closest('[data-sf]');if(s){const t=s.parentNode.querySelector('.fs'),n=t.children.length,i=(Math.round(t.scrollLeft/t.clientWidth)+ +s.dataset.sf+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:'smooth'});return;}const f=e.target.closest('.f [data-ab],.f[data-ab]');if(f)location.hash=f.dataset.ab;});

/* ---------- bairros ---------- */
function bairros(){const m=new Map();L.forEach(x=>{const b=m.get(x.bairro)||{n:0,min:1e9,x};b.n++;b.min=Math.min(b.min,x.preco);if(lug(x)<lug(b.x))b.x=x;m.set(x.bairro,b);});
  const l=[...m].sort((a,b)=>!a[1].x.fotos.length-!b[1].x.fotos.length||b[1].n-a[1].n||a[1].min-b[1].min).slice(0,9);
  $('bl').innerHTML=l.map(([b,d],i)=>`<li><button data-b="${esc(b)}" data-i="${i}"${i?'':' class="on"'}>${mini(d.x,' loading="lazy"')}<b>${esc(b)}<i>${d.n===1?'1 imóvel':d.n+' imóveis'}</i></b><span>${d.n===1?'':'<i>a partir de</i>'}${brl(d.min)}</span></button></li>`).join('');
  $('bf').innerHTML=innerWidth>860?l.map(([b,d],i)=>d.x.fotos.length?`<img src="im/${d.x.fotos[0]}.webp" alt="" loading="lazy"${i?'':' class="on"'}>`:'').join(''):'';}
const acende=e=>{const b=e.target.closest?.('[data-b]');if(!b)return;qa('button',$('bl')).forEach(x=>x.classList.toggle('on',x===b));qa('img',$('bf')).forEach((m,i)=>m.classList.toggle('on',i===+b.dataset.i));};
$('bl').addEventListener('pointerover',acende);$('bl').addEventListener('focusin',acende);
$('bl').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b)return;Object.assign(F,{tipo:'',bairro:b.dataset.b,max:'',q:'',tag:''});N=PG0;sinc();pinta();lembra();$('imoveis').scrollIntoView();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return;e.preventDefault();e.stopPropagation();const id=b.dataset.fav,t=fav.includes(id);fav=t?fav.filter(x=>x!==id):[...fav,id];guarda();
  qa(`[data-fav="${id}"]`).forEach(h=>{h.setAttribute('aria-pressed',!t);const s=h.querySelector('span');if(s)s.textContent=t?'Guardar':'Guardado';});$('favN').textContent=fav.length||'';avisa(t?'Tirado dos favoritos':'Guardado nos favoritos');if($('dFav').open)abreFav();},true);

/* ---------- ficha do imóvel ---------- */
let atual=null;
function abreImv(x){
  atual=x;const nums=[[quartos(x)&&x.quartos,x.quartos==='1'?'quarto':'quartos'],[x.area&&x.area+' m²','área'],[x.pronto?'Pronto':x.entrega,'entrega']].filter(n=>n[0]);
  const par=L.filter(y=>y.id!==x.id).map(y=>[y,Math.abs(y.preco-x.preco)/x.preco+(y.bairro===x.bairro?-.4:0)+(y.tipo===x.tipo?0:.15)+(y.fotos.length?0:.12)]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(p=>p[0]);
  const nf=x.fotos.length;
  $('cImv').innerHTML=`<div class="fic">${nf?`<div class="gal"><div class="trk" id="trk" tabindex="0" aria-label="Fotos">${x.fotos.map((f,i)=>`<div><img src="im/${f}.webp" alt="Foto ${i+1} de ${nf}"${i?' loading="lazy"':''}></div>`).join('')}</div>
${nf>1?`<button class="ga e" data-g="-1" aria-label="Foto anterior">${ic('sx')}</button><button class="ga d" data-g="1" aria-label="Próxima foto">${ic('sx')}</button><span class="cont" id="cont">1 de ${nf}</span>`:''}</div>`:`<div class="gal placa">${placa(x,`<a class="bt b4" target="_blank" rel="noopener" href="${link(`Olá! Vim pelo site da Frade Imóveis e quero ver as fotos deste imóvel: ${nome(x)}, ${prt(x)} (código ${x.cod}).`)}">${ic('wa')}Pedir as fotos</a>`)}</div>`}
<div class="inf"><h2>${esc(nome(x))}</h2><p class="lo">${esc(x.cidade)}, código ${x.cod}</p><div class="pr">${prc(x)}</div>
${nums.length?`<div class="nums">${nums.map(n=>`<div><b>${esc(n[0])}</b>${n[1]}</div>`).join('')}</div>`:'<div style="height:18px"></div>'}
${x.itens.length?`<ul class="its">${x.itens.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:''}
<div class="ac"><a class="bt b1" target="_blank" rel="noopener" href="${link(`Olá! Vim pelo site da Frade Imóveis e quero visitar este imóvel: ${nome(x)}, ${prt(x)} (código ${x.cod}).`)}">${ic('wa')}Quero visitar</a>
<div class="l"><button class="bt b3" data-simu>Simular este</button><button class="bt b3" data-fav="${x.id}" aria-pressed="${fav.includes(x.id)}"><span>${fav.includes(x.id)?'Guardado':'Guardar'}</span></button></div></div></div></div>
<div class="par"><h3>Parecidos com este</h3><div class="gr">${par.map(y=>cartao(y)).join('')}</div></div>`;
  const t=$('trk'),c=$('cont');if(t){t.addEventListener('scroll',()=>{if(c)c.textContent=Math.round(t.scrollLeft/t.clientWidth)+1+' de '+x.fotos.length;},{passive:true});
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();passaFoto(e.key==='ArrowRight'?1:-1);}});}
  if(!$('dImv').open)$('dImv').showModal();$('cImv').scrollTop=0;
}
function passaFoto(d){const t=$('trk'),n=t.children.length,i=(Math.round(t.scrollLeft/t.clientWidth)+d+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:'smooth'});}
$('cImv').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g)passaFoto(+g.dataset.g);if(e.target.closest('[data-simu]')){S.alvo=atual.id;history.replaceState(null,'',location.pathname+location.search);fecha();simu();setTimeout(()=>$('simular').scrollIntoView(),30);}});
const fecha=()=>{qa('dialog[open]').forEach(d=>d.close());};
qa('[data-f]').forEach(b=>b.addEventListener('click',fecha));
qa('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)fecha();}));
$('dImv').addEventListener('close',()=>{atual=null;if(L.some(x=>'#'+x.id===location.hash)){const y=scrollY;history.replaceState(null,'',location.pathname+location.search);scrollTo(0,y);}});
const rota=()=>{const x=L.find(x=>'#'+x.id===location.hash);if(x){if($('dFav').open)$('dFav').close();abreImv(x);}};
addEventListener('hashchange',rota);

/* ---------- favoritos ---------- */
function abreFav(){const l=fav.map(i=>L.find(x=>x.id===i)).filter(Boolean);
  $('cFav').innerHTML=`<div class="fvs"><h2>Meus favoritos</h2>${l.length?`<ul>${l.map(x=>`<li>${mini(x)}<button data-ab="${x.id}"><b>${prc(x)}</b>${esc(nome(x))}</button><button class="tr" data-fav="${x.id}" aria-label="Tirar dos favoritos">${ic('xis')}</button></li>`).join('')}</ul><a class="bt b1" style="width:100%" target="_blank" rel="noopener" href="${link('Olá! Vim pelo site da Frade Imóveis e gostei destes imóveis:\n\n'+l.map(x=>`• ${nome(x)}, ${prt(x)} (código ${x.cod})`).join('\n')+'\n\nQuero saber mais.')}">${ic('wa')}Mandar minha lista para o corretor</a>`:`<p style="margin:14px 0 22px;color:var(--tx2)">Nenhum imóvel guardado.</p><button class="bt b2" data-ver style="width:100%">Ver imóveis</button>`}</div>`;
  if(!$('dFav').open)$('dFav').showModal();}
$('favAbre').addEventListener('click',abreFav);
$('cFav').addEventListener('click',e=>{const a=e.target.closest('[data-ab]');if(a){$('dFav').close();location.hash=a.dataset.ab;}if(e.target.closest('[data-ver]')){fecha();$('imoveis').scrollIntoView();}});

/* ---------- simulação ---------- */
/* a renda começa no salário mínimo do ano (2026: 1.621; 2027: 1.743) e vai ao teto do Minha Casa Minha Vida */
const MIN=new Date()>=new Date(2027,0,1)?1743:1621,TETO=13000,RD=[MIN];for(let r=Math.floor(MIN/100)*100+100;r<=TETO;r+=100)RD.push(r);
const S={renda:3000,tipo:'Carteira assinada',fgts:'Sim',alvo:'',nome:''},OP={tipo:['Carteira assinada','Autônomo','Servidor público','Aposentado'],fgts:['Sim','Não','Não sei']};
$('sRg').max=RD.length-1;$('sMin').textContent=brl(MIN);$('sMax').textContent=brl(TETO)+' ou mais';
function simu(){
  const x=L.find(y=>y.id===S.alvo),r=$('sRg'),topo=S.renda>=TETO,k=RD.reduce((m,v,i)=>Math.abs(v-S.renda)<Math.abs(RD[m]-S.renda)?i:m,0),t=k/(RD.length-1),p=Math.floor(S.renda*.3/10)*10;
  S.renda=RD[k];r.value=k;r.style.setProperty('--v',`calc(${(17-34*t).toFixed(2)}px + ${(t*100).toFixed(3)}%)`);r.setAttribute('aria-valuetext',brl(S.renda));$('sR').textContent=brl(S.renda)+(topo?' ou mais':'');$('sP').textContent=brl(p);
  qa('.ops').forEach(f=>f.lastElementChild.innerHTML=OP[f.dataset.k].map(o=>`<button type="button" data-o="${esc(o)}" aria-pressed="${S[f.dataset.k]===o}">${esc(o)}</button>`).join(''));
  $('sAlvo').innerHTML=x?`<div class="alvo">${mini(x)}<span><b>${esc(nome(x))}</b>${prt(x)}</span><button data-tira aria-label="Simular sem escolher imóvel">${ic('xis')}</button></div>`:'';
  if($('sNome').value!==S.nome)$('sNome').value=S.nome;
  $('sWa').href=link(`Olá! Vim pelo site da Frade Imóveis e quero fazer uma simulação.\n\n${S.nome.trim()?'Nome: '+S.nome.trim()+'\n':''}Renda da família: ${brl(S.renda)}${topo?' ou mais':''}\nComo recebe: ${S.tipo}\nTem FGTS: ${S.fgts}${x?`\nImóvel: ${nome(x)}, ${prt(x)} (código ${x.cod})`:''}`);
}
$('sRg').addEventListener('input',e=>{S.renda=RD[+e.target.value];simu();lembra();});
$('sNome').addEventListener('input',e=>{S.nome=e.target.value;simu();lembra();});
$('simular').addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o){const k=o.closest('.ops').dataset.k;S[k]=o.dataset.o;simu();$('simular').querySelector(`[data-k=${k}] [aria-pressed=true]`).focus({preventScroll:true});lembra();}else if(e.target.closest('[data-tira]')){S.alvo='';simu();lembra();}});

/* ---------- visita ---------- */
const V={dia:0,per:'de manhã'},DIAS=[];{const d=new Date();d.setHours(12,0,0,0);while(DIAS.length<6){d.setDate(d.getDate()+1);const f=d.getDate()+'/'+(d.getMonth()+1);if(d.getDay()&&!['25/12','1/1'].includes(f))DIAS.push(new Date(d));}}
function visita(){const s=o=>d=>d.toLocaleDateString('pt-BR',o).replace('.','');
  $('dias').innerHTML=DIAS.map((d,i)=>`<button data-d="${i}" aria-pressed="${i===V.dia}">${s({weekday:'short'})(d)}<b>${d.getDate()}</b>${s({month:'short'})(d)}</button>`).join('');
  $('per').innerHTML=['de manhã','à tarde'].map(p=>`<button data-p="${p}" aria-pressed="${p===V.per}">${p[0].toUpperCase()+p.slice(1)}</button>`).join('');
  const d=DIAS[V.dia],t=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'});
  $('vWa').href=link(`Olá! Vim pelo site e quero visitar o escritório da Frade Imóveis: ${t}, ${V.per}.`);$('vWa').lastElementChild.textContent=`Marcar ${d.toLocaleDateString('pt-BR',{weekday:'long'}).split('-')[0]} ${V.per}`;}
$('dias').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){V.dia=+b.dataset.d;visita();}});
$('per').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){V.per=b.dataset.p;visita();}});

/* ---------- capa: a fachada sobe na frente do título, anoitece e acende ---------- */
const topo=$('topo'),hero=$('hero'),cena=$('cena'),tt=$('tt'),busca=$('busca'),ceu=$('ceu'),loja=$('loja'),um=$('um'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let q=0,M={};
/* medidas da foto: altura/largura, onde começa a moldura laranja no alto, e as bordas dela na largura */
const FO={r:0.72,t:0.0298,e:0.0393,d:0.6171},suave=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);},some=(e,o)=>{e.style.opacity=o;e.style.visibility=o<.02?'hidden':'';};
function mede(){const vw=document.documentElement.clientWidth,vh=cena.clientHeight,cel=vw<=760,W=cel?vw*.95/(FO.d-FO.e):Math.max(vw,vh*1.02),H=W*FO.r,fim=tt.offsetTop+tt.offsetHeight,T=H*FO.t;
  const de=Math.max(vh*(cel?.36:.42),fim+(cel?24:30)),ate=cel?Math.max(vh*.36,(vh-H)*.62):Math.max(98,vh-H+T);
  M={vh,H,de:de-T,ate:Math.min(ate,de)-T,x:cel?W/2-vw/2+(vw-W*(FO.d-FO.e))/2-W*FO.e:0,curso:hero.offsetHeight-vh};
  /* o céu acompanha a loja: as nuvens ficam logo atrás do telhado, longe do título */
  {const teto=M.de+(cel?T:H*.139),w=Math.max(vw*(cel?1:1.16),(teto+14+vh*.09)/(.66*.625)),h=w*.625;ceu.style.cssText=`inset:auto;width:${w}px;height:${h}px;left:${cel?vw-w+26:0}px;top:${teto+14-h*.66}px`;}
  loja.style.width=W+'px';loja.style.height=H+'px';loja.style.marginLeft=-W/2+'px';rola();}
function rola(){q=0;const y=scrollY,p=quieto||M.curso<=0?0:Math.max(0,Math.min(1,y/M.curso));
  if(y<hero.offsetHeight+80){const s=suave(.02,.86,p);loja.style.transform=`translate3d(${M.x}px,${M.de+(M.ate-M.de)*s}px,0)`;ceu.style.transform=`translate3d(0,${-M.vh*.07*s}px,0)`;cena.style.setProperty('--p',(suave(.14,.78,p)*.97).toFixed(3));cena.style.setProperty('--n',suave(.34,.8,p).toFixed(3));cena.style.setProperty('--d',suave(.6,.86,p).toFixed(3));
    some(busca,1-suave(.03,.2,p));some(tt,1-suave(.05,.26,p));}
  /* quando a cena começa a sair, o menu já está fechado: nada passa por trás dele */
  const sai=y>M.curso;topo.classList.toggle('s',sai);topo.classList.toggle('n',p>.4&&y<um.offsetTop+um.offsetHeight-70);document.body.classList.toggle('foi',y>M.vh*.4);}
addEventListener('scroll',()=>{q=q||requestAnimationFrame(rola);},{passive:true});addEventListener('resize',mede);document.fonts?.ready.then(mede);

/* ---------- início ---------- */
const hot=window.claude?.hot;function lembra(){hot?.snapshot?.(()=>({F,N,S}));}
const liga=d=>{if(d){Object.assign(F,d.F);N=d.N||PG0;Object.assign(S,d.S);}
  visita();simu();mede();
  fetch('imoveis.json').then(r=>r.json()).then(l=>{L=l;campos();pinta();bairros();simu();rota();}).catch(()=>{$('nImv').textContent='';$('gr').innerHTML=`<div class="nada"><h3>Os imóveis não carregaram</h3><p>Atualize a página ou fale direto com o corretor.</p><a class="bt b1" target="_blank" rel="noopener" href="${link('Olá! Vim pelo site da Frade Imóveis e quero ver os imóveis.')}">${ic('wa')}Falar com corretor</a></div>`;});};
hot?.ready?hot.ready(liga):liga(hot?.data);
}
