
{
  const lab=document.querySelector('#dwumianowy-na-zywo');
  const svg=lab.querySelector('#binom-chart');
  const nInput=lab.querySelector('#binom-n'), pInput=lab.querySelector('#binom-p');
  const kInput=lab.querySelector('#binom-k'), fixed=lab.querySelector('#binom-fixed');
  const exact=lab.querySelector('#binom-exact'), cdf=lab.querySelector('#binom-cdf');
  const sumPanel=lab.querySelector('#binom-addition'), sumList=lab.querySelector('#binom-sum-list');
  const ns='http://www.w3.org/2000/svg';
  const pl=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:2});
  const probabilityLabel=p=>{
    const rounded=Math.round(p*10000)/100;
    if(p!==0&&rounded===0)return '< 0,01%';
    if(p<1&&rounded===100)return '> 99,99%';
    return pl.format(rounded)+'%';
  };
  const make=(shape,props={},text)=>{
    const node=document.createElementNS(ns,shape);
    Object.entries(props).forEach(([key,val])=>node.setAttribute(key,val));
    if(text!==undefined)node.textContent=text;
    return node;
  };
  const desc=svg.querySelector('desc'), layer=make('g');
  const stackLayer=make('g',{class:'binom-stack'});
  svg.append(layer,stackLayer);
  let geometry, last=null;
  // --- Składanie słupków w schodek (animacja dystrybuanty) ---
  const stackTools=lab.querySelector('#binom-stack-tools'), stackLive=lab.querySelector('#binom-stack-live');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let stack={placed:-1,slid:false,busy:false,token:0,ghosts:[]};
  const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
  const tween=(ms,fn,token)=>new Promise(resolve=>{
    if(reducedMotion.matches||ms<=0){fn(1);resolve(token===stack.token);return;}
    const start=performance.now();
    const tick=now=>{
      if(token!==stack.token){resolve(false);return;}
      const t=Math.min(1,(now-start)/ms);fn(ease(t));
      if(t<1)requestAnimationFrame(tick);else resolve(true);
    };
    requestAnimationFrame(tick);
  });
  function stopStack(){
    stack.token++;stack={placed:-1,slid:false,busy:false,token:stack.token,ghosts:[]};
    stackLayer.replaceChildren();svg.classList.remove('is-stacking');
    if(stackLive)stackLive.textContent='';
  }
  function partialPath(upTo){
    const {left,bottom,xFor,yFor,running}=last;
    return 'M '+left+' '+bottom+running.slice(0,upTo+1).map((v,i)=>' H '+xFor(i)+' V '+yFor(v)).join('')+' h '+Math.min(last.band*.5,18);
  }
  async function placeBar(i,ms){
    const {masses,running,xFor,yFor,barWidth,bottom}=last, token=stack.token;
    svg.classList.add('is-stacking');
    let trail=stackLayer.querySelector('.binom-stack-trail');
    if(!trail){trail=make('path',{class:'binom-stack-trail'});stackLayer.prepend(trail);}
    const base=i?running[i-1]:0, h=bottom-yFor(masses[i]);
    const ghost=make('rect',{x:xFor(i)-barWidth/2,y:bottom-h,width:barWidth,height:h,class:'binom-ghost'+(i%2?' odd':'')});
    ghost.append(make('title',{},'P(X = '+i+') = '+probabilityLabel(masses[i])));
    const label=make('text',{x:xFor(i),y:yFor(running[i])-6,'text-anchor':'middle',class:'binom-stack-label'},'+'+probabilityLabel(masses[i]));
    stackLayer.append(ghost,label);stack.ghosts.push(ghost);
    const lift=bottom-yFor(base);
    label.style.opacity=0;
    const ok=await tween(ms,t=>{ghost.setAttribute('y',bottom-h-lift*t);label.style.opacity=t;},token);
    if(!ok)return false;
    trail.setAttribute('d',partialPath(i));
    stack.placed=i;
    stackLive.textContent=i===0
      ? 'F(0) = P(X = 0) = '+probabilityLabel(masses[0])+'. Pierwszy słupek stoi na ziemi.'
      : 'F('+i+') = F('+(i-1)+') + P(X = '+i+') = '+probabilityLabel(running[i-1])+' + '+probabilityLabel(masses[i])+' = '+probabilityLabel(running[i])+'. Słupek '+i+' wskoczył na poprzednie — to jest skok schodka.';
    return true;
  }
  async function slideAll(ms){
    const {xFor,barWidth,k,running}=last, token=stack.token, target=xFor(k)-barWidth/2;
    stackLayer.querySelectorAll('.binom-stack-label').forEach(t=>t.remove());
    const from=stack.ghosts.map(g=>Number(g.getAttribute('x')));
    const ok=await tween(ms,t=>stack.ghosts.forEach((g,j)=>g.setAttribute('x',from[j]+(target-from[j])*t)),token);
    if(!ok)return false;
    stack.slid=true;
    stackLayer.append(make('circle',{cx:xFor(k),cy:last.yFor(running[k]),r:5,class:'binom-cdf-point'}));
    stackLive.textContent='Słupki od 0 do '+k+' (razem '+(k+1)+') zsunięte w jeden stos. Jego wysokość to F('+k+') = P(X ≤ '+k+') = '+probabilityLabel(running[k])+' — dokładnie kropka na schodku.';
    return true;
  }
  async function stepStack(){
    if(stack.busy||!last)return;
    if(!cdf.checked){cdf.checked=true;draw(true);}
    stack.busy=true;
    if(stack.slid){stopStack();stack.busy=true;}
    if(stack.placed<last.k)await placeBar(stack.placed+1,520);
    else await slideAll(700);
    stack.busy=false;
  }
  async function playStack(){
    if(!cdf.checked){cdf.checked=true;draw(true);}
    stopStack();
    if(!last)return;
    stack.busy=true;
    const per=Math.max(140,Math.min(560,3200/(last.k+1)));
    for(let i=0;i<=last.k;i++){
      if(!await placeBar(i,per))return;
      if(!await tween(Math.min(260,per*.5),()=>{},stack.token))return;
    }
    await slideAll(900);
    stack.busy=false;
  }
  function distribution(n,p) {
    if(p===0||p===1) return Array.from({length:n+1},(_,k)=>Number(k===(p===0?0:n)));
    let choose=1;
    return Array.from({length:n+1},(_,k)=>{
      if(k>0)choose*=(n-k+1)/k;
      return choose*p**k*(1-p)**(n-k);
    });
  }
  function draw(announce=false){
    stopStack();
    const n=nInput.valueAsNumber, p=pInput.valueAsNumber/100, cumulative=cdf.checked;
    kInput.max=n;
    const k=Math.min(n,kInput.valueAsNumber);
    if(kInput.valueAsNumber!==k)kInput.value=k;
    const masses=distribution(n,p);
    let accrued=0;
    const running=masses.map((m,i)=>{
      accrued+=m;
      return i===n?1:Math.min(1,accrued);
    });
    const selected=cumulative?running[k]:masses[k];
    lab.querySelector('#binom-n-value').value=n;
    lab.querySelector('#binom-p-value').value=pInput.value+'%';
    pInput.setAttribute('aria-valuetext',pInput.value+'%');
    lab.querySelector('#binom-k-value').value=k;
    lab.querySelector('#binom-selected').textContent=k;
    lab.querySelector('#binom-probability').textContent=probabilityLabel(selected);
    lab.querySelector('#binom-mean').textContent=pl.format(n*p);
    lab.querySelector('#binom-result-kind').textContent=cumulative?'Co najwyżej:':'Dokładnie:';
    lab.querySelector('#binom-result-variable').textContent='X';
    lab.querySelector('#binom-result-sign').textContent=cumulative?' ≤ ':' = ';
    lab.querySelector('#binom-scale').hidden=cumulative;
    lab.querySelector('#binom-legend').hidden=!cumulative;
    lab.querySelector('#binom-plot-note').textContent=cumulative
      ? 'Przesuń próg k. Wysokość schodka to suma pomarańczowych słupków, a skok w k ma wysokość słupka P(X = k). Oś pionowa: 0–100%.'
      : 'Kliknij słupek albo przesuń suwak k, aby odczytać jego wartość.';
    sumPanel.hidden=!cumulative;
    stackTools.hidden=!cumulative;
    if(cumulative){
      const terms=k<=4?Array.from({length:k+1},(_,i)=>'P(X = '+i+')').join(' + '):'P(X = 0) + P(X = 1) + … + P(X = '+k+')';
      lab.querySelector('#binom-sum-formula').textContent='F('+k+') = '+terms+' → '+probabilityLabel(selected);
      lab.querySelector('#binom-cdf-explain').textContent=k===0
        ? 'Próg 0 obejmuje tylko słupek 0. Zawsze wliczasz także sam próg.'
        : 'Zaczynasz od F('+(k-1)+') = '+probabilityLabel(running[k-1])+'. Dodajesz słupek '+k+' o masie '+probabilityLabel(masses[k])+' i dostajesz F('+k+').';
      const items=masses.slice(0,k+1).map((mass,i)=>{
        const li=document.createElement('li');
        li.textContent='P(X = '+i+') → '+probabilityLabel(mass);
        return li;
      });
      sumList.replaceChildren(...items);
    }
    desc.textContent='Liczba prób: '+n+'. Szansa sukcesu: '+pInput.value+'%. '+
      (cumulative?'Szansa na co najwyżej ':'Szansa na dokładnie ')+k+' sukcesów: '+probabilityLabel(selected)+'.';
    if(announce)lab.querySelector('#binom-status').textContent=desc.textContent;
    const width=Math.max(230,svg.clientWidth), height=Math.max(200,svg.clientHeight);
    const left=width<350?44:49, right=width-10, top=13, bottom=height-45;
    const band=(right-left)/(n+1), barWidth=Math.min(46,Math.max(1,band*.72));
    const max=Math.max(...masses);
    const ceiling=cumulative||fixed.checked?1:([.05,.1,.2,.3,.4,.5,.75,1].find(y=>max<=y+1e-12)||1);
    const yFor=value=>bottom-(bottom-top)*(value/ceiling);
    const xFor=i=>left+(i+.5)*band;
    svg.setAttribute('viewBox','0 0 '+width+' '+height);
    svg.setAttribute('data-axis-max',ceiling);
    geometry={left,right,top,bottom,band,n};
    const nodes=[];
    for(let i=0;i<=4;i++){
      const v=i*ceiling/4, y=yFor(v);
      nodes.push(make('line',{x1:left,x2:right,y1:y,y2:y,class:i===0?'binom-axis':'binom-grid'}));
      nodes.push(make('text',{x:left-6,y:y+4,'text-anchor':'end',class:'binom-tick'},pl.format(v*100)+'%'));
    }
    const tickEvery=band<23?Math.ceil(25/band):1;
    for(let i=0;i<=n;i++){
      const x=xFor(i), pmf=masses[i], y=yFor(pmf);
      const classes='binom-bar'+(i===k?' binom-selected':'')+(cumulative?(i<=k?' binom-in-sum':' binom-not-in-sum'):'');
      const rect=make('rect',{x:x-barWidth/2,y,width:barWidth,height:Math.max(0,bottom-y),class:classes,'data-k':i,'data-prob':pmf});
      rect.append(make('title',{},'k = '+i+': '+probabilityLabel(pmf)));
      nodes.push(rect);
      if(i===k&&pmf===0)nodes.push(make('line',{x1:x-barWidth/2,x2:x+barWidth/2,y1:bottom,y2:bottom,class:'binom-zero'}));
      if((i%tickEvery===0&&n-i>=tickEvery*.69)||i===n)nodes.push(make('text',{x,y:bottom+17,'text-anchor':'middle',class:'binom-tick'},String(i)));
    }
    if(cumulative){
      const path='M '+left+' '+bottom+running.map((v,i)=>' H '+xFor(i)+' V '+yFor(v)).join('')+' H '+right;
      nodes.push(make('path',{d:path,class:'binom-cdf-line'}));
      nodes.push(make('line',{x1:xFor(k),x2:xFor(k),y1:yFor(running[k]),y2:bottom,class:'binom-cdf-guide'}));
      const dot=make('circle',{cx:xFor(k),cy:yFor(running[k]),r:4.5,class:'binom-cdf-point','data-cdf':running[k]});
      dot.append(make('title',{},'F('+k+') = '+probabilityLabel(running[k])));
      nodes.push(dot);
    }
    nodes.push(make('text',{x:(left+right)/2,y:height-9,'text-anchor':'middle',class:'binom-axis-caption'},'Liczba sukcesów k'));
    layer.replaceChildren(...nodes);
    last={masses,running,k,n,xFor,yFor,barWidth,bottom,left,right,band};
  }
  lab.querySelector('#binom-stack-play').addEventListener('click',playStack);
  lab.querySelector('#binom-stack-step').addEventListener('click',stepStack);
  lab.querySelector('#binom-stack-reset').addEventListener('click',stopStack);
  lab.querySelector('.binom-settings').hidden=false;
  lab.querySelector('.binom-results').hidden=false;
  svg.removeAttribute('hidden');
  [nInput,pInput,kInput].forEach(control=>{
    control.addEventListener('input',()=>draw());
    control.addEventListener('change',()=>draw(true));
  });
  [fixed,exact,cdf].forEach(control=>control.addEventListener('change',()=>draw(true)));
  svg.addEventListener('click',e=>{
    if(!geometry)return;
    const rect=svg.getBoundingClientRect();
    const x=e.clientX-rect.left,y=e.clientY-rect.top;
    const {left,right,top,bottom,band,n}=geometry;
    if(x<left||x>=right||y<top||y>bottom+20)return;
    kInput.value=Math.min(n,Math.floor((x-left)/band));
    draw(true);
  });
  document.querySelectorAll('.binom-preset').forEach(button=>{
    button.hidden=false;
    button.addEventListener('click',()=>{
      nInput.value=button.dataset.n;
      pInput.value=button.dataset.p;
      kInput.max=button.dataset.n;
      kInput.value=button.dataset.k;
      (button.dataset.mode==='cdf'?cdf:exact).checked=true;
      draw(true);
      lab.scrollIntoView();
      nInput.focus({preventScroll:true});
    });
  });
  draw();
  if(typeof ResizeObserver==='function')new ResizeObserver(()=>draw()).observe(svg);
  else window.addEventListener('resize',()=>draw());
}

