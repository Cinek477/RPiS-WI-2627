'use strict';
// Z lokalnego Zeszyt-RPiS.html robi wersję do publikacji:
// przepisane polecenia (skrypt, arkusze) zastępuje linkami do źródeł.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
let s=fs.readFileSync(path.join(root,'Zeszyt-RPiS.html'),'utf8');
const OPEN='<div class="task">';
const endOfDiv=from=>{const re=/<div\b|<\/div>/g;re.lastIndex=from;let depth=0,m;while((m=re.exec(s))){depth+=m[0]==='</div>'?-1:1;if(!depth)return re.lastIndex;}throw Error('Niedomknięty div');};
let out='',pos=0,n=0,i;
while((i=s.indexOf(OPEN,pos))>=0){
  const end=endOfDiv(i);
  const m=/<a (?:class="s2-source" )?href="(https:[^"]+)">(?:Polecenie w skrypcie ↗|Oryginalne polecenie ↗|Źródło polecenia)<\/a>/.exec(s.slice(end));
  if(!m||s.slice(end,end+m.index).includes(OPEN))throw Error('Zadanie bez źródła przy znaku '+i);
  const where=m[1].includes('smolka')?'w skrypcie Smołki':'w materiałach Achtelika';
  out+=s.slice(pos,i)+OPEN+'<p><a href="'+m[1]+'" target="_blank" rel="noopener"><strong>Przeczytaj polecenie '+where+' ↗</strong></a></p></div>';
  pos=end;n++;
}
s=out+s.slice(pos);
fs.writeFileSync(path.join(root,'Zeszyt-RPiS-Publiczny.html'),s);
console.log('Zastąpiono poleceń:',n);
