(()=>{const A=document.querySelector('#A .arm'),B=document.querySelector('#B .arm'),hit=document.getElementById('hit'),ev=document.getElementById('ev');
const E=[['A','B','right hand','head','landed'],['B','A','left kick','leg','blocked'],['A','B','jab','head','missed'],['B','A','cross','torso','landed'],['A','B','hook','head','unknown'],['A','B','body kick','torso','landed']];
let i=0,t=12.4,rows=[];const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function log(s){rows.push(s);if(rows.length>9)rows.shift();ev.innerHTML='<b>events</b>\n'+rows.join('\n')}
function strike(){const e=E[i++%E.length];t+=1.7+Math.random()*2;const arm=e[0]==='A'?A:B,dir=e[0]==='A'?1:-1;
 arm.setAttribute('x2',dir*(e[3]==='head'?110:100));arm.setAttribute('y2',e[3]==='head'?155:e[3]==='torso'?205:290);
 const cx=e[0]==='A'?270:170,cy=e[3]==='head'?150:e[3]==='torso'?205:290;hit.setAttribute('cx',cx);hit.setAttribute('cy',cy);
 hit.setAttribute('stroke',e[4]==='landed'?'#E5470A':'#A9A79F');hit.setAttribute('opacity',e[4]==='missed'?0:1);
 log(`${t.toFixed(1).padStart(5)}s  ${e[0]}→${e[1]}  ${e[2].padEnd(10)} ${e[3].padEnd(6)} ${e[4]==='landed'?'<i>landed</i>':e[4]}`);
 setTimeout(()=>{arm.setAttribute('x2',dir*40);arm.setAttribute('y2',215);hit.setAttribute('opacity',0)},420)}
log(' 10.2s  track  A, B locked');if(!reduce){strike();setInterval(()=>{if(!document.hidden)strike()},1900)}else strike()})();