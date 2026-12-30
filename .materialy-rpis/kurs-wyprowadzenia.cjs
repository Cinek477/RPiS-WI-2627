'use strict';
// Wyprowadzenia krok po kroku: wzór + E X dla każdego rozkładu. Każdy krok: [tytuł, wyjaśnienie, TeX].
const R=String.raw;
module.exports={
 geom:[
  {t:'Skąd wzór p(k)',steps:[
   [R`Co znaczy X = k`,R`Pierwszy sukces dokładnie w k-tej próbie = próby 1, …, k−1 to porażki, a k-ta to sukces.`,R`\{X=k\}=\underbrace{P\,P\cdots P}_{k-1}\,S`],
   [R`Niezależność → mnożysz`,R`Szansa porażki to $q=1-\theta$, sukcesu θ. Próby niezależne, więc szansa całego ciągu to iloczyn.`,R`P(X=k)=\underbrace{q\cdot q\cdots q}_{k-1}\cdot\theta=q^{k-1}\theta`],
   [R`Kontrola: suma = 1`,R`Szereg geometryczny $\sum_{j\ge0}q^j=\frac1{1-q}$.`,R`\sum_{k=1}^{\infty}q^{k-1}\theta=\theta\cdot\frac1{1-q}=\frac\theta\theta=1\ \checkmark`]]},
  {t:'E X — sposób 1: z definicji (szereg + pochodna)',steps:[
   [R`Definicja`,R`Wartość razy szansa, zsumowane.`,R`EX=\sum_{k=1}^{\infty}k\,q^{k-1}\theta=\theta\sum_{k=1}^{\infty}k\,q^{k-1}`],
   [R`Trik: $k\,q^{k-1}$ to pochodna`,R`$(q^k)'=k\,q^{k-1}$, a suma pochodnych = pochodna sumy.`,R`\sum_{k=1}^{\infty}k\,q^{k-1}=\Big(\sum_{k=1}^{\infty}q^k\Big)'`],
   [R`Szereg geometryczny`,'',R`\sum_{k=1}^{\infty}q^k=\frac q{1-q}=\frac1{1-q}-1`],
   [R`Pochodna po q`,R`Pochodna $(1-q)^{-1}$ to $(1-q)^{-2}$; stała −1 znika.`,R`\Big(\frac1{1-q}-1\Big)'=\frac1{(1-q)^2}`],
   [R`Wstaw z powrotem`,R`Pamiętaj: $1-q=\theta$.`,R`EX=\theta\cdot\frac1{(1-q)^2}=\frac\theta{\theta^2}=\frac1\theta`]]},
  {t:'E X — sposób 2: z M(t) (jak na kolosie 2026 A)',steps:[
   [R`M(t) z definicji`,R`Wyprowadzenie z dziedziną: sekcja 🧮 MGF, zadanie M.3.`,R`M(t)=\frac{\theta e^t}{1-qe^t},\qquad t<-\ln q`],
   [R`Pochodna ilorazu`,R`$u=\theta e^t,\ v=1-qe^t,\ u'=\theta e^t,\ v'=-qe^t$. W liczniku wyrazy z q się skracają.`,R`M'(t)=\frac{\theta e^t(1-qe^t)+\theta e^t\cdot qe^t}{(1-qe^t)^2}=\frac{\theta e^t}{(1-qe^t)^2}`],
   [R`Wstaw t = 0`,R`$e^0=1$.`,R`EX=M'(0)=\frac{\theta}{(1-q)^2}=\frac1\theta`]]},
  {t:'E X — sposób 3: trik pierwszego podejścia (sprawdzenie w głowie)',steps:[
   [R`Rozbij na pierwsze podejście`,R`Z szansą θ zdajesz (1 podejście). Z szansą q oblewasz i zaczynasz od nowa — średnio jeszcze E X podejść.`,R`EX=1+q\cdot EX`],
   [R`Rozwiąż równanie`,'',R`EX(1-q)=1\ \Rightarrow\ EX=\frac1{1-q}=\frac1\theta`]]}],
 bin:[
  {t:'Skąd wzór p(k)',steps:[
   [R`Jedno konkretne ustawienie`,R`Np. sukcesy w pierwszych k próbach, potem same porażki. Próby niezależne → iloczyn.`,R`\underbrace{\theta\cdots\theta}_{k}\cdot\underbrace{(1-\theta)\cdots(1-\theta)}_{n-k}=\theta^k(1-\theta)^{n-k}`],
   [R`Ile jest takich ustawień`,R`Wybierasz, KTÓRE k z n prób to sukcesy. Każde ustawienie ma tę samą szansę.`,R`\binom nk=\frac{n!}{k!\,(n-k)!}`],
   [R`Razem`,R`Ustawienia są rozłączne → dodajesz $\binom nk$ jednakowych szans.`,R`P(X=k)=\binom nk\theta^k(1-\theta)^{n-k}`],
   [R`Kontrola: suma = 1`,R`Dwumian Newtona.`,R`\sum_{k=0}^n\binom nk\theta^k(1-\theta)^{n-k}=(\theta+1-\theta)^n=1\ \checkmark`]]},
  {t:'E X — sposób 1: rozbij na pojedyncze próby',steps:[
   [R`Wskaźniki`,R`$X_i=1$, gdy i-ta próba to sukces, inaczej 0. Wtedy X to suma.`,R`X=X_1+X_2+\dots+X_n`],
   [R`E jednej próby`,'',R`EX_i=1\cdot\theta+0\cdot(1-\theta)=\theta`],
   [R`Liniowość E`,R`E sumy = suma E (zawsze, nawet bez niezależności).`,R`EX=EX_1+\dots+EX_n=n\theta`]]},
  {t:'E X — sposób 2: z M(t)',steps:[
   [R`M(t)`,R`Dwumian Newtona po wciągnięciu $e^{tk}$ do potęgi (sekcja 🧮 MGF, M.2).`,R`M(t)=(\theta e^t+1-\theta)^n`],
   [R`Pochodna potęgi`,'',R`M'(t)=n(\theta e^t+1-\theta)^{n-1}\cdot\theta e^t`],
   [R`Wstaw t = 0`,'',R`EX=M'(0)=n\cdot1^{n-1}\cdot\theta=n\theta`]]}],
 pois:[
  {t:'Skąd wzór p(k) (granica dwumianowego)',steps:[
   [R`Pomysł`,R`Dziel tydzień na n małych kawałków; w każdym mail przychodzi z szansą $\frac\lambda n$. To Bin(n, λ/n), a potem n → ∞.`,R`P(X=k)=\binom nk\Big(\frac\lambda n\Big)^k\Big(1-\frac\lambda n\Big)^{n-k}`],
   [R`Rozbij na kawałki`,'',R`=\frac{\lambda^k}{k!}\cdot\underbrace{\frac{n(n-1)\cdots(n-k+1)}{n^k}}_{\to1}\cdot\underbrace{\Big(1-\frac\lambda n\Big)^{n}}_{\to e^{-\lambda}}\cdot\underbrace{\Big(1-\frac\lambda n\Big)^{-k}}_{\to1}`],
   [R`Granica`,R`Użyta granica: $\big(1+\frac xn\big)^n\to e^x$.`,R`P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}`],
   [R`Kontrola: suma = 1`,R`Szereg $e^\lambda=\sum\frac{\lambda^k}{k!}$.`,R`\sum_{k=0}^{\infty}e^{-\lambda}\frac{\lambda^k}{k!}=e^{-\lambda}e^{\lambda}=1\ \checkmark`]]},
  {t:'E X — sposób 1: z definicji',steps:[
   [R`Definicja`,R`Wyraz z k = 0 daje 0, więc zaczynasz od k = 1.`,R`EX=\sum_{k=0}^{\infty}k\,e^{-\lambda}\frac{\lambda^k}{k!}=\sum_{k=1}^{\infty}e^{-\lambda}\frac{\lambda^k}{(k-1)!}`],
   [R`Skróć k z silnią i wyciągnij λ`,R`$\frac{k}{k!}=\frac1{(k-1)!}$, a $\lambda^k=\lambda\cdot\lambda^{k-1}$.`,R`EX=\lambda e^{-\lambda}\sum_{k=1}^{\infty}\frac{\lambda^{k-1}}{(k-1)!}`],
   [R`Znowu szereg $e^\lambda$`,R`Podstaw $j=k-1$.`,R`EX=\lambda e^{-\lambda}\sum_{j=0}^{\infty}\frac{\lambda^{j}}{j!}=\lambda e^{-\lambda}e^{\lambda}=\lambda`]]},
  {t:'E X — sposób 2: z M(t)',steps:[
   [R`M(t)`,R`Sekcja 🧮 MGF, M.4.`,R`M(t)=e^{\lambda(e^t-1)}`],
   [R`Reguła łańcuchowa`,'',R`M'(t)=\lambda e^t\cdot e^{\lambda(e^t-1)}`],
   [R`Wstaw t = 0`,'',R`EX=M'(0)=\lambda\cdot1\cdot e^0=\lambda`]]}],
 unif:[
  {t:'Skąd wzór f(x) i F(x)',steps:[
   [R`Stała gęstość`,R`„Każdy punkt tak samo możliwy” → f(x) = c na [a, b], 0 poza.`,R`f(x)=c\quad\text{dla }x\in[a,b]`],
   [R`Pole = 1`,'',R`\int_a^b c\,dx=c(b-a)=1\ \Rightarrow\ c=\frac1{b-a}`],
   [R`Dystrybuanta`,R`Całkujesz od a do x (dla $a\le x\le b$); przed a F = 0, po b F = 1.`,R`F(x)=\int_a^x\frac{dt}{b-a}=\frac{x-a}{b-a}`]]},
  {t:'E X — z definicji (całka)',steps:[
   [R`Definicja`,'',R`EX=\int_a^b x\cdot\frac1{b-a}\,dx=\frac1{b-a}\Big[\frac{x^2}2\Big]_a^b`],
   [R`Policz i skróć`,R`$b^2-a^2=(b-a)(b+a)$.`,R`EX=\frac{b^2-a^2}{2(b-a)}=\frac{(b-a)(a+b)}{2(b-a)}=\frac{a+b}2`]]}],
 exp:[
  {t:'Skąd wzór f(x)',steps:[
   [R`Start: ogon`,R`„Szansa, że po x minutach jeszcze czekam” gaśnie wykładniczo z tempem λ.`,R`P(X>x)=e^{-\lambda x},\quad x\ge0`],
   [R`Dystrybuanta = dopełnienie`,'',R`F(x)=P(X\le x)=1-e^{-\lambda x}`],
   [R`Gęstość = pochodna F`,'',R`f(x)=F'(x)=\lambda e^{-\lambda x}`],
   [R`Kontrola: całka = 1`,'',R`\int_0^\infty\lambda e^{-\lambda x}dx=\big[-e^{-\lambda x}\big]_0^\infty=0-(-1)=1\ \checkmark`]]},
  {t:'E X — sposób 1: z definicji (przez części)',steps:[
   [R`Definicja`,'',R`EX=\int_0^\infty x\cdot\lambda e^{-\lambda x}\,dx`],
   [R`Przez części`,R`$u=x,\ dv=\lambda e^{-\lambda x}dx\ \Rightarrow\ du=dx,\ v=-e^{-\lambda x}$.`,R`EX=\big[-x e^{-\lambda x}\big]_0^\infty+\int_0^\infty e^{-\lambda x}dx`],
   [R`Policz`,R`$xe^{-\lambda x}\to0$ dla $x\to\infty$ (wykładnicza wygrywa), w zerze też 0.`,R`EX=0+\frac1\lambda=\frac1\lambda`]]},
  {t:'E X — sposób 2: z M(t) (jak na kolosie 2026 B)',steps:[
   [R`M(t)`,R`Sekcja 🧮 MGF, M.5.`,R`M(t)=\frac{\lambda}{\lambda-t}=\lambda(\lambda-t)^{-1},\quad t<\lambda`],
   [R`Pochodna`,R`Minus z potęgi razy minus z $-t$ daje plus.`,R`M'(t)=\lambda(\lambda-t)^{-2}=\frac{\lambda}{(\lambda-t)^2}`],
   [R`Wstaw t = 0`,'',R`EX=M'(0)=\frac\lambda{\lambda^2}=\frac1\lambda`]]}]
};
