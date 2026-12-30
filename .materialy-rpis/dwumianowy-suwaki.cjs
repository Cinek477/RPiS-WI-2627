'use strict';
const tasks=require('./zadania-dwumianowy.cjs');
function binomialLab(math) {
  return '<section class="binom-lab" id="dwumianowy-na-zywo" aria-labelledby="binom-tytul">'+
    '<div class="binom-head"><h3 id="binom-tytul">Rozkład dwumianowy na żywo</h3>'+
    '<p>Słupki pokazują szanse na <strong>dokładnie</strong> tyle sukcesów. W trybie „co najwyżej” dodajesz słupki od zera do wybranego progu.</p></div>'+
    '<div class="binom-layout">'+
      '<fieldset class="binom-settings" hidden><legend>Zmień założenia</legend>'+
        '<div class="binom-setting"><label for="binom-n">Liczba prób '+math('n')+'</label><output id="binom-n-value" for="binom-n">10</output><input id="binom-n" type="range" min="1" max="50" value="10" step="1"></div>'+
        '<div class="binom-setting"><label for="binom-p">Szansa sukcesu '+math('p')+'</label><output id="binom-p-value" for="binom-p">50%</output><input id="binom-p" type="range" min="0" max="100" value="50" step="1"></div>'+
        '<div class="binom-setting binom-select-k"><label for="binom-k">Zaznacz liczbę sukcesów '+math('k')+'</label><output id="binom-k-value" for="binom-k">5</output><input id="binom-k" type="range" min="0" max="10" value="5" step="1"></div>'+
        '<fieldset class="binom-mode"><legend>Co liczymy?</legend>'+
         '<label><input id="binom-exact" type="radio" name="binom-mode" value="exact" checked> <span>Dokładnie '+math('P(X=k)')+'</span></label>'+
         '<label><input id="binom-cdf" type="radio" name="binom-mode" value="cdf"> <span>Co najwyżej '+math('P(X\\le k)')+'</span></label></fieldset>'+
        '<div id="binom-scale"><label class="binom-fixed-label"><input id="binom-fixed" type="checkbox"> Stała skala pionowa (0–100%)</label>'+
        '<p class="binom-note">Zablokuj skalę, jeśli chcesz porównywać wysokość słupków.</p></div>'+
      '</fieldset>'+
      '<div class="binom-plot"><svg id="binom-chart" role="img" aria-labelledby="binom-svg-title binom-svg-desc" hidden>'+
       '<title id="binom-svg-title">Rozkład dwumianowy</title><desc id="binom-svg-desc"></desc></svg>'+
       '<p class="binom-note" id="binom-plot-note">Kliknij słupek albo przesuń suwak '+math('k')+', aby odczytać jego wartość.</p>'+
       '<ul class="binom-legend" id="binom-legend" hidden><li><i class="sum-key" aria-hidden="true"></i> Słupki w sumie</li><li><i class="cdf-key" aria-hidden="true"></i> Dystrybuanta (schodki)</li></ul>'+
       '<div class="binom-stack-tools" id="binom-stack-tools" hidden><p class="binom-stack-hint">Zobacz, skąd się bierze schodek: każdy słupek po kolei <strong>wskakuje na poprzednie</strong>. Wysokość stosu po słupku '+math('i')+' to '+math('F(i)')+'.</p><div class="binom-stack-buttons"><button type="button" id="binom-stack-play">▶ Złóż słupki w schodek</button><button type="button" id="binom-stack-step">Następny słupek +1</button><button type="button" id="binom-stack-reset">Wyczyść</button></div><p class="binom-stack-live" id="binom-stack-live" aria-live="polite"></p></div></div>'+
    '</div>'+
    '<div class="binom-results" hidden><div><span class="binom-result-label"><span id="binom-result-kind">Szansa dla</span> <span><span id="binom-result-variable">k</span><span id="binom-result-sign"> = </span><span id="binom-selected">5</span></span></span>'+
     '<strong id="binom-probability">24,61%</strong></div>'+
     '<div><span class="binom-result-label">Średnia '+math('np')+'</span><strong id="binom-mean">5</strong></div>'+
     '<p id="binom-status" class="bayes-sr" role="status" aria-atomic="true"></p></div>'+
    '<div class="binom-addition" id="binom-addition" hidden><p><strong id="binom-sum-formula"></strong></p><p id="binom-cdf-explain"></p>'+
      '<details><summary>Zobacz wszystkie dodawane słupki</summary><ol id="binom-sum-list"></ol><p class="binom-note">Wartości w podglądzie są zaokrąglone. Wynik liczymy przed zaokrągleniem.</p></details></div>'+
    '<noscript><p>Włącz JavaScript, aby zmieniać parametry wykresu. Wzory i teoria poniżej działają bez niego.</p></noscript>'+
    '<p class="binom-task-link"><a href="#zadania-dwumianowy">Przejdź do pierwszej serii zadań z rozwiązaniami</a></p></section>';
}
module.exports={binomialLab,tasks};

