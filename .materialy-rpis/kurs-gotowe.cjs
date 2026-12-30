'use strict';
// „Masz już z zadania …” — gotowe wyniki z wcześniejszych zadań, żeby nie liczyć ich drugi raz.
const R=String.raw;
const gotowe={
'6.2':{from:'5.1',items:[['rozkład X (liczba par z 36)',R`\begin{array}{c|cccccc}x&0&1&2&3&4&5\\\hline p(x)&\frac6{36}&\frac{10}{36}&\frac8{36}&\frac6{36}&\frac4{36}&\frac2{36}\end{array}`]]},
'7.2':{from:'6.4',items:[['stała','a=1'],['gęstość',R`f(x)=\begin{cases}1-x&0\le x\le1\\x-1&1\le x\le2\\0&\text{poza}\end{cases}`],['dystrybuanta',R`F(x)=\begin{cases}0&x<0\\x-\frac{x^2}2&0\le x<1\\\frac12+\frac{(x-1)^2}2&1\le x<2\\1&x\ge2\end{cases}`],['przydatne wartości',R`F(1)=\tfrac12`]]},
'7.3':{from:'6.5',items:[['stała',R`c=\tfrac18`],['gęstość',R`f(x)=\begin{cases}\frac{x+2}8&-2\le x<0\\\frac{2-x}8&0\le x<2\\\frac{x-3}8&3\le x<5\\\frac{7-x}8&5\le x<7\\0&\text{poza}\end{cases}`],['dystrybuanta',R`F(x)=\begin{cases}0&x<-2\\\frac{(x+2)^2}{16}&-2\le x<0\\\frac12-\frac{(2-x)^2}{16}&0\le x<2\\\frac12&2\le x<3\\\frac12+\frac{(x-3)^2}{16}&3\le x<5\\1-\frac{(7-x)^2}{16}&5\le x<7\\1&x\ge7\end{cases}`],['przydatne wartości',R`F(0)=\tfrac14,\ F(2)=F(3)=\tfrac12,\ F(5)=\tfrac34`]]},
'7.4':{from:'6.6',items:[['stała',R`c=\tfrac23`],['gęstość',R`f(x)=\begin{cases}\frac23x&0<x<1\\\frac23(2-x)&1\le x<2\\\frac23(x-2)&2\le x<3\\0&\text{poza}\end{cases}`],['dystrybuanta',R`F(x)=\begin{cases}0&x\le0\\\frac{x^2}3&0<x<1\\\frac{-x^2+4x-2}3&1\le x<2\\\frac23+\frac{(x-2)^2}3&2\le x<3\\1&x\ge3\end{cases}`],['przydatne wartości',R`F(1)=\tfrac13,\ F(2)=\tfrac23`]]},
'7.5':{from:'6.7',items:[['stałe (wybrane)',R`b=-1,\ a=\tfrac12`],['gęstość',R`f(x)=\tfrac12e^{-|x|}`],['dystrybuanta',R`F(x)=\begin{cases}\frac12e^{x}&x<0\\1-\frac12e^{-x}&x\ge0\end{cases}`],['przydatne wartości',R`F(0)=\tfrac12`]]},
'7.6':{from:'6.8',items:[['stała',R`c=\tfrac1\pi`],['gęstość',R`f(x)=\frac{1}{\pi(1+x^2)}`],['dystrybuanta',R`F(x)=\frac12+\frac{\operatorname{arctg}x}{\pi}`],['przydatne wartości',R`F(0)=\tfrac12`]]}
};
module.exports={gotowe};
