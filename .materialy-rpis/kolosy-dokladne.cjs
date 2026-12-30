'use strict';
// Szczegółowe rozwiązania prawdziwych kolosów 2026 (nadpisują krótkie kroki z kolosy-prawdziwe.cjs).
// Klucz: '<zakładka>|<nr zadania od 0>'. Krok: [tytuł, wyjaśnienie (z $…$), TeX lub ''].
const R=String.raw;
module.exports={
// ───────── 2026 A, zad. 1: detektory AI ─────────
'2026 A|0':[
 [R`Oznaczenia`,R`$C$ — pisał Claude, $S$ — pisał student (to układ zupełny: zawsze dokładnie jedno). $D_1, D_2$ — oznaczenie przez 1. / 2. detektor. Z treści: $P(C)=0{,}1$, $P(S)=0{,}9$, $P(D_i|C)=0{,}9$, $P(D_i|S)=0{,}2$.`,''],
 [R`Drzewko`,R`Najpierw autor, potem detektor 1, potem detektor 2. Na drugim poziomie te same liczby co na pierwszym, bo **przy znanym autorze** detektory są niezależne.`,R`\text{autor}\ \xrightarrow{0{,}1}\ C\ \xrightarrow{0{,}9}\ D_1\ \xrightarrow{0{,}9}\ D_2,\qquad \text{autor}\ \xrightarrow{0{,}9}\ S\ \xrightarrow{0{,}2}\ D_1\ \xrightarrow{0{,}2}\ D_2`],
 [R`(a) Mianownik: tw. o prawdopodobieństwie całkowitym`,R`Szansa, że 1. detektor oznaczy — sumujesz po obu autorach (obie gałęzie z $D_1$).`,R`P(D_1)=P(D_1|C)P(C)+P(D_1|S)P(S)=0{,}9\cdot0{,}1+0{,}2\cdot0{,}9=0{,}09+0{,}18=0{,}27`],
 [R`(a) Bayes`,R`Z tych 0,27 „oznaczeń” część 0,09 pochodzi od Claude’a.`,R`P(C|D_1)=\frac{P(D_1|C)P(C)}{P(D_1)}=\frac{0{,}09}{0{,}27}=\frac13`],
 [R`(b) Co liczymy`,R`Definicja prawdopodobieństwa warunkowego.`,R`P(D_2|D_1)=\frac{P(D_1\cap D_2)}{P(D_1)}`],
 [R`(b) Licznik — całkowite po autorze`,R`Przy ustalonym autorze $D_1, D_2$ niezależne → szanse się mnożą: $P(D_1\cap D_2|C)=0{,}9^2$, $P(D_1\cap D_2|S)=0{,}2^2$.`,R`P(D_1\cap D_2)=0{,}9^2\cdot0{,}1+0{,}2^2\cdot0{,}9=0{,}081+0{,}036=0{,}117`],
 [R`(b) Wynik`,'',R`P(D_2|D_1)=\frac{0{,}117}{0{,}27}=\frac{117}{270}=\frac{13}{30}\approx0{,}43`],
 [R`(c) Test niezależności`,R`Niezależne ⇔ $P(D_1\cap D_2)=P(D_1)P(D_2)$. Z symetrii $P(D_2)=P(D_1)=0{,}27$.`,R`P(D_1)P(D_2)=0{,}27^2=0{,}0729\ne0{,}117=P(D_1\cap D_2)`],
 [R`(c) Wniosek i intuicja`,R`**Zależne.** Oznaczenie przez 1. detektor podnosi szansę, że pisał Claude (z 0,1 do 1/3), a Claude jest częściej oznaczany — więc rośnie szansa oznaczenia przez 2. Warunkowa niezależność (przy znanym autorze) **nie** daje niezależności.`,''],
 [R`(d) Dopełnienie`,R`Praca studenta „przechodzi”, gdy żaden z n detektorów jej nie oznaczy; każdy nie oznacza z szansą 0,8, niezależnie (autor znany: student).`,R`P(\text{podejrzana}|S)=1-P(\text{żaden nie oznaczy}|S)=1-0{,}8^n`],
 [R`(d) Od jakiego n`,R`Rozwiązujesz nierówność — sprawdzasz kolejne potęgi (albo logarytmujesz: $n>\frac{\ln 0{,}5}{\ln 0{,}8}\approx3{,}1$).`,R`1-0{,}8^n>\tfrac12\iff0{,}8^n<\tfrac12:\quad0{,}8^3=0{,}512,\ \ 0{,}8^4=0{,}4096\ \Rightarrow\ n\ge4`]],
// ───────── 2026 A, zad. 2: teoria ─────────
'2026 A|1':[
 [R`(a) Definicja miary probabilistycznej`,R`Funkcja $P$ określona na σ-ciele zdarzeń $\mathcal F$ (podzbiory $\Omega$), spełniająca trzy aksjomaty:`,R`\text{(1) }P(A)\ge0,\qquad\text{(2) }P(\Omega)=1,\qquad\text{(3) }P\Big(\bigcup_{i=1}^\infty A_i\Big)=\sum_{i=1}^\infty P(A_i)\ \text{dla parami rozłącznych }A_i`],
 [R`Własność 1: $P(\varnothing)=0$`,R`Weź $A_1=\Omega$, $A_2=A_3=\dots=\varnothing$ — parami rozłączne. Z (3): $P(\Omega)=P(\Omega)+\sum_{i\ge2}P(\varnothing)$. Suma nieskończenie wielu tych samych liczb $\ge0$ jest skończona tylko, gdy to zera.`,R`\Rightarrow P(\varnothing)=0`],
 [R`Własność 2: $P(A')=1-P(A)$`,R`$A$ i $A'$ są rozłączne, a $A\cup A'=\Omega$. Z addytywności (skończonej — wynika z (3) i $P(\varnothing)=0$) oraz (2):`,R`1=P(\Omega)=P(A\cup A')=P(A)+P(A')\ \Rightarrow\ P(A')=1-P(A)`],
 [R`Własność 3: monotoniczność`,R`Jeśli $A\subset B$, to $B=A\cup(B\setminus A)$ rozłącznie. Z addytywności i (1):`,R`P(B)=P(A)+\underbrace{P(B\setminus A)}_{\ge0}\ \ge\ P(A)`],
 [R`(Zapas) Własność 4: suma dwóch zdarzeń`,R`$A\cup B=A\cup(B\setminus A)$ rozłącznie oraz $B=(A\cap B)\cup(B\setminus A)$ rozłącznie. Odejmij stronami.`,R`P(A\cup B)=P(A)+P(B)-P(A\cap B)`],
 [R`(b) Definicja wariancji`,R`Średni kwadrat odchylenia od średniej. Oznacz $\mu=EX$ — to **liczba**.`,R`Var X=E\big(X-\mu\big)^2`],
 [R`(b) Rozwiń kwadrat`,'',R`(X-\mu)^2=X^2-2\mu X+\mu^2`],
 [R`(b) Liniowość E`,R`$E(aY+bZ)=aEY+bEZ$, a $E(\text{stała})=\text{stała}$. $\mu$ wychodzi przed E.`,R`Var X=EX^2-2\mu\,EX+\mu^2=EX^2-2\mu^2+\mu^2=EX^2-(EX)^2`]],
// ───────── 2026 A, zad. 3: rozkład potęgowy ─────────
'2026 A|2':[
 [R`(a) Warunki dystrybuanty`,R`F jest dystrybuantą ⇔ (1) niemalejąca, (2) prawostronnie ciągła, (3) $\lim_{x\to-\infty}F=0$, $\lim_{x\to\infty}F=1$. Rozkład jest ciągły, gdy F jest dodatkowo ciągła wszędzie.`,''],
 [R`(a) Przypadek $a<0$`,R`Na $(0,1]$ funkcja $x^a$ **maleje** (np. $x^{-1}$), a przy $x\to0^+$ ucieka do ∞ — łamie (1) i zakres [0,1].`,R`a<0:\ \text{nie jest dystrybuantą}`],
 [R`(a) Przypadek $a=0$`,R`$x^0=1$ na $(0,1]$, a $F(0)=0$. Granica z prawej w 0 to 1 ≠ F(0) = 0 — brak prawostronnej ciągłości.`,R`a=0:\ \text{nie jest dystrybuantą}`],
 [R`(a) Przypadek $a>0$`,R`$x^a$ rośnie od $0^a=0$ do $1^a=1$ — klei się z 0 po lewej i z 1 po prawej. Warunki spełnione, F ciągła.`,R`a>0:\ \text{dystrybuanta rozkładu ciągłego}`],
 [R`(b) Mediana`,R`Mediana m spełnia $F(m)=\frac12$. Podstaw $m=\frac14$ i rozwiąż: $\left(\frac14\right)^a=\left(\frac12\right)^{2a}$.`,R`\Big(\tfrac14\Big)^a=\tfrac12\iff\Big(\tfrac12\Big)^{2a}=\Big(\tfrac12\Big)^1\iff2a=1\iff a=\tfrac12`],
 [R`(c) Gęstość = pochodna F`,R`Dla $a=\frac12$: $F(x)=x^{1/2}$ na $(0,1]$. Pochodna potęgi: $(x^{1/2})'=\frac12x^{-1/2}$. Poza $(0,1]$ F jest stała → f = 0.`,R`f(x)=\frac{1}{2\sqrt x}\ \text{dla }0<x\le1,\qquad f(x)=0\ \text{poza}`],
 [R`(d) Definicja`,R`$E(X^k)=\int x^k f(x)\,dx$ — $x^k$ to uśredniana wartość, $f(x)$ to waga (gęstość się NIE zmienia).`,R`EX^k=\int_0^1 x^k\cdot\frac{1}{2\sqrt x}\,dx`],
 [R`(d) Pierwiastek jako potęga`,R`$\sqrt x=x^{1/2}$, a dzielenie potęg = odejmowanie wykładników (NIE $k/2$).`,R`\frac{x^k}{\sqrt x}=\frac{x^k}{x^{1/2}}=x^{k-\frac12}`],
 [R`(d) Całka z potęgi`,R`$\int x^m dx=\frac{x^{m+1}}{m+1}$, tu $m=k-\frac12$, więc $m+1=k+\frac12$.`,R`\frac12\int_0^1 x^{k-\frac12}dx=\frac12\Big[\frac{x^{k+\frac12}}{k+\frac12}\Big]_0^1=\frac12\cdot\frac{1}{k+\frac12}`],
 [R`(d) Uprość`,R`Pomnóż licznik i mianownik przez 2.`,R`EX^k=\frac{1}{2k+1}\qquad\text{(np. }k=1:\ EX=\tfrac13)`],
 [R`(e) Warunkowe`,R`Definicja: $P(A|B)=\frac{P(A\cap B)}{P(B)}$. Tu $\{X\le\frac14\}\subset\{X\le\frac12\}$, więc część wspólna to po prostu $\{X\le\frac14\}$.`,R`P\big(X\le\tfrac14\,\big|\,X\le\tfrac12\big)=\frac{P(X\le\frac14)}{P(X\le\frac12)}=\frac{F(\frac14)}{F(\frac12)}`],
 [R`(e) Podstaw $F(x)=\sqrt x$`,'',R`\frac{\sqrt{1/4}}{\sqrt{1/2}}=\frac{1/2}{1/\sqrt2}=\frac{\sqrt2}{2}\approx0{,}71`]],
// ───────── 2026 A, zad. 4: szachy ─────────
'2026 A|3':[
 [R`(a) Co jest „sukcesem”`,R`Mecz kończy się na pierwszej partii, **którą ktoś wygra**. Partia rozstrzygnięta (W albo H) z szansą $0{,}4+0{,}3=0{,}7$, remis z szansą $0{,}3$. Partie niezależne.`,''],
 [R`(a) Rozkład N`,R`N = numer pierwszej rozstrzygniętej partii → k−1 remisów, potem rozstrzygnięcie. To dokładnie rozkład geometryczny.`,R`P(N=k)=0{,}3^{k-1}\cdot0{,}7,\quad k=1,2,\dots\qquad N\sim Geom(0{,}7)`],
 [R`(b) Kto wygra mecz`,R`Remisy nic nie zmieniają — liczy się tylko partia rozstrzygająca. Szansa, że wygrał ją Wojciech, **pod warunkiem**, że ktoś wygrał:`,R`P(\text{W}\mid\text{rozstrzygnięta})=\frac{0{,}4}{0{,}4+0{,}3}=\frac47`],
 [R`(b) To samo sumą (sprawdzenie)`,R`Wojciech wygrywa w k-tej partii: k−1 remisów, potem jego wygrana. Szereg geometryczny.`,R`\sum_{k\ge1}0{,}3^{k-1}\cdot0{,}4=\frac{0{,}4}{1-0{,}3}=\frac47`],
 [R`(c) Definicja MGF`,'',R`M_N(t)=E\,e^{tN}=\sum_{k=1}^\infty e^{tk}\,0{,}3^{k-1}\,0{,}7`],
 [R`(c) Wyciągnij przed sumę i ułóż potęgę`,R`$e^{tk}=e^t\cdot e^{t(k-1)}$, więc $e^{tk}0{,}3^{k-1}=e^t\,(0{,}3e^t)^{k-1}$. Podstaw $j=k-1$.`,R`M_N(t)=0{,}7e^t\sum_{j=0}^\infty\big(0{,}3e^t\big)^j`],
 [R`(c) Dziedzina`,R`Szereg geometryczny zbieżny ⇔ iloraz $<1$.`,R`0{,}3e^t<1\iff e^t<\tfrac{10}3\iff t<\ln\tfrac{10}3\approx1{,}20`],
 [R`(c) Suma szeregu`,'',R`M_N(t)=\frac{0{,}7e^t}{1-0{,}3e^t},\qquad t<\ln\tfrac{10}3`],
 [R`(c) Pochodna (iloraz)`,R`$u=0{,}7e^t$, $v=1-0{,}3e^t$, $u'=0{,}7e^t$, $v'=-0{,}3e^t$. Wzór $\big(\frac uv\big)'=\frac{u'v-uv'}{v^2}$; wyrazy z $0{,}21e^{2t}$ się skracają.`,R`M_N'(t)=\frac{0{,}7e^t(1-0{,}3e^t)+0{,}7e^t\cdot0{,}3e^t}{(1-0{,}3e^t)^2}=\frac{0{,}7e^t}{(1-0{,}3e^t)^2}`],
 [R`(c) $EN=M_N'(0)$`,R`$e^0=1$. Zgadza się z $\frac1\theta$ dla Geom.`,R`EN=\frac{0{,}7}{(0{,}7)^2}=\frac{1}{0{,}7}=\frac{10}7\approx1{,}43`]],
// ───────── 2026 B, zad. 1: teczka ─────────
'2026 B|0':[
 [R`Oznaczenia`,R`$P$ — teczka w pokoju, $S$ — w sali (układ zupełny). $Z$ — znalazł. Z treści: $P(P)=0{,}4$, $P(S)=0{,}6$; szukając we **właściwym** miejscu znajduje z szansą 0,25 (pokój) / 0,15 (sala); szukając w złym miejscu — nigdy.`,''],
 [R`(a) Szansa sukcesu dla każdej decyzji`,R`Szukasz w pokoju: znajdziesz tylko, jeśli teczka tam jest **i** ją wypatrzysz. Analogicznie sala.`,R`P(Z\mid\text{szuka w pokoju})=0{,}4\cdot0{,}25=0{,}10,\qquad P(Z\mid\text{szuka w sali})=0{,}6\cdot0{,}15=0{,}09`],
 [R`(a) Decyzja`,R`Mimo że teczka częściej jest w sali, w pokoju łatwiej ją znaleźć — wygrywa pokój.`,R`0{,}10>0{,}09\ \Rightarrow\ \text{szukaj w pokoju}`],
 [R`(b) Co liczymy`,R`Szukał w pokoju i **nie** znalazł ($Z'$). Bayes: szansa, że teczka jednak jest w pokoju.`,R`P(P\mid Z')=\frac{P(Z'\mid P)\,P(P)}{P(Z')}`],
 [R`(b) Mianownik — całkowite`,R`Jeśli teczka w pokoju: nie znajdzie z szansą 0,75. Jeśli w sali: szukając w pokoju na pewno nie znajdzie (szansa 1).`,R`P(Z')=0{,}75\cdot0{,}4+1\cdot0{,}6=0{,}3+0{,}6=0{,}9`],
 [R`(b) Wynik`,R`Porażka obniża wiarę w „pokój” z 0,4 do 1/3.`,R`P(P\mid Z')=\frac{0{,}3}{0{,}9}=\frac13`],
 [R`(c) Co jest nowe`,R`Jedyna nowa liczba to **½ z monety** (pokój albo sala). Reszta to dane z treści: teczka w pokoju 0,4 / w sali 0,6, wypatrzy ją 0,25 (pokój) / 0,15 (sala).`,''],
 [R`(c) Skąd 0,10 — szuka w pokoju`,R`Znajdzie tylko, gdy zajdą **dwie rzeczy naraz**: teczka naprawdę jest w pokoju **i** ją wypatrzy. Jeśli teczka jest w sali, szukając w pokoju nie znajdzie nigdy (0). To ta sama liczba co w (a).`,R`P(Z\mid\text{szuka w pokoju})=\underbrace{0{,}4}_{\text{teczka w pokoju}}\cdot\underbrace{0{,}25}_{\text{wypatrzy}}=0{,}10`],
 [R`(c) Skąd 0,09 — szuka w sali`,R`Analogicznie: teczka w sali **i** wypatrzy ją w sali.`,R`P(Z\mid\text{szuka w sali})=\underbrace{0{,}6}_{\text{teczka w sali}}\cdot\underbrace{0{,}15}_{\text{wypatrzy}}=0{,}09`],
 [R`(c) Drzewko z monetą`,R`Pierwszy poziom: moneta (½, ½). Drugi: znalazł z szansą 0,10 albo 0,09. Mnożysz wzdłuż gałęzi kończących się „znalazł”.`,R`\text{pokój: }\tfrac12\cdot0{,}10=0{,}05,\qquad\text{sala: }\tfrac12\cdot0{,}09=0{,}045`],
 [R`(c) Mianownik — tw. o p. całkowitym`,R`Suma wszystkich gałęzi z „znalazł”.`,R`P(Z)=0{,}05+0{,}045=0{,}095`],
 [R`(c) Bayes`,R`Licznik = gałąź „pokój i znalazł”. Połówki z monety się skracają, więc to po prostu $\frac{0{,}10}{0{,}10+0{,}09}$.`,R`P(\text{pokój}\mid Z)=\frac{0{,}05}{0{,}095}=\frac{0{,}10}{0{,}19}=\frac{10}{19}\approx0{,}53`],
 [R`(c) Intuicja`,R`Przed rzutem 50/50. Sukces lekko przechyla na pokój (53%), bo tam łatwiej znaleźć (0,10 > 0,09).`,''],
 [R`(d) Jedna ścieżka`,R`„Znajdzie dopiero drugiego dnia” = teczka w pokoju **i** 1. dnia nie znalazł **i** sprzątaczka nie wyrzuciła **i** 2. dnia znalazł. Kolejne etapy → mnożysz.`,R`P=\underbrace{0{,}4}_{\text{w pokoju}}\cdot\underbrace{0{,}75}_{\text{nie znalazł}}\cdot\underbrace{\tfrac23}_{\text{nie wyrzucona}}\cdot\underbrace{0{,}25}_{\text{znalazł}}=0{,}05`]],
// ───────── 2026 B, zad. 2: teoria ─────────
'2026 B|1':[
 [R`(a) Założenia`,R`$A_1,\dots,A_n$ — **układ zupełny**: parami rozłączne, $\bigcup A_i=\Omega$, i $P(A_i)>0$ (żeby warunkowe miały sens). $B$ — dowolne zdarzenie.`,''],
 [R`(a) Teza`,'',R`P(B)=\sum_{i=1}^n P(B\mid A_i)\,P(A_i)`],
 [R`(a) Dowód — rozbij B`,R`Skoro $A_i$ pokrywają całe Ω, to B rozpada się na kawałki $B\cap A_i$. Są parami rozłączne, bo $A_i$ są.`,R`B=B\cap\Omega=B\cap\bigcup_i A_i=\bigcup_i\,(B\cap A_i)`],
 [R`(a) Addytywność`,R`Rozłączne kawałki → prawdopodobieństwa się dodają.`,R`P(B)=\sum_{i=1}^n P(B\cap A_i)`],
 [R`(a) Reguła łańcuchowa`,R`Z definicji warunkowego: $P(B\mid A_i)=\frac{P(B\cap A_i)}{P(A_i)}$, więc $P(B\cap A_i)=P(B\mid A_i)P(A_i)$. ∎`,R`P(B)=\sum_{i=1}^n P(B\mid A_i)\,P(A_i)`],
 [R`(b) Definicja wariancji`,'',R`Var X=E\big(X-EX\big)^2`],
 [R`(b) Średnia z $aX+b$`,R`Liniowość E.`,R`E(aX+b)=a\,EX+b`],
 [R`(b) Odchylenie od średniej`,R`Przesunięcie b się skraca — przesunięcie nie zmienia rozrzutu.`,R`(aX+b)-E(aX+b)=aX+b-aEX-b=a\,(X-EX)`],
 [R`(b) Wariancja`,R`Podnieś do kwadratu i wyciągnij stałą $a^2$ przed E.`,R`Var(aX+b)=E\big(a(X-EX)\big)^2=a^2\,E(X-EX)^2=a^2\,Var X`]],
// ───────── 2026 B, zad. 3: log-jednostajny ─────────
'2026 B|2':[
 [R`(a) Co trzeba sprawdzić`,R`Na $[1,\theta]$ funkcja $c\ln x$ rośnie (c > 0) od $c\ln1=0$ — z lewej klei się z 0. Problem tylko w θ: z prawej F = 1, więc musi być $F(\theta)=1$ (ciągłość).`,''],
 [R`(a) Warunek`,'',R`c\ln\theta=1\iff c=\frac{1}{\ln\theta}`],
 [R`(b) Mediana`,R`$F(m)=\frac12$ z $m=\sqrt{10}$. $\ln\sqrt{10}=\frac12\ln10$.`,R`\frac{\ln\sqrt{10}}{\ln\theta}=\frac12\iff\frac{\frac12\ln10}{\ln\theta}=\frac12\iff\ln\theta=\ln10\iff\theta=10`],
 [R`(b) Postać F`,R`$\frac{\ln x}{\ln10}=\log_{10}x$ — stąd nazwa „log-jednostajny”.`,R`F(x)=\log_{10}x\quad\text{dla }1\le x\le10`],
 [R`(c) Gęstość`,R`Pochodna: $(\ln x)'=\frac1x$; stała $\frac1{\ln10}$ zostaje.`,R`f(x)=F'(x)=\frac{1}{x\ln10},\quad1\le x\le10;\qquad0\ \text{poza}`],
 [R`(d) Definicja`,R`Wartość $x^k$ razy waga $f(x)$.`,R`EX^k=\int_1^{10}x^k\cdot\frac{1}{x\ln10}\,dx=\frac{1}{\ln10}\int_1^{10}x^{k-1}\,dx`],
 [R`(d) Całka z potęgi`,R`$\int x^{k-1}dx=\frac{x^k}{k}$ (k > 0).`,R`EX^k=\frac{1}{\ln10}\Big[\frac{x^k}{k}\Big]_1^{10}=\frac{10^k-1}{k\ln10}`],
 [R`(e) Prawdopodobieństwo przedziału`,R`$P(a\le X\le2a)=F(2a)-F(a)$ (rozkład ciągły — końce nie mają znaczenia). Dla $a\in[1,\frac\theta2]$ oba punkty leżą w $[1,10]$.`,R`F(2a)-F(a)=\log_{10}(2a)-\log_{10}a=\log_{10}\frac{2a}{a}=\log_{10}2\approx0{,}30`],
 [R`(e) Ciekawostka`,R`Wynik **nie zależy od a** — każde „podwojenie” ma tę samą szansę. To cecha rozkładu log-jednostajnego (stąd np. prawo Benforda).`,'']],
// ───────── 2026 B, zad. 4: dziekanat ─────────
'2026 B|3':[
 [R`(a) Wyznacz λ z ogona`,R`Dla Exp: $P(T>x)=e^{-\lambda x}$. Podstaw $x=10$ i porównaj wykładniki.`,R`e^{-10\lambda}=e^{-2}\iff10\lambda=2\iff\lambda=\tfrac15`],
 [R`(a) Gęstość i dystrybuanta`,R`Średnio $\frac1\lambda=5$ minut czekania.`,R`f(x)=\tfrac15e^{-x/5},\quad F(x)=1-e^{-x/5}\quad(x\ge0);\qquad f=F=0\ \text{dla }x<0`],
 [R`(b) Co liczymy`,R`„Czekasz już 10, poczekasz jeszcze ≥ 5” = $T\ge15$ pod warunkiem $T>10$.`,R`P(T>15\mid T>10)=\frac{P(T>15\cap T>10)}{P(T>10)}=\frac{P(T>15)}{P(T>10)}`],
 [R`(b) Podstaw ogony`,R`$\{T>15\}\subset\{T>10\}$, więc część wspólna to $\{T>15\}$.`,R`\frac{e^{-15/5}}{e^{-10/5}}=\frac{e^{-3}}{e^{-2}}=e^{-1}\approx0{,}37`],
 [R`(b) Porównanie — brak pamięci`,R`Wychodzi dokładnie tyle, ile dla kogoś, kto dopiero zaczął czekać. Dziekanat „nie pamięta”, że już czekasz.`,R`P(T>5)=e^{-5/5}=e^{-1}=P(T>15\mid T>10)`],
 [R`(c) Definicja MGF`,R`Łączysz wykładniki: $e^{tx}e^{-x/5}=e^{-(\frac15-t)x}$.`,R`M_T(t)=\int_0^\infty e^{tx}\cdot\tfrac15e^{-x/5}\,dx=\tfrac15\int_0^\infty e^{-(\frac15-t)x}\,dx`],
 [R`(c) Dziedzina`,R`Całka z $e^{-cx}$ do ∞ skończona tylko dla $c>0$.`,R`\tfrac15-t>0\iff t<\tfrac15`],
 [R`(c) Policz całkę`,R`$\int_0^\infty e^{-cx}dx=\frac1c$.`,R`M_T(t)=\frac15\cdot\frac{1}{\frac15-t}=\frac{1}{1-5t},\qquad t<\tfrac15`],
 [R`(c) $ET=M_T'(0)$`,R`$(1-5t)^{-1}$ → pochodna $-1\cdot(1-5t)^{-2}\cdot(-5)=5(1-5t)^{-2}$.`,R`M_T'(t)=\frac{5}{(1-5t)^2}\ \Rightarrow\ ET=M_T'(0)=5`]]
};
