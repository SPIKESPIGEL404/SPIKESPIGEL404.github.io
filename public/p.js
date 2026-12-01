(()=>{
const K=window.K,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const main=document.querySelector('main'),key=document.body.dataset.k||'home';
/* gutter marker: follows the block in view */
const mk=document.getElementById('mk');
const els=K.build(mk.querySelector('svg'));let st=K.clone(K.COMP[key]),y=0;
const anchors=[...document.querySelectorAll('[data-a]')];
/* big compositions */
const bigs=[...document.querySelectorAll('svg.k[data-k]')].map(s=>({els:K.build(s),st:K.clone(K.COMP[s.dataset.k]),k:s.dataset.k}));
function frame(t){
  let a=anchors[0];anchors.forEach(x=>{if(x.getBoundingClientRect().top<innerHeight*.42)a=x});
  if(a){const r=a.getBoundingClientRect();const ty=a.offsetTop+Math.max(0,Math.min(a.offsetHeight-64,innerHeight*.42-r.top));y+=(ty-y)*(reduce?1:.12)}
  mk.style.transform=`translateY(${y.toFixed(1)}px)`;
  const ck=(a&&a.dataset.a)||key;K.lerp(st,K.target(ck,t),reduce?1:.08);K.paint(els,st,t,!reduce);
  bigs.forEach(b=>{K.paint(b.els,b.st,t*.8,!reduce)});
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
/* lightbox */
const lb=document.getElementById('lb');
if(lb){const im=lb.querySelector('img');document.querySelectorAll('.f.zoom[data-sheet]').forEach(d=>{d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','Open the full sheet');
  const o=()=>{im.src=d.dataset.sheet;lb.classList.add('on')};d.onclick=o;d.onkeydown=e=>{if(e.key==='Enter')o()}});lb.onclick=()=>lb.classList.remove('on')}
/* agent view: this page as raw markdown */
const md=document.getElementById('md'),src=document.getElementById('mdsrc'),btn=document.getElementById('agentBtn'),lbl=document.getElementById('agentLbl');
if(src)md.innerHTML=src.textContent.trim().replace(/&/g,'&amp;').replace(/</g,'&lt;').split('\n').map(l=>/^#/.test(l)?`<span class="h">${l}</span>`:l.replace(/(\*\*|^- |^\d+\. )/g,'<span class="m">$1</span>')).join('\n');
const set=on=>{document.body.classList.toggle('agent',on);btn.setAttribute('aria-pressed',on);lbl.textContent=on?'human':'agent';scrollTo(0,0)};
btn.onclick=()=>set(!document.body.classList.contains('agent'));
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;if(e.key==='a'||e.key==='A')set(!document.body.classList.contains('agent'));if(e.key==='Escape'){lb&&lb.classList.remove('on');set(false)}});
})();
