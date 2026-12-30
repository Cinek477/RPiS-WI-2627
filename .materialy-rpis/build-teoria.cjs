'use strict';
const fs = require('node:fs');
const path = require('node:path');
const katex = require('./package/dist/katex.js');
const root = path.join(__dirname, '..');
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math = (tex, displayMode = false) => katex.renderToString(tex.trim(), {displayMode, output:'mathml', throwOnError:true, strict:'ignore'});
const inline = (s, links = true) => {
  const pattern = /(\$[^$\n]+\$|\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https:\/\/[^)\s]+\))/g;
  return s.split(pattern).map(t => {
    if (t.startsWith('$') && t.endsWith('$')) return math(t.slice(1,-1));
    if (t.startsWith('**') && t.endsWith('**')) return '<strong>'+inline(t.slice(2,-2),false)+'</strong>';
    const link = links && /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/.exec(t);
    return link ? '<a href="'+esc(link[2])+'">'+esc(link[1])+'</a>' : esc(t);
  }).join('');
};
const row = s => s.trim().slice(1,-1).split('|').map(x => x.trim());
function markdown(lines, n) {
  let i=0, out='', subsection=0;
  while (i<lines.length) {
    const line=lines[i].trim();
    if (!line) { i++; continue; }
    if (line.startsWith('### ')) {
      out+='<h4 id="t'+n+'-'+(++subsection)+'">'+inline(line.slice(4))+'</h4>'; i++; continue;
    }
    if (line.startsWith('$$')) {
      let tex=line.slice(2); i++;
      while (!tex.endsWith('$$') && i<lines.length) tex+='\n'+lines[i++].trim();
      if (!tex.endsWith('$$')) throw Error('Niezamknięty wzór w lekcji '+n);
      out+='<div class="equation" tabindex="0" role="group" aria-label="Wzór">'+math(tex.slice(0,-2),true)+'</div>'; continue;
    }
    if (line.startsWith('|')) {
      const heads=row(line); i++;
      if(!/^\|\s*:?-+/.test(lines[i] || '')) throw Error('Brak separatora tabeli');
      i++;
      out+='<div class="table-wrap" tabindex="0" role="region" aria-label="Tabela, przewijana w poziomie"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+inline(h)+'</th>').join('')+'</tr></thead><tbody>';
      while (i<lines.length && lines[i].trim().startsWith('|')) {
        const cells=row(lines[i++]);
        if(cells.length!==heads.length) throw Error('Niepoprawna liczba kolumn: '+cells.join(' / '));
        out+='<tr>'+cells.map((c,j)=>j===0?'<th scope="row">'+inline(c)+'</th>':'<td>'+inline(c)+'</td>').join('')+'</tr>';
      }
      out+='</tbody></table></div>'; continue;
    }
    const marker=/^(-|\d+\.) /;
    if (marker.test(line)) {
      const tag=line.startsWith('-')?'ul':'ol';
      out+='<'+tag+'>';
      while(i<lines.length && marker.test(lines[i].trim())) out+='<li>'+inline(lines[i++].trim().replace(marker,''))+'</li>';
      out+='</'+tag+'>'; continue;
    }
    out+='<p>'+inline(line)+'</p>'; i++;
  }
  return out;
}
const T=(x,y,label,c='')=>'<text x="'+x+'" y="'+y+'" class="'+c+'">'+esc(label)+'</text>';
const L=(x,y,x2,y2,c='axis')=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" class="'+c+'"/>';
const R=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="'+c+'"/>';
const C=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';
const P=(d,c)=>'<path d="'+d+'" class="'+c+'"/>';
const {binomialLab,tasks:binomialTasks}=require('./dwumianowy-suwaki.cjs');
const bayes=require('./bayes-suwaki.cjs');
const interactionSteps=require('./animacje-teorii.cjs');
const G=(group,art,reveal=0)=>'<g data-stage-group="'+group+'"'+(reveal?' data-reveal-from="'+reveal+'"':'')+'>'+art+'</g>';
function stageControls(n) {
  const stages=interactionSteps[n];
  if (!stages) return '';
  return '<div class="stage-controls"><div class="stage-header"><span>Przejdź krok po kroku</span><span class="stage-count" aria-live="polite">Krok 1 z '+stages.length+'</span></div>'+
    '<div class="stage-content" aria-live="polite">'+stages.map(([group,title,desc,tex],i)=>
      '<div class="stage-panel" data-active-groups="'+esc(group)+'"'+(i?' hidden':'')+'><h3>'+esc(title)+'</h3><p>'+(n===4?bayes.substitute(desc,esc):esc(desc))+'</p>'+
      (n===4?bayes.stageMath(i):tex?'<div class="stage-math" tabindex="0" role="group" aria-label="Rachunek w tym kroku">'+math(tex,true)+'</div>':'')+'</div>').join('')+
    '</div><div class="stage-buttons" hidden><button type="button" data-prev disabled>Wstecz</button><button type="button" data-next>Następny krok</button></div></div>';
}
const fig=(n,title,caption,art,extra='')=>'<figure class="figure'+(n===4?' bayes-simulator':'')+'"'+(interactionSteps[n]?' data-step-figure="'+n+'" id="animacja-'+n+'"':'')+'><div class="figure-head"><span>Na obrazku</span><strong>'+esc(title)+'</strong></div>'+(n===4?bayes.controls():'')+'<div class="figure-body"><svg viewBox="0 0 510 198" role="img" aria-labelledby="graf'+n+'"><title id="graf'+n+'">'+esc(caption)+'</title>'+art+'</svg>'+stageControls(n)+'</div>'+extra+'<figcaption>'+esc(caption)+'</figcaption></figure>';

const lessons = {
 2: {group:'Zdarzenia', short:'Przestrzeń i szanse', name:'Najpierw ustal, co może wypaść',
 compare:[['Klasyczne','Policz wyniki sprzyjające i wszystkie wyniki. Tylko przy równych szansach.'],['Geometryczne','Przy jednostajnym losowaniu punktu porównaj długości, pola albo objętości.']],
 art:fig(2,'Trzy z sześciu','Przejdź od wszystkich ścianek do wyników sprzyjających. Każde pole ma taką samą wagę.',
 R(23,43,464,100,'outline')+Array.from({length:6},(_,i)=>G(i%2?'even':'odd',R(35+i*75,67,65,56,i%2?'blue':'paper')+T(67+i*75,103,String(i+1),'center digit'))).join('')+T(31,32,'Ω: wszystkie wyniki','muted')+T(255,172,'Zaznaczamy parzyste: 2, 4, 6','center'))},
 3: {group:'Zdarzenia', short:'Warunek i niezależność',name:'Warunek zmienia mianownik',
 compare:[['Rozłączne','Nie mogą zajść jednocześnie. Np. 2 i 6 w tym samym rzucie.'],['Niezależne','Jedno nie zmienia szansy drugiego. Np. orzeł w pierwszym i orzeł w drugim niezależnym rzucie.']],
 art:fig(3,'Przed informacją i po niej','Ten sam rzut. Wszystkie wyniki są możliwe przed informacją; po informacji porównujemy tylko 2, 4 i 6.',
 T(24,56,'Bez warunku')+T(24,111,'Po „parzysta”')+Array.from({length:6},(_,i)=>R(163+i*46,29,39,41,i===5?'orange':'paper')+T(182+i*46,55,''+(i+1),'center')+'<g data-choice="'+(i+1)+'">'+R(163+i*46,84,39,41,i===5?'orange':i%2?'blue':'ghost')+T(182+i*46,110,i%2?''+(i+1):'×','center')+'</g>').join('')+
 T(24,165,'Mianownik: 6 → 3','headline')+T(487,165,'Szansa szóstki: 1/6 → 1/3','right'),'<div class="interaction" id="parzysta"><button hidden type="button" aria-pressed="true" data-even="false">Bez podpowiedzi</button><button hidden type="button" aria-pressed="false" data-even="true">Wiadomo: parzysta</button><output aria-live="polite">Szóstka to 1 z 6 możliwych wyników.</output></div>')},
 4: {group:'Zdarzenia',short:'Prawdopodobieństwo całkowite i Bayes',name:'Z wyniku odczytaj możliwą przyczynę',
 compare:[['Prawdopodobieństwo całkowite','Wśród 1000 śrub wadliwych jest 16. Szansa wady: 16/1000.'],['Twierdzenie Bayesa','Wśród 16 wadliwych śrub 8 pochodzi z linii B. Szansa B pod warunkiem wady: 8/16.']],
 art:fig(4,'Bayes: od 1000 śrub do jednego ułamka','Niebieskie ścieżki pokazują, skąd pochodzą śruby. Pole po prawej zbiera wszystkie wadliwe.',
 G('split',P('M126 96H150L173 51M150 96L173 142','axis'),1)+
 G('total',R(14,72,112,48,'paper')+T(70,102,'1000 śrub','center'))+
 G('A',R(173,20,149,62,'blue')+bayes.svg('labelA',T(247,46,'A: 800 sztuk','center'))+bayes.svg('labelRateA',T(247,68,'1% wadliwych','center small')),1)+
 G('B',R(173,111,149,62,'blue')+bayes.svg('labelB',T(247,137,'B: 200 sztuk','center'))+bayes.svg('labelRateB',T(247,159,'4% wadliwych','center small')),1)+
 G('fromA',P('M322 51H348L369 96','trace').replace('<path ','<path pathLength="1" ')+bayes.svg('labelBadA',T(405,45,'8 z A','center small')),2)+
 G('fromB',P('M322 142H348L369 96','trace').replace('<path ','<path pathLength="1" ')+bayes.svg('labelBadB',T(405,160,'8 z B','center small')),2)+
 G('defects',R(369,72,131,48,'orange')+bayes.svg('labelTotal',T(434,102,'16 wadliwych','center small')),2))},
 5: {group:'Rozkłady',short:'Zmienna losowa',name:'Zmienna losowa to przepis na wynik',
 compare:[['Wynik doświadczenia','Pełna informacja, np. OR: orzeł w pierwszym rzucie, reszka w drugim.'],['Wartość zmiennej','To, co postanowiliśmy zapisać. X(OR) = 1; kolejność nie jest już widoczna.']],
 art:fig(5,'Różne historie, ta sama liczba','Po lewej są historie rzutów, po prawej liczby orłów. Zaznaczenie pokazuje, które historie wkładają masę do danej przegródki.',
 T(29,23,'Wynik rzutów','muted')+T(333,23,'Liczba orłów','muted')+
 ['RR','OR','RO','OO'].map((x,i)=>G('history '+['zero','one','one','two'][i],R(29,36+i*37,73,28,i===1||i===2?'blue':'paper')+T(65,56+i*37,x,'center'))+
 G(['zero','one','one','two'][i],L(102,50+i*37,330,[56,105,105,154][i],'trace').replace('<line ','<line pathLength="1" '))).join('')+
 [0,1,2].map((x,i)=>G(['zero','one','two'][i],R(330,40+i*49,151,32,i===1?'orange':'paper')+T(405,62+i*49,x+'   /   '+['1/4','1/2','1/4'][i],'center'))).join(''))},
 6: {group:'Rozkłady',short:'Dystrybuanta, masa, gęstość',name:'Dystrybuanta zbiera szansę od lewej',
 compare:[['Masa p(x)','W rozkładzie dyskretnym to szansa dokładnie jednego wyniku. Wykres F skacze o tę masę.'],['Gęstość f(x)','W rozkładzie ciągłym odczytujesz pole pod krzywą, nie jej wysokość w punkcie.']],
 art:fig(6,'Przesuń próg na kostce','Zaznaczenie pokazuje, które oczka liczą się do F(x). Przy progu 3 wliczamy dokładnie trzy wyniki.',
 L(51,123,459,123)+T(51,33,'Wyniki uczciwej kostki','muted')+L(221,62,221,126,'threshold')+Array.from({length:6},(_,i)=>'<circle data-die="'+(i+1)+'" cx="'+(85+i*68)+'" cy="106" r="13" class="'+(i<3?'blue':'paper')+'"/>'+T(85+i*68,154,''+(i+1),'center')).join('')+
 T(255,186,'Wliczamy wyniki, które są ≤ x','center muted'),
 '<div class="control"><label for="prog">Próg x</label><input id="prog" type="range" min="0" max="7" step="0.5" value="3"><output id="wynik-progu" for="prog" aria-live="polite">x = 3, F(x) = 3/6</output></div>')},
 7: {group:'Rozkłady',short:'Średnia, rozrzut, kwantyle',name:'Środek i rozrzut mówią o czym innym',
 compare:[['Średnia a mediana','Średnia waży wartości. Mediana rozdziela masę rozkładu na dwie połowy (z uwzględnieniem ewentualnego skoku).'],['Wariancja a odchylenie','Wariancja liczy kwadraty odległości. Odchylenie standardowe to jej pierwiastek, w tych samych jednostkach co X.']],
 art:fig(7,'Ten sam środek, inny rozrzut','Punkty są symetryczne względem 4. Przełącz parę, by porównać odległości od środka.',
 G('center',L(259,42,259,155,'threshold')+T(259,27,'średnia = 4','center')+T(259,180,'4','center'))+
 G('narrow',L(117,72,418,72)+T(27,78,'Wąsko')+C(210,72,10,'blue')+C(308,72,10,'blue')+T(210,103,'3','center')+T(308,103,'5','center'))+
 G('wide',L(117,132,418,132)+T(27,138,'Szeroko')+C(112,132,10,'orange')+C(406,132,10,'orange')+T(112,163,'1','center')+T(406,163,'7','center')))},
 8: {group:'Rozkłady',short:'Najczęstsze rozkłady',name:'Nazwij pytanie, zanim wybierzesz rozkład',
 compare:[['Dwumianowy a geometryczny','„Ile sukcesów w pięciu próbach?” kontra „w której próbie pierwszy sukces?”.'],['Poisson a wykładniczy','Przy stałej intensywności w procesie Poissona: „ile zdarzeń w godzinę?” kontra „ile czasu do pierwszego?”.']],
 art:fig(8,'Jedna seria, trzy sposoby czytania','R oznacza reszkę, O — orła. Przełącz model i zobacz, którą część serii bierzesz pod uwagę.',
 ['R','R','O','O','R'].map((x,i)=>G('all '+(i===0?'first ':'')+(i<3?'until ':'')+(i===2?'stop':''),R(36+i*90,49,78,56,x==='O'?'orange':'paper')+T(75+i*90,84,x,'center digit')+T(75+i*90,37,''+(i+1),'center muted'))).join('')+
 G('count',L(36,123,474,123)+L(36,118,36,128)+L(474,118,474,128)+T(255,151,'Dwumianowy: liczysz całą serię','center'))+
 G('stop',T(255,178,'Geometryczny: stop przy pierwszym O','center')))},
 9: {group:'Przekształcenia',short:'Funkcje zmiennych',name:'Najpierw wróć od wyniku do wejścia',
 compare:[['Metoda dystrybuanty','Tłumaczysz zdarzenie o Y na zdarzenie o X. Dobra także wtedy, gdy funkcja ma kilka gałęzi lub tworzy atom.'],['Transformacja gęstości','Na odwracalnej gałęzi przeliczasz gęstość przez pochodną odwrotności. Przy kilku gałęziach sumujesz wkłady.']],
 art:fig(9,'Kwadrat nie pamięta znaku','Próg Y ≤ 4 wybiera przedział od −2 do 2 na osi X. Liczą się obie strony zera.',
 T(25,41,'Skala wejściowa X','muted')+L(57,90,454,90)+L(115,90,395,90,'blue-line heavy').replace('<line ','<line data-interval="" ')+
 [115,255,395].map((x,i)=>C(x,90,6,i===1?'blue':'orange').replace('<circle ','<circle data-point="'+i+'" ')+T(x,120,['−2','0','2'][i],'center').replace('<text ','<text data-end="'+i+'" ')).join('')+
 P('M115 96Q130 156 255 157M395 96Q380 156 255 157','axis dashed').replace('<path ','<path data-branches="" ')+R(205,145,100,35,'orange')+T(255,168,'Y ≤ 4','center').replace('<text ','<text data-y-label="" '),'<div class="control" id="kwadrat" hidden><label for="prog-y">Próg y</label><input id="prog-y" type="range" min="0" max="9" step="0.25" value="4"><output for="prog-y" aria-live="polite">y = 4: od −2 do 2</output></div>')}
};



const walk = require('./teoria-krok-po-kroku.cjs');
function guided(n, art) {
  const d=walk[n];
  if (!d) throw Error('Brak objaśnienia lekcji '+n);
  const simFirst=n===4;
  return '<p class="lesson-question">'+esc(d.ask)+'</p>'+(n===8?binomialLab(math):'')+(simFirst?art+'<p class="bayes-baseline">Poniższy przykład używa ustawień początkowych: A 80%, B 20%; wady na A 1%, na B 4%.</p>':'')+
    '<div class="lesson-grid"><div class="walk"><h3>Krok po kroku</h3><ol>'+d.steps.map(([title,text])=>'<li><strong>'+esc(title)+'</strong><p>'+inline(text)+'</p></li>').join('')+
    '</ol></div><div class="lesson-visual">'+(simFirst?'':art)+'<div class="calculation"><h3>Rachunek z przykładu</h3><div class="equation" tabindex="0" role="group" aria-label="Rachunek z przykładu">'+math(d.calc,true)+'</div></div></div></div>'+
    '<p class="take"><strong>Co zabrać z tej lekcji?</strong> '+esc(d.take)+'</p>'+
    '<section class="formula-section" aria-labelledby="wzory-'+n+'"><h3 id="wzory-'+n+'">Wzory bez zgadywania symboli</h3>'+d.formulas.map(([title,tex,meaning])=>
    '<article class="formula-item"><div><h4>'+esc(title)+'</h4><p>'+inline(meaning)+'</p></div><div class="formula-display"><div class="formula-scroll" tabindex="0" role="group" aria-label="'+esc(title)+'">'+math(tex,true)+'</div><details class="latex"><summary>Kod LaTeX</summary><pre><code>'+esc(tex)+'</code></pre></details></div></article>').join('')+'</section>';
}

const source=fs.readFileSync(path.join(root,'RPiS-Teoria-02-09.md'),'utf8').replace(/\r/g,'').trim();
const [before, reference]=source.split(/\n---\n/);
const parts=before.split(/^## Lekcja ([2-9])\s*$/m);
if(parts.length!==17 || !reference) throw Error('Niekompletny materiał wejściowy');
const sections=[];
for (let i=1;i<parts.length;i+=2) {
  const num=Number(parts[i]), d=lessons[num], lines=parts[i+1].trim().split('\n');
  const sourceLine=lines.shift();
  const link=/\[(Rozdział [^\]]+)\]\((https:\/\/[^)]+)\)/.exec(sourceLine);
  if (!link) throw Error('Brak źródła lekcji '+num);
  const title=/^\*\*([^*]+)\*\*/.exec(sourceLine)[1];
  sections.push('<section class="lesson" id="lekcja-'+num+'" aria-labelledby="temat-'+num+'"><div class="lesson-label"><span>Lekcja '+num+'</span><span>'+esc(d.group)+'</span></div>'+
    '<header class="lesson-title"><p>'+esc(title)+'</p><h2 id="temat-'+num+'">'+esc(d.name)+'</h2></header>'+
    guided(num,d.art)+
    '<div class="compare"><h3>Nie myl</h3><dl>'+d.compare.map(([a,b])=>'<div><dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>').join('')+'</dl></div>'+
    '<details class="theory"><summary>Pełna teoria: definicje i wzory</summary><div class="theory-content">'+markdown(lines,num)+'<p class="source"><a href="'+esc(link[2])+'">'+esc(link[1])+'</a> ze skryptu AGH</p></div></details>'+(num===8?binomialTasks(math,esc):'')+'</section>');
}
const nav=Object.entries(lessons).map(([num,d])=>'<li><a href="#lekcja-'+num+'"><span>'+num+'</span>'+esc(d.short)+'</a></li>').join('');
const css=fs.readFileSync(path.join(__dirname,'teoria.css'),'utf8');
const client="\nconst boxes=[...document.querySelectorAll('details.theory')];\nconst all=document.querySelector('#wszystko');\nconst sync=()=>all.textContent=boxes.every(b=>b.open)?'Zwiń całą teorię':'Rozwiń całą teorię';\nall.hidden=false;\nall.addEventListener('click',()=>{const open=!boxes.every(b=>b.open);boxes.forEach(b=>b.open=open);sync();});\nboxes.forEach(b=>b.addEventListener('toggle',sync));\nconst slider=document.querySelector('#prog'), output=document.querySelector('#wynik-progu');\nconst figure=slider.closest('figure'), threshold=figure.querySelector('line.threshold');\nconst draw=()=>{const x=Number(slider.value), count=Math.max(0,Math.min(6,Math.floor(x)));\n  output.value='x = '+x.toLocaleString('pl-PL')+', F(x) = '+count+'/6';\n  figure.querySelectorAll('[data-die]').forEach(dot=>dot.setAttribute('class',Number(dot.dataset.die)<=x?'blue':'paper'));\n  const position=85+68*(x-1);threshold.setAttribute('x1',position);threshold.setAttribute('x2',position);\n};\nslider.addEventListener('input',draw);draw();\nlet saved=[];\nwindow.addEventListener('beforeprint',()=>{saved=boxes.map(b=>b.open);boxes.forEach(b=>b.open=true);});\nwindow.addEventListener('afterprint',()=>{boxes.forEach((b,i)=>b.open=saved[i]);sync();});\n\nconst conditioning=document.querySelector('#parzysta');\nconst picks=[...conditioning.querySelectorAll('button')];\nconst conditionOut=conditioning.querySelector('output');\npicks.forEach(btn=>{\n  btn.hidden=false;\n  btn.addEventListener('click',()=>{\n    const even=btn.dataset.even==='true';\n    picks.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));\n    conditioning.closest('figure').querySelectorAll('[data-choice]').forEach(g=>g.classList.toggle('faded',even&&Number(g.dataset.choice)%2===1));\n    conditionOut.value=even?'Szóstka to 1 z 3 wyników: liczą się 2, 4 i 6.':'Szóstka to 1 z 6 możliwych wyników.';\n  });\n});\nconst square=document.querySelector('#kwadrat');\nsquare.hidden=false;\nconst yinput=square.querySelector('input'), squareOut=square.querySelector('output'), drawing=square.closest('figure').querySelector('svg');\nconst loc=x=>x.toLocaleString('pl-PL',{maximumFractionDigits:2});\nlet extent=2, frame=0;\nconst reduced=matchMedia('(prefers-reduced-motion: reduce)');\nconst renderExtent=(v)=>{\n  extent=v;\n  const ends=[255-70*v,255,255+70*v];\n  const segment=drawing.querySelector('[data-interval]');\n  segment.setAttribute('x1',ends[0]);segment.setAttribute('x2',ends[2]);\n  segment.classList.toggle('zero',v===0);\n  [0,2].forEach(i=>{\n    drawing.querySelector('[data-point=\"'+i+'\"]').setAttribute('cx',ends[i]);\n    drawing.querySelector('[data-end=\"'+i+'\"]').setAttribute('x',ends[i]);\n  });\n  drawing.querySelector('[data-branches]').setAttribute('d','M'+ends[0]+' 96Q'+(ends[0]+15)+' 156 255 157M'+ends[2]+' 96Q'+(ends[2]-15)+' 156 255 157');\n};\nconst drawSquare=(event)=>{\n  const y=Number(yinput.value), v=Math.sqrt(y);\n  cancelAnimationFrame(frame);\n  if(!event||reduced.matches){renderExtent(v);}else{\n    const from=extent, start=performance.now();\n    const tick=(now)=>{const t=Math.min(1,(now-start)/160);renderExtent(from+(v-from)*(1-(1-t)**3));if(t<1)frame=requestAnimationFrame(tick);};\n    frame=requestAnimationFrame(tick);\n  }\n  [0,2].forEach(i=>drawing.querySelector('[data-end=\"'+i+'\"]').textContent=v>=0.5?loc(i===0?-v:v):'');\n  drawing.querySelector('[data-y-label]').textContent='Y ≤ '+loc(y);\n  squareOut.value=y===0?'y = 0: jedyne wejście to 0':'y = '+loc(y)+': od '+(Number.isInteger(v)?'':'ok. ')+loc(-v)+' do '+loc(v);\n};\nyinput.addEventListener('input',drawSquare);drawSquare();\n\ndocument.querySelectorAll('[data-step-figure]').forEach(fig=>{\n  const panels=[...fig.querySelectorAll('.stage-panel')];\n  const groups=[...fig.querySelectorAll('[data-stage-group]')];\n  const nav=fig.querySelector('.stage-buttons');\n  const next=nav.querySelector('[data-next]'), prev=nav.querySelector('[data-prev]');\n  const progress=fig.querySelector('.stage-count');\n  let i=0;\n  const render=()=>{\n    const active=new Set(panels[i].dataset.activeGroups.trim().split(/\\s+/));\n    fig.dataset.currentStep=i+1;\n    panels.forEach((p,k)=>p.hidden=k!==i);\n    groups.forEach(g=>{\n      const selected=active.has('*')||g.dataset.stageGroup.split(/\\s+/).some(t=>active.has(t));\n      const revealed=i>=Number(g.dataset.revealFrom||0);\n      g.classList.toggle('is-unrevealed',!revealed);\n      g.classList.toggle('is-dim',!selected);\n      g.classList.toggle('is-active',selected&&revealed);\n    });\n    progress.textContent='Krok '+(i+1)+' z '+panels.length;\n    prev.disabled=i===0;\n    next.textContent=i===panels.length-1?'Od początku':'Następny krok';\n  };\n  next.addEventListener('click',()=>{i=(i+1)%panels.length;render();});\n  prev.addEventListener('click',()=>{i=Math.max(0,i-1);if(i===0)next.focus();render();});\n  nav.hidden=false;render();\n});\n{\n  const lab=document.querySelector('#animacja-4');\n  const a=lab.querySelector('#bayes-share-a'), b=lab.querySelector('#bayes-share-b');\n  const ra=lab.querySelector('#bayes-rate-a'), rb=lab.querySelector('#bayes-rate-b');\n  const fields=[a,b,ra,rb];\n  const reset=lab.querySelector('.bayes-reset');\n  const status=lab.querySelector('.bayes-sr');\n  const number=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:2,useGrouping:false});\n  const rateProb=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:3,useGrouping:false});\n  let announcement='';\n  function updateBayes(changed) {\n    if(changed===b) a.value=100-b.valueAsNumber;\n    else b.value=100-a.valueAsNumber;\n    const shareA=a.valueAsNumber, shareB=b.valueAsNumber;\n    const rateA=Math.round(ra.valueAsNumber*10), rateB=Math.round(rb.valueAsNumber*10);\n    // Keep exact hundredths of an expected screw per 1000, then format for display.\n    const badA100=shareA*rateA, badB100=shareB*rateB, total100=badA100+badB100;\n    const madeA=shareA*10, madeB=shareB*10;\n    const badA=number.format(badA100/100), badB=number.format(badB100/100), total=number.format(total100/100);\n    const exactToTwoDecimals=total100!==0&&(badB100*10000)%total100===0;\n    const result=total100===0?'':(exactToTwoDecimals?'':'≈ ')+number.format(100*badB100/total100)+'%';\n    const labels={shareA,shareB,rateA:number.format(rateA/10),rateB:number.format(rateB/10),madeA,madeB,badA,badB,total,result,\n      probA:rateProb.format(rateA/1000),probB:rateProb.format(rateB/1000),\n      labelA:'A: '+madeA+' sztuk',labelB:'B: '+madeB+' sztuk',\n      labelRateA:number.format(rateA/10)+'% wadliwych',labelRateB:number.format(rateB/10)+'% wadliwych',\n      labelBadA:badA+' z A',labelBadB:badB+' z B',labelTotal:total+' wadliwych'};\n    lab.querySelectorAll('[data-bayes-value]').forEach(node=>{const val=String(labels[node.dataset.bayesValue]);if(node.textContent!==val)node.textContent=val;});\n    lab.querySelectorAll('[data-bayes-nonzero]').forEach(node=>{node.hidden=total100===0;});\n    lab.querySelectorAll('[data-bayes-zero]').forEach(node=>{node.hidden=total100!==0;});\n    fields.forEach(x=>x.setAttribute('aria-valuetext',number.format(x.valueAsNumber)+'%'));\n    announcement='Licznik: '+badB+'. Mianownik: '+total+'. '+(total100===0?'Wynik nieokreślony.':'Szansa, że wadliwa śruba pochodzi z B: '+result+'.');\n  }\n  fields.forEach(field=>{\n    field.addEventListener('input',()=>updateBayes(field));\n    field.addEventListener('change',()=>{updateBayes(field);status.textContent=announcement;});\n  });\n  reset.hidden=false;\n  reset.addEventListener('click',()=>{fields.forEach(field=>field.value=field.defaultValue);updateBayes();status.textContent=announcement;});\n  updateBayes();\n}\n\n"+fs.readFileSync(path.join(__dirname,'dwumianowy-client.js'),'utf8');
const html='<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Rachunek prawdopodobieństwa: osiem lekcji teorii z diagramami i porównaniami."><title>RPiS od podstaw — zeszyt teorii 2–9</title><style>'+css+'</style></head>'+
'<body id="gora"><a class="skip" href="#tresc">Przejdź do treści</a><header class="cover"><div class="cover-grid"><div><p class="eyebrow">RPiS / zeszyt teorii</p><h1>Rachunek<br>prawdopodobieństwa</h1><p class="subtitle">Lekcje 2–9. Konkretne pytania, rachunek krok po kroku i wzory przełożone na zwykły język.</p></div>'+
'<div class="cover-map"><p>Od wyniku do rozkładu</p><ol><li><a href="#lekcja-2"><span>2–4</span><strong>Co może się zdarzyć?</strong></a></li><li><a href="#lekcja-5"><span>5–8</span><strong>Co mierzymy i z jaką szansą?</strong></a></li><li><a href="#lekcja-9"><span>9</span><strong>Co zmieni przekształcenie?</strong></a></li></ol></div></div></header>'+
'<div class="shell"><aside class="contents"><nav aria-label="Spis lekcji"><h2>Spis lekcji</h2><ol>'+nav+'</ol><a class="ref-link" href="#sciaga">Jak dobrać metodę?</a></nav></aside>'+
'<main id="tresc"><div class="read-tools"><p>Nie musisz znać symboli, żeby zacząć. <a href="Kurs-Przyspieszony-RPiS-2-9.html"><strong>Kurs przyspieszony na kolos 1 →</strong></a> · <a href="Zadania-RPiS-Rozdzial-2.html">Zadania z rozdz. 2 →</a></p><button id="wszystko" type="button" hidden>Rozwiń całą teorię</button></div>'+
'<section class="syntax" aria-labelledby="syntax-title"><h2 id="syntax-title">Trzy znaki na początek</h2><dl>'+[['P(A)','szansa, że A zajdzie'],['A\\cap B','A i B naraz'],['P(A\\mid B)','szansa A, jeśli już wiemy, że zaszło B']].map(([a,b])=>'<div><dt>'+math(a)+'</dt><dd>'+esc(b)+'</dd></div>').join('')+'</dl></section>'+sections.join('')+'<section id="sciaga" class="reference">'+markdown(reference.trim().split('\n').map(l=>l.startsWith('### ')?'### '+l.slice(4):l),'sciaga').replace(/<h4[^>]*>(.*?)<\/h4>/,'<h2>$1</h2>')+
'</section><footer><p>Opracowanie na podstawie <a href="https://home.agh.edu.pl/~smolka/rpis-skrypt/">skryptu Smołki z RPiS (AGH)</a>. Linki do źródeł są pod każdą lekcją.</p><a href="#gora">Wróć na górę</a></footer></main></div><script>'+client+'</script></body></html>';
fs.writeFileSync(path.join(root,'Zeszyt-RPiS-Teoria.html'),html);

