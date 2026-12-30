'use strict';
// Zadania 2.1–2.23 (skrypt RPiS AGH, rozdz. 2). Treści sparafrazowane, rozwiązania własne,
// wyniki zgodne z odpowiedziami w rozdz. 26 skryptu.
// Kroki: [tytuł, tekst ($tex$ inline), tex blokowy | '', focus (grupy data-g do podświetlenia) | '']
// Rysunek: elementy z data-step="n" pojawiają się od kroku n; data-g="..." to grupy do podświetlania.

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const at = (o) => Object.entries(o).filter(([,v])=>v!==undefined&&v!==null&&v!=='').map(([k,v])=>' '+k+'="'+esc(v)+'"').join('');
const el = (tag, o, inner) => '<'+tag+at(o)+(inner===undefined?'/>':'>'+inner+'</'+tag+'>');
const R = (x,y,w,h,c,o={}) => el('rect',{x,y,width:w,height:h,class:c,...o});
const L = (x1,y1,x2,y2,c,o={}) => el('line',{x1,y1,x2,y2,class:c,...o});
const T = (x,y,s,c='',o={}) => el('text',{x,y,class:c,...o},esc(s));
const C = (cx,cy,r,c,o={}) => el('circle',{cx,cy,r,class:c,...o});
const P = (d,c,o={}) => el('path',{d,class:c,...o});
const G = (o,inner) => el('g',o,inner);
const svg = (vb, inner, label, extra={}) => el('svg',{viewBox:vb,role:'img','aria-label':label,class:'task-svg',...extra},inner);
const fmt = n => String(+n.toFixed(2)).replace('.',',');

// Kwadratowy układ do zadań geometrycznych: [0,U]x[0,V] -> piksele
function plot({x0=55,y0=15,S=200,U=1,V=U,xl='x',yl='y',ticks=[],yticks=ticks}) {
  const X=u=>+(x0+u/U*S).toFixed(2), Y=v=>+(y0+S-v/V*S).toFixed(2);
  const poly=(pts,c,o)=>P('M'+pts.map(([u,v])=>X(u)+' '+Y(v)).join('L')+'Z',c,o);
  let axes=R(x0,y0,S,S,'frame')+T(x0+S/2,y0+S+34,xl,'axis-label center')+T(x0-36,y0+S/2,yl,'axis-label center',{transform:'rotate(-90 '+(x0-36)+' '+(y0+S/2)+')'});
  ticks.forEach(t=>axes+=T(X(t),y0+S+15,fmt(t),'tick center'));
  yticks.forEach(t=>axes+=T(x0-6,Y(t)+4,fmt(t),'tick end'));
  return {X,Y,poly,axes,map:[x0,y0,S,U,V].join(',')};
}

const tasks=[];
const add=t=>tasks.push(t);

/* ---------- A. σ-algebry i aksjomaty ---------- */
add({id:'2.1',tag:'σ-algebra',kind:'teoria',
 q:'Pokaż, że rodzina $\\Sigma=\\{\\varnothing,\\Omega,\\{1\\},\\{2,3\\}\\}$ w $\\Omega=\\{1,2,3\\}$ jest σ-algebrą.',
 idea:'Sprawdzasz po kolei trzy warunki z definicji. Zbiorów jest mało, więc da się wszystko przejrzeć ręcznie.',
 fig:svg('0 0 340 170',
   ['∅','{1}','{2,3}','Ω'].map((s,i)=>G({'data-g':'box'},R(18+i*80,62,66,40,'box')+T(51+i*80,88,s,'center big'))).join('')+
   G({'data-step':2,'data-g':'comp'},P('M51 60 C 51 20, 291 20, 291 60','arc draw',{pathLength:1})+P('M131 104 C 131 145, 211 145, 211 104','arc draw',{pathLength:1})+T(171,22,'dopełnienie ∅ ↔ Ω','small center')+T(171,160,'dopełnienie {1} ↔ {2,3}','small center'))+
   G({'data-step':3,'data-g':'union'},T(171,50,'{1} ∪ {2,3} = Ω ✓','center accent')),
   'Cztery zbiory rodziny Σ i pary dopełnień'),
 steps:[
  ['Co trzeba sprawdzić?','Definicja σ-algebry ma trzy warunki: (1) $\\Omega\\in\\Sigma$, (2) dopełnienie każdego zbioru z $\\Sigma$ też jest w $\\Sigma$, (3) suma przeliczalnie wielu zbiorów z $\\Sigma$ jest w $\\Sigma$. Gdy $\\Sigma$ ma skończenie wiele zbiorów, w ciągu $A_1,A_2,\\dots$ powtarzają się tylko te same zbiory — wystarczy sprawdzić sumy skończone.','','box'],
  ['Warunek 1 i 2: Ω i dopełnienia','$\\Omega$ jest na liście. Dopełnienia łączą się w pary: $\\varnothing\'=\\Omega$, $\\Omega\'=\\varnothing$, $\\{1\\}\'=\\{2,3\\}$, $\\{2,3\\}\'=\\{1\\}$. Każde dopełnienie wraca do rodziny.','','comp'],
  ['Warunek 3: sumy','Dołożenie $\\varnothing$ nic nie zmienia, dołożenie $\\Omega$ daje $\\Omega$. Jedyna „ciekawa” suma to $\\{1\\}\\cup\\{2,3\\}=\\Omega$ — też w rodzinie. Każda suma zostaje w $\\Sigma$.','\\{1\\}\\cup\\{2,3\\}=\\Omega\\in\\Sigma','union']
 ],
 answer:'Wszystkie trzy warunki zachodzą, więc $\\Sigma$ jest σ-algebrą.',
 trap:'Nie wystarczy sprawdzić dopełnień. Bez warunku sum rodzina $\\{\\varnothing,\\Omega,\\{1\\},\\{2\\},\\{2,3\\},\\{1,3\\}\\}$ by „przeszła”, a nie jest σ-algebrą: $\\{1\\}\\cup\\{2\\}=\\{1,2\\}$ nie należy do niej.'
});

add({id:'2.2',tag:'σ-algebra',kind:'teoria',
 q:'$\\Omega=\\{1,2,3\\}$, $\\Sigma=\\{\\varnothing,\\Omega,\\{1,2\\},\\{2,3\\}\\}$. Pokaż, że to nie jest σ-algebra, i znajdź najmniejszą σ-algebrę zawierającą $\\Sigma$.',
 idea:'Wystarczy jeden kontrprzykład. Potem dokładasz to, czego wymaga definicja, aż rodzina przestanie rosnąć.',
 fig:svg('0 0 340 190',
   C(90,95,15,'dot')+C(170,95,15,'dot')+C(250,95,15,'dot')+T(90,100,'1','center')+T(170,100,'2','center')+T(250,100,'3','center')+
   G({'data-g':'start'},el('ellipse',{cx:130,cy:95,rx:72,ry:34,class:'hull a'})+el('ellipse',{cx:210,cy:95,rx:72,ry:36,class:'hull b'})+T(108,52,'{1,2}','small')+T(214,52,'{2,3}','small'))+
   G({'data-step':1,'data-g':'bad'},C(250,95,24,'ring bad')+T(250,140,"{1,2}' = {3}",'center accent'))+
   G({'data-step':2,'data-g':'add'},C(90,95,24,'ring good')+C(170,95,24,'ring good')+T(90,140,"{2,3}' = {1}",'center small')+T(170,172,'{1,2} ∩ {2,3} = {2}','center small')),
   'Trzy punkty i dwa zbiory {1,2} oraz {2,3}'),
 steps:[
  ['Znajdź zbiór bez dopełnienia','Dopełnienie $\\{1,2\\}$ to $\\{3\\}$, a takiego zbioru nie ma w $\\Sigma$. Warunek 2 nie zachodzi, więc to nie jest σ-algebra.','\\{1,2\\}\'=\\{3\\}\\notin\\Sigma','bad'],
  ['Co musisz dołożyć?','Dopełnienia: $\\{3\\}$ i $\\{1\\}$. Do tego przekrój $\\{1,2\\}\\cap\\{2,3\\}=\\{2\\}$ — σ-algebra jest zamknięta także na przekroje (prawa de Morgana). Masz już wszystkie singletony.','','add'],
  ['Rodzina przestaje rosnąć','Skoro $\\{1\\},\\{2\\},\\{3\\}$ są w środku, to każda ich suma też. Każdy podzbiór $\\Omega$ jest sumą singletonów, więc dostajesz wszystkie $2^3=8$ podzbiorów.','\\sigma(\\Sigma)=2^{\\Omega}=\\{\\varnothing,\\{1\\},\\{2\\},\\{3\\},\\{1,2\\},\\{1,3\\},\\{2,3\\},\\Omega\\}','']
 ],
 answer:'Nie jest (brak $\\{3\\}$). Najmniejsza σ-algebra zawierająca $\\Sigma$ to $2^\\Omega$ — wszystkie 8 podzbiorów.',
 trap:'Samo dołożenie dopełnień $\\{1\\},\\{3\\}$ nie wystarcza: zapominasz o przekroju $\\{2\\}$ i sumach typu $\\{1,3\\}$.'
});

add({id:'2.3',tag:'aksjomaty',kind:'teoria',
 q:'$\\Omega=\\{0,1\\}$, $\\Sigma=2^\\Omega$. Funkcja $P$ przyjmuje wartość 1 na każdym zbiorze: $P(\\varnothing)=P(\\{0\\})=P(\\{1\\})=P(\\Omega)=1$. Pokaż, że to nie jest miara probabilistyczna.',
 idea:'$P(\\Omega)=1$ to za mało. Trzeba złamać przeliczalną (tu: skończoną) addytywność.',
 fig:svg('0 0 340 150',
   R(30,40,120,60,'box')+T(90,76,'{0}','center big')+R(190,40,120,60,'box')+T(250,76,'{1}','center big')+
   G({'data-step':1},T(90,125,'P = 1','center')+T(250,125,'P = 1','center'))+
   G({'data-step':2,'data-g':'sum'},T(170,25,'rozłączne, suma = Ω','center small')+T(170,145,'1 + 1 = 2 ≠ 1 = P(Ω)','center accent')),
   'Dwa rozłączne zbiory {0} i {1}'),
 steps:[
  ['Weź dwa rozłączne zbiory','$\\{0\\}$ i $\\{1\\}$ nie mają wspólnych elementów, a ich suma to $\\Omega$.','',''],
  ['Policz z addytywności','Gdyby $P$ była miarą, musiałoby być $P(\\Omega)=P(\\{0\\})+P(\\{1\\})=1+1=2$. Tymczasem $P(\\Omega)=1$. Sprzeczność.','P(\\{0\\}\\cup\\{1\\})=1\\ne 2=P(\\{0\\})+P(\\{1\\})','sum'],
  ['Druga droga','Z aksjomatów wynika $P(\\varnothing)=0$ (Tw. 2.3). Tu $P(\\varnothing)=1$ — to też dyskwalifikuje $P$.','','']
 ],
 answer:'$P$ łamie addytywność ($1\\ne 2$) i warunek $P(\\varnothing)=0$, więc nie jest miarą probabilistyczną.',
 trap:'„Wartości są w $[0,1]$ i $P(\\Omega)=1$, więc jest OK” — nie. Kluczowa jest addytywność.'
});

/* ---------- B. Prawdopodobieństwo klasyczne ---------- */
const letters=['a','a','k','s','s','t','t','t','y','y'];
add({id:'2.4',tag:'klasyczne',kind:'liczenie',
 q:'Z dziesięciu kartoników z literami a, a, k, s, s, t, t, t, y, y losujemy po jednym bez zwracania i układamy w kolejności losowania. Jaka jest szansa, że powstanie słowo: (a) TATA (losujemy 4 kartoniki), (b) STATYSTYK (9 kartoników), (c) STATYSTYKA (wszystkie 10)?',
 idea:'Ponumeruj identyczne kartoniki — wtedy wszystkie ciągi są równie prawdopodobne. Najprościej mnożyć szanse „po kolei”: ile pasujących kartoników zostało / ile wszystkich zostało.',
 fig:svg('0 0 360 170',
   letters.map((s,i)=>G({'data-g':'tile t-'+s},R(12+i*34,20,28,34,'tile')+T(26+i*34,43,s.toUpperCase(),'center big'))).join('')+
   G({'data-step':2,'data-g':'tata'},['T','A','T','A'].map((s,i)=>R(70+i*56,90,44,44,'slot')+T(92+i*56,118,s,'center big')+T(92+i*56,155,['3/10','2/9','2/8','1/7'][i],'center small')).join(''))+
   G({'data-g':'sim','class':'sim-draw'},''),
   'Dziesięć kartoników z literami'),
 steps:[
  ['Ustal przestrzeń','Ponumeruj powtórzone litery: $t_1,t_2,t_3$, $a_1,a_2$ itd. Wynik losowania 4 kartoników to ciąg 4 różnych kartoników: $|\\Omega|=10\\cdot9\\cdot8\\cdot7=5040$. Wszystkie ciągi są równie prawdopodobne.','','tile'],
  ['TATA: mnożenie krok po kroku','Pierwsza litera T: 3 z 10 kartoników. Potem A: 2 z 9. Potem T: zostały 2 z 8. Na koniec A: 1 z 7. Mnożysz, bo każdy kolejny krok liczysz już „po” poprzednim.','P(\\text{TATA})=\\frac{3}{10}\\cdot\\frac29\\cdot\\frac28\\cdot\\frac17=\\frac{12}{5040}=\\frac1{420}','tata'],
  ['STATYSTYK: to samo, dłużej','Litery S T A T Y S T Y K. Liczniki: S 2, T 3, A 2, T 2, Y 2, S 1, T 1, Y 1, K 1 (iloczyn 48). Mianowniki: $10\\cdot9\\cdots2=10!$.','P(\\text{STATYSTYK})=\\frac{2\\cdot3\\cdot2\\cdot2\\cdot2\\cdot1\\cdot1\\cdot1\\cdot1}{10\\cdot9\\cdot8\\cdot7\\cdot6\\cdot5\\cdot4\\cdot3\\cdot2}=\\frac{48}{3\\,628\\,800}=\\frac1{75\\,600}',''],
  ['STATYSTYKA: ostatnia litera jest wymuszona','Po wylosowaniu STATYSTYK został jeden kartonik — „a”. Dziesiąty krok ma szansę $1/1$, więc wynik się nie zmienia. Sprawdzenie innym sposobem: różnych ułożeń 10 liter jest $\\frac{10!}{2!\\,1!\\,2!\\,3!\\,2!}=75\\,600$ i każde jest równie prawdopodobne.','P(\\text{STATYSTYKA})=\\frac{1}{75\\,600}','']
 ],
 answer:'(a) $\\frac1{420}\\approx0{,}24\\%$, (b) i (c) $\\frac{1}{75\\,600}$.',
 value:1/420, valueLabel:'TATA',
 trap:'Nie dziel przez „liczbę słów”. Słowa z liter nie są równie prawdopodobne — dopiero ponumerowane kartoniki są.',
 sim:{type:'letters',label:'Losuj kartoniki',exact:1/420}
});

add({id:'2.5',tag:'klasyczne',kind:'liczenie',
 q:'Odcinek długości 10 dzielimy losowo na 3 części o długościach całkowitych. Jaka jest szansa, że z tych części zbudujesz trójkąt?',
 idea:'Wypisz wszystkie podziały $(a,b,c)$ — wychodzi trójkątna tabelka. Trójkąt powstaje, gdy każdy kawałek jest krótszy niż połowa całości.',
 fig:(()=>{let s='';const x0=62,yb=212,c=22;
   for(let a=1;a<=8;a++)for(let b=1;b<=9-a;b++){const cc=10-a-b,good=a<5&&b<5&&cc<5;
     s+=G({'data-g':'cell'+(good?' good':'')},R(x0+(a-1)*c,yb-b*c,c-2,c-2,'cell'+(good?' cell-good':''),{'data-good':good?1:undefined})+T(x0+(a-1)*c+10,yb-b*c+14,String(cc),'tiny center'));}
   for(let a=1;a<=8;a++)s+=T(x0+(a-1)*c+10,yb+14,String(a),'tick center');
   for(let b=1;b<=8;b++)s+=T(x0-8,yb-b*c+14,String(b),'tick end');
   s+=T(x0+88,yb+32,'a — pierwszy kawałek','axis-label center')+T(30,110,'b','axis-label center');
   s+=G({'data-step':3,'data-g':'good'},T(290,60,'6 z 36','big accent center')+T(290,80,'liczba w kratce = c','tiny center'));
   return svg('0 0 340 250',s,'Tabela wszystkich podziałów 10 = a + b + c');})(),
 steps:[
  ['Ile jest podziałów?','Podział to trójka $(a,b,c)$ liczb całkowitych $\\ge1$ z $a+b+c=10$. W tabelce wybierasz $a$ i $b$, a $c=10-a-b$ jest wymuszone (liczba w kratce). Kratek jest 36. Szybciej: 10 = dziewięć „przerw” między jednostkami, wybierasz 2 miejsca cięcia.','|\\Omega|=\\binom92=36','cell'],
  ['Kiedy powstaje trójkąt?','Nierówność trójkąta: $a<b+c$. Skoro $b+c=10-a$, to $a<10-a$, czyli $a<5$. Tak samo $b<5$ i $c<5$. Każdy kawałek ma najwyżej 4.','a,b,c\\le4,\\quad a+b+c=10',''],
  ['Policz dobre kratki','Kawałki $\\le4$ sumujące się do 10 to tylko układy $\\{4,4,2\\}$ i $\\{4,3,3\\}$, każdy w 3 kolejnościach. Razem 6 kratek.','P=\\frac{6}{36}=\\frac16','good']
 ],
 answer:'$\\frac16\\approx16{,}7\\%$', value:1/6,
 trap:'Kawałek równy 5 nie daje trójkąta (trójkąt „spłaszczony”): $5<5$ jest fałszem.',
 sim:{type:'cells',label:'Losuj podział',exact:1/6}
});

add({id:'2.6',tag:'klasyczne',kind:'liczenie',
 q:'Drewniany sześcian pomalowano z zewnątrz na czarno i pocięto 9 płaszczyznami (po 3 w każdym kierunku) na 64 jednakowe kostki. Losujemy kostkę. Jaka jest szansa, że ma: (1) wszystkie ściany jasne, (2) dokładnie 2 czarne ściany, (3) dokładnie 1 czarną ścianę?',
 idea:'Kostka ma tyle czarnych ścian, ile jej współrzędnych leży „na brzegu” (na pozycji 1 lub 4).',
 fig:(()=>{let s='';for(let l=0;l<4;l++){const ox=14+l*82,oy=46;s+=T(ox+29,oy-10,'warstwa '+(l+1),'tiny center');
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){const n=[i,j,l].filter(v=>v===0||v===3).length;
     s+=G({'data-g':'c'+n},R(ox+i*15,oy+j*15,14,14,'cube f'+n));}}
   s+=[0,1,2,3].map(n=>G({'data-g':'c'+n},R(30+n*80,140,14,14,'cube f'+n)+T(50+n*80,152,n+' czarne','tiny'))).join('');
   s+=G({'data-step':5},T(170,190,'8 + 24 + 24 + 8 = 64 ✓','center accent'));
   return svg('0 0 340 200',s,'Cztery warstwy kostek 4 na 4 pokolorowane według liczby czarnych ścian');})(),
 steps:[
  ['Skąd 64?','3 cięcia w każdym kierunku dzielą krawędź na 4 części: $4^3=64$ kostki. Każda kostka ma współrzędne $(i,j,l)\\in\\{1,2,3,4\\}^3$.','|\\Omega|=64',''],
  ['Ile czarnych ścian?','Ściana kostki jest czarna, gdy leży na zewnętrznej ścianie dużego sześcianu — czyli gdy któraś współrzędna to 1 albo 4. Liczba czarnych ścian = liczba „brzegowych” współrzędnych.','',''],
  ['(1) Wszystkie jasne: środek','Każda współrzędna w $\\{2,3\\}$: $2\\cdot2\\cdot2=8$ kostek.','P_1=\\frac{8}{64}=\\frac18','c0'],
  ['(2) Dwie czarne: krawędzie bez narożników','Wybierasz, które 2 współrzędne są brzegowe ($\\binom32=3$ sposoby), każda na 2 sposoby (1 lub 4), a trzecia środkowa (2 sposoby): $3\\cdot2\\cdot2\\cdot2=24$. Inaczej: 12 krawędzi po 2 kostki.','P_2=\\frac{24}{64}=\\frac38','c2'],
  ['(3) Jedna czarna: środki ścian','Jedna współrzędna brzegowa (3·2 sposoby), dwie środkowe ($2\\cdot2$): $24$. Inaczej: 6 ścian po 4 kostki. Kontrola: $8+24+24+8$ narożników $=64$.','P_3=\\frac{24}{64}=\\frac38','c1']
 ],
 answer:'(1) $\\frac18$, (2) $\\frac38$, (3) $\\frac38$.', value:1/8, valueLabel:'(1)',
 trap:'Narożniki mają 3 czarne ściany — nie wliczaj ich do „dwóch”.'
});

const bday=n=>{let p=1;for(let i=0;i<n;i++)p*=(365-i)/365;return 1-p;};
add({id:'2.7',tag:'klasyczne',kind:'liczenie',
 q:'Ile osób musi być w pokoju, żeby szansa, że co najmniej dwie mają urodziny tego samego dnia, wynosiła co najmniej 1/2? (365 dni, każdy dzień równie prawdopodobny.)',
 idea:'„Co najmniej dwie” to dużo przypadków. Policz dopełnienie: „wszyscy mają różne dni”.',
 fig:'<div class="bday" data-widget="bday"><svg viewBox="0 0 340 220" class="task-svg" role="img" aria-label="Wykres szansy wspólnych urodzin od liczby osób"><g class="bday-plot"></g></svg><label class="widget-row">Liczba osób <output class="bday-n">23</output><input type="range" min="1" max="70" value="23" class="bday-range"></label><p class="widget-out bday-out"></p></div>',
 steps:[
  ['Przestrzeń','Każda z $n$ osób ma jeden z 365 dni: $|\\Omega|=365^n$ ciągów, wszystkie równie prawdopodobne.','',''],
  ['Dopełnienie: wszyscy różni','Pierwsza osoba: 365 dni, druga: 364 (inny niż pierwsza), trzecia: 363 … $n$-ta: $365-n+1$.','P(\\text{wszyscy różni})=\\frac{365\\cdot364\\cdots(365-n+1)}{365^n}',''],
  ['Zdarzenie, o które pytają','Odejmij od 1.','p_n=1-\\frac{365\\cdot364\\cdots(365-n+1)}{365^n}',''],
  ['Szukaj progu','$p_{22}\\approx'+bday(22).toFixed(4).replace('.',',')+'<\\tfrac12$, ale $p_{23}\\approx'+bday(23).toFixed(4).replace('.',',')+'\\ge\\tfrac12$. Przesuń suwak i sprawdź sam.','n_{\\min}=23','']
 ],
 answer:'23 osoby.', value:23, valueLabel:'n',
 trap:'Intuicja „365/2 ≈ 183” myli się: liczy się liczba par osób, a par jest $\\binom{23}2=253$.'
});

add({id:'2.8',tag:'klasyczne',kind:'model',
 q:'Grasz 3 sety tenisa, na zmianę z dwoma rywalami. Wygrywasz nagrodę, jeśli wygrasz 2 sety z rzędu. Rywal L jest lepszy, G gorszy: szansa wygrania seta z L to $p$, z G to $q$, $p<q$. Który układ wybrać: L–G–L czy G–L–G?',
 idea:'„Dwa z rzędu” z trzech setów oznacza, że środkowy set trzeba wygrać zawsze.',
 fig:'<div class="tennis" data-widget="tennis"><svg viewBox="0 0 340 170" class="task-svg" role="img" aria-label="Porównanie układów LGL i GLG"><g class="tennis-plot"></g></svg><label class="widget-row">p (z lepszym L) <output class="tp">0,3</output><input type="range" min="0.05" max="0.95" step="0.05" value="0.3" class="t-p"></label><label class="widget-row">q (z gorszym G) <output class="tq">0,7</output><input type="range" min="0.05" max="0.95" step="0.05" value="0.7" class="t-q"></label><p class="widget-out tennis-out"></p></div>',
 steps:[
  ['Jakie wyniki dają nagrodę?','Wygrane sety oznacz W, przegrane P. Dwa z rzędu: WW? (sety 1 i 2) albo PWW (przegrany 1., wygrane 2. i 3.). Uwaga: WPW nie daje nagrody! Te dwa zdarzenia są rozłączne, więc dodajesz. Sety traktujemy jako niezależne.','',''],
  ['Układ L–G–L','WW?: $p\\cdot q$. PWW: $(1-p)\\cdot q\\cdot p$.','P_{LGL}=pq+(1-p)qp=pq(2-p)',''],
  ['Układ G–L–G','WW?: $q\\cdot p$. PWW: $(1-q)\\cdot p\\cdot q$.','P_{GLG}=qp+(1-q)pq=pq(2-q)',''],
  ['Porównaj','Wspólny czynnik $pq$. Zostaje $2-p$ kontra $2-q$. Skoro $p<q$, to $2-p>2-q$.','P_{LGL}-P_{GLG}=pq(q-p)>0','']
 ],
 answer:'L–G–L (dwa razy z lepszym!). Środkowy set jest obowiązkowy, więc lepiej mieć w nim słabszego rywala.',
 choice:['L–G–L','G–L–G'], correct:0,
 trap:'Intuicja „więcej meczów ze słabszym” prowadzi do G–L–G — i to jest błąd.'
});

/* ---------- C. Geometryczne ---------- */
{const p=plot({x0:70,y0:15,S:200,U:8,ticks:[0,4,8],xl:'x',yl:'y'});
 const cx=p.X(4),cy=p.Y(4),r=p.X(5)-p.X(4);
 add({id:'2.9',tag:'geometryczne 2D',kind:'pole',
 q:'Losujemy punkt z kwadratu $\\max\\{|x|,|y|\\}<4$. Jaka jest szansa, że leży na zewnątrz okręgu $x^2+y^2=1$?',
 idea:'Prawdopodobieństwo geometryczne: pole zdarzenia / pole całości.',
 fig:svg('0 0 340 260',R(p.X(0),p.Y(8),200,200,'region-all',{'data-step':1})+G({'data-step':2,'data-g':'circle'},C(cx,cy,r,'region-bad'))+
   T(p.X(0)-6,p.Y(0)+4,'−4','tick end')+T(p.X(8)+0,p.Y(0)+15,'4','tick center')+T(p.X(0),p.Y(0)+15,'−4','tick center')+T(p.X(0)-6,p.Y(8)+4,'4','tick end')+
   R(p.X(0),p.Y(8),200,200,'frame')+G({'class':'sim-dots'},'')+G({'data-step':3},T(cx,cy-r-6,'pole π','tiny center accent')),
   'Kwadrat o boku 8 z małym kołem o promieniu 1 w środku',{'data-map':'70,15,200,8,8'}),
 steps:[
  ['Ω i jego pole','$\\max\\{|x|,|y|\\}<4$ to kwadrat $(-4,4)\\times(-4,4)$, bok 8.','|\\Omega|=8^2=64',''],
  ['Zdarzenie przeciwne','„Wewnątrz okręgu” to koło o promieniu 1, pole $\\pi$. Łatwiej policzyć je i odjąć.','|A\'|=\\pi','circle'],
  ['Wynik','','P(A)=1-\\frac{\\pi}{64}\\approx0{,}951','']
 ],
 answer:'$1-\\frac{\\pi}{64}\\approx0{,}951$', value:1-Math.PI/64,
 trap:'Kwadrat $\\max\\{|x|,|y|\\}<4$ ma bok 8, nie 4.',
 sim:{type:'geo',fn:'2.9',label:'Rzucaj punkty',exact:1-Math.PI/64}
 });}

add({id:'2.10',tag:'geometryczne 1D',kind:'długość',
 q:'Drut długości 20 cm zginamy pod kątem prostym w losowym punkcie, a potem w dwóch kolejnych miejscach tak, by powstała prostokątna ramka o obwodzie 20 cm. Jaka jest szansa, że pole prostokąta nie przekroczy 21 cm²?',
 idea:'Pierwsze zgięcie wyznacza długość boku. Nierówność kwadratowa mówi, które boki są dobre; potem mierzysz długość dobrych kawałków drutu.',
 fig:(()=>{const X=x=>20+x*14;let s=L(X(0),40,X(20),40,'wire')+[0,3,7,10,13,17,20].map(v=>T(X(v),62,String(v),'tick center')).join('')+T(170,20,'punkt zgięcia x na drucie [0, 20]','tiny center');
   s+=G({'data-step':4,'data-g':'good'},[[0,3],[7,13],[17,20]].map(([a,b])=>L(X(a),40,X(b),40,'wire-good')).join('')+T(170,80,'dobre: 3 + 6 + 3 = 12 cm z 20','center accent'));
   const ax=a=>40+a*25, ay=v=>235-v*4;let par='';for(let a=0;a<=10;a+=0.25)par+=(a?'L':'M')+ax(a)+' '+ay(a*(10-a));
   s+=G({'data-step':2},L(ax(0),235,ax(10),235,'axis')+P(par,'curve')+T(ax(5),ay(25)-5,'pole a(10 − a)','tiny center')+[0,3,5,7,10].map(v=>T(ax(v),249,String(v),'tick center')).join(''));
   s+=G({'data-step':3,'data-g':'line21'},L(ax(0),ay(21),ax(10),ay(21),'limit')+T(ax(10)+4,ay(21)+4,'21','tick')+L(ax(3),ay(21),ax(3),235,'guide')+L(ax(7),ay(21),ax(7),235,'guide'));
   s+=G({'class':'sim-dots'},'');
   return svg('0 0 340 255',s,'Drut z zaznaczonymi dobrymi miejscami zgięcia i wykres pola prostokąta');})(),
 steps:[
  ['Co losujemy?','Punkt zgięcia $x$ — równomiernie na drucie $[0,20]$. Kawałek od bliższego końca do zgięcia to bok $a=\\min(x,20-x)\\in[0,10]$. Obwód 20 daje drugi bok $10-a$.','',''],
  ['Pole jako funkcja boku','','S(a)=a(10-a)',''],
  ['Kiedy pole ≤ 21?','$a(10-a)\\le21 \\iff a^2-10a+21\\ge0 \\iff (a-3)(a-7)\\ge0$, czyli $a\\le3$ lub $a\\ge7$.','','line21'],
  ['Przenieś na drut','$a=x$ dla $x\\le10$ oraz $a=20-x$ dla $x>10$. Dobre $x$: $[0,3]\\cup[7,13]\\cup[17,20]$, łączna długość $3+6+3=12$.','P=\\frac{12}{20}=\\frac35','good']
 ],
 answer:'$\\frac35=60\\%$', value:0.6,
 trap:'Nie zapomnij o środkowym kawałku $[7,13]$ — punkt blisko środka daje „spłaszczony” prostokąt o małym polu.',
 sim:{type:'geo',fn:'2.10',label:'Zginaj losowo',exact:0.6}
});

add({id:'2.11',tag:'geometryczne 1D',kind:'długość',
 q:'Płaszczyznę podzielono równoległymi prostymi odległymi o $2a$. Rzucamy monetę o promieniu $r<a$. Jaka jest szansa, że moneta nie przetnie żadnej prostej?',
 idea:'Liczy się tylko odległość środka monety od najbliższej prostej.',
 fig:'<div data-widget="strips"><svg viewBox="0 0 340 220" class="task-svg" role="img" aria-label="Pasy i monety"><g class="strips-plot"></g><g class="sim-dots"></g></svg><label class="widget-row">r / a <output class="s-r">0,4</output><input type="range" min="0.05" max="0.95" step="0.05" value="0.4" class="s-range"></label></div>',
 steps:[
  ['Co jest losowe?','Położenie wzdłuż prostych nie ma znaczenia. Liczy się odległość $d$ środka monety od najbliższej prostej. Z symetrii pasa $d$ jest równomierna na $[0,a]$.','d\\sim\\mathcal U[0,a]',''],
  ['Kiedy nie przecina?','Moneta dotyka prostej, gdy $d\\le r$. Bezpiecznie jest dla $d\\in(r,a]$ — na rysunku zielony pas.','',''],
  ['Wynik','Długość dobrego kawałka przez długość całego.','P=\\frac{a-r}{a}=1-\\frac ra','']
 ],
 answer:'$1-\\frac ra$', value:null,
 trap:'Odległość między prostymi to $2a$, ale $d$ zmienia się tylko od 0 do $a$ (do najbliższej prostej).',
 sim:{type:'geo',fn:'2.11',label:'Rzucaj monety'}
});

{const l=0.7,ax=250,aw=190,ay=190,ah=140;let sinp='';for(let t=0;t<=Math.PI+1e-9;t+=Math.PI/40)sinp+=(t?'L':'M')+(ax+t/Math.PI*aw).toFixed(1)+' '+(ay-l*Math.sin(t)*ah).toFixed(1);
 add({id:'2.12',tag:'geometryczne 2D',kind:'igła Buffona',
 q:'Na płaszczyznę z prostymi jak w 2.11 (odstęp $2a$) rzucamy odcinek („igłę”) długości $2l<2a$. Jaka jest szansa, że przetnie którąś prostą?',
 idea:'Igłę opisują dwie liczby: odległość środka od prostej i kąt. To punkt w prostokącie — znów pole.',
 fig:svg('0 0 460 225',L(10,30,230,30,'line')+L(10,110,230,110,'line')+L(10,190,230,190,'line')+T(120,18,'proste co 2a','tiny center')+
   G({'class':'sim-needles'},'')+
   G({'data-step':1},R(ax,ay-ah,aw,ah,'region-all')+R(ax,ay-ah,aw,ah,'frame')+T(ax+aw/2,ay+30,'kąt θ ∈ [0, π]','axis-label center')+T(ax-8,ay-ah+4,'a','tick end')+T(ax-8,ay+4,'0','tick end')+T(ax+aw,ay+15,'π','tick center')+T(ax,ay+15,'0','tick center')+T(ax-26,ay-ah/2,'d','axis-label center'))+
   G({'data-step':2,'data-g':'curve'},P(sinp+'L'+(ax+aw)+' '+ay+'L'+ax+' '+ay+'Z','region-good')+P(sinp,'curve')+T(ax+aw/2,ay-l*ah-6,'d = l·sin θ','tiny center'))+
   G({'class':'sim-dots'},''),
   'Lewo: proste i igły. Prawo: prostokąt kąt na odległość z obszarem pod sinusoidą',{'data-map':ax+','+(ay-ah)+','+aw+','+Math.PI+','+1}),
 steps:[
  ['Dwie losowe liczby','$d\\in[0,a]$ — odległość środka igły od najbliższej prostej; $\\theta\\in[0,\\pi)$ — kąt między igłą a prostymi. Obie równomierne i niezależne, więc $(\\theta,d)$ to losowy punkt prostokąta o polu $\\pi a$.','',''],
  ['Kiedy igła sięga prostej?','Połówka igły ma „wysokość” (rzut prostopadły do prostych) $l\\sin\\theta$. Igła przecina prostą, gdy $d\\le l\\sin\\theta$ — obszar pod sinusoidą.','A=\\{(\\theta,d):\\ d\\le l\\sin\\theta\\}','curve'],
  ['Pole pod sinusoidą','','|A|=\\int_0^{\\pi} l\\sin\\theta\\,d\\theta=l\\big[-\\cos\\theta\\big]_0^{\\pi}=2l','curve'],
  ['Wynik','','P=\\frac{2l}{\\pi a}','']
 ],
 answer:'$\\frac{2l}{\\pi a}$ (dla $l=0{,}7a$: $\\approx0{,}446$)', value:null,
 trap:'Warunek $l<a$ jest ważny: dzięki niemu igła przetnie najwyżej jedną prostą, a $l\\sin\\theta$ nie wychodzi ponad $a$.',
 sim:{type:'geo',fn:'2.12',label:'Rzucaj igły',exact:1.4/Math.PI}
 });}

{const p=plot({x0:60,y0:15,S:200,U:1,xl:'chwila 1. sygnału',yl:'chwila 2. sygnału'});
 add({id:'2.13',tag:'kwadrat czasu',kind:'pole',
 q:'W losowych chwilach z $[0,T]$ (niezależnie) przychodzą dwa sygnały. Odbiornik psuje się, gdy odstęp między nimi jest mniejszy niż $\\theta<T$. Jaka jest szansa awarii?',
 idea:'Dwie losowe chwile = losowy punkt kwadratu $T\\times T$. Warunek $|x-y|<\\theta$ to pas wzdłuż przekątnej.',
 fig:'<div data-widget="band"><svg viewBox="0 0 300 260" class="task-svg" role="img" aria-label="Kwadrat T na T z pasem wokół przekątnej" data-map="'+p.map+'">'+p.axes+T(p.X(0),p.Y(0)+15,'0','tick center')+T(p.X(1),p.Y(0)+15,'T','tick center')+T(p.X(0)-6,p.Y(1)+4,'T','tick end')+
   G({'data-step':2,'data-g':'band'},P('','region-good band-poly'))+G({'data-step':3,'data-g':'tri'},P('','region-bad band-tri'))+R(60,15,200,200,'frame')+'<g class="sim-dots"></g></svg>'+
   '<label class="widget-row">θ / T <output class="b-t">0,25</output><input type="range" min="0.05" max="0.95" step="0.05" value="0.25" class="b-range"></label></div>',
 steps:[
  ['Model','$x$ — chwila pierwszego sygnału, $y$ — drugiego. Para $(x,y)$ jest równomierna w kwadracie $[0,T]^2$ o polu $T^2$.','',''],
  ['Zdarzenie','Awaria: $|x-y|<\\theta$ — pas szerokości $\\theta$ wokół przekątnej.','A=\\{|x-y|<\\theta\\}','band'],
  ['Policz dopełnienie','Poza pasem zostają dwa trójkąty prostokątne o przyprostokątnych $T-\\theta$. Razem tworzą kwadrat o boku $T-\\theta$.','|A\'|=2\\cdot\\tfrac12(T-\\theta)^2=(T-\\theta)^2','tri'],
  ['Wynik','','P(A)=1-\\frac{(T-\\theta)^2}{T^2}=1-\\left(1-\\frac{\\theta}{T}\\right)^2','']
 ],
 answer:'$1-\\left(1-\\frac\\theta T\\right)^2$', value:null,
 trap:'Pas ma pole $T^2-(T-\\theta)^2$, a nie $2\\theta T$ — rogi pasa są ucięte.',
 sim:{type:'geo',fn:'2.13',label:'Losuj pary chwil'}
 });}

function timeSquare(id,U,ticks,lo,hi,xl,yl,triA,triB){
 // dobre: x - y < hi  oraz  y - x < lo
 const p=plot({x0:60,y0:15,S:200,U,ticks,xl,yl});
 return {p,svg:svg('0 0 300 260',p.axes+
  G({'data-step':3,'data-g':'band'},p.poly([[0,0],[hi,0],[U,U-hi],[U,U],[U-lo,U],[0,lo]],'region-good'))+
  G({'data-step':4,'data-g':'tri'},p.poly([[hi,0],[U,0],[U,U-hi]],'region-bad')+p.poly([[0,lo],[0,U],[U-lo,U]],'region-bad')+
    T(p.X((hi+2*U)/3),p.Y((U-hi)/3)+4,triA,'tiny center')+T(p.X((U-lo)/3),p.Y((2*U+lo)/3)+4,triB,'tiny center'))+
  R(60,15,200,200,'frame')+G({'class':'sim-dots'},''),'Kwadrat czasów z pasem spotkania',{'data-map':p.map})};
}
{const f=timeSquare('2.14',15,[0,3,13,15],2,3,'t₁ — odjazd z A [min]','t₂ — odjazd z B [min]','72','84,5');
 add({id:'2.14',tag:'kwadrat czasu',kind:'pole',
 q:'Jednotorowy odcinek A–B. Pociąg z A rusza w chwili $t_1$ i jedzie 3 min, pociąg z B rusza w $t_2$ i jedzie 2 min. Chwile są niezależne i równomierne w oknie 15 min. Jaka jest szansa, że jeden pociąg będzie musiał czekać na drugi?',
 idea:'Pociąg zajmuje tor przez przedział czasu. Czekanie = przedziały zachodzą na siebie.',
 fig:f.svg,
 steps:[
  ['Kiedy tor jest zajęty?','Pociąg z A: $[t_1,t_1+3]$. Pociąg z B: $[t_2,t_2+2]$.','',''],
  ['Kiedy ktoś czeka?','Gdy przedziały się nakładają: $t_1<t_2+2$ i $t_2<t_1+3$, czyli $-2<t_1-t_2<3$.','',''],
  ['Kwadrat 15×15','$(t_1,t_2)$ równomiernie w kwadracie o polu $225$. Zdarzenie to pas między prostymi $t_1-t_2=3$ i $t_2-t_1=2$.','','band'],
  ['Odejmij trójkąty','Dolny trójkąt ($t_1-t_2\\ge3$): przyprostokątne 12, pole 72. Górny ($t_2-t_1\\ge2$): przyprostokątne 13, pole 84,5.','|A|=225-72-84{,}5=68{,}5','tri'],
  ['Wynik','','P=\\frac{68{,}5}{225}=\\frac{137}{450}\\approx0{,}304','']
 ],
 answer:'$\\frac{137}{450}\\approx0{,}304$', value:137/450,
 trap:'Pas nie jest symetryczny: pociągi jadą 3 i 2 minuty, więc trójkąty są różne.',
 sim:{type:'geo',fn:'2.14',label:'Losuj odjazdy',exact:137/450}
 });}
{const f=timeSquare('2.15',30,[0,10,20,30],10,5,'t₁ — start z A [min po 8:15]','t₂ — start z B','312,5','200');
 add({id:'2.15',tag:'kwadrat czasu',kind:'pole',
 q:'Dwaj rowerzyści jadą tą samą drogą w przeciwne strony; z A do B cały czas pod górę. Pierwszy rusza z A w chwili $t_1$, drugi z B w chwili $t_2$; obie chwile niezależne i równomierne w $[8{:}15,\\,8{:}45]$. Pod górę jedzie się 10 min, z góry 5 min. Jaka jest szansa, że się spotkają?',
 idea:'Jak w 2.14: spotkają się, gdy obaj są na drodze w tym samym czasie.',
 fig:f.svg,
 steps:[
  ['Kto jak długo jedzie?','Pierwszy (A→B, pod górę): $[t_1,t_1+10]$. Drugi (B→A, z góry): $[t_2,t_2+5]$. Czas liczymy w minutach od 8:15, oba $t$ w $[0,30]$.','',''],
  ['Warunek spotkania','Jadą naprzeciw siebie, więc spotkają się, gdy przedziały się nakładają: $t_1\\le t_2+5$ i $t_2\\le t_1+10$.','-10\\le t_1-t_2\\le5',''],
  ['Kwadrat 30×30','Pole $900$. Zdarzenie to pas wokół przekątnej.','','band'],
  ['Trójkąty poza pasem','$t_1-t_2>5$: przyprostokątne 25, pole 312,5. $t_2-t_1>10$: przyprostokątne 20, pole 200.','|A|=900-312{,}5-200=387{,}5','tri'],
  ['Wynik','','P=\\frac{387{,}5}{900}=\\frac{31}{72}\\approx0{,}431','']
 ],
 answer:'$\\frac{31}{72}\\approx0{,}431$', value:31/72,
 trap:'Kto wolniej jedzie, dłużej „zajmuje” drogę — 10 min dla jadącego pod górę, nie dla obu.',
 sim:{type:'geo',fn:'2.15',label:'Losuj starty',exact:31/72}
 });}

{const p=plot({x0:60,y0:15,S:200,U:10,ticks:[0,5,10],xl:'X — pierwsze cięcie',yl:'Y — drugie cięcie'});
 add({id:'2.16',tag:'geometryczne 2D',kind:'pole',
 q:'Odcinek długości 10 dzielimy losowo (dwa niezależne, równomierne punkty cięcia) na 3 części. Jaka jest szansa, że da się z nich złożyć trójkąt?',
 idea:'Ciągła wersja zadania 2.5. Warunek „każda część < 5” rysujesz w kwadracie punktów cięcia.',
 fig:svg('0 0 300 260',p.axes+G({'data-step':2,'data-g':'tri'},p.poly([[0,5],[5,5],[5,10]],'region-good')+p.poly([[5,0],[5,5],[10,5]],'region-good'))+
   G({'data-step':3},L(p.X(0),p.Y(0),p.X(10),p.Y(10),'guide')+L(p.X(5),p.Y(0),p.X(5),p.Y(10),'guide')+L(p.X(0),p.Y(5),p.X(10),p.Y(5),'guide'))+R(60,15,200,200,'frame')+G({'class':'sim-dots'},''),
   'Kwadrat 10 na 10 z dwoma trójkątami dobrych cięć',{'data-map':p.map}),
 steps:[
  ['Model','Punkty cięcia $X,Y$ są niezależne i równomierne na $[0,10]$: punkt kwadratu $10\\times10$ (pole 100).','',''],
  ['Warunek trójkąta','Każda część krótsza niż połowa: $<5$. Dla $X<Y$ części to $X$, $Y-X$, $10-Y$: musi być $X<5$, $Y>5$, $Y-X<5$. To trójkąt o wierzchołkach $(0,5),(5,5),(5,10)$. Dla $Y<X$ — symetryczny.','','tri'],
  ['Pola','Każdy trójkąt ma przyprostokątne 5: pole $12{,}5$. Razem $25$ — dokładnie 1/4 kwadratu (siatka dzieli go na 8 równych trójkątów, dobre są 2).','P=\\frac{25}{100}=\\frac14','']
 ],
 answer:'$\\frac14$', value:0.25,
 trap:'Porównaj z 2.5: tam wyszło $\\frac16$, bo podziałów całkowitych jest skończenie wiele, a „brzegowe” (z kawałkiem 5) psują wynik.',
 sim:{type:'geo',fn:'2.16',label:'Tnij losowo',exact:0.25}
 });}

{const p=plot({x0:255,y0:15,S:190,U:1,xl:'φ₂ (ułamek obwodu)',yl:'φ₃'});
 add({id:'2.17',tag:'geometryczne 2D',kind:'pole',
 q:'Na okręgu wybieramy losowo 3 punkty. Jaka jest szansa, że wyznaczają trójkąt ostrokątny?',
 idea:'Kąt wpisany to połowa łuku. Trójkąt jest ostrokątny ⇔ każdy z trzech łuków jest krótszy niż pół okręgu. Rozetnij okrąg w pierwszym punkcie — dostajesz 2.16.',
 fig:svg('0 0 470 250',C(110,120,85,'circle-out')+G({'class':'sim-tri'},'')+
   p.axes+G({'data-step':3,'data-g':'tri'},p.poly([[0,.5],[.5,.5],[.5,1]],'region-good')+p.poly([[.5,0],[.5,.5],[1,.5]],'region-good'))+R(255,15,190,190,'frame')+G({'class':'sim-dots'},''),
   'Okrąg z trójkątem i kwadrat położeń dwóch punktów',{'data-map':p.map}),
 steps:[
  ['Zafiksuj pierwszy punkt','Obrót okręgu nic nie zmienia, więc pierwszy punkt kładziesz w „godzinie 12”. Pozostałe dwa: niezależne, równomierne położenia $\\varphi_2,\\varphi_3$ (jako ułamek obwodu, w $[0,1]$).','',''],
  ['Kiedy ostrokątny?','Kąt trójkąta wpisanego jest połową łuku naprzeciwko. Kąt $<90^\\circ$ ⇔ łuk $<\\frac12$ obwodu. Trzy punkty dzielą okrąg na 3 łuki — każdy musi być $<\\frac12$.','',''],
  ['To jest zadanie 2.16!','Rozetnij okrąg w pierwszym punkcie: dostajesz odcinek długości 1 pocięty w $\\varphi_2,\\varphi_3$ na 3 kawałki, każdy ma być $<\\frac12$. Te same dwa trójkąty.','P=\\frac14','tri']
 ],
 answer:'$\\frac14$', value:0.25,
 trap:'Losowanie „trzech kątów trójkąta” zamiast punktów na okręgu to inny model i inny wynik (por. paradoks Bertranda).',
 sim:{type:'geo',fn:'2.17',label:'Losuj trójkąty',exact:0.25}
 });}

{const X=a=>170+a*70, Y=b=>110-b*80;let par='';for(let a=-1;a<=1.0001;a+=0.05)par+=(a>-1?'L':'M')+X(a).toFixed(1)+' '+Y(a*a).toFixed(1);
 let pos='M'+X(-2)+' '+Y(0)+'L'+X(0)+' '+Y(0);for(let a=0;a>=-1.0001;a-=0.05)pos+='L'+X(a).toFixed(1)+' '+Y(a*a).toFixed(1);pos+='L'+X(-2)+' '+Y(1)+'Z';
 add({id:'2.18',tag:'geometryczne 2D',kind:'pole',
 q:'$(a,b)$ to losowy punkt prostokąta $|a|<2$, $|b|<1$. Jaka jest szansa, że pierwiastki równania $x^2+2ax+b=0$ są (1) rzeczywiste, (2) rzeczywiste i dodatnie?',
 idea:'Warunki na pierwiastki przepisz na nierówności dla $(a,b)$ — dostaniesz obszar pod parabolą $b=a^2$.',
 fig:svg('0 0 340 230',R(X(-2),Y(1),280,160,'region-all')+L(X(-2),Y(0),X(2),Y(0),'axis')+L(X(0),Y(1),X(0),Y(-1),'axis')+
   [-2,-1,0,1,2].map(v=>T(X(v),Y(-1)+15,String(v),'tick center')).join('')+T(X(-2)-6,Y(1)+4,'1','tick end')+T(X(-2)-6,Y(-1)+4,'−1','tick end')+T(X(2)+8,Y(0)+4,'a','axis-label')+T(X(0)+6,Y(1)-4,'b','axis-label')+
   G({'data-step':2,'data-g':'cx'},P(par+'L'+X(1)+' '+Y(1)+'L'+X(-1)+' '+Y(1)+'Z','region-bad')+P(par,'curve')+T(X(0),Y(.75),'b > a²','tiny center'))+
   G({'data-step':4,'data-g':'pos'},P(pos,'region-good')+T(X(-1.4),Y(.5),'oba > 0','tiny center'))+
   R(X(-2),Y(1),280,160,'frame')+G({'class':'sim-dots'},''),
   'Prostokąt a od −2 do 2, b od −1 do 1, z parabolą b = a²',{'data-map':'30,30,280,4,2'}),
 steps:[
  ['Ω','Prostokąt $4\\times2$, pole $8$.','',''],
  ['(1) Pierwiastki rzeczywiste','$\\Delta=4a^2-4b\\ge0 \\iff b\\le a^2$. Złe punkty leżą nad parabolą — tylko dla $|a|<1$ (bo $b<1$).','|\\{b>a^2\\}|=\\int_{-1}^{1}(1-a^2)\\,da=2-\\tfrac23=\\tfrac43','cx'],
  ['Wynik (1)','','P_1=1-\\frac{4/3}{8}=1-\\frac16=\\frac56','cx'],
  ['(2) Oba dodatnie','Wzory Viète\'a: suma $x_1+x_2=-2a>0 \\Rightarrow a<0$, iloczyn $x_1x_2=b>0$. Plus $b\\le a^2$. Obszar: $a\\in(-2,0)$, $0<b\\le\\min(a^2,1)$.','|A_2|=\\int_{-1}^{0}a^2\\,da+\\int_{-2}^{-1}1\\,da=\\tfrac13+1=\\tfrac43','pos'],
  ['Wynik (2)','','P_2=\\frac{4/3}{8}=\\frac16','pos']
 ],
 answer:'(1) $\\frac56$, (2) $\\frac16$', value:5/6, valueLabel:'(1)',
 trap:'Przy $a\\in(-2,-1)$ parabola wychodzi ponad prostokąt — tam cały pas $0<b<1$ jest dobry.',
 sim:{type:'geo',fn:'2.18',label:'Losuj (a, b)',exact:5/6}
 });}

{const p=plot({x0:60,y0:15,S:200,U:60,ticks:[0,12,24,36,48,60],xl:'Gosia [min po 7:00]',yl:'Zosia'});
 let g='';for(let i=0;i<5;i++)g+=p.poly([[i*12,i*12],[i*12+12,i*12],[i*12+12,i*12+12],[i*12,i*12+12]],'region-good');
 let grid='';for(let i=1;i<5;i++)grid+=L(p.X(i*12),p.Y(0),p.X(i*12),p.Y(60),'guide')+L(p.X(0),p.Y(i*12),p.X(60),p.Y(i*12),'guide');
 add({id:'2.19',tag:'kwadrat czasu',kind:'pole',
 q:'Gosia i Zosia przychodzą na przystanek niezależnie, w losowej chwili z $[7{:}00,8{:}00]$. Tramwaje: 7:00, potem co 12 min. Jaka jest szansa, że pojadą tym samym tramwajem?',
 idea:'Pojadą razem, gdy przyjdą w tym samym 12-minutowym okienku.',
 fig:svg('0 0 300 260',p.axes+G({'data-step':1},grid)+G({'data-step':2,'data-g':'diag'},g)+R(60,15,200,200,'frame')+G({'class':'sim-dots'},''),'Kwadrat 60 na 60 podzielony na 25 kratek',{'data-map':p.map}),
 steps:[
  ['Okienka','Tramwaje odjeżdżają o 7:12, 7:24, 7:36, 7:48, 8:00. Przyjście w $(7{:}00,7{:}12]$ → tramwaj 7:12 itd. Godzina dzieli się na 5 okienek. Kwadrat czasów — na $5\\times5=25$ kratek.','',''],
  ['Ten sam tramwaj = to samo okienko','Dobre są kratki na przekątnej: 5 z 25.','P=5\\cdot\\left(\\frac15\\right)^2=\\frac15','diag']
 ],
 answer:'$\\frac15$', value:0.2,
 trap:'Nie licz pasa $|x-y|<12$ — dwie osoby 1 min przed i 1 min po 7:12 są blisko, a jadą różnymi tramwajami.',
 sim:{type:'geo',fn:'2.19',label:'Losuj przyjścia',exact:0.2}
 });}

add({id:'2.20',tag:'klasyczne',kind:'liczenie',
 q:'Abacki, Babacki i Cabacki przychodzą niezależnie na przystanek w losowej chwili z $[7{:}00,8{:}00]$. Tramwaje: od 7:00 co 10 min. Jaka jest szansa, że dokładnie dwóch z nich pojedzie razem?',
 idea:'Każdy trafia w jedno z 6 okienek, równie prawdopodobnie. To już zadanie klasyczne.',
 fig:svg('0 0 340 170',Array.from({length:6},(_,i)=>R(14+i*53,30,49,100,'slot-col')+T(38+i*53,150,'7:'+(i*10)+'–'+(i===5?'8:00':'7:'+(i*10+10)),'tiny center')).join('')+G({'class':'sim-people'},'')+T(170,18,'6 okienek po 10 minut','tiny center'),'Sześć okienek czasowych'),
 steps:[
  ['Przestrzeń','Każdy z 3 panów wpada w jedno z 6 okienek (równie prawdopodobnie, niezależnie): $|\\Omega|=6^3=216$.','',''],
  ['Policz „dokładnie dwóch razem”','Wybierz parę, która jedzie razem: $\\binom32=3$. Wybierz jej okienko: 6. Trzeci musi być gdzie indziej: 5.','|A|=3\\cdot6\\cdot5=90',''],
  ['Kontrola i wynik','Wszyscy razem: 6. Wszyscy osobno: $6\\cdot5\\cdot4=120$. Razem $6+90+120=216$ ✓.','P=\\frac{90}{216}=\\frac{15}{36}=\\frac5{12}','']
 ],
 answer:'$\\frac{15}{36}=\\frac5{12}\\approx0{,}417$', value:15/36,
 trap:'„Dokładnie dwóch” wyklucza sytuację, w której jadą wszyscy trzej.',
 sim:{type:'people',label:'Losuj przyjścia',exact:15/36}
});

function busFig(U,zone,label){
 const X=t=>30+t*(270/U);
 return svg('0 0 330 175',L(X(0),140,X(U),140,'axis')+Array.from({length:U/5+1},(_,i)=>T(X(i*5),157,String(i*5),'tick center')).join('')+
  G({'data-step':2,'data-g':'zone'},R(X(zone[0]),25,X(zone[1])-X(zone[0]),115,'region-good')+T((X(zone[0])+X(zone[1]))/2,20,label,'tiny center'))+
  [0,1,2].map(i=>T(X(0)-6,55+i*30,'bus '+(i+1),'tiny end')).join('')+G({'class':'sim-buses','data-u':U},'')+T(165,172,'minuty','tiny center'),'Oś czasu z trzema autobusami');
}
add({id:'2.21',tag:'niezależność',kind:'dopełnienie',
 q:'Trzy autobusy przyjeżdżają niezależnie, każdy w losowej chwili z $[0,15]$ min. Jaka jest szansa, że pierwszy z nich przyjedzie przed upływem 5 min?',
 idea:'„Pierwszy przed 5” = „nie wszystkie po 5”. Dopełnienie liczy się mnożeniem.',
 fig:busFig(15,[0,5],'pierwszy tu = sukces'),
 steps:[
  ['Przetłumacz','Najwcześniejszy autobus jest przed 5 ⇔ co najmniej jeden jest przed 5. Dopełnienie: wszystkie trzy przyjadą w $[5,15]$.','',''],
  ['Jeden autobus','$P(T_i\\ge5)=\\frac{10}{15}=\\frac23$.','','zone'],
  ['Trzy niezależne','Mnożysz (geometrycznie: sześcian $[5,15]^3$ wewnątrz $[0,15]^3$).','P=1-\\left(\\frac23\\right)^3=1-\\frac8{27}=\\frac{19}{27}','']
 ],
 answer:'$\\frac{19}{27}\\approx0{,}704$', value:19/27,
 trap:'Nie odpowiadaj $\\frac5{15}=\\frac13$ — to szansa dla jednego autobusu, a pytamy o najwcześniejszy z trzech.',
 sim:{type:'bus',U:15,mode:'min',cut:5,label:'Losuj przyjazdy',exact:19/27}
});
add({id:'2.22',tag:'niezależność',kind:'dopełnienie',
 q:'Trzy autobusy przyjeżdżają niezależnie, każdy w losowej chwili z $[0,20]$ min. Jaka jest szansa, że ostatni przyjedzie później niż po 15 min?',
 idea:'Lustrzane odbicie 2.21: „ostatni po 15” = „nie wszystkie do 15”.',
 fig:busFig(20,[15,20],'ostatni tu = sukces'),
 steps:[
  ['Przetłumacz','Najpóźniejszy jest po 15 ⇔ co najmniej jeden jest po 15. Dopełnienie: wszystkie w $[0,15]$.','',''],
  ['Jeden autobus','$P(T_i\\le15)=\\frac{15}{20}=\\frac34$.','','zone'],
  ['Trzy niezależne','','P=1-\\left(\\frac34\\right)^3=1-\\frac{27}{64}=\\frac{37}{64}','']
 ],
 answer:'$\\frac{37}{64}\\approx0{,}578$', value:37/64,
 trap:'To jest dystrybuanta maksimum: $P(\\max\\le t)=\\left(\\frac t{20}\\right)^3$. Zapamiętaj ten trik — wróci w zmiennych losowych.',
 sim:{type:'bus',U:20,mode:'max',cut:15,label:'Losuj przyjazdy',exact:37/64}
});

add({id:'2.23',tag:'geometryczne 2D',kind:'pole',
 q:'Posadzka z kwadratów o boku $l$. Upuszczamy monetę o promieniu $r$, $2r<l$. Jaka jest szansa, że moneta nie przetnie boku żadnego kwadratu?',
 idea:'Liczy się położenie środka monety w „swoim” kwadracie. Bezpieczny jest mniejszy kwadrat, odsunięty o $r$ od każdego boku.',
 fig:'<div data-widget="tiles"><svg viewBox="0 0 340 230" class="task-svg" role="img" aria-label="Posadzka z kwadratów i bezpieczne obszary"><g class="tiles-plot"></g><g class="sim-dots"></g></svg><label class="widget-row">r / l <output class="tl-r">0,15</output><input type="range" min="0.02" max="0.48" step="0.01" value="0.15" class="tl-range"></label></div>',
 steps:[
  ['Wystarczy jeden kwadrat','Posadzka się powtarza, więc środek monety jest równomierny w jednym kwadracie $l\\times l$.','',''],
  ['Gdzie środek jest bezpieczny?','Odległość od każdego boku $>r$: kwadrat o boku $l-2r$ (zielony).','',''],
  ['Wynik','','P=\\frac{(l-2r)^2}{l^2}=\\left(1-\\frac{2r}{l}\\right)^2','']
 ],
 answer:'$\\left(1-\\frac{2r}l\\right)^2$', value:null,
 trap:'To kwadrat wyniku z 2.11 (pasy w dwóch kierunkach są „niezależne”): $\\left(1-\\frac{r}{l/2}\\right)^2$.',
 sim:{type:'geo',fn:'2.23',label:'Rzucaj monety'}
});

module.exports={tasks,esc};
