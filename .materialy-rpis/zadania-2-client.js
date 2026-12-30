
(()=>{
const ROOT=document.querySelector('.z2-scope')||document;
const NS='http://www.w3.org/2000/svg';
const mk=(tag,props={},text)=>{const n=document.createElementNS(NS,tag);for(const k in props)n.setAttribute(k,props[k]);if(text!=null)n.textContent=text;return n;};
const pl=(x,d=3)=>x.toLocaleString('pl-PL',{maximumFractionDigits:d});
const pct=x=>pl(x*100,1)+'%';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=Math.random;

/* ---------- postęp ---------- */
const KEY='rpis-z2-done';
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));}catch(e){}
function markDone(task){
  done.add(task.id);try{localStorage.setItem(KEY,JSON.stringify([...done]));}catch(e){}
  paintProgress();
}
function paintProgress(){
  ROOT.querySelectorAll('.task').forEach(t=>t.classList.toggle('is-done',done.has(t.id)));
  ROOT.querySelectorAll('.toc-ids a').forEach(a=>a.classList.toggle('done',done.has(a.getAttribute('href').slice(1))));
  const n=done.size,all=ROOT.querySelectorAll('.task').length;
  const bar=document.querySelector('.progress i');if(bar)bar.style.width=(100*n/all)+'%';
  const txt=document.querySelector('.progress-text');if(txt)txt.textContent=n+' / '+all+' rozwiązanych · '+(100*n/all).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})+'%'+(n===all?' 🎉':'');
}

/* ---------- kroki ---------- */
ROOT.querySelectorAll('.task').forEach(task=>{
  const steps=[...task.querySelectorAll('.step')];
  const next=task.querySelector('[data-next]'),prev=task.querySelector('[data-prev]'),all=task.querySelector('[data-all]');
  const count=task.querySelector('.step-count'),answer=task.querySelector('.answer');
  let n=0;
  const render=(scroll)=>{
    steps.forEach((s,i)=>{s.hidden=i>=n;s.classList.toggle('current',i===n-1);});
    task.querySelectorAll('.task-fig [data-step]').forEach(e=>e.classList.toggle('is-hidden',Number(e.dataset.step)>n));
    const focus=n?steps[n-1].dataset.focus.trim():'';
    const want=new Set(focus.split(/\s+/).filter(Boolean));
    task.querySelectorAll('.task-fig [data-g]').forEach(e=>e.classList.toggle('is-dim',want.size>0&&!e.dataset.g.split(/\s+/).some(g=>want.has(g))));
    answer.hidden=n<steps.length;
    prev.disabled=n===0;
    next.textContent=n===0?'Pokaż krok 1':n<steps.length?'Następny krok →':'Od początku ↺';
    count.textContent=n+' / '+steps.length;
    if(n===steps.length)markDone(task);
    if(scroll&&n>0&&!reduced){const s=steps[n-1].getBoundingClientRect();if(s.bottom>innerHeight)steps[n-1].scrollIntoView({block:'nearest',behavior:'smooth'});}
  };
  next.addEventListener('click',()=>{n=n<steps.length?n+1:0;render(true);});
  prev.addEventListener('click',()=>{n=Math.max(0,n-1);render();});
  all.addEventListener('click',()=>{n=steps.length;render();});
  render();
});

/* ---------- „spróbuj sam” ---------- */
function parse(str){
  let s=str.trim().toLowerCase().replace(/\s/g,'').replace(/,/g,'.').replace(/π/g,'pi');
  let percent=false;if(s.endsWith('%')){percent=true;s=s.slice(0,-1);}
  if(!/^[0-9.+\-*/()^pi]+$/.test(s))return NaN;
  s=s.replace(/\^/g,'**').replace(/(\d)pi/g,'$1*pi').replace(/pi/g,'Math.PI');
  try{const v=Function('"use strict";return ('+s+')')();return percent?v/100:v;}catch(e){return NaN;}
}
ROOT.querySelectorAll('form.try').forEach(f=>{
  const v=Number(f.dataset.value),out=f.querySelector('output'),inp=f.querySelector('input');
  f.addEventListener('submit',e=>{
    e.preventDefault();const x=parse(inp.value);
    if(!isFinite(x)){out.className='no';out.textContent='Nie rozumiem tego zapisu. Wpisz np. 1/6, 0,25 albo 40%.';return;}
    const ok=Math.abs(x-v)<=Math.max(0.003,Math.abs(v)*0.01);
    out.className=ok?'ok':'no';
    out.textContent=ok?'✓ Dokładnie tak! Przejdź kroki, żeby mieć pewność, skąd to się bierze.':'✗ Jeszcze nie ('+pl(x,4)+'). Odsłoń pierwszy krok — zobacz, co losujemy.';
    if(ok)markDone(f.closest('.task'));
  });
});
ROOT.querySelectorAll('div.try[data-choice]').forEach(box=>{
  const out=box.querySelector('output');
  box.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{
    box.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    const ok=b.dataset.pick===box.dataset.choice;
    out.className=ok?'ok':'no';
    out.textContent=ok?'✓ Tak! Mimo że to „trudniejszy” układ. Kroki pokażą dlaczego.':'✗ To intuicyjny wybór — i właśnie dlatego zadanie jest w skrypcie. Zobacz krok 1.';
  }));
});

/* ---------- widżety z suwakami ---------- */
const params={};
// 2.7 urodziny
ROOT.querySelectorAll('[data-widget=bday]').forEach(w=>{
  const g=w.querySelector('.bday-plot'),range=w.querySelector('input'),outN=w.querySelector('.bday-n'),out=w.querySelector('.bday-out');
  const p=n=>{let q=1;for(let i=0;i<n;i++)q*=(365-i)/365;return 1-q;};
  const X=n=>45+(n-1)/69*280,Y=v=>185-v*170;
  let d='';for(let n=1;n<=70;n++)d+=(n>1?'L':'M')+X(n).toFixed(1)+' '+Y(p(n)).toFixed(1);
  g.append(mk('rect',{x:45,y:15,width:280,height:170,class:'region-all'}),mk('line',{x1:45,x2:325,y1:Y(.5),y2:Y(.5),class:'limit'}),
    mk('text',{x:40,y:Y(.5)+4,class:'tick end'},'50%'),mk('text',{x:40,y:Y(1)+4,class:'tick end'},'100%'),mk('text',{x:40,y:Y(0)+4,class:'tick end'},'0%'),
    ...[1,10,23,30,40,50,60,70].map(n=>mk('text',{x:X(n),y:200,class:'tick center'},String(n))),
    mk('text',{x:185,y:215,class:'axis-label center'},'liczba osób n'),mk('path',{d,class:'curve'}));
  const guide=mk('line',{class:'guide'}),dot=mk('circle',{r:6,class:'hit'}),lab=mk('text',{class:'small accent'});
  g.append(guide,dot,lab);
  const draw=()=>{const n=+range.value,v=p(n);outN.value=n;
    guide.setAttribute('x1',X(n));guide.setAttribute('x2',X(n));guide.setAttribute('y1',Y(0));guide.setAttribute('y2',Y(v));
    dot.setAttribute('cx',X(n));dot.setAttribute('cy',Y(v));dot.setAttribute('class',v>=.5?'hit':'miss');
    lab.setAttribute('x',Math.min(X(n)+8,270));lab.setAttribute('y',Math.max(Y(v)-8,26));lab.textContent=pct(v);
    out.innerHTML='<strong>'+n+'</strong> '+(n===1?'osoba':n%10>=2&&n%10<=4&&(n%100<10||n%100>20)?'osoby':'osób')+' → szansa na wspólne urodziny: <strong>'+pct(v)+'</strong>. '+(v>=.5?(p(n-1)<.5?'To pierwszy taki moment — próg przekroczony!':'Powyżej 50%.'):'Jeszcze poniżej 50%.');};
  range.addEventListener('input',draw);draw();
});
// 2.8 tenis
ROOT.querySelectorAll('[data-widget=tennis]').forEach(w=>{
  const g=w.querySelector('.tennis-plot'),pI=w.querySelector('.t-p'),qI=w.querySelector('.t-q'),out=w.querySelector('.tennis-out');
  const bars=[0,1].map(i=>{const r=mk('rect',{x:80,y:40+i*60,height:34,rx:6,class:i?'region-bad':'region-good'});r.style.transition='width .3s';const t=mk('text',{x:10,y:62+i*60,class:'big'},i?'G–L–G':'L–G–L');const v=mk('text',{y:62+i*60,class:'small'});g.append(r,t,v);return [r,v];});
  g.append(mk('text',{x:80,y:25,class:'tiny'},'szansa wygranej nagrody'));
  const draw=()=>{let p=+pI.value,q=+qI.value;w.querySelector('.tp').value=pl(p,2);w.querySelector('.tq').value=pl(q,2);
    const a=p*q*(2-p),b=p*q*(2-q);
    [[a],[b]].forEach(([v],i)=>{bars[i][0].setAttribute('width',Math.max(1,v*240));bars[i][1].setAttribute('x',86+v*240);bars[i][1].textContent=pct(v);});
    out.innerHTML=p<q?'L–G–L wygrywa o <strong>'+pct(a-b)+'</strong> = p·q·(q − p).':p>q?'Teraz „L” jest słabszy (p > q) — więc lepszy jest układ z nim w środku. Reguła ta sama: <em>słabszy rywal w środku</em>.':'Przy p = q oba układy są równe.';};
  [pI,qI].forEach(x=>x.addEventListener('input',draw));draw();
});
// 2.11 pasy
ROOT.querySelectorAll('[data-widget=strips]').forEach(w=>{
  const g=w.querySelector('.strips-plot'),range=w.querySelector('input'),out=w.querySelector('.s-r');
  const lines=[30,110,190];
  const safe=[0,1].map(i=>{const r=mk('rect',{x:10,width:320,class:'region-good'});g.append(r);return r;});
  lines.forEach(y=>g.append(mk('line',{x1:10,x2:330,y1:y,y2:y,class:'line'})));
  g.append(mk('line',{x1:300,x2:300,y1:30,y2:110,class:'axis'}),mk('text',{x:306,y:74,class:'small'},'2a'));
  const coin=mk('circle',{cx:150,cy:70,class:'coin hit'});const lab=mk('text',{x:20,y:214,class:'tiny'});g.append(coin,lab);
  const draw=()=>{const r=+range.value;out.value=pl(r,2);params['2.11']={r,exact:1-r};
    safe.forEach((s,i)=>{s.setAttribute('y',lines[i]+r*40);s.setAttribute('height',Math.max(0,80-2*r*40));});
    coin.setAttribute('r',r*40);lab.textContent='Zielone = bezpieczne położenia środka. Szansa: 1 − r/a = '+pct(1-r);
    w.dispatchEvent(new Event('param'));};
  range.addEventListener('input',draw);draw();
});
// 2.13 pas wokół przekątnej
ROOT.querySelectorAll('[data-widget=band]').forEach(w=>{
  const range=w.querySelector('input'),out=w.querySelector('.b-t'),band=w.querySelector('.band-poly'),tri=w.querySelector('.band-tri');
  const X=u=>60+u*200,Y=v=>215-v*200,P=pts=>'M'+pts.map(([u,v])=>X(u)+' '+Y(v)).join('L')+'Z';
  const draw=()=>{const t=+range.value;out.value=pl(t,2);params['2.13']={t,exact:1-(1-t)**2};
    band.setAttribute('d',P([[0,0],[t,0],[1,1-t],[1,1],[1-t,1],[0,t]]));
    tri.setAttribute('d',P([[t,0],[1,0],[1,1-t]])+P([[0,t],[0,1],[1-t,1]]));w.dispatchEvent(new Event('param'));};
  range.addEventListener('input',draw);draw();
});
// 2.23 posadzka
ROOT.querySelectorAll('[data-widget=tiles]').forEach(w=>{
  const g=w.querySelector('.tiles-plot'),range=w.querySelector('input'),out=w.querySelector('.tl-r');
  const safe=[];
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){g.append(mk('rect',{x:40+i*80,y:30+j*80,width:80,height:80,class:'region-all'}));const s=mk('rect',{class:'region-good'});s.dataset.i=i;s.dataset.j=j;safe.push(s);g.append(s);}
  for(let i=0;i<=3;i++)g.append(mk('line',{x1:40+i*80,x2:40+i*80,y1:30,y2:190,class:'line'}));
  for(let j=0;j<=2;j++)g.append(mk('line',{x1:40,x2:280,y1:30+j*80,y2:30+j*80,class:'line'}));
  g.append(mk('text',{x:80,y:22,class:'small center'},'l'));const lab=mk('text',{x:20,y:214,class:'tiny'});g.append(lab);
  const draw=()=>{const r=+range.value;out.value=pl(r,2);params['2.23']={r,exact:(1-2*r)**2};
    safe.forEach(s=>{s.setAttribute('x',40+s.dataset.i*80+r*80);s.setAttribute('y',30+s.dataset.j*80+r*80);s.setAttribute('width',Math.max(0,80-160*r));s.setAttribute('height',Math.max(0,80-160*r));});
    lab.textContent='Środek monety musi trafić w zielony kwadrat. Szansa: (1 − 2r/l)² = '+pct((1-2*r)**2);w.dispatchEvent(new Event('param'));};
  range.addEventListener('input',draw);draw();
});

/* ---------- symulacje ---------- */
const sq=(x0,y0,S,U,V=U)=>[u=>x0+u/U*S,v=>y0+S-v/V*S];
const geo={
  '2.9':()=>{const u=rnd()*8,v=rnd()*8,[X,Y]=sq(70,15,200,8);return {hit:(u-4)**2+(v-4)**2>1,dots:[[X(u),Y(v)]]};},
  '2.10':()=>{const x=rnd()*20,a=Math.min(x,20-x),hit=a<=3||a>=7;return {hit,dots:[[20+x*14,40+(rnd()-.5)*6],[40+a*25,235-a*(10-a)*4]]};},
  '2.11':()=>{const r=params['2.11'].r*40,x=20+rnd()*300,y=30+rnd()*160,d=Math.min(...[30,110,190].map(L=>Math.abs(y-L)));return {hit:d>r,dots:[[x,y]],coin:[x,y,r]};},
  '2.12':()=>{const x=40+rnd()*160,y=30+rnd()*160,th=rnd()*Math.PI,l=28,d=Math.min(...[30,110,190].map(L=>Math.abs(y-L)));
    const hit=d<=l*Math.sin(th);const dd=Math.min(Math.abs(y-30),Math.abs(y-110),Math.abs(y-190));
    return {hit,dots:[[250+th/Math.PI*190,190-dd/40*140]],needle:[x-l*Math.cos(th),y-l*Math.sin(th),x+l*Math.cos(th),y+l*Math.sin(th)]};},
  '2.13':()=>{const u=rnd(),v=rnd(),[X,Y]=sq(60,15,200,1);return {hit:Math.abs(u-v)<params['2.13'].t,dots:[[X(u),Y(v)]]};},
  '2.14':()=>{const a=rnd()*15,b=rnd()*15,[X,Y]=sq(60,15,200,15);return {hit:a-b<3&&b-a<2,dots:[[X(a),Y(b)]]};},
  '2.15':()=>{const a=rnd()*30,b=rnd()*30,[X,Y]=sq(60,15,200,30);return {hit:a-b<=5&&b-a<=10,dots:[[X(a),Y(b)]]};},
  '2.16':()=>{const a=rnd()*10,b=rnd()*10,lo=Math.min(a,b),hi=Math.max(a,b),[X,Y]=sq(60,15,200,10);return {hit:lo<5&&hi-lo<5&&10-hi<5,dots:[[X(a),Y(b)]]};},
  '2.17':()=>{const a=rnd(),b=rnd(),lo=Math.min(a,b),hi=Math.max(a,b),[X,Y]=sq(255,15,190,1);const hit=lo<.5&&hi-lo<.5&&1-hi<.5;
    const pt=f=>[110+85*Math.sin(2*Math.PI*f),120-85*Math.cos(2*Math.PI*f)];return {hit,dots:[[X(a),Y(b)]],tri:[pt(0),pt(a),pt(b)]};},
  '2.18':()=>{const a=rnd()*4-2,b=rnd()*2-1,real=b<=a*a,pos=real&&a<0&&b>0;return {hit:real,cls:pos?'pos':real?'hit':'miss',pos,dots:[[170+a*70,110-b*80]]};},
  '2.19':()=>{const a=rnd()*60,b=rnd()*60,[X,Y]=sq(60,15,200,60);return {hit:Math.floor(a/12)===Math.floor(b/12),dots:[[X(a),Y(b)]]};},
  '2.23':()=>{const r=params['2.23'].r,x=rnd()*3,y=rnd()*2,fx=x%1,fy=y%1;return {hit:fx>r&&fx<1-r&&fy>r&&fy<1-r,dots:[[40+x*80,30+y*80]],coin:[40+x*80,30+y*80,r*80]};}
};
const letters=['a','a','k','s','s','t','t','t','y','y'];
const counters={
  letters:(task,show)=>{const idx=[...Array(10).keys()];for(let i=9;i>0;i--){const j=Math.floor(rnd()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
    const word=idx.slice(0,4).map(i=>letters[i]).join('');
    if(show){const tiles=[...task.querySelectorAll('.task-fig [data-g~="tile"]')];tiles.forEach(t=>{t.querySelector('rect').classList.remove('picked');t.querySelectorAll('.order').forEach(o=>o.remove());});
      idx.slice(0,4).forEach((i,k)=>{const t=tiles[i];t.querySelector('rect').classList.add('picked');const r=t.querySelector('rect');t.append(mk('text',{x:+r.getAttribute('x')+14,y:68,class:'tiny center order'},String(k+1)));});}
    return {hit:word==='tata',label:'Wylosowano: '+word.toUpperCase()};},
  cells:(task,show)=>{const cells=[...task.querySelectorAll('.task-fig rect.cell')];const c=cells[Math.floor(rnd()*cells.length)];
    if(show){cells.forEach(x=>x.classList.remove('flash'));c.classList.add('flash');}
    const txt=c.nextElementSibling.textContent;return {hit:c.dataset.good==='1',label:'Podział z c = '+txt+(c.dataset.good==='1'?' → trójkąt!':' → nie da się')};},
  people:(task,show)=>{const s=[0,1,2].map(()=>Math.floor(rnd()*6));const hit=new Set(s).size===2;
    if(show){const g=task.querySelector('.sim-people');g.replaceChildren();const used={};
      s.forEach((k,i)=>{used[k]=(used[k]||0)+1;g.append(mk('circle',{cx:38+k*53,cy:130-used[k]*28,r:11,class:'person pop '+['pos','hit','miss'][i]}),mk('text',{x:38+k*53,y:134-used[k]*28,class:'tiny center'},'ABC'[i]));});}
    return {hit,label:hit?'Dokładnie dwóch razem ✓':new Set(s).size===1?'Wszyscy trzej razem':'Każdy osobno'};},
  bus:(task,show,sim)=>{const U=+sim.dataset.u,cut=+sim.dataset.cut,mode=sim.dataset.mode;const t=[rnd()*U,rnd()*U,rnd()*U];
    const key=mode==='min'?Math.min(...t):Math.max(...t),hit=mode==='min'?key<cut:key>cut;
    if(show){const g=task.querySelector('.sim-buses');g.replaceChildren();const X=x=>30+x*(270/U);
      t.forEach((x,i)=>g.append(mk('rect',{x:X(x)-9,y:42+i*30,width:18,height:18,rx:4,class:'bus pop '+(x===key?(hit?'hit key':'miss key'):'pos')})));}
    return {hit,label:(mode==='min'?'Pierwszy: ':'Ostatni: ')+pl(key,1)+' min'};}
};
ROOT.querySelectorAll('.sim').forEach(sim=>{
  const task=sim.closest('.task'),id=sim.dataset.sim,type=sim.dataset.type;
  const svg=task.querySelector('.task-fig svg');
  const dots=svg.querySelector('.sim-dots'),out=sim.querySelector('.sim-out'),bar=sim.querySelector('.sim-meter i'),mark=sim.querySelector('.sim-meter b');
  let N=0,H=0,P=0,drawn=0,anim=0;
  const exact=()=>params[id]?params[id].exact:sim.dataset.exact!=null?+sim.dataset.exact:null;
  const paint=(label)=>{const f=N?H/N:0,e=exact();bar.style.width=(f*100)+'%';
    if(e!=null){mark.style.display='block';mark.style.left='calc('+(e*100)+'% - 1px)';}
    out.innerHTML=(label?label+'<br>':'')+'Sukcesy: <strong>'+H+'</strong> / '+N+' → częstość <strong>'+(N?pct(f):'—')+'</strong>'+(id==='2.18'&&N?' · oba dodatnie: <strong>'+pct(P/N)+'</strong> (dokładnie 16,7%)':'')+(e!=null?' · dokładnie: <strong>'+pct(e)+'</strong>':'')+(N>=1000&&e!=null?(Math.abs(f-e)<.02?' ✓ zgadza się!':' — losuj dalej'):'');};
  const one=(show)=>{
    if(type==='geo'){const r=geo[id]();N++;if(r.hit)H++;if(r.pos)P++;
      if(drawn<2500){drawn++;r.dots.forEach(([x,y])=>dots.append(mk('circle',{cx:x.toFixed(1),cy:y.toFixed(1),r:show?4:2.1,class:(r.cls||(r.hit?'hit':'miss'))+(show&&!reduced?' pop':'')})));}
      if(r.coin&&show){svg.querySelectorAll('.coin.sim-temp').forEach(c=>c.remove());dots.append(mk('circle',{cx:r.coin[0],cy:r.coin[1],r:r.coin[2],class:'coin sim-temp pop '+(r.hit?'hit':'miss')}));}
      if(r.needle){const g=svg.querySelector('.sim-needles');if(g.childElementCount>160)g.firstChild.remove();const [a,b,c,d]=r.needle;g.append(mk('line',{x1:a,y1:b,x2:c,y2:d,class:'needle '+(r.hit?'hit':'miss')}));}
      if(r.tri){const g=svg.querySelector('.sim-tri');g.replaceChildren(mk('path',{d:'M'+r.tri.map(p=>p.join(' ')).join('L')+'Z',class:'tri '+(r.hit?'hit':'miss')}),...r.tri.map(p=>mk('circle',{cx:p[0],cy:p[1],r:4,class:'dot'})));}
      return show?(r.hit?'Trafienie ✓':'Pudło ✗'):'';}
    const r=counters[type](task,show,sim);N++;if(r.hit)H++;return show?r.label:'';
  };
  const reset=()=>{cancelAnimationFrame(anim);N=H=P=drawn=0;dots&&dots.replaceChildren();svg.querySelectorAll('.sim-needles,.sim-tri,.sim-people,.sim-buses').forEach(g=>g.replaceChildren());task.querySelectorAll('.picked,.flash').forEach(x=>x.classList.remove('picked','flash'));task.querySelectorAll('.order').forEach(x=>x.remove());paint();};
  sim.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{
    cancelAnimationFrame(anim);const n=+b.dataset.n;
    if(n===1){paint(one(true));return;}
    if(n>1000||reduced){for(let i=0;i<n;i++)one(false);paint();return;}
    let left=n;const per=Math.max(3,Math.round(n/60));
    const tick=()=>{for(let i=0;i<per&&left>0;i++,left--)one(false);paint();if(left>0)anim=requestAnimationFrame(tick);};tick();
  }));
  sim.querySelector('[data-reset]').addEventListener('click',reset);
  const w=task.querySelector('[data-widget]');if(w)w.addEventListener('param',reset);
  paint();
});
paintProgress();
})();
