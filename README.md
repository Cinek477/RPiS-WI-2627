# RPiS AGH 2026 — nauka do kolokwium 1

Interaktywne materiały po polsku do kolokwium 1 z rachunku prawdopodobieństwa i statystyki (AGH, rozdziały 2–8; rozdział 9 jest oznaczony jako poza zakresem w 2026). Strony działają offline, wystarczy przeglądarka.

## Jak zacząć

**Code → Download ZIP**, rozpakuj i otwórz plik `.html` w przeglądarce. Trzymaj pliki w jednym folderze, bo linkują do siebie.

| Plik | Co jest w środku |
|---|---|
| `Kurs-Przyspieszony-RPiS-2-9.html` | główny kurs: plan, rozkłady z wykresami i fiszkami, funkcje tworzące momenty, słowniczek, teoria z dowodami, zadania krok po kroku |
| `Probne-Kolosy-RPiS-2-9.html` | kolokwia z lat 2024–2026 (treści sparafrazowane), 20 zadań treningowych, 5 próbnych kolokwiów, timer i samoocena |
| `Zadania-RPiS-Rozdzial-2.html` | 23 zadania z rozdziału 2 z animacjami i symulacjami |
| `Zeszyt-RPiS-Teoria.html` | zeszyt z teorią |
| `Zeszyt-RPiS-Publiczny.html` | rozwiązania zadań ze skryptu i arkuszy; polecenia czytasz u źródła, przez link przy każdym zadaniu |
| `RPiS-Teoria-02-09.md` | teoria w Markdownie |

Postęp zapisuje się tylko lokalnie, w `localStorage` przeglądarki.

## Budowanie ze źródeł

Potrzebny jest Node.js, bez `npm install`. Źródła są w `.materialy-rpis/`:

```
cd .materialy-rpis
node build-kurs.cjs
node build-kolosy.cjs
node build-zadania-2.cjs
node build-teoria.cjs
```

Podgląd lokalny: `node serve.cjs`, potem http://127.0.0.1:5177.

## Źródła

- Numeracja zadań i notacja: [skrypt Smołki z RPiS (AGH)](https://home.agh.edu.pl/~smolka/rpis-skrypt/). Skryptu tu nie kopiujemy, tylko do niego odsyłamy.
- Kolokwia i lista zagadnień: https://wojtacht.github.io/rpis/
- Wzory: [KaTeX](https://katex.org), licencja MIT (`.materialy-rpis/package/LICENSE`).

To nieoficjalne notatki studenckie, rozwiązania są własne i mogą zawierać błędy.
