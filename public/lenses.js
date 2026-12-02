/* Three lenses on one decision, drawn live in the site's own language.
   product · zoning plan    who carries each uncertainty at each step of a request
   engineering · section    the same word, cut open: what the system really does
   design · typology        three ways to hand over control
   Mount on [data-lenses]. Respects prefers-reduced-motion. */
(()=>{
const NS='http://www.w3.org/2000/svg',INK='#111',G='#A9A79F',G3='#D7D5CD',R='#E5470A',B='#1D4E9E',Y='#F2C12E';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const txt=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y,'font-size':10.5,fill:INK},a),p);t.textContent=s;return t};
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
let uid=0;
function defs(svg,id){const d=el('defs',{},svg);
 const p1=el('pattern',{id:id+'b',width:7,height:7,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},d);el('line',{x1:0,y1:0,x2:0,y2:7,stroke:G,'stroke-width':1},p1);
 const p2=el('pattern',{id:id+'p',width:6,height:6,patternUnits:'userSpaceOnUse'},d);el('circle',{cx:1.5,cy:1.5,r:.9,fill:G},p2);
 const p3=el('pattern',{id:id+'s',width:8,height:5,patternUnits:'userSpaceOnUse'},d);el('line',{x1:0,y1:2.5,x2:8,y2:2.5,stroke:G,'stroke-width':1},p3);
 const p4=el('pattern',{id:id+'r',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},d);el('line',{x1:0,y1:0,x2:0,y2:6,stroke:R,'stroke-width':1},p4);
 const p5=el('pattern',{id:id+'g',width:8,height:8,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},d);el('line',{x1:0,y1:0,x2:0,y2:8,stroke:G,'stroke-width':.8},p5);}
const tag=(p,cx,cy,a,b)=>{const g=el('g',{},p),w=Math.max(a.length*6.4,b.length*5.6)+16;
 el('rect',{x:cx-w/2+2,y:cy-17+2,width:w,height:32,fill:INK},g);el('rect',{x:cx-w/2,y:cy-17,width:w,height:32,fill:'#fff',stroke:INK,'stroke-width':1.2},g);
 txt(g,cx,cy-3,'■ '+a,{'font-size':10,'font-weight':700,'text-anchor':'middle'});txt(g,cx,cy+10,b,{'font-size':9,fill:'#555','text-anchor':'middle'});return g};

/* ---------- product: zoning plan ---------- */
function product(svg,id){
 const g=el('g',{},svg),X0=112,W=112,Y0=70,H=214;
 const cols=[['a','quote',[.24,.53]],['b','match',[.48,.30]],['c','queue',[.56,.24]],['d','execute',[.22,.38]],['e','settle',[.20,.61]]];
 const leg=[['b','buyer','accepts'],['p','platform','absorbs'],['s','seller','bears']];
 leg.forEach(([k,a,b],i)=>{const y=Y0+8+i*62;el('rect',{x:0,y,width:18,height:18,fill:`url(#${id}${k})`,stroke:INK},g);txt(g,26,y+8,a,{'font-size':9.5,'font-weight':700});txt(g,26,y+20,b,{'font-size':9.5,'font-weight':700})});
 txt(g,0,Y0+H-14,'- - property line',{'font-size':9,fill:G});txt(g,0,Y0+H-2,'negotiated, movable',{'font-size':9,fill:G});
 const bands=[];
 cols.forEach(([l,n,h],i)=>{const x=X0+i*W;el('circle',{cx:x+W/2,cy:20,r:11,fill:'none',stroke:INK},g);txt(g,x+W/2,24,l,{'text-anchor':'middle','font-weight':700});txt(g,x+W/2,52,n,{'text-anchor':'middle','font-size':10,'letter-spacing':'.06em'});
  el('line',{x1:x,y1:40,x2:x,y2:Y0+H+8,stroke:G3},g);
  const b1=el('rect',{x,y:Y0,width:W,fill:`url(#${id}b)`},g),b2=el('rect',{x,width:W,fill:`url(#${id}p)`},g),b3=el('rect',{x,width:W,fill:`url(#${id}s)`},g);
  const l1=el('line',{x1:x,x2:x+W,stroke:INK,'stroke-dasharray':'4 3'},g),l2=el('line',{x1:x,x2:x+W,stroke:INK,'stroke-dasharray':'4 3'},g);
  bands.push({b1,b2,b3,l1,l2,h})});
 el('rect',{x:X0,y:Y0,width:W*5,height:H,fill:'none',stroke:INK,'stroke-width':2},g);
 const tags=el('g',{},g);
 const T=[[0,.50,'price moves','stable quote'],[1,.17,'no capacity yet','may wait ≤ deadline'],[2,.49,'wait ≠ estimate','shown as estimate'],[3,.28,'recovery cost',"≤ the buyer's budget"],[3,.82,'seller reclaims','free only if unpromised'],[4,.62,'actual ≠ quoted','absorbed under cap']];
 txt(g,X0,Y0+H+24,'one request, cut open and laid flat.',{'font-size':9.5,fill:'#6E6C66'});txt(g,X0,Y0+H+38,'each ■ is an uncertainty, on the ground of whoever carries it.',{'font-size':9.5,fill:'#6E6C66'});
 return {g,play(p){const q=ease(p);bands.forEach(({b1,b2,b3,l1,l2,h})=>{const a=(1/3+(h[0]-1/3)*q)*H,b=(1/3+(h[1]-1/3)*q)*H,y1=Y0+a,y2=y1+b;
   b1.setAttribute('height',a);b2.setAttribute('y',y1);b2.setAttribute('height',b);b3.setAttribute('y',y2);b3.setAttribute('height',Y0+H-y2);
   l1.setAttribute('y1',y1);l1.setAttribute('y2',y1);l2.setAttribute('y1',y2);l2.setAttribute('y2',y2)});
  tags.innerHTML='';if(p<1)return;T.forEach(([c,f,a,b])=>tag(tags,X0+c*W+W/2,Y0+f*H,a,b))}}}

/* ---------- engineering: section ---------- */
function engineering(svg,id){
 const g=el('g',{},svg),GY=284,EY=118,clipId=id+'c';
 const cp=el('clipPath',{id:clipId},svg),cr=el('rect',{x:0,y:132,width:680,height:0},cp);
 const sec=el('g',{'clip-path':`url(#${clipId})`},g);
 const P=[['wait ≠ completion','30 s','wait','completion','same label, different span'],['retry ≠ resume','retry','retry','resume','one rebuilds and pays twice'],['price cap ≠ budget cap','≤ cap','price cap','budget cap','per floor, or for the building']];
 const box=(p,x,y,w,h,label,a={})=>{el('rect',Object.assign({x,y,width:w,height:h,fill:'#fff',stroke:INK,'stroke-width':1.5},a),p);label&&txt(p,x+w/2,y+h/2+4,label,{'text-anchor':'middle','font-size':10,fill:a.fill===INK?'#fff':(a.tc||INK)})};
 P.forEach(([title,lab,l1,l2,cap],i)=>{const x=i*232;
  txt(g,x,12,title,{'font-weight':700});el('line',{x1:x,y1:20,x2:x+208,y2:20,stroke:INK},g);
  txt(g,x,36,'elevation · what the person sees',{'font-size':9,fill:G});
  [x+14,x+114].forEach(bx=>{el('rect',{x:bx,y:46,width:80,height:EY-46,fill:'#fff',stroke:INK,'stroke-width':2},g);el('rect',{x:bx+8,y:52,width:64,height:16,fill:INK},g);txt(g,bx+40,64,lab,{'text-anchor':'middle',fill:'#fff','font-size':10,'font-weight':700});
   for(let r=0;r<2;r++)for(let c=0;c<3;c++)el('rect',{x:bx+9+c*21,y:74+r*20,width:17,height:16,fill:'#fff',stroke:G},g)});
  el('rect',{x,y:EY,width:208,height:6,fill:`url(#${id}g)`},g);
  txt(g,x,146,'section · what the system does',{'font-size':9,fill:G});
  el('rect',{x,y:GY,width:208,height:6,fill:`url(#${id}g)`},sec);el('line',{x1:x,y1:GY,x2:x+208,y2:GY,stroke:INK,'stroke-width':1.5},sec);
  const L=x+14,Rx=x+114,w=80;
  if(i===0){box(sec,L,GY-36,w,36,'queue');box(sec,Rx,GY-36,w,36,'queue');box(sec,Rx,GY-96,w,60,'run');el('line',{x1:Rx-8,y1:GY,x2:Rx-8,y2:GY-96,stroke:R},sec);el('line',{x1:L-8,y1:GY,x2:L-8,y2:GY-36,stroke:R},sec)}
  if(i===1){box(sec,L,GY-28,w,28,'step 1');box(sec,L,GY-56,w,28,'step 2');box(sec,L,GY-84,w,28,'× fail',{fill:`url(#${id}r)`,tc:R});box(sec,L,GY-112,w,28,'step 1 again',{tc:R});
   box(sec,Rx,GY-28,w,28,'step 1');box(sec,Rx,GY-56,w,28,'step 2');box(sec,Rx,GY-84,w,28,'step 3 →',{tc:R})}
  if(i===2){for(let f=0;f<4;f++)box(sec,L,GY-28*(f+1),w,28,'≤ $/tok');box(sec,Rx,GY-44,w,44,'task');box(sec,Rx,GY-72,w,28,'task');box(sec,Rx,GY-108,w,36,'task');el('line',{x1:Rx-10,y1:GY-116,x2:Rx+w+10,y2:GY-116,stroke:R,'stroke-dasharray':'5 4','stroke-width':1.5},sec)}
  txt(g,L+w/2,GY+22,l1,{'text-anchor':'middle','font-size':10,'font-weight':700});txt(g,Rx+w/2,GY+22,l2,{'text-anchor':'middle','font-size':10,'font-weight':700});
  txt(g,x,GY+40,cap,{'font-size':9,fill:'#6E6C66'})});
 const cut=el('g',{},g);el('line',{x1:0,y1:0,x2:672,y2:0,stroke:R,'stroke-dasharray':'7 5','stroke-width':1.5},cut);txt(cut,676,4,'a',{fill:R,'font-size':10});txt(cut,-12,4,'a',{fill:R,'font-size':10});txt(cut,320,-5,'cut',{fill:R,'font-size':9.5,stroke:'#fff','stroke-width':4,'paint-order':'stroke'});
 return {g,play(p){const q=ease(p),y=124+(GY+2-124)*q;cut.setAttribute('transform',`translate(0,${y})`);cut.style.opacity=p<1?1:0;cr.setAttribute('height',Math.max(0,y-132))}}}

/* ---------- design: typology ---------- */
function design(svg,id){
 const g=el('g',{},svg),S=170,Y0=34,xs=[0,240,480];
 const T=[['t1 · control room','the person flips every switch.'],['t2 · preset rooms','choose a room; the furniture is fixed.'],['t3 · bounded field','the agent roams inside the wall.']];
 T.forEach(([t,c],i)=>{const x=xs[i];txt(g,x,12,t,{'font-weight':700,fill:i===2?R:INK});i===2&&txt(g,x+200,12,'explored',{'font-size':9,fill:R,'text-anchor':'end'});el('line',{x1:x,y1:20,x2:x+200,y2:20,stroke:i===2?R:INK},g);
  el('rect',{x:x+15,y:Y0,width:S,height:S,fill:'none',stroke:INK,'stroke-width':7},g);txt(g,x,Y0+S+24,c,{'font-size':9.5,fill:'#6E6C66'})});
 // t1: a wall of switches, flipped one at a time by the person in the middle
 const sw=[];for(let r=0;r<5;r++)for(let c=0;c<6;c++){const s=el('rect',{x:15+13+c*25,y:Y0+12+r*31,width:18,height:24,fill:Math.random()<.4?INK:'#fff',stroke:INK,'stroke-width':1.2},g);sw.push(s)}
 el('circle',{cx:15+S/2,cy:Y0+S/2,r:15,fill:B},g);
 // t2: three rooms behind doors; the person picks one
 const x2=xs[1]+15,rooms=[];['cheap','fast','balanced'].forEach((n,i)=>{const rx=x2+6+i*53;const r=el('rect',{x:rx,y:Y0+6,width:48,height:100,fill:'#fff',stroke:INK,'stroke-width':1},g);rooms.push(r);txt(g,rx+5,Y0+20,n,{'font-size':8.5,'font-weight':700});for(let k=0;k<2;k++)el('rect',{x:rx+8+k*18,y:Y0+28,width:13,height:66,fill:'none',stroke:G},g);
  el('line',{x1:rx,y1:Y0+112,x2:rx+14,y2:Y0+112,stroke:INK,'stroke-width':4},g);el('line',{x1:rx+34,y1:Y0+112,x2:rx+48,y2:Y0+112,stroke:INK,'stroke-width':4},g)});
 const p2=el('circle',{cx:x2+S/2,cy:Y0+146,r:12,fill:B},g);
 // t3: a dotted field inside a wall with four gates written as rules; the person stands on the wall
 const x3=xs[2]+15;el('rect',{x:x3+4,y:Y0+4,width:S-8,height:S-8,fill:`url(#${id}p)`},g);
 const gates=[[x3+S/2,Y0,'1'],[x3+S,Y0+S/2,'2'],[x3+S/2,Y0+S,'3'],[x3,Y0+S/2,'4']].map(([gx,gy,n])=>{const r=el('rect',{x:gx-9,y:gy-9,width:18,height:18,fill:'#fff',stroke:R,'stroke-width':2},g);txt(g,gx,gy+4,n,{fill:R,'font-size':10,'font-weight':700,'text-anchor':'middle'});return r});
 el('circle',{cx:x3+S-26,cy:Y0+S,r:11,fill:B,stroke:'#fff','stroke-width':2},g);
 const agent=el('path',{d:'M0,-8 L8,6 L-8,6Z',fill:Y,stroke:INK,'stroke-width':1},g);
 const rules=['may change provider · never model','may wait · never past deadline','cheaper supply · same data recipients','may retry · never above budget'];
 rules.forEach((r,i)=>txt(g,xs[2],Y0+S+40+i*13,`${i+1} "${r}"`,{'font-size':8.2,fill:R}));
 let ax=x3+60,ay=Y0+70,vx=.9,vy=.65,lastFlip=0,room=0,lastRoom=0;const flash=[0,0,0,0];
 return {g,play(p,now){if(reduce)return;
  if(now-lastFlip>380){lastFlip=now;const s=sw[(Math.random()*sw.length)|0];s.setAttribute('fill',s.getAttribute('fill')===INK?'#fff':INK)}
  if(now-lastRoom>1500){lastRoom=now;room=(room+1)%3;rooms.forEach((r,i)=>r.setAttribute('fill',i===room?'#EDEBE4':'#fff'));p2.setAttribute('cx',x2+6+room*53+24)}
  ax+=vx;ay+=vy;const lo=x3+16,hi=x3+S-16,to=Y0+16,bo=Y0+S-16;
  if(ax<lo||ax>hi){vx=-vx;flash[ax<lo?3:1]=now}if(ay<to||ay>bo){vy=-vy;flash[ay<to?0:2]=now}
  ax=Math.max(lo,Math.min(hi,ax));ay=Math.max(to,Math.min(bo,ay));
  agent.setAttribute('transform',`translate(${ax},${ay}) rotate(${Math.atan2(vy,vx)*180/Math.PI+90})`);
  gates.forEach((r,i)=>r.setAttribute('fill',now-flash[i]<500?R:'#fff'))}}}

function mount(host){
 const id='ln'+(uid++),tabs=document.createElement('div');tabs.className='lens-tabs';host.appendChild(tabs);
 const svg=el('svg',{viewBox:'0 0 680 330',role:'img'},host);svg.style.cssText='display:block;width:100%;height:auto;font-family:inherit;overflow:visible';defs(svg,id);
 const q=document.createElement('p');q.className='lens-q';host.appendChild(q);
 const V=[['product · zoning plan','which uncertainty should the buyer accept, the platform absorb, the seller bear?',product(svg,id)],
  ['engineering · section','how does a promise become system behaviour?',engineering(svg,id)],
  ['design · typology','how much control should a person hand over, and how do they see where it ends?',design(svg,id)]];
 const labels=['Zoning plan of one request across five steps, showing whether the buyer, the platform or the seller carries each uncertainty.','Three pairs of words that look the same from outside and differ in section: wait and completion, retry and resume, price cap and budget cap.','Three ways to hand over control: a control room of switches, preset rooms, and a bounded field whose wall carries four rules.'];
 let cur=0,t0=0,seen=false;const btns=V.map(([n],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>show(i);tabs.appendChild(b);return b});
 function show(i){cur=i;t0=performance.now();V.forEach(([, ,v],k)=>v.g.style.display=k===i?'':'none');btns.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));q.textContent='q · '+V[i][1];svg.setAttribute('aria-label',labels[i]);if(reduce)V[i][2].play(1,0)}
 show(0);
 new IntersectionObserver(es=>{if(es[0].isIntersecting&&!seen){seen=true;t0=performance.now()}},{threshold:.4}).observe(host);
 (function f(now){const v=V[cur][2],p=reduce?1:(seen?Math.min(1,(now-t0)/1300):0);v.play(p,now);if(!reduce)requestAnimationFrame(f)})(0);
}
const go=()=>document.querySelectorAll('[data-lenses]').forEach(mount);
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
