
/* ===== FILM: rozłączne, niezależne, zależne ===== */
(()=>{
const NS='http://www.w3.org/2000/svg';
const mk=(t,p={},x)=>{const n=document.createElementNS(NS,t);for(const k in p)n.setAttribute(k,p[k]);if(x!=null)n.textContent=x;return n;};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pc=x=>Math.round(x*100)+'%';
// Siatka 10×10: kropka i → wiersz r, kolumna c. Każda scena mówi, kto jest w A, kto w B, czy zawężamy.
const S=[
 {title:'Ω — cały rok',A:null,B:null,
  say:'To jest Ω: <b>100 studentów z roku</b>. Każda kropka to jedna osoba. Losujemy jedną z nich. <b>Zdarzenie</b> to po prostu grupa kropek, np. „ci, którzy zdali”. Prawdopodobieństwo = jaka część kropek należy do grupy.'},
 {title:'Rozłączne (wykluczające się)',A:(r,c)=>c<2,B:(r,c)=>c>=7,la:'A: dostał 5',lb:'B: oblał',
  say:'A = „dostał 5”, B = „oblał”. Te grupy <b>nie mają wspólnej kropki</b> — nikt nie może jednocześnie dostać 5 i oblać. To są zdarzenia <b>rozłączne</b>, czyli <b>wykluczające się</b>: A ∩ B = ∅. Wtedy „A lub B” liczysz zwykłym dodawaniem: P(A ∪ B) = P(A) + P(B).'},
 {title:'Rozłączne = mocno ZALEŻNE',A:(r,c)=>c<2,B:(r,c)=>c>=7,cond:true,la:'A: dostał 5',lb:'B: oblał',
  say:'Teraz <b>wiemy, że zaszło A</b> (wylosowana osoba dostała 5) — zostają tylko kropki z A. Ile z nich jest w B? <b>Zero.</b> Czyli wiedza o A zmieniła szansę B z 30% na 0%. To jest najmocniejsza możliwa <b>zależność</b>! Rozłączne zdarzenia (o dodatnich szansach) <b>nigdy</b> nie są niezależne.'},
 {title:'Niezależne',A:(r,c)=>c<5,B:(r,c)=>r<3,la:'A: urodzony w I półroczu',lb:'B: ma psa',
  say:'A = „urodzony w I połowie roku” (50%), B = „ma psa” (30%). Grupy <b>nachodzą na siebie</b> — część osób jest w obu (15 kropek). Ale zobacz proporcje: 15% = 50% · 30%. To jest definicja <b>niezależności</b>: P(A ∩ B) = P(A) · P(B).'},
 {title:'Niezależne: warunek nic nie zmienia',A:(r,c)=>c<5,B:(r,c)=>r<3,cond:true,la:'A: urodzony w I półroczu',lb:'B: ma psa',
  say:'Zawężamy do A (urodzeni w I półroczu). Wśród nich psa ma 15 z 50, czyli <b>30%</b> — dokładnie tyle samo co na całym roku. Wiedza o A <b>nic nie mówi</b> o B. Tak „czuje się” niezależność: P(B | A) = P(B).'},
 {title:'Zależne (ale nie rozłączne)',A:(r,c)=>c<5,B:(r,c)=>c<5?r<8:r<2,la:'A: chodził na ćwiczenia',lb:'B: zdał',
  say:'A = „chodził na ćwiczenia” (50%), B = „zdał” (50%). Grupy nachodzą na siebie, ale nierówno: w A zdało dużo, poza A mało. P(A ∩ B) = 40%, a P(A) · P(B) = 25%. Różne → <b>zależne</b>. Ani rozłączne, ani niezależne — to najczęstszy przypadek w życiu.'},
 {title:'Zależne: warunek zmienia szansę',A:(r,c)=>c<5,B:(r,c)=>c<5?r<8:r<2,cond:true,la:'A: chodził na ćwiczenia',lb:'B: zdał',
  say:'Wiemy, że osoba chodziła na ćwiczenia. Wśród nich zdało 40 z 50 = <b>80%</b>, a na całym roku tylko 50%. Informacja o A <b>podbiła</b> szansę B. To jest zależność: P(B | A) ≠ P(B). (Gdyby obniżyła — też zależność.)'},
 {title:'Zawieranie: A ⊂ B',A:(r,c)=>c<2&&r<5,B:(r,c)=>r<5,la:'A: dostał 5',lb:'B: zdał',
  say:'A = „dostał 5”, B = „zdał”. Każdy, kto dostał 5, zdał — <b>A leży w całości w B</b> (A ⊂ B). Wtedy A ∩ B = A, P(A) ≤ P(B), a P(B | A) = 1: jak wiesz, że dostał 5, to na pewno zdał. Też zależne!'},
 {title:'„A lub B” — suma',A:(r,c)=>c<5,B:(r,c)=>r<3,union:true,la:'A: I półrocze',lb:'B: ma psa',
  say:'„A <b>lub</b> B” (= co najmniej jedno) to wszystkie kropki z A albo z B — suma A ∪ B. Licząc 50 + 30 policzysz <b>15 osób dwa razy</b> (tych w obu grupach). Stąd wzór: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 50% + 30% − 15% = 65%.'},
 {title:'„Nie A” — dopełnienie',A:(r,c)=>c<4,B:null,comp:true,la:'A: zdał',lb:'',
  say:'„<b>Nie</b> A” (A′, dopełnienie) to wszystkie kropki <b>poza</b> A. Zawsze P(A′) = 1 − P(A). Najsilniejszy trik na kolosie: „co najmniej jeden” = 1 − „żaden”.'},
 {title:'Podsumowanie',A:null,B:null,
  say:'<b>Rozłączne</b>: nie mogą zajść razem (brak wspólnych kropek) → bardzo zależne. <b>Niezależne</b>: nachodzą na siebie w „idealnej proporcji” → warunek nic nie zmienia. <b>Zależne</b>: wszystko inne — warunek zmienia szansę. Poniżej słowniczek zwrotów z poleceń i quiz.'}
];
document.querySelectorAll('[data-w=film]').forEach(w=>{
  const svg=w.querySelector('.f-svg'),say=w.querySelector('.f-say'),title=w.querySelector('.f-title'),stats=w.querySelector('.f-stats'),dotsNav=w.querySelector('.f-dots');
  const play=w.querySelector('.f-play'),bar=w.querySelector('.f-progress i');
  const X0=30,Y0=50,G=34,dots=[];
  svg.append(mk('rect',{x:X0-16,y:Y0-16,width:10*G+12,height:10*G+12,rx:14,class:'f-omega'}),mk('text',{x:X0-6,y:Y0+10*G+20,class:'small'},'Ω — 100 studentów'));
  const regA=mk('path',{class:'f-reg f-regA'}),regB=mk('path',{class:'f-reg f-regB'});svg.append(regA,regB);
  for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;const d=mk('circle',{cx:X0+c*G+G/2-6,cy:Y0+r*G+G/2-6,r:11,class:'f-dot'});d.style.transitionDelay=(reduced?0:(r+c)*14)+'ms';svg.append(d);dots.push({d,r,c});}
  const labA=mk('text',{class:'f-lab f-labA'}),labB=mk('text',{class:'f-lab f-labB'});svg.append(labA,labB);
  // obrys zbioru jako suma kwadratów kratek
  const hull=f=>{if(!f)return '';let p='';for(const {r,c} of dots)if(f(r,c))p+='M'+(X0+c*G-4)+' '+(Y0+r*G-4)+'h'+(G)+'v'+(G)+'h-'+G+'Z';return p;};
  S.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.title=s.title;b.setAttribute('aria-label','Scena '+(i+1)+': '+s.title);b.addEventListener('click',()=>{stop();go(i);});dotsNav.append(b);});
  let k=0,timer=0,t0=0;const DUR=9000;
  const vBtn=w.querySelector('.f-voice'),synth=window.speechSynthesis;let voiceOn=false,plVoice=null,utt=null;
  const pickVoice=()=>{const vs=synth?synth.getVoices():[];plVoice=vs.find(v=>/^pl/i.test(v.lang)&&/natural|online|google/i.test(v.name))||vs.find(v=>/^pl/i.test(v.lang))||null;};
  if(synth){vBtn.hidden=false;pickVoice();synth.addEventListener&&synth.addEventListener('voiceschanged',pickVoice);}
  const spoken=html=>{let t=html.replace(/<[^>]+>/g,'');
    t=t.replace(/P\(([^)]*)\)/g,(_,x)=>'P od '+x.replace(/\|/g,' pod warunkiem ').replace(/∩/g,' i ').replace(/∪/g,' lub '));
    return t.replace(/A′/g,'nie A').replace(/∩/g,' i ').replace(/∪/g,' lub ').replace(/≠/g,' jest różne od ').replace(/≤/g,' nie większe niż ').replace(/⊂/g,' zawiera się w ').replace(/∅/g,' zbiór pusty').replace(/Ω/g,'omega').replace(/·/g,' razy ').replace(/→/g,', ').replace(/(\d+)%/g,'$1 procent').replace(/ = /g,' równa się ').replace(/ − /g,' minus ').replace(/ \+ /g,' plus ').replace(/„|”/g,'');};
  const speak=(html,onEnd)=>{if(!synth)return;synth.cancel();utt=new SpeechSynthesisUtterance(spoken(html));utt.lang='pl-PL';if(plVoice)utt.voice=plVoice;utt.rate=1.02;
    utt.onend=()=>{if(utt&&utt._live&&onEnd)onEnd();};utt._live=true;synth.speak(utt);};
  const hush=()=>{if(utt)utt._live=false;if(synth)synth.cancel();};
  vBtn.addEventListener('click',()=>{voiceOn=!voiceOn;vBtn.setAttribute('aria-pressed',String(voiceOn));vBtn.textContent=voiceOn?'🔊 Lektor: włączony':'🔊 Lektor: wyłączony';
    if(voiceOn)speak(S[k].say,timer?next:null);else hush();});
  const next=()=>{if(!timer)return;if(k<S.length-1){go(k+1);}else stop();};
  function go(i){k=i;const s=S[i];
    title.textContent=(i+1)+'/'+S.length+' · '+s.title;say.innerHTML=s.say;
    [...dotsNav.children].forEach((b,j)=>b.classList.toggle('on',j===i));
    let nA=0,nB=0,nAB=0;
    dots.forEach(({d,r,c})=>{const a=s.A?s.A(r,c):false,b=s.B?s.B(r,c):false;if(a)nA++;if(b)nB++;if(a&&b)nAB++;
      let cls='f-dot';if(s.comp)cls+=a?' f-a':' f-comp';else if(a&&b)cls+=' f-ab';else if(a)cls+=' f-a';else if(b)cls+=' f-b';
      if(s.union&&(a||b))cls+=' f-union';if(s.cond&&!a)cls+=' f-out';d.setAttribute('class',cls);});
    regA.setAttribute('d',hull(s.A));regB.setAttribute('d',hull(s.B));regA.classList.toggle('hide',!s.A);regB.classList.toggle('hide',!s.B);
    const pos=f=>{for(const {r,c} of dots)if(f(r,c))return [X0+c*G-2,Y0+r*G-8];return [0,0];};
    labA.setAttribute('x',14);labA.setAttribute('y',20);labA.textContent=s.A?'● '+s.la:'';
    labB.setAttribute('x',372);labB.setAttribute('y',20);labB.setAttribute('text-anchor','end');labB.textContent=s.comp?'● A′: nie zdał':s.B?'● '+s.lb:'';
    labB.classList.toggle('f-labC',!!s.comp);
    let h='';
    if(s.A&&s.B){h='<div><span>P(A)</span><b>'+pc(nA/100)+'</b></div><div><span>P(B)</span><b>'+pc(nB/100)+'</b></div><div><span>P(A ∩ B)</span><b>'+pc(nAB/100)+'</b></div><div><span>P(A)·P(B)</span><b>'+pc(nA*nB/1e4)+'</b></div>';
      if(s.cond)h+='<div class="hl"><span>P(B | A) = '+nAB+'/'+nA+'</span><b>'+pc(nAB/nA)+'</b></div>';
      if(s.union)h+='<div class="hl"><span>P(A ∪ B)</span><b>'+pc((nA+nB-nAB)/100)+'</b></div>';
      const verdict=nAB===0?['rozłączne → zależne','bad']:nAB===nA&&nA<nB?['A ⊂ B → zależne','bad']:Math.abs(nAB/100-nA*nB/1e4)<1e-9?['niezależne','good']:['zależne','bad'];
      h+='<div class="verdict '+verdict[1]+'">'+verdict[0]+'</div>';}
    else if(s.comp)h='<div><span>P(A)</span><b>'+pc(nA/100)+'</b></div><div class="hl"><span>P(A′) = 1 − P(A)</span><b>'+pc(1-nA/100)+'</b></div>';
    stats.innerHTML=h;
    if(voiceOn)speak(s.say,timer?next:null);}
  function tick(now){if(voiceOn){bar.style.width=((k+1)/S.length*100)+'%';timer=requestAnimationFrame(tick);return;}const p=(now-t0)/DUR;bar.style.width=Math.min(100,p*100)+'%';if(p>=1){if(k<S.length-1){go(k+1);t0=now;}else{stop();return;}}timer=requestAnimationFrame(tick);}
  function start(){play.textContent='⏸ Pauza';t0=performance.now();timer=requestAnimationFrame(tick);w.classList.add('playing');go(k===S.length-1?0:k);}
  function stop(){cancelAnimationFrame(timer);timer=0;hush();play.textContent='▶ Odtwórz film';bar.style.width='0';w.classList.remove('playing');}
  play.addEventListener('click',()=>timer?stop():start());
  w.querySelector('.f-next').addEventListener('click',()=>{stop();go(Math.min(S.length-1,k+1));});
  w.querySelector('.f-prev').addEventListener('click',()=>{stop();go(Math.max(0,k-1));});
  go(0);
});

/* quiz: rozłączne / niezależne / zależne */
document.querySelectorAll('.fq').forEach(q=>{const ok=q.dataset.ok;q.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  if(q.classList.contains('done'))return;q.classList.add('done');b.classList.add(b.dataset.a===ok?'right':'wrong');q.querySelector('[data-a="'+ok+'"]').classList.add('right');q.querySelector('.fq-why').hidden=false;
  const box=q.closest('.film-quiz'),all=box.querySelectorAll('.fq').length,done=box.querySelectorAll('.fq.done').length,good=box.querySelectorAll('.fq .right[data-a]').length-0;
  const correct=[...box.querySelectorAll('.fq.done')].filter(x=>x.querySelector('button.wrong')===null).length;
  box.querySelector('.fq-score').textContent='Dobrze: '+correct+' / '+done+(done===all?(correct===all?' — idealnie! 🎉':' — przejrzyj wyjaśnienia przy błędach.'):'');}));});
})();
