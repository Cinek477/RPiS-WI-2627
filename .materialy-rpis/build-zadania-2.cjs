'use strict';
const fs=require('node:fs'), path=require('node:path');
const katex=require('./package/dist/katex.js');
const {tasks,esc}=require('./zadania-2-dane.cjs');
const root=path.join(__dirname,'..');
const math=(tex,display=false)=>katex.renderToString(tex.trim(),{displayMode:display,output:'mathml',throwOnError:true,strict:'ignore'});
const inline=s=>s.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g).map(t=>t.startsWith('$')&&t.endsWith('$')&&t.length>1?math(t.slice(1,-1)):t.startsWith('**')?'<strong>'+esc(t.slice(2,-2))+'</strong>':esc(t)).join('');

// Porównania „z życia” — kasyno, sesja, akademik.
const life={
 '2.1':'Σ to lista zakładów, które bukmacher w ogóle przyjmuje. Jeśli przyjmuje „wygra A”, musi też przyjąć „nie wygra A” — inaczej nie da się zbalansować kursów.',
 '2.2':'Jak regulamin akademika: wpuścisz zasadę „cisza od 22”, to zaraz trzeba dopisać wyjątki, przekroje i sumy — i nagle masz cały kodeks.',
 '2.3':'Bukmacher, który na każde zdarzenie daje „100% pewne”, zbankrutuje po pierwszym zakładzie na oba wyniki meczu: płaci dwa razy za jedną rzecz.',
 '2.4':'Scrabble po imprezie: wylosować z woreczka akurat T-A-T-A to ok. 1 na 420. STATYSTYKA to 1 na 75 600 — mniej więcej jak trafić konkretny numer w rzędzie 75 tys. losów.',
 '2.5':'Dzielicie 10 kawałków pizzy na 3 osoby, każdy dostaje całe kawałki. Tylko 1 na 6 podziałów jest „sprawiedliwy” w sensie trójkąta — nikt nie ma połowy lub więcej.',
 '2.6':'Kostka z Jengi w środku pudełka nigdy nie widzi farby — takich jest 8 z 64.',
 '2.7':'Na ćwiczeniach z 23 osobami jest już ponad 50% szans, że dwie osoby mają urodziny tego samego dnia. W 70-osobowym wykładzie to praktycznie pewniak (99,9%).',
 '2.8':'Hazardzista wybiera mecz ze słabszym rywalem w środku — bo środek jest obowiązkowy. Tak samo w sesji: najłatwiejszy egzamin daj tam, gdzie oblanie kosztuje najwięcej.',
 '2.9':'Rzutki w dużą tarczę z małym bullseye: trafienie poza środek to ~95%. Mała dziesiątka, duże pudło.',
 '2.10':'Zginasz drut na ramkę do zdjęcia z ferii. Jak zegniesz blisko środka albo blisko końca — wyjdzie wąska, chuda ramka o małym polu.',
 '2.11':'Gra „rzuć monetę na deski parkietu” z jarmarku: im większa moneta względem desek, tym gorsze kursy dla gracza. Budka zawsze zarabia.',
 '2.12':'Upuszczasz długopis na parkiet w czytelni. Ten eksperyment pozwala szacować π — historycznie naprawdę tak robiono.',
 '2.13':'Dwie osoby piszą do ciebie na Messengerze w losowych chwilach w ciągu godziny. „Awaria” = dwie wiadomości w odstępie < θ, zanim zdążysz odpisać na pierwszą.',
 '2.14':'Jedna wąska kładka na kampusie, dwie osoby z naprzeciwka. Kto wejdzie, gdy druga jest w połowie — czeka.',
 '2.15':'Ty jedziesz na uczelnię pod górę, kumpel zjeżdża z akademika. Spotkacie się, jeśli obaj jesteście w trasie w tym samym czasie.',
 '2.16':'Łamiesz paluszek na trzy części na ślepo. Szansa, że ułożysz z nich trójkąt — tylko 25%.',
 '2.17':'Trzy osoby siadają losowo przy okrągłym stole w kuchni akademika. Ostrokątny trójkąt (nikt nie jest „na uboczu”) — 1 na 4.',
 '2.18':'Losujesz współczynniki równania jak liczby na ruletce — w 5/6 przypadków masz pierwiastki rzeczywiste, ale oba dodatnie tylko w 1/6.',
 '2.19':'Umawiacie się „gdzieś między 7 a 8 na tramwaj”. Bez dogadania konkretnej godziny — tylko 20% szans, że pojedziecie razem.',
 '2.20':'Trzech kumpli z roku idzie osobno na ten sam tramwaj. Mniej więcej 42% szans, że dokładnie dwóch się spotka, a trzeci pojedzie sam.',
 '2.21':'Czekasz na którykolwiek z 3 autobusów do kampusu. Prawie 70% szans, że coś przyjedzie w ciągu 5 minut — opłaca się mieć kilka linii.',
 '2.22':'Czekasz na ostatniego spóźnialskiego ze swojej trójki. W 58% przypadków przyjdzie po 15 minucie. Stąd zasada: zawsze mów znajomym godzinę wcześniej.',
 '2.23':'Klasyczna gra jarmarczna: wrzuć monetę w kratkę, nie dotykając linii. Przy r/l = 0,3 wygrywasz tylko w 16% — kasyno wygrywa.'
};

const groups=[
 ['A','σ-algebry i aksjomaty','Teoria: jak sprawdzić definicję.',['2.1','2.2','2.3']],
 ['B','Prawdopodobieństwo klasyczne','Liczysz wyniki, bo wszystkie są równie prawdopodobne.',['2.4','2.5','2.6','2.7','2.8','2.20']],
 ['C','Geometryczne: długość i pole','Losowy punkt w odcinku lub figurze: dobra część / całość.',['2.9','2.10','2.11','2.12','2.18','2.23']],
 ['D','Kwadrat czasu i losowe cięcia','Dwie losowe chwile = punkt kwadratu. Rysuj zanim liczysz.',['2.13','2.14','2.15','2.19','2.16','2.17']],
 ['E','Pierwszy, ostatni, dopełnienie','„Co najmniej jeden” → 1 − „żaden”.',['2.21','2.22']]
];
const byId=Object.fromEntries(tasks.map(t=>[t.id,t]));
if(groups.flatMap(g=>g[3]).length!==23||tasks.length!==23)throw Error('Brak zadań');

function task(t){
 const steps=t.steps.map(([title,text,tex,focus],i)=>'<li class="step" data-focus="'+esc(focus||'')+'" hidden><h4><span>Krok '+(i+1)+'</span> '+inline(title)+'</h4>'+(text?'<p>'+inline(text)+'</p>':'')+(tex?'<div class="eq" tabindex="0">'+math(tex,true)+'</div>':'')+'</li>').join('');
 const tryBox=t.choice?'<div class="try" data-choice="'+t.correct+'"><span class="try-label">Twój typ, zanim zobaczysz rozwiązanie:</span>'+t.choice.map((c,i)=>'<button type="button" data-pick="'+i+'">'+esc(c)+'</button>').join('')+'<output></output></div>'
  : t.value!=null?'<form class="try" data-value="'+t.value+'"><label><span class="try-label">Spróbuj sam'+(t.valueLabel?' ('+esc(t.valueLabel)+')':'')+':</span><input inputmode="decimal" placeholder="np. 1/6, 0,167 albo 16,7%" aria-label="Twój wynik"></label><button>Sprawdź</button><output></output></form>':'';
 const sim=t.sim?'<div class="sim" data-sim="'+esc(t.id)+'" data-type="'+t.sim.type+'"'+(t.sim.exact!=null?' data-exact="'+t.sim.exact+'"':'')+(t.sim.U?' data-u="'+t.sim.U+'" data-mode="'+t.sim.mode+'" data-cut="'+t.sim.cut+'"':'')+'><div class="sim-buttons"><button type="button" data-n="1">'+esc(t.sim.label)+': 1 raz</button><button type="button" data-n="300" class="primary">× 300 (animacja)</button><button type="button" data-n="5000">× 5000</button><button type="button" data-reset>Wyczyść</button></div><p class="sim-out" aria-live="polite">Kliknij — zobaczysz, jak częstość zbliża się do wyniku.</p><div class="sim-meter"><i></i><b></b></div></div>':'';
 return '<article class="task" id="z'+t.id.replace('.','-')+'"><header class="task-head"><span class="task-num">'+t.id+'</span><div><p class="task-tags"><span>'+esc(t.tag)+'</span><span>'+esc(t.kind)+'</span></p><p class="task-q">'+inline(t.q)+'</p></div></header>'+
  '<p class="life"><span>Z życia</span>'+inline(life[t.id])+'</p>'+
  '<div class="task-body"><div class="task-fig">'+t.fig+sim+'</div><div class="task-solve">'+tryBox+
  '<p class="idea"><strong>Pomysł:</strong> '+inline(t.idea)+'</p><ol class="steps">'+steps+'</ol>'+
  '<div class="step-nav"><button type="button" class="primary" data-next>Pokaż krok 1</button><button type="button" data-prev disabled>Wstecz</button><button type="button" data-all>Całe rozwiązanie</button><span class="step-count">0 / '+t.steps.length+'</span></div>'+
  '<div class="answer" hidden><p><strong>Wynik:</strong> '+inline(t.answer)+'</p><p class="trap"><strong>Pułapka:</strong> '+inline(t.trap)+'</p></div></div></div></article>';
}

const groupsHtml=()=>groups.map(([L,name,desc,ids])=>'<section class="group" id="grupa-'+L+'"><header class="group-head"><span>'+L+'</span><div><h2>'+esc(name)+'</h2><p>'+esc(desc)+'</p></div></header>'+ids.map(id=>task(byId[id])).join('')+'</section>').join('');
module.exports={groupsHtml};
if(require.main!==module)return;
const css=fs.readFileSync(path.join(__dirname,'teoria.css'),'utf8')+fs.readFileSync(path.join(__dirname,'zadania-2.css'),'utf8');
const client=fs.readFileSync(path.join(__dirname,'zadania-2-client.js'),'utf8')+fs.readFileSync(path.join(__dirname,'collapse.js'),'utf8')+fs.readFileSync(path.join(__dirname,'refs.js'),'utf8');
const toc=groups.map(([L,name,,ids])=>'<li><a href="#grupa-'+L+'"><span>'+L+'</span>'+esc(name)+'</a><div class="toc-ids">'+ids.map(id=>'<a href="#z'+id.replace('.','-')+'">'+id+'</a>').join('')+'</div></li>').join('');
const cheat=[
 ['Klasyczne','P(A)=\\dfrac{\\#A}{\\#\\Omega}','wszystkie wyniki równie prawdopodobne (kostka, karty, losowanie z urny)'],
 ['Geometryczne','P(A)=\\dfrac{|A|}{|\\Omega|}','losowy punkt odcinka / figury; |·| = długość, pole, objętość'],
 ['Dopełnienie','P(A)=1-P(A\')','„co najmniej jeden”, „nie wszystkie”'],
 ['Suma','P(A\\cup B)=P(A)+P(B)-P(A\\cap B)','„A lub B” — nie licz części wspólnej dwa razy'],
 ['Niezależne','P(A\\cap B)=P(A)\\,P(B)','osobne rzuty, osobne autobusy, osobne sety']
];
const html='<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>RPiS — zadania z rozdziału 2, krok po kroku</title><style>'+css+'</style></head><body id="gora" class="zadania-page">'+
'<header class="cover"><div class="cover-grid"><div><p class="eyebrow">RPiS / rozdział 2 / zadania</p><h1>23 zadania<br>krok po kroku</h1><p class="subtitle">Każde zadanie: pomysł w jednym zdaniu, rysunek odsłaniany razem z krokami, symulacja, która „rzuca kośćmi” za ciebie, i pułapka, na której ludzie tracą punkty.</p></div>'+
'<div class="cover-map"><p>Jak z tego korzystać</p><ol class="howto"><li><span>1</span><strong>Przeczytaj treść i wpisz swój strzał</strong></li><li><span>2</span><strong>Klikaj „Następny krok” — rysunek dorysowuje się sam</strong></li><li><span>3</span><strong>Odpal symulację i zobacz, że wynik się zgadza</strong></li></ol></div></div></header>'+
'<div class="shell"><aside class="contents"><nav aria-label="Spis zadań"><h2>Typy zadań</h2><ol>'+toc+'</ol><a class="ref-link" href="Zeszyt-RPiS-Teoria.html#lekcja-2">← Teoria: lekcja 2</a><br><a class="ref-link" href="Kurs-Przyspieszony-RPiS-2-9.html">Kurs przyspieszony 2–9 →</a><div class="progress-box"><p>Twój postęp</p><div class="progress"><i></i></div><p class="progress-text">0 / 23 rozwiązanych</p></div></nav></aside><main id="tresc">'+
'<section class="cheat"><h2>Ściąga na start: 5 wzorów, które rozwiązują cały rozdział</h2><div class="cheat-grid">'+cheat.map(([n,t,w])=>'<div class="cheat-card"><h3>'+n+'</h3><div class="eq">'+math(t,true)+'</div><p>'+esc(w)+'</p></div>').join('')+'</div>'+
'<p class="cheat-note">Zasada ze skryptu: jeśli zadanie nie mówi inaczej, prawdopodobieństwo jest <strong>równo rozłożone</strong> — klasyczne (liczysz) albo geometryczne (mierzysz).</p></section>'+
groups.map(([L,name,desc,ids])=>'<section class="group" id="grupa-'+L+'"><header class="group-head"><span>'+L+'</span><div><h2>'+esc(name)+'</h2><p>'+esc(desc)+'</p></div></header>'+ids.map(id=>task(byId[id])).join('')+'</section>').join('')+
'<footer><p>Zadania sparafrazowane ze skryptu RPiS AGH (rozdz. 2), wyniki zgodne z odpowiedziami w rozdz. 26. <a href="https://home.agh.edu.pl/~smolka/rpis-skrypt/calculus/probability.html">Źródło</a>.</p><a href="#gora">Wróć na górę</a></footer></main></div><script>'+client+'</script></body></html>';
fs.writeFileSync(path.join(root,'Zadania-RPiS-Rozdzial-2.html'),html);
console.log('OK',html.length);
