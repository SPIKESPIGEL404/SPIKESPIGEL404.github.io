(()=>{const svg=document.getElementById('dots'),NS='http://www.w3.org/2000/svg',lines=[...document.querySelectorAll('#yaml .l')],rooms=[...document.querySelectorAll('.room')],log=document.getElementById('log'),tt=document.getElementById('tt');
const model={strong:'gpt-5.6-sol',balanced:'kimi-k3',economy:'deepseek-v4-pro'},door={strong:95,balanced:215,economy:337},order=['strong','balanced','economy'];
let toolTier='strong',clock=0,rows=[];const pad=n=>String(n).padStart(2,'0');
function write(s){rows.push(s);if(rows.length>4)rows.shift();log.innerHTML=rows.join('\n')}
function light(t,r){rooms.forEach(x=>x.classList.toggle('on',x.dataset.t===t));lines.forEach(l=>l.classList.toggle('on',(t&&l.dataset.t===t)||(r&&l.dataset.r===r)));setTimeout(()=>{rooms.forEach(x=>x.classList.remove('on'));lines.forEach(l=>l.classList.remove('on'))},800)}
tt.onclick=()=>{toolTier=order[(order.indexOf(toolTier)+1)%3];tt.textContent=toolTier;clock++;write(`t+${pad(clock/60|0)}:${pad(clock%60)}  <b style="color:#fff;background:#1D4E9E;font-weight:400">human</b>  edit     tool_use_tier → ${toolTier}`);light(toolTier,'tool')};
write('t+00:00  env    ready    policy auto · 3 tiers');
function spawn(){const tool=Math.random()<.32,t=tool?toolTier:['balanced','economy','economy','balanced','strong'][Math.random()*5|0];
 const el=document.createElementNS(NS,tool?'rect':'circle');
 if(tool){el.setAttribute('width',9);el.setAttribute('height',9);el.setAttribute('fill','#E5470A')}else{el.setAttribute('r',5);el.setAttribute('fill','#fff');el.setAttribute('stroke','#111');el.setAttribute('stroke-width','1.5')}
 svg.appendChild(el);const y0=200+Math.random()*30,pts=[[10,y0],[207,215],[258,door[t]],[300,door[t]],[340+Math.random()*250,door[t]-30+Math.random()*60]],dur=[1300,600,450,800];let seg=0,st=performance.now();
 (function step(now){let k=(now-st)/dur[seg];if(k>=1){seg++;st=now;k=0;
   if(seg===3){clock++;write(`t+${pad(clock/60|0)}:${pad(clock%60)}  <i>agent</i>  route    → ${t.padEnd(8)} ${model[t]}${tool?'  tool_use_tier':''}`);light(t,tool?'tool':null)}
   if(seg>=4){el.style.transition='opacity 1s';el.style.opacity=0;setTimeout(()=>el.remove(),1100);return}}
  const a=pts[seg],b=pts[seg+1],e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e;
  if(tool){el.setAttribute('x',x-4.5);el.setAttribute('y',y-4.5)}else{el.setAttribute('cx',x);el.setAttribute('cy',y)}requestAnimationFrame(step)})(st)}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){spawn();setInterval(()=>{if(!document.hidden)spawn()},1250)}})();