# RPiS AGH 2026 — kurs przyspieszony

Kurs do pierwszego kolokwium z rachunku prawdopodobieństwa i statystyki. Obejmuje rozdziały 2–8, a rozdział 9 jest oznaczony jako poza zakresem kolokwium w 2026 r.

## Jak zacząć

[Otwórz kurs online](https://cinek477.github.io/RPiS-WI-2627/) lub skorzystaj z wersji offline:

Pobierz [kurs HTML](Kurs-Przyspieszony-RPiS-2-9.html) i otwórz go w przeglądarce. Kurs działa offline. Aby korzystać też z [kolokwiów](Probne-Kolosy-RPiS-2-9.html), trzymaj oba pliki HTML w jednym folderze. Możesz też wybrać **Code → Download ZIP** i rozpakować archiwum.

W kursie są plan nauki, rozpoznawanie typów zadań, teoria z dowodami, wykresy rozkładów, fiszki i test. Wszystkie 23 zadania z rozdziału 2 wraz z symulacjami są wbudowane w kurs. Postępy i lista powtórek zapisują się lokalnie w przeglądarce.

W zakładce z kolokwiami są m.in. zestawy A, B i C z 2026 r., zadania treningowe oraz pięć próbnych arkuszy. Zestaw C opracowano na podstawie zdjęcia arkusza. Każde zadanie ma rozwiązanie krok po kroku.

## Budowanie ze źródeł

W katalogu repozytorium uruchom polecenie (wymaga Node.js, bez instalowania pakietów):

    node .materialy-rpis/build-kurs.cjs
    node .materialy-rpis/build-kolosy.cjs

Podgląd lokalny: uruchom `node .materialy-rpis/serve.cjs` i otwórz http://127.0.0.1:5177.

## Źródła

- Numeracja zadań i notacja: [skrypt Smołki z RPiS (AGH)](https://home.agh.edu.pl/~smolka/rpis-skrypt/). Skryptu tu nie kopiujemy, tylko do niego odsyłamy.
- Kolokwia i lista zagadnień: https://wojtacht.github.io/rpis/
- Wzory: [KaTeX](https://katex.org), licencja MIT (`.materialy-rpis/package/LICENSE`).

To nieoficjalne notatki studenckie, rozwiązania są własne i mogą zawierać błędy.
