(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var FONE='5583987699382';
function link(t){return 'https://wa.me/'+FONE+'?text='+encodeURIComponent(t)}

/* topo do computador e barra do celular */
var preso=$('.topo.preso'),barra=$('.barra'),marco=$('[data-marco]'),onde=$('#onde');
if('IntersectionObserver'in window&&marco){
 var passou=false,fim=false,digita=false,sim=false,secao=$('#simular');
 var barraEstado=function(){if(barra)barra.classList.toggle('ver-barra',passou&&!fim&&!digita&&!sim)};
 new IntersectionObserver(function(e){e=e[e.length-1];passou=!e.isIntersecting&&e.boundingClientRect.top<0;if(preso)preso.classList.toggle('ver',passou);barraEstado()}).observe(marco);
 if(onde)new IntersectionObserver(function(e){fim=e[e.length-1].isIntersecting;barraEstado()},{rootMargin:'0px 0px -72px 0px'}).observe(onde);
 if(secao)new IntersectionObserver(function(e){sim=e[e.length-1].isIntersecting;barraEstado()},{rootMargin:'-45% 0px -45% 0px'}).observe(secao);
 d.addEventListener('focusin',function(e){digita=e.target.matches('input[type=text]');barraEstado()});
 d.addEventListener('focusout',function(){digita=false;barraEstado()});
}

/* fileira do Colibris */
$$('[data-fita]').forEach(function(f){
 var t=$('ul',f),a=$('[data-ant]',f),p=$('[data-prox]',f);
 function passo(){var c=t.children;return c[1].offsetLeft-c[0].offsetLeft}
 function estado(){a.disabled=t.scrollLeft<8;p.disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-8}
 a.onclick=function(){t.scrollBy({left:-passo(),behavior:'smooth'})};p.onclick=function(){t.scrollBy({left:passo(),behavior:'smooth'})};
 t.addEventListener('scroll',estado,{passive:true});addEventListener('resize',estado);estado();
});

/* janelas */
function abre(j){d.body.style.paddingRight=(innerWidth-d.documentElement.clientWidth)+'px';j.showModal();var h=$('h2',j);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
$$('dialog').forEach(function(j){
 j.addEventListener('click',function(e){if(e.target===j||e.target.closest('[data-fechar]'))j.close()});
 j.addEventListener('close',function(){d.body.style.paddingRight=''});
});

/* dias de visita: a partir de amanha, sem domingo nem 25/12 e 01/01 */
var SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function dias(q){
 var r=[],h=new Date(),x=new Date(h.getFullYear(),h.getMonth(),h.getDate());
 while(r.length<q){x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1);var a=x.getDate(),m=x.getMonth();
  if(x.getDay()===0||(m===11&&a===25)||(m===0&&a===1))continue;r.push(x)}
 return r;
}
function dois(n){return (n<10?'0':'')+n}
var caixaDias=$('[data-dias]');
function poeDias(){
 var l=dias(6),chave=l[0].toDateString();if(caixaDias.dataset.dias===chave)return;caixaDias.dataset.dias=chave;
 caixaDias.innerHTML=l.map(function(x){var s=SEM[x.getDay()],n=dois(x.getDate()),v=s+', '+n+'/'+dois(x.getMonth()+1);
  return '<label><input type="radio" name="v-dia" value="'+v+'" aria-label="'+v+'"><span><small>'+s.slice(0,3)+'</small>'+n+'<small>'+MES[x.getMonth()]+'</small></span></label>'}).join('');
}
var jv=$('#visita');
if(jv&&jv.showModal){
 poeDias();
 $$('[data-visita]').forEach(function(b){b.addEventListener('click',function(e){
  e.preventDefault();poeDias();var n=b.dataset.visita;
  if(n)$$('input[name=v-imovel]',jv).forEach(function(i){i.checked=i.value===n});
  atualiza($('form',jv));limpa($('form',jv));abre(jv)})});
}
var js=$('#simulacao');
if(js&&js.showModal)$$('[data-simular]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();abre(js)})});

/* pedidos que saem pelo WhatsApp */
function texto(f){
 var v=function(n){var i=$('input[name$="'+n+'"]:checked',f);return i?i.value:''},l;
 if(f.dataset.pedido==='visita'){
  l=['Olá! Quero marcar uma visita.'];if(v('imovel'))l.push('Imóvel: '+v('imovel'));if(v('dia'))l.push('Dia: '+v('dia'));if(v('periodo'))l.push('Período: '+v('periodo'));
 }else{
  var e=$('input[type=text]',f).value;
  l=['Olá! Quero fazer uma simulação.'];if(f.dataset.imovel)l.push('Imóvel: '+f.dataset.imovel);if(v('renda'))l.push('Renda da família: '+v('renda')+' por mês');if(v('fgts'))l.push('FGTS: '+v('fgts'));if(e)l.push('Entrada: R$ '+e);
 }
 return l.join('\n');
}
function atualiza(f){$('[data-enviar]',f).href=link(texto(f))}
function falta(c,sim){var g=$('legend',c),m=$('em',g);c.classList.toggle('falta',sim);
 if(sim&&!m){m=d.createElement('em');m.setAttribute('role','alert');g.appendChild(m);m.textContent=c.dataset.falta}else if(!sim&&m)m.remove()}
function limpa(f){$$('fieldset',f).forEach(function(c){falta(c,false)})}
$$('form.pedido').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();$('[data-enviar]',f).click()});
 f.addEventListener('change',function(e){var c=e.target.closest('fieldset');if(c)falta(c,false);atualiza(f)});
 var t=$('input[type=text]',f);
 if(t)t.addEventListener('input',function(){var n=t.value.replace(/\D/g,'').replace(/^0+/,'').slice(0,7);t.value=n.replace(/\B(?=(\d{3})+$)/g,'.');atualiza(f)});
 $('[data-enviar]',f).addEventListener('click',function(e){
  var p=null;$$('fieldset',f).forEach(function(c){var ok=!!$('input:checked',c);falta(c,!ok);if(!ok&&!p)p=c});
  if(p){e.preventDefault();$('input',p).focus({preventScroll:true});p.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  else atualiza(f)});
 atualiza(f);
});

/* documentos: abre a resposta */
$$('a[href="#documentos"]').forEach(function(a){a.addEventListener('click',function(){var x=$('#documentos');if(x)x.closest('details').open=true})});

/* fotos em tela cheia */
var tela=$('#tela'),dados=$('#fotos-dados');
if(tela&&dados&&tela.showModal){
 var F=JSON.parse(dados.textContent),tr=$('.trilho',tela),conta=$('.conta',tela),abas=$$('[data-aba]',tela),A=$('.ant',tela),P=$('.seg',tela),i=0;
 var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 tr.innerHTML=F.map(function(f){return '<li><img alt="'+f[1]+'" width="'+f[3]+'" height="'+f[4]+'"'+(f[2]==='Plantas'?' class="planta"':'')+'><p>'+f[1]+'</p></li>'}).join('');
 var im=$$('img',tr);
 var marca=function(n){i=n;[n,n+1,n-1,n+2].forEach(function(k){if(F[k]&&!im[k].getAttribute('src'))im[k].src=F[k][0]});
  var pl=F[n][2]==='Plantas',g=F.filter(function(f){return (f[2]==='Plantas')===pl});conta.textContent=F.length>1?(g.indexOf(F[n])+1)+' de '+g.length:'';A.disabled=n===0;P.disabled=n===F.length-1;A.hidden=P.hidden=F.length<2;
  abas.forEach(function(b){if(b.dataset.aba===F[n][2])b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})};
 var vai=function(n,ja){n=Math.max(0,Math.min(F.length-1,n));marca(n);alvo=ja||calmo?0:Date.now()+700;tr.scrollTo({left:n*tr.clientWidth,behavior:ja||calmo?'instant':'smooth'})};
 var espera,alvo=0,confere=function(){if(Date.now()<alvo){espera=setTimeout(confere,120);return}var n=Math.round(tr.scrollLeft/tr.clientWidth);if(n!==i&&F[n])marca(n)};
 tr.addEventListener('scroll',function(){clearTimeout(espera);espera=setTimeout(confere,80)},{passive:true});
 tr.addEventListener('touchstart',function(){alvo=0},{passive:true});
 $$('[data-foto]').forEach(function(b){b.addEventListener('click',function(){abre(tela);vai(+b.dataset.foto,true);tr.focus({preventScroll:true})})});
 A.onclick=function(){vai(i-1)};P.onclick=function(){vai(i+1)};
 abas.forEach(function(b){b.onclick=function(){vai(F.findIndex(function(f){return f[2]===b.dataset.aba}),true)}});
 tela.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();vai(i-1)}if(e.key==='ArrowRight'){e.preventDefault();vai(i+1)}});
 addEventListener('resize',function(){if(tela.open)vai(i,true)});
}
})();
