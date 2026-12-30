(()=> {
 const root=document.querySelector('.router-lab');
 if(!root)return;
 const q=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
 const devices=['Router R','Łącze A','Łącze B'];
 const works=([r,a,b])=>!!(r&&(a||b));
 const states=Array.from({length:8},(_,i)=>{
   const bits=[4,2,1].map(bit=>Number(!((i)&bit)));
   return {bits,online:works(bits),weight:bits.reduce((w,b,j)=>w*(b?(j?6:7):(j?4:3)),1)};
 });
 const repaired=(s,k)=>s.bits.map((bit,j)=>j===k?1:bit);
 const steps=[
  {part:0,sample:1,title:'Kiedy sygnał dociera do firmy?',text:'Router jest na wspólnej drodze. Wyłącz go, a zniknie Internet nawet przy dwóch sprawnych łączach. Przy sprawnym routerze wystarczy jedno łącze.'},
  {part:1,sample:3,title:'a) Brak Internetu: szukamy awarii',text:'Na początku bierzemy wszystkie stany. Brak dostępu oznacza awarię routera (cztery wiersze) albo sprawny router i dwa zepsute łącza (jeden wiersz).',test:s=>!s.online},
  {part:2,sample:4,title:'b) Router zepsuty przy braku Internetu',text:'Wiemy już, że Internetu nie ma. Zostaje pięć wierszy o łącznej wadze 412. Z nich wybieramy cztery z uszkodzonym routerem. Stan łączy nie ma tu znaczenia.',test:s=>!s.bits[0]},
  {part:3,sample:6,title:'c) Łącze A zepsute przy braku Internetu',text:'Mianownik nadal obejmuje wszystkie awarie sieci. W liczniku zostają tylko stany z niesprawnym A. Gdy R i B działają, awaria A nie odcina Internetu, więc ten wiersz odpada. Szansa awarii A jest mniejsza niż szansa awarii routera z b).',test:s=>!s.bits[1]},
  {part:4,sample:5,fix:0,title:'d) Wymieniamy router',text:'Liczą się tylko awarie, które ustąpią po wymianie R. Przy obu zepsutych łączach nowy router nic nie da. Sprawdź ostatni wiersz, a potem wróć do stanu z jednym sprawnym łączem.'},
  {part:4,sample:3,fix:1,title:'d) Wymieniamy łącze A',text:'Nowe A wystarczy tylko wtedy, gdy router już działa. Przed wymianą musiały więc nie działać oba łącza. To jeden wiersz o wadze 112.'},
  {part:4,sample:3,fix:2,title:'d) Wymieniamy łącze B',text:'Tak samo jak dla A: wymiana pomaga, gdy router jest sprawny, a oba łącza były niesprawne. Porównaj tę szansę z wymianą routera.'},
  {part:4,sample:4,fix:0,title:'d) Co najlepiej wymienić?',text:'Router przywraca Internet w stanach o łącznej wadze 252, a każde z łączy tylko w stanie o wadze 112. Mianownik 412 jest wspólny, więc wybieramy router.'}
 ];
 const weight=rows=>rows.reduce((sum,s)=>sum+s.weight,0);
 const pl=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:2});
 const pct=(a,b)=>pl.format(100*a/b)+'%';
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const format=bits=>bits.map((x,j)=>devices[j]+': '+(x?'działa':'awaria')).join(', ');
 let stage=0,current=1,after=false;
 const table=q('.router-table');
 const rows=states.map((s,i)=>{
   const row=document.createElement('button');
   row.type='button';row.className='router-row';row.dataset.case=i;
   row.innerHTML=s.bits.map(x=>'<span>'+(x?'✓':'×')+'</span>').join('')+'<span>'+(s.online?'Działa':'Brak')+'</span><span>'+s.weight+'</span><span data-role></span>';
   row.addEventListener('click',()=>{current=i;draw();});
   table.append(row);return row;
 });
 function draw(){
   const step=steps[stage],s=states[current],hasRepair=step.fix!==undefined;
   const bits=after&&hasRepair?repaired(s,step.fix):s.bits;
   const online=works(bits);
   const den=states.filter(x=>stage===1||!x.online);
   const num=den.filter(x=>hasRepair?works(repaired(x,step.fix)):step.test?.(x));
   all('[data-device]').forEach((btn,j)=>{
     btn.setAttribute('aria-pressed',String(!!s.bits[j]));
     btn.textContent=devices[j]+(s.bits[j]?' ✓':' ×');
   });
   all('[data-node]').forEach((node,j)=>node.classList.toggle('is-off',!(j===3?online:bits[j])));
   const paths=[online,online&&bits[1],online&&bits[2],online];
   all('[data-path]').forEach((path,j)=>path.classList.toggle('flow',!!paths[j]));
   q('[data-net]').textContent=online?'działa':'brak';
   q('svg').setAttribute('aria-label',format(bits)+'. Internet: '+(online?'działa':'brak'));
   q('.router-repair').hidden=!hasRepair;
   if(hasRepair){
     q('[data-repair]').textContent=after?'Pokaż stan przed wymianą':'Wymień: '+devices[step.fix];
     q('[data-repair]').setAttribute('aria-pressed',String(after));
   }
   const explanation=online?'Sygnał przechodzi przez '+(bits[1]&&bits[2]?'oba łącza':bits[1]?'łącze A':'łącze B')+'.':!bits[0]?'Router blokuje dostęp.':'Oba łącza nie działają.';
   const prefix=hasRepair?(after?'Po wymianie: ':'Przed wymianą: '):'';
   q('.router-status').textContent=prefix+(online?'Internet działa. ':'Brak Internetu. ')+explanation+
    (stage>1&&s.online?' Ten stan odpada: przed wymianą Internet działał.':hasRepair&&!s.online&&after?(online?' Ten stan trafia do licznika.':' Wymiana nie pomaga, więc ten stan nie trafia do licznika.'):'');
   q('.router-mass').textContent='Waga wybranego stanu: '+s.bits.map((x,j)=>x?(j?'0,6':'0,7'):(j?'0,4':'0,3')).join(' × ')+' = '+pl.format(s.weight/10)+'% ('+s.weight+' na 1000).';
   q('.router-story h4').textContent=step.title;
   q('.router-story p').textContent=step.text;
   q('.router-fraction').hidden=stage===0;
   if(stage){
     const n=weight(num),d=weight(den),g=gcd(n,d);
     q('[data-num]').textContent=num.map(x=>x.weight).join(' + ')+' = '+n;
     q('[data-den]').textContent=stage===1?'Wszystkie stany = 1000':den.map(x=>x.weight).join(' + ')+' = '+d;
     q('[data-result]').textContent=n+' / '+d+(stage===1?'':' = '+n/g+' / '+d/g)+(stage===1?' = ':' ≈ ')+pct(n,d);
   }
   rows.forEach((row,i)=>{
     const x=states[i],role=!stage?'Podgląd':num.includes(x)?'Licznik':den.includes(x)?'Tylko mian.':'Poza';
     row.dataset.role=!stage?'view':num.includes(x)?'num':den.includes(x)?'den':'out';
     row.querySelector('[data-role]').textContent=role;
     row.setAttribute('aria-pressed',String(i===current));
     row.setAttribute('aria-label',format(x.bits)+'. Internet: '+(x.online?'działa':'brak')+'. Waga: '+x.weight+'. '+(role==='Tylko mian.'?'Tylko mianownik':role));
   });
   all('[data-jump]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.jump===step.part)));
   q('[data-back]').disabled=stage===0;
   q('[data-progress]').textContent='Krok '+(stage+1)+' z '+steps.length;
   q('[data-forward]').textContent=stage===steps.length-1?'Od początku':'Następny krok';
 }
 const go=i=>{stage=i;current=steps[i].sample;after=steps[i].fix!==undefined;draw();};
 all('[data-jump]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.jump)));
 all('[data-device]').forEach((b,j)=>b.addEventListener('click',()=>{current^=4>>j;draw();}));
 q('[data-repair]').addEventListener('click',()=>{after=!after;draw();});
 q('[data-back]').addEventListener('click',()=>go(Math.max(0,stage-1)));
 q('[data-forward]').addEventListener('click',()=>go((stage+1)%steps.length));
 draw();
})();
