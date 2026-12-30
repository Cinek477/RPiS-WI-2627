
(()=>{
const NS='http://www.w3.org/2000/svg';
const mk=(tag,props={},text)=>{const n=document.createElementNS(NS,tag);for(const k in props)n.setAttribute(k,props[k]);if(text!=null)n.textContent=text;return n;};
const pl=(x,d=3)=>Number(x).toLocaleString('pl-PL',{maximumFractionDigits:d});
const pct=(x,d=1)=>pl(x*100,d)+'%';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const tween=(ms,fn)=>new Promise(res=>{if(reduced){fn(1);res();return;}const t0=performance.now();const tick=now=>{const t=Math.min(1,(now-t0)/ms);fn(t<.5?4*t*t*t:1-(-2*t+2)**3/2);t<1?requestAnimationFrame(tick):res();};requestAnimationFrame(tick);});

/* ===== kroki, „twój wynik”, wybór ===== */
document.querySelectorAll('.task.has-methods').forEach(t=>{const tabs=[...t.querySelectorAll('[data-method]')].filter(b=>b.tagName==='BUTTON'),ms=[...t.querySelectorAll('.method')];
  tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-selected',String(x===b)));ms.forEach(m=>m.hidden=m.dataset.method!==b.dataset.method);}));});
[...document.querySelectorAll('.task:not(.has-methods), .task .method')].filter(e=>!e.closest('.z2-scope')).forEach(task=>{
  const card=task.closest('.task'),tid=card.id;
  const steps=[...task.querySelectorAll('.step')];
  const next=task.querySelector('[data-next]'),prev=task.querySelector('[data-prev]'),all=task.querySelector('[data-all]');
  const count=task.querySelector('.step-count'),answer=task.querySelector('.answer');let n=0;
  const render=()=>{steps.forEach((s,i)=>{s.hidden=i>=n;s.classList.toggle('current',i===n-1);});
    task.querySelectorAll('.task-fig [data-step]').forEach(e=>e.classList.toggle('is-hidden',Number(e.dataset.step)>n));
    answer.hidden=n<steps.length;prev.disabled=n===0;next.textContent=n===0?'Pokaż krok 1':n<steps.length?'Następny krok →':'Od początku ↺';count.textContent=n+' / '+steps.length;
    if(n===steps.length){const d=store.get('kurs-done',[]);if(!d.includes(tid)){d.push(tid);store.set('kurs-done',d);}card.classList.add('is-done');progress();}};
  next.addEventListener('click',()=>{n=n<steps.length?n+1:0;render();});
  prev.addEventListener('click',()=>{n=Math.max(0,n-1);render();});
  all.addEventListener('click',()=>{n=steps.length;render();});
  if(store.get('kurs-done',[]).includes(tid))card.classList.add('is-done');
  render();
});
function parse(str){let s=str.trim().toLowerCase().replace(/\s/g,'').replace(/,/g,'.').replace(/π/g,'pi');let per=false;if(s.endsWith('%')){per=true;s=s.slice(0,-1);}
  if(!/^[0-9.+\-*/()^pie]+$/.test(s))return NaN;s=s.replace(/\^/g,'**').replace(/(\d)(pi|e)/g,'$1*$2').replace(/pi/g,'Math.PI').replace(/(^|[^a-z.])e(?![a-z])/g,'$1Math.E');
  try{const v=Function('"use strict";return ('+s+')')();return per?v/100:v;}catch(e){return NaN;}}
[...document.querySelectorAll('form.try')].filter(e=>!e.closest('.z2-scope')).forEach(f=>{const v=+f.dataset.value,out=f.querySelector('output'),inp=f.querySelector('input');
  f.addEventListener('submit',e=>{e.preventDefault();const x=parse(inp.value);
    if(!isFinite(x)){out.className='no';out.textContent='Nie rozumiem zapisu. Wpisz np. 3/5, 0,6 albo 60%.';return;}
    const ok=Math.abs(x-v)<=Math.max(0.002,Math.abs(v)*0.01);out.className=ok?'ok':'no';
    out.textContent=ok?'✓ Zgadza się! Przejrzyj kroki, żeby wiedzieć dlaczego.':'✗ Jeszcze nie ('+pl(x,4)+'). Odsłoń pierwszy krok.';});});
[...document.querySelectorAll('div.try[data-choice]')].filter(e=>!e.closest('.z2-scope')).forEach(box=>{const out=box.querySelector('output');
  box.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{box.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    const ok=b.dataset.pick===box.dataset.choice;out.className=ok?'ok':'no';out.textContent=ok?'✓ Dobrze! Kroki pokażą rachunek.':'✗ Intuicja zawodzi — zobacz kroki.';}));});

/* ===== plan, checklisty, wyszukiwarka, quiz, postęp ===== */
document.querySelectorAll('[data-plan],[data-must]').forEach(cb=>{const key='kurs-cb-'+(cb.dataset.plan??cb.dataset.must+'-'+cb.closest('li').textContent.trim().slice(0,30));
  cb.checked=store.get(key,false);cb.closest('li').classList.toggle('checked',cb.checked);
  cb.addEventListener('change',()=>{store.set(key,cb.checked);cb.closest('li').classList.toggle('checked',cb.checked);progress();});});
const search=document.querySelector('.rec-search');
if(search)search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll('.rec tbody tr').forEach(tr=>{tr.hidden=q&&!tr.textContent.toLowerCase().includes(q);});});
let score=0,answered=0;
document.querySelectorAll('.q').forEach(q=>{const ok=+q.dataset.ok;q.querySelectorAll('[data-o]').forEach(b=>b.addEventListener('click',()=>{
  if(q.classList.contains('answered'))return;q.classList.add('answered');answered++;
  const good=+b.dataset.o===ok;if(good)score++;b.classList.add(good?'right':'wrong');q.querySelector('[data-o="'+ok+'"]').classList.add('right');q.querySelector('.q-why').hidden=false;
  document.querySelector('.quiz-score').textContent='Wynik: '+score+' / '+answered+(answered===document.querySelectorAll('.q').length?(score>=10?' — jesteś gotowy. Idź spać. 😴':score>=7?' — nieźle, popraw rozdziały z błędami.':' — wróć do rozdziałów, z których były błędy.'):'');}));});
function progress(){const all=document.querySelectorAll('[data-plan],[data-must],.prob,.z2-scope .task').length;const done=document.querySelectorAll('[data-plan]:checked,[data-must]:checked,.prob.is-done,.z2-scope .task.is-done').length;
  const bar=document.querySelector('.topbar-progress i');if(bar)bar.style.width=(100*done/all)+'%';const pt=document.querySelector('.topbar-pct');if(pt){pt.textContent=(100*done/all).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';pt.title='Postęp: '+done+' z '+all+' (plan, „musisz umieć”, zadania)';}}
progress();
{const z=document.querySelector('.z2-scope');if(z){let p=0;new MutationObserver(()=>{if(!p)p=requestAnimationFrame(()=>{p=0;progress();});}).observe(z,{subtree:true,attributes:true,attributeFilter:['class']});}}

/* ===== WIDŻET: warunek i niezależność ===== */
document.querySelectorAll('[data-w=venn]').forEach(w=>{
  const g=w.querySelector('.v-plot'),ra=w.querySelector('.v-ra'),rs=w.querySelector('.v-rs'),out=w.querySelector('.v-out'),btn=w.querySelector('.v-cond');
  const X0=20,Y0=20,W=320,H=180,bw=.4,by=.3,bh=.5;let cond=false;
  const om=mk('rect',{x:X0,y:Y0,width:W,height:H,class:'region-all'}),A=mk('rect',{y:Y0,height:H,class:'v-A'}),B=mk('rect',{y:Y0+by*H,height:bh*H,width:bw*W,class:'v-B'}),AB=mk('rect',{y:Y0+by*H,height:bh*H,class:'v-AB'});
  const shade=mk('path',{class:'v-shade','fill-rule':'evenodd'}),fr=mk('rect',{x:X0,y:Y0,width:W,height:H,class:'frame'});
  const tA=mk('text',{y:Y0+16,class:'small'},'A'),tB=mk('text',{y:Y0+by*H+16,class:'small'},'B'),tO=mk('text',{x:X0+W-6,y:Y0+H-6,class:'tiny end'},'Ω');
  g.append(om,A,B,AB,shade,fr,tA,tB,tO);
  const draw=()=>{const a=+ra.value,s=+rs.value;w.querySelector('.v-a').value=pct(a,0);w.querySelector('.v-s').value=pl(s,2);
    A.setAttribute('x',X0);A.setAttribute('width',a*W);tA.setAttribute('x',X0+6);
    B.setAttribute('x',X0+s*W);tB.setAttribute('x',X0+s*W+6);
    const ov=Math.max(0,Math.min(a,s+bw)-s);AB.setAttribute('x',X0+s*W);AB.setAttribute('width',ov*W);
    shade.setAttribute('d','M'+X0+' '+Y0+'h'+W+'v'+H+'h-'+W+'Z M'+(X0+s*W)+' '+(Y0+by*H)+'h'+bw*W+'v'+bh*H+'h-'+bw*W+'Z');
    shade.style.opacity=cond?.82:0;
    const pB=bw*bh,pAB=ov*bh,pAgB=ov/bw,indep=Math.abs(pAgB-a)<.026;
    out.innerHTML='P(A) = <strong>'+pct(a,0)+'</strong> · P(B) = '+pct(pB,0)+' · P(A∩B) = '+pct(pAB,1)+'<br>P(A | B) = P(A∩B)/P(B) = <strong>'+pct(pAgB,0)+'</strong> '+(indep?'<span class="badge good">= P(A) → NIEZALEŻNE</span>':'<span class="badge">≠ P(A) → zależne</span>')+
      (cond?'<br><em>Po zawężeniu: liczy się tylko prostokąt B. Fioletowa część to '+pct(pAgB,0)+' nowej przestrzeni.</em>':'<br><em>Przesuń B tak, żeby fioletowa część zajmowała w B tyle procent, ile A zajmuje w Ω.</em>');};
  btn.addEventListener('click',()=>{cond=!cond;btn.textContent=cond?'Wróć do całej Ω':'Wiem, że zaszło B → zawęź';draw();});
  [ra,rs].forEach(r=>r.addEventListener('input',draw));draw();
});

/* ===== WIDŻET: Bayes na 1000 osobach ===== */
document.querySelectorAll('[data-w=bayes]').forEach(w=>{
  const g=w.querySelector('.b-plot'),P=w.querySelector('.b-p'),S=w.querySelector('.b-s'),Cc=w.querySelector('.b-c'),out=w.querySelector('.b-out');let only=false;
  let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;const key=Array.from({length:1000},rand);const dots=[];for(let i=0;i<1000;i++){const c=mk('circle',{cx:14+(i%40)*9.7,cy:14+Math.floor(i/40)*9.7,r:3.7});g.append(c);dots.push(c);}
  const draw=()=>{const p=+P.value,s=+S.value,c=+Cc.value;w.querySelector('.b-po').value=pct(p,1);w.querySelector('.b-so').value=pct(s,0);w.querySelector('.b-co').value=pct(c,1);
    const nS=Math.round(1000*p),sp=Math.round(nS*s),hp=Math.round((1000-nS)*(1-c));
    // rozmieszczenie: chorzy na początku, fałszywe alarmy rozsiane równomiernie
    const healthy=[...Array(1000-nS).keys()].map(j=>j+nS).sort((a,b)=>key[a]-key[b]),fa=new Set(healthy.slice(0,hp));
    dots.forEach((d,i)=>{let cls;if(i<nS)cls=i<sp?'k-sp':'k-sn';else cls=fa.has(i)?'k-hp':'k-hn';
      d.setAttribute('class',cls+(only&&(cls==='k-sn'||cls==='k-hn')?' faded':''));});
    const pos=sp+hp,post=pos?sp/pos:0;
    out.innerHTML='Na 1000 osób: chorych <strong>'+nS+'</strong>, z nich test „+” u <strong>'+sp+'</strong>. Zdrowych '+(1000-nS)+', fałszywych alarmów <strong>'+hp+'</strong>.<br>Wszystkich „+”: '+pos+' → P(chory | +) ≈ '+sp+' / '+pos+' = <strong>'+pct(post,1)+'</strong>'+(post<.5?' — większość pozytywnych to zdrowi!':'');};
  w.querySelector('.b-only').addEventListener('click',()=>{only=true;draw();});
  w.querySelector('.b-reset').addEventListener('click',()=>{only=false;draw();});
  w.querySelectorAll('.b-preset').forEach(b=>b.addEventListener('click',()=>{P.value=b.dataset.p;S.value=b.dataset.s;Cc.value=b.dataset.c;draw();}));
  [P,S,Cc].forEach(r=>r.addEventListener('input',draw));draw();
});

/* ===== WIDŻET: kostki → zmienna losowa ===== */
document.querySelectorAll('[data-w=dice]').forEach(w=>{
  const g=w.querySelector('.d-plot'),sel=w.querySelector('.d-fn'),out=w.querySelector('.d-out');
  const fns={diff:(i,j)=>Math.abs(i-j),sum:(i,j)=>i+j,max:Math.max,min:Math.min};
  let cells=[],bars=[],poured=false,vals=[];
  const build=()=>{g.replaceChildren();cells=[];poured=false;const f=fns[sel.value];
    vals=[...new Set(Array.from({length:36},(_,k)=>f(k%6+1,Math.floor(k/6)+1)))].sort((a,b)=>a-b);
    g.append(mk('text',{x:110,y:14,class:'tiny center'},'Ω: 36 par (i, j)'));
    const slotW=180/vals.length;
    vals.forEach((v,k)=>{const x=228+k*slotW;const cnt=Array.from({length:36}).filter((_,q)=>f(q%6+1,Math.floor(q/6)+1)===v).length;
      const lab=mk('text',{x:x+slotW/2,y:244,class:'tiny center'},String(v));const pr=mk('text',{x:x+slotW/2,y:228-cnt*Math.min(16,slotW-2)-4,class:'tiny center p-lab'},cnt+'/36');pr.style.opacity=0;
      const hit=mk('rect',{x,y:20,width:slotW,height:220,class:'hitbox'});hit.addEventListener('mouseenter',()=>focus(v));hit.addEventListener('click',()=>focus(v));
      g.append(lab,pr,hit);bars.push(pr);});
    g.append(mk('line',{x1:226,x2:410,y1:230,y2:230,class:'axis'}),mk('text',{x:318,y:14,class:'tiny center'},'przegródki: wartości X'));
    const stackCount={};
    for(let j=1;j<=6;j++)for(let i=1;i<=6;i++){const v=f(i,j),k=vals.indexOf(v);stackCount[v]=(stackCount[v]||0)+1;
      const size=Math.min(16,slotW-2);
      const home={x:20+(i-1)*31,y:22+(j-1)*31,s:29},tgt={x:228+k*slotW+(slotW-size)/2,y:230-stackCount[v]*size,s:size-1};
      const grp=mk('g',{class:'d-cell'});const r=mk('rect',{x:home.x,y:home.y,width:home.s,height:home.s,rx:4,class:'cell'});const t=mk('text',{x:home.x+home.s/2,y:home.y+home.s/2+4,class:'small center'},String(v));
      grp.append(r,t);grp.addEventListener('mouseenter',()=>focus(v));g.append(grp);cells.push({grp,r,t,v,home,tgt,i,j});}
    out.textContent='Najedź na kratkę albo słupek.';};
  const place=(c,p,a)=>{c.r.setAttribute('x',p.x);c.r.setAttribute('y',p.y);c.r.setAttribute('width',p.s);c.r.setAttribute('height',p.s);c.t.setAttribute('x',p.x+p.s/2);c.t.setAttribute('y',p.y+p.s/2+4);c.t.style.opacity=a;};
  const pour=async(to)=>{poured=to;const order=cells.slice().sort((a,b)=>a.v-b.v);
    await Promise.all(order.map((c,k)=>new Promise(res=>setTimeout(()=>{const from=to?c.home:c.tgt,dst=to?c.tgt:c.home;tween(650,t=>place(c,{x:from.x+(dst.x-from.x)*t,y:from.y+(dst.y-from.y)*t,s:from.s+(dst.s-from.s)*t},to?1-t:t)).then(res);},reduced?0:k*22))));
    g.querySelectorAll('.p-lab').forEach(p=>p.style.opacity=to?1:0);
    out.innerHTML=to?'Każda kratka (szansa 1/36) wpadła do przegródki swojej wartości. Wysokość słupka = <strong>p(x)</strong>. Suma = 36/36 = 1 ✓':'Wróciliśmy do Ω.';};
  const focus=v=>{cells.forEach(c=>c.r.classList.toggle('cell-hot',c.v===v));const n=cells.filter(c=>c.v===v);
    out.innerHTML='X = <strong>'+v+'</strong>: pary '+n.map(c=>'('+c.i+','+c.j+')').join(' ')+' → p('+v+') = '+n.length+'/36 = '+pct(n.length/36,1);};
  w.querySelector('.d-go').addEventListener('click',()=>pour(true));
  w.querySelector('.d-back').addEventListener('click',()=>pour(false));
  sel.addEventListener('change',build);build();
});

/* ===== WIDŻET: gęstość ↔ dystrybuanta ===== */
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x));};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
document.querySelectorAll('[data-w=cdf]').forEach(w=>{
  const g=w.querySelector('.c-plot'),sel=w.querySelector('.c-fn'),xr=w.querySelector('.c-x'),out=w.querySelector('.c-out');
  const D={v:{lo:-.5,hi:2.5,f:x=>x>=0&&x<=1?1-x:x>1&&x<=2?x-1:0,at:[],name:'f(x) = 1 − x na [0,1], x − 1 na [1,2]'},
    exp:{lo:-.5,hi:5,f:x=>x>=0?Math.exp(-x):0,at:[],name:'Exp(1): f = e^{−x}'},
    norm:{lo:-3.5,hi:3.5,f:x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),at:[],name:'N(0,1)'},
    lap:{lo:-5,hi:5,f:x=>.5*Math.exp(-Math.abs(x)),at:[],name:'Laplace: ½e^{−|x|}'},
    mix:{lo:-.5,hi:4.5,f:x=>x>=0&&x<=4?1/16:0,at:[[1,.5],[2,.25]],name:'część ciągła 1/16 na [0,4] + atomy w 1 i 2'},
    disc:{lo:-.5,hi:5.5,f:()=>0,at:[[0,6/36],[1,10/36],[2,8/36],[3,6/36],[4,4/36],[5,2/36]],name:'|i − j| z dwóch kostek'}};
  const L=40,R=405,T1=15,B1=135,T2=165,B2=285;let d,grid,Fv,maxf;
  const X=x=>L+(x-d.lo)/(d.hi-d.lo)*(R-L);
  const setup=()=>{d=D[sel.value];const N=800;grid=[];Fv=[];let acc=0;maxf=0;
    for(let i=0;i<=N;i++){const x=d.lo+(d.hi-d.lo)*i/N;grid.push(x);if(i){const h=(d.hi-d.lo)/N;acc+=(d.f(x)+d.f(x-h))/2*h;}Fv.push(acc);maxf=Math.max(maxf,d.f(x));}
    if(!maxf)maxf=.5;draw();};
  const F=x=>{let i=Math.round((x-d.lo)/(d.hi-d.lo)*(grid.length-1));i=Math.max(0,Math.min(grid.length-1,i));return Fv[i]+d.at.filter(([a])=>a<=x+1e-9).reduce((s,[,p])=>s+p,0);};
  const draw=()=>{const x=d.lo+(+xr.value)*(d.hi-d.lo);w.querySelector('.c-xo').value=pl(x,2);
    const Y1=v=>B1-v/(maxf*1.15)*(B1-T1),Y2=v=>B2-v*(B2-T2);g.replaceChildren();
    g.append(mk('text',{x:L,y:T1-3,class:'tiny'},'gęstość / masa'),mk('text',{x:L,y:T2-4,class:'tiny'},'dystrybuanta F(x) = P(X ≤ x)'),mk('line',{x1:L,x2:R,y1:B1,y2:B1,class:'axis'}),mk('line',{x1:L,x2:R,y1:B2,y2:B2,class:'axis'}),
      mk('line',{x1:L,x2:R,y1:Y2(1),y2:Y2(1),class:'guide'}),mk('text',{x:L-4,y:Y2(1)+4,class:'tick end'},'1'),mk('text',{x:L-4,y:B2+4,class:'tick end'},'0'));
    if(maxf&&sel.value!=='disc'){let area='M'+X(d.lo)+' '+B1,curve='';grid.forEach((gx,i)=>{curve+=(i?'L':'M')+X(gx).toFixed(1)+' '+Y1(d.f(gx)).toFixed(1);if(gx<=x)area+='L'+X(gx).toFixed(1)+' '+Y1(d.f(gx)).toFixed(1);});
      area+='L'+X(Math.min(x,d.hi))+' '+B1+'Z';g.append(mk('path',{d:area,class:'region-good'}),mk('path',{d:curve,class:'curve'}));}
    d.at.forEach(([a,p])=>{const on=a<=x+1e-9;g.append(mk('line',{x1:X(a),x2:X(a),y1:B1,y2:T1+8,class:'atom'+(on?' on':'')}),mk('circle',{cx:X(a),cy:T1+8,r:4,class:'atom-dot'+(on?' on':'')}),mk('text',{x:X(a)+6,y:T1+12,class:'tiny'},'P='+pl(p,3)));});
    let cp='';const N=grid.length;for(let i=0;i<N;i++){const gx=grid[i];cp+=(i?'L':'M')+X(gx).toFixed(1)+' '+Y2(F(gx)).toFixed(1);}
    g.append(mk('path',{d:cp,class:'curve cdf-line'}));
    const fx=F(x);g.append(mk('line',{x1:X(x),x2:X(x),y1:T1,y2:B2,class:'threshold-line'}),mk('circle',{cx:X(x),cy:Y2(fx),r:5.5,class:'cdf-dot'}),mk('text',{x:Math.min(X(x)+8,R-60),y:Y2(fx)-8,class:'small accent'},'F = '+pl(fx,3)));
    for(let t=Math.ceil(d.lo);t<=d.hi;t++)g.append(mk('text',{x:X(t),y:B2+14,class:'tick center'},String(t)));
    const atomsIn=d.at.filter(([a])=>a<=x+1e-9);
    out.innerHTML='<strong>'+d.name+'</strong><br>F('+pl(x,2)+') = '+(sel.value==='disc'?'suma słupków ≤ x':'zielone pole')+(atomsIn.length&&sel.value!=='disc'?' + atomy '+atomsIn.map(a=>pl(a[1],3)).join(' + '):'')+' = <strong>'+pl(fx,3)+'</strong>'+(d.at.length?'. Na atomie F robi <em>skok</em> o jego masę.':'. Tam, gdzie gęstość jest duża, F rośnie najszybciej.');};
  w.querySelector('.c-play').addEventListener('click',()=>tween(3500,t=>{xr.value=t;draw();}));
  xr.addEventListener('input',draw);sel.addEventListener('change',setup);setup();
});

/* ===== WIDŻET: huśtawka (E, Var, mediana) ===== */
document.querySelectorAll('[data-w=balance]').forEach(w=>{
  const g=w.querySelector('.bl-plot'),sel=w.querySelector('.bl-fn'),fr=w.querySelector('.bl-x'),out=w.querySelector('.bl-out'),med=w.querySelector('.bl-med'),vr=w.querySelector('.bl-var');
  const P={diff:[[0,1,2,3,4,5],[6,10,8,6,4,2].map(x=>x/36)],die:[[1,2,3,4,5,6],Array(6).fill(1/6)],skew:[[0,1,2,5,10],[.5,.25,.15,.07,.03]],two:[[1,9],[.5,.5]]};
  const X=v=>30+v*36,BY=170;
  const draw=()=>{const [xs,ps]=P[sel.value],f=+fr.value;w.querySelector('.bl-xo').value=pl(f,2);
    const E=xs.reduce((s,x,i)=>s+x*ps[i],0),E2=xs.reduce((s,x,i)=>s+x*x*ps[i],0),V=E2-E*E,torque=xs.reduce((s,x,i)=>s+(x-f)*ps[i],0);
    const ang=Math.max(-14,Math.min(14,torque*9));g.replaceChildren();
    const beam=mk('g',{transform:'rotate('+ang.toFixed(2)+' '+X(f)+' '+BY+')'});
    beam.append(mk('rect',{x:X(0)-10,y:BY-4,width:X(10)-X(0)+20,height:6,rx:3,class:'beam'}));
    xs.forEach((x,i)=>{const h=ps[i]*360;beam.append(mk('rect',{x:X(x)-11,y:BY-4-h,width:22,height:h,rx:3,class:'bl-bar'}),mk('text',{x:X(x),y:BY-8-h,class:'tiny center'},pl(ps[i],3)));});
    if(med.checked){const q=p=>{let c=0;for(let i=0;i<xs.length;i++){c+=ps[i];if(c>=p-1e-12)return xs[i];}};[[.25,'Q1'],[.5,'Me'],[.75,'Q3']].forEach(([p,l])=>beam.append(mk('line',{x1:X(q(p)),x2:X(q(p)),y1:BY-150,y2:BY,class:'med-line'}),mk('text',{x:X(q(p)),y:BY-154,class:'tiny center accent'},l)));}
    if(vr.checked){const s=Math.sqrt(V);beam.append(mk('rect',{x:X(E-s),y:BY+8,width:X(E+s)-X(E-s),height:10,rx:4,class:'sd-band'}),mk('text',{x:X(E+s)+6,y:BY+17,class:'tiny'},'μ ± σ, σ = '+pl(s,2)));}
    g.append(beam);
    g.append(mk('path',{d:'M'+X(f)+' '+(BY+3)+' l-14 26 h28 Z',class:'fulcrum'}),mk('line',{x1:10,x2:410,y1:BY+29,y2:BY+29,class:'axis'}));
    for(let t=0;t<=10;t++)g.append(mk('text',{x:X(t),y:BY+44,class:'tick center'},String(t)));
    const bal=Math.abs(torque)<.03;
    out.innerHTML=(bal?'<span class="badge good">Równowaga!</span> Podpora stoi w E X = <strong>'+pl(E,3)+'</strong>.':'Moment siły Σ (x − podpora)·p(x) = '+pl(torque,3)+' → huśtawka przechyla się '+(torque>0?'w prawo':'w lewo')+'. Szukaj punktu, gdzie moment = 0.')+
      '<br>E X = '+pl(E,3)+' · E X² = '+pl(E2,3)+' · Var X = E X² − (E X)² = <strong>'+pl(V,3)+'</strong>';};
  w.querySelector('.bl-find').addEventListener('click',()=>{const [xs,ps]=P[sel.value],E=xs.reduce((s,x,i)=>s+x*ps[i],0),f0=+fr.value;tween(1200,t=>{fr.value=f0+(E-f0)*t;draw();});});
  [fr,med,vr].forEach(e=>e.addEventListener('input',draw));sel.addEventListener('change',()=>{fr.value=1;draw();});draw();
});

/* ===== WIDŻET: eksplorator rozkładów ===== */
document.querySelectorAll('[data-w=explorer]').forEach(w=>{
  const g=w.querySelector('.ex-plot'),tabs=w.querySelector('.ex-tabs'),pr=w.querySelector('.ex-params'),kr=w.querySelector('.ex-k'),info=w.querySelector('.ex-info'),pois=w.querySelector('.ex-pois');
  const lf=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s;};
  const lgam=z=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18];let x=z,y=z,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const v of c)s+=v/++y;return -t+Math.log(2.5066282746310005*s/x);};
  const DIST={
    bin:{name:'Bin(n, θ)',disc:1,ps:[['n',1,40,1,10],['θ',.01,.99,.01,.3]],pmf:(k,[n,t])=>k>n?0:Math.exp(lf(n)-lf(k)-lf(n-k)+k*Math.log(t)+(n-k)*Math.log(1-t)),dom:([n])=>[0,n],E:([n,t])=>n*t,V:([n,t])=>n*t*(1-t),when:'Liczba sukcesów w n niezależnych próbach. „Ile trafionych na 10 strzałów”.'},
    geom:{name:'Geom(θ)',disc:1,ps:[['θ',.05,.95,.01,.25]],pmf:(k,[t])=>k<1?0:Math.pow(1-t,k-1)*t,dom:([t])=>[1,Math.max(6,Math.ceil(Math.log(.005)/Math.log(1-t)))],E:([t])=>1/t,V:([t])=>(1-t)/t/t,when:'Numer próby z pierwszym sukcesem. „Za którym razem zdasz”. Brak pamięci.'},
    pois:{name:'Pois(λ)',disc:1,ps:[['λ',.2,15,.1,3]],pmf:(k,[l])=>Math.exp(-l+k*Math.log(l)-lf(k)),dom:([l])=>[0,Math.ceil(l+4*Math.sqrt(l)+4)],E:([l])=>l,V:([l])=>l,when:'Liczba zdarzeń w okresie przy stałej intensywności. E = Var = λ.'},
    unif:{name:'U(a, b)',ps:[['a',-3,3,.1,0],['b',-2,6,.1,2]],pdf:(x,[a,b])=>b>a&&x>=a&&x<=b?1/(b-a):0,dom:([a,b])=>[Math.min(a,b)-1,Math.max(a,b)+1],E:([a,b])=>(a+b)/2,V:([a,b])=>(b-a)**2/12,when:'Każdy punkt odcinka równie możliwy. Przyjście „w losowej chwili”.'},
    exp:{name:'Exp(λ)',ps:[['λ',.2,4,.05,1]],pdf:(x,[l])=>x<0?0:l*Math.exp(-l*x),cdf:(x,[l])=>x<0?0:1-Math.exp(-l*x),dom:([l])=>[-.3,5/l],E:([l])=>1/l,V:([l])=>1/l/l,when:'Czas oczekiwania. P(X > s+t | X > s) = P(X > t) — autobus „nie pamięta”, ile już czekasz.'},
    norm:{name:'N(μ, σ)',ps:[['μ',-3,3,.1,0],['σ',.3,3,.05,1]],pdf:(x,[m,s])=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI)),cdf:(x,[m,s])=>Phi((x-m)/s),dom:([m,s])=>[m-4*s,m+4*s],E:([m])=>m,V:([,s])=>s*s,when:'Suma wielu drobnych wpływów. Reguła 68–95–99,7: μ±σ, μ±2σ, μ±3σ.'},
    gamma:{name:'Gamma(s, r)',ps:[['s',.5,10,.1,2],['r',.2,4,.05,1]],pdf:(x,[s,r])=>x<=0?0:Math.exp(s*Math.log(r)+(s-1)*Math.log(x)-r*x-lgam(s)),dom:([s,r])=>[0,(s+5*Math.sqrt(s)+2)/r],E:([s,r])=>s/r,V:([s,r])=>s/r/r,when:'Czas do s-tego zdarzenia. Gamma(1, r) = Exp(r). Parametry z E i Var: r = E/Var, s = E·r.'}};
  let cur='bin',vals={};
  Object.entries(DIST).forEach(([k,d])=>{const b=document.createElement('button');b.type='button';b.textContent=d.name;b.dataset.k=k;b.setAttribute('role','tab');b.addEventListener('click',()=>{cur=k;setup();});tabs.append(b);});
  const setup=()=>{const d=DIST[cur];tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.k===cur)));pr.replaceChildren();
    vals[cur]=vals[cur]||d.ps.map(p=>p[4]);
    d.ps.forEach(([n,lo,hi,st],i)=>{const l=document.createElement('label');l.className='widget-row';l.innerHTML=n+' <output>'+pl(vals[cur][i],2)+'</output>';const r=document.createElement('input');r.type='range';r.min=lo;r.max=hi;r.step=st;r.value=vals[cur][i];
      r.addEventListener('input',()=>{vals[cur][i]=+r.value;l.querySelector('output').value=pl(+r.value,2);draw();});l.append(r);pr.append(l);});
    w.querySelector('.ex-pois-wrap').hidden=cur!=='bin';draw();};
  const draw=()=>{const d=DIST[cur],p=vals[cur];let [lo,hi]=d.dom(p);g.replaceChildren();const L=40,R=405,T=15,B=215;
    kr.min=lo;kr.max=hi;kr.step=d.disc?1:(hi-lo)/200;if(+kr.value<lo||+kr.value>hi)kr.value=d.disc?Math.round((lo+hi)/3):(lo+hi)/2;const k=+kr.value;
    const X=x=>L+(x-lo)/(hi-lo+(d.disc?1:0))*(R-L);let cdfK=0;
    if(d.disc){const ks=[];for(let i=Math.ceil(lo);i<=hi;i++)ks.push(i);const ys=ks.map(i=>d.pmf(i,p)),m=Math.max(...ys)*1.12;const bw=Math.max(2,(R-L)/(hi-lo+1)*.72);
      ks.forEach((i,j)=>{const h=ys[j]/m*(B-T);if(i<=k)cdfK+=ys[j];g.append(mk('rect',{x:X(i)+((R-L)/(hi-lo+1)-bw)/2,y:B-h,width:bw,height:h,class:i<=k?'ex-in':'ex-out'}));});
      if(cur==='bin'&&pois.checked){const lam=p[0]*p[1];let path='';ks.forEach((i,j)=>{const y=B-Math.exp(-lam+i*Math.log(lam)-lf(i))/m*(B-T);path+=(j?'L':'M')+(X(i)+(R-L)/(hi-lo+1)/2).toFixed(1)+' '+y.toFixed(1);});g.append(mk('path',{d:path,class:'pois-line'}));}
      const every=Math.ceil(ks.length/14);ks.forEach((i,j)=>{if(j%every===0)g.append(mk('text',{x:X(i)+(R-L)/(hi-lo+1)/2,y:B+14,class:'tick center'},String(i)));});}
    else{const N=300,xs=Array.from({length:N+1},(_,i)=>lo+(hi-lo)*i/N),ys=xs.map(x=>d.pdf(x,p)),m=Math.max(...ys.filter(isFinite))*1.12||1;let c='',a='M'+X(lo)+' '+B;
      xs.forEach((x,i)=>{const y=B-Math.min(ys[i],m)/m*(B-T);c+=(i?'L':'M')+X(x).toFixed(1)+' '+y.toFixed(1);if(x<=k)a+='L'+X(x).toFixed(1)+' '+y.toFixed(1);});
      a+='L'+X(Math.min(k,hi))+' '+B+'Z';g.append(mk('path',{d:a,class:'ex-area'}),mk('path',{d:c,class:'curve'}));
      cdfK=d.cdf?d.cdf(k,p):(()=>{let s=0;const h=(k-lo)/400;for(let i=0;i<400;i++)s+=d.pdf(lo+(i+.5)*h,p)*h;return Math.max(0,s);})();
      const step=(hi-lo)/6;for(let i=0;i<=6;i++)g.append(mk('text',{x:X(lo+i*step),y:B+14,class:'tick center'},pl(lo+i*step,1)));}
    g.append(mk('line',{x1:L,x2:R,y1:B,y2:B,class:'axis'}));
    const E=d.E(p),V=d.V(p);const ex=X(E)+(d.disc?(R-L)/(hi-lo+1)/2:0);
    g.append(mk('line',{x1:ex,x2:ex,y1:T,y2:B,class:'mean-line'}),mk('text',{x:ex+4,y:T+10,class:'tiny accent'},'E = '+pl(E,2)));
    w.querySelector('.ex-ko').value=pl(k,2)+' → '+pl(cdfK,4);
    info.innerHTML='<p><strong>'+d.name+'</strong>: '+d.when+'</p><p>E X = <strong>'+pl(E,3)+'</strong> · Var X = <strong>'+pl(V,3)+'</strong> · σ = '+pl(Math.sqrt(V),3)+' · P(X ≤ '+pl(k,2)+') = <strong>'+pl(cdfK,4)+'</strong></p>';};
  kr.addEventListener('input',draw);pois.addEventListener('change',draw);setup();
});

/* ===== WIDŻET: transformacja Y = g(X) ===== */
document.querySelectorAll('[data-w=transform]').forEach(w=>{
  const g=w.querySelector('.t-plot'),sel=w.querySelector('.t-fn'),out=w.querySelector('.t-out');
  const FN={lin:{g:x=>2*x+1,lo:0,hi:3.2,pdf:y=>y>=1&&y<=3?.5:0,txt:'Liniowa: rozkład jednostajny przesuwa się i rozciąga. f_Y = ½ na (1, 3).'},
    sq:{g:x=>x*x,lo:0,hi:1,pdf:y=>y>0?1/(2*Math.sqrt(y)):0,txt:'X²: małe x ściskają się blisko 0 → gęstość f_Y(y) = 1/(2√y) wybucha przy 0.'},
    cube:{g:x=>x**3,lo:0,hi:1,pdf:y=>y>0?1/(3*Math.cbrt(y*y)):0,txt:'X³: jeszcze mocniejsze ściskanie przy 0. f_V(v) = 1/(3v^{2/3}) (zad. 9.4 dla a = 1).'},
    log:{g:x=>-Math.log(Math.max(x,1e-9)),lo:0,hi:5,pdf:y=>Math.exp(-y),txt:'−ln X ~ Exp(1): metoda dystrybuanty P(−ln X ≤ y) = P(X ≥ e^{−y}) = 1 − e^{−y}.'},
    min:{g:x=>Math.min(x,.7),lo:0,hi:1,pdf:y=>y<.7?1:0,atom:.7,txt:'min(X, 0,7): wszystkie x > 0,7 lądują w JEDNYM punkcie → atom o masie 0,3. Rozkład nie jest ciągły (jak bateria w 9.11).'}};
  const L=60,W=200,T=20,H=200,HX=285,HW=120,NB=25;let fn,counts,N,parts=[],raf=0;
  const X=x=>L+x*W,Y=y=>T+H-(y-fn.lo)/(fn.hi-fn.lo)*H;
  const hist=mk('g'),dotsG=mk('g'),expG=mk('path',{class:'pois-line'});
  const setup=()=>{fn=FN[sel.value];counts=Array(NB).fill(0);N=0;parts=[];cancelAnimationFrame(raf);raf=0;g.replaceChildren();
    let c='';for(let i=0;i<=200;i++){const x=i/200;c+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(Math.min(fn.hi,Math.max(fn.lo,fn.g(x)))).toFixed(1);}
    g.append(mk('rect',{x:L,y:T,width:W,height:H,class:'region-all'}),mk('path',{d:c,class:'curve'}),mk('rect',{x:L,y:T,width:W,height:H,class:'frame'}),
      mk('text',{x:L+W/2,y:T+H+30,class:'axis-label center'},'X ~ U(0, 1)'),mk('text',{x:L-34,y:T+H/2,class:'axis-label center',transform:'rotate(-90 '+(L-34)+' '+(T+H/2)+')'},'Y = g(X)'),
      mk('text',{x:HX+HW/2,y:T-6,class:'tiny center'},'histogram Y'),mk('line',{x1:HX,x2:HX,y1:T,y2:T+H,class:'axis'}),hist,expG,dotsG);
    [0,.5,1].forEach(v=>g.append(mk('text',{x:X(v),y:T+H+14,class:'tick center'},pl(v,1))));
    [fn.lo,(fn.lo+fn.hi)/2,fn.hi].forEach(v=>g.append(mk('text',{x:L-5,y:Y(v)+4,class:'tick end'},pl(v,1))));
    drawHist();out.textContent=fn.txt;};
  const drawHist=()=>{hist.replaceChildren();const m=Math.max(1,...counts),bh=H/NB;
    counts.forEach((c,i)=>{if(c)hist.append(mk('rect',{x:HX,y:T+H-(i+1)*bh+.5,width:c/m*HW,height:bh-1,class:'ex-in'}));});
    if(N>40){let d='';for(let i=0;i<NB;i++){const y0=fn.lo+(fn.hi-fn.lo)*i/NB,y1=y0+(fn.hi-fn.lo)/NB;let e=0;for(let j=0;j<10;j++){const y=y0+(j+.5)*(y1-y0)/10;e+=fn.pdf(y)*(y1-y0)/10;}
        if(fn.atom&&fn.atom>=y0&&fn.atom<y1)e+=1-fn.atom;d+=(i?'L':'M')+(HX+Math.min(HW*1.05,e*N/m*HW)).toFixed(1)+' '+(T+H-(i+.5)*bh).toFixed(1);}expG.setAttribute('d',d);}else expG.setAttribute('d','');};
  const launch=n=>{const now=performance.now();for(let i=0;i<n;i++){const x=Math.random(),y=Math.min(fn.hi,Math.max(fn.lo,fn.g(x)));const c=mk('circle',{r:2.6,class:'t-dot'});dotsG.append(c);parts.push({x,y,c,t0:now+i*(n>1?9:0)});}if(!raf)raf=requestAnimationFrame(loop);};
  const loop=now=>{parts=parts.filter(p=>{const t=(now-p.t0)/900;if(t<0){p.c.style.opacity=0;return true;}p.c.style.opacity=1;
      let cx,cy;if(t<.45){cx=X(p.x);cy=T+H+8-(T+H+8-Y(p.y))*(t/.45);}else if(t<1){cx=X(p.x)+(HX-X(p.x))*((t-.45)/.55);cy=Y(p.y);}else{const b=Math.min(NB-1,Math.floor((p.y-fn.lo)/(fn.hi-fn.lo)*NB));counts[b]++;N++;p.c.remove();return false;}
      p.c.setAttribute('cx',cx.toFixed(1));p.c.setAttribute('cy',cy.toFixed(1));return true;});
    drawHist();raf=parts.length?requestAnimationFrame(loop):0;if(!parts.length)out.textContent=fn.txt+' (punktów: '+N+'; pomarańczowa linia = teoretyczna gęstość)';};
  w.querySelector('.t-go').addEventListener('click',()=>launch(400));
  w.querySelector('.t-one').addEventListener('click',()=>launch(1));
  w.querySelector('.t-clr').addEventListener('click',setup);sel.addEventListener('change',setup);setup();
});

/* ===== pasek: aktywny rozdział ===== */
const links=[...document.querySelectorAll('.topbar a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main > section[id]').forEach(s=>io.observe(s));
})();

{const b=document.querySelector('.pj-all');if(b)b.addEventListener('click',()=>{const ds=[...document.querySelectorAll('.pj')],open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);b.textContent=open?'Zwiń wszystkie':'Rozwiń wszystkie';});}
