
/* ===== MGF: kroki + wykres M(t) ===== */
(()=>{
const sec=document.getElementById('mgf');if(!sec)return;
sec.querySelectorAll('.mg-task').forEach(t=>{const li=[...t.querySelectorAll('.mg-steps>li')];const cnt=t.querySelector('.mg-cnt');const ans=t.querySelector('.mg-ans');const nx=t.querySelector('.mg-next');
 const paint=()=>{const n=li.filter(l=>!l.hidden).length;cnt.textContent='krok '+n+' / '+li.length;const end=n===li.length;ans.hidden=!end;nx.disabled=end;};
 nx.addEventListener('click',()=>{const h=li.find(l=>l.hidden);if(h){h.hidden=false;h.classList.add('mg-in');}paint();});
 t.querySelector('.mg-all').addEventListener('click',()=>{li.forEach(l=>l.hidden=false);paint();});paint();});
const svg=sec.querySelector('.mg-svg');if(!svg)return;
const sel=sec.querySelector('.mg-dist'),par=sec.querySelector('.mg-par'),pval=sec.querySelector('.mg-pval'),plab=sec.querySelector('.mg-plab'),read=sec.querySelector('.mg-read');
const D={geom:{lab:'θ',min:.1,max:.9,st:.05,v:.5,M:(t,p)=>{const q=(1-p)*Math.exp(t);return q<1?p*Math.exp(t)/(1-q):Infinity;},E:p=>1/p,dom:p=>-Math.log(1-p),Et:'1/θ',domT:'t < −ln(1−θ)'},
 exp:{lab:'λ',min:.2,max:2,st:.1,v:1,M:(t,l)=>t<l?l/(l-t):Infinity,E:l=>1/l,dom:l=>l,Et:'1/λ',domT:'t < λ'},
 pois:{lab:'λ',min:.2,max:3,st:.1,v:1,M:(t,l)=>Math.exp(l*(Math.exp(t)-1)),E:l=>l,dom:()=>null,Et:'λ',domT:'każde t'},
 bin:{lab:'θ',min:.1,max:.9,st:.05,v:.5,M:(t,p)=>(p*Math.exp(t)+1-p)**5,E:p=>5*p,dom:()=>null,Et:'5θ',domT:'każde t'}};
const W=560,H=300,L=40,Rr=20,T=14,B=30,t0=-1.5,t1=1.5,y0=0,y1=4;
const X=t=>L+(t-t0)/(t1-t0)*(W-L-Rr),Y=y=>H-B-(y-y0)/(y1-y0)*(H-T-B);
const f=x=>(+x).toFixed(2).replace('.',',');
function setDist(){const d=D[sel.value];par.min=d.min;par.max=d.max;par.step=d.st;par.value=d.v;plab.textContent=d.lab;draw();}
function draw(){const d=D[sel.value],p=+par.value;pval.textContent=f(p);
 let s='';for(let y=0;y<=4;y++)s+='<line x1="'+L+'" x2="'+(W-Rr)+'" y1="'+Y(y)+'" y2="'+Y(y)+'" class="mg-grid-l"/><text x="'+(L-8)+'" y="'+(Y(y)+4)+'" text-anchor="end" class="mg-ax">'+y+'</text>';
 for(let t=-1.5;t<=1.51;t+=.5)s+='<text x="'+X(t)+'" y="'+(H-10)+'" text-anchor="middle" class="mg-ax">'+f(t).replace(',00','').replace(',50',',5')+'</text>';
 s+='<line x1="'+X(0)+'" x2="'+X(0)+'" y1="'+T+'" y2="'+(H-B)+'" class="mg-axis"/><text x="'+(W-Rr)+'" y="'+(H-B-6)+'" text-anchor="end" class="mg-ax">t</text>';
 const dom=d.dom(p);if(dom!=null&&dom<t1){s+='<rect x="'+X(dom)+'" y="'+T+'" width="'+(W-Rr-X(dom))+'" height="'+(H-T-B)+'" class="mg-out"/><line x1="'+X(dom)+'" x2="'+X(dom)+'" y1="'+T+'" y2="'+(H-B)+'" class="mg-wall"/><text x="'+(X(dom)+6)+'" y="'+(T+14)+'" class="mg-wall-t">poza dziedziną: M = ∞</text>';}
 let path='',on=false;for(let i=0;i<=600;i++){const t=t0+(t1-t0)*i/600;const m=d.M(t,p);if(!isFinite(m)||m>y1+1){on=false;continue;}path+=(on?'L':'M')+X(t).toFixed(1)+' '+Y(Math.min(m,y1+1)).toFixed(1);on=true;}
 const E=d.E(p);s+='<clipPath id="mgclip"><rect x="'+L+'" y="'+T+'" width="'+(W-L-Rr)+'" height="'+(H-T-B)+'"/></clipPath><g clip-path="url(#mgclip)"><line x1="'+X(t0)+'" y1="'+Y(1+E*t0)+'" x2="'+X(t1)+'" y2="'+Y(1+E*t1)+'" class="mg-tan"/><path d="'+path+'" class="mg-curve"/></g>';
 s+='<circle cx="'+X(0)+'" cy="'+Y(1)+'" r="5" class="mg-dot"/><text x="'+(X(0)+8)+'" y="'+(Y(1)+18)+'" class="mg-lbl">M(0) = 1</text>';
 svg.innerHTML=s;
 read.innerHTML='Nachylenie stycznej w zerze = <b>EX = '+d.Et+' = '+f(E)+'</b> · dziedzina: <b>'+d.domT+(dom!=null?' = '+f(dom):'')+'</b>. Przesuń suwak: '+(dom!=null?'im mniejsze '+d.lab+', tym bliżej ściana i tym bardziej stroma krzywa (większa średnia).':'tu szereg jest zbieżny dla każdego t — brak ściany.');}
sel.addEventListener('change',setDist);par.addEventListener('input',draw);setDist();
})();
/* ===== Rozkłady: tryb fiszek ===== */
(()=>{const sec=document.getElementById('rozklady');if(!sec)return;
const btns=[...sec.querySelectorAll('[data-hide]')];
const setCol=(key,on)=>{sec.querySelectorAll('td[data-col="'+key+'"]').forEach(td=>{td.classList.toggle('rz-hidden',on);td.classList.remove('rz-shown');});const b=sec.querySelector('[data-hide="'+key+'"]');b.setAttribute('aria-pressed',String(on));};
btns.forEach(b=>b.addEventListener('click',()=>setCol(b.dataset.hide,b.getAttribute('aria-pressed')!=='true')));
sec.querySelector('.rz-all').addEventListener('click',()=>btns.forEach(b=>setCol(b.dataset.hide,true)));sec.querySelector('.rz-reset').addEventListener('click',()=>btns.forEach(b=>setCol(b.dataset.hide,false)));
sec.querySelector('.rz-table').addEventListener('click',e=>{const td=e.target.closest('td.rz-hidden');if(td)td.classList.toggle('rz-shown');});
})();
/* ===== Rozkłady: ukrywanie spoza zagadnień ===== */
(()=>{const sec=document.getElementById('rozklady');if(!sec)return;const b=sec.querySelector('.rz-offbtn');if(!b)return;
const set=on=>{sec.classList.toggle('rz-hide-off',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'🚫 Bez spoza zagadnień':'🚫 Bez spoza zagadnień';try{localStorage.setItem('rz-hide-off',on?'1':'0');}catch(e){}
 const sel=sec.querySelector('tr.rz-sel');if(on&&sel&&sel.classList.contains('rz-offr'))sec.querySelector('tr[data-k="bin"]')?.click();};
let init=false;try{init=localStorage.getItem('rz-hide-off')==='1';}catch(e){}
b.addEventListener('click',()=>set(!sec.classList.contains('rz-hide-off')));setTimeout(()=>set(init),0);})();

/* ===== Rozkłady: tylko te z kolosów ===== */
(()=>{const sec=document.getElementById('rozklady');if(!sec)return;const b=sec.querySelector('.rz-wasbtn');if(!b)return;
b.addEventListener('click',()=>{const on=!sec.classList.contains('rz-only-was');sec.classList.toggle('rz-only-was',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'🎯 Najważniejsze':'🎯 Najważniejsze';
 const sel=sec.querySelector('tr.rz-sel');if(on&&sel&&!sel.classList.contains('rz-was'))sec.querySelector('tr[data-k="geom"]')?.click();});b.click();})();
