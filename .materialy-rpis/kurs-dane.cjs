'use strict';
// Kurs przyspieszony RPiS: rozdziały 2–9 (kolokwium 1). Notacja jak u Smołki:
// N(μ,σ) – σ to odchylenie standardowe; Exp(λ) – λ intensywność; Gamma(s,r); Geom(θ) na {1,2,...}.
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Drzewko prawdopodobieństw: gałęzie [etykieta, p, [[liść, p],[liść,p]]]
function tree(branches, opts={}) {
  const W=360, H=Math.max(170, branches.length*92), rows=branches.length*2;
  let s='', leaf=0;
  const y0=H/2, x0=14, x1=128, x2=250;
  s+='<circle cx="'+x0+'" cy="'+y0+'" r="6" class="dot"/>';
  branches.forEach(([lab,p,kids],i)=>{
    const y=(i+0.5)*H/branches.length;
    s+='<g data-g="b'+i+'"><path d="M'+x0+' '+y0+' L'+x1+' '+y+'" class="edge draw" pathLength="1"/><text x="'+((x0+x1)/2-4)+'" y="'+((y0+y)/2-5)+'" class="small center accent">'+esc(p)+'</text><rect x="'+(x1-2)+'" y="'+(y-13)+'" width="'+(lab.length*7.2+14)+'" height="24" rx="6" class="node"/><text x="'+(x1+5)+'" y="'+(y+4)+'" class="small">'+esc(lab)+'</text></g>';
    kids.forEach(([kl,kp,mark],j)=>{
      const yy=y+(j-0.5)*H/branches.length*0.48, xs=x1+lab.length*7.2+12;
      s+='<g data-g="b'+i+' l'+i+j+(mark?' mark':'')+'"><path d="M'+xs+' '+y+' L'+x2+' '+yy+'" class="edge draw'+(mark?' edge-hot':'')+'" pathLength="1"/><text x="'+((xs+x2)/2)+'" y="'+((y+yy)/2-5)+'" class="small center accent">'+esc(kp)+'</text><text x="'+(x2+6)+'" y="'+(yy+4)+'" class="big'+(mark?' hot':'')+'">'+esc(kl)+'</text></g>';
    });
  });
  return '<svg viewBox="0 0 '+W+' '+H+'" class="task-svg" role="img" aria-label="Drzewko prawdopodobieństw">'+s+'</svg>';
}

const chapters=[
{n:2, title:'Przestrzeń i prawdopodobieństwo', short:'Ω, zdarzenia, P', time:'3 h', weight:'zawsze na kolosie',
 life:'Kasyno ustala listę zakładów (σ-algebra) i kursy (P). Jeśli kursy na wszystkie wyniki nie sumują się do 1 — ktoś na tym zarobi bez ryzyka.',
 must:['Rozpoznać: klasyczne (liczysz) czy geometryczne (mierzysz).','Sprawdzić, czy rodzina zbiorów jest σ-algebrą.','Liczyć z dopełnienia: „co najmniej jeden” = 1 − „żaden”.','Rysować kwadrat czasu dla dwóch losowych chwil.'],
 formulas:[
  ['Klasyczne','P(A)=\\frac{\\#A}{\\#\\Omega}','Wszystkie wyniki równie prawdopodobne. Kostka, karty, urna.'],
  ['Geometryczne','P(A)=\\frac{|A|}{|\\Omega|}','Losowy punkt: długość, pole, objętość.'],
  ['Dopełnienie','P(A\')=1-P(A)','Najczęstszy skrót w całym kolosie.'],
  ['Suma','P(A\\cup B)=P(A)+P(B)-P(A\\cap B)','„lub” — nie licz części wspólnej 2×.'],
  ['Ciągi monotoniczne','A_1\\subset A_2\\subset\\dots\\Rightarrow P\\left(\\bigcup A_i\\right)=\\lim P(A_i)','Ciągłość miary — pytanie teoretyczne.']
 ],
 widget:'link2'},
{n:3, title:'Prawdopodobieństwo warunkowe i niezależność', short:'P(A|B), niezależność', time:'4 h', weight:'bardzo częste',
 life:'„Jaka szansa, że zdasz, jeśli wiesz, że chodziłeś na ćwiczenia?” — warunek wyrzuca z mianownika wszystkich, którzy nie chodzili.',
 must:['Liczyć $P(A|B)$ jako ułamek: część wspólna / warunek.','Reguła łańcuchowa: mnożenie „krok po kroku”.','Sprawdzać niezależność: $P(A\\cap B)=P(A)P(B)$ — dla 3 zdarzeń 4 równości!','Rozróżniać: rozłączne ≠ niezależne.','Niezależność warunkowa: $P(A,B|C)=P(A|C)P(B|C)$ — i że NIE wynika z niej zwykła niezależność (ani odwrotnie).','Dowodzić prostych własności: rozłączne ⇒ zależne, $A\\subset B$ ⇒ $P(A)=0$ lub $P(B)=1$, dopełnienia niezależnych są niezależne.'],
 formulas:[
  ['Warunkowe','P(A|B)=\\frac{P(A\\cap B)}{P(B)}','Nowa Ω to B. Liczysz, jaka część B leży w A.'],
  ['Mnożenie','P(A\\cap B)=P(A|B)\\,P(B)','Drzewko: mnożysz wzdłuż gałęzi.'],
  ['Łańcuch','P(A_1,\\dots,A_k)=P(A_1|A_2..A_k)\\cdots P(A_{k-1}|A_k)P(A_k)','Losowanie bez zwracania karta po karcie.'],
  ['Niezależne','P(A\\cap B)=P(A)P(B)\\iff P(A|B)=P(A)','Informacja o B nic nie zmienia.'],
  ['3 zdarzenia','P(ABC)=P(A)P(B)P(C)\\ \\text{oraz wszystkie pary}','Parami niezależne ≠ niezależne (czworościan!).'],
  ['Warunkowa niezależność','P(A,B|C)=P(A|C)\\,P(B|C)','„Jak już wiem C, to A nic nie mówi o B”.'],
  ['Konsekwencje (Tw. 3.4)','P(A|B,C)=P(A|C),\\quad P(A,B,C)=P(C)P(A|C)P(B|C)','Podstawa naiwnego Bayesa i zadań 4.8–4.9.'],
  ['Własności (Tw. 3.3)','A\\perp\\varnothing,\\ A\\perp\\Omega;\\quad A\\perp B\\Rightarrow A\'\\perp B\'','Rozłączne o dodatnich P są zawsze zależne.']
 ],
 widget:'venn'},
{n:4, title:'Prawdopodobieństwo całkowite i Bayes', short:'całkowite, Bayes', time:'4 h', weight:'pewniak na kolosie',
 life:'Test na COVID przed sesją wyszedł pozytywnie. Panika? Jeśli choroba jest rzadka, większość pozytywów to fałszywe alarmy. Bayes to matematyczne „nie panikuj, policz”.',
 must:['Rozpisać układ zupełny (np. chory / zdrowy).','Policzyć $P(B)$ z prawdopodobieństwa całkowitego — to jest mianownik Bayesa.','Odwrócić warunek wzorem Bayesa.','Najpewniejsza metoda: wyobraź sobie 1000 osób (lub 10 000).'],
 formulas:[
  ['Całkowite','P(B)=\\sum_i P(B|A_i)P(A_i)','Suma po wszystkich „przyczynach”.'],
  ['Bayes','P(A_k|B)=\\frac{P(B|A_k)P(A_k)}{\\sum_i P(B|A_i)P(A_i)}','Licznik: jedna ścieżka. Mianownik: wszystkie ścieżki do B.'],
  ['Czułość / swoistość','P(+|\\text{chory}),\\quad P(-|\\text{zdrowy})','Fałszywie dodatni = 1 − swoistość.']
 ],
 widget:'bayes'},
{n:5, title:'Zmienne losowe', short:'X: Ω → ℝ', time:'1,5 h', weight:'podstawa do 6–9',
 life:'Zmienna losowa to „kasjer”: każdemu wynikowi ruletki przypisuje kwotę wypłaty. Różne wyniki mogą dać tę samą kwotę.',
 must:['Wypisać wszystkie wartości X i dla każdej zsumować szanse wyników.','Sprawdzić: suma $p(x)$ = 1.'],
 formulas:[
  ['Rozkład','P_X(A)=P(X\\in A)=P(\\{\\omega: X(\\omega)\\in A\\})','Przenosisz szansę z Ω na oś liczb.'],
  ['Funkcja prawdopodobieństwa','p(x)=P(X=x),\\quad\\sum_x p(x)=1','Tabelka: wartość → szansa.']
 ],
 widget:'dice'},
{n:6, title:'Dystrybuanta, masa, gęstość', short:'F, p, f', time:'4 h', weight:'zawsze: „wyznacz c i F”',
 life:'Dystrybuanta to pasek postępu sesji: ile procent „szansy” już zaliczyłeś do progu x. Nigdy się nie cofa i kończy na 100%.',
 must:['Znaleźć stałą c z warunku $\\int f=1$ (lub $\\sum p=1$).','Policzyć F przedziałami — pamiętaj o „doklejaniu” wartości z poprzedniego przedziału.','Sprawdzić, czy funkcja jest dystrybuantą: niemalejąca, prawostronnie ciągła, granice 0 i 1.','$P(a<X\\le b)=F(b)-F(a)$; dla ciągłych $P(X=a)=0$.'],
 formulas:[
  ['Dystrybuanta','F(x)=P(X\\le x)','Niemalejąca, prawostronnie ciągła, od 0 do 1.'],
  ['Z gęstości','F(x)=\\int_{-\\infty}^{x}f(t)\\,dt,\\qquad f=F\'','Pole pod gęstością do x.'],
  ['Przedział','P(a<X\\le b)=F(b)-F(a)','Dla ciągłych końce nie mają znaczenia.'],
  ['Skok','P(X=a)=F(a)-F(a^-)','Atom = pionowy skok dystrybuanty.']
 ],
 widget:'cdf'},
{n:7, title:'Wartość oczekiwana, wariancja, kwantyle', short:'E, Var, mediana', time:'4 h', weight:'zawsze',
 life:'Wartość oczekiwana to średnia wypłata na zakład w kasynie przy milionie gier. Dla ruletki jest ujemna — dlatego kasyno stoi.',
 must:['Liczyć $EX$ i $EX^2$, potem $Var X=EX^2-(EX)^2$.','Mediana / kwartyle: rozwiąż $F(q)=p$ (ciągłe) albo szukaj skoku (dyskretne).','Liniowość: $E(aX+b)=aEX+b$, $Var(aX+b)=a^2Var X$.','Wiedzieć, kiedy E nie istnieje (Cauchy!).'],
 formulas:[
  ['E dyskretna','EX=\\sum_x x\\,p(x)','Punkt podparcia huśtawki.'],
  ['E ciągła','EX=\\int x f(x)\\,dx,\\quad Eg(X)=\\int g(x)f(x)\\,dx','Nie trzeba znać rozkładu g(X)!'],
  ['Wariancja','Var X=E(X-\\mu)^2=EX^2-(EX)^2','Średni kwadrat odległości od środka.'],
  ['Liniowość','E(aX+b)=aEX+b,\\quad Var(aX+b)=a^2Var X','Przesunięcie nie zmienia rozrzutu.'],
  ['Kwantyl','P(X<q_p)\\le p\\le P(X\\le q_p)','Ciągłe: po prostu F(q_p)=p.'],
  ['Czebyszew','P(|X-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{\\varepsilon^2}','Ogon zawsze ograniczony wariancją.']
 ],
 widget:'balance'},
{n:8, title:'Często spotykane rozkłady', short:'Bin, Geom, Pois, Exp, N…', time:'5 h', weight:'najwięcej punktów',
 life:'Bin: ile trafionych pytań na teście ABCD przy strzelaniu. Geom: w którym podejściu zdasz. Pois: ile maili od prowadzącego w tygodniu. Exp: ile czekasz na autobus. N: wynik kolosa całego roku.',
 must:['Rozpoznać rozkład po słowach z treści (tabela niżej).','Znać E i Var każdego na pamięć.','Przybliżenie Poissonem: n duże, p małe, λ = np.','Normalny: standaryzacja $Z=\\frac{X-\\mu}{\\sigma}$ i tablice Φ.'],
 formulas:[
  ['Dwumianowy Bin(n,θ)','P(X=k)=\\binom nk\\theta^k(1-\\theta)^{n-k},\\ EX=n\\theta,\\ Var=n\\theta(1-\\theta)','Liczba sukcesów w n próbach.'],
  ['Geometryczny Geom(θ)','P(X=k)=(1-\\theta)^{k-1}\\theta,\\ k\\ge1,\\ EX=\\tfrac1\\theta,\\ Var=\\tfrac{1-\\theta}{\\theta^2}','Numer próby z pierwszym sukcesem.'],
  ['Poisson Pois(λ)','P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\ EX=Var X=\\lambda','Liczba zdarzeń w okresie.'],
  ['Jednostajny U(a,b)','f=\\tfrac1{b-a},\\ EX=\\tfrac{a+b}2,\\ Var=\\tfrac{(b-a)^2}{12}','Każdy punkt odcinka tak samo.'],
  ['Wykładniczy Exp(λ)','f=\\lambda e^{-\\lambda x},\\ F=1-e^{-\\lambda x},\\ EX=\\tfrac1\\lambda,\\ Var=\\tfrac1{\\lambda^2}','Czas czekania, brak pamięci.'],
  ['Gamma(s,r)','f=\\frac{r^s}{\\Gamma(s)}x^{s-1}e^{-rx},\\ EX=\\tfrac sr,\\ Var=\\tfrac s{r^2}','Suma s wykładniczych; Gamma(1,r)=Exp(r).'],
  ['Normalny N(μ,σ)','EX=\\mu,\\ Var=\\sigma^2,\\ P(X\\le x)=\\Phi\\left(\\tfrac{x-\\mu}{\\sigma}\\right)','σ to odchylenie, nie wariancja!']
 ],
 widget:'explorer'},
{n:9, title:'Funkcje zmiennych losowych', short:'Y = g(X)', time:'3 h', weight:'1 zadanie na kolosie',
 life:'Masz rozkład czasu nauki X, a interesuje cię „ocena” Y = g(X). Nie zgadujesz — przeliczasz, które X dają dane Y.',
 must:['Dyskretne: zsumuj szanse wszystkich x z tym samym g(x).','Ciągłe: METODA DYSTRYBUANTY — $F_Y(y)=P(g(X)\\le y)$, przetłumacz na zdarzenie o X.','Monotoniczna g: wzór z pochodną odwrotności.','Uważaj na atomy: min, max, obcięcia, funkcje schodkowe.'],
 formulas:[
  ['Metoda dystrybuanty','F_Y(y)=P(g(X)\\le y)=P(X\\in g^{-1}((-\\infty,y]))','Zawsze działa. Na kolosie — domyślna.'],
  ['Transformacja gęstości','f_Y(y)=f_X(h(y))\\,|h\'(y)|,\\quad h=g^{-1}','Gdy g ściśle monotoniczna.'],
  ['Liniowa','Y=aX+b:\\ f_Y(y)=\\tfrac1{|a|}f_X\\left(\\tfrac{y-b}a\\right)','U(1,3)·2 = U(2,6).'],
  ['Całkowa','Y=F(X)\\sim\\mathcal U(0,1)','Generowanie liczb losowych.']
 ],
 widget:'transform'}
];

// Zadania ze skryptu (rozdz. 3–9) – rozwiązania krok po kroku.
// [tytuł kroku, tekst, tex blokowy]
const problems={
3:[
 {id:'P3.1',q:'(Przykład 3.1) Losujemy liczbę z $[-2,2]$. Jaka jest szansa, że $|x|<1$, jeśli wiadomo, że $x>\\frac12$?',
  steps:[['Zdarzenia','$A=(-1,1)$, $B=(\\frac12,2]$, $A\\cap B=(\\frac12,1)$. Długość Ω = 4.',''],['Warunek = nowa Ω','Liczysz, jaką część B zajmuje A∩B — czwórka się skraca.','P(A|B)=\\frac{|A\\cap B|}{|B|}=\\frac{1/2}{3/2}=\\frac13']],
  ans:'$\\frac13$', value:1/3},
 {id:'3.1',q:'Fabryka: 5% elementów ma wady, a wśród elementów bez wad 70% to I gatunek. Jaka szansa, że losowy element jest I gatunku?',
  fig:tree([['bez wad','0,95',[['I gat.','0,7',1],['II gat.','0,3']]],['wada','0,05',[['II gat.','1']]]]),
  steps:[['Układ zdarzeń','W — wada, I — I gatunek. Elementy z wadą nie są I gatunku (domyślne założenie).','P(W\')=0{,}95,\\quad P(I|W\')=0{,}7'],
   ['Mnożenie wzdłuż gałęzi','I gatunek możliwy tylko na gałęzi „bez wad”.','P(I)=P(I|W\')P(W\')=0{,}7\\cdot0{,}95=0{,}665']],
  ans:'$0{,}665$', value:0.665},
 {id:'3.2',q:'Losujemy dwie liczby z $[0,6]$. A: suma ≤ 6, B: druga ≥ kwadrat pierwszej. Oblicz $P(B|A)$.',
  fig:'<svg viewBox="0 0 260 250" class="task-svg" role="img" aria-label="Kwadrat 6 na 6, trójkąt A i obszar nad parabolą"><rect x="40" y="15" width="200" height="200" class="region-all"/><g data-step="1" data-g="A"><path d="M40 215 L240 215 L40 15 Z" class="region-good"/><text x="80" y="190" class="small">A: x+y ≤ 6</text></g><g data-step="2" data-g="AB"><path d="M40 215 '+Array.from({length:21},(_,i)=>{const x=i*0.1;return 'L'+(40+x*200/6).toFixed(1)+' '+(215-x*x*200/6).toFixed(1);}).join(' ')+' L106.7 81.7 L40 15 Z" class="region-hot"/><text x="50" y="70" class="small accent">A∩B</text></g><path d="M40 215 '+Array.from({length:25},(_,i)=>{const x=i*0.1;return 'L'+(40+x*200/6).toFixed(1)+' '+(215-x*x*200/6).toFixed(1);}).join(' ')+'" class="curve"/><rect x="40" y="15" width="200" height="200" class="frame"/><text x="140" y="240" class="tick center">x (0–6)</text><text x="112" y="75" class="tiny">(2,4)</text></svg>',
  steps:[['Mianownik: P(A)','Kwadrat 6×6, pole 36. A to trójkąt pod prostą $x+y=6$: pole 18.','P(A)=\\tfrac{18}{36}=\\tfrac12'],
   ['Licznik: A∩B','Parabola $y=x^2$ przecina prostą $y=6-x$ w $x=2$. Część wspólna: między parabolą a prostą dla $x\\in[0,2]$.','|A\\cap B|=\\int_0^2(6-x-x^2)\\,dx=12-2-\\tfrac83=\\tfrac{22}3'],
   ['Dzielenie','Warunek = nowa Ω. Dzielisz pola, mianownik 36 się skraca.','P(B|A)=\\frac{22/3}{18}=\\frac{11}{27}']],
  ans:'$\\frac{11}{27}\\approx0{,}407$', value:11/27},
 {id:'3.3',q:'Rodzina ma dwoje dzieci. Wiadomo, że jedno z nich to chłopiec urodzony we wtorek. Jaka jest szansa, że drugie to dziewczynka?',
  steps:[['Wynik elementarny','Każde dziecko: (płeć, dzień) — 14 równie prawdopodobnych możliwości. Para dzieci: $14^2=196$ wyników.',''],
   ['Warunek B: „jest chłopiec-wtorek”','Dopełnienie: żadne dziecko nie jest chłopcem-wtorkiem: $13^2=169$. Zatem $\\#B=196-169=27$.',''],
   ['A∩B: chłopiec-wtorek + dziewczynka','Dziewczynka (7 dni) może być pierwsza lub druga, chłopiec-wtorek na drugim miejscu: $2\\cdot7=14$.',''],
   ['Wynik','','P=\\frac{14}{27}\\approx0{,}519']],
  ans:'$\\frac{14}{27}$ (bez „wtorku” byłoby $\\frac23$ — ta dziwna informacja naprawdę zmienia wynik)', value:14/27,
  note:'Uwaga: w niektórych wersjach pytają o „drugie to chłopiec” — wtedy $\\frac{13}{27}$.'},
 {id:'3.4',q:'$\\Omega=[0,4]^2$. A: $1\\le y\\le2$, B: $3\\le y\\le4$, C: $3\\le x\\le4$. Czy A, B, C są niezależne? Parami niezależne?',
  fig:'<svg viewBox="0 0 240 240" class="task-svg" role="img" aria-label="Kwadrat 4 na 4 z pasami A, B, C"><rect x="20" y="20" width="200" height="200" class="region-all"/><g data-g="A"><rect x="20" y="120" width="200" height="50" class="region-good"/><text x="30" y="150" class="small">A</text></g><g data-g="B"><rect x="20" y="20" width="200" height="50" class="region-blue"/><text x="30" y="50" class="small">B</text></g><g data-g="C"><rect x="170" y="20" width="50" height="200" class="region-hot"/><text x="190" y="205" class="small">C</text></g><rect x="20" y="20" width="200" height="200" class="frame"/></svg>',
  steps:[['Pojedyncze','Każdy pas ma pole 4 z 16.','P(A)=P(B)=P(C)=\\tfrac14'],
   ['Pary','A i B leżą w rozłącznych pasach: $P(A\\cap B)=0\\ne\\frac1{16}$. A∩C i B∩C to kwadraciki 1×1: $\\frac1{16}=\\frac14\\cdot\\frac14$ ✓.',''],
   ['Wniosek','A i B są zależne, więc nie są nawet parami niezależne — tym bardziej nie są niezależne. (A,C) i (B,C) są niezależne.','']],
  ans:'Nie są niezależne ani parami niezależne (psuje para A, B).'},
 {id:'3.5',q:'Wykaż: jeśli A i B się wykluczają i $P(A),P(B)>0$, to są zależne.',
  steps:[['Lewa strona','Rozłączne: $A\\cap B=\\varnothing$.','P(A\\cap B)=0'],['Prawa strona','Iloczyn dodatnich liczb.','P(A)P(B)>0'],['Wniosek','$0\\ne P(A)P(B)$, więc warunek niezależności nie zachodzi. Intuicja: jak wiem, że zaszło A, to wiem na 100%, że B NIE zaszło — to maksymalna zależność.','']],
  ans:'Rozłączne (o dodatnich P) ⇒ zależne. Typowe pytanie „prawda/fałsz”.'},
 {id:'3.6',q:'Wykaż: jeśli A i B są niezależne oraz $A\\subset B$, to $P(A)=0$ albo $P(B)=1$.',
  steps:[['Zawieranie','$A\\subset B$, więc $A\\cap B=A$.',''],['Niezależność','','P(A)=P(A\\cap B)=P(A)P(B)\\Rightarrow P(A)\\bigl(1-P(B)\\bigr)=0'],['Iloczyn zero','Któryś czynnik jest zerem: $P(A)=0$ lub $P(B)=1$.','']],
  ans:'Z równości $P(A)(1-P(B))=0$.'},
 {id:'3.7',q:'Wykaż: jeśli A i B są niezależne, to $A\'$ i $B\'$ też są niezależne.',
  steps:[['De Morgan','','P(A\'\\cap B\')=P\\bigl((A\\cup B)\'\\bigr)=1-P(A\\cup B)'],['Wzór na sumę + niezależność','','1-P(A)-P(B)+P(A)P(B)'],['Rozłóż na czynniki','','=\\bigl(1-P(A)\\bigr)\\bigl(1-P(B)\\bigr)=P(A\')P(B\')']],
  ans:'Dopełnienia niezależnych są niezależne (tak samo $A$ i $B\'$).'},
 {id:'3.8',q:'Jeden strzał trafia w cel z szansą 2/3. Strzela niezależnie 20 osób. Jaka szansa, że cel zostanie trafiony?',
  steps:[['Dopełnienie','„Trafiony” = co najmniej jeden trafił. Dopełnienie: wszyscy spudłowali.',''],
   ['Niezależność → mnożenie','Każdy pudłuje z szansą 1/3.','P=1-\\left(\\tfrac13\\right)^{20}\\approx0{,}9999999997']],
  ans:'$1-3^{-20}$', value:1-Math.pow(3,-20)},
 {id:'3.9',q:'Czworościan: ściany biała, czerwona, zielona i jedna w trzy kolory. B, C, Z — upadek na ścianę z danym kolorem. Czy są niezależne? Parami?',
  steps:[['Pojedyncze','Każdy kolor jest na 2 ścianach z 4.','P(B)=P(C)=P(Z)=\\tfrac12'],
   ['Pary','Dwa kolory naraz ma tylko ściana pasiasta: $\\frac14=\\frac12\\cdot\\frac12$ ✓ — parami niezależne.',''],
   ['Trójka','Trzy kolory naraz też tylko pasiasta: $\\frac14\\ne\\frac18$.','P(B\\cap C\\cap Z)=\\tfrac14\\ne\\tfrac18']],
  ans:'Parami niezależne, ale nie niezależne. Klasyczny kontrprzykład.'},
 {id:'3.10',q:'Szukanie przypadkowe: losujemy niezależnie punkty z D; „cel” S ma $0<|S|<|D|$. Ile losowań trzeba, żeby z szansą co najmniej δ któryś punkt trafił w S?',
  steps:[['Jedno losowanie','Trafienie z szansą $p=\\frac{|S|}{|D|}$ (geometryczne).',''],['Dopełnienie + niezależność','Żaden z n nie trafił: $(1-p)^n$.','1-(1-p)^n\\ge\\delta\\iff(1-p)^n\\le1-\\delta'],['Logarytm — UWAGA na znak','$\\ln(1-p)<0$, więc dzieląc odwracasz nierówność.','n\\ge\\frac{\\ln(1-\\delta)}{\\ln\\left(1-\\frac{|S|}{|D|}\\right)}']],
  ans:'$n\\ge\\frac{\\ln(1-\\delta)}{\\ln(1-|S|/|D|)}$ (zgodne z odpowiedzią w skrypcie)'},
 {id:'3.11',q:'Jak w 3.10: $D=[0,1]^N$, S — kostka o boku 0,1. Minimalne n dla $\\delta=0{,}9$ i $N=1,3,10,20$.',
  steps:[['p zależy od wymiaru','$p=0{,}1^N$.',''],['Wstaw do wzoru','','n\\ge\\frac{\\ln0{,}1}{\\ln(1-0{,}1^N)}\\approx\\frac{2{,}3026}{0{,}1^N}\\ \\text{(dla dużych N)}'],['Liczby','N=1: 21,85 → 22. N=3: 2301,4 → 2302. N=10: ok. $2{,}3\\cdot10^{10}$. N=20: ok. $2{,}3\\cdot10^{20}$.','']],
  ans:'22; 2302; ≈2,3·10¹⁰; ≈2,3·10²⁰ — „przekleństwo wymiaru”'},
 {id:'W3',q:'(Niezależność warunkowa) W kieszeni są dwie monety: uczciwa i krzywa ($P(O)=0{,}9$). Losujesz monetę i rzucasz nią dwa razy. Czy rzuty są niezależne? A pod warunkiem wiedzy, którą monetę masz?',
  steps:[['Pod warunkiem monety','Jak już wiesz, którą monetę trzymasz, rzuty są niezależne: $P(O_1,O_2|K)=0{,}9\\cdot0{,}9$. To jest niezależność warunkowa względem wyboru monety.',''],['Bez tej wiedzy','Prawdopodobieństwo całkowite:','P(O_1)=\\tfrac12\\cdot\\tfrac12+\\tfrac12\\cdot0{,}9=0{,}7,\\quad P(O_1,O_2)=\\tfrac12\\cdot\\tfrac14+\\tfrac12\\cdot0{,}81=0{,}53'],['Porównaj','$0{,}53\\ne0{,}7^2=0{,}49$ — rzuty są ZALEŻNE. Orzeł w pierwszym rzucie sugeruje krzywą monetę, więc podbija szansę orła w drugim.','P(O_2|O_1)=\\tfrac{0{,}53}{0{,}7}\\approx0{,}757>0{,}7']],
  ans:'Warunkowo niezależne, ale bezwarunkowo zależne. Z niezależności warunkowej NIE wynika zwykła niezależność.', choice:['Niezależne','Zależne'], correct:1}
],
4:[
 {id:'4.1',q:'Pudełko 1: 10 ciastek z czekoladą, 30 bez. Pudełko 2: 20 i 20. Losujemy pudełko (½–½), potem ciastko. Wyszło bez czekolady. Jaka szansa, że z pudełka 1?',
  fig:tree([['pudełko 1','1/2',[['bez czek.','3/4',1],['z czek.','1/4']]],['pudełko 2','1/2',[['bez czek.','1/2',1],['z czek.','1/2']]]]),
  steps:[['Ścieżki do „bez czekolady”','Pudełko 1: $\\frac12\\cdot\\frac34=\\frac38$. Pudełko 2: $\\frac12\\cdot\\frac12=\\frac14$.',''],
   ['Mianownik = suma ścieżek','','P(\\text{bez})=\\tfrac38+\\tfrac14=\\tfrac58'],
   ['Bayes','Twoja ścieżka / wszystkie ścieżki.','P(1|\\text{bez})=\\frac{3/8}{5/8}=\\frac35']],
  ans:'$\\frac35$', value:0.6},
 {id:'4.2',q:'Test: czułość 80%, swoistość 70%. Choruje 1% populacji. Ryszard ma wynik pozytywny. Jaka szansa, że jest chory?',
  fig:tree([['chory','0,01',[['+','0,8',1],['−','0,2']]],['zdrowy','0,99',[['+','0,3',1],['−','0,7']]]]),
  steps:[['Przetłumacz dane','Czułość $P(+|C)=0{,}8$. Swoistość $P(-|Z)=0{,}7$, więc fałszywy alarm $P(+|Z)=0{,}3$.',''],
   ['Wszystkie pozytywne','','P(+)=0{,}8\\cdot0{,}01+0{,}3\\cdot0{,}99=0{,}008+0{,}297=0{,}305'],
   ['Bayes','','P(C|+)=\\frac{0{,}008}{0{,}305}\\approx0{,}026']],
  ans:'$\\approx2{,}6\\%$', value:0.008/0.305},
 {id:'4.3',q:'Test myli się u 10% chorych i 20% zdrowych. Zachorowalność 2%. Bernard ma wynik pozytywny. Szansa, że jest chory?',
  fig:tree([['chory','0,02',[['+','0,9',1],['−','0,1']]],['zdrowy','0,98',[['+','0,2',1],['−','0,8']]]]),
  steps:[['Dane','„Myli się u chorych” = wynik ujemny: $P(+|C)=0{,}9$. „Myli się u zdrowych” = wynik dodatni: $P(+|Z)=0{,}2$.',''],
   ['Bayes','','P(C|+)=\\frac{0{,}9\\cdot0{,}02}{0{,}9\\cdot0{,}02+0{,}2\\cdot0{,}98}=\\frac{0{,}018}{0{,}214}\\approx0{,}084']],
  ans:'$\\approx8{,}4\\%$', value:0.018/0.214},
 {id:'4.4',q:'Dwa opakowania cukierków (typ I i II), nie wiemy które jest które. Z każdego bierzemy po cukierku: jeden żółty, drugi zielony. Typ I: 20% żółtych, 10% zielonych. Typ II: 14% żółtych, 20% zielonych. Jaka szansa, że żółty jest z typu I?',
  steps:[['Dwie hipotezy','H₁: żółty z I, zielony z II. H₂: żółty z II, zielony z I. Przed losowaniem obie po ½.',''],
   ['Wiarygodności','','P(\\text{dane}|H_1)=0{,}2\\cdot0{,}2=0{,}04,\\quad P(\\text{dane}|H_2)=0{,}14\\cdot0{,}1=0{,}014'],
   ['Bayes (½ się skraca)','','P(H_1|\\text{dane})=\\frac{0{,}04}{0{,}04+0{,}014}=\\frac{20}{27}\\approx0{,}741']],
  ans:'$\\frac{20}{27}\\approx0{,}741$', value:20/27},
 {id:'4.5',q:'Elvis miał brata bliźniaka. Bliźnięta jednojajowe to ok. 8% bliźniąt. Jaka szansa, że byli jednojajowi?',
  fig:tree([['jednojajowe','0,08',[['2 chłopców','1/2',1],['inaczej','1/2']]],['dwujajowe','0,92',[['2 chłopców','1/4',1],['inaczej','3/4']]]]),
  steps:[['Co wiemy?','Obaj są chłopcami. Jednojajowe mają tę samą płeć: 2 chłopców z szansą ½. Dwujajowe: płcie niezależne, $\\frac12\\cdot\\frac12=\\frac14$.',''],
   ['Bayes','','P(J|\\text{2 chł.})=\\frac{0{,}08\\cdot\\frac12}{0{,}08\\cdot\\frac12+0{,}92\\cdot\\frac14}=\\frac{0{,}04}{0{,}27}=\\frac4{27}\\approx0{,}148']],
  ans:'$\\frac4{27}\\approx14{,}8\\%$', value:4/27},
 {id:'4.6',q:'Monty Hall: 3 bramki, samochód za jedną. Wybierasz A, prowadzący (wie, gdzie auto) otwiera pustą B i proponuje zmianę na C. Zmieniać?',
  steps:[['Hipotezy','Auto za A, B, C — każda ⅓.',''],
   ['Jak często Monty otwiera B?','Auto za A: Monty losuje B lub C → ½. Auto za B: nigdy. Auto za C: musi otworzyć B → 1.',''],
   ['Bayes','','P(A|B\\text{ otw.})=\\frac{\\frac13\\cdot\\frac12}{\\frac13\\cdot\\frac12+0+\\frac13\\cdot1}=\\frac13,\\qquad P(C|B\\text{ otw.})=\\frac23']],
  ans:'Zmieniać! Wygrywasz z szansą $\\frac23$.', choice:['Zmieniam','Zostaję','Bez różnicy'], correct:0},
 {id:'4.7',q:'Mrugający Monty: gdy gracz wskazał bramkę z autem, Monty mruga z szansą 3/5, gdy pustą — z szansą 3/13. Monty otworzył B i mrugnął. Zmieniać?',
  steps:[['Ścieżka „auto za A”','Otwiera B z szansą ½, mruga 3/5.','\\tfrac13\\cdot\\tfrac12\\cdot\\tfrac35=\\tfrac1{10}'],
   ['Ścieżka „auto za C”','Musi otworzyć B; gracz wskazał pustą → mruga 3/13.','\\tfrac13\\cdot1\\cdot\\tfrac3{13}=\\tfrac1{13}'],
   ['Porównaj','','P(A|\\cdot)=\\frac{1/10}{1/10+1/13}=\\frac{13}{23}>\\frac12']],
  ans:'Nie zmieniaj: zostając wygrywasz z szansą $\\frac{13}{23}\\approx0{,}565$.', choice:['Zmieniam','Zostaję'], correct:1},
 {id:'4.9',q:'Pożar: P = 0,1. Czujnik dymu: 0,9 przy pożarze / 0,05 bez. Czujnik temperatury: 0,8 / 0,1 (warunkowo niezależne). Alarm: 0,95 (oba), 0,75 (tylko dym), 0,6 (tylko temp.), 0,1 (żaden). Alarm się włączył. Szansa pożaru?',
  steps:[['P(alarm | pożar)','Rozpisz 4 stany czujników przy pożarze: oba $0{,}72$, tylko dym $0{,}18$, tylko temp. $0{,}08$, żaden $0{,}02$.','0{,}72\\cdot0{,}95+0{,}18\\cdot0{,}75+0{,}08\\cdot0{,}6+0{,}02\\cdot0{,}1=0{,}869'],
   ['P(alarm | brak pożaru)','Stany: oba $0{,}005$, dym $0{,}045$, temp. $0{,}095$, żaden $0{,}855$.','0{,}00475+0{,}03375+0{,}057+0{,}0855=0{,}181'],
   ['Bayes','','P(F|\\text{alarm})=\\frac{0{,}1\\cdot0{,}869}{0{,}1\\cdot0{,}869+0{,}9\\cdot0{,}181}=\\frac{0{,}0869}{0{,}2498}\\approx0{,}348']],
  ans:'$\\approx0{,}348$', value:0.0869/0.2498}
],
5:[
 {id:'5.1',q:'X = |różnica oczek| w rzucie dwiema kostkami. Wyznacz rozkład X.',
  steps:[['Ω','36 równie prawdopodobnych par.',''],
   ['Zliczaj po przekątnych','Różnica 0: 6 par (przekątna). Różnica 1: 2·5=10. Różnica 2: 2·4=8. 3: 6. 4: 4. 5: 2.',''],
   ['Tabela','Kontrola: $6+10+8+6+4+2=36$ ✓.','p(0)=\\tfrac6{36},\\ p(1)=\\tfrac{10}{36},\\ p(2)=\\tfrac8{36},\\ p(3)=\\tfrac6{36},\\ p(4)=\\tfrac4{36},\\ p(5)=\\tfrac2{36}']],
  ans:'$p(0)=\\frac6{36}$, $p(1)=\\frac{10}{36}$, $p(2)=\\frac8{36}$, $p(3)=\\frac6{36}$, $p(4)=\\frac4{36}$, $p(5)=\\frac2{36}$. Sumy narastające (gotowe do dystrybuanty): $F(0)=\\frac6{36}$, $F(1)=\\frac{16}{36}$, $F(2)=\\frac{24}{36}$, $F(3)=\\frac{30}{36}$, $F(4)=\\frac{34}{36}$, $F(5)=1$.'},
 {id:'5.2',q:'Rzucasz kostką; przy szóstce rzucasz drugi raz i sumujesz. Kierunek: suma mod 4 = 0 → N, 1 → E, 2 → S, 3 → W. Rozkład kierunku?',
  steps:[['Możliwe sumy','1–5: każda z szansą $\\frac16$. Po szóstce: 7–12, każda $\\frac1{36}$.',''],
   ['Grupuj resztami','N: 4, 8, 12 → $\\frac16+\\frac2{36}=\\frac8{36}$. E: 1, 5, 9 → $\\frac{13}{36}$. S: 2, 10 → $\\frac7{36}$. W: 3, 7, 11 → $\\frac8{36}$.','']],
  ans:'N $\\frac29$, E $\\frac{13}{36}$, S $\\frac7{36}$, W $\\frac29$.'}
],
6:[
 {id:'6.3',q:'Dla jakiego c funkcja $f(x)=\\frac{c}{x^4}$ dla $|x|\\ge1$ (0 poza) jest gęstością? Oblicz $P(X>2)$.',
  steps:[['Całka = 1','Z symetrii dwa ogony po $\\int_1^\\infty x^{-4}dx=\\frac13$.','\\int f=\\frac{2c}3=1\\Rightarrow c=\\frac32'],
   ['Ogon','','P(X>2)=\\int_2^\\infty\\tfrac32x^{-4}dx=\\tfrac32\\cdot\\tfrac1{3\\cdot8}=\\tfrac1{16}']],
  ans:'$c=\\frac32$, $P(X>2)=\\frac1{16}$', value:1/16},
 {id:'6.4',q:'$f(x)=a(1-x)$ na $[0,1]$, $a(x-1)$ na $[1,2]$. Znajdź a i dystrybuantę.',
  steps:[['Stała','Dwa trójkąty po $\\frac a2$.','a=1'],
   ['F na [0,1]','','F(x)=\\int_0^x(1-t)dt=x-\\tfrac{x^2}2'],
   ['F na [1,2] — doklej F(1)!','$F(1)=\\frac12$, potem dodajesz pole od 1 do x.','F(x)=\\tfrac12+\\tfrac{(x-1)^2}2'],
   ['Całość','$F=0$ dla $x<0$, $F=1$ dla $x>2$.','']],
  ans:'$a=1$; $F$ jak wyżej.', value:1, label:'a'},
 {id:'6.7',q:'Kiedy $f(x)=ae^{b|x|}$ jest gęstością? Dla wybranej pary policz $P(|X|<1)$ i $P(X>3)$.',
  steps:[['Warunki','Całka skończona tylko dla $b<0$. Wtedy $\\int=\\frac{2a}{-b}=1$.','b<0,\\quad a=-\\tfrac b2'],
   ['Wybierz b = −1','$f=\\frac12e^{-|x|}$ (rozkład Laplace’a).',''],
   ['Liczby','','P(|X|<1)=1-e^{-1}\\approx0{,}632,\\qquad P(X>3)=\\tfrac12e^{-3}\\approx0{,}025']],
  ans:'$b<0,\\ a=-b/2$; dla $b=-1$: 0,632 i 0,025.'},
 {id:'6.8',q:'Znajdź c, dla którego $f(x)=\\frac{c}{1+x^2}$ jest gęstością. Wyznacz F.',
  steps:[['Całka','','\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^2}=\\pi\\Rightarrow c=\\frac1\\pi'],
   ['Dystrybuanta','','F(x)=\\frac12+\\frac1\\pi\\operatorname{arctg}x']],
  ans:'$c=\\frac1\\pi$ (rozkład Cauchy’ego).', value:1/Math.PI, label:'c'}
],
7:[
 {id:'7.1',q:'E i Var dla X z zadania 5.1 (|różnica oczek|).',
  steps:[['EX','','EX=\\frac{0\\cdot6+1\\cdot10+2\\cdot8+3\\cdot6+4\\cdot4+5\\cdot2}{36}=\\frac{70}{36}=\\frac{35}{18}'],
   ['EX²','','EX^2=\\frac{10+32+54+64+50}{36}=\\frac{210}{36}=\\frac{35}6'],
   ['Wariancja','','Var X=\\frac{35}6-\\left(\\frac{35}{18}\\right)^2=\\frac{665}{324}\\approx2{,}05']],
  ans:'$EX=\\frac{35}{18}\\approx1{,}94$, $Var X=\\frac{665}{324}\\approx2{,}05$', value:35/18, label:'EX'},
 {id:'7.2',q:'Dla X z 6.4: wartość oczekiwana, mediana, wariancja, kwartyle, asymetria.',
  steps:[['Symetria','Gęstość jest symetryczna względem 1: $EX=1$, mediana $=1$, skośność $=0$.',''],
   ['Wariancja','','Var X=\\int_0^2(x-1)^2|x-1|\\,dx=2\\int_0^1u^3du=\\tfrac12'],
   ['Dolny kwartyl','$F(q)=\\frac14$ na $[0,1]$: $q-\\frac{q^2}2=\\frac14\\Rightarrow q^2-2q+\\frac12=0$.','q_{1/4}=1-\\tfrac1{\\sqrt2}\\approx0{,}293,\\qquad q_{3/4}=1+\\tfrac1{\\sqrt2}\\approx1{,}707']],
  ans:'$EX=1$, med $=1$, $Var=\\frac12$, kwartyle $1\\mp\\frac{1}{\\sqrt2}$, skośność 0.', value:0.5, label:'Var'},
 {id:'7.6',q:'Wartość oczekiwana i mediana rozkładu Cauchy’ego z 6.8.',
  steps:[['E','$\\int|x|\\frac{1}{\\pi(1+x^2)}dx$ rozbiega się jak $\\int\\frac{dx}{x}$.','EX\\ \\text{nie istnieje}'],
   ['Mediana','$F(0)=\\frac12$.','q_{1/2}=0']],
  ans:'E nie istnieje, mediana = 0. „Średnia” może nie istnieć, mediana zawsze istnieje.'}
],
8:[
 {id:'8.1',q:'Urządzenie: 500 elementów, każdy psuje się w roku z szansą 0,002 (niezależnie). Szansa, że zepsują się co najmniej 3: (a) dokładnie, (b) Poissonem.',
  steps:[['Model','Liczba awarii $X\\sim Bin(500;\\,0{,}002)$. „Co najmniej 3” → dopełnienie: 0, 1, 2.',''],
   ['Dokładnie','','P=1-\\left[0{,}998^{500}+500\\cdot0{,}002\\cdot0{,}998^{499}+\\tbinom{500}2 0{,}002^2\\,0{,}998^{498}\\right]\\approx0{,}0801'],
   ['Poisson','$n$ duże, $p$ małe: $\\lambda=np=1$.','P\\approx1-e^{-1}\\left(1+1+\\tfrac12\\right)=1-\\tfrac{2{,}5}e\\approx0{,}0803']],
  ans:'$\\approx0{,}0801$ (Poisson: 0,0803)', value:0.0801},
 {id:'8.2',q:'Liczba goli drużyny w meczu ~ Pois(2). Szansa na co najmniej 5 goli?',
  steps:[['Dopełnienie','','P(X\\ge5)=1-e^{-2}\\left(1+2+\\tfrac{4}{2}+\\tfrac{8}{6}+\\tfrac{16}{24}\\right)=1-7e^{-2}\\approx0{,}0527']],
  ans:'$1-7e^{-2}\\approx0{,}053$', value:1-7*Math.exp(-2)},
 {id:'8.3',q:'Czas zużycia czołgu T ~ Gamma, $ET=20$, $Var T=5$. Oblicz $P(T>23)$.',
  steps:[['Parametry z momentów','$\\frac sr=20$, $\\frac s{r^2}=5$. Dzielisz: $r=\\frac{20}5=4$, potem $s=80$.','T\\sim Gamma(80,4)'],
   ['Liczenie','Całka numeryczna (R: 1 - pgamma(23, 80, 4)). Szybki szacunek: przybliżenie normalne $\\frac{23-20}{\\sqrt5}\\approx1{,}34$ → ok. 0,09.','P(T>23)\\approx0{,}094']],
  ans:'$\\approx0{,}094$', value:0.094},
 {id:'8.5',q:'Rzucasz czworościenną kostką; przy 4 rzucasz znowu (bez limitu). X = suma wszystkich wyników. Oblicz EX.',
  steps:[['Równanie na E','Pierwszy rzut daje średnio 2,5. Z szansą ¼ (wypadła 4) gra „zaczyna się od nowa” i dokładasz kolejne E.','E=2{,}5+\\tfrac14E'],
   ['Rozwiąż','','E=\\frac{2{,}5}{3/4}=\\frac{10}3']],
  ans:'$\\frac{10}3$', value:10/3},
 {id:'8.6',q:'Rzucasz dwiema monetami; przy dwóch orłach powtarzasz. X = liczba wszystkich orłów. EX?',
  steps:[['Ten sam trik','Jedna runda daje średnio 1 orła; z szansą ¼ gramy dalej.','E=1+\\tfrac14E\\Rightarrow E=\\tfrac43']],
  ans:'$\\frac43$', value:4/3},
 {id:'8.7',q:'Wybuchająca kostka K-ścienna: przy wyniku K rzucasz ponownie i dodajesz. E? Co dla K → ∞?',
  steps:[['Równanie','','E=\\tfrac{K+1}2+\\tfrac1KE\\ \\Rightarrow\\ E=\\frac{K(K+1)}{2(K-1)}'],
   ['Granica','$E-\\frac{K+1}2=\\frac{K+1}{2(K-1)}\\to\\frac12$. Wybuchanie daje średnio pół oczka ekstra.','']],
  ans:'$\\frac{K(K+1)}{2(K-1)}$; zysk z „wybuchu” → ½.'},
 {id:'8.8',q:'Dwa rzuty monetą. Jeśli jest orzeł — X = liczba orłów; jeśli dwie reszki — X losujemy z U[0,4]. Dystrybuanta, mediana, kwartyle. Ciągły?',
  steps:[['Mieszanka','$P(X=1)=\\frac12$, $P(X=2)=\\frac14$, a z szansą ¼ gęstość $\\frac14\\cdot\\frac14=\\frac1{16}$ na $[0,4]$.',''],
   ['F przedziałami','','F(x)=\\begin{cases}0&x<0\\\\ \\tfrac x{16}&0\\le x<1\\\\ \\tfrac x{16}+\\tfrac12&1\\le x<2\\\\ \\tfrac x{16}+\\tfrac34&2\\le x<4\\\\1&x\\ge4\\end{cases}'],
   ['Kwantyle w skokach','F skacze w 1 z $\\frac1{16}$ do $\\frac9{16}$ — tu siedzą $q_{1/4}$ i mediana. W 2 skok z $\\frac58$ do $\\frac78$ — tu $q_{3/4}$.','q_{1/4}=1,\\quad q_{1/2}=1,\\quad q_{3/4}=2']],
  ans:'Nieciągły (atomy w 1 i 2). $q_{1/4}=q_{1/2}=1$, $q_{3/4}=2$.'}
],
9:[
 {id:'9.1',q:'X: wartości ±1 (po ¼), ±2 (po ⅛), ±3, ±4 (po 1/16). Rozkład $Y=X^2-4$.',
  steps:[['Zgrupuj x dające to samo y','$\\pm1\\to-3$, $\\pm2\\to0$, $\\pm3\\to5$, $\\pm4\\to12$.',''],
   ['Dodaj szanse','','P(Y=-3)=\\tfrac12,\\ P(Y=0)=\\tfrac14,\\ P(Y=5)=\\tfrac18,\\ P(Y=12)=\\tfrac18']],
  ans:'$-3:\\frac12$, $0:\\frac14$, $5:\\frac18$, $12:\\frac18$'},
 {id:'9.2',q:'Rozkład $Y=2X$ dla (a) $X\\sim\\mathcal U(1,3)$, (b) $X\\sim Exp(2)$.',
  steps:[['(a)','Rozciągnięcie odcinka $(1,3)$ dwa razy.','Y\\sim\\mathcal U(2,6)'],
   ['(b) metoda dystrybuanty','','F_Y(y)=P(X\\le\\tfrac y2)=1-e^{-2\\cdot y/2}=1-e^{-y}\\Rightarrow Y\\sim Exp(1)']],
  ans:'$\\mathcal U(2,6)$ i $Exp(1)$ — mnożenie przez 2 dzieli intensywność przez 2.'},
 {id:'9.4',q:'Krawędź sześcianu $L\\sim\\mathcal U(0,a)$. Gęstość objętości $V=L^3$ i $P(a<V<2a)$.',
  steps:[['Dystrybuanta','$v\\in(0,a^3)$:','F_V(v)=P(L^3\\le v)=P(L\\le\\sqrt[3]v)=\\frac{\\sqrt[3]v}a'],
   ['Gęstość','','f_V(v)=\\frac1{3a\\,v^{2/3}},\\quad v\\in(0,a^3)'],
   ['Przedział','(dla $a\\ge\\sqrt2$, żeby $2a\\le a^3$)','P(a<V<2a)=\\frac{\\sqrt[3]{2a}-\\sqrt[3]a}{a}=a^{-2/3}(\\sqrt[3]2-1)']],
  ans:'$f_V=\\frac{1}{3a v^{2/3}}$; $P=a^{-2/3}(\\sqrt[3]2-1)$'},
 {id:'9.9',q:'$X\\sim\\mathcal N(0,1)$, $Y=1$ dla $x<-1$, $2$ dla $|x|\\le1$, $3$ dla $x>1$. Rozkład Y.',
  steps:[['Funkcja schodkowa → Y dyskretna','','P(Y=1)=\\Phi(-1)\\approx0{,}159,\\ P(Y=2)=\\Phi(1)-\\Phi(-1)\\approx0{,}683,\\ P(Y=3)=1-\\Phi(1)\\approx0{,}159']],
  ans:'0,159 / 0,683 / 0,159 — reguła „68%” z rozkładu normalnego.'},
 {id:'9.11',q:'Bateria: czas życia ~ Exp, średnio 5 lat, ale po 10 latach i tak ją wymieniamy. Dystrybuanta T, $P(T=10)$, czy ciągły?',
  steps:[['Model','$T=\\min(X,10)$, $X\\sim Exp(\\frac15)$.',''],
   ['F','','F_T(t)=\\begin{cases}0&t<0\\\\1-e^{-t/5}&0\\le t<10\\\\1&t\\ge10\\end{cases}'],
   ['Atom w 10','Wszystkie baterie żyjące dłużej trafiają do T = 10.','P(T=10)=P(X\\ge10)=e^{-2}\\approx0{,}135']],
  ans:'Skok $e^{-2}$ w $t=10$ → rozkład nie jest ciągły.', value:Math.exp(-2)},
 {id:'9.12',q:'X ma ciągłą, rosnącą dystrybuantę F. Rozkład $Y=F(X)$?',
  steps:[['Metoda dystrybuanty','Dla $y\\in(0,1)$:','P(F(X)\\le y)=P(X\\le F^{-1}(y))=F(F^{-1}(y))=y'],
   ['Wniosek','','Y\\sim\\mathcal U(0,1)']],
  ans:'$\\mathcal U(0,1)$'}
]};

// Szybki test na koniec
const quiz=[
 ['Rzucasz 3 razy kostką. Szansa, że choć raz wypadnie 6?',['1/2','91/216','3/6','1/216'],1,'1 − (5/6)³ = 91/216. „Choć raz” → dopełnienie.'],
 ['A, B rozłączne, P(A), P(B) > 0. Są niezależne?',['Tak, zawsze','Nie, nigdy','Zależy od P'],1,'P(A∩B)=0 ≠ P(A)P(B) > 0. Rozłączne = maksymalnie zależne.'],
 ['P(B|A)=0,9, P(A)=0,01, P(B|A′)=0,1. P(A|B)≈?',['0,9','0,083','0,009','0,5'],1,'0,009 / (0,009 + 0,099) ≈ 0,083. Rzadka przyczyna „przegrywa” mimo dobrego testu.'],
 ['F(x) skacze w x=2 z 0,3 do 0,7. Co to znaczy?',['P(X=2)=0,4','P(X≤2)=0,4','f(2)=0,4','X ciągła'],0,'Wysokość skoku = masa atomu.'],
 ['f(x)=cx na [0,2]. c = ?',['1','1/2','2','1/4'],1,'∫₀² cx dx = 2c = 1.'],
 ['Var(3X − 5), jeśli Var X = 2?',['1','6','18','13'],2,'Var(aX+b) = a²·Var X = 9·2.'],
 ['X ~ Geom(1/4). EX = ?',['1/4','3','4','16'],2,'EX = 1/θ: średnio 4 próby do pierwszego sukcesu.'],
 ['X ~ N(10, 2). P(X ≤ 14) = ?',['Φ(2)','Φ(4)','Φ(1)','Φ(14)'],0,'Standaryzacja: (14 − 10)/2 = 2. Drugi parametr to σ!'],
 ['Liczba telefonów na godzinę: średnio 3. Rozkład?',['Bin','Geom','Pois(3)','Exp(3)'],2,'Liczba zdarzeń w okresie → Poisson.'],
 ['Czas do następnego telefonu (średnio 3 na godz.)?',['Exp(3)','Exp(1/3)','Pois(3)','U(0,3)'],0,'Czas między zdarzeniami Poissona ~ Exp(λ), średnio 1/3 h = 20 min.'],
 ['X ~ Exp(λ). Funkcja tworząca momenty to M(t) = λ/(λ − t). Dla jakich t?',['dla każdego t','t < λ','t > λ','t ≠ 0'],1,'Całka z e^{(t−λ)x} jest skończona tylko gdy t − λ < 0. Na kolosie ZAWSZE podaj dziedzinę.'],
 ['Czekasz na tramwaj już 10 min, czas czekania ~ Exp(λ). Szansa, że poczekasz jeszcze ≥ 5 min?',['P(T > 15)','P(T > 5)','P(T > 10)','1/2'],1,'Brak pamięci: P(T > 15 | T > 10) = P(T > 5).']
];

// Plan nauki na 36 h (z snem)
const plan=[
 [
  "Wieczór 1",
  "20:00–20:20",
  "Diagnoza: zrób szybki test (12 pytań) na dole strony bez nauki. Zobaczysz, co już umiesz."
 ],
 [
  "Wieczór 1",
  "20:20–22:00",
  "Rozdz. 2 na stronie z zadaniami: 2.4–2.8, potem 2.13–2.17 i 2.21–2.22. Najpierw strzał, potem kroki, potem symulacja."
 ],
 [
  "Wieczór 1",
  "22:00–22:15",
  "Przerwa. Wstań, woda, telefon odłożony."
 ],
 [
  "Wieczór 1",
  "22:15–00:30",
  "Rozdz. 3: wzory + widżet z prostokątami A i B, zadania 3.1–3.9. Przy każdym rysuj drzewko."
 ],
 [
  "Wieczór 1",
  "00:30–01:00",
  "Teoria + dowody: miara probabilistyczna (własności), tw. o p. całkowitym, Bayes. Na kolosie to 10–20 pkt za darmo. Potem spać."
 ],
 [
  "Dzień 2",
  "9:00–9:20",
  "Rozgrzewka: 3 zadania z wczoraj (np. 2.14, 3.2, 3.9) bez podglądu."
 ],
 [
  "Dzień 2",
  "9:20–11:30",
  "Rozdz. 4 (Bayes): widżet z 1000 osób, potem 4.1–4.9. Każde zadanie: drzewko → suma ścieżek → dzielenie."
 ],
 [
  "Dzień 2",
  "11:30–11:45",
  "Przerwa."
 ],
 [
  "Dzień 2",
  "11:45–13:30",
  "Rozdz. 5–6: kostki → X, potem „wyznacz c i F” (6.3, 6.4, 6.7, 6.8). Bonus: zadania z rozdz. 6 z kolosów 2–3 (bez timera)."
 ],
 [
  "Dzień 2",
  "13:30–14:15",
  "Obiad. Bez ekranu."
 ],
 [
  "Dzień 2",
  "14:15–15:45",
  "Rozdz. 7: huśtawka (E, Var, mediana), zadania 7.1, 7.2, 7.6. Wzór Var = EX² − (EX)² do kartki."
 ],
 [
  "Dzień 2",
  "15:45–16:00",
  "Przerwa."
 ],
 [
  "Dzień 2",
  "16:00–17:30",
  "Rozdz. 8, część 1: tabela rozkładów na pamięć (eksplorator!), zadania 8.1 i 8.2."
 ],
 [
  "Wieczór 2",
  "20:00–21:00",
  "Rozdz. 8, część 2: 8.3, 8.5–8.8 + FUNKCJA TWORZĄCA MOMENTY (8.9) — na kolosach 2026 było za nią 15 pkt."
 ],
 [
  "Wieczór 2",
  "21:00–22:30",
  "Teoria z dowodami (sekcja „Teoria + dowody”) + funkcja tworząca momenty jeszcze raz (8.9). Rozdział 9 jest POZA zakresem kolosa — pomiń go."
 ],
 [
  "Wieczór 2",
  "22:30–22:45",
  "Przerwa."
 ],
 [
  "Wieczór 2",
  "22:45–00:15",
  "PRAWDZIWY KOLOS 2026 A na stronie „Kolosy” — timer, kartka, zero podglądu. (Jutro rano, jeśli zdążysz: 2026 B.)"
 ],
 [
  "Wieczór 2",
  "00:15–00:45",
  "Odkryj rozwiązania, oceń się przyciskami. Każde zadanie z zerem → link do rozdziału w kursie."
 ],
 [
  "Wieczór 2",
  "00:45–01:00",
  "Tylko kartka ze wzorami i „pułapki”. Nic nowego. Spać."
 ]
];

// Rozpoznawanie typu zadania
const recognize=[
 ['„losowo wybrany punkt / chwila z przedziału”','geometryczne: pole / pole','2'],
 ['„wszystkie wyniki jednakowo prawdopodobne”, karty, kostki','klasyczne: zliczanie','2'],
 ['„co najmniej jeden”, „choć raz”','dopełnienie: 1 − P(żaden)','2–3'],
 ['„wiadomo, że…”, „pod warunkiem”','P(A|B) = P(A∩B)/P(B)','3'],
 ['„wynik pozytywny — jaka szansa, że chory?”','Bayes + całkowite','4'],
 ['„wyznacz stałą c”','∫f = 1 lub Σp = 1','6'],
 ['„wyznacz dystrybuantę”','całkuj przedziałami, doklejaj F z poprzedniego','6'],
 ['„oblicz E, Var, medianę”','EX, EX², F(q)=p','7'],
 ['„ile sukcesów w n próbach”','Bin(n, θ)','8'],
 ['„w której próbie pierwszy sukces”','Geom(θ)','8'],
 ['„liczba zdarzeń w czasie, średnio λ”','Pois(λ)','8'],
 ['„czas oczekiwania, brak pamięci”','Exp(λ)','8'],
];

module.exports={chapters,problems,quiz,plan,recognize,esc};
