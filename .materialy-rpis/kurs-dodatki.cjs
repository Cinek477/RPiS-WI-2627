'use strict';
// Dodatki: brakujące zadania ze skryptu (4–9), funkcja tworząca momenty, teoria z dowodami.
const extraProblems={
5:[{"id":"5.2+","methods":[{"name":"Sposób 1: parzystość liczby szóstek","from":0,"to":7,"intro":"Patrzysz tylko na to, ile było szóstek (parzyście czy nieparzyście) i jaki był ostatni rzut."},{"name":"Sposób 2: szereg geometryczny (z ćwiczeń)","from":7,"to":11,"intro":"Wypisujesz wszystkie sumy dla danego kierunku i sumujesz nieskończony szereg geometryczny."}],"q":"(Wersja „w kółku”) Jak w 5.2: rzucasz kostką, ale teraz po KAŻDEJ szóstce rzucasz jeszcze raz — aż wypadnie coś innego niż 6 — i sumujesz wszystkie oczka. Kierunek: suma podzielna przez 4 → północ, reszta 1 → wschód, reszta 2 → południe, reszta 3 → zachód. Wyznacz rozkład kierunku.","fig":"<div class=\"widget dloop\" data-w=\"dloop\"><h4>Symulator: rzucaj, dopóki wypada 6</h4><p class=\"dl-rolls\" aria-live=\"polite\">Kliknij „Rzuć”.</p><div class=\"w-buttons\"><button type=\"button\" class=\"primary dl-one\">🎲 Rzuć</button><button type=\"button\" class=\"dl-many\">× 10 000</button><button type=\"button\" class=\"dl-reset\">Wyczyść</button></div><table class=\"dl-tab\"><thead><tr><th>Kierunek</th><th>Twoje rzuty</th><th>Dokładnie</th></tr></thead><tbody><tr><td>⬆️ N (reszta 0)</td><td class=\"dl-c\">—</td><td>7/35 = 20%</td></tr><tr><td>➡️ E (reszta 1)</td><td class=\"dl-c\">—</td><td>13/35 ≈ 37,1%</td></tr><tr><td>⬇️ S (reszta 2)</td><td class=\"dl-c\">—</td><td>7/35 = 20%</td></tr><tr><td>⬅️ W (reszta 3)</td><td class=\"dl-c\">—</td><td>8/35 ≈ 22,9%</td></tr></tbody></table></div>","steps":[["Co się dzieje w jednej grze?","Rzucasz, dopóki wypada 6. Gra to: kilka szóstek (może zero), a na końcu jeden wynik $D\\in\\{1,2,3,4,5\\}$. Suma: $S=6M+D$, gdzie M = liczba szóstek.",""],["Rozkład liczby szóstek M","Szóstka z szansą $\\frac16$, koniec z szansą $\\frac56$ (każde z 1–5 po $\\frac16$, więc $D$ jest równomierny na 1–5).","P(M=m)=\\left(\\tfrac16\\right)^m\\cdot\\tfrac56,\\quad m=0,1,2,\\dots"],["Trik z resztą z dzielenia","Interesuje nas tylko $S\\bmod 4$. Bo $6\\equiv2\\pmod4$: każda szóstka dokłada 2 do reszty. Dwie szóstki dokładają 4 ≡ 0. Liczy się więc tylko, czy M jest parzyste.","6M\\bmod4=\\begin{cases}0&M\\text{ parzyste}\\\\2&M\\text{ nieparzyste}\\end{cases}"],["P(M parzyste) — szereg geometryczny","Sumujesz m = 0, 2, 4, …: iloraz to $\\left(\\frac16\\right)^2=\\frac1{36}$.","P(M\\text{ parz.})=\\tfrac56\\left(1+\\tfrac1{36}+\\tfrac1{36^2}+\\dots\\right)=\\tfrac56\\cdot\\tfrac{36}{35}=\\tfrac67,\\qquad P(M\\text{ nieparz.})=\\tfrac17"],["Reszta ostatniego rzutu D","D = 1, 2, 3, 4, 5 → reszty 1, 2, 3, 0, 1.","P(D\\equiv0)=\\tfrac15,\\ P(D\\equiv1)=\\tfrac25,\\ P(D\\equiv2)=\\tfrac15,\\ P(D\\equiv3)=\\tfrac15"],["Prawdopodobieństwo całkowite","M parzyste: kierunek = reszta D. M nieparzyste: reszta D przesunięta o 2. Np. dla N (reszta 0): albo M parz. i $D\\equiv0$, albo M nieparz. i $D\\equiv2$.","P(N)=\\tfrac67\\cdot\\tfrac15+\\tfrac17\\cdot\\tfrac15=\\tfrac7{35},\\quad P(E)=\\tfrac67\\cdot\\tfrac25+\\tfrac17\\cdot\\tfrac15=\\tfrac{13}{35}"],["Reszta i kontrola","","P(S)=\\tfrac67\\cdot\\tfrac15+\\tfrac17\\cdot\\tfrac15=\\tfrac7{35},\\quad P(W)=\\tfrac67\\cdot\\tfrac15+\\tfrac17\\cdot\\tfrac25=\\tfrac8{35};\\quad 7+13+7+8=35\\ \\checkmark"],["Sposób 2 (z ćwiczeń): wypisz sumy","Dla każdego kierunku wypisujesz wszystkie sumy, które do niego prowadzą, według liczby szóstek m. Wschód (reszta 1): m = 0 → 1 lub 5, m = 1 → 9 (6+3), m = 2 → 13 lub 17, m = 3 → 21, …","P(E)=\\tfrac26+\\tfrac1{6^2}+\\tfrac2{6^3}+\\tfrac1{6^4}+\\dots"],["Grupuj w pary → szereg geometryczny","Co dwie szóstki układ się powtarza, tylko pomnożony przez $\\frac1{36}$. Pierwsza para (m = 0 i m = 1) to $\\frac{12}{36}+\\frac1{36}=\\frac{13}{36}$.","P(E)=\\tfrac{13}{36}\\left(1+\\tfrac1{36}+\\tfrac1{36^2}+\\dots\\right)=\\tfrac{13}{36}\\cdot\\tfrac1{1-\\frac1{36}}=\\tfrac{13}{36}\\cdot\\tfrac{36}{35}=\\tfrac{13}{35}"],["Pozostałe kierunki tak samo","Pierwsza para wyrazów razy $\\frac{36}{35}$. N: sumy 4 i 8. S: sumy 2 i 10. W: sumy 3, 7 i 11.","P(N)=\\tfrac{6+1}{36}\\cdot\\tfrac{36}{35}=\\tfrac7{35},\\quad P(S)=\\tfrac{6+1}{36}\\cdot\\tfrac{36}{35}=\\tfrac7{35},\\quad P(W)=\\tfrac{6+2}{36}\\cdot\\tfrac{36}{35}=\\tfrac8{35}"],["Pułapka","Nie mnóż po prostu wyników z 5.2 przez $\\frac{36}{35}$. W 5.2 suma 12 (6 + 6) kończy grę i daje północ, a tutaj po drugiej szóstce rzucasz dalej. Dlatego N to $\\frac7{35}$, a nie $\\frac8{35}$.",""]],"ans":"N $\\frac15$, E $\\frac{13}{35}$, S $\\frac15$, W $\\frac8{35}$. Porównaj z 5.2 (tylko jeden dodatkowy rzut): $\\frac8{36}, \\frac{13}{36}, \\frac7{36}, \\frac8{36}$ — prawie to samo, bo trzecia szóstka z rzędu jest rzadka.","value":0.2,"label":"P(N)"}],
4:[
 {id:'4.8',q:'Choroba C: 10% populacji. Objaw O: u 80% chorych i 50% zdrowych. Test T₁: + u 95% chorych, − u 80% zdrowych. T₂: + u 100% chorych, − u 50% zdrowych. Z objawem O kierują na T₁ z szansą 1/5 (T₂: 4/5), bez O — na T₁ z szansą 5/8 (T₂: 3/8). Wynik testu jest warunkowo niezależny od O przy znanej chorobie i teście; skierowanie zależy tylko od O. Wynik dodatni — szansa choroby? A jeśli wiemy też, że jest objaw O?',
  steps:[['Rozpisz ścieżki dla chorego','Z O (0,8): $\\frac15\\cdot0{,}95+\\frac45\\cdot1=0{,}99$. Bez O (0,2): $\\frac58\\cdot0{,}95+\\frac38\\cdot1=0{,}96875$.','P(+|C)=0{,}8\\cdot0{,}99+0{,}2\\cdot0{,}96875=0{,}98575'],
   ['Ścieżki dla zdrowego','Z O (0,5): $\\frac15\\cdot0{,}2+\\frac45\\cdot0{,}5=0{,}44$. Bez O (0,5): $\\frac58\\cdot0{,}2+\\frac38\\cdot0{,}5=0{,}3125$.','P(+|C\')=0{,}5\\cdot0{,}44+0{,}5\\cdot0{,}3125=0{,}37625'],
   ['Bayes','','P(C|+)=\\frac{0{,}1\\cdot0{,}98575}{0{,}1\\cdot0{,}98575+0{,}9\\cdot0{,}37625}\\approx0{,}225'],
   ['Z dodatkową wiedzą o O','Bierzesz tylko gałęzie z O.','P(C|+,O)=\\frac{0{,}1\\cdot0{,}8\\cdot0{,}99}{0{,}1\\cdot0{,}8\\cdot0{,}99+0{,}9\\cdot0{,}5\\cdot0{,}44}=\\frac{0{,}0792}{0{,}2772}=\\frac27']],
  ans:'$\\approx0{,}225$; z objawem $\\frac27\\approx0{,}286$ — tak, zmienia się.', value:0.2255}
],
6:[
 {id:'6.1',q:'Jakie warunki muszą spełniać $a,b,c,d$, żeby $F(x)=0$ dla $x<0$, $ax+b$ dla $0\\le x\\le1$, $c+\\frac dx$ dla $x>1$ była (1) dystrybuantą, (2) dystrybuantą rozkładu ciągłego?',
  steps:[['Granica w +∞','$\\lim_{x\\to\\infty}(c+\\frac dx)=c$ musi być 1.','c=1'],['Monotoniczność','$ax+b$ niemalejąca: $a\\ge0$. $1+\\frac dx$ niemalejąca: $d\\le0$. Skok w 0 ma wysokość $b$: $b\\ge0$.',''],['Prawostronna ciągłość w 1','$F(1)=a+b$ musi równać się granicy z prawej $1+d$.','d=a+b-1\\le0'],['(2) Ciągła','Brak skoku w 0: $b=0$. Wtedy $d=a-1$.','b=0,\\ c=1,\\ d=a-1,\\ 0\\le a\\le1']],
  ans:'(1) $c=1$, $a\\ge0$, $b\\ge0$, $d=a+b-1\\le0$. (2) dodatkowo $b=0$.'},
 {id:'6.2',q:'Wyznacz dystrybuantę X z zadania 5.1 (|różnica oczek|).',
  steps:[['Skumuluj masy 6, 10, 8, 6, 4, 2 (/36)','','F(x)=\\begin{cases}0&x<0\\\\ \\frac6{36}&0\\le x<1\\\\ \\frac{16}{36}&1\\le x<2\\\\ \\frac{24}{36}&2\\le x<3\\\\ \\frac{30}{36}&3\\le x<4\\\\ \\frac{34}{36}&4\\le x<5\\\\ 1&x\\ge5\\end{cases}'],['Dyskretny','Nośnik skończony ({0,…,5}), F schodkowa — rozkład dyskretny.','']],
  ans:'Schodki jak wyżej. Zobacz widżet z rozdz. 6 → „Dyskretny”.'},
 {id:'6.5',q:'$f=c(x+2)$ na $[-2,0)$, $c(2-x)$ na $[0,2)$, $c(x-3)$ na $[3,5)$, $c(7-x)$ na $[5,7)$. Wyznacz c i dystrybuantę.',
  steps:[['Skąd wysokość 2c?','Wysokość trójkąta = wartość gęstości w szczycie, czyli tam, gdzie stykają się dwa kawałki. Pierwszy trójkąt: $f(-2)=c(-2+2)=0$, $f(0)=c(0+2)=2c$, $f(2)=c(2-2)=0$. Drugi: szczyt w 5, $f(5)=c(5-3)=2c$.','f(0)=f(5)=2c'],
   ['Dwa trójkąty','Każdy ma podstawę 4 (od −2 do 2 i od 3 do 7) i wysokość 2c, więc pole $\\frac12\\cdot4\\cdot2c=4c$.','4c+4c=8c=1\\Rightarrow c=\\tfrac18'],["Przepis","$F(x)=\\int_{-\\infty}^{x}f(t)\\,dt$. Idziesz od lewej. Na każdym nowym przedziale: $F(x)=F(\\text{początek przedziału})+\\int_{\\text{początek}}^{x}f(t)\\,dt$.",""],
   ["x < −2","Gęstość jest zerem, nie ma czego sumować.","F(x)=0"],
   ["−2 ≤ x < 0","Startujesz od $F(-2)=0$ i całkujesz $f=\\frac{t+2}8$.","F(x)=\\int_{-2}^{x}\\frac{t+2}{8}\\,dt=\\frac18\\left[\\frac{(t+2)^2}{2}\\right]_{-2}^{x}=\\frac{(x+2)^2}{16},\\qquad F(0)=\\tfrac4{16}=\\tfrac14"],
   ["0 ≤ x < 2","Startujesz od $F(0)=\\frac14$ (doklejasz!) i całkujesz $f=\\frac{2-t}8$.","F(x)=\\frac14+\\int_{0}^{x}\\frac{2-t}{8}\\,dt=\\frac14+\\frac18\\left(2x-\\frac{x^2}2\\right)=\\frac14+\\frac x4-\\frac{x^2}{16},\\qquad F(2)=\\tfrac12"],
   ["Ta sama rzecz ładniej","Rozwiń $\\frac12-\\frac{(2-x)^2}{16}=\\frac12-\\frac{4-4x+x^2}{16}=\\frac14+\\frac x4-\\frac{x^2}{16}$. Na kolosie obie postacie są dobre.",""],
   ["2 ≤ x < 3","Gęstość jest zerem → nic nie dochodzi, F stoi na tej samej wartości.","F(x)=F(2)=\\tfrac12"],
   ["3 ≤ x < 5","Start od $F(3)=\\frac12$.","F(x)=\\frac12+\\int_{3}^{x}\\frac{t-3}{8}\\,dt=\\frac12+\\frac{(x-3)^2}{16},\\qquad F(5)=\\tfrac12+\\tfrac4{16}=\\tfrac34"],
   ["5 ≤ x < 7","Start od $F(5)=\\frac34$. Wygodny trik: $\\int_5^x(7-t)\\,dt=\\frac{(7-5)^2-(7-x)^2}{2}=\\frac{4-(7-x)^2}2$.","F(x)=\\frac34+\\frac{4-(7-x)^2}{16}=1-\\frac{(7-x)^2}{16},\\qquad F(7)=1\\ \\checkmark"],
   ["x ≥ 7","Cała masa już zebrana.","F(x)=1"]],
  ans:'$c=\\frac18$; F stała $\\frac12$ na $[2,3]$.', value:1/8, label:'c'},
 {id:'6.6',q:'$f(x)=c\\,\\bigl||x-1|-1\\bigr|$ na $(0,3)$. Wyznacz c i dystrybuantę.',
  steps:[["Moduły od środka: najpierw |x − 1|","Dla $x<1$ w środku jest liczba ujemna, więc $|x-1|=1-x$. Dla $x\\ge1$: $|x-1|=x-1$.",""],["Zewnętrzny moduł na każdym kawałku","$(0,1)$: $|x-1|-1=(1-x)-1=-x<0$, więc wynik $x$. $[1,2]$: $(x-1)-1=x-2\\le0$, więc wynik $2-x$. $[2,3)$: $x-2\\ge0$, więc wynik $x-2$. Zasada: ujemne w środku → zmień znak.","\\bigl||x-1|-1\\bigr|=\\begin{cases}x&0<x<1\\\\2-x&1\\le x\\le2\\\\x-2&2\\le x<3\\end{cases}"],["Sprawdź liczbami","$x=0{,}5\\to0{,}5$; $x=1\\to1$; $x=1{,}5\\to0{,}5$; $x=2\\to0$; $x=2{,}5\\to0{,}5$; $x=3\\to1$. Zygzak: trzy trójkąty o podstawie 1 i wysokości 1 (przed pomnożeniem przez c).",""],['Rozpisz moduły','Na $(0,1)$: $x$. Na $[1,2]$: $2-x$. Na $[2,3)$: $x-2$. Trzy trójkąty o polu $\\frac12$.','\\tfrac32c=1\\Rightarrow c=\\tfrac23'],['Dystrybuanta','','F(x)=\\begin{cases}\\frac{x^2}3&0<x<1\\\\ \\frac{-x^2+4x-2}3&1\\le x<2\\\\ \\frac23+\\frac{(x-2)^2}3&2\\le x<3\\end{cases}']],
  ans:'$c=\\frac23$', value:2/3, label:'c'}
],
7:[
 {id:'7.3',q:'Dla X z zadania 6.5: wartość średnia, mediana, kwartyle.',
  steps:[['E z symetrii','Połowa masy to trójkąt wokół 0, połowa wokół 5.','EX=\\tfrac12\\cdot0+\\tfrac12\\cdot5=\\tfrac52'],['Mediana','$F=\\frac12$ na całym $[2,3]$ — każda liczba z tego przedziału jest medianą.',''],['Kwartyle','$F(0)=\\frac14$, $F(5)=\\frac34$.','q_{1/4}=0,\\quad q_{3/4}=5']],
  ans:'$EX=2{,}5$, mediana: dowolna z $[2,3]$, $Q_1=0$, $Q_3=5$.'},
 {id:'7.4',q:'Dla X z zadania 6.6: wartość oczekiwana, wariancja, mediana, kwartyle.',
  steps:[['EX','','EX=\\tfrac23\\left(\\tfrac13+\\tfrac23+\\tfrac43\\right)=\\tfrac{14}9'],['EX² i Var','','EX^2=\\tfrac23\\left(\\tfrac14+\\tfrac{11}{12}+\\tfrac{43}{12}\\right)=\\tfrac{19}6,\\quad Var X=\\tfrac{19}6-\\tfrac{196}{81}=\\tfrac{121}{162}'],['Mediana','$F(1)=\\frac13$, $F(2)=\\frac23$ → mediana w $[1,2]$.','\\tfrac{-m^2+4m-2}3=\\tfrac12\\Rightarrow m=2-\\tfrac1{\\sqrt2}\\approx1{,}293'],['Kwartyle','','\\tfrac{q^2}3=\\tfrac14\\Rightarrow q_{1/4}=\\tfrac{\\sqrt3}2,\\qquad\\tfrac23+\\tfrac{(q-2)^2}3=\\tfrac34\\Rightarrow q_{3/4}=2{,}5']],
  ans:'$EX=\\frac{14}9$, $Var=\\frac{121}{162}$, $m\\approx1{,}293$, $Q_1\\approx0{,}866$, $Q_3=2{,}5$.', value:14/9, label:'EX'},
 {id:'7.5',q:'Rozkład Laplace’a $f=\\frac12e^{-|x|}$ (z 6.7): średnia, wariancja, mediana, kwartyle.',
  steps:[['Symetria','','EX=0,\\quad q_{1/2}=0'],['Wariancja','Każda połówka to Exp(1): $EX^2=2$.','Var X=2'],['Kwartyle','Dla $x<0$: $F=\\frac12e^x$.','\\tfrac12e^{q}=\\tfrac14\\Rightarrow q_{1/4}=-\\ln2,\\quad q_{3/4}=\\ln2']],
  ans:'0; 2; 0; $\\mp\\ln2$'}
],
8:[
 {id:'8.4',q:'Policz E i Var rozkładów: jednopunktowego, dwupunktowego, Pois(λ), Geom(θ), U(a,b), Exp(λ).',
  steps:[['Jednopunktowy i dwupunktowy','','\\delta_{x_0}:\\ E=x_0,\\ Var=0;\\qquad E=\\theta x_1+(1-\\theta)x_2,\\ Var=\\theta(1-\\theta)(x_1-x_2)^2'],['Poisson (szereg $e^\\lambda$)','','EX=\\sum k e^{-\\lambda}\\tfrac{\\lambda^k}{k!}=\\lambda,\\quad E X(X-1)=\\lambda^2\\Rightarrow Var=\\lambda'],['Geometryczny (pochodna szeregu)','','EX=\\sum k(1-\\theta)^{k-1}\\theta=\\tfrac1\\theta,\\quad Var=\\tfrac{1-\\theta}{\\theta^2}'],['Ciągłe','','U(a,b):\\ \\tfrac{a+b}2,\\ \\tfrac{(b-a)^2}{12};\\qquad Exp(\\lambda):\\ \\tfrac1\\lambda,\\ \\tfrac1{\\lambda^2}']],
  ans:'Tabela do nauczenia na pamięć — jest w kartach wzorów wyżej.'},
 {id:'8.9',q:'Wyznacz funkcje tworzące momenty i z nich wariancje: Exp(λ), Pois(λ), Geom(θ). (Typowe zadanie 3 na kolosie, 15 pkt!)',
  steps:[['Exp — z definicji','Całka zbieżna tylko dla $t<\\lambda$.','M(t)=\\int_0^\\infty e^{tx}\\lambda e^{-\\lambda x}dx=\\frac{\\lambda}{\\lambda-t},\\ t<\\lambda'],['Exp — pochodne w 0','','M\'(t)=\\tfrac{\\lambda}{(\\lambda-t)^2},\\ M\'\'(t)=\\tfrac{2\\lambda}{(\\lambda-t)^3}\\Rightarrow EX=\\tfrac1\\lambda,\\ EX^2=\\tfrac2{\\lambda^2},\\ Var=\\tfrac1{\\lambda^2}'],['Pois','','M(t)=\\sum e^{tk}e^{-\\lambda}\\tfrac{\\lambda^k}{k!}=e^{\\lambda(e^t-1)},\\quad M\'(0)=\\lambda,\\ M\'\'(0)=\\lambda+\\lambda^2'],['Geom — szereg geometryczny','Zbieżny, gdy $(1-\\theta)e^t<1$.','M(t)=\\sum_{k\\ge1}e^{tk}(1-\\theta)^{k-1}\\theta=\\frac{\\theta e^t}{1-(1-\\theta)e^t},\\ t<-\\ln(1-\\theta)'],['Geom — E','','M\'(t)=\\frac{\\theta e^t}{(1-(1-\\theta)e^t)^2}\\Rightarrow EX=M\'(0)=\\frac{\\theta}{\\theta^2}=\\frac1\\theta']],
  ans:'$\\frac{\\lambda}{\\lambda-t}$; $e^{\\lambda(e^t-1)}$; $\\frac{\\theta e^t}{1-(1-\\theta)e^t}$ — zawsze podaj dziedzinę t!'}
],
9:[
 {id:'9.5',q:'Promień koła $R\\sim Exp(1)$. Rozkład pola $S=\\pi R^2$.',
  steps:[['Metoda dystrybuanty','Dla $s>0$:','F_S(s)=P\\left(R\\le\\sqrt{s/\\pi}\\right)=1-e^{-\\sqrt{s/\\pi}}'],['Pochodna (uważnie!)','$\\frac{d}{ds}\\sqrt{s/\\pi}=\\frac1{2\\sqrt{\\pi s}}$.','f_S(s)=\\frac{1}{2\\sqrt{\\pi s}}\\,e^{-\\sqrt{s/\\pi}},\\ s>0']],
  ans:'$f_S(s)=\\frac{e^{-\\sqrt{s/\\pi}}}{2\\sqrt{\\pi s}}$ (w odpowiedziach skryptu stoi inny czynnik przed wykładnikiem — przelicz pochodną sam; nasz wynik potwierdza symulacja).'},
 {id:'9.6',q:'$X\\sim Exp(\\lambda)$. Rozkład $X^k$, $k\\in\\mathbb N$.',
  steps:[['Dystrybuanta','','P(X^k\\le y)=P(X\\le y^{1/k})=1-e^{-\\lambda y^{1/k}}'],['Gęstość','','f(y)=\\tfrac{\\lambda}{k}y^{1/k-1}e^{-\\lambda y^{1/k}},\\ y>0']],
  ans:'Rozkład Weibulla.'},
 {id:'9.7',q:'X ma gęstość $f_X$. Dystrybuanta $Y=\\mathrm{sgn}\\,X$.',
  steps:[['Wartości Y','$-1$ z szansą $P(X<0)=F_X(0)$; $0$ z szansą $P(X=0)=0$; $1$ z szansą $1-F_X(0)$.',''],['F','','F_Y(y)=\\begin{cases}0&y<-1\\\\ F_X(0)&-1\\le y<1\\\\1&y\\ge1\\end{cases}']],
  ans:'Dwa skoki: w −1 i w 1.'},
 {id:'9.8',q:'$X\\sim\\mathcal N(\\mu,\\sigma)$. Dla jakiego μ zmienna $X^2$ ma rozkład gamma?',
  steps:[['μ = 0, metoda dystrybuanty','','F(y)=2\\Phi\\left(\\tfrac{\\sqrt y}\\sigma\\right)-1\\Rightarrow f(y)=\\frac1{\\sigma\\sqrt{2\\pi y}}e^{-y/(2\\sigma^2)}'],['Rozpoznaj','$\\Gamma(\\frac12)=\\sqrt\\pi$.','X^2\\sim Gamma\\left(\\tfrac12,\\tfrac1{2\\sigma^2}\\right)'],['μ ≠ 0','Gęstość ma dodatkowy czynnik $\\cosh(\\mu\\sqrt y/\\sigma^2)$ — to nie jest gamma.','']],
  ans:'Dla $\\mu=0$.'},
 {id:'9.10',q:'X ma gęstość $f_X$. Dystrybuanta (a) $Y=\\min\\{X,1\\}$, (b) $Y=\\max\\{X,1\\}$.',
  steps:[['(a) min','Dla $y<1$: $\\min\\le y\\iff X\\le y$. Dla $y\\ge1$ zawsze.','F_Y(y)=\\begin{cases}F_X(y)&y<1\\\\1&y\\ge1\\end{cases}'],['(b) max','Dla $y<1$ niemożliwe. Dla $y\\ge1$: $\\max\\le y\\iff X\\le y$.','F_Y(y)=\\begin{cases}0&y<1\\\\F_X(y)&y\\ge1\\end{cases}']],
  ans:'Atomy w 1: $1-F_X(1)$ dla min, $F_X(1)$ dla max.'}
]};

const mgfFormulas={
 7:[['Funkcja tworząca momenty','M_X(t)=Ee^{tX},\\quad M_X^{(k)}(0)=EX^k','Pochodne w zerze dają momenty. ZAWSZE podaj dziedzinę t.'],
    ['MGF: przekształcenia','M_{aX+b}(t)=e^{bt}M_X(at),\\quad M_{X+Y}=M_XM_Y\\ (X\\perp Y)','Suma niezależnych = iloczyn MGF.']],
 8:[['MGF rozkładów dyskretnych','Bin:(\\theta e^t+1-\\theta)^n,\\ Pois:e^{\\lambda(e^t-1)},\\ Geom:\\tfrac{\\theta e^t}{1-(1-\\theta)e^t}','Geom: dla $t<-\\ln(1-\\theta)$.'],
    ['MGF rozkładów ciągłych','U:\\tfrac{e^{tb}-e^{ta}}{t(b-a)},\\ Exp:\\tfrac\\lambda{\\lambda-t},\\ N:e^{\\mu t+\\sigma^2t^2/2}','Exp: dla $t<\\lambda$. Gamma: $\\left(\\frac{r}{r-t}\\right)^s$.']]};

// Teoria, o którą pytają na kolosach (2024–2026): definicje + dowody.
const theory=[
 ['Miara probabilistyczna','$P:\\Sigma\\to[0,1]$ z $P(\\Omega)=1$ i przeliczalną addytywnością: dla parami rozłącznych $A_i$:','P\\Bigl(\\bigcup_{i=1}^\\infty A_i\\Bigr)=\\sum_{i=1}^\\infty P(A_i)',
  [['$P(\\varnothing)=0$','Weź $A_1=\\Omega$, $A_i=\\varnothing$ dla $i\\ge2$: $1=1+\\sum_{i\\ge2}P(\\varnothing)$, więc $P(\\varnothing)=0$.'],
   ['Skończona addytywność','Dopełnij skończony ciąg zbiorami pustymi i użyj przeliczalnej addytywności oraz $P(\\varnothing)=0$.'],
   ['$P(A\')=1-P(A)$','$A$ i $A\'$ są rozłączne, $A\\cup A\'=\\Omega$: $P(A)+P(A\')=1$.'],
   ['Monotoniczność: $A\\subset B\\Rightarrow P(A)\\le P(B)$','$B=A\\cup(B\\setminus A)$ rozłącznie: $P(B)=P(A)+P(B\\setminus A)\\ge P(A)$.'],
   ['$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$','$A\\cup B=A\\cup(B\\setminus A)$ i $B=(A\\cap B)\\cup(B\\setminus A)$ — oba rozłącznie. Odejmij stronami.'],
   ['$P(A\\cap B)\\ge P(A)+P(B)-1$ (kolos 2024)','Z poprzedniego: $P(A\\cap B)=P(A)+P(B)-P(A\\cup B)\\ge P(A)+P(B)-1$, bo $P(A\\cup B)\\le1$.']]],
 ['Różnica symetryczna (kolos 2025)','$A\\triangle B=(A\\setminus B)\\cup(B\\setminus A)$ — zachodzi dokładnie jedno.','P(A\\triangle B)=P(A)+P(B)-2P(A\\cap B)',
  [['Dowód wzoru','$A\\setminus B$ i $B\\setminus A$ rozłączne; $P(A\\setminus B)=P(A)-P(A\\cap B)$, analogicznie dla B. Dodaj.'],
   ['$P(A)-P(B)\\le P(A\\triangle B)$','$P(A)-P(B)\\le P(A)-P(A\\cap B)=P(A\\setminus B)\\le P(A\\triangle B)$, bo $P(A\\cap B)\\le P(B)$.']]],
 ['σ-algebra','Rodzina Σ podzbiorów Ω: $\\Omega\\in\\Sigma$; $A\\in\\Sigma\\Rightarrow A\'\\in\\Sigma$; przeliczalne sumy zostają w Σ.','',
  [['$\\varnothing\\in\\Sigma$','$\\varnothing=\\Omega\'$.'],['Przekroje','De Morgan: $\\bigcap A_i=\\left(\\bigcup A_i\'\\right)\'$.'],['$A\\setminus B\\in\\Sigma$','$A\\setminus B=A\\cap B\'$.']]],
 ['Prawdopodobieństwo warunkowe','Dla $P(B)>0$:','P(A|B)=\\frac{P(A\\cap B)}{P(B)}',
  [['$P(\\cdot|B)$ jest miarą','$P(\\Omega|B)=1$; dla rozłącznych $A_i$ zbiory $A_i\\cap B$ też rozłączne, więc addytywność przechodzi po podzieleniu przez $P(B)$.']]],
 ['Twierdzenie o prawdopodobieństwie całkowitym (kolos 2025, 2026)','Jeśli $A_1,A_2,\\dots$ to układ zupełny (rozłączne, suma Ω) i $P(A_i)>0$, to dla każdego B:','P(B)=\\sum_iP(B|A_i)P(A_i)',
  [['Rozbij B','$B=B\\cap\\Omega=\\bigcup_i(B\\cap A_i)$.'],['Rozłączność','$(B\\cap A_i)\\cap(B\\cap A_j)=B\\cap(A_i\\cap A_j)=\\varnothing$ dla $i\\ne j$.'],['Addytywność + def. warunkowego','$P(B)=\\sum_iP(B\\cap A_i)=\\sum_iP(B|A_i)P(A_i)$. ∎']]],
 ['Twierdzenie Bayesa','Przy założeniach jak wyżej i $P(B)>0$:','P(A_k|B)=\\frac{P(B|A_k)P(A_k)}{\\sum_iP(B|A_i)P(A_i)}',
  [['Dowód','$P(A_k|B)=\\frac{P(A_k\\cap B)}{P(B)}=\\frac{P(B|A_k)P(A_k)}{P(B)}$, a mianownik z twierdzenia o p. całkowitym. ∎']]],
 ['Niezależność','A, B niezależne ⇔ $P(A\\cap B)=P(A)P(B)$. Dla wielu zdarzeń — dla KAŻDEJ podrodziny.','',
  [['$A\\perp B\\Rightarrow A\\perp B\'$','$P(A\\cap B\')=P(A)-P(A\\cap B)=P(A)(1-P(B))=P(A)P(B\')$.'],
   ['Prawda/fałsz (kolos 2025 t.2)','$P(A|B)>P(A)\\Rightarrow P(B|A)>P(B)$ — PRAWDA (oba ⇔ $P(A\\cap B)>P(A)P(B)$). $P(A|B)=P(B|A)\\Rightarrow P(A)=P(B)$ — FAŁSZ (rozłączne: oba 0). $P(A\\setminus B)=P(A)-P(B)$ — FAŁSZ (rozłączne A, B).']]],
 ['Zmienna losowa i jej rozkład (kolos 2025)','X: Ω → ℝ taka, że $X^{-1}(A)\\in\\Sigma$ dla borelowskich A. Rozkład:','P_X(A)=P\\bigl(X^{-1}(A)\\bigr)=P(X\\in A)',
  [['$P_X$ jest miarą','$P_X(\\mathbb R)=P(X^{-1}(\\mathbb R))=P(\\Omega)=1$.'],['Addytywność','Przeciwobrazy rozłącznych zbiorów są rozłączne, a $X^{-1}(\\bigcup A_i)=\\bigcup X^{-1}(A_i)$; stosujesz addytywność P. ∎']]],
 ['Dystrybuanta (kolos 2025)','','F(x)=P(X\\le x)',
  [['1. Niemalejąca','$x<y\\Rightarrow\\{X\\le x\\}\\subset\\{X\\le y\\}$, monotoniczność P.'],['2. Granice','$\\lim_{-\\infty}F=0$, $\\lim_{+\\infty}F=1$ — ciągłość miary dla ciągów zstępujących / wstępujących.'],['3. Prawostronnie ciągła','$\\{X\\le x+\\frac1n\\}$ zstępuje do $\\{X\\le x\\}$ → ciągłość miary.'],['4. Przedział i skok','$P(a<X\\le b)=F(b)-F(a)$; $P(X=a)=F(a)-F(a^-)$.'],['Ciągła ⇔ gęstość','$F(x)=\\int_{-\\infty}^xf$, $f=F\'$ w punktach ciągłości f.']]],
 ['Wariancja (kolos 2026)','','Var X=E(X-EX)^2',
  [['$Var X=EX^2-(EX)^2$','Rozwiń kwadrat, $\\mu=EX$: $E(X^2-2\\mu X+\\mu^2)=EX^2-2\\mu EX+\\mu^2=EX^2-\\mu^2$ (liniowość E).'],
   ['$Var(aX+b)=a^2Var X$','$E(aX+b)=a\\mu+b$, więc $aX+b-E(aX+b)=a(X-\\mu)$ i $E\\,a^2(X-\\mu)^2=a^2Var X$. Przesunięcie b znika.']]],
 ['Funkcja tworząca momenty (kolos 2026: 15 pkt!)','','M_X(t)=E\\,e^{tX}\\quad\\text{(dla t, gdzie wartość skończona)}',
  [['Momenty','Różniczkujesz pod znakiem E: $M^{(k)}(t)=E\\,X^ke^{tX}$, więc $M^{(k)}(0)=EX^k$.'],['Schemat zadania','(1) Wypisz $E e^{tX}$ jako sumę/całkę. (2) Policz (szereg geometryczny / całka z e). (3) Podaj dziedzinę t. (4) $EX=M\'(0)$, $EX^2=M\'\'(0)$.']]],
 ['Kwantyl','$q_p$ to liczba z $P(X<q_p)\\le p\\le P(X\\le q_p)$. Ciągły: $F(q_p)=p$.','',
  [['Mediana może być przedziałem','Gdy F jest stała na poziomie ½ (zad. 7.3, kolos 2025 t.2: mediana z 3 kostek).']]]
];
module.exports={extraProblems,mgfFormulas,theory};
