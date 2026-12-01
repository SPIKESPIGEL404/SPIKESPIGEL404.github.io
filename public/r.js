(()=>{
/* ---------- relief: the plane behind the home page ----------
   Kandinsky's other half: point, line and plane (1926), not the three forms (those stay the marker's).
   One composition per page (seed = path), set on the text grid (9px = one JetBrains Mono column at 15px)
   as a glyph ramp:  ■●▲ core · □○△ edge · × fringe · ╲ plane.
   The field is read as a relief and lit from the marker, so it shades as the marker moves.
   When the marker lands on an item a wave leaves it, crosses the plane and dies out. At rest nothing moves.
   Drawn on a canvas, not as text: an agent reading the page never ingests it. */
const cv=document.getElementById('rf');if(!cv||!cv.getContext)return;
const ctx=cv.getContext('2d'),mk=document.getElementById('mk'),main=document.getElementById('main');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,wide=matchMedia('(min-width: 1180px)');
const W=560,HMAX=1040,CW=9,CH=11.5,DENSITY=6,FLOW=.6,INK='rgba(17,17,17,.16)',TAU=Math.PI*2;
const LX=-40,LZ=120; // the light: just left of the plane, at the marker's height

/* composition: deterministic from the seed; parts in priority order, density only adds */
function compose(seed,n){
  let h=2166136261;for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)}
  let a=h>>>0;
  const R=(lo,hi)=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return lo+(hi-lo)*(((t^(t>>>14))>>>0)/4294967296)};
  const D=Math.PI/180,S=(x1,y1,x2,y2,w)=>({k:'s',x1,y1,x2,y2,w}),P=(x,y,r)=>({k:'p',x,y,r});
  // the anchor: one long "lyrical" diagonal, lower left to upper right, running off the edge
  const ax=R(170,250),ay=R(940,1010),th=R(-50,-34)*D,ux=Math.cos(th),uy=Math.sin(th),vis=(W-ax)/ux;
  const on=t=>[ax+ux*vis*t,ay+uy*vis*t],up=[uy,-ux],dn=[-uy,ux];
  const parts=[[S(ax,ay,ax+ux*1200,ay+uy*1200,1)]];
  {const q=on(R(.35,.6)),o=R(80,130);parts.push([P(q[0]+up[0]*o,q[1]+up[1]*o,4)])}            // the point: off the line
  {const x=R(330,470),y=R(190,290);parts.push([P(x,y,2)])}                                    // a lone point, high up
  {const q=on(R(.6,.85)),o=R(10,40),r=R(60,110),s0=R(140,200)*D,s1=s0+R(80,130)*D;              // an arc across the anchor
   parts.push([{k:'a',cx:q[0]+dn[0]*o,cy:q[1]+dn[1]*o,r,s0,s1,w:.6}])}
  {const gy=R(985,1015),gx=R(300,420);parts.push([S(gx,gy,620,gy,.6)])}                        // the ground
  const tb=R(.15,.3);
  {const q=on(tb),b=th+(90+R(-15,15))*D,L=R(44,70),bx=Math.cos(b),by=Math.sin(b),g=[];          // three parallels
   for(let k=-1;k<=1;k++){const cx=q[0]+ux*8*k,cy=q[1]+uy*8*k;g.push(S(cx-bx*L/2,cy-by*L/2,cx+bx*L/2,cy+by*L/2,.15))}
   parts.push(g)}
  const vx=R(420,510),vy=R(560,640),vl=R(90,150);parts.push([S(vx,vy,vx,vy+vl,.5)]);            // a vertical
  {const q=on(tb),o=R(36,56);parts.push([P(q[0]+up[0]*o,q[1]+up[1]*o,1.6),P(vx+R(10,18),vy-R(10,20),1.6)])}
  {const x=R(250,330),y=R(430,520),g=R(-22,-8)*D,L=R(40,70);parts.push([S(x,y,x+Math.cos(g)*L,y+Math.sin(g)*L,.3)])}
  const p1=on(.38);
  return {prims:[].concat(...parts.slice(0,n)),plane:n>=3?[p1,[W+15,ay+uy*(W+15-ax)/ux],[W+15,p1[1]]]:null};
}
function dSeg(x,y,s){const dx=s.x2-s.x1,dy=s.y2-s.y1,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-s.x1)*dx+(y-s.y1)*dy)/L)):0;return Math.hypot(s.x1+dx*t-x,s.y1+dy*t-y)}
function dArc(x,y,a){let t=Math.atan2(y-a.cy,x-a.cx);while(t<a.s0)t+=TAU;while(t>=a.s0+TAU)t-=TAU;
  if(t<=a.s1)return Math.abs(Math.hypot(x-a.cx,y-a.cy)-a.r);
  return Math.min(Math.hypot(x-a.cx-a.r*Math.cos(a.s0),y-a.cy-a.r*Math.sin(a.s0)),Math.hypot(x-a.cx-a.r*Math.cos(a.s1),y-a.cy-a.r*Math.sin(a.s1)))}
function inTri(x,y,A,B,C){const s=(p,q)=>(x-q[0])*(p[1]-q[1])-(p[0]-q[0])*(y-q[1]),d1=s(A,B),d2=s(B,C),d3=s(C,A);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))}

/* the field: a height per text cell (ridges along lines, bumps at points, a low plateau for the plane) */
let F=null;
function build(){
  const dpr=Math.min(2,devicePixelRatio||1),c=cv.getBoundingClientRect(),m=main.getBoundingClientRect();
  const h=Math.max(0,Math.min(HMAX,Math.round(m.bottom+scrollY))); // never taller than the page
  cv.style.height=h+'px';cv.width=W*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const x0=(((m.left-c.left)%CW)+CW)%CW; // columns line up with the text column
  const cols=Math.ceil((W-x0)/CW),rows=Math.floor(h/CH),seed=location.pathname||'/';
  const {prims,plane}=compose(seed,DENSITY);
  let sd=0;for(let i=0;i<seed.length;i++)sd=(sd*31+seed.charCodeAt(i))%9973;
  const H=new Float32Array(cols*rows),hs=new Float32Array(cols*rows);
  for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){
    const i=r*cols+q,x=x0+q*CW+CW/2,y=r*CH+CH/2;let v=0;
    for(const g of prims){
      if(g.k==='p'){const d=Math.hypot(x-g.x,y-g.y),s=g.r*2.2;v=Math.max(v,(g.r>3?1.1:.7)*Math.exp(-d*d/(2*s*s)))}
      else{const d=g.k==='s'?dSeg(x,y,g):dArc(x,y,g),s=3+6*g.w;v=Math.max(v,(.45+.55*g.w)*Math.exp(-d*d/(2*s*s)))}
    }
    if(plane&&inTri(x,y,plane[0],plane[1],plane[2]))v=Math.max(v,.16);
    H[i]=v;const n=Math.sin(q*127.1+r*311.7+sd*74.7)*43758.5453;hs[i]=n-Math.floor(n);
  }
  F={cols,rows,x0,h,H,hs,T:new Float32Array(cols*rows)};
}

/* one frame: add the travelling waves, light every cell from the marker, pick a glyph */
let waves=[],ly=0;
function draw(now){
  const {cols,rows,x0,h,H,hs,T}=F;
  for(let r=0;r<rows;r++){const y=r*CH+CH/2;for(let q=0;q<cols;q++){const i=r*cols+q;let v=H[i];
    if(waves.length){const x=x0+q*CW+CW/2;
      for(const w of waves){const age=(now-w.t0)/1000,d=Math.hypot(x+80,y-w.y)-age*480;
        if(d>-150&&d<150)v+=FLOW*.45*Math.exp(-age/.9)*Math.sin(d*.12)*Math.exp(-d*d/4000)}}
    T[i]=v}}
  ctx.clearRect(0,0,W,h);
  const pf=new Path2D(),ps=new Path2D();
  for(let r=0;r<rows;r++){const y=r*CH+CH/2;for(let q=0;q<cols;q++){const i=r*cols+q,v0=T[i];if(v0<=.1)continue;
    const x=x0+q*CW+CW/2;
    const gx=((q<cols-1?T[i+1]:v0)-(q>0?T[i-1]:v0))/(2*CW),gy=((r<rows-1?T[i+cols]:v0)-(r>0?T[i-cols]:v0))/(2*CH);
    let nx=-gx*45,ny=-gy*45,nz=1;const nm=Math.hypot(nx,ny,nz);nx/=nm;ny/=nm;nz/=nm;
    let lx=LX-x,lly=ly-y,lz=LZ;const lm=Math.hypot(lx,lly,lz);lx/=lm;lly/=lm;lz/=lm;
    const shade=nx*lx+ny*lly+nz*lz-lz; // > 0: faces the light more than flat ground does
    let v=v0>.75?3:v0>.45?2:v0>.2?1:.5;
    if(shade<-.08)v=Math.min(3,v+1);else if(shade>.22)v=Math.max(.5,v-1.5);else if(shade>.08)v=Math.max(.5,v-1);
    const k=Math.floor(hs[i]*3)%3; // which of square / circle / triangle, fixed per cell
    if(v>=3){if(k===0)pf.rect(x-3,y-3,6,6);else if(k===1){pf.moveTo(x+3.3,y);pf.arc(x,y,3.3,0,TAU)}else{pf.moveTo(x,y-3.6);pf.lineTo(x+3.8,y+2.8);pf.lineTo(x-3.8,y+2.8);pf.closePath()}}
    else if(v>=2){if(k===0)ps.rect(x-2.8,y-2.8,5.6,5.6);else if(k===1){ps.moveTo(x+3,y);ps.arc(x,y,3,0,TAU)}else{ps.moveTo(x,y-3.3);ps.lineTo(x+3.5,y+2.7);ps.lineTo(x-3.5,y+2.7);ps.closePath()}}
    else if(v>=1){ps.moveTo(x-2.6,y-2.6);ps.lineTo(x+2.6,y+2.6);ps.moveTo(x+2.6,y-2.6);ps.lineTo(x-2.6,y+2.6)}
    else{ps.moveTo(x-3.2,y-4.2);ps.lineTo(x+3.2,y+4.2)}
  }}
  ctx.fillStyle=INK;ctx.fill(pf);
  ctx.strokeStyle=INK;ctx.lineWidth=1;ctx.lineCap='round';ctx.stroke(ps);
}

/* run only while something is happening: the marker moving, or a wave still travelling */
let raf=0,last=0,still=0;
const active=()=>wide.matches&&!document.body.classList.contains('agent');
const markerY=()=>{const r=mk.getBoundingClientRect();return r.top+r.height/2+scrollY};
function kick(){still=0;if(!raf)raf=requestAnimationFrame(step)}
function step(now){
  raf=0;if(!active())return;
  if(!F)build();
  const y=markerY();if(Math.abs(y-ly)>.3)still=0;else still++;ly=y;
  waves=waves.filter(w=>now-w.t0<2600);
  const busy=waves.length>0||still<8;
  if(!busy||now-last>=33){last=now;draw(now)}
  if(busy)raf=requestAnimationFrame(step);
}
document.querySelectorAll('.it').forEach(el=>{
  const land=()=>{
    if(!reduce&&active()){const r=el.getBoundingClientRect();waves.push({t0:performance.now(),y:r.top+scrollY+Math.min(r.height,46)/2});if(waves.length>3)waves.shift()}
    kick()};
  el.addEventListener('mouseenter',land);el.addEventListener('focus',land);
  el.addEventListener('mouseleave',kick);el.addEventListener('blur',kick);
});
addEventListener('resize',()=>{F=null;kick()});
wide.addEventListener('change',()=>{F=null;kick()});
new MutationObserver(kick).observe(document.body,{attributes:true,attributeFilter:['class']}); // back from the agent view
kick();
})();
