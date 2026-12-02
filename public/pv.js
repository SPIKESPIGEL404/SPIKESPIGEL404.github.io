/* Live previews for the home hover card: each chapter shows the motion its
   page has. window.PVLive[key](host) mounts and returns a stop function. */
(()=>{
const NS='http://www.w3.org/2000/svg',INK='#111',G='#A9A79F',G3='#D7D5CD',R='#E5470A',B='#1D4E9E',Y='#F2C12E';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const txt=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y,'font-size':16,fill:INK,'font-family':'inherit'},a),p);t.textContent=s;return t};
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const svgIn=(host,vb)=>{const s=el('svg',{viewBox:vb,preserveAspectRatio:'xMidYMid meet'},host);s.style.cssText='width:100%;height:100%;display:block;font-family:inherit';return s};
const loop=(fn)=>{let on=true;(function f(now){if(!on)return;fn(now);if(!reduce)requestAnimationFrame(f)})(performance.now());return ()=>{on=false}};

const P={};

/* thesis: the loop, compact, swapping roles every few seconds */
P.aei=host=>{const box=document.createElement('div');box.style.cssText='width:100%;padding:6px 14px 0';host.appendChild(box);return window.LoopFig?window.LoopFig.mount(box,{mini:true}):()=>{}};

/* bitrouter: requests stream through the gate into three rooms */
P.bitrouter=host=>{let stop=false,timer;const door={strong:95,balanced:215,economy:337};
 fetch('/fig/bitrouter-plan.svg').then(r=>r.text()).then(t=>{if(stop)return;host.innerHTML=t;const svg=host.querySelector('svg');svg.style.cssText='width:100%;height:100%;display:block';const g=el('g',{},svg);
  const spawn=()=>{if(stop)return;const tool=Math.random()<.32,tier=tool?'strong':['balanced','economy','economy','balanced','strong'][Math.random()*5|0];
   const d=el(tool?'rect':'circle',tool?{width:10,height:10,fill:R}:{r:5.5,fill:'#fff',stroke:INK,'stroke-width':1.5},g);
   const y0=200+Math.random()*30,pts=[[10,y0],[207,215],[258,door[tier]],[300,door[tier]],[340+Math.random()*250,door[tier]-30+Math.random()*60]],dur=[1100,500,400,700];let seg=0,st=performance.now();
   (function step(now){if(stop)return;let k=(now-st)/dur[seg];if(k>=1){seg++;st=now;k=0;if(seg>=4){d.style.transition='opacity .8s';d.style.opacity=0;setTimeout(()=>d.remove(),900);return}}
    const a=pts[seg],b=pts[seg+1],e=ease(k),x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e;tool?(d.setAttribute('x',x-5),d.setAttribute('y',y-5)):(d.setAttribute('cx',x),d.setAttribute('cy',y));requestAnimationFrame(step)})(st)};
  if(reduce)return;spawn();timer=setInterval(spawn,420)});
 return ()=>{stop=true;clearInterval(timer)}};

/* spareinference: a seller's day — their own traffic comes first, the rest is sold, and gives way when traffic rises */
P.spare=host=>{const s=svgIn(host,'0 0 640 400'),X0=40,X1=600,TOP=70,BOT=320,cap=TOP+10;
 const traffic=h=>{const b=.28+.06*Math.sin(h/24*Math.PI*2-1.2),peak=.5*Math.exp(-Math.pow((h-15)/3.2,2));return Math.min(.92,b+peak)};
 const X=h=>X0+(X1-X0)*h/24,Yv=v=>BOT-(BOT-cap)*v;
 el('line',{x1:X0,y1:cap,x2:X1,y2:cap,stroke:G,'stroke-dasharray':'5 4'},s);txt(s,X1,cap-10,'capacity',{'font-size':14,fill:G,'text-anchor':'end'});
 el('line',{x1:X0,y1:BOT,x2:X1,y2:BOT,stroke:INK,'stroke-width':1.5},s);
 ['00:00','06:00','12:00','18:00','24:00'].forEach((t,i)=>txt(s,X(i*6),BOT+26,t,{'font-size':13,fill:G,'text-anchor':'middle'}));
 const sold=el('path',{fill:INK},s),own=el('path',{fill:'#BDBBB4'},s),cur=el('line',{y1:TOP-6,y2:BOT,stroke:R,'stroke-width':1.5},s);
 const tag=txt(s,0,0,'',{'font-size':14,fill:R,'font-weight':700,stroke:'#fff','stroke-width':5,'paint-order':'stroke'});
 el('rect',{x:X0,y:360,width:14,height:14,fill:'#BDBBB4'},s);txt(s,X0+22,372,'their own traffic',{'font-size':14});
 el('rect',{x:X0+210,y:360,width:14,height:14,fill:INK},s);txt(s,X0+232,372,'sold to spare',{'font-size':14});
 txt(s,X0,36,'their traffic first. only the rest is sold.',{'font-size':15});
 const draw=h=>{let a=`M${X0},${BOT}`,b=`M${X0},${Yv(traffic(0))}`;for(let t=0;t<=h;t+=.25){a+=` L${X(t)},${Yv(traffic(t))}`}a+=` L${X(h)},${BOT}Z`;
  for(let t=0;t<=h;t+=.25)b+=` L${X(t)},${cap}`;for(let t=h;t>=0;t-=.25)b+=` L${X(t)},${Yv(traffic(t))}`;b+='Z';own.setAttribute('d',a);sold.setAttribute('d',b);
  cur.setAttribute('x1',X(h));cur.setAttribute('x2',X(h));const rising=h>11&&h<15.5;tag.textContent=rising?'reclaim ↑':'';tag.setAttribute('x',X(h)+8);tag.setAttribute('y',Yv(traffic(h))-12)};
 if(reduce){draw(24);cur.style.opacity=0;return ()=>{}}
 const t0=performance.now();return loop(now=>{const u=((now-t0)/7000)%1.15;draw(Math.min(24,u*24));cur.style.opacity=u<1?1:0})};

/* aimo: the animated mark from the page */
P.aimo=host=>{host.style.background='#09080d';host.innerHTML='<img src="/fig/aimo-mark.webp" alt="" style="width:86%;height:auto;object-fit:contain">';return ()=>{host.style.background=''}};

/* x402-flash: one paid call, two schemes, raced on a loop */
P.x402=host=>{const s=svgIn(host,'0 0 640 400'),X0=150,X1=610,W=1.2,L=.2,sx=t=>X0+(X1-X0)*t/W;
 txt(s,30,44,'one paid api call, two schemes.',{'font-size':15});
 const lanes=[['x402','exact scheme',140,[['req',0,.15,'p'],['402',.15,.3,'p'],['pay',.3,.5,'p'],['settle',.5,.5+L,'s'],['200',.5+L,.75+L,'r']]],
              ['flash','buffer scheme',250,[['req',0,.15,'p'],['buf',.15,.3,'p'],['200',.3,.55,'r'],['settle',.55,.55+L,'a']]]];
 const col={p:['#fff',INK],s:[R,'#fff'],r:[B,'#fff'],a:['#EDEBE4','#6E6C66']},segs=[],outs=[];
 lanes.forEach(([n,sub,y,ss])=>{txt(s,30,y+4,n,{'font-size':17,'font-weight':700});txt(s,30,y+24,sub,{'font-size':12,fill:G});el('line',{x1:X0,y1:y+28,x2:X1,y2:y+28,stroke:G3},s);
  ss.forEach(([l,a,b,k])=>{const g=el('g',{opacity:.12},s);el('rect',{x:sx(a)+1,y:y-14,width:sx(b)-sx(a)-2,height:36,fill:col[k][0],stroke:INK,'stroke-width':1},g);txt(g,(sx(a)+sx(b))/2,y+9,l,{'font-size':13,fill:col[k][1],'text-anchor':'middle'});segs.push([g,a])});
  outs.push(txt(s,X1,y-24,'',{'font-size':15,'font-weight':700,'text-anchor':'end'}))});
 [0,.4,.8,1.2].forEach(t=>txt(s,sx(t),330,t+'s',{'font-size':12,fill:G,'text-anchor':'middle'}));
 const cur=el('line',{y1:100,y2:300,stroke:R,'stroke-width':1.5},s);
 txt(s,30,372,'flash answers without waiting for settlement.',{'font-size':13,fill:'#6E6C66'});
 const at=t=>{segs.forEach(([g,a])=>g.setAttribute('opacity',t>=a?1:.12));cur.setAttribute('x1',sx(Math.min(t,W)));cur.setAttribute('x2',sx(Math.min(t,W)));outs[1].textContent=t>=.55?'0.55s':'';outs[0].textContent=t>=.75+L?(.75+L).toFixed(2)+'s':''};
 if(reduce){at(W);return ()=>{}}
 const t0=performance.now();return loop(now=>{const t=((now-t0)/1000*0.6)%(W+.8);at(t);cur.style.opacity=t<=W?1:0})};

/* fightlens: the demo recording */
P.fight=host=>{host.style.background='#111';host.innerHTML='<video src="/fig/fightlens-demo.mp4" poster="/fig/fightlens-poster.webp" muted loop playsinline preload="auto" style="width:100%;height:100%;object-fit:cover"></video>';const v=host.firstChild;if(!reduce)v.play().catch(()=>{});return ()=>{v.pause();host.style.background=''}};

window.PVLive=P;
})();
