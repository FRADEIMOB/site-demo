(function(){
var d=document,preso=d.querySelector('.topo.preso'),marco=d.querySelector('[data-marco]');
if(preso&&marco&&'IntersectionObserver'in window){new IntersectionObserver(function(e){preso.classList.toggle('ver',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(marco)}
d.querySelectorAll('[data-fita]').forEach(function(f){
 var t=f.querySelector('ul'),a=f.querySelector('[data-ant]'),p=f.querySelector('[data-prox]');
 function passo(){var c=t.children;return c[1].offsetLeft-c[0].offsetLeft}
 function estado(){a.disabled=t.scrollLeft<8;p.disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-8}
 a.onclick=function(){t.scrollBy({left:-passo(),behavior:'smooth'})};p.onclick=function(){t.scrollBy({left:passo(),behavior:'smooth'})};
 t.addEventListener('scroll',estado,{passive:true});addEventListener('resize',estado);estado();
});
var g=[].slice.call(d.querySelectorAll('.galeria button')),q=d.querySelector('dialog.ver-foto');
if(g.length&&q){
 var i=0,im=q.querySelector('img'),tx=q.querySelector('p');
 function mostra(n){i=(n+g.length)%g.length;im.src=g[i].dataset.g;im.alt=tx.textContent=g[i].dataset.l}
 g.forEach(function(b,n){b.onclick=function(){mostra(n);q.showModal()}});
 q.querySelector('.f-x').onclick=function(){q.close()};q.querySelector('.f-a').onclick=function(){mostra(i-1)};q.querySelector('.f-p').onclick=function(){mostra(i+1)};
 q.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')mostra(i-1);if(e.key==='ArrowRight')mostra(i+1)});
 q.addEventListener('click',function(e){if(e.target===q)q.close()});
 var x0;q.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 q.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)mostra(i+(dx<0?1:-1))});
}
})();
