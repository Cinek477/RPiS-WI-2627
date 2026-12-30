'use strict';
const defaults={shareA:'80',shareB:'20',rateA:'1',rateB:'4',madeA:'800',madeB:'200',badA:'8',badB:'8',total:'16',result:'50%',probA:'0,01',probB:'0,04',labelA:'A: 800 sztuk',labelB:'B: 200 sztuk',labelRateA:'1% wadliwych',labelRateB:'4% wadliwych',labelBadA:'8 z A',labelBadB:'8 z B',labelTotal:'16 wadliwych'};
const valid=key=>{if(!Object.hasOwn(defaults,key))throw Error('Nieznana zmienna w Bayesie: '+key);return key;};
const value=(key,tag='span')=>'<'+tag+' data-bayes-value="'+valid(key)+'">'+defaults[key]+'</'+tag+'>';
const svg=(key,txt)=>txt.replace('<text ','<text data-bayes-value="'+valid(key)+'" ');
const substitute=(text,esc)=>esc(text).replace(/\{(\w+)\}/g,(_,key)=>value(key));
const mn=key=>value(key,'mn');
const op=s=>'<mo>'+s+'</mo>';
const pct=key=>'<mrow>'+mn(key)+op('%')+'</mrow>';
const row=s=>'<mrow>'+s+'</mrow>';
const frac=(a,b)=>'<mfrac>'+row(a)+row(b)+'</mfrac>';
const times=(a,b,c)=>row(mn(a)+op('×')+pct(b)+op('=')+mn(c));
const box=(s,extra='')=>'<div class="stage-math" tabindex="0" role="group" aria-label="Rachunek w tym kroku"'+extra+'><math display="block">'+row(s)+'</math></div>';
function stageMath(i) {
  switch(i) {
    case 1:return '<div class="bayes-step-equations">'+box('<mn>1000</mn>'+op('×')+pct('shareA')+op('=')+mn('madeA'))+box('<mn>1000</mn>'+op('×')+pct('shareB')+op('=')+mn('madeB'))+'</div>';
    case 2:return box(mn('badA')+op('+')+mn('badB')+op('=')+mn('total'));
    case 3:return box(times('madeB','rateB','badB'));
    case 4:return box('<mi>P</mi>'+op('(')+'<mi>B</mi>'+op('∣')+'<mtext>wada</mtext>'+op(')')+op('=')+frac(mn('badB'),mn('total')), ' data-bayes-nonzero')+'<p class="bayes-zero" data-bayes-zero hidden>Nie ma wadliwych śrub, więc nie da się policzyć szansy po warunku „śruba jest wadliwa”. Nie dzielimy przez zero.</p>';
    default:return '';
  }
}
function controls() {
 const slider=(id,key,label,step,max=100)=>'<div class="bayes-slider"><label for="'+id+'">'+label+'</label><output for="'+id+'">'+value(key)+'%</output><input id="'+id+'" type="range" min="0" max="'+max+'" step="'+step+'" value="'+defaults[key]+'"></div>';
 return '<div class="bayes-lab"><fieldset class="bayes-fields"><legend>Zmień dane</legend><p class="bayes-hint">Udziały linii zawsze dają razem 100%. Procent wad ustawiasz osobno dla każdej linii.</p><div class="bayes-sliders">'+
 slider('bayes-share-a','shareA','Udział linii A',1)+slider('bayes-share-b','shareB','Udział linii B',1)+
 slider('bayes-rate-a','rateA','Wady wśród śrub z A',0.1)+slider('bayes-rate-b','rateB','Wady wśród śrub z B',0.1)+
 '</div><button type="button" class="bayes-reset" hidden>Przywróć dane z przykładu</button></fieldset>'+
 '<div class="bayes-live"><h3>Wynik na żywo</h3><dl><div><dt>Licznik</dt><dd><strong>'+value('badB')+'</strong> wadliwych z B</dd></div>'+
 '<div><dt>Mianownik</dt><dd><strong>'+value('total')+'</strong> wadliwych razem</dd></div>'+
 '<div class="bayes-live-result"><dt>Szansa, że wadliwa śruba jest z B</dt><dd data-bayes-nonzero><strong>'+value('result')+'</strong></dd>'+
 '<dd data-bayes-zero hidden>Nieokreślona: brak wadliwych śrub.</dd></div></dl>'+
 '<p class="bayes-hint">Licznik i mianownik to oczekiwane liczby na 1000 śrub, więc mogą wyjść ułamkowe.</p><p class="bayes-sr" role="status" aria-atomic="true"></p></div></div>';
}
module.exports={svg,substitute,stageMath,controls};
