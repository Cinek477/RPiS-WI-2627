'use strict';
// Trening: po 5 zadań na każdy typ zadania z kolosów 2026 (wojtacht). Własne treści, wyniki sprawdzone numerycznie.
// Krok: [tytuł, wyjaśnienie z $…$ i **…**, TeX lub ''].
const R=String.raw;const T='T';
const S=[];
// ═════════════ ZAD. 1 — BAYES ═════════════
S.push({tab:'Trening 1: Bayes',title:'Trening — zadanie 1: prawdopodobieństwo całkowite i Bayes',tag:'5 zadań w stylu zad. 1 z 2026 · po 30 pkt',tasks:[
 {ch:4,pts:30,q:R`Filtr antyspamowy. 30% maili to spam. Filtr oznacza spam jako podejrzany z szansą 0,95, a zwykły mail z szansą 0,05. Są dwa takie filtry; przy znanym typie maila działają niezależnie. (a) [7] Pierwszy filtr oznaczył mail — szansa, że to spam? (b) [9] Pierwszy oznaczył — szansa, że drugi też oznaczy? (c) [6] Czy oznaczenia $F_1$ i $F_2$ są niezależne? (d) [8] Zwykły mail sprawdza n filtrów; trafia do spamu, gdy choć jeden go oznaczy. Jaka to szansa? Od jakiego n przekracza 0,2?`,
  steps:[
   [R`Oznaczenia`,R`$S$ — spam, $S'$ — zwykły (układ zupełny). $P(S)=0{,}3$, $P(S')=0{,}7$, $P(F_i|S)=0{,}95$, $P(F_i|S')=0{,}05$.`,''],
   [R`(a) Mianownik — całkowite`,R`Oznaczenie może przyjść od spamu albo od zwykłego maila.`,R`P(F_1)=0{,}95\cdot0{,}3+0{,}05\cdot0{,}7=0{,}285+0{,}035=0{,}32`],
   [R`(a) Bayes`,'',R`P(S|F_1)=\frac{0{,}285}{0{,}32}=\frac{57}{64}\approx0{,}89`],
   [R`(b) Licznik — całkowite po typie maila`,R`Przy znanym typie filtry niezależne → mnożysz: $0{,}95^2$ dla spamu, $0{,}05^2$ dla zwykłego.`,R`P(F_1\cap F_2)=0{,}95^2\cdot0{,}3+0{,}05^2\cdot0{,}7=0{,}27075+0{,}00175=0{,}2725`],
   [R`(b) Warunkowe`,'',R`P(F_2|F_1)=\frac{0{,}2725}{0{,}32}=\frac{109}{128}\approx0{,}85`],
   [R`(c) Test`,R`$P(F_2)=P(F_1)=0{,}32$. Porównaj iloczyn z częścią wspólną.`,R`P(F_1)P(F_2)=0{,}1024\ne0{,}2725\ \Rightarrow\ \text{zależne}`],
   [R`(c) Intuicja`,R`Oznaczenie przez pierwszy filtr mówi „to raczej spam” (0,89), a spam drugi filtr oznacza prawie zawsze.`,''],
   [R`(d) Dopełnienie`,R`Zwykły mail przechodzi przez jeden filtr z szansą 0,95, przez wszystkie n (niezależnie) z szansą $0{,}95^n$.`,R`P(\text{spam-folder}|S')=1-0{,}95^n`],
   [R`(d) Od jakiego n`,R`$0{,}95^n<0{,}8$. Logarytm: $n>\frac{\ln0{,}8}{\ln0{,}95}\approx4{,}35$.`,R`0{,}95^4\approx0{,}815,\ \ 0{,}95^5\approx0{,}774\ \Rightarrow\ n\ge5`]],
  ans:R`(a) $\frac{57}{64}\approx0{,}89$; (b) $\frac{109}{128}\approx0{,}85$; (c) zależne; (d) $1-0{,}95^n$, od $n=5$`},
 {ch:4,pts:30,q:R`Oszukana kostka. W kubku są dwie kostki: uczciwa i oszukana, na której szóstka wypada z szansą ½. Losujesz kostkę (½ na ½) i rzucasz nią kilka razy; przy ustalonej kostce rzuty są niezależne. (a) [7] Szansa szóstki w pierwszym rzucie? Wypadła szóstka — szansa, że kostka jest oszukana? (b) [9] Szansa szóstki w drugim rzucie, jeśli w pierwszym była szóstka? (c) [6] Czy zdarzenia „6 w 1. rzucie” i „6 w 2. rzucie” są niezależne? (d) [8] Wypadło n szóstek z rzędu. Od jakiego n masz ponad 99% pewności, że kostka jest oszukana?`,
  steps:[
   [R`Oznaczenia`,R`$O$ — oszukana, $U$ — uczciwa, $P(O)=P(U)=\frac12$. $P(6|U)=\frac16$, $P(6|O)=\frac12$.`,''],
   [R`(a) Całkowite`,'',R`P(6_1)=\tfrac12\cdot\tfrac16+\tfrac12\cdot\tfrac12=\tfrac1{12}+\tfrac14=\tfrac13`],
   [R`(a) Bayes`,'',R`P(O|6_1)=\frac{\frac14}{\frac13}=\frac34`],
   [R`(b) Licznik`,R`Przy ustalonej kostce rzuty niezależne → $(\frac16)^2$ i $(\frac12)^2$.`,R`P(6_1\cap6_2)=\tfrac12\cdot\tfrac1{36}+\tfrac12\cdot\tfrac14=\tfrac1{72}+\tfrac18=\tfrac5{36}`],
   [R`(b) Warunkowe`,'',R`P(6_2|6_1)=\frac{5/36}{1/3}=\frac5{12}\approx0{,}42`],
   [R`(c) Test`,'',R`P(6_1)P(6_2)=\tfrac19=\tfrac4{36}\ne\tfrac5{36}\ \Rightarrow\ \text{zależne}`],
   [R`(d) Bayes dla n szóstek`,R`Licznik: oszukana i n szóstek. Mianownik: obie kostki. Połówki z losowania się skracają.`,R`P(O|n\times6)=\frac{(\frac12)^n}{(\frac12)^n+(\frac16)^n}=\frac{1}{1+(\frac13)^n}`],
   [R`(d) Nierówność`,R`$\frac1{1+(1/3)^n}>0{,}99\iff(\frac13)^n<\frac1{99}\iff3^n>99$.`,R`3^4=81,\ 3^5=243\ \Rightarrow\ n\ge5\quad(\tfrac{243}{244}\approx0{,}996)`]],
  ans:R`(a) $\frac13$, $\frac34$; (b) $\frac5{12}$; (c) zależne; (d) $n\ge5$`},
 {ch:4,pts:30,q:R`Kolokwium testowe. 60% studentów jest przygotowanych. Przygotowany odpowiada poprawnie na pytanie z szansą 0,9, nieprzygotowany zgaduje (szansa 0,25). Przy ustalonym przygotowaniu odpowiedzi na pytania są niezależne. (a) [7] Student dobrze odpowiedział na 1. pytanie — szansa, że jest przygotowany? (b) [8] Szansa, że dobrze odpowie na 2., jeśli dobrze odpowiedział na 1.? (c) [7] Odpowiedział źle na oba pytania — szansa, że jednak jest przygotowany? (d) [8] Test ma n pytań, „zalicza” tylko komplet. Szansa, że nieprzygotowany zaliczy? Od jakiego n spada poniżej 1%?`,
  steps:[
   [R`Oznaczenia`,R`$P$ — przygotowany (0,6), $N$ — nie (0,4). $D_i$ — dobra odpowiedź na i-te pytanie: $P(D_i|P)=0{,}9$, $P(D_i|N)=0{,}25$.`,''],
   [R`(a) Całkowite + Bayes`,'',R`P(D_1)=0{,}9\cdot0{,}6+0{,}25\cdot0{,}4=0{,}54+0{,}1=0{,}64,\qquad P(P|D_1)=\frac{0{,}54}{0{,}64}=\frac{27}{32}\approx0{,}84`],
   [R`(b) Licznik po przygotowaniu`,'',R`P(D_1\cap D_2)=0{,}9^2\cdot0{,}6+0{,}25^2\cdot0{,}4=0{,}486+0{,}025=0{,}511`],
   [R`(b) Warunkowe`,'',R`P(D_2|D_1)=\frac{0{,}511}{0{,}64}\approx0{,}80`],
   [R`(c) Dwie złe odpowiedzi`,R`Zła odpowiedź: 0,1 (przygotowany), 0,75 (nie). Dwie złe — kwadraty.`,R`P(Z_1\cap Z_2)=0{,}1^2\cdot0{,}6+0{,}75^2\cdot0{,}4=0{,}006+0{,}225=0{,}231`],
   [R`(c) Bayes`,R`Dwie wpadki prawie przekreślają „przygotowanego”.`,R`P(P|Z_1\cap Z_2)=\frac{0{,}006}{0{,}231}=\frac{2}{77}\approx0{,}026`],
   [R`(d) Nieprzygotowany — komplet`,R`n niezależnych trafień z szansą 0,25.`,R`P(\text{zaliczy}|N)=0{,}25^n=\Big(\tfrac14\Big)^n`],
   [R`(d) Od jakiego n`,R`$(\frac14)^n<0{,}01\iff4^n>100$.`,R`4^3=64,\ 4^4=256\ \Rightarrow\ n\ge4`]],
  ans:R`(a) $\frac{27}{32}$; (b) $\approx0{,}80$; (c) $\frac2{77}$; (d) $0{,}25^n$, od $n=4$`},
 {ch:4,pts:30,q:R`Zgubione klucze. Klucze są w kurtce z szansą 0,7, w plecaku z szansą 0,3. Przeszukując właściwe miejsce, znajduje się je z szansą 0,8 (kurtka) lub 0,9 (plecak). Przy ustalonym położeniu kolejne przeszukania są niezależne. (a) [6] Masz czas na jedno przeszukanie — gdzie szukać? (b) [8] Przeszukałeś kurtkę i nic — szansa, że klucze są w kurtce? (c) [8] Miejsce wybrałeś rzutem monetą i znalazłeś — szansa, że szukałeś w kurtce? (d) [8] Przeszukujesz kurtkę dwa razy. Szansa, że znajdziesz dopiero za drugim razem?`,
  steps:[
   [R`(a) Szansa sukcesu każdej decyzji`,R`Znajdziesz tylko, gdy klucze tam są **i** je wypatrzysz.`,R`\text{kurtka: }0{,}7\cdot0{,}8=0{,}56,\qquad\text{plecak: }0{,}3\cdot0{,}9=0{,}27\ \Rightarrow\ \text{kurtka}`],
   [R`(b) Mianownik — „nie znalazł w kurtce”`,R`Klucze w kurtce, ale przeoczone: $0{,}7\cdot0{,}2$. Klucze w plecaku: szukając w kurtce nie znajdziesz na pewno ($0{,}3\cdot1$).`,R`P(Z')=0{,}14+0{,}3=0{,}44`],
   [R`(b) Bayes`,'',R`P(\text{kurtka}|Z')=\frac{0{,}14}{0{,}44}=\frac7{22}\approx0{,}32`],
   [R`(c) Drzewko z monetą`,R`½ na każde miejsce, potem sukces z szansą z (a).`,R`P(Z)=\tfrac12\cdot0{,}56+\tfrac12\cdot0{,}27=0{,}415`],
   [R`(c) Bayes`,R`Połówki się skracają.`,R`P(\text{kurtka}|Z)=\frac{0{,}56}{0{,}56+0{,}27}=\frac{56}{83}\approx0{,}67`],
   [R`(d) Jedna ścieżka`,R`Klucze w kurtce **i** pierwsze przeszukanie pudło **i** drugie trafione.`,R`0{,}7\cdot0{,}2\cdot0{,}8=0{,}112`]],
  ans:R`(a) kurtka; (b) $\frac7{22}$; (c) $\frac{56}{83}$; (d) $0{,}112$`},
 {ch:4,pts:30,q:R`Trzy maszyny produkują 50%, 30% i 20% detali; wadliwych jest odpowiednio 1%, 2% i 5%. (a) [7] Szansa, że losowy detal jest wadliwy? (b) [8] Detal okazał się wadliwy — szansa, że pochodzi z maszyny 3? (c) [8] Losujemy maszynę (z szansami 0,5 / 0,3 / 0,2) i bierzemy z niej dwa detale, niezależne przy znanej maszynie. Szansa, że oba są wadliwe? Czy „1. wadliwy” i „2. wadliwy” są niezależne? (d) [7] Pierwszy był wadliwy — szansa, że drugi też?`,
  steps:[
   [R`(a) Całkowite`,'',R`P(W)=0{,}5\cdot0{,}01+0{,}3\cdot0{,}02+0{,}2\cdot0{,}05=0{,}005+0{,}006+0{,}01=0{,}021`],
   [R`(b) Bayes`,R`Maszyna 3 robi tylko 20% detali, ale prawie połowę wadliwych.`,R`P(M_3|W)=\frac{0{,}01}{0{,}021}=\frac{10}{21}\approx0{,}48`],
   [R`(c) Oba wadliwe — całkowite`,R`Przy znanej maszynie niezależne → kwadraty.`,R`P(W_1\cap W_2)=0{,}5\cdot0{,}01^2+0{,}3\cdot0{,}02^2+0{,}2\cdot0{,}05^2=0{,}00067`],
   [R`(c) Test niezależności`,'',R`P(W_1)P(W_2)=0{,}021^2=0{,}000441\ne0{,}00067\ \Rightarrow\ \text{zależne}`],
   [R`(d) Warunkowe`,R`Wadliwy pierwszy sugeruje „złą” maszynę 3 → drugi też częściej wadliwy (3,2% zamiast 2,1%).`,R`P(W_2|W_1)=\frac{0{,}00067}{0{,}021}\approx0{,}032`]],
  ans:R`(a) $0{,}021$; (b) $\frac{10}{21}$; (c) $0{,}00067$, zależne; (d) $\approx0{,}032$`}
]});
// ═════════════ ZAD. 2 — TEORIA ═════════════
S.push({tab:'Trening 2: teoria',title:'Trening — zadanie 2: definicje i dowody',tag:'5 zestawów w stylu zad. 2 z 2026 · po 20 pkt',tasks:[
 {ch:T,pts:20,q:R`(a) [10] Podaj definicję σ-ciała i miary probabilistycznej. Udowodnij, że $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. (b) [10] Podaj definicję wartości oczekiwanej zmiennej dyskretnej i wykaż, że $E(aX+b)=aEX+b$.`,
  steps:[
   [R`(a) σ-ciało`,R`Rodzina $\mathcal F$ podzbiorów Ω taka, że: $\Omega\in\mathcal F$; $A\in\mathcal F\Rightarrow A'\in\mathcal F$; $A_1,A_2,\ldots\in\mathcal F\Rightarrow\bigcup A_i\in\mathcal F$.`,''],
   [R`(a) Miara probabilistyczna`,R`$P:\mathcal F\to[0,1]$, $P(\Omega)=1$, przeliczalna addytywność dla parami rozłącznych zbiorów.`,''],
   [R`(a) Rozbij na rozłączne kawałki`,R`$A\cup B=A\cup(B\setminus A)$ rozłącznie oraz $B=(A\cap B)\cup(B\setminus A)$ rozłącznie.`,R`P(A\cup B)=P(A)+P(B\setminus A),\qquad P(B)=P(A\cap B)+P(B\setminus A)`],
   [R`(a) Odejmij`,R`Z drugiej równości $P(B\setminus A)=P(B)-P(A\cap B)$; wstaw do pierwszej. ∎`,R`P(A\cup B)=P(A)+P(B)-P(A\cap B)`],
   [R`(b) Definicja`,R`X przyjmuje wartości $x_i$ z szansami $p_i$; zakładamy $\sum|x_i|p_i<\infty$.`,R`EX=\sum_i x_i\,p_i`],
   [R`(b) Dowód`,R`$aX+b$ przyjmuje wartości $ax_i+b$ z tymi samymi szansami $p_i$. Rozbij sumę; $\sum p_i=1$. ∎`,R`E(aX+b)=\sum_i(ax_i+b)p_i=a\sum_i x_ip_i+b\sum_i p_i=a\,EX+b`]],
  ans:'Pełne dowody w krokach.'},
 {ch:T,pts:20,q:R`(a) [10] Sformułuj i udowodnij wzór Bayesa. (b) [10] Podaj definicję dystrybuanty i 4 jej własności. Udowodnij, że $P(a<X\le b)=F(b)-F(a)$.`,
  steps:[
   [R`(a) Założenia i teza`,R`$A_1,\dots,A_n$ — układ zupełny, $P(A_i)>0$; $P(B)>0$.`,R`P(A_k|B)=\frac{P(B|A_k)P(A_k)}{\sum_{i}P(B|A_i)P(A_i)}`],
   [R`(a) Dowód — definicja warunkowego`,'',R`P(A_k|B)=\frac{P(A_k\cap B)}{P(B)}`],
   [R`(a) Licznik i mianownik`,R`Licznik: reguła łańcuchowa $P(A_k\cap B)=P(B|A_k)P(A_k)$. Mianownik: tw. o prawdopodobieństwie całkowitym. ∎`,R`P(B)=\sum_i P(B|A_i)P(A_i)`],
   [R`(b) Definicja`,'',R`F_X(x)=P(X\le x),\quad x\in\mathbb R`],
   [R`(b) Własności`,R`(1) niemalejąca; (2) prawostronnie ciągła; (3) $\lim_{x\to-\infty}F=0$; (4) $\lim_{x\to\infty}F=1$.`,''],
   [R`(b) Dowód`,R`Dla $a<b$: $\{X\le b\}=\{X\le a\}\cup\{a<X\le b\}$ — rozłącznie. Addytywność. ∎`,R`F(b)=F(a)+P(a<X\le b)\ \Rightarrow\ P(a<X\le b)=F(b)-F(a)`]],
  ans:'Pełne dowody w krokach.'},
 {ch:T,pts:20,q:R`(a) [10] Podaj definicję niezależności dwóch zdarzeń. Udowodnij: jeśli A i B są niezależne, to A i $B'$ też są niezależne. (b) [10] Podaj definicję wariancji. Wykaż, że $E(X-c)^2=Var X+(EX-c)^2$ i wywnioskuj, dla jakiego c wyrażenie $E(X-c)^2$ jest najmniejsze.`,
  steps:[
   [R`(a) Definicja`,'',R`A,B\ \text{niezależne}\iff P(A\cap B)=P(A)P(B)`],
   [R`(a) Rozbij A`,R`$A=(A\cap B)\cup(A\cap B')$ rozłącznie.`,R`P(A\cap B')=P(A)-P(A\cap B)`],
   [R`(a) Użyj niezależności A, B`,R`∎`,R`P(A\cap B')=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big)=P(A)P(B')`],
   [R`(b) Definicja`,R`$\mu=EX$.`,R`Var X=E(X-\mu)^2`],
   [R`(b) Dodaj i odejmij μ`,R`$X-c=(X-\mu)+(\mu-c)$, gdzie $\mu-c$ to liczba.`,R`(X-c)^2=(X-\mu)^2+2(\mu-c)(X-\mu)+(\mu-c)^2`],
   [R`(b) Weź E`,R`Środkowy wyraz znika, bo $E(X-\mu)=0$.`,R`E(X-c)^2=Var X+0+(\mu-c)^2`],
   [R`(b) Minimum`,R`$Var X$ nie zależy od c, a $(\mu-c)^2\ge0$ z równością tylko dla $c=\mu$. Średnia to „najlepszy środek” w sensie kwadratów.`,R`\min_c E(X-c)^2=Var X\ \ \text{dla}\ \ c=EX`]],
  ans:'Pełne dowody w krokach.'},
 {ch:T,pts:20,q:R`(a) [10] Podaj definicję prawdopodobieństwa warunkowego. Wykaż, że dla ustalonego B ($P(B)>0$) funkcja $A\mapsto P(A|B)$ jest miarą probabilistyczną. (b) [10] Podaj definicję funkcji tworzącej momenty. Wykaż, że $M_{aX+b}(t)=e^{bt}M_X(at)$ i że $M_X(0)=1$.`,
  steps:[
   [R`(a) Definicja`,'',R`P(A|B)=\frac{P(A\cap B)}{P(B)},\quad P(B)>0`],
   [R`(a) Nieujemność i normowanie`,R`Licznik $\ge0$, mianownik $>0$. Dla Ω: $\Omega\cap B=B$.`,R`P(A|B)\ge0,\qquad P(\Omega|B)=\frac{P(B)}{P(B)}=1`],
   [R`(a) Przeliczalna addytywność`,R`Jeśli $A_i$ parami rozłączne, to $A_i\cap B$ też. Addytywność P w liczniku. ∎`,R`P\Big(\bigcup A_i\Big|B\Big)=\frac{P\big(\bigcup(A_i\cap B)\big)}{P(B)}=\sum_i\frac{P(A_i\cap B)}{P(B)}=\sum_iP(A_i|B)`],
   [R`(b) Definicja`,R`Dla tych t, dla których wartość oczekiwana jest skończona.`,R`M_X(t)=E\,e^{tX}`],
   [R`(b) Przekształcenie liniowe`,R`$e^{bt}$ to liczba — wychodzi przed E.`,R`M_{aX+b}(t)=E\,e^{t(aX+b)}=e^{bt}\,E\,e^{(at)X}=e^{bt}M_X(at)`],
   [R`(b) Wartość w zerze`,R`∎`,R`M_X(0)=E\,e^{0}=E\,1=1`]],
  ans:'Pełne dowody w krokach.'},
 {ch:T,pts:20,q:R`(a) [10] Wykaż, że $P(A\cup B)\le P(A)+P(B)$ oraz $P(A\cap B)\ge P(A)+P(B)-1$. (b) [10] Podaj definicję rozkładu zmiennej losowej X. Udowodnij, że rozkład jest miarą probabilistyczną na $\mathbb R$.`,
  steps:[
   [R`(a) Wzór na sumę`,R`Z $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ i $P(A\cap B)\ge0$:`,R`P(A\cup B)\le P(A)+P(B)`],
   [R`(a) Druga nierówność`,R`Przekształć wzór na sumę i użyj $P(A\cup B)\le1$. ∎`,R`P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge P(A)+P(B)-1`],
   [R`(b) Definicja`,R`Dla borelowskiego $B\subset\mathbb R$: szansa, że X wpadnie do B.`,R`\mu_X(B)=P(X\in B)=P\big(X^{-1}(B)\big)`],
   [R`(b) Normowanie`,R`$X^{-1}(\mathbb R)=\Omega$.`,R`\mu_X(\mathbb R)=P(\Omega)=1,\qquad\mu_X(B)\ge0`],
   [R`(b) Addytywność`,R`Przeciwobraz zachowuje sumy i rozłączność: $X^{-1}(\bigcup B_i)=\bigcup X^{-1}(B_i)$, rozłączne dla rozłącznych $B_i$. ∎`,R`\mu_X\Big(\bigcup B_i\Big)=P\Big(\bigcup X^{-1}(B_i)\Big)=\sum_iP\big(X^{-1}(B_i)\big)=\sum_i\mu_X(B_i)`]],
  ans:'Pełne dowody w krokach.'}
]});
// ═════════════ ZAD. 3 — DYSTRYBUANTA Z PARAMETREM ═════════════
S.push({tab:'Trening 3: F z parametrem',title:'Trening — zadanie 3: dystrybuanta z parametrem',tag:'5 zadań w stylu zad. 3 z 2026 · po 25 pkt',tasks:[
 {ch:6,pts:25,q:R`$F(x)=0$ dla $x<0$, $F(x)=1-(1-x)^a$ dla $0\le x\le1$, $F(x)=1$ dla $x>1$. (a) [5] Dla jakich a F jest dystrybuantą rozkładu ciągłego? (b) [5] Mediana to $\frac34$ — wyznacz a. (c) [5] Gęstość. (d) [5] $EX$. (e) [5] $P(X>\frac12\mid X>\frac14)$.`,
  steps:[
   [R`(a) Monotoniczność`,R`Pochodna na $(0,1)$: $a(1-x)^{a-1}$ — nieujemna ⇔ $a\ge0$. Dla $a=0$: $F=0$ na $[0,1)$ i skok do 1 w x=1 — nie jest ciągła.`,R`a>0`],
   [R`(a) Sklejenie`,R`$F(0)=1-1=0$ (klei się z lewą częścią), $F(1)=1-0=1$ (klei się z prawą). Ciągła ✓.`,''],
   [R`(b) Mediana`,'',R`1-\Big(\tfrac14\Big)^a=\tfrac12\iff\Big(\tfrac14\Big)^a=\tfrac12\iff2a=1\iff a=\tfrac12`],
   [R`(c) Gęstość`,R`Pochodna $1-(1-x)^{1/2}$: reguła łańcuchowa, minus z $(1-x)'$ znosi minus przed nawiasem.`,R`f(x)=\tfrac12(1-x)^{-1/2}=\frac{1}{2\sqrt{1-x}},\quad0\le x<1`],
   [R`(d) Definicja + podstawienie`,R`$u=1-x$, $x=1-u$, $dx=-du$; granice się zamieniają.`,R`EX=\int_0^1\frac{x}{2\sqrt{1-x}}dx=\int_0^1\frac{1-u}{2\sqrt u}du`],
   [R`(d) Dwie całki z potęg`,R`$\int_0^1u^{-1/2}du=2$, $\int_0^1u^{1/2}du=\frac23$.`,R`EX=\tfrac12\Big(2-\tfrac23\Big)=\tfrac23`],
   [R`(e) Warunkowe przez ogony`,R`$\{X>\frac12\}\subset\{X>\frac14\}$; $P(X>x)=1-F(x)=(1-x)^{1/2}$.`,R`\frac{P(X>\frac12)}{P(X>\frac14)}=\frac{\sqrt{1/2}}{\sqrt{3/4}}=\sqrt{\tfrac23}\approx0{,}82`]],
  ans:R`$a>0$; $a=\frac12$; $\frac1{2\sqrt{1-x}}$; $\frac23$; $\sqrt{2/3}$`},
 {ch:6,pts:25,q:R`Rozkład Pareto: $F(x)=0$ dla $x<1$, $F(x)=1-x^{-a}$ dla $x\ge1$. (a) [5] Dla jakich a to dystrybuanta rozkładu ciągłego? (b) [5] Mediana to 4 — wyznacz a. (c) [5] Gęstość. (d) [5] Dla jakich $k>0$ istnieje $E(X^k)$? Oblicz go. (e) [5] $P(X>9\mid X>4)$.`,
  steps:[
   [R`(a) Granice i monotoniczność`,R`Potrzeba $x^{-a}\to0$ przy $x\to\infty$ (granica 1) i $x^{-a}$ malejącej — oba ⇔ $a>0$. $F(1)=0$ — klei się z lewą częścią.`,R`a>0`],
   [R`(b) Mediana`,'',R`1-4^{-a}=\tfrac12\iff4^{-a}=\tfrac12\iff2^{-2a}=2^{-1}\iff a=\tfrac12`],
   [R`(c) Gęstość`,R`$(1-x^{-1/2})'=\frac12x^{-3/2}$.`,R`f(x)=\tfrac12x^{-3/2},\quad x\ge1`],
   [R`(d) Całka`,R`$x^k\cdot\frac12x^{-3/2}=\frac12x^{k-3/2}$. Całka z $x^m$ do ∞ skończona ⇔ $m<-1$.`,R`k-\tfrac32<-1\iff k<\tfrac12`],
   [R`(d) Wynik`,R`Uwaga: $EX$ (k = 1) **nie istnieje** — ogon za gruby!`,R`E(X^k)=\tfrac12\Big[\frac{x^{k-\frac12}}{k-\frac12}\Big]_1^\infty=\frac{1}{1-2k},\quad0<k<\tfrac12`],
   [R`(e) Ogony`,R`$P(X>x)=x^{-1/2}$.`,R`\frac{P(X>9)}{P(X>4)}=\frac{9^{-1/2}}{4^{-1/2}}=\frac{1/3}{1/2}=\frac23`]],
  ans:R`$a>0$; $a=\frac12$; $\frac12x^{-3/2}$; $k<\frac12$, $\frac1{1-2k}$; $\frac23$`},
 {ch:6,pts:25,q:R`$F(x)=0$ dla $x<0$, $F(x)=cx^2$ dla $0\le x\le\theta$, $F(x)=1$ dla $x>\theta$ ($c>0$, $\theta>0$). (a) [5] Dla jakich c F jest dystrybuantą ciągłą? (b) [5] Mediana to $\sqrt2$ — wyznacz θ. (c) [5] Gęstość. (d) [5] $EX$ i $Var X$. (e) [5] $P(X\le1\mid X\le\sqrt2)$.`,
  steps:[
   [R`(a) Ciągłość w θ`,R`W 0: $c\cdot0=0$ ✓. W θ musi być 1.`,R`c\theta^2=1\iff c=\frac1{\theta^2}`],
   [R`(b) Mediana`,'',R`\frac{(\sqrt2)^2}{\theta^2}=\frac12\iff\theta^2=4\iff\theta=2,\quad F(x)=\tfrac{x^2}4`],
   [R`(c) Gęstość`,'',R`f(x)=\frac x2,\quad0\le x\le2`],
   [R`(d) EX`,'',R`EX=\int_0^2x\cdot\frac x2dx=\Big[\frac{x^3}6\Big]_0^2=\frac43`],
   [R`(d) EX² i Var`,'',R`EX^2=\int_0^2\frac{x^3}2dx=\Big[\frac{x^4}8\Big]_0^2=2,\qquad Var X=2-\tfrac{16}9=\tfrac29`],
   [R`(e) Warunkowe`,R`$\{X\le1\}\subset\{X\le\sqrt2\}$; $F(\sqrt2)=\frac12$ (to mediana!).`,R`\frac{F(1)}{F(\sqrt2)}=\frac{1/4}{1/2}=\frac12`]],
  ans:R`$c=\frac1{\theta^2}$; $\theta=2$; $\frac x2$; $\frac43$, $\frac29$; $\frac12$`},
 {ch:6,pts:25,q:R`$F(x)=0$ dla $x<0$, $F(x)=a+bx$ dla $0\le x<1$, $F(x)=1$ dla $x\ge1$. (a) [5] Dla jakich a, b to dystrybuanta? Kiedy rozkład jest ciągły? (b) [5] Niech $a=\frac14$, $b=\frac12$. Wyznacz $P(X=0)$ i $P(X=1)$. (c) [5] Mediana. (d) [5] $EX$. (e) [5] $P(X\le\frac12\mid X<1)$.`,
  steps:[
   [R`(a) Warunki`,R`Niemalejąca: $b\ge0$; nie spada w 0: $a\ge0$; nie spada w 1: $a+b\le1$. Prawostronna ciągłość zachodzi (przedziały domknięte z lewej).`,R`a\ge0,\ b\ge0,\ a+b\le1`],
   [R`(a) Ciągłość`,R`Brak skoku w 0: $a=0$; brak skoku w 1: $a+b=1$.`,R`\text{ciągły}\iff a=0,\ b=1\ \ (\mathcal U(0,1))`],
   [R`(b) Atomy = skoki`,R`$P(X=x)=F(x)-F(x^-)$.`,R`P(X=0)=\tfrac14-0=\tfrac14,\qquad P(X=1)=1-\big(\tfrac14+\tfrac12\big)=\tfrac14`],
   [R`(c) Mediana`,'',R`\tfrac14+\tfrac12m=\tfrac12\iff m=\tfrac12`],
   [R`(d) EX — atomy + część ciągła`,R`Na $(0,1)$ gęstość $f=b=\frac12$.`,R`EX=0\cdot\tfrac14+\int_0^1x\cdot\tfrac12dx+1\cdot\tfrac14=0+\tfrac14+\tfrac14=\tfrac12`],
   [R`(e) Warunkowe`,R`$P(X<1)=F(1^-)=\frac34$ (bez atomu w 1).`,R`\frac{F(\frac12)}{P(X<1)}=\frac{\frac14+\frac14}{\frac34}=\frac23`]],
  ans:R`$a,b\ge0$, $a+b\le1$ (ciągły: $a=0,b=1$); $\frac14$, $\frac14$; $\frac12$; $\frac12$; $\frac23$`},
 {ch:6,pts:25,q:R`$F(x)=0$ dla $x<0$, $F(x)=\sin x$ dla $0\le x\le\theta$, $F(x)=1$ dla $x>\theta$. (a) [5] Dla jakich θ F jest dystrybuantą ciągłą? (b) [5] Mediana. (c) [5] Gęstość. (d) [5] $EX$. (e) [5] $P(X\le\frac\pi6\mid X\le\frac\pi4)$.`,
  steps:[
   [R`(a) Ciągłość i monotoniczność`,R`Ciągłość w θ: $\sin\theta=1$. Monotoniczność: sin rośnie na $[0,\frac\pi2]$; najmniejsze θ z $\sin\theta=1$ to $\frac\pi2$.`,R`\theta=\tfrac\pi2`],
   [R`(b) Mediana`,'',R`\sin m=\tfrac12\iff m=\tfrac\pi6`],
   [R`(c) Gęstość`,'',R`f(x)=\cos x,\quad0\le x\le\tfrac\pi2`],
   [R`(d) Przez części`,R`$u=x$, $dv=\cos x\,dx$ ⇒ $v=\sin x$.`,R`EX=\int_0^{\pi/2}x\cos x\,dx=\big[x\sin x\big]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,dx`],
   [R`(d) Policz`,'',R`EX=\tfrac\pi2-\big[-\cos x\big]_0^{\pi/2}=\tfrac\pi2-1\approx0{,}57`],
   [R`(e) Warunkowe`,'',R`\frac{\sin\frac\pi6}{\sin\frac\pi4}=\frac{1/2}{\sqrt2/2}=\frac{1}{\sqrt2}\approx0{,}71`]],
  ans:R`$\theta=\frac\pi2$; $\frac\pi6$; $\cos x$; $\frac\pi2-1$; $\frac1{\sqrt2}$`}
]});
// ═════════════ ZAD. 4 — ROZKŁAD + MGF ═════════════
S.push({tab:'Trening 4: rozkład + M(t)',title:'Trening — zadanie 4: rozkład i funkcja tworząca momenty',tag:'5 zadań w stylu zad. 4 z 2026 · po 25 pkt',tasks:[
 {ch:8,pts:25,q:R`Na czat roku przychodzi średnio 4 pytania na godzinę „czy to będzie na kolosie”; liczba pytań X w ciągu godziny ma rozkład Poissona. (a) [5] Rozkład X; $P(X=0)$ i $P(X\ge2)$. (b) [5] Starosta odpisuje w godzinach, w których przyszło co najwyżej 1 pytanie; godziny niezależne. Rozkład liczby takich godzin wśród 3 kolejnych i szansa, że odpisze dokładnie raz. (c) [15] Z definicji $M_X(t)$ z dziedziną; z niej $EX$ i $Var X$.`,
  steps:[
   [R`(a) Rozkład`,'',R`X\sim Pois(4):\ P(X=k)=e^{-4}\frac{4^k}{k!}`],
   [R`(a) Szanse`,R`„Co najmniej 2” → dopełnienie.`,R`P(X=0)=e^{-4}\approx0{,}018,\qquad P(X\ge2)=1-e^{-4}(1+4)=1-5e^{-4}\approx0{,}908`],
   [R`(b) Zadanie w zadaniu`,R`Każda godzina to próba; sukces = „co najwyżej 1 pytanie”.`,R`p=P(X\le1)=5e^{-4}\approx0{,}092,\qquad Y\sim Bin(3,p)`],
   [R`(b) Dokładnie raz`,'',R`P(Y=1)=3p(1-p)^2\approx0{,}227`],
   [R`(c) Definicja`,'',R`M_X(t)=\sum_{k=0}^\infty e^{tk}e^{-4}\frac{4^k}{k!}=e^{-4}\sum_{k=0}^\infty\frac{(4e^t)^k}{k!}`],
   [R`(c) Szereg $e^a$`,R`Zbieżny dla każdego a.`,R`M_X(t)=e^{-4}e^{4e^t}=e^{4(e^t-1)},\quad t\in\mathbb R`],
   [R`(c) Pochodne`,'',R`M'(t)=4e^tM(t),\qquad M''(t)=(4e^t+16e^{2t})M(t)`],
   [R`(c) Momenty`,'',R`EX=M'(0)=4,\quad EX^2=M''(0)=20,\quad Var X=20-16=4`]],
  ans:R`$e^{-4}$, $1-5e^{-4}$; $Bin(3,5e^{-4})$, $\approx0{,}227$; $e^{4(e^t-1)}$, $EX=Var X=4$`},
 {ch:8,pts:25,q:R`Test ma 10 pytań z 4 odpowiedziami; nieprzygotowany student zgaduje każdą niezależnie. X — liczba trafień. (a) [5] Rozkład X; $P(X=0)$ i $P(X\ge2)$. (b) [5] Najbardziej prawdopodobna liczba trafień (wskazówka: iloraz $\frac{p(k+1)}{p(k)}$). (c) [15] Z definicji $M_X(t)$ z dziedziną; z niej $EX$ i $Var X$.`,
  steps:[
   [R`(a) Rozkład`,'',R`X\sim Bin(10,\tfrac14):\ P(X=k)=\binom{10}k\Big(\tfrac14\Big)^k\Big(\tfrac34\Big)^{10-k}`],
   [R`(a) Szanse`,'',R`P(X=0)=\big(\tfrac34\big)^{10}\approx0{,}056,\quad P(X\ge2)=1-\big(\tfrac34\big)^{10}-10\cdot\tfrac14\big(\tfrac34\big)^9\approx0{,}756`],
   [R`(b) Iloraz kolejnych`,R`Silnie się skracają.`,R`\frac{p(k+1)}{p(k)}=\frac{10-k}{k+1}\cdot\frac{1/4}{3/4}=\frac{10-k}{3(k+1)}`],
   [R`(b) Kiedy rośnie`,R`$\frac{10-k}{3(k+1)}>1\iff k<\frac74$: rośnie dla k = 0, 1, potem maleje.`,R`\text{moda}=2\quad(p(2)\approx0{,}282)`],
   [R`(c) Definicja → dwumian Newtona`,'',R`M_X(t)=\sum_{k=0}^{10}\binom{10}k\Big(\tfrac14e^t\Big)^k\Big(\tfrac34\Big)^{10-k}=\Big(\tfrac34+\tfrac14e^t\Big)^{10},\quad t\in\mathbb R`],
   [R`(c) EX`,'',R`M'(t)=10\Big(\tfrac34+\tfrac14e^t\Big)^9\cdot\tfrac14e^t\Rightarrow EX=\tfrac{10}4=2{,}5`],
   [R`(c) EX² i Var`,R`Pochodna iloczynu.`,R`M''(0)=10\cdot9\cdot\tfrac1{16}+10\cdot\tfrac14=\tfrac{90}{16}+\tfrac{40}{16}=\tfrac{130}{16},\quad Var X=\tfrac{130}{16}-\tfrac{100}{16}=\tfrac{30}{16}=1{,}875`]],
  ans:R`$\approx0{,}056$, $\approx0{,}756$; moda 2; $(\frac34+\frac14e^t)^{10}$, $EX=2{,}5$, $Var=1{,}875$`},
 {ch:8,pts:25,q:R`Czas T (w godzinach) do awarii serwera USOS ma rozkład wykładniczy z medianą $10\ln2$. (a) [5] Wyznacz λ, gęstość i dystrybuantę. (b) [5] Serwer działa już 20 h. Szansa, że wytrzyma jeszcze co najmniej 10 h? Porównaj z $P(T>10)$. (c) [15] Z definicji $M_T(t)$ z dziedziną; z niej $ET$ i $Var\,T$.`,
  steps:[
   [R`(a) λ z mediany`,R`$F(m)=\frac12\iff e^{-\lambda m}=\frac12\iff m=\frac{\ln2}\lambda$.`,R`\frac{\ln2}{\lambda}=10\ln2\iff\lambda=\tfrac1{10}`],
   [R`(a) f i F`,'',R`f(x)=\tfrac1{10}e^{-x/10},\quad F(x)=1-e^{-x/10}\quad(x\ge0)`],
   [R`(b) Brak pamięci`,'',R`P(T>30|T>20)=\frac{e^{-3}}{e^{-2}}=e^{-1}=P(T>10)\approx0{,}37`],
   [R`(c) Definicja`,'',R`M_T(t)=\tfrac1{10}\int_0^\infty e^{-(\frac1{10}-t)x}dx`],
   [R`(c) Dziedzina i wynik`,'',R`t<\tfrac1{10}:\quad M_T(t)=\frac{1/10}{1/10-t}=\frac{1}{1-10t}`],
   [R`(c) Pochodne`,'',R`M'(t)=\frac{10}{(1-10t)^2},\quad M''(t)=\frac{200}{(1-10t)^3}`],
   [R`(c) Momenty`,'',R`ET=10,\quad ET^2=200,\quad Var\,T=200-100=100`]],
  ans:R`$\lambda=\frac1{10}$; $e^{-1}$ (brak pamięci); $\frac1{1-10t}$, $t<\frac1{10}$; $ET=10$, $Var=100$`},
 {ch:8,pts:25,q:R`Rzucasz kostką, aż wypadnie szóstka. N — liczba rzutów. (a) [5] Rozkład N; $P(N=3)$ i $P(N>4)$. (b) [5] Szansa, że N jest parzyste. (c) [15] Z definicji $M_N(t)$ z dziedziną; z niej $EN$ i $Var\,N$.`,
  steps:[
   [R`(a) Rozkład`,'',R`N\sim Geom(\tfrac16):\ P(N=k)=\big(\tfrac56\big)^{k-1}\tfrac16`],
   [R`(a) Szanse`,R`$N>4$ = cztery pierwsze rzuty bez szóstki.`,R`P(N=3)=\tfrac{25}{216}\approx0{,}116,\qquad P(N>4)=\big(\tfrac56\big)^4\approx0{,}482`],
   [R`(b) Suma po parzystych`,R`$k=2j$: $(\frac56)^{2j-1}\frac16$ — szereg geometryczny o ilorazie $\frac{25}{36}$.`,R`\sum_{j\ge1}\tfrac16\big(\tfrac56\big)^{2j-1}=\frac{\frac16\cdot\frac56}{1-\frac{25}{36}}=\frac{5/36}{11/36}=\frac5{11}`],
   [R`(c) Definicja → szereg geometryczny`,'',R`M_N(t)=\sum_{k\ge1}e^{tk}\big(\tfrac56\big)^{k-1}\tfrac16=\frac{\frac16e^t}{1-\frac56e^t}=\frac{e^t}{6-5e^t}`],
   [R`(c) Dziedzina`,'',R`\tfrac56e^t<1\iff t<\ln\tfrac65`],
   [R`(c) EN`,'',R`M'(t)=\frac{6e^t}{(6-5e^t)^2}\Rightarrow EN=6`],
   [R`(c) Var`,R`Ogólnie $M''(0)=\frac{2-\theta}{\theta^2}$ dla Geom(θ).`,R`EN^2=M''(0)=\frac{11/6}{1/36}=66,\qquad Var\,N=66-36=30`]],
  ans:R`$\frac{25}{216}$, $(\frac56)^4$; $\frac5{11}$; $\frac{e^t}{6-5e^t}$, $t<\ln\frac65$; $EN=6$, $Var=30$`},
 {ch:8,pts:25,q:R`Tramwaj jeździ co 10 minut, przychodzisz na przystanek w losowej chwili; czas czekania $T\sim\mathcal U(0,10)$. (a) [5] Gęstość, dystrybuanta, $P(T>7)$. (b) [5] Czekasz już 4 min — szansa, że poczekasz jeszcze ponad 3? Porównaj z $P(T>3)$. Czy rozkład jest bez pamięci? (c) [15] Z definicji $M_T(t)$; z rozwinięcia w szereg $ET$ i $Var\,T$.`,
  steps:[
   [R`(a) f i F`,'',R`f(x)=\tfrac1{10},\quad F(x)=\tfrac x{10}\quad(0\le x\le10),\qquad P(T>7)=\tfrac3{10}`],
   [R`(b) Warunkowe`,'',R`P(T>7|T>4)=\frac{3/10}{6/10}=\frac12`],
   [R`(b) Porównanie`,R`$\frac12\ne0{,}7$ — rozkład jednostajny **ma pamięć**: im dłużej czekasz, tym bliżej tramwaj. (Bez pamięci jest wykładniczy.)`,R`P(T>3)=0{,}7`],
   [R`(c) Definicja`,'',R`M_T(t)=\int_0^{10}e^{tx}\tfrac1{10}dx=\frac{e^{10t}-1}{10t}\ (t\ne0),\quad M_T(0)=1;\ \ t\in\mathbb R`],
   [R`(c) Szereg`,R`$e^{10t}-1=\sum_{n\ge1}\frac{(10t)^n}{n!}$; dziel przez $10t$.`,R`M_T(t)=1+\frac{10t}{2!}+\frac{(10t)^2}{3!}+\dots=1+5t+\frac{100}{6}t^2+\dots`],
   [R`(c) Odczytaj momenty`,R`$M(t)=1+t\,ET+\frac{t^2}{2}ET^2+\dots$`,R`ET=5,\quad\tfrac12ET^2=\tfrac{100}6\Rightarrow ET^2=\tfrac{100}3,\quad Var\,T=\tfrac{100}3-25=\tfrac{25}3`]],
  ans:R`$0{,}3$; $\frac12\ne0{,}7$ (ma pamięć); $\frac{e^{10t}-1}{10t}$; $ET=5$, $Var=\frac{25}3$`}
]});
module.exports={S};
