(()=>{
/* ---------- Kandinsky marker ----------
   Kandinsky's three basic forms, each with its colour (Bauhaus, 1923):
   triangle = yellow (sharp, advancing)  -> the agent acts
   square   = red    (heavy, stable)     -> the rules, the ground
   circle   = blue   (calm, receding)    -> the environment, the person
   One form at a time. It morphs from one to the next; idle, it walks the loop
   circle (observe) -> triangle (act) -> square (score). */
const C={y:[242,193,46],r:[229,71,10],b:[29,78,158]};
const N=72,CX=24,CY=24;
// radius of a regular polygon with n sides (circumradius R, rotation rot) along angle th
function polyR(n,R,rot,th){const a=Math.PI/n,u=((th-rot)%(2*a)+2*a)%(2*a)-a;return R*Math.cos(a)/Math.cos(u)}
function shapePts(d){const pts=[];for(let i=0;i<N;i++){const th=i/N*2*Math.PI-Math.PI/2;
  const R=d.f==='circle'?15*d.s:d.f==='square'?polyR(4,19.5*d.s,Math.PI/4-Math.PI/2+d.r,th):polyR(3,18*d.s,-Math.PI/2+d.r,th);
  pts.push([CX+R*Math.cos(th),CY+R*Math.sin(th)+(d.f==='triangle'?3*d.s:0)])}return pts}
const D=(f,c,r=0,s=1)=>({f,c,r,s,pts:shapePts({f,r,s})});
const LOOP=[D('circle','b'),D('triangle','y'),D('square','r',.12)];
const COMP={
 aimo:D('circle','b',0,1.05),
 fight:D('circle','b',0,.85),
 x402:D('triangle','y',-.35),
 bitrouter:D('square','r',0),
 spare:D('square','r',.2,.95)
};
COMP.home=LOOP[0];COMP.aei=LOOP[0];
function target(key,t){return (key==='home'||key==='loop'||key==='aei'||!COMP[key])?LOOP[Math.floor(t/2600)%3]:COMP[key]}
const NS='http://www.w3.org/2000/svg';
function build(svg){const p=document.createElementNS(NS,'path');svg.appendChild(p);return [p]}
function clone(d){return {pts:d.pts.map(p=>[...p]),v:d.pts.map(()=>[0,0]),c:[...C[d.c]]}}
// spring each outline point toward the target form: a single shape that morphs
function lerp(st,d,k){const tp=d.pts,tc=C[d.c];
  if(k>=1){st.pts=tp.map(p=>[...p]);st.c=[...tc];return}
  st.pts.forEach((p,i)=>{const v=st.v[i];v[0]=v[0]*.74+(tp[i][0]-p[0])*.09;v[1]=v[1]*.74+(tp[i][1]-p[1])*.09;p[0]+=v[0];p[1]+=v[1]});
  st.c=[...tc]} // colour switches at once: no mixed in-between colours
function paint(els,st,t,wob){const a=wob?Math.sin(t*.0006)*.05:0,s=wob?1+Math.sin(t*.0011)*.025:1,ca=Math.cos(a),sa=Math.sin(a);
  const d=st.pts.map((p,i)=>{const x=p[0]-CX,y=p[1]-CY;return (i?'L':'M')+(CX+(x*ca-y*sa)*s).toFixed(2)+' '+(CY+(x*sa+y*ca)*s).toFixed(2)}).join('')+'Z';
  els[0].setAttribute('d',d);els[0].setAttribute('fill',`rgb(${st.c[0]|0},${st.c[1]|0},${st.c[2]|0})`)}
window.K={COMP,target,build,paint,clone,lerp};
})();
