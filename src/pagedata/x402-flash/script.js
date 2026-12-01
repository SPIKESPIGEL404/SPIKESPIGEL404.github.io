(()=>{const tA=document.getElementById('tA'),tB=document.getElementById('tB'),oA=document.getElementById('oA'),oB=document.getElementById('oB'),lat=document.getElementById('lat'),lv=document.getElementById('latv'),go=document.getElementById('go');
const W=2;let timer=null;
function seg(track,cls,label,t0,t1){const s=document.createElement('div');s.className='seg '+cls;s.style.left=(t0/W*100)+'%';s.style.width=((t1-t0)/W*100)+'%';s.textContent=label;s.dataset.t=t0;track.appendChild(s);return s}
function build(){const L=+lat.value;lv.textContent=L.toFixed(1)+'s';[tA,tB].forEach(t=>t.innerHTML='<div class="cur"></div>');
 seg(tA,'p','req',0,.15);seg(tA,'p','402',.15,.3);seg(tA,'p','pay',.3,.5);seg(tA,'s','settle',.5,.5+L);seg(tA,'r','200',.5+L,.75+L);
 seg(tB,'p','req',0,.15);seg(tB,'p','pay·buf',.15,.3);seg(tB,'r','200',.3,.55);seg(tB,'a',L<.7?'settle':'settle from buffer',.55,.55+L);
 oA.textContent='—';oB.textContent='—';return L}
function run(){const L=build();const t0=performance.now();cancelAnimationFrame(timer);
 (function f(now){const t=(now-t0)/1000;[tA,tB].forEach(tr=>{tr.querySelector('.cur').style.left=Math.min(100,t/W*100)+'%';tr.querySelectorAll('.seg').forEach(s=>s.classList.toggle('on',t>=+s.dataset.t))});
  if(t>=.55)oB.textContent='0.55s';if(t>=.75+L)oA.textContent=(.75+L).toFixed(2)+'s';if(t<W)timer=requestAnimationFrame(f)})(t0)}
lat.oninput=()=>{build()};go.onclick=run;build();setTimeout(run,700)})();