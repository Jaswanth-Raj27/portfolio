const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = window.anime;
if(motion && !reduced.matches){
 motion.animate('.hero-copy > *',{translateY:[22,0],opacity:[0,1],duration:850,delay:motion.stagger(100),ease:'out(3)'});
 motion.animate('.portrait-sheet',{translateY:[35,0],opacity:[0,1],duration:1000,ease:'out(3)'});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){motion.animate(entry.target,{translateY:[25,0],opacity:[.3,1],duration:700,ease:'out(3)'});observer.unobserve(entry.target);}}),{threshold:.1});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.tilt').forEach(el=>{
 el.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1200px) rotateX(${-y*6}deg) rotateY(${x*7}deg)`});
 el.addEventListener('pointerleave',()=>el.style.transform='');
});}
const filters=document.querySelectorAll('.filter');const projects=document.querySelectorAll('[data-category]');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});let count=0;projects.forEach(el=>{el.hidden=button.dataset.filter!=='all'&&!el.dataset.category.split(' ').includes(button.dataset.filter);if(!el.hidden)count++});document.querySelector('#filter-status').textContent=`Showing ${count} projects`;}));
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('jaswanthraj1278@gmail.com');status.textContent='Email copied';}catch{status.textContent='Use the email link above to contact me.'}setTimeout(()=>status.textContent='',4000)});


