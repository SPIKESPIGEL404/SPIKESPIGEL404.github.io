/* The thesis loop, drawn live in the site's own language.
   Same loop, roles swapped: in hci the person runs it on a computer;
   in agent–environment interaction an agent runs it and the person sits
   inside the environment, writing its rules and its score.
   Forms follow k.js: triangle = the agent acts, square = the rules,
   circle = the person / environment. Mount on any [data-loop] element;
   data-loop="controls" adds a swap button. */
(()=>{
const NS='http://www.w3.org/2000/svg',INK='#111',G='#A9A79F',R='#E5470A',B='#1D4E9E',Y='#F2C12E';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CX=350,CY=180,RX=210,RY=92,AG=[CX-RX,CY],EN=[CX+RX,CY];
const T={
 aei:{mode:'agent–environment interaction',agent:['agent','an ai agent'],act:['action','request · tool call · payment'],env:['environment','bitrouter · models · tools'],ret:['state + score','response · cost · verifier']},
 hci:{mode:'human–computer interaction',agent:['agent','a person'],act:['action','click · type'],env:['environment','a computer'],ret:['state + score','what the screen shows']}};
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
let MINI=false;
const txt=(p,x,y,s,a={})=>{const t=el('text',Object.assign({x,y,fill:INK,stroke:'#fff','stroke-width':4,'stroke-linejoin':'round','paint-order':'stroke'},a,{'font-size':(a['font-size']||11)*(MINI?1.7:1)}),p);t.textContent=s;return t};
const pt=th=>[CX+RX*Math.cos(th),CY+RY*Math.sin(th)];
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function mount(host,opt={}){const mini=!!opt.mini;MINI=mini;let alive=true;
 const svg=el('svg',{viewBox:'0 0 680 336',role:'img','aria-label':'The agent loop: an AI agent acts on its environment and gets back a state and a score. The person who used to run this loop now sits inside the environment and writes its rules and its score.'});
 svg.style.cssText='display:block;width:100%;height:auto;font-family:inherit;overflow:visible';
 host.appendChild(svg);
 // loop
 el('path',{d:`M${AG} A${RX},${RY} 0 0 1 ${EN}`,fill:'none',stroke:INK,'stroke-width':1.5},svg);
 el('path',{d:`M${EN} A${RX},${RY} 0 0 1 ${AG}`,fill:'none',stroke:G,'stroke-width':1.5},svg);
 const arrow=(th,c)=>{const [x,y]=pt(th),[x2,y2]=pt(th+.02),a=Math.atan2(y2-y,x2-x)*180/Math.PI;el('path',{d:'M-6,-5 L6,0 L-6,5Z',fill:c,transform:`translate(${x},${y}) rotate(${a})`},svg)};
 arrow(1.5*Math.PI,INK);arrow(2.5*Math.PI,G);
 // environment: a field of points
 const env=el('g',{},svg);let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<260;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*50;el('circle',{cx:EN[0]+r*Math.cos(a),cy:EN[1]+r*Math.sin(a),r:.9,fill:G},env)}
 // the rules: a red wall that appears around the environment
 const wall=el('rect',{x:EN[0]-70,y:EN[1]-70,width:140,height:140,fill:'none',stroke:R,'stroke-width':1.5,'stroke-dasharray':'6 5'},svg);
 const wallT=txt(svg,EN[0]+70,EN[1]-(mini?84:78),mini?'the rules':'the rules + the score',{fill:R,'font-size':10.5,'text-anchor':'end'});
 // labels
 const L={};
 const label=(k,x,y,anchor)=>{const g=el('g',{},svg);L[k]=[txt(g,x,y,'',{'font-weight':700,'text-anchor':anchor}),txt(g,x,y+15,'',{'text-anchor':anchor})]};
 label('agent',AG[0]-32,AG[1]-4,'end');label('act',CX,CY-RY-30,'middle');label('env',EN[0]+70,EN[1]+102,'end');label('ret',CX,CY+RY+30,'middle');
 const modeT=txt(svg,0,16,'',{fill:G,'font-size':10.5,'letter-spacing':'.08em'});
 // the agent: a red square, only in aei
 const agent=el('rect',{x:AG[0]-17,y:AG[1]-17,width:34,height:34,fill:R},svg);
 // the person: a blue circle that moves from the agent's seat into the environment
 const person=el('circle',{r:13,fill:B},svg);
 const personT=txt(svg,0,0,'the person',{fill:B,'font-size':10.5,'text-anchor':'middle'});
 // the token running the loop: a yellow triangle out, a grey circle back
 const tri=el('path',{d:'M0,-7 L7,6 L-7,6Z',fill:Y,stroke:INK,'stroke-width':1},svg);
 const dot=el('circle',{r:5,fill:'#fff',stroke:INK,'stroke-width':1},svg);
 let mode='aei',k=1,from=1,to=1,t0=0,auto=true,last=0;
 function set(m,now){mode=m;from=k;to=m==='aei'?1:0;t0=now;const d=T[m];modeT.textContent=d.mode.toUpperCase();for(const key of ['agent','act','env','ret']){L[key][0].textContent=d[key][0];L[key][1].textContent=mini?'':d[key][1]}if(mini)modeT.textContent='';if(btn)btn.textContent=m==='aei'?'show hci':'show agent–environment';}
 let btn=null;
 if(host.dataset.loop==='controls'){btn=document.createElement('button');btn.type='button';btn.className='loopbtn';host.appendChild(btn);btn.onclick=()=>{auto=false;set(mode==='aei'?'hci':'aei',performance.now())}}
 set('aei',0);
 function frame(now){
  if(!alive)return;const gap=mini?3200:7000;if(auto&&!reduce&&now-last>gap){last=now;if(now>(mini?600:1000))set(mode==='aei'?'hci':'aei',now)}
  const p=reduce?1:Math.min(1,(now-t0)/1400);k=from+(to-from)*ease(p);
  // person: from the agent's seat (k=0) along the top of the loop into the environment (k=1)
  const th=Math.PI+k*Math.PI,[px,py]=pt(th),inX=EN[0]-16,inY=EN[1]+18;
  const x=k<.85?px:px+(inX-px)*((k-.85)/.15),y=k<.85?py:py+(inY-py)*((k-.85)/.15);
  person.setAttribute('cx',x);person.setAttribute('cy',y);person.setAttribute('r',13-4*k);
  personT.setAttribute('x',x);personT.setAttribute('y',y+24);personT.style.opacity=k>.85?(k-.85)/.15:0;
  agent.style.opacity=k;agent.setAttribute('transform',`rotate(${(1-k)*45} ${AG[0]} ${AG[1]})`);
  wall.style.opacity=k;wallT.style.opacity=k;
  // token: one lap every 4.2 s
  const u=reduce?.25:(now/4200)%1,a=Math.PI+u*2*Math.PI,[tx,ty]=pt(a),out=u<.5;
  tri.style.opacity=out?1:0;dot.style.opacity=out?0:1;
  const [nx,ny]=pt(a+.02),ang=Math.atan2(ny-ty,nx-tx)*180/Math.PI+90;
  tri.setAttribute('transform',`translate(${tx},${ty}) rotate(${ang})`);dot.setAttribute('cx',tx);dot.setAttribute('cy',ty);
  // the wall answers when the action reaches the environment
  const hit=Math.max(0,1-Math.abs(u-.5)*14);wall.setAttribute('stroke-width',1.5+hit*2*k);
  if(!reduce)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
 return ()=>{alive=false};
}
window.LoopFig={mount};
const go=()=>document.querySelectorAll('[data-loop]').forEach(h=>mount(h));
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
