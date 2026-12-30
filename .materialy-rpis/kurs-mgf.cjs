'use strict';
// Sekcja: funkcja tworząca momenty — od zera. Wyprowadzenia sprawdzone numerycznie.
const R=String.raw;
const intro=[
 ['🤔 Co to w ogóle jest?',R`To jedna funkcja zmiennej $t$, w której „zaszyte” są wszystkie momenty: $EX$, $EX^2$, $EX^3$, … Liczysz ją raz, a potem momenty wyciągasz pochodnymi w zerze — zamiast liczyć osobno każdą sumę/całkę.`,R`M_X(t)=E\,e^{tX}`],
 ['🎲 Jak to policzyć (z definicji)?',R`To po prostu **wartość oczekiwana funkcji** $e^{tX}$ — tak samo jak $EX^2$, tylko zamiast $x^2$ wstawiasz $e^{tx}$.`,R`M_X(t)=\sum_x e^{tx}\,p(x)\quad\text{(dyskretna)},\qquad M_X(t)=\int e^{tx}f(x)\,dx\quad\text{(ciągła)}`],
 ['💡 Dlaczego pochodne dają momenty?',R`Rozwiń $e^{tX}$ w szereg Taylora i weź wartość oczekiwaną. Współczynnik przy $\frac{t^n}{n!}$ to dokładnie $EX^n$. Różniczkujesz n razy i wstawiasz $t=0$ — zostaje tylko $EX^n$.`,R`M_X(t)=E\Big(1+tX+\frac{t^2X^2}{2!}+\frac{t^3X^3}{3!}+\dots\Big)=1+t\,EX+\frac{t^2}{2!}EX^2+\dots\ \Rightarrow\ M^{(n)}(0)=EX^n`],
 ['📋 Przepis na kolos (5 kroków)',R`**1.** Zapisz definicję: $M(t)=\sum e^{tk}p(k)$ albo $\int e^{tx}f(x)dx$. **2.** Wciągnij $e^{tk}$ do potęgi: np. $e^{tk}(1-\theta)^{k-1}=\frac1{1-\theta}((1-\theta)e^t)^k$ — szukasz szeregu geometrycznego, szeregu $e^x$ albo całki z $e^{(\dots)x}$. **3.** Policz sumę/całkę. **4.** Napisz DZIEDZINĘ — dla jakich t szereg/całka jest zbieżna. **5.** $EX=M'(0)$, $EX^2=M''(0)$, $Var=M''(0)-M'(0)^2$.`,''],
 ['🧰 Trzy wzory, które musisz znać',R`Szereg geometryczny, szereg wykładniczy i całka z wykładniczej — z nich wychodzą wszystkie MGF z kolosa.`,R`\sum_{j=0}^{\infty}q^j=\frac1{1-q}\ (|q|<1),\qquad\sum_{k=0}^{\infty}\frac{a^k}{k!}=e^{a},\qquad\int_0^{\infty}e^{-cx}dx=\frac1c\ (c>0)`],
 ['⚙️ Własności (przydają się w teorii)',R`Zawsze $M(0)=E\,e^0=1$ — dobra kontrola. Przesunięcie i skalowanie: wzór niżej. Suma NIEZALEŻNYCH zmiennych → iloczyn MGF. Ta sama MGF (w otoczeniu zera) ⇒ ten sam rozkład.`,R`M(0)=1,\qquad M_{aX+b}(t)=e^{bt}M_X(at),\qquad M_{X+Y}(t)=M_X(t)\,M_Y(t)\ \ (X\perp Y)`],
 ['⚠️ Pułapki',R`**Brak dziedziny** = stracone punkty (na kolosie 2026 było „wyznacz M(t) **i jej dziedzinę**”). **Pochodna ilorazu**: $\big(\frac uv\big)'=\frac{u'v-uv'}{v^2}$. **Gdy $M'(0)$ daje 0/0** (jednostajny) — nie różniczkuj, tylko rozwiń w szereg i odczytaj współczynniki.`,'']
];
const tasks=[
 {id:'M.1',q:'Wyprowadź funkcję tworzącą momenty rozkładu dwupunktowego / Bernoulliego $Bern(\\theta)$ i z niej $EX$, $Var X$.',steps:[
  [R`Definicja`,R`Dwie wartości: 1 z szansą θ, 0 z szansą $1-\theta$.`,R`M(t)=e^{t\cdot1}\theta+e^{t\cdot0}(1-\theta)=\theta e^t+1-\theta,\quad t\in\mathbb R`],
  [R`Pochodne w zerze`,R`$(e^t)'=e^t$, a $e^0=1$.`,R`M'(t)=\theta e^t\Rightarrow EX=\theta,\qquad M''(t)=\theta e^t\Rightarrow EX^2=\theta`],
  [R`Wariancja`,'',R`Var X=\theta-\theta^2=\theta(1-\theta)`]],ans:R`$M(t)=\theta e^t+1-\theta$, $EX=\theta$, $Var=\theta(1-\theta)$`},
 {id:'M.2',q:'Wyprowadź MGF rozkładu dwumianowego $Bin(n,\\theta)$.',steps:[
  [R`Definicja`,'',R`M(t)=\sum_{k=0}^{n}e^{tk}\binom nk\theta^k(1-\theta)^{n-k}`],
  [R`Wciągnij e^{tk} do potęgi`,R`$e^{tk}\theta^k=(\theta e^t)^k$ — i masz dwumian Newtona $(a+b)^n=\sum\binom nk a^kb^{n-k}$.`,R`M(t)=\sum_{k=0}^{n}\binom nk(\theta e^t)^k(1-\theta)^{n-k}=\big(\theta e^t+1-\theta\big)^n,\quad t\in\mathbb R`],
  [R`E X`,R`Pochodna potęgi: $n(\dots)^{n-1}\cdot(\dots)'$.`,R`M'(t)=n\big(\theta e^t+1-\theta\big)^{n-1}\theta e^t\Rightarrow EX=M'(0)=n\theta`],
  [R`Szybciej: suma niezależnych`,R`Bin to suma n niezależnych Bernoullich, więc MGF = iloczyn n jednakowych MGF z M.1.`,R`M(t)=\big(\theta e^t+1-\theta\big)^n,\qquad Var X=n\theta(1-\theta)`]],ans:R`$(\theta e^t+1-\theta)^n$, $EX=n\theta$, $Var=n\theta(1-\theta)$`},
 {id:'M.3',q:'Wyprowadź MGF rozkładu geometrycznego $Geom(\\theta)$ ($P(X=k)=(1-\\theta)^{k-1}\\theta$, $k\\ge1$) wraz z dziedziną i $EX$. (Dokładnie zad. 4c z kolosa 2026 A.)',steps:[
  [R`Definicja`,'',R`M(t)=\sum_{k=1}^{\infty}e^{tk}(1-\theta)^{k-1}\theta`],
  [R`Szukaj szeregu geometrycznego`,R`Wyciągnij $\theta e^t$ przed sumę i zamień indeks $j=k-1$ — zostaje $\sum_j\big((1-\theta)e^t\big)^j$.`,R`M(t)=\theta e^t\sum_{j=0}^{\infty}\big((1-\theta)e^t\big)^j`],
  [R`Suma i DZIEDZINA`,R`Szereg geometryczny jest zbieżny, gdy iloraz $<1$: $(1-\theta)e^t<1\iff t<-\ln(1-\theta)$.`,R`M(t)=\frac{\theta e^t}{1-(1-\theta)e^t},\qquad t<-\ln(1-\theta)`],
  [R`Pochodna (iloraz)`,R`$u=\theta e^t$, $v=1-(1-\theta)e^t$, $u'=\theta e^t$, $v'=-(1-\theta)e^t$. W liczniku $u'v-uv'$ wyrazy z $(1-\theta)$ się skracają.`,R`M'(t)=\frac{\theta e^t\big(1-(1-\theta)e^t\big)+\theta e^t(1-\theta)e^t}{\big(1-(1-\theta)e^t\big)^2}=\frac{\theta e^t}{\big(1-(1-\theta)e^t\big)^2}`],
  [R`E X`,R`W zerze mianownik to $\theta^2$.`,R`EX=M'(0)=\frac{\theta}{\theta^2}=\frac1\theta`],
  [R`Przykład z kolosa 2026 A (szachy, θ = 0,7)`,'',R`M_N(t)=\frac{0{,}7e^t}{1-0{,}3e^t},\ \ t<\ln\tfrac{10}3;\qquad EN=\frac1{0{,}7}=\frac{10}7`]],ans:R`$\frac{\theta e^t}{1-(1-\theta)e^t}$ dla $t<-\ln(1-\theta)$; $EX=\frac1\theta$`},
 {id:'M.4',q:'Wyprowadź MGF rozkładu Poissona $Pois(\\lambda)$ i z niej $EX$, $Var X$.',steps:[
  [R`Definicja`,'',R`M(t)=\sum_{k=0}^{\infty}e^{tk}e^{-\lambda}\frac{\lambda^k}{k!}`],
  [R`Szukaj szeregu e^x`,R`$e^{tk}\lambda^k=(\lambda e^t)^k$, a $\sum\frac{a^k}{k!}=e^a$.`,R`M(t)=e^{-\lambda}\sum_{k=0}^{\infty}\frac{(\lambda e^t)^k}{k!}=e^{-\lambda}e^{\lambda e^t}=e^{\lambda(e^t-1)},\quad t\in\mathbb R`],
  [R`Pochodne (reguła łańcuchowa)`,R`$\big(e^{g(t)}\big)'=g'(t)e^{g(t)}$, tu $g=\lambda(e^t-1)$, $g'=\lambda e^t$.`,R`M'(t)=\lambda e^tM(t)\Rightarrow EX=\lambda;\qquad M''(t)=\big(\lambda e^t+\lambda^2e^{2t}\big)M(t)\Rightarrow EX^2=\lambda+\lambda^2`],
  [R`Wariancja`,'',R`Var X=\lambda+\lambda^2-\lambda^2=\lambda`]],ans:R`$e^{\lambda(e^t-1)}$, $EX=Var X=\lambda$`},
 {id:'M.5',q:'Wyprowadź MGF rozkładu wykładniczego $Exp(\\lambda)$ wraz z dziedziną, $EX$ i $Var X$. (Dokładnie zad. 4c z kolosa 2026 B, tam $\\lambda=\\frac15$.)',steps:[
  [R`Definicja`,R`Gęstość $\lambda e^{-\lambda x}$ dla $x\ge0$. Łączysz wykładniki: $e^{tx}e^{-\lambda x}=e^{-(\lambda-t)x}$.`,R`M(t)=\int_0^{\infty}e^{tx}\lambda e^{-\lambda x}dx=\lambda\int_0^{\infty}e^{-(\lambda-t)x}dx`],
  [R`DZIEDZINA`,R`Całka z $e^{-cx}$ do ∞ jest skończona tylko dla $c>0$, czyli $\lambda-t>0$. Dla $t\ge\lambda$ funkcja pod całką nie gaśnie → ∞.`,R`t<\lambda`],
  [R`Całka przez granicę`,'',R`\lambda\lim_{T\to\infty}\Big[\frac{e^{-(\lambda-t)x}}{-(\lambda-t)}\Big]_0^T=\lambda\Big(0+\frac1{\lambda-t}\Big)=\frac{\lambda}{\lambda-t}`],
  [R`Pochodne`,R`$\frac{\lambda}{\lambda-t}=\lambda(\lambda-t)^{-1}$; pochodna $(\lambda-t)^{-1}$ to $(\lambda-t)^{-2}$ (minus z potęgi razy minus z $-t$).`,R`M'(t)=\frac{\lambda}{(\lambda-t)^2}\Rightarrow EX=\frac1\lambda,\qquad M''(t)=\frac{2\lambda}{(\lambda-t)^3}\Rightarrow EX^2=\frac2{\lambda^2}`],
  [R`Wariancja i przykład z kolosa`,R`Dla $\lambda=\frac15$: $M(t)=\frac{1/5}{1/5-t}=\frac1{1-5t}$ dla $t<\frac15$, $ET=5$.`,R`Var X=\frac2{\lambda^2}-\frac1{\lambda^2}=\frac1{\lambda^2}`]],ans:R`$\frac{\lambda}{\lambda-t}$ dla $t<\lambda$; $EX=\frac1\lambda$, $Var=\frac1{\lambda^2}$`},
 {id:'M.6',q:'Wyprowadź MGF rozkładu jednostajnego $\\mathcal U(a,b)$ i odczytaj z niej $EX$, $EX^2$.',steps:[
  [R`Definicja`,'',R`M(t)=\int_a^b e^{tx}\frac{1}{b-a}dx=\frac{1}{b-a}\Big[\frac{e^{tx}}t\Big]_a^b=\frac{e^{tb}-e^{ta}}{t(b-a)}\quad(t\ne0),\qquad M(0)=1`],
  [R`Problem: M′(0) daje 0/0`,R`Wzór ma $t$ w mianowniku, więc różniczkowanie w zerze jest męczące. Zamiast tego rozwiń $e^{tb}$ i $e^{ta}$ w szereg Taylora.`,R`e^{tb}-e^{ta}=t(b-a)+\frac{t^2}{2}(b^2-a^2)+\frac{t^3}{6}(b^3-a^3)+\dots`],
  [R`Podziel i porównaj współczynniki`,R`Po podzieleniu przez $t(b-a)$ porównaj z $1+t\,EX+\frac{t^2}{2}EX^2+\dots$`,R`M(t)=1+t\cdot\frac{a+b}2+\frac{t^2}{2}\cdot\frac{a^2+ab+b^2}3+\dots\ \Rightarrow\ EX=\frac{a+b}2,\ EX^2=\frac{a^2+ab+b^2}3`],
  [R`Wariancja`,'',R`Var X=\frac{a^2+ab+b^2}3-\frac{(a+b)^2}4=\frac{(b-a)^2}{12}`]],ans:R`$\frac{e^{tb}-e^{ta}}{t(b-a)}$; $EX=\frac{a+b}2$, $Var=\frac{(b-a)^2}{12}$`}
];
module.exports={intro,tasks};
