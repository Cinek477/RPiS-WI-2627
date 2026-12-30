# Rachunek prawdopodobieństwa — teoria od podstaw (lekcje 2–9)

Nowy zeszyt teoretyczny. Numeracja odpowiada skryptowi AGH. Każda lekcja zawiera definicje, wzory z założeniami i przykład. Notatki są samodzielnym opracowaniem; przykłady można prześledzić bez otwierania poprzedniego zeszytu.

**Spis treści:** [2. Przestrzeń i prawdopodobieństwo](#lekcja-2) · [3. Warunkowanie i niezależność](#lekcja-3) · [4. Prawdopodobieństwo całkowite i Bayes](#lekcja-4) · [5. Zmienne losowe](#lekcja-5) · [6. Rozkłady jednowymiarowe](#lekcja-6) · [7. Wskaźniki liczbowe](#lekcja-7) · [8. Typowe rozkłady](#lekcja-8) · [9. Funkcje zmiennych losowych](#lekcja-9)

## Lekcja 2

**Przestrzeń probabilistyczna i prawdopodobieństwo** · [Rozdział 2 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/calculus/probability.html)

### 2.1 Doświadczenia losowe i zdarzenia

Doświadczenie losowe można powtarzać w tych samych warunkach; znamy zbiór wyników, ale konkretnego wyniku nie przewidujemy z pewnością. **Wynik elementarny** $\omega$ to jeden wynik, **przestrzeń wyników** $\Omega$ to ich niepusty zbiór, a **zdarzenie** $A$ to taki podzbiór $\Omega$, któremu w modelu przypisujemy prawdopodobieństwo. Zachodzi wtedy, gdy $\omega\in A$.

- $A\cup B$: zachodzi przynajmniej jedno; $A\cap B$: zachodzą oba; $A\setminus B$: tylko $A$.
- $A^c=\Omega\setminus A$: nie zachodzi $A$. Prawa de Morgana: dopełnienie sumy to przecięcie dopełnień i odwrotnie.
- $A\cap B=\varnothing$: zdarzenia rozłączne. $\Omega$ jest zdarzeniem pewnym, a $\varnothing$ niemożliwym.

**$\sigma$-algebra** $\mathcal F$ to rodzina dopuszczalnych zdarzeń: zawiera $\Omega$, jest zamknięta na dopełnienia oraz sumy przeliczalne. Wynika stąd, że zawiera $\varnothing$ i jest zamknięta także na przekroje przeliczalne oraz różnice. Na zbiorze przeliczalnym często bierzemy wszystkie podzbiory, czyli $2^\Omega$.

**Zbiory borelowskie** $\mathcal B(\mathbb R^N)$ tworzą najmniejszą $\sigma$-algebrę zawierającą zbiory otwarte. Równoważnie można ją wygenerować z otwartych kul albo otwartych prostokątów $N$-wymiarowych. Zawiera też zbiory domknięte, punkty i iloczyny dowolnych przedziałów. Na borelowskim $C$ używamy $\mathcal B(C)=\{B\cap C:B\in\mathcal B(\mathbb R^N)\}$.

### 2.2–2.4 Miara i trzy modele liczenia

**Przestrzeń probabilistyczna** to $(\Omega,\mathcal F,P)$. Miara $P:\mathcal F\to[0,1]$ spełnia $P(\Omega)=1$ oraz przeliczalną addytywność: dla parami rozłącznych $A_i$, $P(\bigcup_i A_i)=\sum_iP(A_i)$.

| Własność | Wzór |
|---|---|
| Zdarzenie niemożliwe | $P(\varnothing)=0$ |
| Dopełnienie | $P(A^c)=1-P(A)$ |
| Suma dwóch zdarzeń | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ |
| Różnica | $P(A\setminus B)=P(A)-P(A\cap B)$ |
| Monotoniczność | $A\subseteq B\Rightarrow P(A)\le P(B)$ |
| Ciągłość z dołu | $A_n\uparrow A$ (suma) $\Rightarrow P(A_n)\to P(A)$ |
| Ciągłość z góry | $A_n\downarrow A$ (przekrój) $\Rightarrow P(A_n)\to P(A)$ |

1. **Klasyczny:** jeśli $\Omega$ jest skończona i wyniki są jednakowo prawdopodobne, $P(A)=|A|/|\Omega|$. Dla dwóch kostek podstawą jest 36 uporządkowanych par, a nie 11 możliwych sum. Suma 7 ma szansę $6/36$.
2. **Przeliczalny:** $\Omega$ jest skończona albo jej wyniki można ponumerować. Przypisz punktom masy $p_i\ge0$, gdzie $\sum_i p_i=1$. Wtedy $P(A)=\sum_{\omega_i\in A}p_i$. Np. dla $p_i=2^{-i}$, $i\ge1$, szansa numeru co najmniej 3 wynosi $1-1/2-1/4=1/4$.
3. **Geometryczny:** przy jednostajnym losowaniu z borelowskiego $\Omega\subset\mathbb R^N$ o dodatniej, skończonej mierze $\lambda_N$, $P(A)=\lambda_N(A)/\lambda_N(\Omega)$. Jest to stosunek długości, pól lub objętości. Np. dla jednostajnego punktu w kwadracie jednostkowym szansa $x+y\le1$ wynosi $1/2$ (pole trójkąta). Każdy punkt ma tu prawdopodobieństwo zero, choć nie jest zdarzeniem pustym.

**Pomoc przy liczeniu:** wybór $k$ z $n$ bez zwracania daje $n!/(n-k)!$ uporządkowanych możliwości albo $\binom nk$ nieuporządkowanych. Przy $k$ wyborach ze zwracaniem i z uwzględnieniem kolejności jest $n^k$ możliwości. Samo liczenie wyników nie wystarcza, jeśli nie mają jednakowych szans.

## Lekcja 3

**Prawdopodobieństwo warunkowe i niezależność zdarzeń** · [Rozdział 3 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/calculus/conditional-independence.html)

### 3.1 Warunkowanie i reguła łańcuchowa

Jeśli $P(B)>0$, to $P(A\mid B)=P(A\cap B)/P(B)$. Mianownikiem jest szansa warunku: po uzyskaniu informacji $B$ patrzymy wyłącznie na wyniki w $B$. Dla ustalonego $B$ funkcja $P(\cdot\mid B)$ jest miarą: ma wartości w $[0,1]$, daje 1 na $\Omega$ i na $B$, 0 na $\varnothing$, sumuje się dla zdarzeń rozłącznych i spełnia $P(A^c\mid B)=1-P(A\mid B)$. Ponadto $P(A\mid\Omega)=P(A)$.

Z definicji otrzymujemy $P(A\cap B)=P(A\mid B)P(B)$ i analogicznie $P(B\mid A)P(A)$, jeśli $P(A)>0$. Iterując tę regułę, dostajemy:

$$
P\!\left(\bigcap_{i=1}^{n} A_i\right)=
P(A_1)\prod_{i=2}^{n} P\!\left(A_i\mid\bigcap_{j=1}^{i-1}A_j\right).
$$

Każdy użyty warunek musi mieć dodatnie prawdopodobieństwo. Kolejność czynników można dopasować do zadania. **Przykład:** dwie czerwone kule bez zwracania z 3 czerwonych i 2 niebieskich: $(3/5)(2/4)=3/10$.

### 3.2 Niezależność

Dla dwóch zdarzeń $P(A\cap B)=P(A)P(B)$. Przy $P(B)>0$ jest to równoważne $P(A\mid B)=P(A)$. Zdarzenia pewne i zdarzenia o prawdopodobieństwie zero są niezależne od wszystkich. Jeśli $A,B$ są niezależne, to każde można zastąpić dopełnieniem i niezależność pozostanie. **Rozłączność nie oznacza niezależności:** przy dodatnich prawdopodobieństwach rozłączność daje zero po lewej i wynik dodatni po prawej.

Dla rodziny zdarzeń iloczyn musi się zgadzać dla **każdej podrodziny** co najmniej dwuelementowej, nie tylko dla par i nie tylko dla całej rodziny. Przykład niezależności parami bez wspólnej niezależności: przy dwóch uczciwych niezależnych rzutach monetą niech $A$ oznacza orła w pierwszym, $B$ orła w drugim, a $C$ jednakowe wyniki. Każde ma szansę $1/2$, każde przecięcie pary $1/4$, ale $P(A\cap B\cap C)=1/4\ne1/8$.

### 3.3 Niezależność warunkowa

Przy $P(C)>0$ zdarzenia $A,B$ są niezależne pod warunkiem $C$, gdy $P(A\cap B\mid C)=P(A\mid C)P(B\mid C)$. Jeśli $P(B\cap C)>0$, jest to równoważne $P(A\mid B\cap C)=P(A\mid C)$; analogicznie po zamianie $A$ z $B$. Dla rodziny sprawdzamy iloczyny wszystkich podrodzin w mierze $P(\cdot\mid C)$. Dla niezależnych warunkowo $A_i$:

$$P(C\cap A_1\cap\cdots\cap A_n)=P(C)\prod_i P(A_i\mid C).$$

Niezależność przed i po warunkowaniu to różne własności. W przykładzie z dwiema monetami $A$ i $B$ są niezależne bezwarunkowo; po informacji $C$ zdarzenia $A$ i $B$ są identyczne i mają szansę $1/2$, więc przestają być niezależne.

## Lekcja 4

**Prawdopodobieństwo całkowite i twierdzenie Bayesa** · [Rozdział 4 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/calculus/bayes.html)

### 4.1 Prawdopodobieństwo całkowite

**Układ zupełny** $H_1,H_2,\ldots$ to skończony lub przeliczalny podział $\Omega$: przypadki są rozłączne i razem dają całą przestrzeń. Przy $P(H_i)>0$:

$$P(B)=\sum_i P(B\mid H_i)P(H_i).$$

Uzasadnienie: kawałki $B\cap H_i$ są rozłączne i składają się na $B$. Przypadki o zerowej masie można pominąć w sumie. Na drzewku mnożysz szanse wzdłuż drogi, a potem sumujesz drogi kończące się tym samym zdarzeniem.

### 4.2 Bayes: od wyniku do przyczyny

Dla $P(B)>0$ i $P(H_k)>0$:

$$
P(H_k\mid B)=\frac{P(B\mid H_k)P(H_k)}{P(B)}
=\frac{P(B\mid H_k)P(H_k)}{\sum_i P(B\mid H_i)P(H_i)}.
$$

$P(H_k)$ to prawdopodobieństwo a priori, $P(B\mid H_k)$ to szansa obserwacji w danej grupie, $P(H_k\mid B)$ to prawdopodobieństwo a posteriori. Pierwszy ułamek to prosta postać Bayesa; drugi używa podziału, żeby wyznaczyć mianownik.

**Przykład:** linia A produkuje 80% śrub, linia B 20%. Odsetki wad: 1% na A, 4% na B. $P(\text{wada})=0{,}8\cdot0{,}01+0{,}2\cdot0{,}04=0{,}016$. Zatem $P(\text{B}\mid\text{wada})=0{,}008/0{,}016=1/2$. W grupie wadliwych udział B jest inny niż w całej produkcji. Nie zamieniaj miejscami $P(B\mid H)$ i $P(H\mid B)$.

## Lekcja 5

**Zmienne losowe o dowolnych wartościach** · [Rozdział 5 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/rv/general.html)

### 5.1 Zmienna jako mierzalna funkcja

Zmienna losowa $X:\Omega\to\mathcal X$ przypisuje wynikowi doświadczenia wartość, np. liczbę, kategorię albo wektor. Mierzalność oznacza: dla każdego dopuszczalnego zbioru wartości $D\in\mathcal F_{\mathcal X}$ przeciwobraz $X^{-1}(D)=\{\omega:X(\omega)\in D\}$ musi należeć do $\mathcal F$. Dzięki temu możemy pytać o jego prawdopodobieństwo. Przeciwobraz nie wymaga, żeby $X$ była odwracalna.

- $\mathcal X=\mathbb R$ z $\mathcal B(\mathbb R)$: zmienna rzeczywista, jednowymiarowa. Wystarczy sprawdzić, że $\{X\le x\}$ jest zdarzeniem dla każdego $x\in\mathbb R$, bo półproste generują zbiory borelowskie.
- $\mathcal X=\mathbb R^N$ z $\mathcal B(\mathbb R^N)$, $N\ge2$: wektor losowy. Dla kategorii na skończonym zbiorze można przyjąć wszystkie podzbiory.

### 5.2 Rozkład zmiennej

$$P_X(D)=P(X^{-1}(D))=P(X\in D).$$

Rozkład $P_X$ jest miarą prawdopodobieństwa na zbiorze wartości: przeciwobraz całego zbioru wartości to $\Omega$, a przeciwobrazy zbiorów rozłącznych są rozłączne. **$X$ przypisuje wartości, $P_X$ opisuje ich szanse.** Różne zmienne mogą mieć ten sam rozkład.

**Przykład:** dwa uczciwe niezależne rzuty, $X=$ liczba orłów. Cztery surowe wyniki mają masy $1/4$. $X=1$ dla OR i RO, więc szanse $X=0,1,2$ to $1/4,1/2,1/4$. Jednakowa szansa wyników elementarnych nie oznacza jednakowej szansy wartości $X$.


## Lekcja 6

**Rozkłady zmiennych losowych jednowymiarowych** · [Rozdział 6 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/rv/real/distributions.html)

### 6.1 Dystrybuanta

$F_X(x)=P(X\le x)$ całkowicie opisuje rozkład $X$. Jest niemalejąca, prawostronnie ciągła, a na krańcach ma granice $F_X(-\infty)=0$, $F_X(+\infty)=1$. Te warunki również wystarczają, by funkcja była dystrybuantą. Oznaczamy $F(x-)=\lim_{t\uparrow x}F(t)=P(X<x)$.

| Pytanie | Odpowiedź |
|---|---|
| $P(X=x)$ | $F(x)-F(x-)$ |
| $P(a<X\le b)$ | $F(b)-F(a)$ |
| $P(a\le X\le b)$ | $F(b)-F(a-)$ |
| $P(a<X<b)$ | $F(b-)-F(a)$ |
| $P(a\le X<b)$ | $F(b-)-F(a-)$ |
| $P(X>x)$ i $P(X\ge x)$ | $1-F(x)$ oraz $1-F(x-)$ |

Dystrybuanta jest ciągła w $x$ dokładnie wtedy, gdy $P(X=x)=0$.

### 6.2 Rozkład dyskretny

Cała masa leży na przeliczalnym nośniku $S$. Funkcja masy $p(s)=P(X=s)$ jest nieujemna, zerowa poza $S$, a $\sum_{s\in S}p(s)=1$. Prawdopodobieństwo zbioru to suma mas jego punktów. $F(x)=\sum_{s\le x}p(s)$ skacze w punktach o masie dodatniej; rozmiar skoku to $p(s)$.

**Przykład:** dla kostki $F(2{,}9)=2/6$, $F(3)=3/6$, więc $P(X=3)=1/6$. $P(2<X\le4)=F(4)-F(2)=2/6$.

### 6.3 Rozkład z gęstością

Gęstość $f$ jest nieujemna i $\int_{\mathbb R} f(x)\,dx=1$. Dla zbioru borelowskiego $D$ mamy $P(X\in D)=\int_D f(x)\,dx$. W szczególności:

$$
F(x)=\int_{-\infty}^x f(u)\,du,\qquad
P(a<X<b)=F(b)-F(a),\qquad f(x)=F'(x)\text{ prawie wszędzie}.
$$

Każdy pojedynczy punkt ma masę zero, dlatego typ nawiasu nie zmienia prawdopodobieństwa przedziału. **$f(x)$ nie jest $P(X=x)$ i może przekraczać 1.** Jeśli $f(x)=cx$ dla $0<x<1$ i 0 poza tym, to $c/2=1$, więc $c=2$. W środku przedziału $F(x)=x^2$; poza nim $F(x)=0$ po lewej i $F(x)=1$ po prawej. $P(X>1/2)=3/4$.

### 6.4 Inne rozkłady

Rozkład może łączyć atomy i gęstość: np. z szansą $1/3$ wybieramy 0, a z szansą $2/3$ losujemy jednostajnie z $(0,1)$. Wtedy $F$ skacze o $1/3$ w zerze, a na $(0,1)$ wynosi $1/3+2x/3$. Nie opiszesz całości ani samą funkcją masy na przeliczalnym zbiorze, ani samą gęstością. Istnieją też rozkłady bez atomów i bez gęstości (np. rozkład Cantora), więc sama ciągłość dystrybuanty nie wystarcza do wnioskowania o istnieniu gęstości.

## Lekcja 7

**Wskaźniki liczbowe rozkładów jednowymiarowych** · [Rozdział 7 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/rv/real/moments.html)

### 7.1 Wartość oczekiwana

$E[X]=\int_\Omega X\,dP$ to średnia ważona prawdopodobieństwem, niekoniecznie możliwy wynik. Wygodnie liczyć ją z rozkładu. Ogólniej dla mierzalnej $g$:

$$
E[g(X)]=\sum_{s\in S}g(s)p(s)\quad\text{lub}\quad
E[g(X)]=\int_{\mathbb R}g(x)f(x)\,dx.
$$

Bierzemy $g(x)=x$ dla średniej. Dla skończonej wartości sprawdzamy $E|g(X)|<\infty$; nie wolno uznać formalnego $\infty-\infty$ za zero. Symetryczny rozkład Cauchy’ego nie ma skończonej średniej. Dla całkowalnych zmiennych: $E[c]=c$, $E[aX+bY]=aE[X]+bE[Y]$ bez założenia niezależności, $|E[X]|\le E|X|$; ponadto $X\le Y$ prawie na pewno daje $E[X]\le E[Y]$.

### 7.2 Momenty

Przy $\mu=E[X]$ zwykły moment rzędu $k$ to $m_k=E[X^k]$, a centralny $c_k=E[(X-\mu)^k]$. Wstaw odpowiednio $g(x)=x^k$ lub $g(x)=(x-\mu)^k$ do sumy bądź całki. Jeśli $E|X|^k<\infty$, niższe momenty też są skończone. $m_1=\mu$, $c_1=0$.

### 7.3 Wariancja, standaryzacja i Czebyszew

$$
\operatorname{Var}(X)=c_2=E[(X-\mu)^2]=E[X^2]-\mu^2,
\quad \sigma=\sqrt{\operatorname{Var}(X)},\quad d_1=E|X-\mu|.
$$

$\sigma$ to odchylenie standardowe, $d_1$ to przeciętne odchylenie od średniej. Przy skończonej wariancji $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$; wariancja jest zerowa wtedy i tylko wtedy, gdy $X$ jest stała z prawdopodobieństwem 1. Gdy $0<\sigma<\infty$, zmienna $Z=(X-\mu)/\sigma$ ma średnią 0 i wariancję 1. **Standaryzacja nie nadaje dowolnemu rozkładowi kształtu normalnego.**

Nierówność Czebyszewa dla zmiennej o skończonej wariancji:

$$
P(|X-\mu|\ge a)\le\frac{\sigma^2}{a^2}\quad(a>0),
\qquad P(|Z|\ge k)\le\frac1{k^2}\quad(k>0).
$$

To oszacowanie, nie dokładna szansa. Przykład: dla uczciwej kostki $\mu=7/2$, $E[X^2]=91/6$, $\operatorname{Var}(X)=35/12$. Dzięki temu możemy ograniczyć szansę odchylenia co najmniej o 2 bez odczytywania rozkładu: najwyżej $35/48$ (tu dokładna szansa wynosi $1/3$).

### 7.4 Momenty wyższych rzędów

Dla $\sigma>0$ i odpowiednich skończonych momentów: **skośność** $\gamma_1=c_3/\sigma^3$, **kurtoza** $K=c_4/\sigma^4$, **nadwyżka kurtozy** $\gamma_2=K-3$. Dodatni znak $\gamma_1$ oznacza skośność prawostronną według tej miary, ujemny lewostronną. Symetria implikuje zerową skośność, **ale zerowa skośność nie dowodzi symetrii**. Nadwyżka równa 0, dodatnia lub ujemna odpowiada nazwom mezo-, lepto- i platykurtyczny. Rozkład normalny ma $K=3$.

### 7.5 Funkcja tworząca momenty (MGF)

$$M_X(t)=E[e^{tX}],\qquad M_X(0)=1,\qquad M_{aX+b}(t)=e^{bt}M_X(at).$$

Obliczasz ją, wstawiając $g(x)=e^{tx}$ do sumy lub całki. Jeżeli jest skończona na otoczeniu zera, $M_X^{(k)}(0)=E[X^k]$. Wtedy wariancja to $M_X''(0)-(M_X'(0))^2$. Nie każdy rozkład ma MGF skończoną poza zerem.

### 7.6–7.7 Kwantyle, mediana i moda

Kwantyl rzędu $u\in(0,1)$ spełnia $F(q-)\le u\le F(q)$. Jednoznaczny standardowy wybór to $q_u=\inf\{x:F(x)\ge u\}$; jeżeli $F$ jest ściśle rosnąca i ciągła w odpowiednim zakresie, rozwiązujesz $F(q_u)=u$. Mediana to kwantyl rzędu $1/2$; kwartyle dolny i górny: $1/4$ oraz $3/4$. Rozstęp międzykwartylowy to $q_{0{,}75}-q_{0{,}25}$. Dla uczciwej kostki kwantyl $0{,}6$ to 4, bo $F(3)=0{,}5$ i $F(4)=2/3$. Medianą jest każda liczba z $[3,4]$; uogólniona odwrotność wybiera 3.

**Moda (dominanta)** w rozkładzie dyskretnym to wartość o największej masie; przy ciągłym opisuje szczyt gęstości (skrypt dopuszcza maksima lokalne). Może być więcej niż jedna. Szukasz argumentu maksimum, nie wartości $p$ ani $f$ w maksimum.

## Lekcja 8

**Często spotykane rozkłady jednowymiarowe** · [Rozdział 8 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/rv/real/well-known.html)

W tabelach funkcja masy/gęstość jest zerowa poza podanym zakresem. $p$ oznacza szansę sukcesu, $q=1-p$. W skrypcie szansa sukcesu jest często oznaczona $\theta$.

### 8.1 Rozkłady dyskretne

| Rozkład | Nośnik i funkcja masy | Średnia i wariancja |
|---|---|---|
| Jednopunktowy | $P(X=x_0)=1$ | $x_0,\ 0$ |
| Dwupunktowy | $P(X=a)=q,\ P(X=b)=p$ dla $a\ne b$ | $qa+pb,\ pq(b-a)^2$ |
| Bernoulliego | $0,1$; $P(X=1)=p$, $P(X=0)=q$ | $p,\ pq$ |
| Dyskretny jednostajny | $n$ różnych wartości $x_i$, każda z masą $1/n$ | $\mu=\sum_i x_i/n,\ \sum_i(x_i-\mu)^2/n$ |
| Dwumianowy $\operatorname{Bin}(n,p)$ | $k=0,\dots,n$; $\binom nk p^kq^{n-k}$ | $np,\ npq$ |
| Geometryczny $\operatorname{Geom}(p)$ | $k=1,2,\ldots$; $q^{k-1}p$, $0<p<1$ | $1/p,\ q/p^2$ |
| Poissona $\operatorname{Pois}(\lambda)$ | $k=0,1,\ldots$; $e^{-\lambda}\lambda^k/k!$, $\lambda>0$ | $\lambda,\ \lambda$ |

- **Próba Bernoulliego:** sukces albo porażka. **Schemat Bernoulliego:** $n$ niezależnych prób o tym samym $p$. Dwumianowy liczy sukcesy w tych $n$ próbach; współczynnik $\binom nk$ liczy ustawienia sukcesów.
- **Geometryczny:** liczba prób do pierwszego sukcesu **włącznie z sukcesem**. Dlatego $P(X>k)=q^k$ i $F(k)=1-q^k$ dla całkowitych $k\ge0$. Niektóre podręczniki liczą porażki przed sukcesem: to $X-1$, a nie $X$. Brak pamięci: $P(X>m+n\mid X>m)=P(X>n)$ dla nieujemnych liczb całkowitych $m,n$.
- **Poisson:** model liczby zdarzeń w ustalonym przedziale przy odpowiednich założeniach o procesie; nie każda zmienna zliczająca jest poissonowska. Twierdzenie Poissona: jeśli $X_n\sim\operatorname{Bin}(n,p_n)$, a $np_n\to\lambda>0$, to $P(X_n=k)\to e^{-\lambda}\lambda^k/k!$ dla każdego ustalonego $k$. Stąd przy dużym $n$ i małym $p$ można przybliżyć dwumianowy przez $\operatorname{Pois}(np)$.

**Przykład rozpoznawania:** przy $p=0{,}2$ szansa dokładnie dwóch sukcesów w pięciu próbach to $\binom52 0{,}2^2 0{,}8^3=0{,}2048$. Szansa, że pierwszy sukces wypadnie w piątej próbie, to $0{,}8^4\cdot0{,}2=0{,}08192$.

### 8.2 Rozkłady ciągłe

| Rozkład | Gęstość i zakres | Średnia i wariancja |
|---|---|---|
| Jednostajny $\mathcal U(a,b)$ | $1/(b-a)$ dla $a<x<b$ | $(a+b)/2,\ (b-a)^2/12$ |
| Wykładniczy $\operatorname{Exp}(r)$ | $r e^{-rx}$ dla $x>0$, $r>0$ | $1/r,\ 1/r^2$ |
| Gamma $\operatorname{Gamma}(s,r)$ | $r^s x^{s-1}e^{-rx}/\Gamma(s)$ dla $x>0$, $s,r>0$ | $s/r,\ s/r^2$ |
| Chi-kwadrat $\chi^2_\nu$ | gamma z $s=\nu/2$, $r=1/2$ | $\nu,\ 2\nu$ |
| Normalny $\mathcal N(\mu,\sigma)$ (zapis skryptu) | $\exp(-(x-\mu)^2/(2\sigma^2))/(\sigma\sqrt{2\pi})$ na $\mathbb R$, $\sigma>0$ | $\mu,\ \sigma^2$ |

- **Jednostajny:** dystrybuanta to 0 poniżej $a$, $(x-a)/(b-a)$ między $a$ i $b$, 1 powyżej $b$. Kwantyl: $a+u(b-a)$.
- **Wykładniczy:** ciągły czas oczekiwania w modelu o stałej intensywności. Dla $x\ge0$ mamy $F(x)=1-e^{-rx}$ i $P(X>x)=e^{-rx}$. Brak pamięci: $P(X>s+t\mid X>s)=P(X>t)$ dla $s,t\ge0$. Kwantyl: $-\ln(1-u)/r$.
- **Gamma:** $s$ to kształt, $r$ to intensywność (*rate*), nie skala. Skala wynosi $1/r$. $\Gamma(s)=\int_0^\infty x^{s-1}e^{-x}\,dx$, $\Gamma(s+1)=s\Gamma(s)$, $\Gamma(n+1)=n!$ oraz $\Gamma(1/2)=\sqrt\pi$. Podstawienie $u=rx$ daje $\int_0^\infty x^{s-1}e^{-rx}\,dx=\Gamma(s)/r^s$, co wyjaśnia stałą normującą. Gamma o kształcie 1 jest wykładniczy.
- **Chi-kwadrat:** $\nu$ oznacza liczbę stopni swobody. Dla całkowitego $\nu\ge1$ rozkład ten ma suma kwadratów $\nu$ niezależnych standardowych zmiennych normalnych.
- **Normalny:** symetryczny wokół $\mu$; średnia, mediana i moda są równe $\mu$. W skrypcie drugi parametr $\sigma$ to **odchylenie standardowe**; w innych zapisach $\mathcal N(\mu,\sigma^2)$ podaje się **wariancję**. Jeżeli $\Phi$ jest dystrybuantą $\mathcal N(0,1)$, to $F_X(x)=\Phi((x-\mu)/\sigma)$, $\Phi(-z)=1-\Phi(z)$, a $q_u=\mu+\sigma\Phi^{-1}(u)$. Prawdopodobieństwo przedziału to różnica dwóch wartości $\Phi$. Przykład: $P(\mu-\sigma<X<\mu+\sigma)=\Phi(1)-\Phi(-1)\approx0{,}683$.

### MGF w typowych rozkładach

| Rozkład | $M_X(t)$ |
|---|---|
| Jednopunktowy / dwupunktowy | $e^{tx_0}$ / $q e^{ta}+p e^{tb}$ |
| Bernoulli / dwumianowy | $q+pe^t$ / $(q+pe^t)^n$ |
| Dyskretny jednostajny | $(1/n)\sum_i e^{t x_i}$ |
| Geometryczny | $pe^t/(1-qe^t)$, gdy $qe^t<1$ |
| Poissona | $\exp\{\lambda(e^t-1)\}$ |
| Jednostajny ciągły | $(e^{tb}-e^{ta})/[t(b-a)]$ dla $t\ne0$, a 1 w zerze |
| Wykładniczy / gamma | $r/(r-t)$ / $(r/(r-t))^s$, gdy $t<r$ |
| Chi-kwadrat | $(1-2t)^{-\nu/2}$ dla $t<1/2$ |
| Normalny | $\exp(\mu t+\sigma^2t^2/2)$ |

Dwa wzory warto umieć wyprowadzić: dla Poissona w definicji MGF pojawia się szereg wykładniczy z argumentem $\lambda e^t$; dla gamma mnożenie przez $e^{tx}$ zamienia $r$ w $r-t$ pod całką, więc stosujemy całkę gamma ze zmienioną intensywnością.

## Lekcja 9

**Funkcje zmiennych losowych jednowymiarowych** · [Rozdział 9 skryptu](https://home.agh.edu.pl/~smolka/rpis-skrypt/rv/real/functions.html)

Szukamy rozkładu $Y=g(X)$, znając rozkład $X$. Jeśli $g$ jest borelowsko mierzalna, to $Y$ jest zmienną losową. Liczymy prawdopodobieństwa zbiorów wejść, które dają żądane wyniki wyjściowe.

**Przypadek dyskretny:** $P(Y=y)=\sum_{s:\,g(s)=y}P(X=s)$. Zbierz wszystkie wartości $s$ dające to samo $y$. Przykładowo jeśli $X$ przyjmuje $-1,0,1$ z szansami $1/4,1/2,1/4$, to dla $Y=X^2$ obie masy ($Y=0$ i $Y=1$) wynoszą $1/2$.

### 9.1 Metoda dystrybuanty

1. Ustal możliwe wartości $Y$.
2. Zapisz $F_Y(y)=P(g(X)\le y)$ i rozwiąż nierówność $g(x)\le y$ względem $x$.
3. Przetnij wynik z zakresem $X$ i policz jego prawdopodobieństwo. Jeżeli uzyskana dystrybuanta jest absolutnie ciągła, możesz ją zróżniczkować, by odzyskać gęstość.

Dla ściśle rosnącej $g$ z odwrotnością $h$ zachodzi wewnątrz obrazu $F_Y(y)=F_X(h(y))$. Dla malejącej $g$, $F_Y(y)=1-F_X(h(y)-)$, bo nierówność odwraca się i obejmuje punkt $h(y)$. Granica lewostronna ma znaczenie przy atomach.

**Przykład: $X\sim\mathcal U(-1,1)$ i $Y=X^2$.** Dla $y<0$ dystrybuanta jest 0. Dla $0\le y\le1$ warunek to $-\sqrt y\le X\le\sqrt y$, czyli $F_Y(y)=\sqrt y$. Powyżej 1 dystrybuanta jest 1. Gęstość to $1/(2\sqrt y)$ dla $0<y<1$, zero poza tym przedziałem. Dwie wartości wejścia mogą dać ten sam wynik, dlatego nie wolno zostawić tylko dodatniego pierwiastka w nierówności.

### 9.2 Metoda transformacji gęstości

Gdy $X$ ma gęstość, a $g$ jest odwracalna i ściśle monotoniczna na rozważanym przedziale, z różniczkowalną odwrotnością $h=g^{-1}$ o odpowiedniej regularności (np. $h$ jest klasy $C^1$ we wnętrzu), to w obrazie tego przedziału:

$$f_Y(y)=f_X(h(y))\,|h'(y)|.$$

Poza obrazem gęstość jest zerowa. Równoważnie czynnik przy $f_X(x)$ to $1/|g'(x)|$ w punkcie $x=h(y)$, gdzie pochodna jest niezerowa. Przy kilku takich gałęziach sumujesz wkłady wszystkich przeciwobrazów $x_i$ na nośniku. Jeśli $g$ jest stała na zbiorze o dodatniej szansie, powstaje atom — wtedy najbezpieczniej zacząć od dystrybuanty.

Dla $Y=cX+d$, $c\ne0$, dostajesz $f_Y(y)=f_X((y-d)/c)/|c|$. Wartość bezwzględna nie pozwala, by gęstość stała się ujemna dla $c<0$.

### 9.3 Trzy szczególne przypadki

| Jeśli | Transformacja | Wynik |
|---|---|---|
| $X\sim\mathcal N(\mu,\sigma)$ | $Y=cX+d$, $c\ne0$ | $\mathcal N(c\mu+d,\lvert c\rvert\sigma)$ w zapisie skryptu |
| $X\sim\mathcal U(a,b)$ | $Y=cX+d$, $c\ne0$ | jednostajny między mniejszym i większym z $ca+d,cb+d$ |
| $X\sim\operatorname{Gamma}(s,r)$ | $Y=cX$, $c>0$ | $\operatorname{Gamma}(s,r/c)$, gdzie $r$ to intensywność |

Przy $c=0$ zmienna $cX+d$ jest stałą $d$. **Przykład kontrolny:** skalując czas $X\sim\operatorname{Exp}(2)$ przez 3, dostajemy $3X\sim\operatorname{Exp}(2/3)$; średnia rośnie z $1/2$ do $3/2$, a intensywność maleje.

---

### Jak dobrać metodę?

| W treści zadania widzisz… | Zacznij od… |
|---|---|
| „co najmniej jeden” | dopełnienia: $1-P(\text{żaden})$ |
| „pod warunkiem, że” | określenia zdarzenia w mianowniku |
| „z której grupy, jeśli zaobserwowano wynik” | podziału, prawdopodobieństwa całkowitego i Bayesa |
| tabelę mas lub gęstość | sprawdzenia normalizacji oraz nośnika |
| $F(x)$ i ostre/niedomknięte końce przedziałów | ustalenia, czy na końcach są atomy |
| średnią i wariancję | osobnego policzenia $E[X]$ i $E[X^2]$ |
| $Y=g(X)$ | sprawdzenia obrazu i wszystkich przeciwobrazów |

