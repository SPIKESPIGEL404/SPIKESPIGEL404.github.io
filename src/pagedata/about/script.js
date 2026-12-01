(()=>{const K=window.K,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk=document.getElementById('mk'),els=K.build(document.getElementById('mksvg')),st=K.clone(K.COMP.home);
const h1=document.querySelector('h1');let y=h1.offsetTop-22,tk='home';const links=[...document.querySelectorAll('.links a[data-k]')],keys=['aei','bitrouter','spare','x402','aimo'];
links.forEach((a,i)=>{a.onmouseenter=a.onfocus=()=>{tk=a.dataset.k||keys[i%keys.length];y=a.offsetTop-20};a.onmouseleave=a.onblur=()=>{tk='home';y=h1.offsetTop-22}});
let cy=y;(function f(t){cy+=(y-cy)*(reduce?1:.14);mk.style.transform=`translateY(${cy.toFixed(1)}px)`;K.lerp(st,K.target(tk,t),reduce?1:.09);K.paint(els,st,t,!reduce);requestAnimationFrame(f)})(0);
const md=document.getElementById('md'),btn=document.getElementById('agentBtn'),lbl=document.getElementById('agentLbl');md.textContent=document.getElementById('mdsrc').textContent.trim();
const set=on=>{document.body.classList.toggle('agent',on);btn.setAttribute('aria-pressed',on);lbl.textContent=on?'human':'agent'};
btn.onclick=()=>set(!document.body.classList.contains('agent'));addEventListener('keydown',e=>{if(e.key==='a'||e.key==='A')set(!document.body.classList.contains('agent'));if(e.key==='Escape')set(false)});
})();