'use strict';
// Słowniczek pojęć: co to jest, jak liczyć — na stałych przykładach.
// D: X = liczba orłów w 2 rzutach monetą: p(0)=1/4, p(1)=1/2, p(2)=1/4.
// C: gęstość f(x) = 2x na [0, 1].
// Pojęcie: {icon,name,human,d:[wzór,przykład],c:[wzór,przykład],tip} albo z cols:[[nagłówek,wzór,przykład],...]
// Wpis {group:'…',intro:'…'} otwiera nowy dział.
const concepts=[
 {group:'Zdarzenia i prawdopodobieństwo (rozdz. 2–4)',intro:'Tu przykłady są z kostki, monet i testów — zmienne losowe przychodzą w następnym dziale.'},
 {icon:'🌐',name:'Przestrzeń Ω i zdarzenie',human:'**Ω** to lista WSZYSTKICH możliwych wyników doświadczenia. **Zdarzenie** to po prostu grupa wyników („wypadła parzysta”). Prawdopodobieństwo mówi, jaką część Ω zajmuje ta grupa.',
  cols:[['Klasyczne (liczysz)','$P(A)=\\frac{\\#A}{\\#\\Omega}$ — gdy wszystkie wyniki równie możliwe','Kostka: $\\Omega=\\{1,\\dots,6\\}$, $A=\\{2,4,6\\}$, $P(A)=\\frac36$'],
        ['Geometryczne (mierzysz)','$P(A)=\\frac{|A|}{|\\Omega|}$ — długość, pole, objętość','Punkt w kwadracie $[0,1]^2$, A = trójkąt pod przekątną: $P=\\frac12$']],
  tip:'Zanim cokolwiek policzysz — zapisz, co jest Ω. Połowa błędów to źle wybrana Ω.'},
 {icon:'#️⃣',name:'Znak # — „ile ich jest” (liczność)',human:'**#A** czytasz „ile elementów ma A”. Znak # to angielski „number sign” (od „number of…”) — jak hasztag liczący posty. To samo co $|A|$ dla zbiorów skończonych. Zawsze, gdy widzisz #, po prostu **policz elementy**.',
  cols:[['Prawdopodobieństwo klasyczne (rozdz. 2)','$P(A)=\\frac{\\#A}{\\#\\Omega}$ — ile wyników sprzyja / ile wszystkich','Dwie kostki: #Ω = 36, A = „suma 7”, #A = 6 → $P=\\frac{6}{36}$'],
        ['Dystrybuanta dyskretnego jednostajnego','$F(x)=\\frac{\\#\\{i:\\ x_i\\le x\\}}{n}$ — ile wartości jest ≤ x / ile wszystkich','Kostka: $F(2{,}7)=\\frac{\\#\\{1,2\\}}{6}=\\frac26$'],
        ['Zapis {i : warunek}','„zbiór tych i, dla których zachodzi warunek”; # mówi, ile ich jest','$\\#\\{i:\\ x_i\\le 4\\}$ przy $x=(1,\\dots,6)$ to 4']],
  tip:'Mnemonik: # = „ile sztuk”. Wzór z # to zawsze ułamek „ile pasuje / ile wszystkich” — tak samo jak hasztag zlicza posty, # zlicza elementy.'},
 {icon:'🔍',name:'Prawdopodobieństwo warunkowe P(A | B)',human:'„Szansa A, **jeśli już wiem**, że zaszło B.” Wiedza o B wyrzuca z gry wszystko poza B — B staje się nową Ω. Liczysz, jaką część B zajmuje A.',
  cols:[['Wzór','$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$','„część wspólna / warunek”'],
        ['Przykład','Kostka: A = „wypadła 6”, B = „parzysta”','$P(6\\,|\\,\\text{parz.})=\\frac{1/6}{3/6}=\\frac13$ (zamiast $\\frac16$)']],
  tip:'Słowa „wiedząc, że”, „jeśli”, „wśród”, „u chorych” → to, co po nich, idzie ZA kreskę.'},
 {icon:'🔗',name:'Rozłączne vs niezależne',human:'Dwa zupełnie różne pojęcia, które ludzie mylą. **Rozłączne**: nie mogą zajść razem. **Niezależne**: wiedza o jednym nic nie zmienia w szansie drugiego. Rozłączne (o dodatnich P) są zawsze ZALEŻNE. Zobacz 🎬 Film w rozdziale 3.',
  cols:[['Rozłączne','$A\\cap B=\\varnothing$, wtedy $P(A\\cup B)=P(A)+P(B)$','Jeden rzut kostką: „1” i „6”'],
        ['Niezależne','$P(A\\cap B)=P(A)\\cdot P(B)$, czyli $P(A|B)=P(A)$','Dwa rzuty monetą: „orzeł w 1.” i „orzeł w 2.”: $\\frac14=\\frac12\\cdot\\frac12$']],
  tip:'Niezależność ZAWSZE sprawdzasz rachunkiem: czy $P(A\\cap B)=P(A)P(B)$. Dla 3 zdarzeń — wszystkie pary i trójka.'},
 {icon:'🌳',name:'Prawdopodobieństwo całkowite i Bayes',human:'**Całkowite**: liczysz szansę skutku, sumując po wszystkich możliwych przyczynach (gałęzie drzewka). **Bayes**: odwracasz pytanie — znasz skutek, pytasz o przyczynę (jedna gałąź / wszystkie gałęzie).',
  cols:[['Całkowite','$P(B)=\\sum_iP(B|A_i)P(A_i)$','Test (4.2): $P(+)=0{,}8\\cdot0{,}01+0{,}3\\cdot0{,}99=0{,}305$'],
        ['Bayes','$P(A_k|B)=\\frac{P(B|A_k)P(A_k)}{P(B)}$','$P(\\text{chory}|+)=\\frac{0{,}008}{0{,}305}\\approx2{,}6\\%$']],
  tip:'Najpewniejsza metoda: wyobraź sobie 10 000 osób (albo dni) i licz ludzi, nie ułamki.'},

 {group:'Zmienna losowa i jej rozkład (rozdz. 5–6)',intro:'Od tego miejsca wszystko liczymy na dwóch stałych przykładach. **Dyskretny:** X = liczba orłów w 2 rzutach ($p(0)=\\tfrac14$, $p(1)=\\tfrac12$, $p(2)=\\tfrac14$). **Ciągły:** gęstość $f(x)=2x$ na $[0,1]$.'},
 {icon:'🎲',name:'Zmienna losowa X',human:'Przepis, który każdemu wynikowi doświadczenia przypisuje liczbę. Jak kasjer w kasynie: wynik ruletki → kwota wypłaty.',
  d:['Wartości „pojedyncze”, da się je wypisać: 0, 1, 2, …','X = liczba orłów w 2 rzutach: wartości 0, 1, 2.'],
  c:['Wartości wypełniają cały przedział.','X = losowy czas, długość, położenie — np. X z przedziału [0, 1].'],
  tip:'Jak rozpoznać typ? Pytanie „ile?” (liczysz sztuki) → dyskretna. Pytanie „jak długo / gdzie?” (mierzysz) → ciągła.'},
 {icon:'📊',name:'Funkcja prawdopodobieństwa (masa) p(x)',human:'Tylko dla dyskretnych. Tabelka: wartość → szansa dokładnie tej wartości. Wysokość słupka.',
  d:['$p(x)=P(X=x)$, warunek: $\\sum_x p(x)=1$','$p(0)=\\frac14,\\ p(1)=\\frac12,\\ p(2)=\\frac14$ (suma = 1 ✓)'],
  c:['Nie istnieje — dla ciągłej $P(X=x)=0$ dla każdego x.','Zamiast niej jest gęstość ↓'],
  tip:'p(x) to od razu prawdopodobieństwo. Gęstość f(x) — NIE.'},
 {icon:'⛰️',name:'Gęstość f(x)',human:'Tylko dla ciągłych. Krzywa, pod którą POLE to prawdopodobieństwo. Wysoka krzywa = tam wyniki zdarzają się często. Sama wartość f(x) nie jest prawdopodobieństwem (może być > 1!).',
  d:['Nie istnieje — zamiast niej masa p(x) ↑',''],
  c:['$f\\ge0$, $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$, a $P(a<X<b)=\\int_a^bf(x)\\,dx$','$f(x)=2x$ na [0,1]: pole $=\\int_0^12x\\,dx=1$ ✓. $f(1)=2>1$ — i to jest OK.'],
  tip:'„Wyznacz stałą c” = dobierz c tak, żeby całe pole wyszło 1.'},
 {icon:'📈',name:'Dystrybuanta F(x)',human:'„Pasek postępu”: jaka część szansy leży na lewo od x (łącznie z x). Zawsze rośnie od 0 do 1.',
  d:['$F(x)=P(X\\le x)=\\sum_{x_i\\le x}p(x_i)$ — schodki','$F=0$ dla $x<0$; $\\frac14$ na $[0,1)$; $\\frac34$ na $[1,2)$; $1$ od 2.'],
  c:['$F(x)=\\int_{-\\infty}^{x}f(t)\\,dt$ — gładka krzywa; $f=F\'$','$F(x)=\\int_0^x2t\\,dt=x^2$ na [0,1]; 0 przed, 1 po.'],
  tip:'Dyskretna → sumujesz słupki. Ciągła → całkujesz gęstość. Z F wracasz do f pochodną. Przedziałami? Zawsze „doklejaj” F z końca poprzedniego przedziału.'},
 {icon:'🎯',name:'Prawdopodobieństwo przedziału',human:'Szansa, że X wpadnie między a i b. Najprościej z dystrybuanty: „ile było do b” minus „ile było do a”.',
  d:['$P(a<X\\le b)=F(b)-F(a)$ — uważaj, czy końce są wliczone!','$P(0<X\\le2)=F(2)-F(0)=1-\\frac14=\\frac34$'],
  c:['$P(a<X<b)=F(b)-F(a)=\\int_a^bf$ — końce nie mają znaczenia','$P(\\frac12<X<1)=1-\\frac14=\\frac34$'],
  tip:'Dla dyskretnej $P(X<1)\\ne P(X\\le1)$, dla ciągłej to to samo.'},
 {icon:'⚡',name:'Atom (skok) i rozkład mieszany',human:'**Atom** to pojedynczy punkt, w którym siedzi dodatnia szansa — na wykresie F to pionowy SKOK. Rozkład **mieszany** ma i kawałek „ciągły”, i atomy (np. obcięcia typu min(X, 10)).',
  cols:[['Wysokość skoku = masa','$P(X=a)=F(a)-F(a^-)$','Dyskretny przykład: skok w 1 z $\\frac14$ do $\\frac34$, czyli $P(X=1)=\\frac12$'],
        ['Mieszany','część gładka + skoki; F rośnie i skacze','Bateria (9.11): $T=\\min(X,10)$, skok w 10 o $e^{-2}$ — wszystkie „dłużej żyjące” lądują w 10']],
  tip:'Pytanie „czy rozkład jest ciągły?” = „czy F ma jakiś skok?”. Jeden skok wystarczy, żeby NIE był ciągły.'},

 {group:'Liczby opisujące rozkład (rozdz. 7)',intro:'Środek (E X, mediana, moda), rozrzut (Var, σ) i kształt (skośność, kurtoza).'},
 {icon:'⚖️',name:'Wartość oczekiwana E X (średnia)',human:'To **średnia ważona** wartości X, gdzie wagami są prawdopodobieństwa: częstsze wyniki ważą więcej. Gdybyś powtórzył doświadczenie milion razy i policzył zwykłą średnią wyników — wyjdzie E X. Na wykresie: punkt, w którym „huśtawka” ze słupkami się równoważy. Przykład z 7.1: $(0\\cdot6+1\\cdot10+2\\cdot8+3\\cdot6+4\\cdot4+5\\cdot2)/36=70/36\\approx1{,}94$.',
  d:['$EX=\\sum_x x\\,p(x)$ — wartość × jej szansa, zsumuj','$EX=0\\cdot\\frac14+1\\cdot\\frac12+2\\cdot\\frac14=1$'],
  c:['$EX=\\int x\\,f(x)\\,dx$ — gdy f ma kilka wzorów, całkę dzielisz na kawałki','$EX=\\int_0^1x\\cdot2x\\,dx=\\frac23$'],
  tip:'Liniowość: $E(aX+b)=a\\,EX+b$. Może nie istnieć (Cauchy).'},
 {icon:'²',name:'E X² (i ogólnie E g(X))',human:'**Średnia ważona KWADRATÓW wartości** — te same wagi p(x), tylko zamiast x wstawiasz $x^2$ (albo dowolne g(x)). Potrzebna prawie zawsze do wariancji. UWAGA: $EX^2\\ne(EX)^2$! W 7.1: $EX^2=210/36\\approx5{,}83$, a $(EX)^2\\approx1{,}94^2\\approx3{,}78$ — różnica między nimi to właśnie wariancja.',
  d:['$EX^2=\\sum_x x^2p(x)$','$EX^2=0+1\\cdot\\frac12+4\\cdot\\frac14=\\frac32$'],
  c:['$EX^2=\\int x^2f(x)\\,dx$','$EX^2=\\int_0^1x^2\\cdot2x\\,dx=\\frac12$'],
  tip:'Nie musisz znać rozkładu $X^2$ — wystarczy rozkład X. Tak samo $EX^3$, $Ee^{tX}$ itd.'},
 {icon:'↔️',name:'Wariancja Var X',human:'Mówi, **jak szeroko wyniki rozrzucają się wokół średniej**. Definicja: $Var X=E(X-EX)^2$ — średnia (ważona) KWADRATÓW odległości od średniej. Kwadrat jest po to, żeby odchylenia w lewo i w prawo się nie znosiły, a dalekie wyniki ważyły mocniej. Liczysz szybszym wzorem $EX^2-(EX)^2$. Intuicja: grupa A pisze kolosa na 49, 50, 51 pkt, grupa B na 0, 50, 100 — obie mają średnią 50, ale A ma wariancję prawie 0, a B ogromną. Średnia mówi GDZIE jest środek, wariancja — JAK SZEROKO. 0 = zawsze ten sam wynik.',
  d:['$Var X=EX^2-(EX)^2$','$\\frac32-1^2=\\frac12$'],
  c:['$Var X=EX^2-(EX)^2$ (ten sam wzór)','$\\frac12-\\left(\\frac23\\right)^2=\\frac1{18}$'],
  tip:'$Var(aX+b)=a^2Var X$ — przesunięcie b nic nie zmienia. Wariancja nigdy nie jest ujemna — jak wyjdzie < 0, masz błąd.'},
 {icon:'📏',name:'Odchylenie standardowe σ',human:'Pierwiastek z wariancji — rozrzut w tych samych jednostkach co X (wariancja ma jednostki „do kwadratu”). Mniej więcej: o tyle typowy wynik odbiega od średniej.',
  d:['$\\sigma=\\sqrt{Var X}$','$\\sqrt{\\frac12}\\approx0{,}707$'],
  c:['$\\sigma=\\sqrt{Var X}$','$\\sqrt{\\frac1{18}}\\approx0{,}236$'],
  tip:'W rozkładzie normalnym N(μ, σ) u Smołki drugi parametr to σ, NIE wariancja.'},
 {icon:'✂️',name:'Mediana i kwantyle',human:'Mediana: punkt, który dzieli szansę na pół (50% po lewej). Kwartyle: 25% i 75%. Kwantyl rzędu p: na lewo leży p szansy. NIE liczysz ich całką z x — tylko z dystrybuanty.',
  d:['Szukasz miejsca, gdzie F „przeskakuje” przez p: $F(q^-)\\le p\\le F(q)$','$F(0)=\\frac14<\\frac12\\le F(1)=\\frac34$ → mediana $=1$'],
  c:['Rozwiąż równanie $F(q)=p$ (najpierw sprawdź, w którym przedziale leży)','$q^2=\\frac12$ → mediana $=\\frac1{\\sqrt2}\\approx0{,}707$; $Q_1=\\frac12$, $Q_3=\\frac{\\sqrt3}2$'],
  tip:'Mediana ≠ średnia, gdy rozkład jest skośny. Gdy F jest „płaska” na poziomie ½ — medianą jest cały przedział.'},
 {icon:'⛳',name:'Moda',human:'Najbardziej „typowy” wynik — tam, gdzie jest najwyższy słupek lub szczyt gęstości.',
  d:['x z największym $p(x)$','moda $=1$ (bo $p(1)=\\frac12$ największe)'],
  c:['x, gdzie $f(x)$ jest największe (pochodna $f\'=0$ albo koniec przedziału)','$f=2x$ rośnie → moda $=1$'],
  tip:'Moda, mediana i średnia to trzy różne „środki”.'},
 {icon:'↗️',name:'Skośność (wskaźnik asymetrii) γ',human:'Mówi, czy rozkład jest **przekrzywiony** w jedną stronę. **γ = 0**: symetryczny. **γ > 0**: długi ogon w PRAWO (zarobki, wygrane na loterii). **γ < 0**: długi ogon w LEWO (wyniki łatwego kolosa). Trzecia potęga ZACHOWUJE znak: odchylenia w lewo są ujemne, w prawo dodatnie — jeśli jest ich „tyle samo”, znoszą się do 0. Dzielenie przez $\\sigma^3$ (σ do sześcianu) robi z tego liczbę bez jednostek.',
  d:['$\\gamma=\\frac{E(X-\\mu)^3}{\\sigma^3}$, gdzie $\\mu=EX$','Symetryczny wokół 1: $E(X-1)^3=(-1)^3\\cdot\\frac14+0+1^3\\cdot\\frac14=0$ → $\\gamma=0$'],
  c:['Wygodny wzór: $E(X-\\mu)^3=EX^3-3\\mu EX^2+2\\mu^3$','$EX^3=\\frac25$, więc $E(X-\\mu)^3=\\frac25-3\\cdot\\frac23\\cdot\\frac12+2\\cdot\\frac8{27}=-\\frac1{135}$; $\\gamma=\\frac{-1/135}{(1/18)^{3/2}}=-\\frac{2\\sqrt2}5\\approx-0{,}57$ (ogon w lewo)'],
  tip:'Na kolosie najpierw sprawdź symetrię gęstości — jeśli symetryczna, γ = 0 z jednym zdaniem uzasadnienia (jak w 7.2).'},
 {icon:'🏔️',name:'Kurtoza (spłaszczenie)',human:'Mówi, czy rozkład ma „grube ogony” i ostry szczyt, czy jest raczej płaski. Porównuje się z rozkładem normalnym, który ma kurtozę 3 — dlatego często podaje się **kurtozę nadwyżkową** = kurtoza − 3 (normalny → 0, ujemna → bardziej płaski, dodatnia → grubsze ogony).',
  d:['$\\kappa=\\frac{E(X-\\mu)^4}{\\sigma^4}$','$E(X-1)^4=\\frac14+\\frac14=\\frac12$, $\\sigma^4=\\frac14$ → $\\kappa=2$, nadwyżkowa $-1$'],
  c:['$\\kappa=\\frac{E(X-\\mu)^4}{\\sigma^4}$, nadwyżkowa $\\kappa-3$','$f=2x$: $\\kappa=2{,}4$, nadwyżkowa $-0{,}6$ (płaściej niż normalny)'],
  tip:'Rzadziej na kolosie niż skośność, ale pojawia się w zadaniach „wyznacz momenty”. Liczysz tak samo, tylko czwarta potęga.'},
 {icon:'📐',name:'Standaryzacja Z = (X − μ)/σ',human:'Przesuwasz rozkład tak, żeby średnia była 0, i ściskasz, żeby rozrzut był 1. Mówi, **o ile σ** wynik jest od średniej. Niezbędne przy rozkładzie normalnym — tablice Φ są tylko dla N(0, 1).',
  cols:[['Własności','$EZ=0$, $Var Z=1$ (z liniowości: $E(aX+b)$, $Var(aX+b)$)','Dyskretny: $Z=\\frac{X-1}{0{,}707}$ przyjmuje $-1{,}41;\\ 0;\\ 1{,}41$'],
        ['Normalny','$X\\sim\\mathcal N(\\mu,\\sigma)\\Rightarrow P(X\\le x)=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right)$','Kolos $\\mathcal N(60,15)$: $P(X\\le75)=\\Phi(1)\\approx0{,}84$']],
  tip:'Reguła 68–95–99,7: w rozkładzie normalnym μ ± σ zawiera 68% wyników, μ ± 2σ — 95%, μ ± 3σ — 99,7%.'},

 {group:'Rozkłady (rozdz. 8) + przekształcenia (rozdz. 9 — poza zakresem)',intro:'Uwaga: według oficjalnych zagadnień 2026 rozdział 9 (Y = g(X)) NIE obowiązuje na kolosie 1. Zostawiam pojęcie dla porządku.'},
 {icon:'🧮',name:'Funkcja tworząca momenty M(t)',human:'„Maszynka do momentów”: jedna funkcja, z której pochodnymi w zerze dostajesz E X, E X², … Na kolosach 2026 było za nią 15 pkt.',
  d:['$M(t)=Ee^{tX}=\\sum_x e^{tx}p(x)$','$M(t)=\\frac14+\\frac12e^t+\\frac14e^{2t}$, $M\'(0)=\\frac12+\\frac12=1=EX$ ✓'],
  c:['$M(t)=\\int e^{tx}f(x)\\,dx$ — podaj, dla jakich t jest skończona','$M(t)=\\int_0^1e^{tx}2x\\,dx=\\frac{2(e^t(t-1)+1)}{t^2}$ ($t\\ne0$)'],
  tip:'$EX=M\'(0)$, $EX^2=M\'\'(0)$. ZAWSZE napisz dziedzinę t (np. $t<\\lambda$ dla wykładniczego).'},
 {icon:'🧠',name:'Brak pamięci',human:'„Ile już czekałeś, nie ma znaczenia.” Autobus przyjeżdżający według rozkładu wykładniczego nie „pamięta”, że stoisz już 10 minut — szansa, że poczekasz jeszcze 5, jest taka sama jak na starcie. Mają to TYLKO rozkład geometryczny (dyskretny) i wykładniczy (ciągły).',
  cols:[['Geometryczny','$P(X>s+t\\,|\\,X>s)=P(X>t)$','Rzucasz kostką do szóstki; po 2 nieudanych: $P(X>6|X>2)=P(X>4)=\\left(\\frac56\\right)^4$'],
        ['Wykładniczy','$P(T>s+t\\,|\\,T>s)=P(T>t)=e^{-\\lambda t}$','Dziekanat (kolos 2026 B): czekasz 10 min, szansa na kolejne 5 to $e^{-1}$ — tyle samo co od zera']],
  tip:'Na kolosie pada jako podpunkt „porównaj z P(T > t)” — odpowiedź: równe, bo brak pamięci.'},
 {icon:'🔄',name:'Funkcja zmiennej losowej Y = g(X) — POZA zakresem kolosa 2026',human:'Znasz rozkład X, chcesz rozkład Y = g(X). Nie zgadujesz — sprawdzasz, **które x dają dane y**.',
  d:['Sumujesz p(x) po wszystkich x z tym samym g(x)','$Y=(X-1)^2$: $x=0$ i $x=2$ dają $y=1$ → $P(Y=1)=\\frac14+\\frac14=\\frac12$; $P(Y=0)=\\frac12$'],
  c:['METODA DYSTRYBUANTY: $F_Y(y)=P(g(X)\\le y)$ → przetłumacz na zdarzenie o X','$Y=X^2$: $F_Y(y)=P(X\\le\\sqrt y)=(\\sqrt y)^2=y$ → $Y\\sim\\mathcal U(0,1)$'],
  tip:'Gdy g nie jest monotoniczna (np. $x^2$ na przedziale z liczbami ujemnymi), zdarzenie $g(X)\\le y$ może być dwoma przedziałami — rozpisz je (kolos 2025, zad. 5).'}
];
const map=[['masa p(x)','Σ do x','dystrybuanta F'],['gęstość f','∫ do x','dystrybuanta F'],['dystrybuanta F','pochodna','gęstość f'],['p lub f','Σ x·p / ∫ x·f','E X'],['p lub f','Σ x²·p / ∫ x²·f','E X²'],['E X i E X²','E X² − (E X)²','Var X'],['Var X','√','σ'],['F','F(q) = p','mediana, kwartyle'],['E X, σ, E(X−μ)³','÷ σ³','skośność']];

function render({inline,math,esc}){
 const card=c=>{const cols=c.cols||[['Dyskretna',c.d[0],c.d[1]],['Ciągła',c.c[0],c.c[1]]];
  return '<details class="pj"><summary><span class="pj-ic">'+c.icon+'</span> <b>'+esc(c.name)+'</b></summary><div class="pj-body"><p class="pj-human">'+inline(c.human)+'</p><div class="pj-cols">'+
   cols.map(([h,f,ex])=>'<div><h4>'+esc(h)+'</h4><p>'+inline(f)+'</p>'+(ex?'<p class="pj-ex"><span class="pj-tag">przykład</span> '+inline(ex)+'</p>':'')+'</div>').join('')+
   '</div><p class="pj-tip">💡 '+inline(c.tip)+'</p></div></details>';};
 let html='<section id="pojecia" class="block"><h2>📖 Co jest czym — i jak to policzyć</h2><p class="muted">'+concepts.filter(c=>!c.group).length+' pojęć w 4 działach. Kliknij pojęcie, żeby je rozwinąć.</p>'+
  '<div class="pj-map"><h3>Mapa: co z czego się liczy</h3><div class="pj-flow">'+map.map(([a,o,b])=>'<div class="pj-arrow"><span>'+esc(a)+'</span><i>'+esc(o)+' →</i><span>'+esc(b)+'</span></div>').join('')+'</div></div>';
 let open=false;
 concepts.forEach(c=>{if(c.group){if(open)html+='</div>';html+='<h3 class="pj-group">'+esc(c.group)+'</h3>'+(c.intro?'<p class="pj-gintro">'+inline(c.intro)+'</p>':'')+'<div class="pj-list">';open=true;}else html+=card(c);});
 if(open)html+='</div>';
 return html+'<div class="w-buttons"><button type="button" class="pj-all">Rozwiń wszystkie</button></div></section>';
}
module.exports={concepts,map,render};
