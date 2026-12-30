
/* ===== Odwołania do innych zadań: podgląd po najechaniu ===== */
(()=>{
const root=document.querySelector('.kurs-main')||document.querySelector('main');if(!root)return;
const SKIP='math,svg,script,style,button,input,textarea,a,code,.task-num,.eq,.katex,.step h4 span,.toc-ids,.topbar,.ref-pop,.f-dots,select,option,output';
const RE=/(^|[^\d,.])([2-9])\.(\d{1,2})(\+?)(?![\d,])/g;
const idOf=(c,n,p)=>'z'+c+'-'+n+p;
const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(t){
  if(!t.nodeValue||!/[2-9]\.\d/.test(t.nodeValue))return NodeFilter.FILTER_REJECT;
  const p=t.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});
const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
let made=0;
nodes.forEach(t=>{const s=t.nodeValue;let m,last=0,frag=null;RE.lastIndex=0;
  const own=t.parentElement.closest('.task');
  while((m=RE.exec(s))){const id=idOf(m[2],m[3],m[4]);const target=document.getElementById(id);
    if(!target||target===own)continue;
    frag=frag||document.createDocumentFragment();
    const start=m.index+m[1].length;frag.append(s.slice(last,start));
    const a=document.createElement('a');a.href='#'+id;a.className='task-ref';a.dataset.ref=id;a.textContent=m[2]+'.'+m[3]+m[4];frag.append(a);last=start+a.textContent.length;made++;}
  if(frag){frag.append(s.slice(last));t.replaceWith(frag);}});
if(!made)return;
// okienko podglądu
const pop=document.createElement('div');pop.className='ref-pop';pop.setAttribute('role','tooltip');pop.hidden=true;document.body.append(pop);
let hideT=0,cur=null;
const fill=id=>{const t=document.getElementById(id);if(!t)return false;
  const num=t.querySelector('.task-num')?.textContent||id;const q=t.querySelector('.task-q');
  const ans=t.querySelector('.answer p');
  const stepsEl=t.querySelector('.method:not([hidden]) .steps')||t.querySelector('.steps');
  pop.innerHTML='<div class="rp-head"><span class="rp-num">'+num+'</span><span class="rp-hint">kliknij w okienko, żeby zostało · Esc zamyka</span></div><div class="rp-q"></div>'+
    (ans?'<div class="rp-final"></div>':'')+
    (stepsEl?'<details class="rp-sol"><summary>📝 Kroki rozwiązania</summary><div class="rp-steps"></div></details>':'');
  pop.querySelector('.rp-q').append(...[...(q?q.cloneNode(true).childNodes:[])]);
  if(ans)pop.querySelector('.rp-final').append(...[...ans.cloneNode(true).childNodes]);
  if(stepsEl){const c=stepsEl.cloneNode(true);c.querySelectorAll('[hidden]').forEach(e=>e.removeAttribute('hidden'));c.querySelectorAll('.current').forEach(e=>e.classList.remove('current'));
    c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));pop.querySelector('.rp-steps').append(c);}
  pop.dataset.pinned='';return true;};
const place=a=>{const r=a.getBoundingClientRect(),m=root.getBoundingClientRect();
  const left=m.left-20,right=innerWidth-m.right-20,side=Math.max(left,right);
  pop.hidden=false;
  if(side>=280){ // w pustym marginesie obok treści
    pop.style.width='';pop.style.maxWidth=Math.min(560,side-8)+'px';const W=pop.offsetWidth;pop.classList.add('side');pop.classList.toggle('on-left',left>=right);
    pop.style.left=(left>=right?Math.max(10,m.left-W-16):m.right+16)+'px';
    pop.style.maxHeight=(innerHeight-90)+'px';
    const h=pop.offsetHeight;pop.style.top=Math.min(Math.max(70,r.top-30),innerHeight-h-12)+'px';return;}
  pop.classList.remove('side','on-left');pop.style.maxHeight='';
  pop.style.width='';pop.style.maxWidth=Math.min(520,innerWidth-24)+'px';const W=pop.offsetWidth;
  let x=Math.min(Math.max(12,r.left+r.width/2-W/2),innerWidth-W-12);pop.style.left=x+'px';
  const h=pop.offsetHeight;const below=r.bottom+8+h<innerHeight;pop.style.top=(below?r.bottom+8:Math.max(8,r.top-h-8))+'px';};
// gdy okienko stoi z boku, rozwinięcie rozwiązania nie przesuwa go poza ekran
pop.addEventListener('toggle',()=>{if(pop.classList.contains('side')){const h=pop.offsetHeight,t=parseFloat(pop.style.top)||70;if(t+h>innerHeight-12)pop.style.top=Math.max(70,innerHeight-h-12)+'px';}},true);
const show=a=>{clearTimeout(hideT);if(cur!==a.dataset.ref){if(!fill(a.dataset.ref))return;cur=a.dataset.ref;}place(a);};
const hide=()=>{clearTimeout(hideT);hideT=setTimeout(()=>{if(pop.dataset.pinned||pop.matches(':hover'))return;pop.hidden=true;cur=null;},pop.classList.contains('side')?1500:350);};
pop.addEventListener('mousedown',()=>{pop.dataset.pinned='1';});pop.addEventListener('wheel',()=>{pop.dataset.pinned='1';},{passive:true});
document.addEventListener('mouseover',e=>{const a=e.target.closest('.task-ref');if(a)show(a);else if(e.target.closest('.ref-pop'))clearTimeout(hideT);});
document.addEventListener('mouseout',e=>{if(e.target.closest('.task-ref,.ref-pop'))hide();});
document.addEventListener('focusin',e=>{const a=e.target.closest('.task-ref');if(a)show(a);});
document.addEventListener('focusout',e=>{if(e.target.closest('.task-ref'))hide();});
window.addEventListener('scroll',()=>{if(!pop.hidden&&!pop.matches(':hover')&&!pop.dataset.pinned){pop.hidden=true;cur=null;}},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){pop.hidden=true;cur=null;}});
document.addEventListener('mousedown',e=>{if(!pop.hidden&&!e.target.closest('.ref-pop,.task-ref')){pop.hidden=true;cur=null;}});
document.addEventListener('click',e=>{const a=e.target.closest('.task-ref');if(!a)return;e.preventDefault();pop.hidden=true;cur=null;
  const t=document.getElementById(a.dataset.ref);if(!t)return;
  if(t.classList.contains('collapsed')){const b=t.querySelector('.collapse-btn');if(b)b.click();}
  t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  t.classList.add('ref-flash');setTimeout(()=>t.classList.remove('ref-flash'),1600);history.replaceState(null,'','#'+a.dataset.ref);});
})();
