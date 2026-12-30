'use strict';
// Drugie sposoby rozwiązania. W zadaniu pojawia się przełącznik „Sposób 1 / Sposób 2”.
// name1/name2 — nazwy zakładek, intro2 — jedno zdanie o idei, steps — kroki sposobu 2.
const alt={
'4.1':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: policz ciastka',intro2:'Bez wzorów: zamieniasz losowanie na liczenie konkretnych ciastek.',
 steps:[['Wszystkie ciastka naraz','Oba pudełka mają po 40 ciastek, a pudełko losujesz z szansą ½. Dlatego każde z 80 ciastek ma tę samą szansę $\\frac12\\cdot\\frac1{40}=\\frac1{80}$. To tak, jakby wysypać oba pudełka na stół i wziąć jedno ciastko.',''],
  ['Zawęź do tego, co wiesz','Ciastek bez czekolady jest $30+20=50$. Z pudełka 1 pochodzi 30 z nich.','P(P_1|B)=\\frac{30}{50}=\\frac35'],
  ['Kiedy ten trik działa?','Tylko gdy każde ciastko ma tę samą szansę. Gdyby pudełka miały różną liczbę ciastek, trzeba wrócić do sposobu 1.','']]},
'4.2':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: 10 000 osób',intro2:'Wyobraź sobie 10 000 konkretnych ludzi i policz, kto dostanie wynik +.',
 steps:[['Podziel ludzi','1% chorych: 100 osób. Zdrowych: 9900.',''],['Kto dostanie +?','Chorzy: 80% ze 100 = 80. Zdrowi: 30% z 9900 = 2970 (fałszywe alarmy).',''],['Wśród wszystkich +','Wyników + jest $80+2970=3050$, chorych wśród nich 80.','P(C|+)=\\frac{80}{3050}\\approx0{,}026']]},
'4.3':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: 10 000 osób',intro2:'Liczysz konkretnych ludzi zamiast prawdopodobieństw.',
 steps:[['Podziel ludzi','2% chorych: 200 osób, zdrowych 9800.',''],['Kto dostanie +?','Chorzy: test myli się u 10%, więc + ma 180. Zdrowi: myli się u 20%, więc + ma 1960.',''],['Wśród wszystkich +','','P(C|+)=\\frac{180}{180+1960}=\\frac{180}{2140}\\approx0{,}084']]},
'4.5':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: 10 000 par bliźniąt',intro2:'Policz pary bliźniąt zamiast prawdopodobieństw.',
 steps:[['Podziel pary','8% jednojajowych: 800 par. Dwujajowych: 9200 par.',''],['Ile to pary dwóch chłopców?','Jednojajowe: połowa, czyli 400. Dwujajowe: ćwierć, czyli 2300.',''],['Elvis jest w jednej z tych par','Par dwóch chłopców jest $400+2300=2700$, jednojajowych wśród nich 400.','P(J|B)=\\frac{400}{2700}=\\frac4{27}']]},
'4.6':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: trzy światy',intro2:'Wypisz wszystkie możliwe położenia auta i sprawdź, co wygrywa w każdym.',
 steps:[['Wybrałeś A. Trzy równie możliwe światy','Auto za A, za B albo za C — każdy z szansą ⅓.',''],['Świat „auto za A”','Monty otwiera B albo C. Zostając wygrywasz, zmieniając przegrywasz.',''],['Światy „auto za B” i „auto za C”','Monty MUSI otworzyć tę drugą pustą bramkę. Zmieniając, trafiasz dokładnie w auto. Zostając — przegrywasz.',''],['Podsumuj','„Zostaję” wygrywa w 1 świecie z 3, „zmieniam” w 2 z 3. (Widżet nad zadaniem pokazuje też wersję ze 100 bramkami.)','P(\\text{wygrana przy zmianie})=\\tfrac23']]},
'4.8':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: 40 000 osób (wspólny mianownik)',intro2:'Wybierasz liczbę osób tak, żeby na każdej gałęzi wychodziły całe liczby. 40 000 to dokładnie wspólny mianownik wszystkich ścieżek.',
 steps:[['Chorzy: 10% z 40 000 = 4000','Z objawem 3200: na T₁ 640 → wynik + u 608; na T₂ 2560 → + u 2560. Bez objawu 800: na T₁ 500 → + u 475; na T₂ 300 → + u 300.','608+2560+475+300=3943'],
  ['Zdrowi: 36 000','Z objawem 18 000: na T₁ 3600 → + u 720; na T₂ 14 400 → + u 7200. Bez objawu 18 000: na T₁ 11 250 → + u 2250; na T₂ 6750 → + u 3375.','720+7200+2250+3375=13\\,545'],
  ['Bayes = proste dzielenie','Wszystkich z wynikiem + jest $3943+13\\,545=17\\,488$.','P(C|+)=\\frac{3943}{17\\,488}\\approx0{,}225'],
  ['Z objawem O','Bierzesz tylko osoby z objawem: chorzy z + to $608+2560=3168$, zdrowi z + to $720+7200=7920$.','P(C|+,O)=\\frac{3168}{3168+7920}=\\frac{3168}{11\\,088}=\\frac27']]},
'4.9':{name1:'Sposób 1: wzór Bayesa',name2:'Sposób 2: milion dni',intro2:'Liczysz dni zamiast prawdopodobieństw. Milion dni, żeby wszystko wyszło w całych liczbach.',
 steps:[['Dni z pożarem: 100 000','Oba czujniki: 72 000 dni → alarm w 68 400. Tylko dym: 18 000 → 13 500. Tylko temperatura: 8000 → 4800. Żaden: 2000 → 200.','68\\,400+13\\,500+4800+200=86\\,900'],
  ['Dni bez pożaru: 900 000','Oba: 4500 → alarm w 4275. Tylko dym: 40 500 → 30 375. Tylko temperatura: 85 500 → 51 300. Żaden: 769 500 → 76 950.','4275+30\\,375+51\\,300+76\\,950=162\\,900'],
  ['Dni z alarmem','Wszystkich jest $86\\,900+162\\,900=249\\,800$, pożar był w 86 900 z nich.','P(F|A)=\\frac{86\\,900}{249\\,800}\\approx0{,}348'],
  ['Wniosek','Większość alarmów to dni bez pożaru — bo takich dni jest 9 razy więcej, a „fałszywy” alarm przy braku czujników (0,1) zdarza się bardzo często.','']]},
'6.4':{name1:'Sposób 1: całki',name2:'Sposób 2: pola trójkątów',intro2:'Gęstość to dwa trójkąty, więc F(x) to po prostu pole kawałka figury — bez całkowania.',
 steps:[['Cała figura','Dwa trójkąty o podstawie 1 i wysokości $a$: pole $2\\cdot\\frac a2=a=1$.',''],['x z [0, 1]','Zielone pole od 0 do x to cały lewy trójkąt (½) minus mały trójkąt nad przedziałem $[x,1]$ o przyprostokątnych $1-x$.','F(x)=\\tfrac12-\\tfrac{(1-x)^2}2=x-\\tfrac{x^2}2'],['x z [1, 2]','Cały lewy trójkąt plus mały trójkąt od 1 do x o przyprostokątnych $x-1$.','F(x)=\\tfrac12+\\tfrac{(x-1)^2}2']]},
'8.5':{name1:'Sposób 1: równanie na E',name2:'Sposób 2: liczba rzutów',intro2:'Rozbij wynik na „czwórki przed końcem” i ostatni rzut.',
 steps:[['Ile jest rzutów?','Rzucasz do pierwszego wyniku innego niż 4: liczba rzutów $N\\sim Geom(\\frac34)$, więc $EN=\\frac43$.',''],['Z czego składa się suma?','Wszystkie rzuty oprócz ostatniego to czwórki, a ostatni jest równomierny na {1, 2, 3} (średnio 2).','X=4(N-1)+D'],['Średnia','','EX=4\\left(\\tfrac43-1\\right)+2=\\tfrac43+2=\\tfrac{10}3']]},
'8.6':{name1:'Sposób 1: równanie na E',name2:'Sposób 2: liczba rund',intro2:'Liczba rund jest geometryczna — wystarczy ją połączyć z ostatnią rundą.',
 steps:[['Ile rund?','Gra kończy się, gdy NIE wypadną dwa orły (szansa ¾): $N\\sim Geom(\\frac34)$, $EN=\\frac43$.',''],['Orły','Każda runda przed ostatnią to dwa orły. Ostatnia to OR, RO albo RR — średnio $\\frac{1+1+0}3=\\frac23$ orła.','X=2(N-1)+D'],['Średnia','','EX=2\\cdot\\tfrac13+\\tfrac23=\\tfrac43']]},
'9.2':{name1:'Sposób 1: metoda dystrybuanty',name2:'Sposób 2: wzór na gęstość',intro2:'Gdy funkcja jest monotoniczna, możesz od razu użyć wzoru z pochodną odwrotności.',
 steps:[['Wzór','Dla $Y=2X$ odwrotność to $h(y)=\\frac y2$, $|h\'(y)|=\\frac12$.','f_Y(y)=f_X\\left(\\tfrac y2\\right)\\cdot\\tfrac12'],['(a) U(1,3)','$f_X=\\frac12$ na (1,3), więc $f_Y=\\frac14$ dla $\\frac y2\\in(1,3)$, czyli $y\\in(2,6)$.','Y\\sim\\mathcal U(2,6)'],['(b) Exp(2)','','f_Y(y)=2e^{-2\\cdot y/2}\\cdot\\tfrac12=e^{-y}\\Rightarrow Y\\sim Exp(1)']]},
'9.4':{name1:'Sposób 1: metoda dystrybuanty',name2:'Sposób 2: wzór na gęstość',intro2:'$V=L^3$ jest rosnąca, więc działa wzór z pochodną odwrotności.',
 steps:[['Odwrotność','$l=h(v)=v^{1/3}$, $h\'(v)=\\frac13v^{-2/3}$.',''],['Wzór','$f_L=\\frac1a$ na (0, a).','f_V(v)=\\frac1a\\cdot\\frac13v^{-2/3}=\\frac1{3a\\,v^{2/3}},\\quad v\\in(0,a^3)']]}
};
module.exports={alt};
