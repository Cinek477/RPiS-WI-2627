'use strict';
// Rozbudowane kroki zastępujące krótkie rozwiązania (całki krok po kroku).
const R=String.raw;
const kroki={
'7.2':[
 [R`Wzór, który już znasz`,R`$EX=\int x\,f(x)\,dx$. Jedyna nowość: gęstość ma dwa wzory (na [0,1] i na [1,2]), więc całkę dzielisz na dwa kawałki — w każdym wstawiasz „swój” wzór na f.`,R`EX=\int_0^1x(1-x)\,dx+\int_1^2x(x-1)\,dx`],
 [R`Kawałek 1: od 0 do 1`,R`Wymnóż nawias: $x(1-x)=x-x^2$. Potem potęgi: $\int x^n=\frac{x^{n+1}}{n+1}$.`,R`\int_0^1(x-x^2)\,dx=\Big[\frac{x^2}2-\frac{x^3}3\Big]_0^1=\frac12-\frac13=\frac16`],
 [R`Kawałek 2: od 1 do 2`,R`$x(x-1)=x^2-x$. Uwaga na dolną granicę 1 — ona NIE daje zera.`,R`\int_1^2(x^2-x)\,dx=\Big[\frac{x^3}3-\frac{x^2}2\Big]_1^2=\Big(\frac83-2\Big)-\Big(\frac13-\frac12\Big)=\frac23+\frac16=\frac56`],
 [R`E X`,R`Dodajesz kawałki. (Wynik 1 ma sens: gęstość jest symetryczna względem 1.)`,R`EX=\frac16+\frac56=1`],
 [R`E X² — to samo, tylko x² zamiast x`,R`$EX^2=\int x^2f(x)\,dx$ — te same dwa kawałki.`,R`EX^2=\int_0^1x^2(1-x)\,dx+\int_1^2x^2(x-1)\,dx`],
 [R`Kawałki dla E X²`,'',R`\int_0^1(x^2-x^3)dx=\frac13-\frac14=\frac1{12},\qquad\int_1^2(x^3-x^2)dx=\Big[\frac{x^4}4-\frac{x^3}3\Big]_1^2=\Big(4-\frac83\Big)-\Big(\frac14-\frac13\Big)=\frac43+\frac1{12}=\frac{17}{12}`],
 [R`E X² i wariancja`,'',R`EX^2=\frac1{12}+\frac{17}{12}=\frac32,\qquad Var X=EX^2-(EX)^2=\frac32-1=\frac12`],
 [R`Mediana — z dystrybuanty`,R`Mediana m: $F(m)=\frac12$. Z gotowych wyników: $F(1)=\frac12$.`,R`m=1`],
 [R`Dolny kwartyl: F(q) = ¼`,R`$\frac14<F(1)$, więc q leży w [0,1], gdzie $F(x)=x-\frac{x^2}2$. Mnożysz przez 4 i liczysz deltę.`,R`q-\frac{q^2}2=\frac14\ \Rightarrow\ 2q^2-4q+1=0\ \Rightarrow\ q=\frac{4\pm\sqrt8}{4}=1\pm\frac{\sqrt2}2\ \Rightarrow\ q_{1/4}=1-\frac{\sqrt2}2\approx0{,}293`],
 [R`Górny kwartyl: F(q) = ¾`,R`$\frac34>F(1)$, więc q w [1,2], gdzie $F=\frac12+\frac{(x-1)^2}2$.`,R`\frac12+\frac{(q-1)^2}2=\frac34\ \Rightarrow\ (q-1)^2=\frac12\ \Rightarrow\ q_{3/4}=1+\frac{\sqrt2}2\approx1{,}707`],
 [R`Wskaźnik asymetrii`,R`Gęstość jest symetryczna względem 1: $f(1+t)=f(1-t)$. Wtedy $E(X-1)^3=0$ (dodatnie i ujemne kawałki się znoszą), więc asymetria = 0.`,R`\gamma=\frac{E(X-EX)^3}{\sigma^3}=0`]
],
'7.4':[
 [R`Wzór, który już znasz`,R`$EX=\int x\,f(x)\,dx$. Gęstość ma trzy wzory (gotowe z 6.6), więc całka dzieli się na trzy kawałki. Stałą $\frac23$ wyciągasz przed wszystko.`,R`EX=\frac23\Big[\int_0^1x\cdot x\,dx+\int_1^2x(2-x)\,dx+\int_2^3x(x-2)\,dx\Big]`],
 [R`Kawałek 1: od 0 do 1`,'',R`\int_0^1x^2\,dx=\Big[\frac{x^3}3\Big]_0^1=\frac13`],
 [R`Kawałek 2: od 1 do 2`,R`$x(2-x)=2x-x^2$.`,R`\int_1^2(2x-x^2)\,dx=\Big[x^2-\frac{x^3}3\Big]_1^2=\Big(4-\frac83\Big)-\Big(1-\frac13\Big)=\frac43-\frac23=\frac23`],
 [R`Kawałek 3: od 2 do 3`,R`$x(x-2)=x^2-2x$.`,R`\int_2^3(x^2-2x)\,dx=\Big[\frac{x^3}3-x^2\Big]_2^3=(9-9)-\Big(\frac83-4\Big)=\frac43`],
 [R`E X`,'',R`EX=\frac23\Big(\frac13+\frac23+\frac43\Big)=\frac23\cdot\frac73=\frac{14}9\approx1{,}556`],
 [R`E X² — te same trzy kawałki z x²`,'',R`EX^2=\frac23\Big[\int_0^1x^3dx+\int_1^2x^2(2-x)dx+\int_2^3x^2(x-2)dx\Big]`],
 [R`Kawałki dla E X²`,R`Wymnóż: $x^2(2-x)=2x^2-x^3$, $x^2(x-2)=x^3-2x^2$.`,R`\int_0^1x^3=\frac14,\quad\int_1^2(2x^2-x^3)=\Big[\frac{2x^3}3-\frac{x^4}4\Big]_1^2=\frac43-\frac5{12}=\frac{11}{12},\quad\int_2^3(x^3-2x^2)=\Big[\frac{x^4}4-\frac{2x^3}3\Big]_2^3=\frac94+\frac43=\frac{43}{12}`],
 [R`E X²`,'',R`EX^2=\frac23\cdot\frac{3+11+43}{12}=\frac23\cdot\frac{57}{12}=\frac{19}6`],
 [R`Wariancja — wspólny mianownik 162`,R`$\frac{19}6=\frac{513}{162}$ (×27), $\left(\frac{14}9\right)^2=\frac{196}{81}=\frac{392}{162}$.`,R`Var X=\frac{513}{162}-\frac{392}{162}=\frac{121}{162}\approx0{,}747`],
 [R`Mediana — gdzie F przeskakuje ½?`,R`$F(1)=\frac13<\frac12\le F(2)=\frac23$, więc mediana leży w [1,2], gdzie $F=\frac{-x^2+4x-2}3$.`,R`\frac{-m^2+4m-2}3=\frac12\ \Rightarrow\ m^2-4m+\frac72=0\ \Rightarrow\ m=\frac{4\pm\sqrt2}2\ \Rightarrow\ m=2-\frac{\sqrt2}2\approx1{,}293`],
 [R`Kwartyle`,R`$\frac14<F(1)=\frac13$ → $Q_1$ w (0,1), gdzie $F=\frac{x^2}3$. $\frac34>F(2)=\frac23$ → $Q_3$ w [2,3), gdzie $F=\frac23+\frac{(x-2)^2}3$.`,R`\frac{q^2}3=\frac14\Rightarrow q_{1/4}=\frac{\sqrt3}2\approx0{,}866,\qquad\frac23+\frac{(q-2)^2}3=\frac34\Rightarrow(q-2)^2=\frac14\Rightarrow q_{3/4}=2{,}5`]
],
'7.1':[
 [R`Skąd wziąć rozkład? Z 5.1`,R`X = |różnica oczek|. Liczysz, ile z 36 par daje daną różnicę (na przekątnych tabelki 6×6): różnica 0 — 6 par, 1 — 10 par, 2 — 8, 3 — 6, 4 — 4, 5 — 2.`,R`\begin{array}{c|cccccc}x&0&1&2&3&4&5\\\hline p(x)&\frac6{36}&\frac{10}{36}&\frac8{36}&\frac6{36}&\frac4{36}&\frac2{36}\end{array}`],
 [R`Albo z dystrybuanty (6.2)`,R`Dystrybuanta to sumy narastające — wysokości schodków. Masa w punkcie k to WYSOKOŚĆ SKOKU: $p(k)=F(k)-F(k-1)$. Np. $p(2)=\frac{24}{36}-\frac{16}{36}=\frac8{36}$.`,R`\begin{array}{c|cccccc}x&0&1&2&3&4&5\\\hline F(x)&\frac6{36}&\frac{16}{36}&\frac{24}{36}&\frac{30}{36}&\frac{34}{36}&1\end{array}`],
 [R`Tabelka do liczenia`,R`Mnożysz wszystko przez 36, żeby liczyć na liczbach całkowitych. Wiersz 2: $x\cdot$(liczba par). Wiersz 3: $x^2\cdot$(liczba par). Na końcu suma w każdym wierszu.`,R`\begin{array}{c|cccccc|c}x&0&1&2&3&4&5&\Sigma\\\hline 36\,p(x)&6&10&8&6&4&2&36\\36\,x\,p(x)&0&10&16&18&16&10&70\\36\,x^2p(x)&0&10&32&54&64&50&210\end{array}`],
 [R`E X — wartość oczekiwana`,R`Suma z wiersza „x·p(x)” podzielona przez 36.`,R`EX=\sum_x x\,p(x)=\frac{70}{36}=\frac{35}{18}\approx1{,}944`],
 [R`E X² — średnia z kwadratu`,R`Suma z wiersza „x²·p(x)” podzielona przez 36.`,R`EX^2=\sum_x x^2p(x)=\frac{210}{36}=\frac{35}6\approx5{,}833`],
 [R`Var X — wspólny mianownik 324`,R`$Var X=EX^2-(EX)^2$. $\left(\frac{35}{18}\right)^2=\frac{1225}{324}$, a $\frac{35}6=\frac{1890}{324}$ (×54).`,R`Var X=\frac{1890}{324}-\frac{1225}{324}=\frac{665}{324}\approx2{,}052`],
 [R`Bonus: σ i mediana z dystrybuanty`,R`$\sigma=\sqrt{Var X}$. Mediana: pierwsze x, w którym F przeskakuje przez ½: $F(1)=\frac{16}{36}<\frac12\le F(2)=\frac{24}{36}$.`,R`\sigma=\sqrt{\tfrac{665}{324}}\approx1{,}43,\qquad \text{mediana}=2`]
],
'6.3':[
 [R`Gdzie gęstość nie jest zerem?`,R`Tylko dla $|x|\ge1$: dwa ogony, $(-\infty,-1]$ i $[1,\infty)$. Pomiędzy, na $(-1,1)$, jest zero. Żeby $f\ge0$, musi być $c\ge0$.`,''],
 [R`Symetria`,R`$(-x)^4=x^4$, więc lewy ogon ma to samo pole co prawy. Liczysz prawy i mnożysz przez 2.`,R`\int_{-\infty}^{\infty}f(x)\,dx=2c\int_1^{\infty}x^{-4}\,dx`],
 [R`Funkcja pierwotna potęgi`,R`Reguła: $\int x^n\,dx=\frac{x^{n+1}}{n+1}$ (dla $n\ne-1$). Tu $n=-4$, więc $n+1=-3$.`,R`\int x^{-4}\,dx=\frac{x^{-3}}{-3}=-\frac{1}{3x^3}`],
 [R`Granica ∞ przez T → ∞`,R`Przy górnej granicy $\frac1{3T^3}\to0$. Przy dolnej podstawiasz 1.`,R`\int_1^{\infty}x^{-4}dx=\lim_{T\to\infty}\Big[-\frac1{3x^3}\Big]_1^{T}=\lim_{T\to\infty}\Big(-\frac1{3T^3}\Big)-\Big(-\frac1{3}\Big)=0+\frac13=\frac13`],
 [R`Warunek „pole = 1”`,'',R`2c\cdot\frac13=1\quad\Rightarrow\quad c=\frac32`],
 [R`P(X > 2) — pole ogona`,R`Ta sama funkcja pierwotna, tylko dolna granica 2: $2^3=8$.`,R`P(X>2)=\int_2^{\infty}\tfrac32x^{-4}dx=\tfrac32\lim_{T\to\infty}\Big[-\frac1{3x^3}\Big]_2^{T}=\tfrac32\Big(0+\frac1{3\cdot8}\Big)=\tfrac32\cdot\tfrac1{24}=\tfrac1{16}`],
 [R`Sprawdzenie sensu`,R`Z symetrii $P(X>1)=\frac12$. Ogon od 2 musi być mniejszy — i jest: $\frac1{16}<\frac12$ ✓.`,''],
 [R`Bonus: dystrybuanta`,R`Dla $x\le-1$ całkujesz od $-\infty$; na $(-1,1)$ F stoi na $\frac12$ (gęstość = 0); dla $x\ge1$ doklejasz prawy ogon.`,R`F(x)=\begin{cases}-\dfrac1{2x^3}&x\le-1\\[4pt]\dfrac12&-1<x<1\\[4pt]1-\dfrac1{2x^3}&x\ge1\end{cases}`]
],
'6.8':[
 [R`Funkcja pierwotna`,R`Pochodna arcus tangensa: $(\operatorname{arctg}x)'=\frac1{1+x^2}$. Całka „odwraca” tę pochodną.`,R`\int\frac{dx}{1+x^2}=\operatorname{arctg}x`],
 [R`Granice arcus tangensa`,R`Wykres arctg ma dwie poziome asymptoty: w $+\infty$ dąży do $\frac\pi2$, w $-\infty$ do $-\frac\pi2$.`,R`\lim_{x\to\infty}\operatorname{arctg}x=\frac\pi2,\qquad\lim_{x\to-\infty}\operatorname{arctg}x=-\frac\pi2`],
 [R`Całe pole`,R`Obie granice nieskończone — liczysz przez granice.`,R`\int_{-\infty}^{\infty}\frac{dx}{1+x^2}=\lim_{T\to\infty}\Big[\operatorname{arctg}x\Big]_{-T}^{T}=\frac\pi2-\Big(-\frac\pi2\Big)=\pi`],
 [R`Warunek „pole = 1”`,'',R`c\cdot\pi=1\quad\Rightarrow\quad c=\frac1\pi`],
 [R`Dystrybuanta`,R`Całkujesz od $-\infty$ do x; dolna granica daje $-\frac\pi2$, czyli po odjęciu „$+\frac\pi2$”.`,R`F(x)=\int_{-\infty}^{x}\frac{1}{\pi(1+t^2)}dt=\frac1\pi\Big(\operatorname{arctg}x-\Big(-\frac\pi2\Big)\Big)=\frac12+\frac{\operatorname{arctg}x}{\pi}`],
 [R`Sprawdzenie`,R`$F(-\infty)=\frac12-\frac12=0$, $F(0)=\frac12$ (symetria), $F(\infty)=\frac12+\frac12=1$ ✓.`,''],
 [R`Przykład użycia`,R`$\operatorname{arctg}1=\frac\pi4$.`,R`P(-1<X\le1)=F(1)-F(-1)=\frac1\pi\Big(\frac\pi4-\Big(-\frac\pi4\Big)\Big)=\frac12`]
],
'6.7':[
 [R`Symetria`,R`$e^{b|x|}$ ma tę samą wartość dla $x$ i $-x$, więc pole po lewej = pole po prawej. Dla $x\ge0$ jest $|x|=x$, dlatego w całce zostaje zwykłe $e^{bx}$.`,R`\int_{-\infty}^{\infty}a\,e^{b|x|}\,dx=2a\int_0^{\infty}e^{bx}\,dx`],
 [R`Funkcja pierwotna`,R`Pochodna $e^{bx}$ to $b\,e^{bx}$, więc funkcja pierwotna to $\frac1b e^{bx}$ (dla $b\ne0$; przypadek $b=0$ niżej).`,R`\int e^{bx}\,dx=\tfrac1b\,e^{bx}`],
 [R`Granica ∞ porządnie — przez T → ∞`,R`Przy dolnej granicy PODSTAWIASZ liczbę: $e^{b\cdot0}=e^0=1$ (częsty błąd: zostawić tam $e^{bx}$).`,R`2a\int_0^{\infty}e^{bx}dx=2a\lim_{T\to\infty}\Big[\tfrac1b e^{bx}\Big]_0^{T}=2a\Big(\lim_{T\to\infty}\tfrac1b e^{bT}-\tfrac1b\Big)`],
 [R`Ile wynosi $\lim e^{bT}$?`,R`$b>0$: $e^{bT}\to\infty$ — całka nieskończona. $b=0$: całkujesz stałą 1 — też $\infty$. $b<0$: $e^{bT}\to0$ — całka skończona. Tylko $b<0$ daje gęstość.`,''],
 [R`Warunek „pole = 1”`,R`Dla $b<0$ granica to 0. Ponieważ $b<0$, wychodzi $a>0$ — gęstość dodatnia, jak trzeba.`,R`2a\Big(0-\tfrac1b\Big)=-\frac{2a}{b}=1\quad\Rightarrow\quad a=-\frac b2`],
 [R`Wybierz konkretne b`,R`Weź $b=-1$, wtedy $a=\frac12$. To rozkład Laplace’a.`,R`f(x)=\tfrac12e^{-|x|}`],
 [R`Dystrybuanta dla x < 0`,R`Tu $|t|=-t$, więc $f=\frac12e^{t}$. Granica $-\infty$: $e^{S}\to0$ dla $S\to-\infty$.`,R`F(x)=\int_{-\infty}^{x}\tfrac12e^{t}dt=\tfrac12\Big[e^{t}\Big]_{-\infty}^{x}=\tfrac12\Big(e^{x}-\lim_{S\to-\infty}e^{S}\Big)=\tfrac12e^{x}`],
 [R`Dystrybuanta dla x ≥ 0`,R`Startujesz od $F(0)=\frac12$ i dodajesz pole od 0 do x. Uwaga: funkcja pierwotna $e^{-t}$ to $-e^{-t}$ (z minusem!).`,R`F(x)=\tfrac12+\int_0^x\tfrac12e^{-t}dt=\tfrac12+\tfrac12\Big[-e^{-t}\Big]_0^x=\tfrac12+\tfrac12\big(1-e^{-x}\big)=1-\tfrac12e^{-x}`],
 [R`P(|X| < 1)`,R`Pole od −1 do 1 — z symetrii 2 × pole od 0 do 1.`,R`2\int_0^1\tfrac12e^{-x}dx=\Big[-e^{-x}\Big]_0^1=-e^{-1}-(-e^{0})=1-e^{-1}\approx0{,}632`],
 [R`P(X > 3)`,R`Ogon od 3 do ∞ — znowu przez granicę.`,R`\int_3^{\infty}\tfrac12e^{-x}dx=\tfrac12\lim_{T\to\infty}\Big[-e^{-x}\Big]_3^{T}=\tfrac12\big(0+e^{-3}\big)=\tfrac12e^{-3}\approx0{,}025`],
 [R`Sprawdzenie z dystrybuanty`,R`$P(X>3)=1-F(3)=1-\big(1-\frac12e^{-3}\big)=\frac12e^{-3}$ ✓. $P(|X|<1)=F(1)-F(-1)=\big(1-\frac12e^{-1}\big)-\frac12e^{-1}=1-e^{-1}$ ✓.`,'']
]};
module.exports={kroki};
