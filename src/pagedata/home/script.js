(()=>{
const {COMP,build,paint,clone,lerp,target}=window.K;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk=document.getElementById('mk'),mkEls=build(document.getElementById('mksvg'));
const main=document.getElementById('main'),list=document.getElementById('list');
let cur='home',st=clone(COMP.home),y=0,ty=0,anchor=document.querySelector('.name');
function targetY(el){const r=el.getBoundingClientRect(),m=main.getBoundingClientRect();return r.top-m.top+Math.min(r.height,46)/2-32}
ty=y=targetY(anchor);

/* preview */
const pv=document.getElementById('pv'),pvB=document.getElementById('pvB'),pvT=document.getElementById('pvT'),pvK=document.getElementById('pvK'),pvC=document.getElementById('pvC');
const PV=window.PV;
let pvEls=null,pvSt=null,pvKey=null,pvY=0,pvTy=0,pvStop=null;
function showPv(k,el){
  const d=PV[k];if(!d){pv.classList.remove('on');return}
  if(pvKey!==k){pvKey=k;pvT.textContent=d.t;pvK.textContent=d.k;pvC.textContent=d.c;
    if(pvStop){pvStop();pvStop=null}pvB.classList.remove('live');
    const live=window.PVLive&&window.PVLive[k];
    if(live){pvB.innerHTML='';pvB.classList.add('live');pvEls=null;pvStop=live(pvB)}
    else if(d.img){pvB.innerHTML=`<img src="${d.img}" alt="">`;pvEls=null}
    else{pvB.innerHTML='<svg viewBox="0 0 48 48"></svg>';pvEls=build(pvB.firstChild);pvSt=clone(COMP[k]);}}
  const r=el.getBoundingClientRect(),m=main.getBoundingClientRect();
  const L=Math.min(m.left+Math.max(...[...document.querySelectorAll('.it .g')].map(g=>g.getBoundingClientRect().right-m.left))+56,innerWidth-24-pv.offsetWidth);pv.style.left=L+'px';pvTy=Math.max(70,Math.min(innerHeight-pv.offsetHeight-20,r.top-60));
  if(!pv.classList.contains('on'))pvY=pvTy;pv.classList.add('on');
}
function hidePv(){pv.classList.remove('on')}

function focusItem(el){
  const k=el.dataset.k;cur=COMP[k]?k:'home';anchor=el;
  list.classList.toggle('dim',k!=='home');
  document.querySelectorAll('.it').forEach(i=>i.classList.toggle('on',i===el));
  if(innerWidth>900)showPv(k,el);
}
function rest(){cur='home';anchor=document.querySelector('.name');list.classList.remove('dim');document.querySelectorAll('.it').forEach(i=>i.classList.remove('on'));hidePv()}
document.querySelectorAll('.it').forEach(el=>{
  el.addEventListener('mouseenter',()=>focusItem(el));el.addEventListener('focus',()=>focusItem(el));
  el.addEventListener('mouseleave',rest);el.addEventListener('blur',rest);
});

function frame(t){
  ty=targetY(anchor);y+=(ty-y)*(reduce?1:.14);
  mk.style.transform=`translateY(${y.toFixed(1)}px)`;
  lerp(st,target(cur,t),reduce?1:.09);paint(mkEls,st,t,!reduce);
  if(pvEls){lerp(pvSt,COMP[pvKey],.2);paint(pvEls,pvSt,t*.7,!reduce)}
  pvY+=(pvTy-pvY)*.18;pv.style.top=pvY.toFixed(1)+'px';
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
/* touch: marker follows the item nearest the middle of the screen */
addEventListener('scroll',()=>{if(innerWidth>900)return;let best=null,bd=1e9;document.querySelectorAll('.it').forEach(i=>{const r=i.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight*.5);if(d<bd){bd=d;best=i}});if(best&&bd<innerHeight*.3)focusItem(best);else rest()},{passive:true});
addEventListener('resize',()=>{if(pv.classList.contains('on'))showPv(pvKey,anchor)});


/* agent view: whole site as raw markdown */
const md=document.getElementById('md'),src=document.getElementById('mdsrc').textContent.trim(),btn=document.getElementById('agentBtn'),lbl=document.getElementById('agentLbl');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
md.innerHTML=esc(src).split('\n').map(l=>/^#/.test(l)?`<span class="h">${l}</span>`:(/^---$|^[a-z_]+: /.test(l)&&src.indexOf(l)<120?`<span class="f">${l}</span>`:l.replace(/(\*\*|^- |\[|\]\([^)]*\))/g,'<span class="m">$1</span>'))).join('\n');
function setAgent(on){document.body.classList.toggle('agent',on);btn.setAttribute('aria-pressed',on);lbl.textContent=on?'human':'agent';scrollTo(0,0)}
btn.onclick=()=>setAgent(!document.body.classList.contains('agent'));
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='a'||e.key==='A')setAgent(!document.body.classList.contains('agent'));if(e.key==='Escape')setAgent(false)});
})();