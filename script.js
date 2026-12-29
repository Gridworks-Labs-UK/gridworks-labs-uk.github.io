document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-shot]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const i=document.getElementById('screen');i.src='assets/'+b.dataset.shot+'.webp';i.alt='BasketWorth '+b.dataset.shot+' screen';});
// One-path puzzle: cover every tile once and finish on gold.
const LEVELS=[{start:0,goal:12,holes:[]},{start:0,goal:9,holes:[1,5]},{start:0,goal:15,holes:[3]}];
const board=document.getElementById('board'),msg=document.getElementById('msg');let level=0,path=[];
const next=(a,b)=>Math.abs((a>>2)-(b>>2))+Math.abs((a&3)-(b&3))===1;
function draw(note){const L=LEVELS[level],end=path[path.length-1];
  [...board.children].forEach((t,i)=>{t.className='tile'+(L.holes.includes(i)?' hole':'')+(path.includes(i)?' on':'')+(i===L.goal?' goal':'')+(i===end?' orb':'');});
  msg.textContent=note||'Tap a tile next to the orb. Visit every tile once and finish on gold.';}
function reset(){path=[LEVELS[level].start];draw();}
function tap(i){const L=LEVELS[level],at=path.indexOf(i),total=16-L.holes.length;
  if(at>=0){path=path.slice(0,at+1);return draw();}
  if(L.holes.includes(i)||!next(i,path[path.length-1])||path[path.length-1]===L.goal)return;
  path.push(i);
  if(path.length===total&&i===L.goal)draw('Solved. Every tile, one path.');
  else if(i===L.goal)draw('You reached gold early. Tap an earlier tile to go back.');else draw();}
for(let i=0;i<16;i++){const b=document.createElement('button');b.className='tile';b.setAttribute('aria-label',`Row ${(i>>2)+1}, column ${(i&3)+1}`);b.onclick=()=>tap(i);board.append(b);}
document.getElementById('again').onclick=reset;
document.getElementById('skip').onclick=()=>{level=(level+1)%LEVELS.length;reset();};
reset();
// Artwork plays only while on screen, and not at all for people who prefer less motion.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.4});document.querySelectorAll('[data-loop]').forEach(v=>io.observe(v));}
