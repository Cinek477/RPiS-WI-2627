'use strict';
// Film o relacjach między zdarzeniami + słowniczek + quiz (rozdz. 3).
const words=[
 ['„i”, „oraz”, „jednocześnie”, „obie”','A ∩ B','część wspólna — kropki w obu grupach'],
 ['„lub”, „albo”, „co najmniej jedno”','A ∪ B','suma — kropki w którejkolwiek grupie'],
 ['„nie”, „nie zajdzie”','A′','dopełnienie — wszystko poza A'],
 ['„dokładnie jedno”','A △ B','w A albo w B, ale nie w obu'],
 ['„wykluczają się”, „nie mogą zajść razem”, „rozłączne”','A ∩ B = ∅','brak wspólnych kropek'],
 ['„niezależne”, „nie wpływa na”, „osobne rzuty”','P(A ∩ B) = P(A)·P(B)','wiedza o A nic nie zmienia: P(B|A) = P(B)'],
 ['„pod warunkiem”, „wiedząc, że”, „jeśli wiadomo”, „wśród”','P(B | A)','zawężasz Ω do A'],
 ['„każdy A jest B”, „jeśli A, to B”','A ⊂ B','A leży w całości w B, P(B|A) = 1'],
 ['„parami niezależne”','każda PARA niezależna','dla 3 zdarzeń to mniej niż „niezależne” (czworościan 3.9!)'],
 ['„warunkowo niezależne względem C”','P(A ∩ B | C) = P(A|C)·P(B|C)','niezależne, gdy już wiesz C — bez tej wiedzy mogą być zależne (dwie monety W3)']
];
const quiz=[
 ['Jeden rzut kostką: „wypadło 1” i „wypadło 6”.','r','Nie mogą wypaść naraz → rozłączne (a więc zależne).'],
 ['Dwa rzuty monetą: „orzeł w 1. rzucie” i „orzeł w 2. rzucie”.','n','Osobne rzuty: ¼ = ½ · ½ → niezależne.'],
 ['Losujesz 1 kartę z talii: „as” i „kier”.','n','P(as ∩ kier) = 1/52 = 4/52 · 13/52 → niezależne, choć się nakładają (as kier).'],
 ['Losujesz 1 kartę: „kier” i „karo”.','r','Karta nie ma dwóch kolorów → rozłączne.'],
 ['Losujesz 2 karty bez zwracania: „1. to as” i „2. to as”.','z','Gdy 1. jest asem, zostały 3 asy z 51: P = 3/51 ≠ 4/52 → zależne.'],
 ['Losujesz 2 karty ZE zwracaniem: „1. to as” i „2. to as”.','n','Talia wraca do stanu początkowego → niezależne: 4/52 za każdym razem.'],
 ['Student z roku: „chodził na wykłady” i „zdał”.','z','Chodzenie zmienia szansę zdania → zależne (ale nie rozłączne: wiele osób jest w obu).'],
 ['Jeden rzut kostką: „parzysta” i „większa niż 4”.','n','{2,4,6} i {5,6}: P = 1/6 = ½ · ⅓ → niezależne. Sprawdzaj rachunkiem, nie intuicją!'],
 ['Jeden rzut kostką: „parzysta” i „większa niż 3”.','z','{2,4,6} i {4,5,6}: P = 2/6 = ⅓, a ½ · ½ = ¼ → zależne.'],
 ['P(A) = 0,3, P(B) = 0,4, P(A ∪ B) = 0,7.','r','P(A ∩ B) = 0,3 + 0,4 − 0,7 = 0 → rozłączne.']
];
const film=()=>'<div class="widget film" data-w="film" id="film"><h4>🎬 Film: kiedy zdarzenia się wykluczają, a kiedy są niezależne?</h4>'+
 '<p class="muted">11 scen, ok. 9 s każda. Możesz puścić całość albo klikać scena po scenie. Kolory: <span class="kA">A</span>, <span class="kB">B</span>, <span class="kAB">A i B naraz</span>.</p>'+
 '<div class="f-top"><button type="button" class="primary f-play">▶ Odtwórz film</button><button type="button" class="f-prev">⟨ Wstecz</button><button type="button" class="f-next">Dalej ⟩</button><button type="button" class="f-voice" aria-pressed="false" hidden>🔊 Lektor: wyłączony</button><div class="f-dots" role="group" aria-label="Sceny"></div></div>'+
 '<div class="f-progress"><i></i></div>'+
 '<div class="f-grid"><svg viewBox="0 0 380 420" class="task-svg f-svg" role="img" aria-label="100 studentów jako kropki, zdarzenia A i B zaznaczone kolorami"></svg>'+
 '<div class="f-side"><h5 class="f-title"></h5><p class="f-say" aria-live="polite"></p><div class="f-stats"></div></div></div>'+
 '<div class="m-explain"><h5>Słowniczek: zwrot z polecenia → symbol</h5><table class="f-words"><thead><tr><th>W treści</th><th>Symbol</th><th>Co to znaczy</th></tr></thead><tbody>'+
 words.map(([a,b,c])=>'<tr><td>'+a+'</td><td><b>'+b+'</b></td><td>'+c+'</td></tr>').join('')+'</tbody></table></div>'+
 '<div class="m-explain film-quiz"><h5>Quiz: rozłączne, niezależne czy zależne?</h5><p class="muted">Tylko jedna odpowiedź jest „najlepsza”. Rozłączne zdarzenia też są zależne — ale wybierz „rozłączne”, jeśli się wykluczają.</p><ol class="fq-list">'+
 quiz.map(([q,ok,why])=>'<li class="fq" data-ok="'+ok+'"><p>'+q+'</p><div class="q-opts"><button type="button" data-a="r">Rozłączne</button><button type="button" data-a="n">Niezależne</button><button type="button" data-a="z">Zależne (nie rozłączne)</button></div><p class="fq-why q-why" hidden>'+why+'</p></li>').join('')+'</ol><p class="fq-score quiz-score" aria-live="polite"></p></div>'+
 '<p class="life"><span>Z życia</span>„Rozłączne” to para, która się nigdy nie spotyka (jeśli jedno jest na imprezie, drugiego na pewno nie ma). „Niezależne” to dwie osoby, które o sobie nie wiedzą — to, że jedna przyszła, nic nie mówi o drugiej. Jeśli ktoś mówi „rozłączne, czyli niezależne” — to jest dokładnie odwrotnie.</p></div>';
module.exports={film};
