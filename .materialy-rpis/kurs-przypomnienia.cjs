'use strict';
// Przypomnienia przed zadaniami (rozdz. 6): fakty, mały rysunek, typowy błąd.
const W=220,H=130,L=18,B=108;
const sv=(inner,label)=>'<svg viewBox="0 0 '+W+' '+H+'" class="task-svg rem-svg" role="img" aria-label="'+label+'">'+inner+'</svg>';
const ax=()=>'<line x1="'+L+'" y1="'+B+'" x2="'+(W-8)+'" y2="'+B+'" class="axis"/><line x1="'+L+'" y1="'+B+'" x2="'+L+'" y2="10" class="axis"/>';
const t=(x,y,s,c='tiny')=>'<text x="'+x+'" y="'+y+'" class="'+c+'">'+s+'</text>';

const svgJump=sv(ax()+
 '<path d="M18 104 H80" class="rem-line"/><path d="M80 70 C110 60 150 30 205 22" class="rem-line"/>'+
 '<line x1="80" y1="104" x2="80" y2="70" class="rem-dash"/><circle cx="80" cy="104" r="4" class="rem-open"/><circle cx="80" cy="70" r="4" class="rem-full"/>'+
 t(86,92,'skok = P(X = a)')+t(88,62,'pełna kropka u góry','tiny accent')+t(76,122,'a')+t(150,16,'→ 1')+t(22,100,'0'),
 'Dystrybuanta ze skokiem: wysokość skoku to P(X = a), pełna kropka na górze oznacza prawostronną ciągłość');
const svgSteps=sv(ax()+
 '<path d="M18 96 H50 M50 76 H90 M90 58 H130 M130 42 H170 M170 28 H210" class="rem-line"/>'+
 [[50,96,76],[90,76,58],[130,58,42],[170,42,28]].map(([x,a,b])=>'<line x1="'+x+'" y1="'+a+'" x2="'+x+'" y2="'+b+'" class="rem-dash"/><circle cx="'+x+'" cy="'+a+'" r="3" class="rem-open"/><circle cx="'+x+'" cy="'+b+'" r="3" class="rem-full"/>').join('')+
 t(95,74,'↕ wysokość = p(x)','tiny accent')+t(150,122,'x₁ x₂ x₃ …'),
 'Schodkowa dystrybuanta rozkładu dyskretnego');
const svgTails=sv(ax().replace('x1="18" y1="108" x2="18" y2="10"','x1="110" y1="108" x2="110" y2="10"')+
 '<path d="M14 104 C40 103 60 96 78 40 L78 108 Z" class="rem-fill"/><path d="M142 40 C160 96 180 103 206 104 L142 108 Z" class="rem-fill"/>'+
 '<path d="M78 108 V40 M142 108 V40" class="rem-line"/>'+t(80,122,'−1')+t(140,122,'1')+t(92,96,'f = 0','tiny accent')+t(160,64,'f = c/x⁴'),
 'Gęstość o dwóch symetrycznych ogonach poza przedziałem od −1 do 1');
const svgTri=sv(ax()+
 '<path d="M18 108 L18 30 L78 108 Z" class="rem-fill"/><path d="M78 108 L138 30 L138 108 Z" class="rem-fill alt"/>'+
 '<path d="M18 30 L78 108 L138 30" class="rem-line"/>'+t(30,96,'½·1·a','tiny accent')+t(104,96,'½·1·a','tiny accent')+t(150,40,'pole = ½ · podst. · wys.')+t(14,122,'0')+t(74,122,'1')+t(134,122,'2'),
 'Gęstość z dwóch trójkątów, każdy o polu pół podstawy razy wysokość');
const svgGlue=sv(ax()+
 '<path d="M18 108 C40 90 60 66 78 58" class="rem-line"/><path d="M78 58 C100 54 120 40 138 18" class="rem-line alt"/>'+
 '<circle cx="78" cy="58" r="5" class="rem-full"/>'+t(84,72,'F(1) = ½ — doklej!','tiny accent')+t(20,50,'kawałek 1')+t(110,30,'kawałek 2')+t(14,122,'0')+t(74,122,'1')+t(134,122,'2'),
 'Dystrybuanta liczona przedziałami: drugi kawałek zaczyna się od wartości, na której skończył się pierwszy');
const svgAbs=sv(ax()+
 '<path d="M18 108 L58 68 L98 108 L138 68" class="rem-line"/>'+t(20,62,'||x−1|−1|')+
 '<line x1="58" y1="108" x2="58" y2="68" class="rem-dash"/><line x1="98" y1="108" x2="98" y2="108" class="rem-dash"/>'+t(14,122,'0')+t(54,122,'1')+t(94,122,'2')+t(134,122,'3')+t(146,96,'zera środka modułu','tiny accent')+t(146,108,'dzielą oś: 0, 1, 2'),
 'Wykres funkcji z modułami: punkty 1 i 2 dzielą oś na przedziały');
const svgLap=sv(ax().replace('x1="18" y1="108" x2="18" y2="10"','x1="110" y1="108" x2="110" y2="10"')+
 '<path d="M14 106 C60 104 90 80 110 24 C130 80 160 104 206 106 L206 108 L14 108 Z" class="rem-fill"/><path d="M14 106 C60 104 90 80 110 24 C130 80 160 104 206 106" class="rem-line"/>'+
 t(116,30,'a·e^{b|x|}')+t(150,80,'b < 0: ogony gasną','tiny accent')+t(14,80,'b ≥ 0: całka = ∞','tiny bad'),
 'Gęstość Laplace’a symetryczna, z wykładniczo gasnącymi ogonami');
const svgCauchy=sv(ax()+
 '<path d="M18 104 C70 100 90 30 115 30 C140 30 160 100 212 104" class="rem-line"/>'+
 '<path d="M18 104 C70 102 110 62 212 20" class="rem-line alt"/>'+t(118,24,'f = 1/(π(1+x²))')+t(150,52,'F = ½ + arctg(x)/π','tiny accent'),
 'Gęstość Cauchy’ego i jej dystrybuanta z arcus tangensem');

const rem={
'6.1':{title:'Kiedy funkcja jest dystrybuantą?',svg:svgJump,
 points:['**4 warunki** dystrybuanty: (1) niemalejąca, (2) prawostronnie ciągła, (3) $\\lim_{x\\to-\\infty}F=0$, (4) $\\lim_{x\\to+\\infty}F=1$.','Skok w punkcie a ma wysokość $P(X=a)=F(a)-F(a^-)$ — musi być $\\ge0$.','„Prawostronnie ciągła”: w punkcie sklejenia wartość $F(a)$ = granica z PRAWEJ (pełna kropka na górze schodka).','**Rozkład ciągły** ⇔ F nie ma żadnych skoków (ciągła wszędzie).'],
 how:'Sprawdź każdy kawałek osobno (rośnie?), potem każdy punkt sklejenia (0 i 1): skok ≥ 0 i prawostronna ciągłość.',
 warn:'Zapominasz o granicy w +∞ (tu wyznacza c = 1) albo o tym, że skok w 0 ma wysokość b.'},
'6.2':{title:'Dystrybuanta rozkładu dyskretnego',svg:svgSteps,
 points:['$F(x)=\\sum_{x_i\\le x}p(x_i)$ — dodajesz masy wszystkich wartości nie większych niż x.','Wykres to **schodki**: między wartościami F jest stała, w każdym $x_i$ skacze o $p(x_i)$.','Kropka pełna u góry schodka: $F(x_i)$ już zawiera $p(x_i)$ (bo „≤”).','Ostatni schodek musi dojść do 1 — to dobra kontrola.'],
 how:'Ułóż wartości rosnąco, pod spodem wypisz sumy narastające (6, 16, 24, … / 36).',
 warn:'Piszesz F na przedziałach „(a, b]” zamiast „[a, b)” — dla dystrybuanty przedziały są domknięte z lewej.'},
'6.3':{title:'Stała c i ogony gęstości',svg:svgTails,
 points:['Gęstość: $f\\ge0$ i $\\int_{-\\infty}^{\\infty}f=1$ — z tego wyznaczasz c.','Przydatna całka: $\\int_1^{\\infty}x^{-n}dx=\\frac1{n-1}$ dla $n>1$.','Symetria: jeśli $f(-x)=f(x)$, licz jedną stronę i pomnóż przez 2.','$P(X>a)=\\int_a^{\\infty}f(x)\\,dx$ — pole ogona.'],
 how:'Najpierw c z warunku „całe pole = 1”, potem pole ogona od 2 do ∞.',
 warn:'Zapominasz o drugim ogonie (dla x ≤ −1) przy liczeniu c — wychodzi c = 3 zamiast 3/2.'},
'6.4':{title:'Gęstość z trójkątów — bez całkowania',svg:svgTri,
 points:['Pole pod gęstością = 1. Gdy f to odcinki proste, pole liczysz z **trójkątów**: $\\frac12\\cdot$ podstawa $\\cdot$ wysokość.','$F(x)$ = pole pod f od $-\\infty$ do x.','Dla gęstości F jest **ciągła** — kawałki F muszą się sklejać.','Kontrola: $F(\\text{lewy koniec})=0$, $F(\\text{prawy koniec})=1$.'],
 how:'Najpierw a z pól trójkątów, potem F na [0,1] i [1,2] — przełącz na „Sposób 2: pola trójkątów”.',
 warn:'Na drugim przedziale zaczynasz F od 0 zamiast od F(1) = ½.'},
'6.5':{title:'F przedziałami — zawsze doklejaj',svg:svgGlue,
 points:['Gdy gęstość ma kilka kawałków, F liczysz **po kolei** od lewej.','Na każdym nowym przedziale: $F(x)=F(\\text{początek})+\\int_{\\text{początek}}^{x}f$.','Tam, gdzie $f=0$ (tu: [2,3]), F jest **stała** — pozioma półka.','Wysokość trójkąta = wartość f w szczycie (tam, gdzie stykają się kawałki): $f(0)=c(0+2)=2c$. Podstawa 4, więc pole $\\frac12\\cdot4\\cdot2c=4c$.'],
 how:'Wypisz przedziały: [−2,0), [0,2), [2,3), [3,5), [5,7). Dla każdego zapisz wartość F na jego początku.',
 warn:'Pomijasz półkę F = ½ na [2,3] — tam gęstość jest zerem, a F nie spada do 0!'},
'6.6':{title:'Gęstość z modułami',svg:svgAbs,
 points:['Moduł rozbijasz tam, gdzie wnętrze zmienia znak: $|x-1|$ w $x=1$, potem $|x-1|-1$ w $x=0$ i $x=2$.','Na każdym przedziale zostaje zwykła funkcja liniowa: $x$, $2-x$, $x-2$.','Trzy trójkąty o polu ½ → całe pole $\\frac32c$.','F doklejasz jak w 6.5: $F(1)=\\frac13$, $F(2)=\\frac23$.'],
 how:'Narysuj wykres ||x−1|−1| (zygzak) — od razu widać trójkąty.',
 warn:'Zostawiasz moduł w całce — zawsze najpierw rozpisz przedziały.'},
'6.7':{title:'Gęstość wykładnicza z modułem',svg:svgLap,
 points:['$\\int_0^{\\infty}e^{-\\lambda x}dx=\\frac1\\lambda$ dla $\\lambda>0$; dla $\\lambda\\le0$ całka jest nieskończona.','$e^{b|x|}$ jest symetryczna → całość $=2\\int_0^{\\infty}$.','Dlatego musi być $b<0$, a wtedy $a=-\\frac b2$.','$P(|X|<1)=2\\int_0^1f$, $P(X>3)=\\int_3^{\\infty}f$.'],
 how:'Wybierz wygodne b (np. −1) i licz konkretne liczby.',
 warn:'Piszesz „b > 0” — wtedy gęstość rośnie do nieskończoności i nie da się jej unormować.'},
'6.8':{title:'Arcus tangens w gęstości',svg:svgCauchy,
 points:['$\\int\\frac{dx}{1+x^2}=\\operatorname{arctg}x$.','$\\operatorname{arctg}(\\pm\\infty)=\\pm\\frac\\pi2$, więc całość $=\\pi$ → $c=\\frac1\\pi$.','$F(x)=\\int_{-\\infty}^{x}f=\\frac1\\pi\\left(\\operatorname{arctg}x+\\frac\\pi2\\right)$.','To rozkład Cauchy’ego — nie ma wartości oczekiwanej (zad. 7.6).'],
 how:'Pamiętaj dolną granicę −∞ przy F: stąd ½.',
 warn:'Zapominasz o „+ π/2” i dostajesz F(0) = 0 zamiast ½.'}
};
module.exports={rem};
