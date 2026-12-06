function reduce(n,d){let a=Math.abs(n),b=d;while(b){let t=a%b;a=b;b=t;}return d/a===1?String(n/a):`${n/a}/${d/a}`;}
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function make(q,c,wrong,why,visual=''){let opts=shuffle([...new Set([String(c),...wrong.map(String)])]).slice(0,4);if(!opts.includes(String(c)))opts[0]=String(c);if(opts.length!==4)throw Error('Alternativas insuficientes: '+q);return {q,c:String(c),opts:shuffle(opts),why,visual};}
function num(q,c,why,visual=''){let d=Math.max(1,Math.min(9,Math.floor(Math.abs(c)/5)));let a=new Set([c]);for(let off of shuffle([d,-d,d+1,-d-1,2*d,-2*d,1,-1,3*d])){if(c+off>=0)a.add(c+off);if(a.size===4)break;}for(let i=1;a.size<4;i++)a.add(c+i);return make(q,c,[...a].slice(1),why,visual);}
function groups(n,k,icon='● '){if(n>6||k>8)return '';return Array.from({length:n},()=>'<span class="group">'+icon.repeat(k)+'</span>').join('');}

function shapeSvg(name){
  const map={
    'triângulo':'<svg viewBox="0 0 140 110" class="geo-svg" aria-hidden="true"><polygon points="70,12 126,96 14,96" fill="#ece7f4" stroke="#624879" stroke-width="5"/></svg>',
    'quadrado':'<svg viewBox="0 0 140 110" class="geo-svg" aria-hidden="true"><rect x="30" y="14" width="80" height="80" fill="#ece7f4" stroke="#624879" stroke-width="5" rx="4"/></svg>',
    'pentágono':'<svg viewBox="0 0 140 110" class="geo-svg" aria-hidden="true"><polygon points="70,10 120,46 101,98 39,98 20,46" fill="#ece7f4" stroke="#624879" stroke-width="5"/></svg>',
    'hexágono':'<svg viewBox="0 0 140 110" class="geo-svg" aria-hidden="true"><polygon points="45,12 95,12 126,55 95,98 45,98 14,55" fill="#ece7f4" stroke="#624879" stroke-width="5"/></svg>',
    'octógono':'<svg viewBox="0 0 140 110" class="geo-svg" aria-hidden="true"><polygon points="42,10 98,10 126,38 126,72 98,100 42,100 14,72 14,38" fill="#ece7f4" stroke="#624879" stroke-width="5"/></svg>'
  };
  return map[name]||'';
}
function rectSvg(a,b,mode){
  const w=104,h=68;
  const inner=mode==='area'
    ? '<text x="70" y="62" text-anchor="middle" font-size="18" fill="#624879">base × altura</text>'
    : '<text x="70" y="62" text-anchor="middle" font-size="18" fill="#624879">some os 4 lados</text>';
  return `<svg viewBox="0 0 170 130" class="geo-svg" aria-hidden="true"><rect x="24" y="24" width="${w}" height="${h}" fill="#ece7f4" stroke="#624879" stroke-width="5" rx="4"/><text x="76" y="18" text-anchor="middle" font-size="16" fill="#624879">${a} cm</text><text x="12" y="66" text-anchor="middle" font-size="16" fill="#624879" transform="rotate(-90 12 66)">${b} cm</text>${inner}</svg>`;
}
function question(id,l,i){let a,b,c,n,d,k,x;switch(id){
case 'add':a=rnd(l===1?1:l===2?10:100,l===1?9:l===2?89:599);b=rnd(l===1?1:l===2?10:100,l===1?9:l===2?89:399);c=a+b;return num(`${a} + ${b} = ?`,c,`Juntando ${a} com ${b}, chegamos a ${c}.`,l===1?'<span class="group">'+'● '.repeat(a)+'</span><span class="group">'+'● '.repeat(b)+'</span>':'');
case 'sub':a=rnd(l===1?5:l===2?20:110,l===1?20:l===2?99:700);b=rnd(1,a-1);c=a-b;return num(`${a} − ${b} = ?`,c,`Comece com ${a} e retire ${b}. Sobram ${c}. Você pode conferir: ${c} + ${b} = ${a}.`);
case 'mul':a=rnd(2,l===1?5:l===2?10:19);b=rnd(2,l===1?5:l===2?10:19);c=a*b;return num(`${a} × ${b} = ?`,c,`São ${a} grupos de ${b}. Somando ${b} ${a} vezes, chegamos a ${c}.`,l===1?groups(a,b):'');
case 'div':b=rnd(2,l===1?5:l===2?10:19);c=rnd(2,l===1?5:l===2?10:19);a=b*c;return num(`${a} ÷ ${b} = ?`,c,`Ao repartir ${a} em ${b} grupos iguais, cada grupo recebe ${c}, pois ${b} × ${c} = ${a}.`);
case 'frac':
if(l===1){d=rnd(3,9);n=rnd(1,d-1);return make(`Qual fração representa ${n} de ${d} partes iguais?`,`${n}/${d}`,[`${d}/${n}`,`${n+1}/${d}`,`${n}/${d+1}`],`O numerador é ${n} e o denominador é ${d}.`, `<div class="parts">${Array.from({length:d},(_,j)=>`<span class="${j<n?'filled':''}"></span>`).join('')}</div>`);}
if(l===2){d=rnd(2,7);n=rnd(1,d-1);k=rnd(2,8);a=d*k;c=k*n;return num(`${a} × ${n}/${d} = ?`,c,`Divida ${a} por ${d}: ${k}. Depois multiplique por ${n}: ${k} × ${n} = ${c}.`);}
d=rnd(2,9);n=rnd(1,d-1);a=rnd(2,12);c=a*n;let f=reduce(c,d), candidates=[];for(let j=1;candidates.length<3;j++){let z=reduce(c+j,d);if(z!==f&&!candidates.includes(z))candidates.push(z);}return make(`${a} × ${n}/${d} = ?`,f,candidates,`Multiplique o número natural pelo numerador: ${a} × ${n} = ${c}. Mantenha o denominador ${d}. Simplificando, obtemos ${f}.`);
case 'geo':if(l===1){let shapes=[['triângulo',3],['quadrado',4],['pentágono',5],['hexágono',6],['octógono',8]];let s=shapes[i%shapes.length];return num(`Quantos lados tem um ${s[0]}?`,s[1],`Um ${s[0]} tem ${s[1]} lados.`,shapeSvg(s[0]));}a=rnd(2,15);b=rnd(2,12);if(l===2)return num(`Perímetro de um retângulo de ${a} cm por ${b} cm?`,2*(a+b),`O perímetro é a soma dos quatro lados: ${a} + ${b} + ${a} + ${b} = ${2*(a+b)} cm.`,rectSvg(a,b,'perimeter'));return num(`Área de um retângulo de ${a} cm por ${b} cm?`,a*b,`A área do retângulo é base × altura: ${a} × ${b} = ${a*b} cm².`,rectSvg(a,b,'area'));
case 'logic':if(l===1){a=rnd(1,10);d=rnd(2,5);return num(`${a}, ${a+d}, ${a+2*d}, ${a+3*d}, ?`,a+4*d,`A sequência aumenta de ${d} em ${d}. O próximo número é ${a+3*d} + ${d} = ${a+4*d}.`);}if(l===2){a=rnd(1,6);d=rnd(2,3);return num(`${a}, ${a*d}, ${a*d*d}, ${a*d*d*d}, ?`,a*d**4,`Cada número é o anterior multiplicado por ${d}. Então ${a*d**3} × ${d} = ${a*d**4}.`);}a=rnd(2,9);b=rnd(2,10);x=rnd(3,15);return num(`Pensei em um número. Multipliquei por ${a}, somei ${b} e obtive ${a*x+b}. Qual é o número?`,x,`Faça o caminho inverso: ${a*x+b} − ${b} = ${a*x}. Depois divida por ${a}: ${a*x} ÷ ${a} = ${x}.`);
}}
function questions(id,l){let out=[];for(let i=0;i<5;i++){let q=question(id,l,i);for(let j=0;j<20&&out.some(o=>o.q===q.q);j++)q=question(id,l,i);out.push(q);}return out;}
