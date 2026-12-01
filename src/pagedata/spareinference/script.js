(()=>{const F=[{id:'#11',st:'unmatched',d:'waiting for a seller',p:0},{id:'#27',st:'matched',d:'assigned · not started',p:0},{id:'#41',st:'executing',d:'running on seller a',p:.62},{id:'#58',st:'settled',d:'finished · paid',p:1}];
const wrap=document.getElementById('floors'),log=document.getElementById('simlog'),run=document.getElementById('run'),hasB=document.getElementById('hasB');
let t=0;const ts=()=>'t+00:'+String(t++).padStart(2,'0');
function draw(){wrap.innerHTML=F.slice().reverse().map((f,i)=>`<div class="floor" data-i="${3-i}"><div class="st"><b>${f.id} · ${f.st}</b><small>${f.d}</small></div><div class="bar"><i style="width:${f.p*100}%"></i></div><div class="out">—</div></div>`).join('');log.textContent='seller a holds 4 requests · buyer budget fixed · press ▶';t=0;run.disabled=false}
const row=i=>wrap.querySelector(`.floor[data-i="${i}"]`),say=s=>log.innerHTML+='\n'+s;
run.onclick=()=>{run.disabled=true;const b=hasB.checked;log.innerHTML=`${ts()}  seller.a  <i>reclaim</i>`;
 const out=(r,h)=>{r.classList.add('hit');r.querySelector('.out').innerHTML=h};
 [()=>{out(row(0),'released · no cost');say(`${ts()}  unmatched → release()`)},
  ()=>{out(row(1),b?'re-matched → seller b · same model':'<span class="x">no seller before deadline</span> → cancel + refund');say(b?`${ts()}  matched   → rematch(b)`:`${ts()}  matched   → cancel + refund`)},
  ()=>{const r=row(2),bar=r.querySelector('.bar'),i=bar.querySelector('i');
    if(!b){out(r,'<span class="x">no seller before deadline</span> → cancel + refund');i.style.width='0';say(`${ts()}  executing → cancel + refund`);return}
    out(r,'retry, not resume · re-run at seller b…');bar.classList.add('b');i.style.transition='none';i.style.width='0';
    requestAnimationFrame(()=>{i.style.transition='width 1.6s linear';i.style.width='100%'});say(`${ts()}  executing → rerun(b, budget)`);
    setTimeout(()=>{out(r,'✓ done at seller b · buyer pays ≤ budget · platform absorbs the re-run');say(`${ts()}  executing ✓ cost ≤ budget`)},1700)},
  ()=>{out(row(3),'untouched');say(`${ts()}  settled   → no-op`)}].forEach((f,k)=>setTimeout(f,300+k*600))};
document.getElementById('rst').onclick=draw;hasB.onchange=draw;draw();})();