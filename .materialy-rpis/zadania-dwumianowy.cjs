'use strict';
const entries=[
 {title:'Dokładnie dwa orły', n:3,p:50,k:2,mode:'exact',
  question:'Trzy niezależne rzuty uczciwą monetą. Jaka jest szansa na dokładnie dwa orły?',
  steps:[
   ['Co losujemy i co liczymy?','Mamy trzy próby, sukcesem jest orzeł. Czyli n = 3 i p = 1/2. X oznacza liczbę orłów.'],
   ['Co znaczy „dokładnie dwa”?','Liczy się tylko słupek X = 2. Kolejności to OOR, ORO i ROO. Na każdą przypadają dwa orły i jedna reszka.'],
   ['Skąd się bierze mnożenie?','Rzuty są niezależne. Dla każdej kolejności mnożysz 1/2 za pierwszy rzut, 1/2 za drugi i 1/2 za trzeci. Jedna kolejność waży 1/8; dodajesz trzy rozłączne kolejności.']
  ], math:"P(X=2)=3\\cdot\\left(\\frac12\\right)^3=\\frac38=37{,}5\\%", check:'Na wykresie pomarańczowy jest tylko słupek 2.'},
 {title:'Co najwyżej dwa orły',n:3,p:50,k:2,mode:'cdf',
  question:'Znów trzy niezależne rzuty uczciwą monetą. Jaka jest szansa na co najwyżej dwa orły?',
  steps:[
   ['Przetłumacz słowa na wyniki.','„Co najwyżej dwa” oznacza 0, 1 albo 2 — dwa też się liczą. Tym razem potrzebujesz trzech słupków.'],
   ['Policz ich masy.','Zero orłów daje tylko RRR: 1/8. Jeden orzeł może wypaść w jednym z trzech miejsc: 3/8. Dwa orły też dają trzy kolejności: 3/8.'],
   ['Dodaj, nie mnóż.','W tej samej serii nie da się jednocześnie wyrzucić np. jednego i dwóch orłów. To rozłączne możliwości, więc ich prawdopodobieństwa się sumują.']
  ], math:"F(2)=P(X\\le2)=\\frac18+\\frac38+\\frac38=\\frac78=87{,}5\\%", check:'Na wykresie podświetlone są 0, 1 i 2. Kropka na schodku pokazuje F(2).'},
 {title:'Co najmniej dwa orły',n:3,p:50,k:1,mode:'cdf',
  question:'W trzech niezależnych rzutach uczciwą monetą chcesz mieć co najmniej dwa orły. Jak użyć trybu „co najwyżej”?',
  steps:[
   ['Zapisz, które wyniki chcesz.','Co najmniej dwa to 2 lub 3. Wygodnie policzyć resztę i odjąć od 1.'],
   ['Gdzie jest granica dopełnienia?','Reszta to 0 lub 1. Stąd odejmujesz F(1), a nie F(2). Odjęcie F(2) wyrzuciłoby również dwójkę, którą chcesz zostawić.'],
   ['Zsumuj dolne słupki i odejmij.','Zero to 1/8, jeden to 3/8. Razem pomarańczowe słupki na wykresie dają 1/2 — to ta część, której nie chcesz.']
  ], math:"P(X\\ge2)=1-F(1)=1-\\left(\\frac18+\\frac38\\right)=\\frac12=50\\%", check:'Wykres pokazuje F(1); wynik pytania otrzymujesz dopiero po odjęciu tej wartości od 1.'},
 {title:'Co najwyżej jeden sukces przy p = 25%',n:4,p:25,k:1,mode:'cdf',
  question:'W czterech niezależnych próbach sukces za każdym razem ma szansę 25%. Jaka jest szansa na zero lub jeden sukces?',
  steps:[
   ['Policz szansę porażki.','Jeśli sukces to 1/4, porażka to 3/4. Zero sukcesów oznacza cztery porażki, czyli (3/4)⁴ = 81/256.'],
   ['Rozpisz jeden sukces.','Jeden sukces można umieścić w jednym z czterech miejsc. Każda taka kolejność to 1/4 za sukces i (3/4)³ za trzy porażki. Po pomnożeniu przez 4 dostajesz 108/256.'],
   ['Zsumuj dwa słupki.','„Zero lub jeden” oznacza X ≤ 1, czyli F(1). Szanse mają wspólny mianownik 256, więc dodajesz liczniki.']
  ], math:"F(1)=\\frac{81}{256}+\\frac{108}{256}=\\frac{189}{256}\\approx73{,}83\\%", check:'Słupki 0 i 1 mają różne wysokości. Dystrybuanta dodaje ich masy, a nie liczbę słupków.'}
];
module.exports=(math,esc)=>'<section id="zadania-dwumianowy" class="binom-tasks" aria-labelledby="zadania-dwumianowy-tytul"><h3 id="zadania-dwumianowy-tytul">Pierwsza seria zadań: od słupka do dystrybuanty</h3><p>Najpierw zamień słowa z polecenia na wartości X. Potem otwórz rozwiązanie i prześledź każdy krok.</p><ol>'+entries.map(e=>
 '<li class="binom-task"><article><h4>'+esc(e.title)+'</h4><p>'+esc(e.question)+'</p><details class="binom-solution"><summary>Rozwiązanie krok po kroku</summary><ol>'+e.steps.map(([title,text])=>'<li><strong>'+esc(title)+'</strong> '+esc(text)+'</li>').join('')+'</ol><div class="equation" tabindex="0" role="group" aria-label="Wynik zadania">'+math(e.math,true)+'</div><p>'+esc(e.check)+'</p><button hidden type="button" class="binom-preset" data-n="'+e.n+'" data-p="'+e.p+'" data-k="'+e.k+'" data-mode="'+e.mode+'">Pokaż to na wykresie</button></details></article></li>').join('')+'</ol></section>';

