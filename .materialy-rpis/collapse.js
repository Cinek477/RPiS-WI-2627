
/* ===== Zwijanie zadań ===== */
(()=>{
const KEY='collapsed-'+(document.title||'').slice(0,40);
const get=()=>{try{return new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));}catch(e){return new Set();}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify([...s]));}catch(e){}};
let col=get();let bar=null;
const tasks=[...document.querySelectorAll('.task')].filter(t=>t.id&&t.querySelector('.task-head'));
if(!tasks.length)return;
const set=(t,on,keep)=>{t.classList.toggle('collapsed',on);const b=t.querySelector('.collapse-btn');if(b){b.textContent=on?'▼ Rozwiń':'▲ Zwiń';b.setAttribute('aria-expanded',String(!on));}
  if(!keep){on?col.add(t.id):col.delete(t.id);save(col);}counter();};
tasks.forEach(t=>{const head=t.querySelector('.task-head');const b=document.createElement('button');b.type='button';b.className='collapse-btn';b.setAttribute('aria-controls',t.id);
  b.addEventListener('click',e=>{e.stopPropagation();set(t,!t.classList.contains('collapsed'));});head.append(b);
  head.addEventListener('click',e=>{if(t.classList.contains('collapsed')&&!e.target.closest('a,button,input'))set(t,false);});
  set(t,col.has(t.id),true);});
// pływający panel
bar=document.createElement('div');bar.className='collapse-bar';
bar.innerHTML='<span class="cb-info"></span><button type="button" data-c="done">Zwiń zrobione</button><button type="button" data-c="all">Zwiń wszystkie</button><button type="button" data-c="open">Rozwiń wszystkie</button>';
document.body.append(bar);
bar.querySelector('[data-c=done]').addEventListener('click',()=>tasks.forEach(t=>{if(t.classList.contains('is-done'))set(t,true);}));
bar.querySelector('[data-c=all]').addEventListener('click',()=>tasks.forEach(t=>set(t,true)));
bar.querySelector('[data-c=open]').addEventListener('click',()=>tasks.forEach(t=>set(t,false)));
function counter(){if(!bar)return;const info=bar.querySelector('.cb-info');if(!info)return;const d=tasks.filter(t=>t.classList.contains('is-done')).length,c=tasks.filter(t=>t.classList.contains('collapsed')).length;info.textContent='✓ '+d+' zrobionych · '+c+' zwiniętych';}
counter();
// gdy zadanie zostanie zrobione — zaproponuj zwinięcie (przycisk zmienia kolor)
let pend=0;new MutationObserver(()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;counter();});}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
})();
