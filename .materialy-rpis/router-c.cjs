'use strict';
module.exports=`<details class="router-lab" open>
 <summary>Animacja: którędy płynie sygnał i co liczymy?</summary>
 <div class="router-tabs" role="group" aria-label="Wybierz podpunkt">
  <button data-jump="0" type="button">Sieć</button><button data-jump="1" type="button">a) Brak Internetu</button>
  <button data-jump="2" type="button">b) Router</button><button data-jump="3" type="button">c) Łącze A</button>
  <button data-jump="4" type="button">d) Wymiana</button>
 </div>
 <div class="router-layout">
  <div class="router-view">
   <h4>Przełącz element lub wybierz wiersz</h4>
   <div class="router-switches" role="group" aria-label="Sprawność przed wymianą">
    <button type="button" data-device="0">Router R</button><button type="button" data-device="1">Łącze A</button><button type="button" data-device="2">Łącze B</button>
   </div>
   <svg viewBox="0 0 400 126" role="img" aria-label="Schemat połączenia">
    <path class="cable" data-path="0" d="M56 63H78M151 63H172"/>
    <path class="cable" data-path="1" d="M172 63V30H195M262 30H284V63"/>
    <path class="cable" data-path="2" d="M172 63V96H195M262 96H284V63"/>
    <path class="cable" data-path="3" d="M284 63H305"/>
    <g class="center">
     <text x="30" y="58">Firma</text><text x="30" y="78">PC</text>
     <g data-node="0"><rect x="78" y="39" width="73" height="48"/><text x="114" y="59">Router</text><text x="114" y="78">R</text></g>
     <g data-node="1"><rect x="195" y="7" width="67" height="46"/><text x="228" y="26">Łącze</text><text x="228" y="44">A</text></g>
     <g data-node="2"><rect x="195" y="73" width="67" height="46"/><text x="228" y="92">Łącze</text><text x="228" y="110">B</text></g>
     <g data-node="3"><rect x="305" y="39" width="91" height="48"/><text x="350" y="59">Internet</text><text x="350" y="78" data-net></text></g>
    </g>
   </svg>
   <div class="router-repair" hidden><button type="button" data-repair aria-pressed="false"></button></div>
   <p class="router-status" role="status"></p>
   <p class="router-mass"></p>
  </div>
  <div class="router-count">
   <div class="router-story" aria-live="polite"><h4></h4><p></p></div>
   <div class="router-fraction" hidden>
    <div><strong>Licznik</strong><span data-num></span></div>
    <div><strong>Mianownik</strong><span data-den></span></div>
    <p data-result></p>
   </div>
  </div>
 </div>
 <div class="router-rows">
  <h4>Osiem stanów sieci</h4>
  <p>✓ działa, × nie działa. Wagi to prawdopodobieństwa pomnożone przez 1000. Dodajemy wagi, nie liczbę wierszy. Niebieskie wiersze liczą się i w liczniku, i w mianowniku.</p>
  <div class="router-table" role="group" aria-label="Wybierz stan sieci">
   <div class="router-row router-head" aria-hidden="true"><span>R</span><span>A</span><span>B</span><span>Internet</span><span>Waga</span><span>W rachunku</span></div>
  </div>
 </div>
 <div class="router-nav"><button type="button" data-back>Wstecz</button><span data-progress></span><button type="button" data-forward class="primary">Następny krok</button></div>
</details>`;
