
/* ===== Powtórka: polecane zadania + własna lista z gwiazdkami ===== */
(()=>{
const box=document.getElementById('powtorka');if(!box)return;
const get=k=>{try{return new Set(JSON.parse(localStorage.getItem(k)||'[]'));}catch(e){return new Set();}};
const save=(k,s)=>{try{localStorage.setItem(k,JSON.stringify([...s]));}catch(e){}};
let stars=get('pow-star'),done=get('pow-done');
const title=id=>{const t=document.getElementById(id);if(!t)return id;const q0=t.querySelector('.task-q');const q=q0?q0.cloneNode(true):null;if(q)q.querySelectorAll('annotation').forEach(n=>n.remove());const s=(q?q.textContent:'').replace(/\s+/g,' ').trim();return s.length>110?s.slice(0,107)+'…':s;};
const num=id=>{const t=document.getElementById(id);return t?.querySelector('.task-num')?.textContent||id;};
// polecane: uzupełnij tytuły i stan „powtórzone”
box.querySelectorAll('.pw-item[data-id]').forEach(li=>{const id=li.dataset.id;
  const tEl=li.querySelector('.pw-title');if(tEl&&id.startsWith('z'))tEl.textContent=title(id);
  const cb=li.querySelector('input');cb.checked=done.has(id);li.classList.toggle('pw-done',cb.checked);
  cb.addEventListener('change',()=>{cb.checked?done.add(id):done.delete(id);save('pow-done',done);li.classList.toggle('pw-done',cb.checked);paintCount();});});
// gwiazdki przy zadaniach
const tasks=[...document.querySelectorAll('.task[id]')].filter(t=>t.querySelector('.task-head')&&!t.closest('#powtorka'));
const starBtn=t=>{const b=document.createElement('button');b.type='button';b.className='star-btn';
  const upd=()=>{const on=stars.has(t.id);b.textContent=on?'★ W powtórce':'☆ Do powtórki';b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on);};
  b.addEventListener('click',e=>{e.stopPropagation();stars.has(t.id)?stars.delete(t.id):stars.add(t.id);save('pow-star',stars);upd();renderMine();});upd();return b;};
tasks.forEach(t=>{const head=t.querySelector('.task-head');const cb=head.querySelector('.collapse-btn');const b=starBtn(t);cb?head.insertBefore(b,cb):head.append(b);});
// moja lista
const mine=box.querySelector('.pw-mine');
function renderMine(){const ids=[...stars].filter(id=>document.getElementById(id));
  if(!ids.length){mine.innerHTML='<p class="muted">Pusto. Kliknij <b>☆ Do powtórki</b> przy dowolnym zadaniu w kursie, a pojawi się tutaj.</p>';paintCount();return;}
  mine.innerHTML='<ol class="pw-list">'+ids.map(id=>'<li class="pw-item'+(done.has(id)?' pw-done':'')+'" data-id="'+id+'"><label class="pw-check"><input type="checkbox"'+(done.has(id)?' checked':'')+'> powtórzone</label><a class="task-ref pw-num" href="#'+id+'" data-ref="'+id+'">'+num(id)+'</a><span class="pw-title"></span><button type="button" class="pw-x" title="Usuń z listy">✕</button></li>').join('')+'</ol>';
  mine.querySelectorAll('.pw-item').forEach(li=>{const id=li.dataset.id;li.querySelector('.pw-title').textContent=title(id);
    const cb=li.querySelector('input');cb.addEventListener('change',()=>{cb.checked?done.add(id):done.delete(id);save('pow-done',done);li.classList.toggle('pw-done',cb.checked);
      const twin=box.querySelector('.pw-rec .pw-item[data-id="'+id+'"] input');if(twin){twin.checked=cb.checked;twin.closest('.pw-item').classList.toggle('pw-done',cb.checked);}paintCount();});
    li.querySelector('.pw-x').addEventListener('click',()=>{stars.delete(id);save('pow-star',stars);renderMine();const b=document.getElementById(id)?.querySelector('.star-btn');if(b){b.textContent='☆ Do powtórki';b.classList.remove('on');b.setAttribute('aria-pressed','false');}});});
  paintCount();}
function paintCount(){const rec=[...box.querySelectorAll('.pw-rec .pw-item')];const all=new Set([...rec.map(li=>li.dataset.id),...stars]);
  const d=[...all].filter(id=>done.has(id)).length;const el=box.querySelector('.pw-count');if(el)el.textContent='Powtórzone: '+d+' / '+all.size;
  const bar=box.querySelector('.pw-bar i');if(bar)bar.style.width=(all.size?100*d/all.size:0)+'%';}
box.querySelector('.pw-reset')?.addEventListener('click',()=>{if(!confirm('Wyczyścić zaznaczenia „powtórzone”?'))return;done.clear();save('pow-done',done);box.querySelectorAll('.pw-item input').forEach(c=>{c.checked=false;c.closest('.pw-item').classList.remove('pw-done');});paintCount();});
renderMine();
})();
