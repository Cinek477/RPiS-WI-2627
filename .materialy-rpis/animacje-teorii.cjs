/* [Active groups, heading, explanation, optional TeX]. */
module.exports = {
 2: [
  ['*','Policz wszystkie wyniki','Kostka ma sześć ścianek, każda wypada równie często w tym modelu. Cała przestrzeń to sześć wyników.',String.raw`\lvert\Omega\rvert=6`],
  ['even','Zaznacz tylko parzyste','Pasują 2, 4 i 6. Wyniki nieparzyste nie trafiają do licznika, ale nadal liczą się w mianowniku.',String.raw`\lvert A\rvert=3`],
  ['*','Podziel część przez całość','Trzy zaznaczone ścianki stanowią połowę sześciu równie prawdopodobnych wyników.',String.raw`P(A)=\frac{3}{6}=\frac12`]
 ],
 4: [
  ['total','Zacznij od 1000 śrub','Zmieniaj suwaki nad diagramem. Dla każdych ustawień wyobrażamy sobie taką samą pulę 1000 śrub.'],
  ['total split A B','Podziel pulę według linii','Linia A robi {shareA}% produkcji, czyli {madeA} sztuk na 1000. Linia B robi {shareB}%, czyli {madeB} sztuk. To wszystkie śruby, nie tylko wadliwe.'],
  ['A B fromA fromB defects','Mianownik: wszystkie wadliwe','Na A odsetek wad wynosi {rateA}% z {madeA}, co daje {badA}. Na B to {rateB}% z {madeB}, co daje {badB}. Po informacji „śruba jest wadliwa” bierzesz obie grupy razem.'],
  ['B fromB','Licznik: wadliwe z linii B','Z {madeB} śrub linii B interesują nas tylko wadliwe. To {rateB}% tej grupy, czyli {badB} na 1000 wszystkich śrub.'],
  ['B fromB defects','Teraz podziel licznik przez mianownik','Na 1000 śrub linia B daje {badB} wadliwych, a obie linie razem dają {total}. Dzielisz liczbę z B przez liczbę wszystkich wadliwych, nie przez całą produkcję.']
 ],
 5: [
  ['history','Zacznij od historii rzutów','RR, OR, RO, OO to cztery różne historie. Przy dwóch niezależnych uczciwych rzutach każda waży tyle samo.',String.raw`P(\mathrm{OR})=P(\mathrm{RO})=\tfrac14`],
  ['one','Sprawdź, co wpada do przegródki „1”','Idź po dwóch niebieskich liniach. OR i RO mają jeden orzeł, mimo że orzeł wypada w innym rzucie.',String.raw`X(\mathrm{OR})=X(\mathrm{RO})=1`],
  ['zero one two','Dodaj szanse w każdej przegródce','Zero i dwa orły mają po jednej historii. Jeden orzeł ma dwie historie — jego przegródka zbiera dwie masy.',String.raw`P(X=1)=\tfrac14+\tfrac14=\tfrac12`]
 ],
 7: [
  ['center narrow wide','Znajdź wspólny środek','Punkty są symetrycznie ustawione po obu stronach 4. W obu parach średnia wynosi 4. Nie mówi nam jeszcze nic o odległościach.',String.raw`\mu=4`],
  ['center narrow','Przyjrzyj się parze 3 i 5','Każdy z wyników leży o 1 od średniej. Oba kwadraty odległości to 1; ich ważona średnia także wynosi 1.',String.raw`\operatorname{Var}(X)=\tfrac12\cdot 1^2+\tfrac12\cdot 1^2=1`],
  ['center wide','Przyjrzyj się parze 1 i 7','Teraz każdy wynik leży o 3 od średniej. Odległość urosła trzy razy, ale jej kwadrat — dziewięć razy.',String.raw`\operatorname{Var}(X)=\tfrac12\cdot 3^2+\tfrac12\cdot 3^2=9`]
 ],
 8: [
  ['first','Bernoulli: patrz tylko na pierwszy rzut','Widzimy R, czyli reszkę. Jeśli orzeł jest sukcesem, ta jedna próba daje wynik 0. Reszta serii nie ma znaczenia.','X=0'],
  ['all count','Dwumianowy: przejrzyj całą ustaloną serię','Masz z góry pięć prób. Odlicz oba orły, niezależnie od ich położenia. Wynik to liczba sukcesów, czyli 2.','X=2'],
  ['until stop','Geometryczny: idź do pierwszego orła','Pierwszy orzeł pojawia się na pozycji 3. Zatrzymujesz się tutaj. Nie doliczasz drugiego orła ani ostatniej reszki.','T=3']
 ]
};

