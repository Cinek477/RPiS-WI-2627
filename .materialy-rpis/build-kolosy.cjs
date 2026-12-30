'use strict';
const fs=require('node:fs'),path=require('node:path');
const katex=require('./package/dist/katex.js');
const {K:KP}=require('./kolosy-dane.cjs');const {R}=require('./kolosy-prawdziwe.cjs');
const DOK=require('./kolosy-dokladne.cjs');R.forEach(k=>k.tasks.forEach((t,i)=>{const d=DOK[k.tab+'|'+i];if(d)t.steps=d;}));
KP.forEach((k,i)=>k.tab='Próbny '+(i+1));const {S:TR}=require('./kolosy-trening.cjs');const K=R.concat(TR,KP);
K.splice(2,0,require('./kolosy-2026-c.cjs'));
// Zachowaj stare odnośniki i zapisane wyniki po dodaniu zestawu C.
const examId=i=>i===2?'kolos-2026-c':'kolos-'+(i<2?i+1:i);
const root=path.join(__dirname,'..');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math=(t,d=false)=>katex.renderToString(t.trim(),{displayMode:d,output:'mathml',throwOnError:true,strict:'ignore'});
const inline=s=>String(s).split(/(\$[^$]+\$)/g).map(t=>t.length>1&&t.startsWith('$')&&t.endsWith('$')?math(t.slice(1,-1)):esc(t).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')).join('');
const qHtml=q=>{const s=String(q).replace(/^TEORIA\.\s*/,'');const parts=s.split(/\s(?=\([a-e]\)\s)/);
 if(parts.length<2)return '<p class="task-q">'+inline(s)+'</p>';
 const intro=parts.shift();return '<p class="task-q">'+inline(intro)+'</p><ol class="subq">'+parts.map(p=>{const m=/^\(([a-e])\)\s*(?:\[(\d+)\]\s*)?([\s\S]*)$/.exec(p);return '<li><span class="sq-l">'+m[1]+'</span><span class="sq-t">'+inline(m[3])+'</span>'+(m[2]?'<span class="sq-p">'+m[2]+' pkt</span>':'')+'</li>';}).join('')+'</ol>';};
const chName={T:'teoria + dowód',2:'Ω i P',3:'warunkowe',4:'Bayes',5:'zmienna',6:'F i gęstość',7:'E, Var',8:'rozkłady',9:'Y = g(X)'};

const routerLab=require('./router-c.cjs');
const network='<div class="network" role="img" aria-label="Komputery przez router R i równoległe łącza A lub B łączą się z Internetem."><svg viewBox="0 0 480 92" aria-hidden="true"><path d="M91 46H110M201 46H221V22H242M221 46V70H242M329 22H349V70H329M349 46H372" class="blue-line"/><rect class="paper" x="110" y="28" width="91" height="36"/><rect class="blue" x="242" y="5" width="87" height="34"/><rect class="blue" x="242" y="53" width="87" height="34"/><g class="center"><text x="47" y="51">Komputery</text><text x="155" y="51">Router R</text><text x="285" y="27">Łącze A</text><text x="285" y="75">Łącze B</text><text x="422" y="51">Internet</text></g></svg></div>';
const OFF=t=>t.ch===9;
const exam=(k,ki)=>{const total=k.tasks.reduce((s,t)=>s+(OFF(t)?0:t.pts),0);const offN=k.tasks.filter(OFF).length;
 return '<section class="exam" id="'+examId(ki)+'" data-exam="'+ki+'" data-total="'+total+'"'+(ki?' hidden':'')+'>'+
 '<header class="exam-head"><div><p class="eyebrow-dark">'+esc(k.tag)+'</p><h2>'+esc(k.title)+'</h2><p class="muted">'+(k.tasks.length-offN)+' zadań · '+total+' pkt'+(offN?' (+ '+offN+' poza zakresem, nieliczone)':'')+' · 90 minut · kartka i kalkulator. Najpierw rozwiąż wszystko, dopiero potem odkrywaj rozwiązania.</p></div>'+
 '<div class="timer"><output class="t-clock">90:00</output><div class="t-bar"><i></i></div><div class="w-buttons"><button type="button" class="primary t-start">▶ Start</button><button type="button" class="t-end">Zakończ i sprawdź</button></div></div></header>'+
 '<ol class="exam-tasks">'+k.tasks.map((t,ti)=>'<li class="task etask ch-'+t.ch+(OFF(t)?' off':'')+'" id="k'+(ki+1)+'-'+(ti+1)+'" data-pts="'+t.pts+'">'+
  '<header class="task-head"><span class="task-num">'+(ti+1)+'</span><div><p class="task-tags"><span>'+(t.ch==='T'?'TEORIA':'rozdz. '+t.ch+' · '+chName[t.ch])+'</span><span>'+t.pts+' pkt</span></p>'+qHtml(t.q)+(k.tab==='2026 C'&&ti===0?network:'')+'</div></header>'+
  '<div class="solution" hidden>'+(k.tab==='2026 C'&&ti===0?routerLab:'')+'<ol class="steps">'+t.steps.map(([a,b,c],i)=>'<li class="step" hidden><h4><span>Krok '+(i+1)+'</span> '+inline(a)+'</h4>'+(b?'<p>'+inline(b)+'</p>':'')+(c?'<div class="eq" tabindex="0">'+math(c,true)+'</div>':'')+'</li>').join('')+'</ol>'+
  '<div class="step-nav"><button type="button" class="primary" data-next>Pokaż krok 1</button><button type="button" data-prev disabled>Wstecz</button><button type="button" data-all>Całe</button><span class="step-count">0 / '+t.steps.length+'</span></div>'+
  '<div class="answer" hidden><p><strong>Wynik:</strong> '+inline(t.ans)+'</p><p class="trap">Nie wyszło? Wróć do <a href="Kurs-Przyspieszony-RPiS-2-9.html#'+(t.ch==='T'?'teoria">teorii z dowodami':'r'+t.ch+'">rozdziału '+t.ch)+' w kursie</a>.</p></div>'+
  (OFF(t)?'<p class="off-note">⛔ Rozdział 9 (Y = g(X)) — <b>poza zakresem kolosa 1 w 2026</b> (brak w oficjalnych zagadnieniach). Nie liczy się do wyniku — możesz pominąć.</p>':'')+'<div class="grade" role="group" aria-label="Oceń się"><span>Ile punktów sobie dajesz?</span><button type="button" data-g="0">0</button><button type="button" data-g="0.5">połowa ('+(t.pts/2).toString().replace('.',',')+')</button><button type="button" data-g="1">całość ('+t.pts+')</button></div></div>'+
  '<button type="button" class="reveal">Odkryj rozwiązanie</button></li>').join('')+'</ol>'+
 '<div class="exam-result" aria-live="polite"></div></section>';};

const css=['teoria.css','zadania-2.css','kurs.css'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('')+fs.readFileSync(path.join(__dirname,'kolosy.css'),'utf8');
const client=fs.readFileSync(path.join(__dirname,'kolosy-client.js'),'utf8')+fs.readFileSync(path.join(__dirname,'router-client.js'),'utf8');
const html='<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>RPiS — prawdziwe i próbne kolosy (rozdz. 2–9)</title><style>'+css+'</style></head><body id="gora" class="kurs kolosy">'+
'<header class="cover"><div class="cover-grid"><div><p class="eyebrow">RPiS / kolokwium 1 / próbne kolosy</p><h1>Prawdziwe kolosy<br><em>+ 5 próbnych.</em></h1><p class="subtitle">Najpierw prawdziwe kolokwia z lat 2024–2026, potem 5 próbnych. Każdy obejmuje materiał 2–9. Włącz timer, pisz na kartce, potem odkryj rozwiązania krok po kroku i oceń się sam. Wyniki zapisują się w przeglądarce.</p></div>'+
'<div class="cover-map"><p>Twoje wyniki</p><ol class="score-board">'+K.map((k,i)=>'<li><a href="#'+examId(i)+'" data-tab="'+i+'"><span>'+(i+1)+'</span><strong>'+esc(k.tab)+'</strong><em class="sb-score" data-sb="'+i+'">—</em></a></li>').join('')+'</ol></div></div></header>'+
'<nav class="topbar exam-tabs" aria-label="Kolosy">'+K.map((k,i)=>'<button type="button" data-tab="'+i+'"'+(i?'':' aria-selected="true"')+'>'+esc(k.tab)+'</button>').join('')+'<a href="Kurs-Przyspieszony-RPiS-2-9.html">← Kurs</a></nav>'+
'<main class="kurs-main"><section class="block rules"><h2>Zasady (jak na prawdziwym kolosie)</h2><ul><li>90 minut, kartka, kalkulator, tablica rozkładu normalnego.</li><li>Każde zadanie zapisz pełnym rozwiązaniem — za sam wynik na kolosie zwykle nie ma punktów.</li><li>Po czasie: odkrywaj rozwiązania i dawaj sobie punkty uczciwie. <strong>Połowa</strong> = dobra metoda, błąd w rachunkach.</li><li>Skala: &lt;50% → 2,0 · 50% → 3,0 · 60% → 3,5 · 70% → 4,0 · 80% → 4,5 · 90% → 5,0.</li><li><strong>Prawdziwe kolosy mają 100 pkt</strong> i zawsze 10–20 pkt teorii z dowodem — naucz się sekcji „Teoria + dowody” z kursu.</li><li>Kolejność: najpierw 2026 A, B i C (najbliższe twojemu), potem 2025, 2024, na koniec próbne.</li></ul></section>'+
K.map(exam).join('')+
'<footer><p>Zestaw 2026 C: opracowanie na podstawie zdjęcia arkusza. Pozostałe kolosy: treści sparafrazowane z <a href="https://wojtacht.github.io/rpis/">wojtacht.github.io/rpis</a>, rozwiązania krok po kroku nasze (zgodne z wynikami ze strony). Próbne: zadania autorskie, wyniki sprawdzone rachunkiem i symulacją.</p><a href="#gora">Wróć na górę</a></footer></main><script>'+client+'</script></body></html>';
fs.writeFileSync(path.join(root,'Probne-Kolosy-RPiS-2-9.html'),html);console.log('OK',html.length);
