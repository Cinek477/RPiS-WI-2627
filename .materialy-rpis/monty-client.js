
/* ===== WIDŻETY: paradoks Monty’ego Halla ===== */
(()=>{
const NS='http://www.w3.org/2000/svg';
const mk=(t,p={},x)=>{const n=document.createElementNS(NS,t);for(const k in p)n.setAttribute(k,p[k]);if(x!=null)n.textContent=x;return n;};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms));
const pct=x=>(x*100).toLocaleString('pl-PL',{maximumFractionDigits:1})+'%';
const L='ABC',PA=3/5,PC=3/13;

document.querySelectorAll('[data-w=monty]').forEach(w=>{
  const blinkMode=w.dataset.blink==='1';
  /* ---------- gra ---------- */
  const svg=w.querySelector('.m-game'),say=w.querySelector('.m-say'),btns=w.querySelector('.m-choice'),again=w.querySelector('.m-again');
  const stepDots=[...w.querySelectorAll('.m-steps li')];
  let car,pick,opened,phase,doors=[],face=null,blinked=false;
  const build=()=>{svg.replaceChildren();doors=[];
    svg.append(mk('rect',{x:0,y:0,width:420,height:240,class:'m-stage'}));
    if(blinkMode){face=mk('text',{x:210,y:24,class:'m-face'},'😐');svg.append(face);}
    for(let i=0;i<3;i++){const x=30+i*130;const g=mk('g',{class:'m-door',tabindex:0,role:'button','aria-label':'Bramka '+L[i]});
      const frame=mk('rect',{x:x-4,y:36,width:108,height:158,rx:8,class:'m-frame'}),prize=mk('text',{x:x+50,y:128,class:'m-prize'},'');
      const panel=mk('g',{class:'m-panel'});panel.append(mk('rect',{x,y:40,width:100,height:150,rx:6,class:'m-wood'}),mk('circle',{cx:x+84,cy:118,r:5,class:'m-knob'}),mk('text',{x:x+50,y:126,class:'m-letter'},L[i]));
      panel.style.transformOrigin=x+'px 115px';
      const tag=mk('text',{x:x+50,y:218,class:'m-tag'},''),ring=mk('rect',{x:x-8,y:32,width:116,height:166,rx:10,class:'m-ring'});
      g.append(ring,frame,prize,panel,tag);svg.append(g);doors.push({g,panel,prize,tag,ring});
      g.addEventListener('click',()=>choose(i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(i);}});}};
  const setStep=n=>stepDots.forEach((d,i)=>{d.classList.toggle('on',i===n);d.classList.toggle('done',i<n);});
  const open=i=>{doors[i].prize.textContent=i===car?'🚗':'🐐';doors[i].panel.classList.add('open');};
  const reset=()=>{build();car=Math.floor(Math.random()*3);pick=null;opened=null;phase=0;blinked=false;btns.hidden=true;again.hidden=true;setStep(0);
    say.innerHTML='<strong>Krok 1.</strong> Za jedną z trzech bramek stoi samochód, za dwiema kozy. Kliknij bramkę, którą wybierasz. <em>Na razie masz 1/3 szansy — po prostu zgadujesz.</em>';};
  async function choose(i){if(phase!==0)return;phase=1;pick=i;doors[i].ring.classList.add('picked');doors[i].tag.textContent='Twój wybór';setStep(1);
    say.innerHTML='<strong>Krok 2.</strong> Wybrałeś <b>'+L[i]+'</b>. Szansa, że auto jest za nią: <b>1/3</b>. Że jest za którąś z dwóch pozostałych: <b>2/3</b>.';
    await wait(1800);
    const cand=[0,1,2].filter(k=>k!==pick&&k!==car);opened=cand[Math.floor(Math.random()*cand.length)];
    say.innerHTML='<strong>Krok 3.</strong> Prowadzący <b>wie</b>, gdzie jest auto. Z dwóch bramek, których nie wybrałeś, otwiera taką, za którą jest koza'+(cand.length===2?' (obie są puste, więc losuje)':' (miał tylko jedną możliwość — za drugą stoi auto!)')+'…';
    await wait(1300);open(opened);doors[opened].tag.textContent='Monty otworzył';doors[opened].g.classList.add('dim');
    const other=[0,1,2].find(k=>k!==pick&&k!==opened);await wait(900);
    let stay=1/3;
    if(blinkMode){setStep(2);blinked=Math.random()<(pick===car?PA:PC);
      say.innerHTML='<strong>Krok 4.</strong> Patrz na Montyego…';await wait(900);
      face.textContent=blinked?'😉':'😐';face.classList.add(blinked?'wink':'still');
      const wA=(1/3)*(1/2)*(blinked?PA:1-PA),wC=(1/3)*1*(blinked?PC:1-PC);stay=wA/(wA+wC);
      say.innerHTML='<strong>Krok 4.</strong> Monty <b>'+(blinked?'mrugnął 😉':'nie mrugnął 😐')+'</b>. To nowa informacja! Mruga częściej (3/5), gdy wskazałeś auto, niż gdy wskazałeś kozę (3/13). '+
        'Bayes dla tej sytuacji: zostając wygrywasz z szansą <b>'+pct(stay)+'</b>, zmieniając — <b>'+pct(1-stay)+'</b>. '+(blinked?'Mrugnięcie przechyla szalę: tym razem <b>lepiej zostać</b>!':'Brak mrugnięcia jeszcze mocniej wskazuje, że trafiłeś w kozę — <b>zmieniaj</b>.');
      await wait(2600);}
    setStep(blinkMode?3:2);phase=2;
    if(!blinkMode)say.innerHTML='<strong>Krok 4.</strong> Za <b>'+L[opened]+'</b> jest koza. Całe <b>2/3</b>, które przypadało na dwie niewybrane bramki, „przelewa się” teraz na jedyną zamkniętą z nich: <b>'+L[other]+'</b>. Zostajesz przy '+L[pick]+' (1/3) czy zmieniasz na '+L[other]+' (2/3)?';
    btns.hidden=false;btns.querySelector('[data-a=stay]').textContent='Zostaję przy '+L[pick]+' ('+pct(stay)+')';btns.querySelector('[data-a=switch]').textContent='Zmieniam na '+L[other]+' ('+pct(1-stay)+')';}
  async function decide(sw){if(phase!==2)return;phase=3;btns.hidden=true;const other=[0,1,2].find(k=>k!==pick&&k!==opened),final=sw?other:pick;
    if(sw){doors[pick].ring.classList.remove('picked');doors[pick].tag.textContent='';doors[other].ring.classList.add('picked');doors[other].tag.textContent='Nowy wybór';}
    await wait(500);setStep(blinkMode?4:3);[0,1,2].forEach(k=>{if(k!==opened)open(k);});const win=final===car;
    doors[final].ring.classList.add(win?'win':'lose');
    if(!blinkMode||blinked){stats[sw?'sw':'st'].n++;if(win)stats[sw?'sw':'st'].w++;drawStats();}
    const why=pick===car?'na początku trafiłeś w auto':'na początku trafiłeś w kozę';
    say.innerHTML='<strong>Krok '+(blinkMode?6:5)+'.</strong> '+(win?'🎉 <b>Wygrałeś samochód!</b> ':'🐐 <b>Koza.</b> ')+'Tym razem '+why+', więc '+(pick===car?'wygrywało „zostaję”':'wygrywało „zmieniam”')+'. '+
      (blinkMode?(blinked?'Wśród gier z mrugnięciem „zostaję” wygrywa w ok. 56,5% (13/23).':'Ta gra była bez mrugnięcia — w statystyce niżej liczymy tylko gry z mrugnięciem, jak w treści zadania.'):'W długiej serii: „zmieniam” wygrywa w 2/3 gier, „zostaję” w 1/3.')+' <em>Zagraj jeszcze raz albo puść symulację.</em>';
    again.hidden=false;}
  btns.querySelector('[data-a=stay]').addEventListener('click',()=>decide(false));
  btns.querySelector('[data-a=switch]').addEventListener('click',()=>decide(true));
  again.addEventListener('click',reset);

  /* ---------- statystyki ---------- */
  const stats={st:{n:0,w:0},sw:{n:0,w:0}},sb=w.querySelector('.m-stats');
  function drawStats(){['st','sw'].forEach(k=>{const s=stats[k],row=sb.querySelector('[data-k='+k+']'),f=s.n?s.w/s.n:0;
    row.querySelector('i').style.width=(f*100)+'%';row.querySelector('.m-num').textContent=s.n?s.w+' / '+s.n+' = '+pct(f):'—';});}
  const play=()=>{const c=Math.floor(Math.random()*3),p=Math.floor(Math.random()*3);
    if(blinkMode&&!(Math.random()<(p===c?PA:PC)))return;
    stats.st.n++;stats.sw.n++;if(c===p)stats.st.w++;else stats.sw.w++;};
  w.querySelectorAll('[data-sim]').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.sim;let left=n;
    const tick=()=>{const per=Math.max(5,n/60);for(let i=0;i<per&&left>0;i++,left--)play();drawStats();if(left>0)reduced?tick():requestAnimationFrame(tick);};tick();}));
  w.querySelector('[data-reset]').addEventListener('click',()=>{stats.st={n:0,w:0};stats.sw={n:0,w:0};drawStats();});

  /* ---------- trzy światy (tylko pełny widżet) ---------- */
  const sc=w.querySelector('.m-scen');
  if(sc){const scSay=w.querySelector('.m-scen-say');let scStep=0;
    const scText=['Wybierasz <b>A</b>. Nie wiesz, gdzie jest auto, więc są <b>3 równie prawdopodobne</b> światy — każdy z szansą 1/3.',
      'Świat 1: auto za <b>A</b>. Monty otwiera B albo C (obojętnie). Zostając — <b>wygrywasz</b>. Zmieniając — przegrywasz.',
      'Świat 2: auto za <b>B</b>. Monty MUSI otworzyć C. Zostając — przegrywasz. Zmieniając na B — <b>wygrywasz</b>.',
      'Świat 3: auto za <b>C</b>. Monty MUSI otworzyć B. Zostając — przegrywasz. Zmieniając na C — <b>wygrywasz</b>.',
      'Podsumowanie: „zostaję” wygrywa w <b>1 z 3</b> światów, „zmieniam” w <b>2 z 3</b>. Monty nie losuje — jego wybór niesie informację. To dokładnie wzór Bayesa z zadania 4.6.'];
    const rows=[...sc.querySelectorAll('tbody tr')];
    const render=()=>{rows.forEach((r,i)=>{r.classList.toggle('shown',scStep>i);r.classList.toggle('now',scStep===i+1);});sc.querySelector('tfoot').classList.toggle('shown',scStep>=4);scSay.innerHTML=scText[scStep];w.querySelector('[data-sc=next]').textContent=scStep<4?'Następny świat →':'Od początku ↺';};
    w.querySelector('[data-sc=next]').addEventListener('click',()=>{scStep=scStep<4?scStep+1:0;render();});render();}

  /* ---------- 100 bramek (tylko pełny widżet) ---------- */
  const big=w.querySelector('.m-big');
  if(big){const nIn=w.querySelector('.m-n'),bigSay=w.querySelector('.m-big-say');
    async function runBig(){const n=+nIn.value;big.replaceChildren();const cols=Math.min(20,n),size=Math.min(36,380/cols-4),rows=Math.ceil(n/cols);
      big.setAttribute('viewBox','0 0 400 '+(rows*(size+4)+10));const car=Math.floor(Math.random()*n),pick=0,cells=[];
      for(let i=0;i<n;i++){const x=10+(i%cols)*(size+4),y=6+Math.floor(i/cols)*(size+4);const r=mk('rect',{x,y,width:size,height:size,rx:4,class:'b-door'+(i===pick?' b-pick':'')}),t=mk('text',{x:x+size/2,y:y+size*.68,class:'b-txt','font-size':size*.5},'');big.append(r,t);cells.push([r,t]);}
      bigSay.innerHTML='Wybierasz bramkę nr 1 (pomarańczowa). Szansa trafienia: <b>1/'+n+'</b>. Pozostałe '+(n-1)+' bramek razem: <b>'+(n-1)+'/'+n+'</b>.';
      const keep=car===pick?1+Math.floor(Math.random()*(n-1)):car;await wait(1500);
      bigSay.innerHTML='Monty, który wie, gdzie jest auto, otwiera <b>'+(n-2)+'</b> pustych bramek — wszystkie poza twoją i jedną inną…';
      const toOpen=[...Array(n).keys()].filter(i=>i!==pick&&i!==keep),delay=Math.max(8,1600/toOpen.length);
      for(const i of toOpen){cells[i][0].classList.add('b-open');cells[i][1].textContent='🐐';await wait(delay);}
      cells[keep][0].classList.add('b-keep');
      bigSay.innerHTML='Została twoja bramka nr 1 i bramka nr <b>'+(keep+1)+'</b> (niebieska). Naprawdę trafiłeś za pierwszym razem z szansą 1/'+n+'? Zmiana wygrywa z szansą <b>'+(n-1)+'/'+n+' = '+pct((n-1)/n)+'</b>. <button type="button" class="b-reveal">Odsłoń</button>';
      bigSay.querySelector('.b-reveal').addEventListener('click',()=>{cells[car][1].textContent='🚗';[pick,keep].forEach(i=>{if(i!==car)cells[i][1].textContent='🐐';});bigSay.innerHTML+=' — '+(car===pick?'Tym razem pierwszy strzał był trafiony (rzadkość!).':'Auto było za bramką, na którą warto było zmienić.');},{once:true});}
    w.querySelector('.m-big-go').addEventListener('click',runBig);nIn.addEventListener('input',()=>w.querySelector('.m-no').value=nIn.value);}

  reset();drawStats();
});

/* ===== Bayes na słupkach (4.6 i 4.7) ===== */
document.querySelectorAll('[data-w=montybayes]').forEach(w=>{
  const svg=w.querySelector('.mb-svg'),say=w.querySelector('.mb-say'),is47=w.dataset.mode==='47';
  const aIn=w.querySelector('.mb-a'),cIn=w.querySelector('.mb-c');
  const frac=v=>{for(const [n,d] of [[3,5],[3,13],[1,2],[1,3],[2,3],[1,1]])if(Math.abs(v-n/d)<.004)return n+'/'+d;return v.toLocaleString('pl-PL',{maximumFractionDigits:2});};
  const X=[70,190,310],BW=70,B0=190,H=150;let step=0,cur=[1/3,1/3,1/3];
  const bars=[],vals=[],mult=[];
  svg.append(mk('line',{x1:30,x2:400,y1:B0,y2:B0,class:'axis'}));
  for(let i=0;i<3;i++){const r=mk('rect',{x:X[i],y:B0,width:BW,height:0,rx:6,class:'mb-bar'+(i===0?' mb-mine':'')});const v=mk('text',{x:X[i]+BW/2,y:B0-6,class:'small center accent'},'');const m=mk('text',{x:X[i]+BW/2,y:22,class:'mb-mult'},'');
    svg.append(r,v,m,mk('text',{x:X[i]+BW/2,y:B0+20,class:'big center'},L[i]+(i===0?' (twoja)':'')));bars.push(r);vals.push(v);mult.push(m);}
  const show=async(target,labels,ms=700)=>{const from=cur.slice();const t0=performance.now();
    await new Promise(res=>{const tick=now=>{const t=reduced?1:Math.min(1,(now-t0)/ms),e=1-(1-t)**3;
      for(let i=0;i<3;i++){const v=from[i]+(target[i]-from[i])*e,h=v*H;bars[i].setAttribute('y',B0-h);bars[i].setAttribute('height',h);vals[i].setAttribute('y',B0-h-6);}
      t<1?requestAnimationFrame(tick):res();};requestAnimationFrame(tick);});
    cur=target.slice();cur.forEach((v,i)=>vals[i].textContent=labels?labels[i]:(v?pct(v):'0'));};
  const pa=()=>aIn?+aIn.value:PA,pc=()=>cIn?+cIn.value:PC;
  const stages=()=>{const A=pa(),C=pc();const s=[
    {v:[1/3,1/3,1/3],m:['','',''],t:'<b>Start.</b> Nic nie wiesz: auto z równą szansą za A, B i C — po 1/3.'},
    {v:[1/3*1/2,0,1/3],m:['× 1/2','× 0','× 1'],t:'<b>Monty otwiera B.</b> Jak bardzo każdy świat „przewiduje” tę akcję? Auto za A → Monty losuje B lub C: <b>×½</b>. Auto za B → nigdy nie otworzy B: <b>×0</b>. Auto za C → musi otworzyć B: <b>×1</b>. Słupki maleją — suma nie jest już 1.'}];
    if(is47)s.push({v:[1/6*A,0,1/3*C],m:['× '+frac(A),'','× '+frac(C)],t:'<b>Monty mruga.</b> Świat A (wskazałeś auto) przewiduje mrugnięcie z szansą <b>'+frac(A)+'</b>, świat C (wskazałeś kozę) — <b>'+frac(C)+'</b>. Mnożysz.'});
    const last=s[s.length-1].v,sum=last.reduce((a,b)=>a+b,0),norm=last.map(v=>v/sum);
    s.push({v:norm,m:['','',''],t:'<b>Normalizacja (mianownik Bayesa).</b> Dzielisz każdy słupek przez ich sumę ('+sum.toLocaleString('pl-PL',{maximumFractionDigits:4})+'), żeby znów było 100%. Wynik: <b>A '+pct(norm[0])+'</b>, <b>C '+pct(norm[2])+'</b>. '+(norm[0]>norm[2]?'<b>Zostań przy A!</b>':'<b>Zmień na C!</b>')+(is47?' (Przy 3/5 i 3/13 wychodzi dokładnie 13/23 : 10/23.)':' To dokładnie 1/3 : 2/3 z zadania.')});
    return s;};
  const render=async()=>{const s=stages()[step];mult.forEach((m,i)=>m.textContent=s.m[i]);say.innerHTML=s.t;await show(s.v);
    w.querySelector('.mb-next').textContent=step<stages().length-1?'Następny krok →':'Od początku ↺';};
  w.querySelector('.mb-next').addEventListener('click',()=>{step=step<stages().length-1?step+1:0;render();});
  w.querySelector('.mb-reset').addEventListener('click',()=>{step=0;render();});
  [aIn,cIn].forEach(r=>r&&r.addEventListener('input',()=>{w.querySelector('.mb-ao').value=frac(+aIn.value);w.querySelector('.mb-co').value=frac(+cIn.value);render();}));
  render();
});
})();

/* ===== 4.8 i 4.9: animowane drzewka (wspólny silnik) ===== */
(()=>{
const NS='http://www.w3.org/2000/svg';
const mk=(t,p={},x)=>{const n=document.createElementNS(NS,t);for(const k in p)n.setAttribute(k,p[k]);if(x!=null)n.textContent=x;return n;};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const f3=v=>v.toLocaleString('pl-PL',{maximumFractionDigits:4});
const CFG={
 '4.9':{top:['🔥 pożar','brak pożaru'],prior:.1,
   combos:[['DT','dym ✓ temp ✓'],['D','dym ✓ temp ✗'],['T','dym ✗ temp ✓'],['none','dym ✗ temp ✗']],
   mid:(k,c)=>{const d=k?.05:.9,t=k?.1:.8;return c==='DT'?d*t:c==='D'?d*(1-t):c==='T'?(1-d)*t:(1-d)*(1-t);},
   leafLabel:'🚨 alarm',leaf:(k,c)=>({DT:.95,D:.75,T:.6,none:.1})[c],
   ask:'P(pożar | alarm)',
   say:['<b>Krok 1. Pożar czy nie?</b> Zaczynamy od przyczyny: pożar z szansą <b>{P}</b>. To jedyna liczba bez warunku.',
    '<b>Krok 2. Czujniki.</b> Przy znanym stanie (pożar / brak) czujniki działają <b>niezależnie</b>, więc mnożysz: przy pożarze oba włączone 0,9 · 0,8 = 0,72, tylko dym 0,9 · 0,2 = 0,18 itd. Cztery gałęzie z węzła sumują się do 1.',
    '<b>Krok 3. Alarm.</b> Alarm „patrzy” tylko na czujniki: 0,95 (oba), 0,75 (tylko dym), 0,6 (tylko temp.), 0,1 (żaden) — te same liczby w obu połówkach drzewa.',
    '<b>Krok 4. Ścieżki.</b> Szansa ścieżki = iloczyn gałęzi po drodze (reguła łańcuchowa). Najedź na wynik po prawej — zobaczysz, co pomnożyłeś.',
    '<b>Krok 5. Sumy.</b> Dodajesz ścieżki z alarmem: osobno „pożar” (licznik Bayesa) i „brak pożaru”. Razem to P(alarm) — prawdopodobieństwo całkowite.',
    '<b>Krok 6. Bayes.</b> Ścieżki z pożarem / wszystkie ścieżki z alarmem ≈ 35%. Mało? Pożary są rzadkie, a dni bez pożaru tak dużo, że ich „fałszywe” alarmy przeważają.']},
 '4.8':{top:['🤒 chory','zdrowy'],prior:.1,
   combos:[['OT1','objaw O · test T₁'],['OT2','objaw O · test T₂'],['T1','bez objawu · T₁'],['T2','bez objawu · T₂']],
   mid:(k,c)=>{const pO=k?.5:.8;return c==='OT1'?pO*.2:c==='OT2'?pO*.8:c==='T1'?(1-pO)*5/8:(1-pO)*3/8;},
   leafLabel:'➕ wynik +',leaf:(k,c)=>{const t1=c.endsWith('1');return k?(t1?.2:.5):(t1?.95:1);},
   ask:'P(chory | +)',
   say:['<b>Krok 1. Chory czy zdrowy?</b> Start: choruje <b>{P}</b> populacji. Wszystko inne w treści to szanse WARUNKOWE.',
    '<b>Krok 2. Objaw i skierowanie.</b> Objaw zależy od choroby (0,8 u chorych, 0,5 u zdrowych), a skierowanie tylko od objawu (z O: T₁ 1/5, T₂ 4/5; bez O: T₁ 5/8, T₂ 3/8). Mnożysz: np. chory z objawem na T₂: 0,8 · 4/5 = 0,64.',
    '<b>Krok 3. Wynik testu.</b> Zależy tylko od choroby i testu (założenie z treści): T₁ daje + u 95% chorych i 20% zdrowych, T₂ u 100% chorych i 50% zdrowych.',
    '<b>Krok 4. Ścieżki.</b> Iloczyn gałęzi = szansa ścieżki. Najedź na wynik — zobaczysz rachunek.',
    '<b>Krok 5. Sumy.</b> Ścieżki „chory i +” oraz „zdrowy i +”. Ich suma to P(+).',
    '<b>Krok 6. Bayes.</b> P(chory | +) ≈ 22,5%. Większość wyników + pochodzi od zdrowych, bo zdrowych jest 9 razy więcej, a test T₂ daje im + aż w połowie przypadków.',
    '<b>Krok 7. A jeśli wiemy, że jest objaw O?</b> Wyrzucamy ścieżki bez objawu (wyszarzone) i liczymy Bayesa tylko na tych z O. Wynik rośnie do <b>2/7 ≈ 28,6%</b> — objaw jest dodatkową wskazówką za chorobą.'],
   extra:{filter:ci=>ci<2,label:'P(chory | +, objaw O)'}}};

document.querySelectorAll('[data-w=tree49]').forEach(w=>{
  const C=CFG[w.dataset.mode||'4.9'];
  const svg=w.querySelector('.t49-svg'),say=w.querySelector('.t49-say'),cnt=w.querySelector('.t49-count'),pIn=w.querySelector('.t49-p');
  const dots=[...w.querySelectorAll('.t49-steps li')],last=dots.length-1;
  let step=0,P=C.prior;
  const fmt=v=>cnt.checked?Math.round(v*10000).toLocaleString('pl-PL')+' os.':f3(v);
  const X={root:22,f:150,s:360,a:590,prod:705},Y=i=>40+i*64;
  const edge=(x1,y1,x2,y2,cls)=>mk('path',{d:'M'+x1+' '+y1+' C'+(x1+x2)/2+' '+y1+' '+(x1+x2)/2+' '+y2+' '+x2+' '+y2,class:'t49-edge '+cls});
  const lvl=(n,el,ci)=>{el.dataset.lvl=n;if(ci!=null)el.dataset.ci=ci;return el;};
  const build=()=>{svg.replaceChildren();
    const yF=[Y(1.5),Y(5.5)],yR=(yF[0]+yF[1])/2;
    svg.append(mk('circle',{cx:X.root,cy:yR,r:9,class:'t49-root'}),mk('text',{x:X.root,y:yR+26,class:'tiny center'},'start'));
    [0,1].forEach(k=>{const yf=yF[k],pk=k?1-P:P,cls=k?'nofire':'fire';
      svg.append(lvl(1,edge(X.root+9,yR,X.f-44,yf,cls)));
      const g=lvl(1,mk('g',{class:'t49-node '+cls}));g.append(mk('rect',{x:X.f-44,y:yf-17,width:96,height:34,rx:17}),mk('text',{x:X.f+4,y:yf+5,class:'small center'},C.top[k]));svg.append(g);
      svg.append(lvl(1,mk('text',{x:(X.root+X.f)/2-10,y:(yR+yf)/2+(k?16:-8),class:'t49-p '+cls,'data-v':pk},'')));
      C.combos.forEach(([c,lab],ci)=>{const i=k*4+ci,ys=Y(i),ps=C.mid(k,c),pa=C.leaf(k,c),path=pk*ps*pa;
        svg.append(lvl(2,edge(X.f+52,yf,X.s-62,ys,cls),ci));
        const gs=lvl(2,mk('g',{class:'t49-node sens'}),ci);gs.append(mk('rect',{x:X.s-62,y:ys-15,width:124,height:30,rx:8}),mk('text',{x:X.s,y:ys+5,class:'tiny center'},lab));svg.append(gs);
        svg.append(lvl(2,mk('text',{x:(X.f+X.s)/2+14,y:(yf+ys)/2-6,class:'t49-p sm','data-v':ps},''),ci));
        svg.append(lvl(3,edge(X.s+62,ys,X.a-30,ys,'alarm'),ci));
        const ga=lvl(3,mk('g',{class:'t49-node al'}),ci);ga.append(mk('rect',{x:X.a-30,y:ys-14,width:80,height:28,rx:14}),mk('text',{x:X.a+10,y:ys+5,class:'tiny center'},C.leafLabel));svg.append(ga);
        svg.append(lvl(3,mk('text',{x:(X.s+X.a)/2+16,y:ys-6,class:'t49-p sm','data-v':pa},''),ci));
        svg.append(lvl(4,mk('text',{x:X.prod,y:ys+5,class:'t49-prod '+cls,'data-v':path,'data-k':k,'data-chain':f3(pk)+' · '+f3(ps)+' · '+f3(pa)},''),ci));});
      const br=lvl(5,mk('g',{class:'t49-sum '+cls}));br.append(mk('path',{d:'M'+(X.prod+72)+' '+(Y(k*4)-12)+' h8 V'+(Y(k*4+3)+12)+' h-8',class:'t49-brace'}),mk('text',{x:X.prod+86,y:yf+5,class:'small t49-sumtxt','data-k':k},''));svg.append(br);});
    svg.querySelectorAll('.t49-edge').forEach(e=>{const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.dataset.len=L;});
    render(true);};
  const res=w.querySelector('.t49-res'),bf=w.querySelector('.t49-f'),bn=w.querySelector('.t49-n');
  function render(instant){dots.forEach((d,i)=>{d.classList.toggle('on',i===step);d.classList.toggle('done',i<step);});
    const filt=step>=6&&C.extra?C.extra.filter:()=>true;
    svg.querySelectorAll('[data-lvl]').forEach(el=>{const lv=+el.dataset.lvl,show=lv<=step+1;el.classList.toggle('t49-hidden',!show);
      el.classList.toggle('t49-off',el.dataset.ci!=null&&!filt(+el.dataset.ci));
      if(el.classList.contains('t49-edge')){el.style.transition=instant||reduced?'none':'stroke-dashoffset 1s ease .1s, opacity .5s';el.style.strokeDashoffset=show?0:el.dataset.len;}});
    svg.querySelectorAll('.t49-p').forEach(t=>t.textContent=cnt.checked&&!t.classList.contains('sm')?Math.round(+t.dataset.v*10000).toLocaleString('pl-PL'):f3(+t.dataset.v));
    const prods=[...svg.querySelectorAll('.t49-prod')];
    prods.forEach(t=>{t.replaceChildren();if(step>=3){t.append(document.createTextNode('= '+fmt(+t.dataset.v)),mk('title',{},t.dataset.chain));}});
    const sums=[0,1].map(k=>prods.filter(t=>+t.dataset.k===k&&filt(+t.dataset.ci)).reduce((s,t)=>s+ +t.dataset.v,0));
    svg.querySelectorAll('.t49-sumtxt').forEach(t=>t.textContent='Σ = '+fmt(sums[+t.dataset.k]));
    const post=sums[0]/(sums[0]+sums[1]);
    say.innerHTML=C.say[step].replace('{P}',f3(P)+' ('+Math.round(P*100)+'%)');
    w.querySelector('.t49-result').classList.toggle('on',step>=5);
    bf.style.width=step>=5?(post*100)+'%':'0';bn.style.width=step>=5?((1-post)*100)+'%':'0';
    const lab=step>=6&&C.extra?C.extra.label:C.ask;
    res.innerHTML=step>=5?lab+' = '+(cnt.checked?Math.round(sums[0]*1e4)+' / ('+Math.round(sums[0]*1e4)+' + '+Math.round(sums[1]*1e4)+')':f3(sums[0])+' / ('+f3(sums[0])+' + '+f3(sums[1])+')')+' = <strong>'+(post*100).toLocaleString('pl-PL',{maximumFractionDigits:1})+'%</strong>':'';
    w.querySelector('.t49-next').textContent=step<last?'Następny krok →':'Od początku ↺';w.querySelector('.t49-prev').disabled=step===0;}
  w.querySelector('.t49-next').addEventListener('click',()=>{if(step<last){step++;render();}else{step=0;build();}});
  w.querySelector('.t49-prev').addEventListener('click',()=>{step=Math.max(0,step-1);render();});
  w.querySelector('.t49-play').addEventListener('click',async()=>{step=0;build();for(let i=1;i<=last;i++){await new Promise(r=>setTimeout(r,reduced?0:2300));step=i;render();}});
  cnt.addEventListener('change',()=>render(true));
  pIn.addEventListener('input',()=>{P=+pIn.value;w.querySelector('.t49-po').value=f3(P);const s=step;build();step=s;render(true);});
  build();
});
})();

/* ===== 5.2+: symulator „rzucaj, dopóki 6” ===== */
document.querySelectorAll('[data-w=dloop]').forEach(w=>{
  const faces='⚀⚁⚂⚃⚄⚅',dirs=['⬆️ N','➡️ E','⬇️ S','⬅️ W'],cnt=[0,0,0,0];
  const out=w.querySelector('.dl-rolls'),cells=[...w.querySelectorAll('.dl-c')];
  const game=()=>{const r=[];let x;do{x=1+Math.floor(Math.random()*6);r.push(x);}while(x===6);const s=r.reduce((a,b)=>a+b,0);cnt[s%4]++;return {r,s};};
  const paint=()=>{const n=cnt.reduce((a,b)=>a+b,0);cells.forEach((c,i)=>c.textContent=n?cnt[i]+' / '+n+' = '+(100*cnt[i]/n).toLocaleString('pl-PL',{maximumFractionDigits:1})+'%':'—');};
  w.querySelector('.dl-one').addEventListener('click',()=>{const {r,s}=game();
    out.innerHTML='<span class="dl-dice">'+r.map(x=>'<b class="'+(x===6?'six':'')+'">'+faces[x-1]+'</b>').join(' ')+'</span> → suma <strong>'+s+'</strong>, '+s+' mod 4 = <strong>'+(s%4)+'</strong> → <strong>'+dirs[s%4]+'</strong>'+(r.length>1?' <em>('+(r.length-1)+'× szóstka: każda dokłada 2 do reszty)</em>':'');paint();});
  w.querySelector('.dl-many').addEventListener('click',()=>{for(let i=0;i<10000;i++)game();out.textContent='Rozegrano kolejne 10 000 gier.';paint();});
  w.querySelector('.dl-reset').addEventListener('click',()=>{cnt.fill(0);out.textContent='Kliknij „Rzuć”.';paint();});
});


/* ===== 6.4 / 6.5 / 6.6: jak powstaje F z gęstości ===== */
document.querySelectorAll('[data-w=f65]').forEach(w=>{
  const NS='http://www.w3.org/2000/svg';
  const mk=(t,p={},x)=>{const n=document.createElementNS(NS,t);for(const k in p)n.setAttribute(k,p[k]);if(x!=null)n.textContent=x;return n;};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt=v=>(Math.round(v*10000)/10000).toLocaleString('pl-PL');
  const G='#999';
  const CFG={
   '6.4':{lo:-0.5,hi:2.5,fmax:1,fmaxLab:'a = 1',area:'pole ½',IV:[
     {a:-0.5,b:0,col:G,name:'x < 0',f:x=>0,F:x=>0,how:'gęstość = 0 → nic nie zbierasz',form:'F(x) = 0'},
     {a:0,b:1,col:'#3b6fd8',name:'0 ≤ x < 1',f:x=>1-x,F:x=>x-x*x/2,how:'start od F(0) = 0, zbierasz pole pod 1 − t',form:'F(x) = 0 + ∫₀ˣ (1−t) dt = x − x²/2'},
     {a:1,b:2,col:'#e08a1e',name:'1 ≤ x < 2',f:x=>x-1,F:x=>.5+(x-1)**2/2,how:'start od F(1) = ½ (doklejone!), zbierasz pole pod t − 1',form:'F(x) = ½ + ∫₁ˣ (t−1) dt = ½ + (x−1)²/2'},
     {a:2,b:2.5,col:G,name:'x ≥ 2',f:x=>0,F:x=>1,how:'cała masa zebrana',form:'F(x) = 1'}]},
   '6.5':{lo:-3,hi:8,fmax:.25,fmaxLab:'2c',area:'pole ¼',IV:[
     {a:-3,b:-2,col:G,name:'x < −2',f:x=>0,F:x=>0,how:'gęstość = 0 → nic nie zbierasz',form:'F(x) = 0'},
     {a:-2,b:0,col:'#3b6fd8',name:'−2 ≤ x < 0',f:x=>(x+2)/8,F:x=>(x+2)**2/16,how:'start od F(−2) = 0, zbierasz pole pod (t+2)/8',form:'F(x) = 0 + ∫₋₂ˣ (t+2)/8 dt = (x+2)²/16'},
     {a:0,b:2,col:'#1f9d74',name:'0 ≤ x < 2',f:x=>(2-x)/8,F:x=>.5-(2-x)**2/16,how:'start od F(0) = ¼ (doklejone!), zbierasz pole pod (2−t)/8',form:'F(x) = ¼ + ∫₀ˣ (2−t)/8 dt = ½ − (2−x)²/16'},
     {a:2,b:3,col:G,name:'2 ≤ x < 3',f:x=>0,F:x=>.5,how:'gęstość = 0 → F stoi w miejscu (półka)',form:'F(x) = F(2) = ½'},
     {a:3,b:5,col:'#e08a1e',name:'3 ≤ x < 5',f:x=>(x-3)/8,F:x=>.5+(x-3)**2/16,how:'start od F(3) = ½, zbierasz pole pod (t−3)/8',form:'F(x) = ½ + ∫₃ˣ (t−3)/8 dt = ½ + (x−3)²/16'},
     {a:5,b:7,col:'#c2416b',name:'5 ≤ x < 7',f:x=>(7-x)/8,F:x=>1-(7-x)**2/16,how:'start od F(5) = ¾, zbierasz pole pod (7−t)/8',form:'F(x) = ¾ + ∫₅ˣ (7−t)/8 dt = 1 − (7−x)²/16'},
     {a:7,b:8,col:G,name:'x ≥ 7',f:x=>0,F:x=>1,how:'cała masa zebrana',form:'F(x) = 1'}]},
   '6.6':{lo:-0.5,hi:3.5,fmax:2/3,fmaxLab:'c = ⅔',area:'pole ⅓',IV:[
     {a:-0.5,b:0,col:G,name:'x ≤ 0',f:x=>0,F:x=>0,how:'gęstość = 0 → nic nie zbierasz',form:'F(x) = 0'},
     {a:0,b:1,col:'#3b6fd8',name:'0 < x < 1',f:x=>2*x/3,F:x=>x*x/3,how:'tu ||x−1|−1| = x; start od F(0) = 0',form:'F(x) = ∫₀ˣ ⅔t dt = x²/3'},
     {a:1,b:2,col:'#1f9d74',name:'1 ≤ x < 2',f:x=>2*(2-x)/3,F:x=>(-x*x+4*x-2)/3,how:'tu ||x−1|−1| = 2 − x; start od F(1) = ⅓ (doklejone!)',form:'F(x) = ⅓ + ∫₁ˣ ⅔(2−t) dt = (−x² + 4x − 2)/3'},
     {a:2,b:3,col:'#e08a1e',name:'2 ≤ x < 3',f:x=>2*(x-2)/3,F:x=>2/3+(x-2)**2/3,how:'tu ||x−1|−1| = x − 2; start od F(2) = ⅔',form:'F(x) = ⅔ + ∫₂ˣ ⅔(t−2) dt = ⅔ + (x−2)²/3'},
     {a:3,b:3.5,col:G,name:'x ≥ 3',f:x=>0,F:x=>1,how:'cała masa zebrana',form:'F(x) = 1'}]}};
  const C=CFG[w.dataset.mode||'6.5'],IV=C.IV,lo=C.lo,hi=C.hi;
  const iv=x=>IV.find(I=>x<I.b)||IV[IV.length-1];
  const F=x=>iv(x).F(x),f=x=>iv(x).f(x);
  const X=v=>40+(v-lo)/(hi-lo)*600,Y1=v=>140-v/C.fmax*105,Y2=v=>310-v*130;
  const svg=w.querySelector('.f65-svg'),xr=w.querySelector('.f65-x'),out=w.querySelector('.f65-out');
  xr.min=lo;xr.max=hi;xr.step=(hi-lo)/500;xr.value=lo+(hi-lo)*.3;
  svg.append(mk('text',{x:40,y:16,class:'small'},'gęstość f(x)  —  pole = szansa'),mk('line',{x1:40,x2:640,y1:140,y2:140,class:'axis'}),
    mk('text',{x:40,y:168,class:'small'},'dystrybuanta F(x) = zebrane pole od lewej'),mk('line',{x1:40,x2:640,y1:310,y2:310,class:'axis'}),
    mk('line',{x1:40,x2:640,y1:Y2(1),y2:Y2(1),class:'guide'}),mk('text',{x:34,y:Y2(1)+4,class:'tick end'},'1'),mk('text',{x:34,y:Y2(.5)+4,class:'tick end'},'½'),mk('line',{x1:40,x2:640,y1:Y2(.5),y2:Y2(.5),class:'guide'}),
    mk('text',{x:34,y:Y1(C.fmax)+4,class:'tick end'},C.fmaxLab),mk('line',{x1:40,x2:640,y1:Y1(C.fmax),y2:Y1(C.fmax),class:'guide'}));
  for(let t=Math.ceil(lo);t<=hi;t++)svg.append(mk('text',{x:X(t),y:324,class:'tick center'},String(t)),mk('text',{x:X(t),y:154,class:'tick center'},String(t)));
  IV.forEach(I=>{if(I.col===G)return;let d='M'+X(I.a)+' 140';for(let k=0;k<=20;k++){const t=I.a+(I.b-I.a)*k/20;d+='L'+X(t).toFixed(1)+' '+Y1(I.f(t)).toFixed(1);}d+='L'+X(I.b)+' 140Z';
    svg.append(mk('path',{d,fill:I.col,opacity:.13}),mk('text',{x:X((I.a+I.b)/2),y:Y1(C.fmax)-6,class:'tiny center'},C.area));});
  let fullF='';for(let k=0;k<=440;k++){const t=lo+(hi-lo)*k/440;fullF+=(k?'L':'M')+X(t).toFixed(1)+' '+Y2(F(t)).toFixed(1);}
  svg.append(mk('path',{d:fullF,class:'f65-ghost'}));
  const dyn=mk('g');svg.append(dyn);
  const ivb=w.querySelector('.f65-iv');IV.forEach(I=>{const b=document.createElement('button');b.type='button';b.textContent=I.name;b.style.borderColor=I.col;b.addEventListener('click',()=>{stopPlay();xr.value=I.a+(I.b-I.a)*.8;draw();});ivb.append(b);});
  function draw(){const x=+xr.value,I=iv(x);w.querySelector('.f65-xo').value=x.toLocaleString('pl-PL',{maximumFractionDigits:2});dyn.replaceChildren();
    [...ivb.children].forEach((b,k)=>b.classList.toggle('on',IV[k]===I));
    IV.forEach(J=>{if(J.col===G||x<=J.a)return;const e=Math.min(x,J.b);let d='M'+X(J.a)+' 140';for(let k=0;k<=24;k++){const t=J.a+(e-J.a)*k/24;d+='L'+X(t).toFixed(1)+' '+Y1(J.f(t)).toFixed(1);}d+='L'+X(e)+' 140Z';dyn.append(mk('path',{d,fill:J.col,opacity:J===I?.75:.45}));});
    let p='';for(let k=0;k<=300;k++){const t=lo+(x-lo)*k/300;p+=(k?'L':'M')+X(t).toFixed(1)+' '+Y2(F(t)).toFixed(1);}
    dyn.append(mk('path',{d:p,class:'f65-F'}));
    const a=Math.max(I.a,lo),Fa=I.F(a),Fx=F(x);
    if(I.col!==G){dyn.append(mk('line',{x1:X(a),x2:X(x),y1:Y2(Fa),y2:Y2(Fa),class:'f65-start'}),mk('circle',{cx:X(a),cy:Y2(Fa),r:5,fill:I.col}),
      mk('text',{x:X(a)-4,y:Y2(Fa)-7,class:'tiny end f65-lab'},'start F('+String(a).replace('-','−')+') = '+fmt(Fa)),
      mk('line',{x1:X(x)+8,x2:X(x)+8,y1:Y2(Fa),y2:Y2(Fx),class:'f65-inc',stroke:I.col}),mk('text',{x:X(x)+14,y:(Y2(Fa)+Y2(Fx))/2+4,class:'tiny f65-lab',fill:I.col},'+ pole '+fmt(Fx-Fa)));}
    dyn.append(mk('line',{x1:X(x),x2:X(x),y1:20,y2:310,class:'threshold-line'}),mk('circle',{cx:X(x),cy:Y2(Fx),r:6,class:'cdf-dot'}),mk('circle',{cx:X(x),cy:Y1(f(x)),r:4,fill:I.col}),
      mk('text',{x:Math.min(X(x)+10,560),y:Y2(Fx)-10,class:'small accent'},'F = '+fmt(Fx)));
    out.innerHTML='<div class="f65-card" style="border-color:'+I.col+'"><b>Przedział: '+I.name+'</b><br>'+I.how+'<br><code>'+I.form+'</code><br>Dla x = '+x.toLocaleString('pl-PL',{maximumFractionDigits:2})+': F(x) = <b>'+fmt(Fx)+'</b>'+(I.col!==G?' = '+fmt(Fa)+' (start) + '+fmt(Fx-Fa)+' (nowe pole)':'')+'</div>';}
  let raf=0;const stopPlay=()=>{cancelAnimationFrame(raf);raf=0;};
  w.querySelector('.f65-play').addEventListener('click',()=>{stopPlay();const t0=performance.now(),D=reduced?1:8000;const tick=now=>{const t=Math.min(1,(now-t0)/D);xr.value=lo+(hi-lo)*t;draw();if(t<1)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);});
  xr.addEventListener('input',()=>{stopPlay();draw();});draw();
});
