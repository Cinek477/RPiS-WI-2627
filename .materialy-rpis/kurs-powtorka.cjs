'use strict';
// Polecane zadania do powtórki — dobrane pod format kolosa 1 z 2026 r.:
// zad. 1 Bayes wieloetapowy (30 pkt), zad. 2 teoria z dowodem (20), zad. 3 dystrybuanta z parametrem (25), zad. 4 rozkład + MGF (25).
// prio: 'must' (🔥 na pewno) | 'warto' (⭐ warto)
const groups=[
 {name:'Zad. 1 na kolosie: Bayes i prawdopodobieństwo całkowite (30 pkt)',items:[
  ['z4-8','must','Wieloetapowe drzewko + warunkowa niezależność — dokładnie ten typ był w 2026 A (detektory AI). Druga część „a jeśli wiemy, że…” też była na kolosie.'],
  ['zW3','must','Dwie monety: warunkowo niezależne, ale bez warunku zależne — pytanie „czy D₁ i D₂ są niezależne?” było w 2026 A i 2025 A.'],
  ['z4-9','must','Alarm i czujniki — drzewko z 3 poziomami. Najlepszy trening liczenia ścieżek.'],
  ['z4-2','warto','Test diagnostyczny — klasyka Bayesa; przećwicz też „Sposób 2: 10 000 osób”.'],
  ['z4-5','warto','Elvis — trzeba samemu dopisać założenia (krótkie, a łatwo o błąd).'],
  ['z3-9','warto','Parami niezależne ≠ niezależne — typowe pytanie z uzasadnieniem.']]},
 {name:'Zad. 3 na kolosie: dystrybuanta i gęstość z parametrem (25 pkt)',items:[
  ['z6-1','must','„Dla jakich parametrów F jest dystrybuantą (ciągłą)?” — podpunkt (a) w obu zestawach 2026.'],
  ['z6-4','must','Stała, F przedziałami — rachunek, który pojawia się w każdym zadaniu z gęstością.'],
  ['z7-2','must','E X, Var, mediana i kwartyle z F — prawie identyczne podpunkty jak w 2026 A (mediana → parametr, E(Xᵏ)).'],
  ['z6-7','must','Całki z e^{bx} i granica w ∞ — potrzebne do MGF i do „wyznacz c”.'],
  ['z6-5','warto','Doklejanie F przy kilku kawałkach i „półka” — łatwo stracić punkty.'],
  ['z7-4','warto','Mediana, gdy F przeskakuje ½ w środku przedziału (równanie kwadratowe).'],
  ['z6-3','warto','Gęstość z ogonami do ∞ — całka niewłaściwa krok po kroku.']]},
 {name:'Zad. 4 na kolosie: rozkład + funkcja tworząca momenty (25 pkt)',items:[
  ['z8-9','must','MGF z definicji dla Exp, Pois, Geom + dziedzina t — w 2026 za samo to było 15 pkt.'],
  ['z8-5','warto','Trik „E = a + p·E” — szybkie zadania z powtarzanym rzutem.'],
  ['z8-2','warto','Poisson: „co najmniej k” przez dopełnienie.'],
  ['z8-1','warto','Dwumianowy i przybliżenie Poissonem.']]},
 {name:'Wejściówki / krótkie zadania: prawdopodobieństwo geometryczne',items:[
  ['z2-14','must','Kwadrat czasu i pas wokół przekątnej — schemat z wejściówek 2026.'],
  ['z2-18','warto','Obszar pod parabolą — całka w zadaniu geometrycznym.'],
  ['z2-16','warto','Łamanie odcinka — warunek trójkąta jako obszar w kwadracie.'],
  ['z3-2','warto','Warunkowe w wersji geometrycznej (pole części wspólnej / pole warunku).']]}
];
const extra=[
 ['#teoria','must','Teoria z dowodami: tw. o prawdopodobieństwie całkowitym, własności miary, Var = EX² − (EX)², Var(aX+b) — zad. 2 na kolosie (20 pkt), punkty za darmo.'],
 ['Probne-Kolosy-RPiS-2-9.html#kolos-1','must','Prawdziwy kolos 2026 A — na czas, 90 min.'],
 ['Probne-Kolosy-RPiS-2-9.html#kolos-2','must','Prawdziwy kolos 2026 B — na czas, 90 min.'],
 ['Probne-Kolosy-RPiS-2-9.html#kolos-2026-c','must','Kolos 2026 C — router, dystrybuanta, czas pracy i Poisson.']];
module.exports={groups,extra};
