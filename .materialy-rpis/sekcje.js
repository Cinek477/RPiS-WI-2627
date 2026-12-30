
/* ===== Zwijanie całych sekcji ===== */
(()=>{
const KEY='sec-closed';let allBtn=null;
let closed;try{closed=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));}catch(e){closed=new Set();}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...closed]));}catch(e){}};
const secs=[...document.querySelectorAll('section.block[id], section.chapter[id]')].filter(s=>s.id!=='r9-tresc');
const headOf=s=>s.querySelector(':scope > h2')||s.querySelector(':scope > header.ch-head');
function set(s,on,store=true){s.classList.toggle('sec-closed',on);const b=s.querySelector(':scope > .sec-tgl, :scope > header > .sec-tgl, :scope > h2 > .sec-tgl');
 if(b){b.textContent=on?'▸ Rozwiń':'▾ Zwiń';b.setAttribute('aria-expanded',String(!on));}
 if(store){on?closed.add(s.id):closed.delete(s.id);save();}paintAll();}
secs.forEach(s=>{const h=headOf(s);if(!h)return;const b=document.createElement('button');b.type='button';b.className='sec-tgl';
 b.addEventListener('click',e=>{e.stopPropagation();set(s,!s.classList.contains('sec-closed'));});
 h.classList.add('sec-head');h.append(b);
 h.addEventListener('click',e=>{if(s.classList.contains('sec-closed')&&!e.target.closest('a,button,input'))set(s,false);});
 set(s,closed.has(s.id),false);});
// skok z paska / linku do zwiniętej sekcji → rozwiń
const openFor=hash=>{if(!hash||hash.length<2)return;let t;try{t=document.querySelector(hash);}catch(e){return;}if(!t)return;const s=t.matches('section.block,section.chapter')?t:t.closest('section.block,section.chapter');if(s&&s.classList.contains('sec-closed'))set(s,false);};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)openFor(a.getAttribute('href'));},true);
addEventListener('hashchange',()=>openFor(location.hash));openFor(location.hash);
// globalne przyciski w pływającym pasku

function paintAll(){if(!allBtn)return;const n=secs.filter(s=>s.classList.contains('sec-closed')).length;allBtn.textContent=n===secs.length?'Rozwiń sekcje':'Zwiń sekcje ('+n+'/'+secs.length+')';}
let tries=0;const addBar=()=>{const bar=document.querySelector('.collapse-bar');if(!bar){if(tries++<20)setTimeout(addBar,300);return;}
 allBtn=document.createElement('button');allBtn.type='button';allBtn.className='sec-all';
 allBtn.addEventListener('click',()=>{const allClosed=secs.every(s=>s.classList.contains('sec-closed'));secs.forEach(s=>set(s,!allClosed));});
 bar.append(allBtn);paintAll();};
addBar();
})();
/* ===== % ukończenia każdej sekcji ===== */
(()=>{
const ALL='[data-plan],[data-must],.prob,.z2-scope .task,.pw-rec .pw-item input';
const DONE='[data-plan]:checked,[data-must]:checked,.prob.is-done,.z2-scope .task.is-done,.pw-rec .pw-item input:checked';
const secs=[...document.querySelectorAll('section.block[id], section.chapter[id]')].filter(s=>s.id!=='r9-tresc');
const items=[];
secs.forEach(s=>{const h=s.querySelector(':scope > .sec-head');if(!h)return;const n=s.querySelectorAll(ALL).length;if(!n)return;
 const b=document.createElement('span');b.className='sec-pct';b.innerHTML='<i><b></b></i><span></span>';(h.tagName==='HEADER'?(h.querySelector('h2')||h):h).append(b);items.push([s,b]);});
function paint(){items.forEach(([s,b])=>{const n=s.querySelectorAll(ALL).length,d=s.querySelectorAll(DONE).length;const p=n?100*d/n:0;
 b.querySelector('b').style.width=p+'%';b.querySelector('span').textContent=p.toLocaleString('pl-PL',{minimumFractionDigits:0,maximumFractionDigits:1})+'% · '+d+'/'+n;
 b.title='Ukończone w tej sekcji: '+d+' z '+n;b.classList.toggle('full',d===n);});}
let raf=0;const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint();});};
document.addEventListener('change',later,true);document.addEventListener('click',()=>setTimeout(later,50),true);
new MutationObserver(later).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
paint();
})();
