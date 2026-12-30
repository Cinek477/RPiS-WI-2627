/* Dollar-delimited expressions in this teaching layer are authored in LaTeX. */
module.exports = {
 2: {
 ask:'Uczciwa kostka. Jaką część szansy zajmują wyniki parzyste?',
 steps:[
  ['Wypisz wyniki, które mogą wypaść.', String.raw`To 1, 2, 3, 4, 5, 6. Ten pełny zbiór nazywamy przestrzenią wyników i zapisujemy jako $\Omega$.`],
  ['Zaznacz wyniki, o które pytamy.', 'Parzyste to 2, 4 i 6. Ten mniejszy zbiór nazywamy zdarzeniem i oznaczamy tu przez $A$.'],
  ['Porównaj liczebności.', 'Każda ścianka jest tak samo prawdopodobna, więc liczymy trzy dobre wyniki spośród sześciu. Przy obciążonej kostce trzeba by zamiast tego dodać rzeczywiste szanse 2, 4 i 6.']
 ],
 calc:String.raw`P(A)=\frac{3}{6}=\frac12`,
 take:'Zanim zaczniesz liczyć, nazwij wszystkie wyniki i te, które spełniają warunek. Dopiero potem sprawdź, czy wszystkie mają równą szansę.',
 formulas:[
  ['Model klasyczny',String.raw`P(A)=\frac{\lvert A\rvert}{\lvert\Omega\rvert}`,String.raw`$\lvert A\rvert$ to liczba sprzyjających wyników. $\lvert\Omega\rvert$ to liczba wszystkich wyników. Działa dla skończonego zbioru jednakowo prawdopodobnych wyników.`],
  ['Dopełnienie','P(A^c)=1-P(A)','$A^c$ oznacza „$A$ nie zaszło”. Gdy łatwiej policzyć, że nie zaszło żadne, zacznij właśnie od tego.']
 ]},
 3: {
 ask:'Ktoś zasłonił kostkę i powiedział „parzysta”. Jaka jest teraz szansa szóstki?',
 steps:[
  ['Najpierw przeczytaj informację po słowie „jeśli”.','Wiemy, że wynik jest parzysty. Nazwijmy to zdarzeniem $B$. Odrzucamy 1, 3 i 5.'],
  ['Wśród pozostałych znajdź to, o co pytasz.','Szukamy szóstki, czyli zdarzenia $A$. Wśród 2, 4 i 6 spełnia je tylko jeden wynik.'],
  ['Porównaj przed i po informacji.','Bez podpowiedzi było $1/6$, z podpowiedzią jest $1/3$. Skoro szansa się zmieniła, „szóstka” i „parzysta” nie są niezależne.']
 ],
 calc:String.raw`P(A\mid B)=\frac{1/6}{3/6}=\frac13`,
 take:'Po kresce stoi informacja, którą już masz. To ona ustala mianownik; nie odwracaj jej z tym, o co pytasz.',
 formulas:[
  ['Warunkowanie',String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`,'Górą idzie „$A$ i $B$ naraz”. Dołem idzie całe $B$. Warunek: $P(B)>0$.'],
  ['Test niezależności',String.raw`P(A\cap B)=P(A)P(B)`,String.raw`Jeśli równość zachodzi, zdarzenia są niezależne. Jeśli $P(B)>0$, możesz zamiast tego sprawdzić, czy $P(A\mid B)=P(A)$.`]
 ]},
 4: {
 ask:'Masz wadliwą śrubę. Jaka jest szansa, że zrobiła ją linia B?',
 steps:[
  ['Wyobraź sobie 1000 śrub.','Linia A robi 800 śrub i psuje 1%, czyli 8. Linia B robi 200 i psuje 4%, czyli też 8.'],
  ['Zbierz wszystkie drogi do wady.','Razem jest 16 wadliwych śrub. W całej produkcji szansa wady to $16/1000$. To etap prawdopodobieństwa całkowitego.'],
  ['Zmień grupę odniesienia.','W ręce masz już wadliwą śrubę, więc wybierasz spośród 16 wadliwych, nie ze wszystkich 1000. Z linii B pochodzi 8 z tych 16.']
 ],
 calc:String.raw`P(\mathrm{linia\ B}\mid\mathrm{wada})=\frac{8}{16}=\frac12`,
 take:'Prawdopodobieństwo całkowite: dodaj wszystkie drogi do wyniku. Bayes: podziel jedną drogę przez sumę tych dróg.',
 formulas:[
  ['Prawdopodobieństwo całkowite',String.raw`P(E)=\sum_i P(E\mid H_i)P(H_i)`,'$E$ to obserwacja, np. wada. $H_i$ to rozłączne przyczyny lub grupy, które obejmują całą przestrzeń i mają dodatnie szanse.'],
  ['Twierdzenie Bayesa',String.raw`P(H_k\mid E)=\frac{P(E\mid H_k)P(H_k)}{P(E)}`,'$H_k$ to wybrana grupa. Licznik jest wagą jednej drogi do $E$. Mianownik to waga wszystkich dróg do $E$ i musi być dodatni.']
 ]},
 5: {
 ask:'Rzucasz monetą dwa razy. Dlaczego jeden orzeł nie ma szansy 1/3?',
 steps:[
  ['Oddziel historię od liczby.','Historia ma dwa znaki, np. OR. Liczba, którą zapisujemy, to $X$: ile razy wypadł orzeł.'],
  ['Poszukaj historii, które dają tę samą liczbę.','Jeden orzeł dają OR i RO. Dwie różne historie trafiają więc do tej samej przegródki $X=1$.'],
  ['Dodaj ich szanse.','Przy uczciwych niezależnych rzutach każda historia ma szansę $1/4$. Możliwe liczby to 0, 1, 2, ale nie są równie prawdopodobne.']
 ],
 calc:String.raw`P(X=1)=\tfrac14+\tfrac14=\tfrac12`,
 take:'Zmienna losowa to przepis na to, co zapisujesz. Rozkład mówi, ile szansy trafia do poszczególnych wartości.',
 formulas:[
  ['Rozkład zmiennej',String.raw`P_X(D)=P(X\in D)`,'$D$ to wybrane wartości, np. zbiór zawierający tylko 1. Szukasz tych wyników doświadczenia, dla których $X$ trafia do $D$.']
 ]},
 6: {
 ask:'Rzut kostką. Co dokładnie liczy F(3)?',
 steps:[
  ['Ustaw próg na 3.','Dystrybuanta liczy wszystko, co jest ≤ 3. Przy kostce liczą się 1, 2 i 3.'],
  ['Przesuń próg tuż na lewo od 3.','Przy 2,5 liczą się tylko 1 i 2. W 3 wykres skacze dokładnie o $1/6$ — to szansa samej trójki.'],
  ['Odejmij dwa progi, jeśli chcesz przedział.','Z wyników ≤ 4 odejmij wyniki ≤ 2. Zostaną 3 i 4. To dlatego $F(4)-F(2)$ liczy przedział $(2,4]$, a nie $[2,4]$.']
 ],
 calc:String.raw`F(3)=P(X\le 3)=\frac36=\frac12`,
 take:'Masa odpowiada „dokładnie tutaj?”, dystrybuanta „ile zebrało się do tego miejsca?”. W modelu z gęstością tę szansę zbierasz jako pole, nie jako wysokość.',
 formulas:[
  ['Definicja dystrybuanty',String.raw`F_X(x)=P(X\le x)`,'$x$ to próg, $X$ to wynik. Znak ≤ oznacza, że sam próg też się liczy.'],
  ['Odcinanie przedziału',String.raw`P(a<X\le b)=F_X(b)-F_X(a)`,'Od wszystkiego do $b$ odejmujesz wszystko do $a$ włącznie. Dlatego $a$ odpada.']
 ]},
 7: {
 ask:'Wyniki 3 i 5 albo 1 i 7. Oba modele mają średnią 4 — który bardziej się rozrzuca?',
 steps:[
  ['Znajdź środek.','W obu modelach każdy z dwóch wyników ma szansę $1/2$. W obu średnia wynosi 4.'],
  ['Policz odległości od środka.','W pierwszym modelu obie odległości od 4 wynoszą 1. W drugim obie wynoszą 3.'],
  ['Podnieś odległości do kwadratu i uśrednij.','Wariancja pierwszego modelu wynosi 1, a drugiego 9. Odchylenia standardowe to ich pierwiastki: 1 i 3.']
 ],
 calc:String.raw`\tfrac12(1-4)^2+\tfrac12(7-4)^2=9`,
 take:'Średnia mówi „gdzie leży środek”. Wariancja mówi „jak daleko od niego leżą wyniki”. Do jednego nie wystarczy drugie.',
 formulas:[
  ['Definicja wariancji',String.raw`\operatorname{Var}(X)=E[(X-\mu)^2]`,String.raw`$\mu=E[X]$ to średnia. Odejmij ją od wyniku, podnieś różnicę do kwadratu i uśrednij. Wzór stosujemy przy skończonej wariancji.`],
  ['Skrót rachunkowy',String.raw`\operatorname{Var}(X)=E[X^2]-(E[X])^2`,'Najpierw policz średnią kwadratów. Potem odejmij kwadrat średniej. To dwie różne liczby.']
 ]},
 8: {
 ask:'Masz serię R, R, O, O, R. Jak ta sama seria prowadzi do trzech różnych modeli?',
 steps:[
  ['Interesuje cię jedna próba?','Jeśli patrzysz tylko na pierwszy rzut, zapisujesz 0 za reszkę lub 1 za orła. To zmienna Bernoulliego. Tutaj wyszło 0.'],
  ['Interesuje cię liczba sukcesów w pięciu próbach?','Liczysz oba orły, więc wynik to 2. Jeśli rzuty są niezależne i p jest stałe, liczba sukcesów ma rozkład dwumianowy.'],
  ['Interesuje cię numer pierwszego sukcesu?','Ignorujesz wszystko po pierwszym orle. Tu wypadł w trzecim rzucie, więc wynik to 3. Przy tych samych założeniach używasz rozkładu geometrycznego.']
 ],
 calc:String.raw`P(\text{pierwszy orzeł w trzecim rzucie})=(1-p)^2p`,
 take:'Zacznij od zdania „moja zmienna liczy…”. Dopiero potem wybierz rozkład. Pięć prób z góry to inne pytanie niż czekanie do pierwszego sukcesu.',
 formulas:[
  ['Rozkład dwumianowy',String.raw`P(X=k)=\binom nk p^k(1-p)^{n-k}`,String.raw`$n$ to liczba niezależnych prób, $k$ to liczba sukcesów, $p$ to stała szansa sukcesu. Symbol $\binom nk$ liczy ustawienia tych sukcesów w serii.`],
  ['Rozkład geometryczny','P(T=k)=(1-p)^{k-1}p','$k$ to numer pierwszego sukcesu: $k-1$ porażek, a potem sukces. Zaczynasz od $k=1$, nie od zera.']
 ]},
 9: {
 ask:'Kwadrat wyniku X ma być nie większy niż 4. Które wartości X się liczą?',
 steps:[
  ['Zapisz, co robisz z wejściem.',String.raw`Nowy wynik to $Y=X^2$. Warunek $Y\le4$ oznacza $X^2\le4$.`],
  ['Sprawdź obie strony zera.','Kwadrat −2 też daje 4. Wchodzą do środka wszystkie wartości między −2 a 2, włącznie z końcami.'],
  ['Policz szansę na starej skali.','Jeśli $X$ jest jednostajny od −3 do 3, odcinek dobrych wejść ma długość 4, a cały odcinek długość 6.']
 ],
 calc:String.raw`P(Y\le4)=P(-2\le X\le2)=\frac46=\frac23`,
 take:'Nie próbuj zgadywać rozkładu Y. Najpierw przetłumacz pytanie o Y na pytanie o znaną zmienną X.',
 formulas:[
  ['Metoda dystrybuanty',String.raw`F_Y(y)=P(g(X)\le y)`,'$Y=g(X)$ to zmienna po przekształceniu, $y$ to próg. Po prawej rozwiązujesz nierówność dla wejścia $X$.']
 ]}
};

