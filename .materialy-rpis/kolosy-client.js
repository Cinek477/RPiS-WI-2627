
(()=>{
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fmt=x=>String(Math.round(x*10)/10).replace('.',',');
const grade=p=>p>=.9?'5,0':p>=.8?'4,5':p>=.7?'4,0':p>=.6?'3,5':p>=.5?'3,0':'2,0';
const exams=[...document.querySelectorAll('.exam')];

/* zakładki */
const show=i=>{exams.forEach((e,j)=>e.hidden=j!==i);document.querySelectorAll('.exam-tabs button').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.tab===i)));store.set('kol-tab-v2',exams[i].id);};
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();show(+b.dataset.tab);exams[+b.dataset.tab].scrollIntoView({block:'start'});}));
const saved=store.get('kol-tab-v2','kolos-'+(store.get('kol-tab',0)+1));
const tab=exams.findIndex(e=>e.id===(location.hash.slice(1)||saved));show(tab<0?0:tab);

/* kroki */
document.querySelectorAll('.etask').forEach(task=>{
  const steps=[...task.querySelectorAll('.step')],next=task.querySelector('[data-next]'),prev=task.querySelector('[data-prev]'),all=task.querySelector('[data-all]'),count=task.querySelector('.step-count'),answer=task.querySelector('.answer');let n=0;
  const render=()=>{steps.forEach((s,i)=>{s.hidden=i>=n;s.classList.toggle('current',i===n-1);});answer.hidden=n<steps.length;prev.disabled=n===0;
    next.textContent=n===0?'Pokaż krok 1':n<steps.length?'Następny krok →':'Od początku ↺';count.textContent=n+' / '+steps.length;};
  next.addEventListener('click',()=>{n=n<steps.length?n+1:0;render();});prev.addEventListener('click',()=>{n=Math.max(0,n-1);render();});all.addEventListener('click',()=>{n=steps.length;render();});n=steps.length;render();
});

exams.forEach((ex,ei)=>{
  const key=ex.id==='kolos-2026-c'?'kol-2026-c':'kol-'+(Number(ex.id.slice(6))-1),state=store.get(key,{g:{},end:null,start:null});
  const clock=ex.querySelector('.t-clock'),bar=ex.querySelector('.t-bar i'),start=ex.querySelector('.t-start'),end=ex.querySelector('.t-end'),res=ex.querySelector('.exam-result');
  const total=+ex.dataset.total,tasks=[...ex.querySelectorAll('.etask')];const LIM=90*60*1000;let timer=0;
  const save=()=>store.set(key,state);
  const reveal=(t,force)=>{if(!force&&!t.querySelector('.answer').hidden)t.querySelector('[data-next]').click();t.querySelector('.solution').hidden=false;t.querySelector('.reveal').hidden=true;};
  const tick=()=>{const left=Math.max(0,LIM-(Date.now()-state.start));const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);
    clock.value=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');bar.style.width=(100*(1-left/LIM))+'%';ex.classList.toggle('t-warn',left<10*60000);
    if(left===0){finish();clock.value='KONIEC';}};
  const running=()=>state.start&&!state.end;
  const finish=()=>{if(!state.end){state.end=Date.now();save();}clearInterval(timer);start.disabled=false;start.textContent='↺ Napisz od nowa';clock.value='KONIEC';tasks.forEach(t=>reveal(t,true));ex.classList.add('finished');score();};
  start.addEventListener('click',()=>{if(state.start&&!state.end){return;}state.start=Date.now();state.end=null;state.g={};save();tasks.forEach(t=>{t.querySelector('.solution').hidden=true;t.querySelector('.reveal').hidden=false;t.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed','false'));});ex.classList.remove('finished');start.textContent='⏱ Trwa…';start.disabled=true;timer=setInterval(tick,500);tick();score();});
  end.addEventListener('click',()=>{if(running()&&!confirm('Zakończyć kolos i odkryć wszystkie rozwiązania?'))return;finish();});
  tasks.forEach((t,ti)=>{
    t.querySelector('.reveal').addEventListener('click',()=>{if(running()&&!confirm('Kolos trwa. Odkryć rozwiązanie tego zadania teraz? (Na prawdziwym kolosie się nie da 😉)'))return;reveal(t);});
    t.querySelectorAll('[data-g]').forEach(b=>{b.addEventListener('click',()=>{state.g[ti]=+b.dataset.g;save();t.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));score();});
      if(state.g[ti]===+b.dataset.g)b.setAttribute('aria-pressed','true');});
  });
  function score(){const live=tasks.map((t,i)=>[t,i]).filter(([t])=>!t.classList.contains('off'));const graded=live.filter(([,i])=>state.g[i]!=null).length;const pts=live.reduce((s,[t,i])=>s+(state.g[i]??0)*+t.dataset.pts,0);
    res.innerHTML=graded?'<p>Oceniono '+graded+' / '+live.length+' zadań · <strong>'+fmt(pts)+' / '+total+' pkt</strong> ('+Math.round(100*pts/total)+'%)'+(graded===live.length?' → ocena <strong class="big-grade">'+grade(pts/total)+'</strong>':'')+'</p>'+(graded===live.length?'<p class="muted">'+(pts/total>=.7?'Mocno. Następny kolos albo spać.':pts/total>=.5?'Zdane. Przejrzyj zadania z „połową” i wróć do tych rozdziałów w kursie.':'Jeszcze nie. Przerób rozdziały z zerami w kursie i spróbuj następnego kolosu.')+'</p>':''):'<p class="muted">Po kolosie odkryj rozwiązania i daj sobie punkty — tutaj pojawi się wynik i ocena.</p>';
    const sb=document.querySelector('[data-sb="'+ei+'"]');if(sb)sb.textContent=graded===live.length?fmt(pts)+'/'+total+' → '+grade(pts/total):graded?'w trakcie':'—';}
  if(state.end){finish();}else if(state.start){start.textContent='⏱ Trwa…';start.disabled=true;timer=setInterval(tick,500);tick();}
  score();
});
})();

/* Tryb szybkiego przypomnienia: wszystkie rozwiązania od razu */
(()=>{const tabs=document.querySelector('.exam-tabs');if(!tabs)return;const b=document.createElement('button');b.type='button';b.className='recall-btn';
 let on=false;try{on=localStorage.getItem('kol-recall')==='1';}catch(e){}
 const set=v=>{on=v;document.body.classList.toggle('recall',on);b.textContent=on?'✕ Zamknij przypomnienie':'📖 Pokaż wszystkie rozwiązania';b.setAttribute('aria-pressed',String(on));
  document.querySelectorAll('.etask').forEach(t=>{const s=t.querySelector('.solution'),r=t.querySelector('.reveal');if(!s)return;if(on){s.hidden=false;t.querySelector('[data-all]').click();if(r)r.hidden=true;}});
  try{localStorage.setItem('kol-recall',on?'1':'0');}catch(e){}};
 b.addEventListener('click',()=>{if(!on){set(true);return;}set(false);document.querySelectorAll('.etask').forEach(t=>{const ex=t.closest('.exam');if(ex&&ex.classList.contains('finished'))return;const s=t.querySelector('.solution'),r=t.querySelector('.reveal');if(s)s.hidden=true;if(r)r.hidden=false;});});
 tabs.prepend(b);set(on);})();
