
/* ===== Rozkłady: interaktywny wykres ===== */
(()=>{
const sec=document.getElementById('rozklady');if(!sec)return;
const svg=sec.querySelector('.rz-svg'),title=sec.querySelector('.rz-ch-title'),pbox=sec.querySelector('.rz-params'),stats=sec.querySelector('.rz-stats'),hov=sec.querySelector('.rz-hover'),life=sec.querySelector('.rz-life'),trap=sec.querySelector('.rz-trap'),chart=sec.querySelector('.rz-chart');
const fmt=(x,d=3)=>{if(!isFinite(x))return '∞';const s=(+x.toFixed(d)).toString();return s.replace('.',',');};
// log-gamma (Lanczos)
const LG=[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61503916999185,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
const lgamma=z=>{if(z<0.5)return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*z)))-lgamma(1-z);z-=1;let x=0.99999999999980993;for(let i=0;i<8;i++)x+=LG[i]/(z+i+1);const t=z+7.5;return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x);};
const lchoose=(n,k)=>lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1);
// definicje: params [klucz, etykieta, min, max, krok, domyślna]; disc → pts(P) zwraca [[x,p]]; cont → f(x,P), range(P)
const D={
 one:{disc:1,par:[['x0','x₀',-3,3,1,2]],pts:P=>[[P.x0,1]],E:P=>P.x0,V:()=>0},
 two:{disc:1,par:[['x1','x₁',-3,6,1,1],['x2','x₂',-3,6,1,4],['th','θ',.05,.95,.05,.3]],pts:P=>P.x1===P.x2?[[P.x1,1]]:[[P.x1,P.th],[P.x2,1-P.th]],E:P=>P.th*P.x1+(1-P.th)*P.x2,V:P=>P.th*(1-P.th)*(P.x1-P.x2)**2},
 bern:{disc:1,par:[['th','θ',.05,.95,.05,.3]],pts:P=>[[0,1-P.th],[1,P.th]],E:P=>P.th,V:P=>P.th*(1-P.th)},
 dunif:{disc:1,par:[['n','n',2,12,1,6]],pts:P=>Array.from({length:P.n},(_,i)=>[i+1,1/P.n]),E:P=>(P.n+1)/2,V:P=>(P.n*P.n-1)/12,note:'wartości 1, 2, …, n (jak kostka)'},
 bin:{disc:1,par:[['n','n',1,40,1,10],['th','θ',.05,.95,.05,.3]],pts:P=>Array.from({length:P.n+1},(_,k)=>[k,Math.exp(lchoose(P.n,k)+k*Math.log(P.th)+(P.n-k)*Math.log(1-P.th))]),E:P=>P.n*P.th,V:P=>P.n*P.th*(1-P.th)},
 geom:{disc:1,par:[['th','θ',.05,.95,.05,.3]],pts:P=>{const a=[];for(let k=1;k<=60;k++){const p=(1-P.th)**(k-1)*P.th;a.push([k,p]);if(k>4&&p<1e-3)break;}return a;},E:P=>1/P.th,V:P=>(1-P.th)/P.th**2},
 pois:{disc:1,par:[['la','λ',.2,15,.1,3]],pts:P=>{const a=[];for(let k=0;k<=80;k++){const p=Math.exp(-P.la+k*Math.log(P.la)-lgamma(k+1));a.push([k,p]);if(k>P.la+3&&p<1e-3)break;}return a;},E:P=>P.la,V:P=>P.la},
 unif:{par:[['a','a',-3,3,.5,1],['b','b',-2,6,.5,4]],fix:P=>{if(P.b<=P.a)P.b=P.a+.5;},f:(x,P)=>x>=P.a&&x<=P.b?1/(P.b-P.a):0,range:P=>[P.a-1,P.b+1],E:P=>(P.a+P.b)/2,V:P=>(P.b-P.a)**2/12},
 exp:{par:[['la','λ',.2,3,.1,1]],f:(x,P)=>x<0?0:P.la*Math.exp(-P.la*x),range:P=>[-.3/P.la,6/P.la],E:P=>1/P.la,V:P=>1/P.la**2},
 gamma:{par:[['s','s',1,10,.5,3],['r','r',.2,3,.1,1]],f:(x,P)=>x<=0?0:Math.exp(P.s*Math.log(P.r)-lgamma(P.s)+(P.s-1)*Math.log(x)-P.r*x),range:P=>[-.2*P.s/P.r,(P.s+5*Math.sqrt(P.s))/P.r],E:P=>P.s/P.r,V:P=>P.s/P.r**2},
 chi2:{par:[['n','n',1,20,1,4]],f:(x,P)=>x<=0?0:Math.exp((P.n/2-1)*Math.log(x)-x/2-(P.n/2)*Math.log(2)-lgamma(P.n/2)),range:P=>[-.5,P.n+5*Math.sqrt(2*P.n)],E:P=>P.n,V:P=>2*P.n},
 norm:{par:[['mu','μ',-3,3,.25,0],['sg','σ',.3,3,.1,1]],f:(x,P)=>Math.exp(-((x-P.mu)**2)/(2*P.sg**2))/(P.sg*Math.sqrt(2*Math.PI)),range:P=>[P.mu-4*P.sg,P.mu+4*P.sg],E:P=>P.mu,V:P=>P.sg**2}
};
let cur=null,P={},mode='p',geo=null;
const W=640,H=250,L=44,Rr=14,T=14,B=28;
function niceTicks(lo,hi,n){const span=hi-lo;const st=Math.pow(10,Math.floor(Math.log10(span/n)));const m=[1,2,5,10].find(m=>span/(st*m)<=n)*st;const a=[];for(let v=Math.ceil(lo/m)*m;v<=hi+1e-9;v+=m)a.push(+v.toFixed(10));return a;}
function draw(){const d=D[cur];d.fix&&d.fix(P);
 const E=d.E(P),V=d.V(P),sd=Math.sqrt(V);
 let lo,hi,ymax,s='',pts=null,grid=null;
 if(d.disc){pts=d.pts(P);const xs=pts.map(p=>p[0]);lo=Math.min(...xs)-1;hi=Math.max(...xs)+1;
  if(mode==='p')ymax=Math.max(...pts.map(p=>p[1]))*1.15;else ymax=1.08;}
 else{[lo,hi]=d.range(P);const N=500;grid=[];let F=0,prev=null;for(let i=0;i<=N;i++){const x=lo+(hi-lo)*i/N;let f=d.f(x,P);if(!isFinite(f))f=0;if(prev)F+=(f+prev[1])/2*(x-prev[0]);grid.push([x,f,Math.min(F,1)]);prev=[x,f];}
  if(cur==='unif'){let F2=0;grid.forEach(g=>{g[2]=g[0]<P.a?0:g[0]>P.b?1:(g[0]-P.a)/(P.b-P.a);});}
  if(mode==='p'){ymax=Math.min(Math.max(...grid.map(g=>g[1])),2.5)*1.15;}else ymax=1.08;}
 const X=x=>L+(x-lo)/(hi-lo)*(W-L-Rr),Y=y=>H-B-y/ymax*(H-T-B);
 geo={X,Y,lo,hi,ymax,pts,grid,inv:px=>lo+(px-L)/(W-L-Rr)*(hi-lo)};
 niceTicks(0,ymax,4).forEach(y=>{s+='<line class="rz-gl" x1="'+L+'" x2="'+(W-Rr)+'" y1="'+Y(y)+'" y2="'+Y(y)+'"/><text class="rz-ax" x="'+(L-6)+'" y="'+(Y(y)+4)+'" text-anchor="end">'+fmt(y,2)+'</text>';});
 const xt=d.disc&&hi-lo<=26?Array.from({length:Math.round(hi-lo)+1},(_,i)=>lo+i).filter(v=>Number.isInteger(v)):niceTicks(lo,hi,8);
 xt.forEach(x=>{s+='<text class="rz-ax" x="'+X(x)+'" y="'+(H-9)+'" text-anchor="middle">'+fmt(x,2)+'</text>';});
 s+='<line class="rz-gl" x1="'+L+'" x2="'+(W-Rr)+'" y1="'+Y(0)+'" y2="'+Y(0)+'" style="stroke:var(--muted)"/>';
 // pasek ±σ i średnia
 if(sd>0){const a=Math.max(lo,E-sd),b=Math.min(hi,E+sd);s+='<rect class="rz-band" x="'+X(a)+'" y="'+T+'" width="'+Math.max(0,X(b)-X(a))+'" height="'+(H-T-B)+'"/>';}
 if(mode==='p'){
  if(d.disc){const bw=Math.max(3,Math.min(26,(W-L-Rr)/(hi-lo)*.55));pts.forEach(([x,p])=>{s+='<rect class="rz-bar" x="'+(X(x)-bw/2)+'" y="'+Y(p)+'" width="'+bw+'" height="'+(Y(0)-Y(p))+'" rx="2"/>';});}
  else{let path='M'+X(lo)+' '+Y(0);grid.forEach(([x,f])=>{path+='L'+X(x).toFixed(1)+' '+Y(Math.min(f,ymax)).toFixed(1);});path+='L'+X(hi)+' '+Y(0)+'Z';s+='<path class="rz-cont-a" d="'+path+'"/>';}
 }else{
  if(d.disc){let acc=0,path='M'+X(lo)+' '+Y(0);pts.forEach(([x,p])=>{path+='L'+X(x)+' '+Y(acc);acc+=p;path+='L'+X(x)+' '+Y(Math.min(acc,1));s+='<circle class="rz-dot2" cx="'+X(x)+'" cy="'+Y(Math.min(acc,1))+'" r="3.5"/>';});path+='L'+X(hi)+' '+Y(Math.min(acc,1));s='<path class="rz-Fline" d="'+path+'"/>'+s;}
  else{let path='';grid.forEach(([x,,F],i)=>{path+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(F).toFixed(1);});s+='<path class="rz-Fline" d="'+path+'"/>';}
 }
 if(E>=lo&&E<=hi)s+='<line class="rz-mean" x1="'+X(E)+'" x2="'+X(E)+'" y1="'+T+'" y2="'+Y(0)+'"/><text class="rz-ax" x="'+(X(E)+5)+'" y="'+(T+11)+'" style="fill:oklch(48% .14 55);font-weight:700">E X</text>';
 s+='<g class="rz-hov-g"></g>';
 svg.innerHTML=s;
 stats.innerHTML='<div>E X<b>'+fmt(E)+'</b></div><div>Var X<b>'+fmt(V)+'</b></div><div>σ<b>'+fmt(sd)+'</b></div>';
 pbox.querySelectorAll('label').forEach(l=>{l.querySelector('b').textContent=fmt(P[l.dataset.p],2);l.querySelector('input').value=P[l.dataset.p];});
}
function hover(e){if(!geo)return;const r=svg.getBoundingClientRect();const px=(e.clientX-r.left)/r.width*W;let x=geo.inv(px);const d=D[cur];const g=svg.querySelector('.rz-hov-g');if(!g)return;
 let txt,yv,xv=x;
 if(d.disc){const near=geo.pts.reduce((b,p)=>Math.abs(p[0]-x)<Math.abs(b[0]-x)?p:b,geo.pts[0]);xv=Math.abs(near[0]-x)<.5?near[0]:x;const F=geo.pts.filter(p=>p[0]<=xv+1e-9).reduce((s,p)=>s+p[1],0);const pk=geo.pts.find(p=>p[0]===xv);
  txt=(pk?'P(X = '+fmt(xv,2)+') = '+fmt(pk[1],4)+' · ':'')+'F('+fmt(xv,2)+') = P(X ≤ '+fmt(xv,2)+') = '+fmt(F,4);yv=mode==='p'?(pk?pk[1]:0):F;}
 else{const i=Math.max(0,Math.min(geo.grid.length-1,Math.round((x-geo.lo)/(geo.hi-geo.lo)*(geo.grid.length-1))));const [gx,f,F]=geo.grid[i];xv=gx;txt='x = '+fmt(gx,2)+' · f(x) = '+fmt(f,4)+' · F(x) = '+fmt(F,4)+'  (f to gęstość, nie prawdopodobieństwo!)';yv=mode==='p'?Math.min(f,geo.ymax):F;}
 g.innerHTML='<line class="rz-cur" x1="'+geo.X(xv)+'" x2="'+geo.X(xv)+'" y1="'+T+'" y2="'+geo.Y(0)+'"/><circle class="rz-dot2" cx="'+geo.X(xv)+'" cy="'+geo.Y(yv)+'" r="5"/>';hov.textContent=txt;}
svg.addEventListener('pointermove',hover);svg.addEventListener('pointerleave',()=>{const g=svg.querySelector('.rz-hov-g');if(g)g.innerHTML='';hov.textContent='Najedź myszką na wykres.';});
function select(tr,scroll){const k=tr.dataset.k;if(!D[k])return;cur=k;P={};const d=D[k];
 sec.querySelectorAll('tbody tr').forEach(r=>r.classList.toggle('rz-sel',r===tr));
 title.innerHTML=tr.querySelector('.rz-name b').outerHTML+' '+tr.querySelector('.rz-sym').innerHTML+(d.note?' <small class="muted">'+d.note+'</small>':'');
 pbox.innerHTML=d.par.map(([key,lab,mi,ma,st,v])=>{P[key]=v;return '<label data-p="'+key+'"><span>'+lab+'</span><input type="range" min="'+mi+'" max="'+ma+'" step="'+st+'" value="'+v+'"><b></b></label>';}).join('');
 pbox.querySelectorAll('label').forEach(l=>l.querySelector('input').addEventListener('input',e=>{P[l.dataset.p]=+e.target.value;draw();}));
 life.innerHTML='🎲 <b>Analogia:</b> '+tr.dataset.life;trap.innerHTML='⚠️ '+tr.dataset.trap;
 draw();if(scroll){const r=chart.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight)chart.scrollIntoView({behavior:'smooth',block:'start'});}}
sec.querySelector('tbody').addEventListener('click',e=>{if(e.target.closest('td.rz-hidden'))return;const tr=e.target.closest('tr');if(tr)select(tr,true);});
sec.querySelector('tbody').addEventListener('keydown',e=>{if(e.key==='Enter'){const tr=e.target.closest('tr');if(tr)select(tr,true);}});
sec.querySelectorAll('.rz-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;sec.querySelectorAll('.rz-mode button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();}));
select(sec.querySelector('tbody tr[data-k="bin"]'),false);
})();
/* Historie → wykres */
(()=>{const sec=document.getElementById('rozklady');if(!sec)return;
sec.querySelectorAll('.rz-st-go').forEach(b=>b.addEventListener('click',()=>{const k=b.closest('.rz-st').dataset.k;sec.querySelector('tbody tr[data-k="'+k+'"]')?.click();document.getElementById('rz-chart')?.scrollIntoView({behavior:'smooth',block:'start'});}));
const mark=()=>{const k=sec.querySelector('tbody tr.rz-sel')?.dataset.k;sec.querySelectorAll('.rz-st').forEach(c=>c.classList.toggle('rz-st-on',c.dataset.k===k));};
new MutationObserver(mark).observe(sec.querySelector('tbody'),{subtree:true,attributes:true,attributeFilter:['class']});mark();})();

/* Wyprowadzenia: krok po kroku */
document.querySelectorAll('.rz-der-b').forEach(bl=>{const li=[...bl.querySelectorAll('ol>li')],cnt=bl.querySelector('.rz-der-ctl span'),nx=bl.querySelector('.rz-der-next');
 const paint=()=>{const n=li.filter(l=>!l.hidden).length;cnt.textContent='krok '+n+' / '+li.length+(n===li.length?' ✓':'');nx.disabled=n===li.length;};
 nx.addEventListener('click',()=>{const h=li.find(l=>l.hidden);if(h){h.hidden=false;h.classList.add('mg-in');}paint();});
 bl.querySelector('.rz-der-all').addEventListener('click',()=>{li.forEach(l=>l.hidden=false);paint();});paint();});
/* Zwijanie pojedynczej karty rozkładu */
(()=>{const KEY='rz-st-closed';let closed;try{closed=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));}catch(e){closed=new Set();}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...closed]));}catch(e){}};
document.querySelectorAll('.rz-st').forEach(c=>{const h=c.querySelector('header');if(!h)return;const b=document.createElement('button');b.type='button';b.className='rz-st-tgl';
 const set=(on,store=true)=>{c.classList.toggle('rz-st-closed',on);b.textContent=on?'▸ Rozwiń':'▾ Zwiń';b.setAttribute('aria-expanded',String(!on));if(store){on?closed.add(c.dataset.k):closed.delete(c.dataset.k);save();}};
 b.addEventListener('click',e=>{e.stopPropagation();set(!c.classList.contains('rz-st-closed'));});
 h.addEventListener('click',e=>{if(c.classList.contains('rz-st-closed')&&!e.target.closest('button'))set(false);});
 h.append(b);set(closed.has(c.dataset.k),false);});})();

/* Dystrybuanta: wybór sposobu */
document.querySelectorAll('.rz-cdf-tabs').forEach(tb=>{const box=tb.parentElement;tb.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));box.querySelectorAll(':scope > .rz-cdf-steps[data-m]').forEach(p=>p.hidden=p.dataset.m!==b.dataset.m);}));});

/* Ćwiczenie: rozpoznaj rozkład — losowe 15 z 50 */
(()=>{const box=document.getElementById('rozpoznaj-rozklad');if(!box)return;const list=box.querySelector('.rp-list'),score=box.querySelector('.rp-score');const N=15;
const all=()=>[...list.children],shown=()=>all().filter(li=>!li.hidden);
const paint=()=>{const s=shown();const ok=s.filter(i=>i.classList.contains('rp-ok')).length,done=s.filter(i=>i.classList.contains('rp-done')).length;
 score.textContent=ok+' / '+s.length+' trafionych'+(done?' · odpowiedziano '+done:'')+(done===s.length?(ok===s.length?' — komplet! 🔥':' — losuj nowe'):'')+' (pula: '+all().length+')';};
const clear=li=>{li.classList.remove('rp-done','rp-ok','rp-bad');li.querySelectorAll('button').forEach(x=>x.classList.remove('is-ok','is-bad'));li.querySelector('.rp-fb').hidden=true;};
const draw=()=>{const a=all();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}a.forEach((li,k)=>{clear(li);li.hidden=k>=N;list.append(li);});paint();};
list.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const li=b.closest('.rp-item');if(li.classList.contains('rp-done'))return;
 const good=b.dataset.k===li.dataset.a;li.classList.add('rp-done',good?'rp-ok':'rp-bad');b.classList.add(good?'is-ok':'is-bad');
 if(!good)li.querySelector('button[data-k="'+li.dataset.a+'"]').classList.add('is-ok');li.querySelector('.rp-fb').hidden=false;paint();});
box.querySelector('.rp-reset').addEventListener('click',()=>{shown().forEach(clear);paint();});
box.querySelector('.rp-shuffle').addEventListener('click',draw);
draw();})();
