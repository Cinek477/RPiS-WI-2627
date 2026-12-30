'use strict';
// 5 próbnych kolosów z rozdz. 2–9. Zadania autorskie, wyniki sprawdzone rachunkiem i symulacją Monte Carlo.
// zadanie: {ch, pts, q, steps:[[tytuł, tekst, tex]], ans}
const K=[];
K.push({title:'Kolos próbny 1',tag:'rozgrzewka — klasyka',tasks:[
 {ch:2,pts:5,q:'Ania i Bartek umówili się między 12:00 a 13:00; każde przychodzi w losowej chwili (niezależnie) i czeka 15 minut. Jaka jest szansa, że się spotkają?',
  steps:[['Model','$(x,y)$ — minuty przyjścia, punkt kwadratu $60\\times60$ (pole 3600).',''],['Zdarzenie','Spotkanie: $|x-y|\\le15$ — pas wokół przekątnej.',''],['Dopełnienie','Dwa trójkąty o przyprostokątnych 45 tworzą kwadrat $45\\times45$.','P=1-\\frac{45^2}{60^2}=1-\\frac9{16}=\\frac7{16}']],ans:'$\\frac7{16}\\approx0{,}4375$'},
 {ch:2,pts:4,q:'W urnie jest 5 kul białych i 3 czarne. Losujemy 3 kule bez zwracania. Jaka jest szansa, że dokładnie 2 są białe?',
  steps:[['Ω','Kolejność nieistotna: $\\binom83=56$ zbiorów.',''],['Sprzyjające','2 z 5 białych i 1 z 3 czarnych.','\\binom52\\binom31=30'],['Wynik','','P=\\frac{30}{56}=\\frac{15}{28}']],ans:'$\\frac{15}{28}\\approx0{,}536$'},
 {ch:4,pts:5,q:'Śruby produkują maszyny A (50%), B (30%), C (20%); wadliwych jest odpowiednio 2%, 3%, 5%. (a) Jaki procent śrub jest wadliwy? (b) Wylosowana śruba jest wadliwa — jaka szansa, że pochodzi z C?',
  steps:[['(a) Całkowite','','P(W)=0{,}5\\cdot0{,}02+0{,}3\\cdot0{,}03+0{,}2\\cdot0{,}05=0{,}01+0{,}009+0{,}01=0{,}029'],['(b) Bayes','','P(C|W)=\\frac{0{,}01}{0{,}029}=\\frac{10}{29}\\approx0{,}345']],ans:'(a) 2,9%, (b) $\\frac{10}{29}\\approx0{,}345$'},
 {ch:6,pts:5,q:'$f(x)=cx^2$ dla $x\\in[0,3]$, 0 poza. Wyznacz $c$, dystrybuantę i $P(1<X<2)$.',
  steps:[['Stała','','\\int_0^3cx^2dx=9c=1\\Rightarrow c=\\tfrac19'],['Dystrybuanta','','F(x)=\\begin{cases}0&x<0\\\\ \\frac{x^3}{27}&0\\le x\\le3\\\\1&x>3\\end{cases}'],['Przedział','','P(1<X<2)=F(2)-F(1)=\\tfrac{8-1}{27}=\\tfrac7{27}']],ans:'$c=\\frac19$, $P=\\frac7{27}$'},
 {ch:7,pts:5,q:'Dla X z poprzedniego zadania policz $EX$, $Var X$ i medianę.',
  steps:[['EX','','EX=\\int_0^3x\\cdot\\tfrac{x^2}9dx=\\tfrac19\\cdot\\tfrac{81}4=\\tfrac94'],['EX²','','EX^2=\\tfrac19\\cdot\\tfrac{243}5=\\tfrac{27}5'],['Wariancja','','Var X=\\tfrac{27}5-\\tfrac{81}{16}=\\tfrac{432-405}{80}=\\tfrac{27}{80}'],['Mediana','','\\tfrac{m^3}{27}=\\tfrac12\\Rightarrow m=\\tfrac3{\\sqrt[3]2}\\approx2{,}381']],ans:'$EX=\\frac94$, $Var=\\frac{27}{80}$, $m\\approx2{,}381$'},
 {ch:8,pts:4,q:'Test ma 10 pytań ABCD (jedna poprawna). Strzelasz losowo. Jaka jest szansa, że zdobędziesz co najmniej 5 punktów?',
  steps:[['Rozkład','Liczba trafień $X\\sim Bin(10,\\tfrac14)$.',''],['Dopełnienie','','P(X\\ge5)=1-\\sum_{k=0}^4\\binom{10}k\\left(\\tfrac14\\right)^k\\left(\\tfrac34\\right)^{10-k}\\approx0{,}078']],ans:'$\\approx7{,}8\\%$ — strzelanie się nie opłaca'},
 {ch:9,pts:6,q:'$X\\sim\\mathcal U(-1,2)$. Wyznacz dystrybuantę i gęstość $Y=X^2$.',
  steps:[['Zakres','$Y\\in[0,4]$. Uwaga: $X^2\\le y$ oznacza $-\\sqrt y\\le X\\le\\sqrt y$, ale X nie schodzi poniżej −1.',''],['y ∈ [0,1]','Cały przedział $[-\\sqrt y,\\sqrt y]$ leży w $(-1,2)$.','F_Y(y)=\\frac{2\\sqrt y}3'],['y ∈ [1,4]','Lewy koniec obcina −1.','F_Y(y)=\\frac{\\sqrt y+1}3'],['Gęstość','','f_Y(y)=\\begin{cases}\\frac1{3\\sqrt y}&0<y<1\\\\ \\frac1{6\\sqrt y}&1<y<4\\end{cases}']],ans:'jak wyżej — kluczowe: dwa przedziały dla y'}
]});
K.push({title:'Kolos próbny 2',tag:'kostki, maile, telefony',tasks:[
 {ch:2,pts:4,q:'Na odcinku $[0,1]$ losujemy niezależnie dwa punkty. Jaka jest szansa, że ich odległość przekracza $\\frac13$?',
  steps:[['Kwadrat','$(x,y)\\in[0,1]^2$. Zdarzenie $|x-y|>\\frac13$ to dwa trójkąty w rogach.',''],['Pole','Przyprostokątne $\\frac23$, dwa trójkąty = kwadrat $\\frac23\\times\\frac23$.','P=\\left(\\tfrac23\\right)^2=\\tfrac49']],ans:'$\\frac49$'},
 {ch:2,pts:4,q:'Rzucamy 4 kostkami. Jaka jest szansa, że (a) wypadnie co najmniej jedna szóstka, (b) wszystkie wyniki będą różne?',
  steps:[['(a) Dopełnienie','','1-\\left(\\tfrac56\\right)^4=\\tfrac{671}{1296}\\approx0{,}518'],['(b) Wariacje bez powtórzeń','','\\frac{6\\cdot5\\cdot4\\cdot3}{6^4}=\\frac{360}{1296}=\\frac5{18}']],ans:'(a) $\\frac{671}{1296}$, (b) $\\frac5{18}$'},
 {ch:3,pts:5,q:'Dwie kostki. A: na pierwszej parzysta liczba, B: suma 7, C: suma 8. Czy A i B są niezależne? A i C?',
  steps:[['A i B','$P(A)=\\frac12$, $P(B)=\\frac6{36}=\\frac16$. A∩B: (2,5), (4,3), (6,1).','P(A\\cap B)=\\tfrac3{36}=\\tfrac1{12}=\\tfrac12\\cdot\\tfrac16\\ \\checkmark'],['A i C','$P(C)=\\frac5{36}$. A∩C: (2,6), (4,4), (6,2).','P(A\\cap C)=\\tfrac3{36}\\ne\\tfrac12\\cdot\\tfrac5{36}=\\tfrac5{72}']],ans:'A, B niezależne; A, C zależne'},
 {ch:4,pts:5,q:'40% maili to spam. Słowo „promocja” pojawia się w 60% spamu i w 5% normalnych maili. Mail zawiera „promocja” — jaka szansa, że to spam?',
  steps:[['Ścieżki','Spam i „promocja”: $0{,}4\\cdot0{,}6=0{,}24$. Normalny i „promocja”: $0{,}6\\cdot0{,}05=0{,}03$.',''],['Bayes','','P(S|\\text{prom.})=\\frac{0{,}24}{0{,}27}=\\frac89']],ans:'$\\frac89\\approx0{,}889$'},
 {ch:6,pts:5,q:'$P(X=k)=ck$ dla $k=1,2,3,4$. Wyznacz $c$, dystrybuantę, $EX$, $Var X$ i medianę.',
  steps:[['c','','c(1+2+3+4)=1\\Rightarrow c=\\tfrac1{10}'],['F (schodki)','$F$: 0 dla $x<1$, $0{,}1$ na $[1,2)$, $0{,}3$ na $[2,3)$, $0{,}6$ na $[3,4)$, 1 od 4.',''],['E i Var','','EX=\\tfrac{1+4+9+16}{10}=3,\\quad EX^2=\\tfrac{1+8+27+64}{10}=10,\\quad Var X=10-9=1'],['Mediana','$F(2)=0{,}3<\\frac12\\le F(3)=0{,}6$.','m=3']],ans:'$c=\\frac1{10}$, $EX=3$, $Var=1$, $m=3$'},
 {ch:8,pts:5,q:'Do dziekanatu dzwoni średnio 3 osoby na godzinę (proces Poissona). (a) Szansa, że w ciągu 20 minut nikt nie zadzwoni? (b) Że w ciągu godziny zadzwonią co najmniej 2 osoby?',
  steps:[['(a)','W 20 min średnio $\\lambda=1$.','P(N=0)=e^{-1}\\approx0{,}368'],['(b)','$N\\sim Pois(3)$, dopełnienie 0 i 1.','P(N\\ge2)=1-e^{-3}(1+3)\\approx0{,}801']],ans:'(a) $e^{-1}$, (b) $1-4e^{-3}$'},
 {ch:9,pts:5,q:'$X\\sim Exp(2)$, $Y=3X+1$. Wyznacz dystrybuantę Y i $EY$.',
  steps:[['Metoda dystrybuanty','Dla $y\\ge1$:','F_Y(y)=P\\left(X\\le\\tfrac{y-1}3\\right)=1-e^{-\\frac{2(y-1)}3}'],['E','Liniowość.','EY=3\\cdot\\tfrac12+1=\\tfrac52']],ans:'$F_Y(y)=1-e^{-2(y-1)/3}$ dla $y\\ge1$; $EY=\\frac52$'}
]});
K.push({title:'Kolos próbny 3',tag:'teoria + atomy',tasks:[
 {ch:2,pts:4,q:'$\\Omega=\\{a,b,c,d\\}$. Wypisz najmniejszą σ-algebrę zawierającą $\\{a\\}$ i $\\{b,c\\}$.',
  steps:[['Atomy','Dopełnienie sumy: $\\{d\\}$. „Klocki”: $\\{a\\},\\{b,c\\},\\{d\\}$ — rozłączne, w sumie Ω.',''],['Wszystkie sumy klocków','$2^3=8$ zbiorów.','\\{\\varnothing,\\{a\\},\\{b,c\\},\\{d\\},\\{a,b,c\\},\\{a,d\\},\\{b,c,d\\},\\Omega\\}']],ans:'8 zbiorów jak wyżej'},
 {ch:2,pts:4,q:'Patyk długości 1 łamiemy w losowym punkcie. Jaka jest szansa, że dłuższy kawałek jest co najmniej 2 razy dłuższy od krótszego?',
  steps:[['Warunek','Krótszy $s=\\min(x,1-x)$, dłuższy $1-s$. $1-s\\ge2s\\iff s\\le\\frac13$.',''],['Długość','$x\\in[0,\\frac13]\\cup[\\frac23,1]$.','P=\\tfrac23']],ans:'$\\frac23$'},
 {ch:3,pts:4,q:'Z talii 52 kart losujemy 3 bez zwracania. Jaka jest szansa, że wszystkie są kierami?',
  steps:[['Reguła łańcuchowa','','P=\\frac{13}{52}\\cdot\\frac{12}{51}\\cdot\\frac{11}{50}=\\frac{1716}{132600}=\\frac{11}{850}\\approx0{,}0129']],ans:'$\\frac{11}{850}$'},
 {ch:4,pts:4,q:'Urna 1: 3 białe, 2 czarne. Urna 2: 1 biała, 4 czarne. Rzutem monetą wybieramy urnę i losujemy kulę — jest biała. Szansa, że to urna 1?',
  steps:[['Bayes','','P(U_1|B)=\\frac{\\frac12\\cdot\\frac35}{\\frac12\\cdot\\frac35+\\frac12\\cdot\\frac15}=\\frac34']],ans:'$\\frac34$'},
 {ch:6,pts:6,q:'$F(x)=0$ dla $x<0$; $\\frac x4$ dla $0\\le x<1$; $\\frac12$ dla $1\\le x<2$; $1-\\frac1{2x}$ dla $x\\ge2$. Oblicz $P(X=1)$, $P(X=2)$, $P(\\frac12<X\\le3)$. Czy rozkład jest ciągły?',
  steps:[['Skok w 1','','P(X=1)=F(1)-F(1^-)=\\tfrac12-\\tfrac14=\\tfrac14'],['Skok w 2','','P(X=2)=F(2)-F(2^-)=\\tfrac34-\\tfrac12=\\tfrac14'],['Przedział','','P(\\tfrac12<X\\le3)=F(3)-F(\\tfrac12)=\\tfrac56-\\tfrac18=\\tfrac{17}{24}'],['Ciągłość','Są atomy, więc nie jest ciągły (to mieszanka).','']],ans:'$\\frac14$, $\\frac14$, $\\frac{17}{24}$; nie jest ciągły'},
 {ch:8,pts:5,q:'Rzucasz kostką aż do pierwszej szóstki. X — liczba rzutów. Oblicz $EX$, $Var X$, $P(X>4)$ oraz $P(X>6\\mid X>2)$.',
  steps:[['Rozkład','$X\\sim Geom(\\frac16)$.','EX=6,\\quad Var X=\\frac{5/6}{1/36}=30'],['Ogon','Pierwsze 4 rzuty bez szóstki.','P(X>4)=\\left(\\tfrac56\\right)^4\\approx0{,}482'],['Brak pamięci','','P(X>6|X>2)=P(X>4)\\approx0{,}482']],ans:'$6$, $30$, $\\left(\\frac56\\right)^4$ dwa razy'},
 {ch:9,pts:5,q:'$X\\sim\\mathcal N(0,1)$. Wyznacz dystrybuantę i gęstość $Y=|X|$ oraz $P(Y\\le1)$.',
  steps:[['Dystrybuanta','Dla $y\\ge0$:','F_Y(y)=P(-y\\le X\\le y)=2\\Phi(y)-1'],['Gęstość','','f_Y(y)=2\\varphi(y)=\\sqrt{\\tfrac2\\pi}e^{-y^2/2},\\ y>0'],['Liczba','','P(Y\\le1)=2\\Phi(1)-1\\approx0{,}683']],ans:'$2\\Phi(y)-1$; $0{,}683$'}
]});
K.push({title:'Kolos próbny 4',tag:'sesja i oceny',tasks:[
 {ch:2,pts:4,q:'10 osób siada losowo w jednym rzędzie. Jaka jest szansa, że Ania i Bartek siedzą obok siebie?',
  steps:[['Sklejenie','Traktujesz parę jak jedną osobę: $9!$ ustawień, para w 2 kolejnościach.','P=\\frac{2\\cdot9!}{10!}=\\frac2{10}=\\frac15']],ans:'$\\frac15$'},
 {ch:2,pts:5,q:'Liczby $p,q$ losujemy niezależnie z $[0,1]$. Jaka jest szansa, że równanie $x^2+px+q=0$ ma pierwiastki rzeczywiste?',
  steps:[['Warunek','$\\Delta=p^2-4q\\ge0\\iff q\\le\\frac{p^2}4$.',''],['Pole pod parabolą','','P=\\int_0^1\\tfrac{p^2}4dp=\\tfrac1{12}']],ans:'$\\frac1{12}$'},
 {ch:3,pts:5,q:'Zdajesz trzy egzaminy niezależnie z szansami 0,9; 0,8; 0,7. Jaka jest szansa, że zdasz (a) dokładnie dwa, (b) co najmniej jeden?',
  steps:[['(a) Trzy rozłączne układy','','0{,}9\\cdot0{,}8\\cdot0{,}3+0{,}9\\cdot0{,}2\\cdot0{,}7+0{,}1\\cdot0{,}8\\cdot0{,}7=0{,}216+0{,}126+0{,}056=0{,}398'],['(b) Dopełnienie','','1-0{,}1\\cdot0{,}2\\cdot0{,}3=0{,}994']],ans:'(a) 0,398, (b) 0,994'},
 {ch:4,pts:5,q:'W woreczku są 3 monety: dwie orły, uczciwa, dwie reszki. Losujemy monetę, rzucamy — orzeł. (a) Szansa, że to moneta z dwoma orłami? (b) Rzucamy nią jeszcze raz — szansa na orła?',
  steps:[['(a) Bayes','','P(OO|O)=\\frac{\\frac13\\cdot1}{\\frac13\\cdot1+\\frac13\\cdot\\frac12+\\frac13\\cdot0}=\\frac23'],['(b) Całkowite z nową wiedzą','Teraz „wagi” monet to $\\frac23$ i $\\frac13$.','\\tfrac23\\cdot1+\\tfrac13\\cdot\\tfrac12=\\tfrac56']],ans:'(a) $\\frac23$, (b) $\\frac56$'},
 {ch:7,pts:6,q:'$f(x)=cx(2-x)$ na $[0,2]$. Wyznacz $c$, $EX$, $Var X$ oraz $E$ i $Var$ zmiennej $Y=2X-3$.',
  steps:[['c','','c\\int_0^2(2x-x^2)dx=c\\cdot\\tfrac43=1\\Rightarrow c=\\tfrac34'],['E','Gęstość symetryczna względem 1.','EX=1'],['EX²','','EX^2=\\tfrac34\\int_0^2(2x^3-x^4)dx=\\tfrac34\\left(8-\\tfrac{32}5\\right)=\\tfrac65\\Rightarrow Var X=\\tfrac15'],['Y','','EY=2\\cdot1-3=-1,\\quad Var Y=4\\cdot\\tfrac15=\\tfrac45']],ans:'$c=\\frac34$, $EX=1$, $Var X=\\frac15$, $EY=-1$, $Var Y=\\frac45$'},
 {ch:8,pts:5,q:'Wyniki kolosa na roku mają rozkład $\\mathcal N(60,15)$. (a) Jaki procent ma powyżej 75 pkt? (b) Od ilu punktów zaczyna się 10% najlepszych? (c) $P(45<X<90)$?',
  steps:[['(a)','','P(X>75)=1-\\Phi\\left(\\tfrac{75-60}{15}\\right)=1-\\Phi(1)\\approx0{,}159'],['(b)','$z_{0{,}9}\\approx1{,}2816$.','x=60+1{,}2816\\cdot15\\approx79{,}2'],['(c)','','\\Phi(2)-\\Phi(-1)\\approx0{,}977-0{,}159=0{,}819']],ans:'15,9%; ok. 79,2 pkt; 0,819'},
 {ch:9,pts:4,q:'$X\\sim\\mathcal U(0,1)$. Jaki rozkład ma $Y=-2\\ln X$?',
  steps:[['Metoda dystrybuanty','','P(Y\\le y)=P(X\\ge e^{-y/2})=1-e^{-y/2},\\ y\\ge0'],['Rozpoznaj','','Y\\sim Exp\\left(\\tfrac12\\right)']],ans:'$Exp(\\frac12)$, $EY=2$'}
]});
K.push({title:'Kolos próbny 5',tag:'na ocenę 5',tasks:[
 {ch:2,pts:4,q:'Lotto: losuje się 6 liczb z 49. Skreślasz 6. Jaka jest szansa na dokładnie „trójkę”?',
  steps:[['Liczenie','3 z 6 wylosowanych i 3 z 43 pozostałych.','P=\\frac{\\binom63\\binom{43}3}{\\binom{49}6}=\\frac{246\\,820}{13\\,983\\,816}\\approx0{,}0177']],ans:'$\\approx1{,}77\\%$ (ok. 1 na 57)'},
 {ch:2,pts:5,q:'Liczby $x,y$ losujemy niezależnie z $[0,1]$. Jaka jest szansa, że $xy<\\frac12$?',
  steps:[['Podział','Dla $x\\le\\frac12$ zawsze $xy<\\frac12$ (pole $\\frac12$). Dla $x>\\frac12$: $y<\\frac1{2x}$.',''],['Całka','','P=\\tfrac12+\\int_{1/2}^1\\tfrac{dx}{2x}=\\tfrac12+\\tfrac12\\ln2\\approx0{,}847']],ans:'$\\frac12+\\frac12\\ln2\\approx0{,}847$'},
 {ch:3,pts:4,q:'$P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\\cup B)=0{,}7$. Czy A, B są niezależne? Oblicz $P(A|B)$ i $P(A\'\\cap B\')$.',
  steps:[['Część wspólna','','P(A\\cap B)=0{,}5+0{,}4-0{,}7=0{,}2=0{,}5\\cdot0{,}4\\ \\Rightarrow\\ \\text{niezależne}'],['Reszta','','P(A|B)=\\tfrac{0{,}2}{0{,}4}=0{,}5,\\quad P(A\'\\cap B\')=1-P(A\\cup B)=0{,}3']],ans:'niezależne; 0,5; 0,3'},
 {ch:4,pts:5,q:'Na roku: 30% przygotowanych (zdają w 90%), 50% „na pół” (60%), 20% nieprzygotowanych (20%). (a) Jaki odsetek zdaje? (b) Ktoś zdał — szansa, że był przygotowany? (c) Ktoś oblał — szansa, że się nie uczył?',
  steps:[['(a)','','P(Z)=0{,}27+0{,}30+0{,}04=0{,}61'],['(b)','','P(\\text{przyg.}|Z)=\\tfrac{0{,}27}{0{,}61}\\approx0{,}443'],['(c)','Oblanych: $0{,}39$; nieuczących się wśród nich $0{,}2\\cdot0{,}8=0{,}16$.','P(\\text{nic}|\\text{oblał})=\\tfrac{0{,}16}{0{,}39}\\approx0{,}410']],ans:'0,61; ≈0,443; ≈0,410'},
 {ch:7,pts:6,q:'Dwie kostki, $X=\\max$ z wyników. Wyznacz rozkład X, $EX$ i $Var X$.',
  steps:[['Dystrybuanta najpierw','$X\\le k$ ⇔ obie kostki $\\le k$.','F(k)=\\tfrac{k^2}{36}\\Rightarrow P(X=k)=\\tfrac{k^2-(k-1)^2}{36}=\\tfrac{2k-1}{36}'],['EX','','EX=\\tfrac{\\sum k(2k-1)}{36}=\\tfrac{2\\cdot91-21}{36}=\\tfrac{161}{36}\\approx4{,}47'],['Var','','EX^2=\\tfrac{2\\cdot441-91}{36}=\\tfrac{791}{36},\\quad Var X=\\tfrac{791}{36}-\\left(\\tfrac{161}{36}\\right)^2=\\tfrac{2555}{1296}\\approx1{,}97']],ans:'$p(k)=\\frac{2k-1}{36}$, $EX=\\frac{161}{36}$, $Var\\approx1{,}97$'},
 {ch:8,pts:5,q:'Bateria laptopa żyje średnio 4 lata (rozkład wykładniczy). (a) Szansa, że wytrzyma ponad 6 lat? (b) Działa już 2 lata — szansa, że wytrzyma kolejne 4? (c) Mediana?',
  steps:[['Parametr','$EX=\\frac1\\lambda=4\\Rightarrow\\lambda=\\frac14$.',''],['(a)','','P(T>6)=e^{-6/4}\\approx0{,}223'],['(b) Brak pamięci','','P(T>6|T>2)=P(T>4)=e^{-1}\\approx0{,}368'],['(c)','','1-e^{-m/4}=\\tfrac12\\Rightarrow m=4\\ln2\\approx2{,}77']],ans:'0,223; 0,368; $4\\ln2$'},
 {ch:9,pts:6,q:'$X\\sim\\mathcal U(0,\\pi)$. Wyznacz dystrybuantę i gęstość $Y=\\sin X$.',
  steps:[['Dwie gałęzie','$\\sin X\\le y$ dla $y\\in[0,1]$: $X\\le\\arcsin y$ albo $X\\ge\\pi-\\arcsin y$.',''],['Dystrybuanta','','F_Y(y)=\\frac{\\arcsin y}{\\pi}+\\frac{\\arcsin y}{\\pi}=\\frac{2\\arcsin y}\\pi'],['Gęstość','','f_Y(y)=\\frac2{\\pi\\sqrt{1-y^2}},\\ y\\in(0,1)']],ans:'$F_Y=\\frac2\\pi\\arcsin y$ na $[0,1]$'}
]});
module.exports={K};
