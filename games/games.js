/* Математик 10 · Тоглоомууд — тоглоом бүрийн бодлого үүсгэгч */
(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const ft=(n,d=1)=>{[n,d]=fr(n,d);return d===1?String(n):(n<0?'-':'')+'\\frac{'+Math.abs(n)+'}{'+d+'}'};
const fv=(n,d=1)=>n/d;
const dec=x=>String(+(+x).toFixed(4)).replace('.','{,}');
const nz=(a=-9,b=9)=>{let v;do v=ri(a,b);while(!v);return v};
const par=x=>x<0?'('+x+')':String(x);
const M=s=>'$'+s+'$';
const ap=(e,v='a')=>e===0?'1':e===1?v:v+'^{'+e+'}';
// (v − p) хэлбэр
const lin=(v,p)=>p===0?v:v+(p<0?' + ':' - ')+Math.abs(p);
function poly(cs,v='x'){let s='';const n=cs.length-1;cs.forEach((c,i)=>{if(!c)return;const d=n-i;const a=Math.abs(c);const vv=d===0?'':(d===1?v:v+'^{'+d+'}');const cc=(a===1&&d>0)?'':String(a);s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+cc+vv});return s||'0'}
const ch=(q,a,w,sol,extra)=>Object.assign({type:'choice',q,a,w,sol},extra||{});
const nm=(q,a,sol,extra)=>Object.assign({type:'num',q,a,sol},extra||{});
const YN=['Тийм','Үгүй'];
const css=v=>window.M10css?window.M10css(v):'#888';
const mt=(rows)=>'\\begin{pmatrix}'+rows.map(r=>r.join(' & ')).join(' \\\\ ')+'\\end{pmatrix}';
const pt=(x,y)=>'('+x+';\\ '+y+')';
const deg=d=>d+'^\\circ';

const G=[];
const U1='1. Зэрэг, язгуур, бодит тоо',U2='2. Алгебрын илэрхийлэл, бутархай',U3='3. Функц ба график',U4='4. Тэгшитгэл, тэнцэтгэл биш',U5='5. Координатын арга',U6='6. Вектор',U7='7. Матриц',U8='8. Хувиргалт',U9='9. Статистик',U10='10. Тригонометр',U11='11. Тойрог',U12='12. Хэмжигдэхүүн ба биет';

/* ===== 1. ЗЭРЭГ ===== */
G.push({id:'zereg',unit:U1,name:'Зэргийн шат',les:'1, 3',desc:'Зэргийн чанараар илтгэгчийг нэмж, хасаж, үржүүлнэ. Тэг, сөрөг, рационал илтгэгч.',levels:[
 {name:'Үржвэр, ноогдвор',gen(){const m=ri(-4,7),n=ri(-4,7),k=ri(-4,7),e=m+n-k;
  return ch(`Хялбарчил: ${M(`a^{${m}}\\cdot a^{${n}} : a^{${k}}`)} ${M('(a\\ne0)')}`,M(ap(e)),[m*n-k,m+n+k,m-n-k,m*n+k,e+1].map(x=>M(ap(x))),
  `Үржүүлэхэд илтгэгчийг нэмж, хуваахад хасна: ${M(`${m}+${par(n)}-${par(k)}=${e}`)}, тэгэхээр ${M(ap(e))}.`)}},
 {name:'Тэг ба сөрөг илтгэгч',gen(){const t=ri(0,2);
  if(t===0){const b=pick([2,3,4,5,10]);const n=b===10?ri(1,3):b>=4?ri(1,2):ri(1,3);const v=b**n;
   return ch(`${M(`${b}^{-${n}}`)} илэрхийллийн утгыг ол.`,M(ft(1,v)),[M('-'+v),M('-'+ft(1,v)),M(String(v)),M(ft(1,b*n))],`${M(`a^{-n}=\\frac{1}{a^{n}}`)}: ${M(`${b}^{-${n}}=\\frac{1}{${b}^{${n}}}=${ft(1,v)}`)}.`)}
  if(t===1){const [p,q]=pick([[2,3],[3,4],[2,5],[3,5],[1,2],[1,3],[4,5]]);const n=ri(1,2);
   return ch(`${M(`\\left(${ft(p,q)}\\right)^{-${n}}`)}-ийн утгыг ол.`,M(ft(q**n,p**n)),[M(ft(p**n,q**n)),M('-'+ft(q**n,p**n)),M(ft(q*n,p*n===q*n?p*n+1:p*n)),M('-'+ft(p**n,q**n))],`Бутархайн сөрөг зэрэг нь урвуу бутархайн эерэг зэрэг: ${M(`\\left(${ft(p,q)}\\right)^{-${n}}=\\left(${ft(q,p)}\\right)^{${n}}=${ft(q**n,p**n)}`)}.`)}
  const b=nz(-12,12);return ch(`${M(`${par(b)}^{0}`)}-ийн утга хэд вэ?`,M('1'),[M('0'),M(String(b)),M(String(-b)),M('-1')],`Тэгээс ялгаатай дурын тооны тэг зэрэг 1: ${M('a^{0}=1')}.`)}},
 {name:'Зэргийн зэрэг',gen(){const m=nz(-4,5),n=nz(-3,4),k=ri(-5,5),e=m*n+k;
  return ch(`Хялбарчил: ${M(`(a^{${m}})^{${n}}\\cdot a^{${k}}`)}`,M(ap(e)),[m+n+k,m*n-k,m*(n+k),(m+n)*k,e+2].map(x=>M(ap(x))),
  `${M('(a^{m})^{n}=a^{mn}')}: ${M(`(a^{${m}})^{${n}}=a^{${m*n}}`)}, дараа нь ${M(`a^{${m*n}}\\cdot a^{${k}}=${ap(e)}`)}.`)}},
 {name:'Рационал илтгэгчийн утга',gen(){const q=pick([2,2,3,3,4]);const p=pick(q===3?[1,2,-1,-2]:[1,3,-1,-3]);const r=q===2?ri(2,(p===3||p===-3)?6:9):q===3?ri(2,5):ri(2,3);const B=r**q;
  const val=p>0?r**p:1/(r**(-p));const vt=p>0?String(r**p):ft(1,r**(-p));
  return nm(`${M(`${B}^{${ft(p,q)}}`)}-ийн утгыг ол.`,val,`Хуваарь нь язгуур, хүртвэр нь зэрэг: ${M(`${B}^{${ft(p,q)}}=\\left(${q===2?`\\sqrt{${B}}`:`\\sqrt[${q}]{${B}}`}\\right)^{${p}}=${r}^{${p}}=${vt}`)}.`,{ans:M(vt)})}},
 {name:'Рационал илтгэгчээр хялбарчлах',gen(){const fs=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,6],[5,6],[3,2],[4,3]];const [a,b]=pick(fs),[c,d]=pick(fs),[e,f]=pick(fs);
  const [rn,rd]=fr(a*d*f+c*b*f-e*b*d,b*d*f);const ex=x=>x[1]===1?String(x[0]):ft(x[0],x[1]);
  const w=[fr(a*d*f+c*b*f+e*b*d,b*d*f),fr(a*c,b*d),fr(a+c-e,b+d-f||1),fr(a*d*f+c*b*f-e*b*d+b*d*f,b*d*f)];
  return ch(`Хялбарчил: ${M(`x^{${ft(a,b)}}\\cdot x^{${ft(c,d)}} : x^{${ft(e,f)}}`)} ${M('(x>0)')}`,M(`x^{${ex([rn,rd])}}`),w.map(z=>M(`x^{${ex(z)}}`)),
  `Илтгэгчүүдийг ерөнхий хуваарьт оруулж нэмж, хасна: ${M(`${ft(a,b)}+${ft(c,d)}-${ft(e,f)}=${ex([rn,rd])}`)}.`)}}
]});

G.push({id:'yazguur',unit:U1,name:'Язгуур ба бодит тоо',les:'2, 5',desc:'n зэргийн язгуур, язгуурыг хялбарчлах, тоог натурал, бүхэл, рационал, иррационалд ангилах.',levels:[
 {name:'Язгуур хялбарчлах',gen(){const m=pick([2,3,5,6,7,10,11]),k=ri(2,9),N=k*k*m;
  return ch(`${M(`\\sqrt{${N}}`)}-ийг хялбарчил.`,M(`${k}\\sqrt{${m}}`),[M(`${m}\\sqrt{${k}}`),M(String(k*m)),M(`${k*k}\\sqrt{${m}}`),M(`${k+1}\\sqrt{${m}}`)],`${M(`${N}=${k*k}\\cdot${m}`)} тул ${M(`\\sqrt{${N}}=\\sqrt{${k*k}}\\cdot\\sqrt{${m}}=${k}\\sqrt{${m}}`)}.`)}},
 {name:'n зэргийн язгуур',gen(){const n=pick([2,3,3,4,5]);const r=n===2?ri(2,12):n===3?ri(2,6):n===4?ri(2,4):ri(2,3);const neg=Math.random()<0.45;const A=(neg?'-':'')+(r**n);
  const rt=n===2?`\\sqrt{${A}}`:`\\sqrt[${n}]{${A}}`;const T='Тодорхойлогдохгүй';
  if(neg&&n%2===0)return ch(`${M(rt)} утгыг ол.`,T,[M(String(r)),M(String(-r)),M('0')],`Ямар ч бодит тоог тэгш (${n}) зэрэгт дэвшүүлэхэд сөрөг гарахгүй. Тиймээс ${M(rt)} бодит тоонд тодорхойлогдохгүй.`);
  const v=neg?-r:r;return ch(`${M(rt)} утгыг ол.`,M(String(v)),[M(String(-v)),T,M(String(r*n)),M(String(r**(n-1)===r?r+1:r**(n-1)))],`${M(`(${v})^{${n}}=${A}`)} тул ${M(`${rt}=${v}`)}.`)}},
 {name:'Язгуур нэмэх, хасах',gen(){const m=pick([2,3,5,6,7]);let k1,k2,k3,c;do{k1=ri(1,6);k2=ri(1,6);k3=ri(1,6);c=k1+k2-k3}while(!c||k1===k2);
  const N=k=>k*k*m;const term=(k)=>k===1?`\\sqrt{${m}}`:k===-1?`-\\sqrt{${m}}`:`${k}\\sqrt{${m}}`;
  return ch(`Хялбарчил: ${M(`\\sqrt{${N(k1)}}+\\sqrt{${N(k2)}}-\\sqrt{${N(k3)}}`)}`,M(term(c)),[M(term(c+2)),M(term(k1+k2+k3)),M(term(c===1?3:-c)),N(k1)+N(k2)-N(k3)>0?M(`\\sqrt{${N(k1)+N(k2)-N(k3)}}`):null],
  `Нэмэгдэхүүн бүрийг хялбарчлаад ижил язгууртайг нэмнэ: ${M(`${term(k1)}+${term(k2)}-${term(k3)}=${term(c)}`)}.`)}},
 {name:'Тоог ангилах',gen(){const pool=[['7','N','7 — натурал тоо.'],['\\sqrt{16}','N','√16 = 4 — натурал.'],['\\frac{12}{3}','N','12/3 = 4 — натурал.'],['\\sqrt[3]{27}','N','∛27 = 3 — натурал.'],['2^{3}','N','2³ = 8 — натурал.'],
  ['-5','Z','−5 — бүхэл (натурал биш).'],['-\\sqrt{9}','Z','−√9 = −3 — бүхэл.'],['\\frac{-8}{2}','Z','−8/2 = −4 — бүхэл.'],['-2^{2}','Z','−2² = −4 — бүхэл.'],
  ['\\frac{3}{4}','Q','3/4 — рационал (бүхэл биш).'],['-0{,}25','Q','−0,25 = −1/4 — рационал.'],['0{,}(3)','Q','Үелэх бутархай 0,(3) = 1/3 — рационал.'],['\\sqrt{\\frac{4}{9}}','Q','√(4/9) = 2/3 — рационал.'],['-\\frac{7}{3}','Q','−7/3 — рационал.'],
  ['\\sqrt{2}','I','√2 — төгсгөлгүй, үелэхгүй бутархай: иррационал.'],['\\pi','I','π — иррационал.'],['\\sqrt{12}','I','√12 = 2√3 — иррационал.'],['2+\\sqrt{3}','I','Рационал + иррационал = иррационал.'],['\\sqrt[3]{5}','I','∛5 — иррационал.']];
  const [x,c,s]=pick(pool);const L={N:'Натурал (ℕ)',Z:'Бүхэл (ℤ)',Q:'Рационал (ℚ)',I:'Иррационал (I)'};const F=[L.N,L.Z,L.Q,L.I];
  return ch(`${M(x)} тоо аль олонлогт хамаарах вэ? Хамгийн бага олонлогийг сонго.`,L[c],F.filter(z=>z!==L[c]),s+' Санамж: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, иррационал тоо ℚ-д орохгүй.',{fixed:F})}}
]});

G.push({id:'taslal',unit:U1,name:'Таслал шилжүүлэгч',les:'4',desc:'Стандарт дүрс: таслалыг шилжүүлж a·10ⁿ хэлбэрт оруулна. 12 түвшин, сорил.',link:'taslal.html'});
G.push({id:'nemelt',unit:U1,name:'Бүлгийн аян · 12 даалгавар',les:'1–6',desc:'II бүлгийн нэмэлт 12 даалгавар: зэрэг, рационал илтгэгч, язгуур, стандарт дүрс. Алхам алхмаар бодно, амь ба од.',link:'nemelt.html'});

/* ===== 2. АЛГЕБР ===== */
function tiles(b,c){ // x² + bx + c хавтангууд
  const W=340,H=150,ab=Math.abs(b),ac=Math.abs(c);let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Алгебрын хавтангууд" style="color:var(--ink)">`;
  s+=`<rect x="4" y="8" width="64" height="64" rx="6" fill="#16325c"/><text x="36" y="47" fill="#fff" font-size="18" font-weight="700" text-anchor="middle">x²</text><text x="36" y="92" font-size="12" text-anchor="middle" fill="currentColor">1 ширхэг</text>`;
  let x=80;const sw=ab>10?7:11;for(let i=0;i<ab;i++){s+=`<rect x="${x}" y="8" width="${sw-2}" height="64" rx="3" fill="${b>0?'#f2a541':'#c0392b'}"/>`;x+=sw}
  if(ab)s+=`<text x="80" y="92" font-size="12" fill="currentColor">${ab} ширхэг ${b>0?'+x':'−x'}</text>`;
  const ux=Math.max(x+12,190),cell=ac>40?8:ac>20?10:13,cols=Math.floor((W-ux-4)/cell);for(let i=0;i<ac;i++){s+=`<rect x="${ux+(i%cols)*cell}" y="${8+Math.floor(i/cols)*cell}" width="${cell-2}" height="${cell-2}" rx="2" fill="${c>0?'#2e8b57':'#c0392b'}"/>`}
  const uh=8+Math.ceil(ac/cols)*cell;s+=`<text x="${ux}" y="${Math.max(92,uh+16)}" font-size="12" fill="currentColor">${ac} ширхэг ${c>0?'+1':'−1'}</text>`;
  return s.replace(`viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`,`viewBox="0 0 ${W} ${Math.max(H,uh+26)}" width="${W}" height="${Math.max(H,uh+26)}"`)+'</svg>';
}
G.push({id:'hatvan',unit:U2,name:'Хавтан задлагч',les:'6, 7',desc:'Товч үржүүлэхийн томьёо ба 4 аргаар үржигдэхүүнд задлах.',levels:[
 {name:'Ерөнхий үржигдэхүүн',gen(){const k=ri(2,9),p=ri(2,9);let q;do q=nz(-9,9);while(gcd(p,q)!==1);
  return ch(`Үржигдэхүүнд задал: ${M(poly([k*p,k*q]))}`,M(`${k}(${poly([p,q])})`),[M(`${k}(${poly([p,k*q])})`),M(`${p}(${poly([k,q])})`),M(`${k*p}(${poly([1,q])})`),M(`${k}(${poly([p,-q])})`)],
  `Хоёр гишүүнд ерөнхий ${M(String(k))} байна: ${M(`${poly([k*p,k*q])}=${k}\\cdot${p}x ${q<0?'-':'+'} ${k}\\cdot${Math.abs(q)}=${k}(${poly([p,q])})`)}.`)}},
 {name:'Квадратуудын ялгавар',gen(){if(Math.random()<0.5){const c=ri(1,12);return ch(`Үржигдэхүүнд задал: ${M(`x^{2}-${c*c}`)}`,M(`(${lin('x',c)})(${lin('x',-c)})`),[M(`(${lin('x',c)})^{2}`),M(`(${lin('x',-c)})^{2}`),M(`(${lin('x',c*c)})(x + 1)`)],`${M('a^{2}-b^{2}=(a-b)(a+b)')}, энд ${M(`${c*c}=${c}^{2}`)}.`)}
  const a=ri(2,5);let b;do b=ri(1,9);while(gcd(a,b)!==1);return ch(`Үржигдэхүүнд задал: ${M(`${a*a}x^{2}-${b*b}`)}`,M(`(${a}x - ${b})(${a}x + ${b})`),[M(`(${a}x - ${b})^{2}`),M(`(${a*a}x - ${b})(x + ${b})`),M(`(${a}x - ${b*b})(${a}x + 1)`)],`${M(`${a*a}x^{2}=(${a}x)^{2}`)}, ${M(`${b*b}=${b}^{2}`)} тул ${M(`(${a}x-${b})(${a}x+${b})`)}.`)}},
 {name:'Бүтэн квадрат',gen(){const c=nz(-9,9);return ch(`Үржигдэхүүнд задал: ${M(poly([1,2*c,c*c]))}`,M(`(${lin('x',-c)})^{2}`),[M(`(${lin('x',c)})^{2}`),M(`(${lin('x',-c)})(${lin('x',c)})`),M(`(${lin('x',-2*c)})^{2}`)],`${M('(a\\pm b)^{2}=a^{2}\\pm2ab+b^{2}')}: ${M(`${2*Math.abs(c)}x=2\\cdot x\\cdot${Math.abs(c)}`)}, ${M(`${c*c}=${Math.abs(c)}^{2}`)}.`)}},
 {name:'Гурван гишүүнт (язгуураар)',gen(){let p,q;do{p=nz(-8,8);q=nz(-8,8)}while(p===q||p===-q);const b=-(p+q),c=p*q;
  return ch(`Үржигдэхүүнд задал: ${M(poly([1,b,c]))}`,M(`(${lin('x',p)})(${lin('x',q)})`),[M(`(${lin('x',-p)})(${lin('x',-q)})`),M(`(${lin('x',p)})(${lin('x',-q)})`),M(`(${lin('x',-p)})(${lin('x',q)})`)],
  `Нийлбэр нь ${M(String(-b))}, үржвэр нь ${M(String(c))} байх хоёр тоо: ${M(`${p}`)} ба ${M(`${q}`)} (${M(`${par(p)}+${par(q)}=${p+q}`)}, ${M(`${par(p)}\\cdot${par(q)}=${c}`)}). Тэгэхээр ${M(`(${lin('x',p)})(${lin('x',q)})`)}. Шалгахдаа буцааж үржүүлнэ.`,{fig:tiles(b,c)})}},
 {name:'Бүлэглэх',gen(){const a=ri(1,6),b=ri(1,9);return ch(`Үржигдэхүүнд задал: ${M(poly([1,a,b,a*b]))}`,M(`(x + ${a})(x^{2} + ${b})`),[M(`(x + ${b})(x^{2} + ${a})`),M(`(x - ${a})(x^{2} + ${b})`),M(`(x + ${a})(x^{2} - ${b})`)],
  `Хоёр хоёроор бүлэглэнэ: ${M(`(x^{3}+${a}x^{2})+(${b}x+${a*b})=x^{2}(x+${a})+${b}(x+${a})=(x+${a})(x^{2}+${b})`)}.`)}}
]});

G.push({id:'butarhai',unit:U2,name:'Бутархай хураагч',les:'8, 9',desc:'Алгебрын бутархайг задлах → нөхцөл → хураах → үржүүлэх, нэмэх.',levels:[
 {name:'Квадратуудын ялгавар хураах',gen(){const a=ri(1,9);const plus=Math.random()<0.5;const den=plus?`x + ${a}`:`x - ${a}`;
  const A=plus?`x - ${a},\\ x\\ne ${-a}`:`x + ${a},\\ x\\ne ${a}`;
  const w=plus?[`x + ${a},\\ x\\ne ${-a}`,`x - ${a},\\ x\\ne ${a}`,`x + ${a},\\ x\\ne ${a}`]:[`x - ${a},\\ x\\ne ${a}`,`x + ${a},\\ x\\ne ${-a}`,`x - ${a},\\ x\\ne ${-a}`];
  return ch(`Хураа: ${M(`\\dfrac{x^{2}-${a*a}}{${den}}`)}`,M(A),w.map(M),`${M(`x^{2}-${a*a}=(x-${a})(x+${a})`)}. Хуваарь тэг биш: ${M(`${den}\\ne0`)}. Ижил үржигдэхүүнийг хураахад ${M(A)}.`)}},
 {name:'Гурван гишүүнт хураах',gen(){let p,q;do{p=nz(-6,6);q=nz(-6,6)}while(p===q);const num=poly([1,p+q,p*q]);
  const A=`${poly([1,q])},\\ x\\ne ${-p}`;return ch(`Хураа: ${M(`\\dfrac{${num}}{${poly([1,p])}}`)}`,M(A),[M(`${poly([1,p])},\\ x\\ne ${-q}`),M(`${poly([1,-q])},\\ x\\ne ${-p}`),M(`${poly([1,q])},\\ x\\ne ${p}`)],
  `${M(`${num}=(${poly([1,p])})(${poly([1,q])})`)}. Нөхцөл ${M(`x\\ne ${-p}`)}. Хураахад ${M(poly([1,q]))}.`)}},
 {name:'Бутархай үржүүлэх',gen(){const a=ri(1,6);return ch(`Үржвэрийг хялбарчил: ${M(`\\dfrac{x^{2}-${a*a}}{x}\\cdot\\dfrac{x^{2}}{x+${a}}`)}`,M(`x(x-${a}),\\ x\\ne0;\\ ${-a}`),[M(`x(x+${a}),\\ x\\ne0;\\ ${-a}`),M(`\\dfrac{x-${a}}{x},\\ x\\ne0`),M(`x^{2}(x-${a}),\\ x\\ne ${-a}`)],
  `Задална: ${M(`\\dfrac{(x-${a})(x+${a})}{x}\\cdot\\dfrac{x\\cdot x}{x+${a}}`)}. ${M('x')} ба ${M(`x+${a}`)}-ийг хураахад ${M(`x(x-${a})`)}. Нөхцөл: ${M(`x\\ne0,\\ x\\ne ${-a}`)}.`)}},
 {name:'Бутархай нэмэх, хасах',gen(){let a,b;do{a=ri(1,6);b=ri(1,6)}while(a===b);const den=`(x+${a})(x+${b})`;
  if(Math.random()<0.5)return ch(`Нэм: ${M(`\\dfrac{1}{x+${a}}+\\dfrac{1}{x+${b}}`)}`,M(`\\dfrac{2x+${a+b}}{${den}}`),[M(`\\dfrac{2}{2x+${a+b}}`),M(`\\dfrac{2}{${den}}`),M(`\\dfrac{${a+b}}{${den}}`)],`Ерөнхий хуваарь ${M(den)}: ${M(`\\dfrac{(x+${b})+(x+${a})}{${den}}=\\dfrac{2x+${a+b}}{${den}}`)}.`);
  return ch(`Хас: ${M(`\\dfrac{1}{x+${a}}-\\dfrac{1}{x+${b}}`)}`,M(`\\dfrac{${b-a}}{${den}}`),[M(`\\dfrac{${a-b}}{${den}}`),M(`\\dfrac{2x+${a+b}}{${den}}`),M(`\\dfrac{0}{${den}}`)],`Ерөнхий хуваарь ${M(den)}: ${M(`\\dfrac{(x+${b})-(x+${a})}{${den}}=\\dfrac{${b-a}}{${den}}`)}.`)}},
 {name:'Задлаад нэмэх',gen(){const a=ri(1,7);return ch(`Хялбарчил: ${M(`\\dfrac{1}{x-${a}}-\\dfrac{${2*a}}{x^{2}-${a*a}}`)}`,M(`\\dfrac{1}{x+${a}}`),[M(`\\dfrac{1}{x-${a}}`),M(`\\dfrac{-1}{x+${a}}`),M(`\\dfrac{2}{x+${a}}`)],
  `${M(`x^{2}-${a*a}=(x-${a})(x+${a})`)} нь ерөнхий хуваарь: ${M(`\\dfrac{x+${a}-${2*a}}{(x-${a})(x+${a})}=\\dfrac{x-${a}}{(x-${a})(x+${a})}=\\dfrac{1}{x+${a}}`)}, ${M(`x\\ne\\pm${a}`)}.`)}}
]});

/* ===== 3. ФУНКЦ ===== */
const AL=[-2,-1.5,-1,-0.5,0.5,1,1.5,2];
const atex=a=>a===1?'':a===-1?'-':a===0.5?'\\tfrac12':a===-0.5?'-\\tfrac12':a===1.5?'\\tfrac32':a===-1.5?'-\\tfrac32':String(a);
const ptex=(a,m,n)=>{const core=m===0?'x^{2}':'('+lin('x',m)+')^{2}';return 'y = '+atex(a)+core+(n?(n<0?' - ':' + ')+Math.abs(n):'')};
function parab(free,aset){return function(){let a,m,n,pts;do{a=pick(aset);m=free.includes('m')?nz(-4,4):0;n=free.includes('n')?nz(-4,4):0;if(!free.includes('m')&&!free.includes('n')){m=nz(-3,3)}
  pts=[m-2,m-1,m,m+1,m+2].map(x=>[x,a*(x-m)**2+n]).filter(p=>Math.abs(p[0])<=6&&Math.abs(p[1])<=6);}while(pts.length<3||!pts.some(p=>p[0]===m));
  pts=[pts.find(p=>p[0]===m)].concat(sh(pts.filter(p=>p[0]!==m)).slice(0,2));
  const params=[];if(free.includes('a'))params.push({k:'a',label:'a',list:AL,val:1});else params.push({k:'a',label:'a',list:[a],val:a});
  params.push(free.includes('m')||!free.includes('n')?{k:'m',label:'m',min:-6,max:6,step:1,val:0}:{k:'m',label:'m',min:m,max:m,step:1,val:m});
  params.push(free.includes('n')?{k:'n',label:'n',min:-6,max:6,step:1,val:0}:{k:'n',label:'n',min:n,max:n,step:1,val:n});
  const ps=params.filter(p=>!(p.list&&p.list.length===1)&&!(p.min===p.max));
  return {type:'slider',q:`Гулсуураар ${ps.map(p=>M(p.label)).join(', ')}-г тохируулж параболыг гурван одоор дайруул. Загвар: ${M('y=a(x-m)^{2}+n')}.`,params:ps,
   live:v=>M(ptex(v.a??a,v.m??m,v.n??n)),check:v=>Math.abs((v.a??a)-a)<1e-9&&(v.m??m)===m&&(v.n??n)===n,
   draw(ctx,w,h,e){const P=window.M10plane(ctx.canvas,w,h,-7,7,-7,7);P.grid();const v=e.v||{};const A=v.a??a,Mm=v.m??m,N=v.n??n;
    if(e.reveal)P.fn(x=>a*(x-m)**2+n,css('--ok'),3,[6,4]);
    P.fn(x=>A*(x-Mm)**2+N,css('--navy'),3);pts.forEach(p=>P.star(p[0],p[1],'#f2a541'));P.dot(Mm,N,css('--navy'),4)},
   sol:`Зорилтот парабол: ${M(ptex(a,m,n))}. Орой ${M(pt(m,n))}, тэгш хэмийн тэнхлэг ${M('x='+m)}. ${a>0?'a > 0 тул салаа дээшээ':'a < 0 тул салаа доошоо'}${Math.abs(a)!==1?', |a| '+(Math.abs(a)>1?'> 1 тул нарийн':'< 1 тул өргөн'):''}.`,n:3}}}
G.push({id:'parabola',unit:U3,name:'Параболын бууч',les:'11',desc:'y = a(x − m)² + n: гулсуураар a, m, n-г тохируулж параболыг одуудаар дайруулна.',levels:[
 {name:'Дээш, доош (n)',gen:parab(['n'],[1]),n:3},{name:'Баруун, зүүн (m)',gen:parab(['m'],[1]),n:3},{name:'Орой шилжүүлэх',gen:parab(['m','n'],[1]),n:3},
 {name:'Салааны чиглэл',gen:parab(['a','m','n'],[1,-1,2,-2]),n:3},{name:'Нарийн, өргөн',gen:parab(['a','m','n'],[0.5,-0.5,2,-2,1.5,-1.5]),n:3}]});

G.push({id:'funkts',unit:U3,name:'Функцийн машин',les:'10, 12, 53',desc:'Функцийн утга, томьёо, тодорхойлогдох муж, тэгш ба сондгой функц, функцийг өгөх аргууд.',levels:[
 {name:'Утга олох',gen(){const x0=ri(-4,4);if(Math.random()<0.5){const a=nz(-5,5),b=ri(-9,9);const v=a*x0+b;return nm(`${M(`f(x)=${poly([a,b])}`)} бол ${M(`f(${x0})`)}-ийг ол.`,v,`${M(`f(${x0})=${a}\\cdot${par(x0)}${b<0?'-':'+'}${Math.abs(b)}=${v}`)}.`)}
  const a=nz(-3,3),c=ri(-9,9);const v=a*x0*x0+c;return nm(`${M(`f(x)=${poly([a,0,c])}`)} бол ${M(`f(${x0})`)}-ийг ол.`,v,`${M(`f(${x0})=${a}\\cdot${par(x0)}^{2}${c<0?'-':'+'}${Math.abs(c)}=${v}`)}.`)}},
 {name:'Хүснэгт → томьёо',gen(){const a=nz(-4,4),b=ri(-6,6);const xs=[0,1,2,3];const f=(k,l)=>x=>k*x+l;const ys=xs.map(f(a,b));
  const cand=[[b,a],[a,-b],[a+1,b],[-a,b],[a,b+1]].filter(([k,l])=>xs.some(x=>k*x+l!==a*x+b));
  const tb=`<table style="border-collapse:collapse;margin:8px auto;font-size:16px">`+['x','y'].map((r,ri2)=>`<tr><th style="border:1px solid var(--line);padding:4px 10px">${r}</th>`+xs.map((x,i)=>`<td style="border:1px solid var(--line);padding:4px 12px">${ri2?ys[i]:x}</td>`).join('')+'</tr>').join('')+'</table>';
  return ch(`Хүснэгтээр өгсөн функцийн томьёог сонго.${tb}`,M('y='+poly([a,b])),cand.map(([k,l])=>M('y='+poly([k,l]))),`${M('x=0')} үед ${M('y='+b)} тул ${M('b='+b)}. ${M('x')} 1-ээр өсөхөд ${M('y')} ${a}-аар өөрчлөгдөж байгаа тул ${M('k='+a)}: ${M('y='+poly([a,b]))}.`)}},
 {name:'Тодорхойлогдох муж',gen(){const a=nz(-6,6);const F=[[`\\dfrac{1}{x${a<0?'+':'-'}${Math.abs(a)}}`,`x\\ne ${a}`,'Хуваарь тэг байж болохгүй'],[`\\sqrt{x${a<0?'+':'-'}${Math.abs(a)}}`,`x\\ge ${a}`,'Тэгш зэргийн язгуур доорх илэрхийлэл сөрөг биш'],[`\\dfrac{1}{\\sqrt{x${a<0?'+':'-'}${Math.abs(a)}}}`,`x> ${a}`,'Язгуур доор эерэг (хуваарьт тул тэг байж болохгүй)'],[`\\sqrt{${a}-x}`,`x\\le ${a}`,'Язгуур доорх илэрхийлэл сөрөг биш: '+a+' − x ≥ 0']];
  const [f,d,s]=pick(F);return ch(`${M(`f(x)=${f}`)} функцийн тодорхойлогдох мужийг ол.`,M(d),F.map(z=>M(z[1])).filter(z=>z!==M(d)).concat([M(`x\\ne ${-a}`)]),s+': '+M(d)+'.')}},
 {name:'Тэгш, сондгой',gen(){const pool=[['x^{2}','E'],['-3x^{4}','E'],['\\dfrac{2}{x^{2}}','E'],['x^{2}+5','E'],['x^{3}','O'],['\\dfrac{1}{x}','O'],['2x','O'],['-x^{5}','O'],['x^{3}-x','O'],['x^{2}+x','N'],['x^{3}+1','N'],['(x-1)^{2}','N'],['2x+3','N']];
  const [f,c]=pick(pool);const L={E:'Тэгш',O:'Сондгой',N:'Аль нь ч биш'};const F=[L.E,L.O,L.N];
  const why={E:'f(−x) = f(x) тул тэгш (Oy тэнхлэгийн хувьд тэгш хэмтэй).',O:'f(−x) = −f(x) тул сондгой (O цэгийн хувьд тэгш хэмтэй).',N:'f(−x) нь f(x)-тэй ч, −f(x)-тэй ч тэнцэхгүй тул аль нь ч биш.'};
  return ch(`${M(`f(x)=${f}`)} функц тэгш үү, сондгой юу?`,L[c],F.filter(z=>z!==L[c]),`${M('x')}-ийн оронд ${M('-x')} орлуулж шалгана. ${why[c]}`,{fixed:F})}},
 {name:'Функц мөн үү? Үгээр өгөх',gen(){if(Math.random()<0.5){const xs=sh([1,2,3,4,5,6]).slice(0,4);const ys=xs.map(()=>ri(0,9));const bad=Math.random()<0.5;const pairs=xs.map((x,i)=>[x,ys[i]]);
   if(bad){const j=ri(0,3);let y2;do y2=ri(0,9);while(y2===pairs[j][1]);pairs.push([pairs[j][0],y2])}else pairs.push([xs[0],ys[0]]);
   const s=sh(pairs).map(p=>pt(p[0],p[1])).join(',\\ ');
   return ch(`${M('\\{'+s+'\\}')} хос тоонууд функц тодорхойлох уу?`,bad?'Үгүй':'Тийм',bad?['Тийм']:['Үгүй'],bad?'Нэг x-д хоёр өөр y харгалзаж байгаа тул функц биш.':'x бүрт яг нэг y харгалзаж байна (давтагдсан хос нь ижил) тул функц.',{fixed:YN})}
  const c=pick([2000,2500,3000,3500]),k=pick([1000,1200,1500,1800]);return ch(`Таксины үнэ: суурь ${c}₮, км бүрт ${k}₮. ${M('x')} км-ийн үнэ ${M('y')}-ийн томьёог сонго.`,M(`y=${k}x+${c}`),[M(`y=${c}x+${k}`),M(`y=${k+c}x`),M(`y=${k}x-${c}`)],`Км бүрт ${k}₮ → ${M(k+'x')}, дээр нь суурь ${c}₮ нэмэгдэнэ: ${M(`y=${k}x+${c}`)}.`)}}
]});

G.push({id:'iltgegch',unit:U3,name:'Илтгэгч өсөлт',les:'13',desc:'y = aˣ функц: утга, өсөх ба буурах, өсөлт ба хагас задралын бодлого.',levels:[
 {name:'Утга олох',gen(){const [p,q]=pick([[2,1],[3,1],[1,2],[1,3],[4,1],[5,1]]);const x=ri(-3,3);const n=x>=0?p**x:q**(-x),d=x>=0?q**x:p**(-x);
  return nm(`${M(`y=${ft(p,q)===String(p)?p:'\\left('+ft(p,q)+'\\right)'}^{x}`)} функцийн ${M('x='+x)} үеийн утгыг ол.`,n/d,`${M(`${ft(p,q)===String(p)?p:'\\left('+ft(p,q)+'\\right)'}^{${x}}=${ft(n,d)}`)}.`,{ans:M(ft(n,d))})}},
 {name:'Өсөх, буурах',gen(){const pool=[['3',1],['0{,}2',0],['\\frac{5}{4}',1],['\\frac{2}{3}',0],['1{,}5',1],['0{,}9',0],['7',1],['\\frac{1}{4}',0],['\\sqrt{2}',1],['\\frac{\\pi}{4}',0]];const [a,up]=pick(pool);
  return ch(`${M(`y=\\left(${a}\\right)^{x}`)} функц өсөх үү, буурах уу?`,up?'Өснө':'Буурна',[up?'Буурна':'Өснө'],up?'a > 1 тул өснө.':'0 < a < 1 тул буурна.',{fixed:['Өснө','Буурна']})}},
 {name:'Өсөлтийн бодлого',gen(){const N=pick([100,200,300,500]),T=pick([2,3,4]),k=ri(1,4);return nm(`Бактерийн тоо ${N} байсан бөгөөд ${T} цаг тутам 2 дахин өсдөг. ${T*k} цагийн дараа хэд болох вэ?`,N*2**k,`${M(`N=${N}\\cdot2^{t/${T}}`)}, ${M(`t=${T*k}`)}: ${M(`${N}\\cdot2^{${k}}=${N*2**k}`)}.`)}},
 {name:'Хагас задрал',gen(){const m=pick([80,160,320,64,96]),T=pick([5,8,10]),k=ri(1,4);const v=m/2**k;return nm(`Эмийн ${m} мг тун биед ${T} цаг тутам хагасаар буурдаг. ${T*k} цагийн дараа хэдэн мг үлдэх вэ?`,v,`${M(`m=${m}\\cdot\\left(\\tfrac12\\right)^{t/${T}}`)}: ${M(`${m}\\cdot\\left(\\tfrac12\\right)^{${k}}=${dec(v)}`)} мг.`,{unit:'мг'})}},
 {name:'График дээрх цэг',gen(){const a=pick([2,3]);const xs=sh([-1,0,1,2,3]).slice(0,3);const good=pick(xs);const val=x=>x>=0?String(a**x):ft(1,a**(-x));
  const A=M(pt(good,val(good)));const w=[M(pt(0,0)),M(pt(1,1)),M(pt(2,2*a)),M(pt(-1,-a)),M(pt(good,good===0?a:-1))];
  return ch(`Аль цэг ${M(`y=${a}^{x}`)} функцийн графикт оршдог вэ?`,A,w,`${M(`x=${good}`)} үед ${M(`y=${a}^{${good}}=${val(good)}`)}. Санамж: бүх ${M('y=a^{x}')} график ${M(pt(0,1))}-ийг дайрч, ${M('y>0')} байна.`)}}
]});

/* ===== 4. ТЭГШИТГЭЛ ===== */
const iv=(op,x)=>({'>':`(${x};\\ +\\infty)`,'\\ge':`[${x};\\ +\\infty)`,'<':`(-\\infty;\\ ${x})`,'\\le':`(-\\infty;\\ ${x}]`})[op];
G.push({id:'jinluur',unit:U4,name:'Жинлүүр',les:'14',desc:'Шугаман тэнцэтгэл биш ба системийг бодож, шийдийг завсраар бичнэ.',levels:[
 {name:'a > 0',gen(){const a=ri(2,6),x0=ri(-6,6),b=nz(-9,9),op=pick(['>','\\ge','<','\\le']);return ch(`Бод: ${M(`${poly([a,b])} ${op} ${a*x0+b}`)}`,M(iv(op,x0)),['>','\\ge','<','\\le'].filter(o=>o!==op).map(o=>M(iv(o,x0))),
  `${M(String(b))}-г шилжүүлж ${M(String(a))}-д хуваана (эерэг тоо тул тэмдэг хэвээр): ${M(`x ${op} ${x0}`)}, өөрөөр ${M(iv(op,x0))}.`)}},
 {name:'a < 0 (тэмдэг эргэнэ)',gen(){const a=-ri(2,6),x0=ri(-6,6),b=nz(-9,9),op=pick(['>','\\ge','<','\\le']);const fl={'>':'<','\\ge':'\\le','<':'>','\\le':'\\ge'}[op];
  return ch(`Бод: ${M(`${poly([a,b])} ${op} ${a*x0+b}`)}`,M(iv(fl,x0)),[M(iv(op,x0))].concat(['>','\\ge','<','\\le'].filter(o=>o!==fl&&o!==op).map(o=>M(iv(o,x0)))),
  `${M(`${a}x ${op} ${a*x0}`)}. Сөрөг тоо ${M(String(a))}-д хуваахад тэмдэг эргэнэ: ${M(`x ${fl} ${x0}`)}.`)}},
 {name:'Систем',gen(){const p=ri(-5,4),q=ri(-4,6);const k=ri(2,4),c=ri(1,6);const S=`\\begin{cases}${k}x > ${k*p}\\\\ x + ${c} \\le ${q+c}\\end{cases}`;
  const A=p<q?`(${p};\\ ${q}]`:'\\varnothing';const w=[`[${p};\\ ${q})`,`(${p};\\ ${q})`,`[${p};\\ ${q}]`,`(${Math.min(p,q)};\\ +\\infty)`,'\\varnothing'];
  return ch(`Системийг бод: ${M(S)}`,M(A),w.map(M),`${M(`x>${p}`)} ба ${M(`x\\le ${q}`)}. ${p<q?'Огтлолцол: '+M(A):'Огтлолцол хоосон: шийдгүй.'}`)}},
 {name:'Бүхэл шийдийн тоо',gen(){const p=ri(-6,2),q=p+ri(2,8);return nm(`${M(`\\begin{cases}x>${p}\\\\ x\\le ${q}\\end{cases}`)} системийн хэдэн бүхэл шийд байх вэ?`,q-p,`Бүхэл шийдүүд: ${M(Array.from({length:q-p},(_,i)=>p+1+i).join(',\\ '))} — нийт ${q-p}.`)}}
]});

G.push({id:'diskr',unit:U4,name:'Дискриминант мэргэн',les:'15, 16',desc:'Квадрат тэгшитгэл: D, шийдийн тоо, язгуур, Виетийн теорем, биквадрат тэгшитгэл.',levels:[
 {name:'D олох',gen(){const a=pick([1,2,3,-1,-2]),b=ri(-8,8),c=ri(-9,9);const D=b*b-4*a*c;return nm(`${M(poly([a,b,c])+'=0')} тэгшитгэлийн дискриминантыг ол.`,D,`${M(`D=b^{2}-4ac=${par(b)}^{2}-4\\cdot${par(a)}\\cdot${par(c)}=${D}`)}.`)}},
 {name:'Шийдийн тоо',gen(){const t=ri(0,2);let a,b,c,D;if(t!==1){do{a=pick([1,2,-1,3]);b=ri(-8,8);c=ri(-9,9);D=b*b-4*a*c}while((t===0&&D<=0)||(t===2&&D>=0))}
  if(t===1){const r=nz(-5,5);a=pick([1,-1]);b=-2*a*r;c=a*r*r;D=0}
  const L=['2 шийдтэй','1 шийдтэй','Шийдгүй'];return ch(`${M(poly([a,b,c])+'=0')} хэдэн шийдтэй вэ?`,L[t],L.filter((_,i)=>i!==t),`${M(`D=${b*b-4*a*c}`)}: ${t===0?'D > 0 → 2 шийд':t===1?'D = 0 → 1 шийд':'D < 0 → шийдгүй'}.`,{fixed:L})}},
 {name:'Язгуур олох',gen(){let x1,x2;do{x1=nz(-7,7);x2=nz(-7,7)}while(x1===x2||x1===-x2);const a=pick([1,1,2]);const s=[x1,x2].sort((u,v)=>u-v);
  const f=(u,v)=>M(`x_1=${Math.min(u,v)},\\ x_2=${Math.max(u,v)}`);const D=a*a*(x1-x2)**2;
  return ch(`${M(poly([a,-a*(x1+x2),a*x1*x2])+'=0')} тэгшитгэлийг бод.`,f(s[0],s[1]),[f(-s[0],-s[1]),f(-s[0],s[1]),f(s[0],-s[1]),f(s[0]*2,s[1]*2)],
  `${M(`D=${D}`)}, ${M(`\\sqrt{D}=${Math.sqrt(D)}`)}. ${M(`x=\\dfrac{${a*(x1+x2)}\\pm${Math.sqrt(D)}}{${2*a}}`)}: ${M(`x_1=${s[0]},\\ x_2=${s[1]}`)}.`)}},
 {name:'Виетийн теорем',gen(){let x1,x2;do{x1=nz(-8,8);x2=nz(-8,8)}while(x1===x2);const p=-(x1+x2),q=x1*x2;const sum=Math.random()<0.5;
  return nm(`${M(poly([1,p,q])+'=0')} тэгшитгэлийн язгууруудын ${sum?'нийлбэр':'үржвэр'}ийг ол.`,sum?-p:q,`Виетийн теорем: ${M(`x_1+x_2=-p=${-p}`)}, ${M(`x_1x_2=q=${q}`)}.`)}},
 {name:'Биквадрат тэгшитгэл',gen(){let p,q;do{p=ri(1,5);q=ri(1,6)}while(p===q);const neg=Math.random()<0.4;
  if(neg){const r=ri(1,6);const b=r-p*p,c=-p*p*r;return ch(`Бод: ${M(poly([1,0,b,0,c])+'=0')}`,M(`x=\\pm${p}`),[M(`x=\\pm${p};\\ \\pm\\sqrt{${r}}`),M(`x=${p}`),M(`x=\\pm${p*p}`)],`${M('x^{2}=t\\ (t\\ge0)')}: ${M(poly([1,b,c],'t')+'=0')}, ${M(`t_1=${p*p},\\ t_2=${-r}`)}. ${M(`t_2<0`)} тохирохгүй. ${M(`x^{2}=${p*p}\\Rightarrow x=\\pm${p}`)}.`)}
  const b=-(p*p+q*q),c=p*p*q*q;const s=[p,q].sort((u,v)=>u-v);return ch(`Бод: ${M(poly([1,0,b,0,c])+'=0')}`,M(`x=\\pm${s[0]};\\ \\pm${s[1]}`),[M(`x=${s[0]};\\ ${s[1]}`),M(`x=\\pm${s[0]*s[0]};\\ \\pm${s[1]*s[1]}`),M(`x=\\pm${s[0]+s[1]}`)],`${M('x^{2}=t')}: ${M(poly([1,b,c],'t')+'=0')}, ${M(`t=${p*p}`)} эсвэл ${M(`t=${q*q}`)}. Буцааж орлуулахад 4 шийд.`)}}
]});

function regionDraw(lines,points,showReg){return function(ctx,w,h,e){const P=window.M10plane(ctx.canvas,w,h,-7,7,-7,7);P.grid();
  if(e.reveal||showReg){for(let px=0;px<w;px+=6)for(let py=0;py<h;py+=6){const x=P.iX(px),y=P.iY(py);if(lines.every(L=>L.ok(x,y))){ctx.fillStyle='rgba(46,139,87,.22)';ctx.fillRect(px,py,6,6)}}}
  lines.forEach(L=>P.fn(x=>L.k*x+L.b,css('--navy'),2.5,L.strict?[7,5]:null));points.forEach(p=>P.dot(p[0],p[1],'#f2a541',5,p[2]))}}
G.push({id:'muj',unit:U4,name:'Шийдийн муж будагч',les:'17',desc:'Хоёр хувьсагчтай тэнцэтгэл биш ба системийн шийдийн муж.',levels:[
 {name:'Цэг мужид орох уу',gen(){const k=pick([-2,-1,1,2,0.5,-0.5]),b=ri(-3,3),op=pick(['>','\\ge','<','\\le']);let x,y;do{x=ri(-5,5);y=ri(-5,5)}while(Math.abs(y-(k*x+b))<0.5);
  const ok=op==='>'||op==='\\ge'?y>k*x+b:y<k*x+b;const kt=k===0.5?'\\tfrac12':k===-0.5?'-\\tfrac12':k===1?'':k===-1?'-':String(k);
  const L={k,b,strict:op==='>'||op==='<',ok:(X,Y)=>op==='>'||op==='\\ge'?Y>=k*X+b:Y<=k*X+b};
  return ch(`${M(pt(x,y))} цэг ${M(`y ${op} ${kt}x${b?(b<0?'-':'+')+Math.abs(b):''}`)} тэнцэтгэл бишийн шийд мөн үү?`,ok?'Тийм':'Үгүй',[ok?'Үгүй':'Тийм'],`Орлуулна: ${M(`${y}\\ ?\\ ${dec(k*x+b)}`)}. ${ok?'Үнэн тул шийд мөн.':'Худал тул шийд биш.'} Ногоон муж нь шийд.`,{fixed:YN,draw:regionDraw([L],[[x,y,'']]),figH:1})}},
 {name:'Системийн муж',gen(){let k1,b1,k2,b2,pts,good;const ks=[-2,-1,-0.5,0.5,1,2];do{k1=pick(ks);b1=ri(-3,1);k2=pick(ks);b2=ri(1,4);
   const cand=[];for(let i=0;i<40&&cand.length<4;i++){const x=ri(-5,5),y=ri(-5,5);if(Math.abs(y-k1*x-b1)<0.6||Math.abs(y-k2*x-b2)<0.6)continue;if(cand.some(c=>c[0]===x&&c[1]===y))continue;cand.push([x,y])}
   pts=cand;good=pts.filter(p=>p[1]>=k1*p[0]+b1&&p[1]<=k2*p[0]+b2)}while(pts.length<4||good.length!==1||k1===k2);
  const names=['A','B','C','D'];const lab=pts.map((p,i)=>[p[0],p[1],names[i]]);const kt=k=>k===0.5?'\\tfrac12':k===-0.5?'-\\tfrac12':k===1?'':k===-1?'-':String(k);
  const S=`\\begin{cases}y\\ge ${kt(k1)}x${b1?(b1<0?'-':'+')+Math.abs(b1):''}\\\\ y\\le ${kt(k2)}x+${b2}\\end{cases}`;const gi=pts.indexOf(good[0]);
  const L=[{k:k1,b:b1,ok:(x,y)=>y>=k1*x+b1},{k:k2,b:b2,ok:(x,y)=>y<=k2*x+b2}];
  return ch(`Аль цэг ${M(S)} системийн шийд вэ?`,names[gi]+' '+M(pt(pts[gi][0],pts[gi][1])),pts.map((p,i)=>names[i]+' '+M(pt(p[0],p[1]))).filter((_,i)=>i!==gi),`Цэг бүрийг хоёр тэнцэтгэл бишид орлуулна. Зөвхөн ${names[gi]} цэг хоёуланг нь хангана (ногоон муж).`,{draw:regionDraw(L,lab),figH:1})}},
 {name:'Төсөвт багтах уу',gen(){const p1=pick([1500,2000,2500,3000]),p2=pick([500,1000,1500]);const B=pick([10000,12000,15000]);const cost=o=>p1*o[0]+p2*o[1];let g;do g=[ri(1,5),ri(1,8)];while(cost(g)>B);
  const opts=[g];let guard=0;while(opts.length<4&&guard++<500){const o=[ri(1,9),ri(1,14)];if(cost(o)>B&&!opts.some(z=>z[0]===o[0]&&z[1]===o[1]))opts.push(o)}
  return ch(`Дэвтэр ${p1}₮, үзэг ${p2}₮. ${B}₮-өөс хэтрүүлэхгүйгээр аль худалдан авалтыг хийж болох вэ? ${M(`${p1}x+${p2}y\\le ${B}`)}`,`${g[0]} дэвтэр, ${g[1]} үзэг`,opts.slice(1).map(o=>`${o[0]} дэвтэр, ${o[1]} үзэг`),
  opts.map(o=>`${o[0]}·${p1} + ${o[1]}·${p2} = ${cost(o)}${cost(o)<=B?' ≤ '+B+' ✓':' > '+B}`).join('<br>'))}}
]});

G.push({id:'iltgegch_teg',unit:U4,name:'Илтгэгч тэгшитгэл',les:'18',desc:'Ижил сууриар илэрхийлэх ба орлуулгаар илтгэгч тэгшитгэл бодох.',levels:[
 {name:'Ижил суурь',gen(){const a=pick([2,3,5]);const k=a===2?ri(1,7):a===3?ri(1,5):ri(1,4);const neg=Math.random()<0.35;const v=a**k;
  return nm(`Бод: ${M(`${a}^{x}=${neg?ft(1,v):v}`)}`,neg?-k:k,`${M(`${neg?ft(1,v):v}=${a}^{${neg?-k:k}}`)} тул ${M(`x=${neg?-k:k}`)}.`)}},
 {name:'Өөр суурь',gen(){const [b,p,q]=pick([[2,2,3],[2,3,2],[3,2,3],[2,2,5],[5,2,3],[3,3,2],[2,4,3],[2,3,4]]);const B1=b**p,B2=b**q;
  return nm(`Бод: ${M(`${B1}^{x}=${B2}`)}`,q/p,`Хоёр талыг ${M(String(b))}-ын зэргээр бичнэ: ${M(`${b}^{${p}x}=${b}^{${q}}`)}, ${M(`${p}x=${q}`)}, ${M(`x=${ft(q,p)}`)}.`,{ans:M(ft(q,p))})}},
 {name:'Илтгэгчид илэрхийлэл',gen(){const a=pick([2,3]),k=ri(1,4);if(Math.random()<0.5){const c=nz(-4,4);return nm(`Бод: ${M(`${a}^{x${c<0?'-':'+'}${Math.abs(c)}}=${a**k}`)}`,k-c,`${M(`x${c<0?'-':'+'}${Math.abs(c)}=${k}`)}, ${M(`x=${k-c}`)}.`)}
  return nm(`Бод: ${M(`${a}^{2x-1}=${a**k}`)}`,(k+1)/2,`${M(`2x-1=${k}`)}, ${M(`x=${ft(k+1,2)}`)}.`,{ans:M(ft(k+1,2))})}},
 {name:'Орлуулга',gen(){const s=ri(1,3);const u1=2**s;const neg=Math.random()<0.5;let u2;do{u2=neg?-ri(1,4):2**(s===1?ri(2,3):pick([0,1].concat(s===3?[2]:[]).filter(z=>z!==s)))}while(u1+u2===0);const sum=u1+u2,pr=u1*u2;
  const sols=neg?[s]:[s,Math.round(Math.log2(u2))].sort((a,b)=>a-b);const A=M('x='+sols.join(';\\ x='));
  const eq=`4^{x}${sum<0?'+':'-'}${Math.abs(sum)}\\cdot2^{x}${pr<0?'-':'+'}${Math.abs(pr)}=0`;
  return ch(`Бод: ${M(eq.replace('-1\\cdot','-').replace('+1\\cdot','+'))}`,A,[M('x='+(neg?[s,-s]:[sols[0]]).join(';\\ x=')),M('x='+u1),M(neg?`x=${s};\\ x=${Math.abs(u2)}`:'x='+(sols[1]+1))],
  `${M('2^{x}=t\\ (t>0)')} гэвэл ${M(`t^{2}${sum<0?'+':'-'}${Math.abs(sum)}t${pr<0?'-':'+'}${Math.abs(pr)}=0`)}, ${M(`t_1=${u1},\\ t_2=${u2}`)}. ${neg?M('t_2<0')+' тохирохгүй. ':''}${M('2^{x}=t')}-ээс ${A}.`)}}
]});

/* ===== 5. КООРДИНАТ ===== */
const gridP=(base,check,sol,ex)=>Object.assign({type:'grid',draw:base,check,sol},ex);
G.push({id:'koord',unit:U5,name:'Координатын тулаан',les:'20, 21',desc:'Тор дээр цэг тавих, мөч, тэгш хэмт цэг, дундаж цэг, хоёр цэгийн зай.',levels:[
 {name:'Цэг тавих',gen(){const x=ri(-6,6),y=ri(-6,6);return gridP((P,e)=>{if(e.pt)P.dot(e.pt[0],e.pt[1],'#f2a541',6);if(e.reveal)P.dot(x,y,css('--ok'),7,'A')},q=>q[0]===x&&q[1]===y,`${M(`A${pt(x,y)}`)}: ${M('x='+x)} — хэвтээ, ${M('y='+y)} — босоо.`,{q:`Тор дээр ${M(`A${pt(x,y)}`)} цэгийг дар.`})}},
 {name:'Мөч',gen(){const x=nz(-7,7),y=nz(-7,7);const qd=x>0?(y>0?'I':'IV'):(y>0?'II':'III');const L=['I','II','III','IV'];
  return ch(`${M(`M${pt(x,y)}`)} цэг аль мөчид байх вэ?`,qd+' мөч',L.filter(z=>z!==qd).map(z=>z+' мөч'),`Тэмдгүүд ${M(`(${x>0?'+':'-'};\\ ${y>0?'+':'-'})`)}: I (+;+), II (−;+), III (−;−), IV (+;−).`,{fixed:L.map(z=>z+' мөч')})}},
 {name:'Тэгш хэмт цэг',gen(){const x=nz(-6,6),y=nz(-6,6);const t=pick(['Ox','Oy','O','y=x']);const T={Ox:[x,-y],Oy:[-x,y],O:[-x,-y],'y=x':[y,x]}[t];const nm2={Ox:'Ox тэнхлэгийн',Oy:'Oy тэнхлэгийн',O:'O цэгийн','y=x':'y = x шулууны'}[t];
  return gridP((P,e)=>{if(t==='y=x')P.seg(-7.5,-7.5,7.5,7.5,css('--mut'),1.5,[5,4]);P.dot(x,y,css('--navy'),6,'P');if(e.pt)P.dot(e.pt[0],e.pt[1],'#f2a541',6);if(e.reveal)P.dot(T[0],T[1],css('--ok'),7,"P′")},q=>q[0]===T[0]&&q[1]===T[1],
  `${nm2} хувьд: ${M(`${pt(x,y)}\\to${pt(T[0],T[1])}`)}. ${({Ox:'y-ийн тэмдэг солигдоно.',Oy:'x-ийн тэмдэг солигдоно.',O:'Хоёулаа солигдоно.','y=x':'x, y байраа солино.'})[t]}`,{q:`${M(`P${pt(x,y)}`)} цэгтэй ${nm2} хувьд тэгш хэмтэй цэгийг дар.`})}},
 {name:'Дундаж цэг',gen(){let a,b,c,d;do{a=ri(-6,6);b=ri(-6,6);c=ri(-6,6);d=ri(-6,6)}while((a+c)%2||(b+d)%2||(a===c&&b===d));const mx=(a+c)/2,my=(b+d)/2;
  return gridP((P,e)=>{P.seg(a,b,c,d,css('--navy'),2);P.dot(a,b,css('--navy'),6,'A');P.dot(c,d,css('--navy'),6,'B');if(e.pt)P.dot(e.pt[0],e.pt[1],'#f2a541',6);if(e.reveal)P.dot(mx,my,css('--ok'),7,'M')},q=>q[0]===mx&&q[1]===my,
  `${M(`M\\left(\\frac{${a}+${par(c)}}{2};\\ \\frac{${b}+${par(d)}}{2}\\right)=${pt(mx,my)}`)}.`,{q:`${M(`A${pt(a,b)}`)}, ${M(`B${pt(c,d)}`)} хэрчмийн дундаж цэгийг дар.`})}},
 {name:'Хоёр цэгийн зай',gen(){let a,b,c,d,dx,dy;do{[dx,dy]=pick([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5],[0,5],[5,0],[0,7]]);dx*=pick([1,-1]);dy*=pick([1,-1]);a=ri(-6,6);b=ri(-6,6);c=a+dx;d=b+dy}while(Math.abs(c)>9||Math.abs(d)>9);const L=Math.hypot(dx,dy);
  return nm(`${M(`A${pt(a,b)}`)} ба ${M(`B${pt(c,d)}`)} цэгүүдийн хоорондох зайг ол.`,L,`${M(`AB=\\sqrt{(${c}-${par(a)})^{2}+(${d}-${par(b)})^{2}}=\\sqrt{${dx*dx}+${dy*dy}}=${L}`)}.`)}}
]});

G.push({id:'nalalt',unit:U5,name:'Налуу зам',les:'22, 23',desc:'Шулууны налалт ба тэгшитгэл, параллель ба перпендикуляр, тойргийн тэгшитгэл.',levels:[
 {name:'Хоёр цэгээр налалт',gen(){let a,b,c,d;do{a=ri(-6,6);b=ri(-6,6);c=ri(-6,6);d=ri(-6,6)}while(a===c);return nm(`${M(`A${pt(a,b)}`)}, ${M(`B${pt(c,d)}`)} цэгүүдийг дайрсан шулууны налалтыг ол.`,(d-b)/(c-a),`${M(`k=\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac{${d}-${par(b)}}{${c}-${par(a)}}=${ft(d-b,c-a)}`)}.`,{ans:M(ft(d-b,c-a))})}},
 {name:'Шулуун тааруулах',gen(){const KL=[-2,-1.5,-1,-0.5,0,0.5,1,1.5,2];let k,b,p1,p2;do{k=pick(KL.filter(z=>z));b=ri(-4,4);const xs=sh([-4,-3,-2,-1,1,2,3,4]).filter(x=>Number.isInteger(k*x)&&Math.abs(k*x+b)<=6);p1=xs[0];p2=xs[1]}while(p1===undefined||p2===undefined);
  const kt=v=>v===1?'':v===-1?'-':String(v).replace('.','{,}');
  return {type:'slider',q:`Гулсуураар ${M('k')} ба ${M('b')}-г тохируулж ${M('y=kx+b')} шулууныг хоёр одоор дайруул.`,params:[{k:'k',label:'k',list:KL,val:0},{k:'b',label:'b',min:-6,max:6,step:1,val:0}],
   live:v=>M('y='+(v.k===0?String(v.b):kt(v.k)+'x'+(v.b?(v.b<0?' - ':' + ')+Math.abs(v.b):''))),check:v=>v.k===k&&v.b===b,
   draw(ctx,w,h,e){const P=window.M10plane(ctx.canvas,w,h,-7,7,-7,7);P.grid();const v=e.v||{k:0,b:0};if(e.reveal)P.fn(x=>k*x+b,css('--ok'),3,[6,4]);P.fn(x=>v.k*x+v.b,css('--navy'),3);[[p1,k*p1+b],[p2,k*p2+b]].forEach(q=>P.star(q[0],q[1],'#f2a541'))},
   sol:`Одуудын координат ${M(pt(p1,k*p1+b))}, ${M(pt(p2,k*p2+b))}: ${M(`k=\\dfrac{${k*p2+b}-${par(k*p1+b)}}{${p2}-${par(p1)}}=${String(k).replace('.','{,}')}`)}, ${M('b='+b)}.`,n:3}},n:3},
 {name:'Параллель, перпендикуляр',gen(){const [p,q]=pick([[2,1],[3,1],[-2,1],[1,2],[-1,3],[3,2],[-4,1],[1,4],[-3,2]]);const b=ri(-5,5);const perp=Math.random()<0.5;const [rn,rd]=perp?fr(-q,p):[p,q];
  return nm(`${M(`y=${ft(p,q)}x${b?(b<0?'-':'+')+Math.abs(b):''}`)} шулуунтай ${perp?'перпендикуляр':'параллель'} шулууны налалтыг ол.`,rn/rd,perp?`${M('k_1k_2=-1')}: ${M(`k_2=-1:\\left(${ft(p,q)}\\right)=${ft(rn,rd)}`)}.`:`Параллель шулуунуудын налалт тэнцүү: ${M('k='+ft(p,q))}.`,{ans:M(ft(rn,rd))})}},
 {name:'Ерөнхий тэгшитгэлээс',gen(){const A=nz(-6,6),B=nz(-6,6),C=ri(-9,9);return nm(`${M(`${poly([A,0]).replace('x','x')}${B<0?' - ':' + '}${Math.abs(B)===1?'':Math.abs(B)}y${C?(C<0?' - ':' + ')+Math.abs(C):''}=0`)} шулууны налалтыг ол.`,-A/B,`${M('y')}-г ялгана: ${M(`${B}y=${-A}x${-C?(-C<0?'-':'+')+Math.abs(C):''}`)}, ${M(`k=-\\dfrac{A}{B}=${ft(-A,B)}`)}.`,{ans:M(ft(-A,B))})}},
 {name:'Тойргийн тэгшитгэл',gen(){if(Math.random()<0.5){const r=ri(2,12);return nm(`${M(`x^{2}+y^{2}=${r*r}`)} тойргийн радиусыг ол.`,r,`${M('x^{2}+y^{2}=r^{2}')}: ${M(`r^{2}=${r*r}`)}, ${M('r='+r)}.`)}
  const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);const on=Math.random()<0.5;const x=a*pick([1,-1]),y=(on?b:b+1)*pick([1,-1]);
  return ch(`${M(pt(x,y))} цэг ${M(`x^{2}+y^{2}=${c*c}`)} тойрог дээр байх уу?`,on?'Тийм':'Үгүй',[on?'Үгүй':'Тийм'],`${M(`${par(x)}^{2}+${par(y)}^{2}=${x*x+y*y}`)} ${on?'= '+c*c+' тул тойрог дээр.':'≠ '+c*c+' тул тойрог дээр биш.'}`,{fixed:YN})}}
]});

/* ===== 6. ВЕКТОР ===== */
const vt=(x,y)=>M(pt(x,y));
G.push({id:'vektor',unit:U6,name:'Векторын навигатор',les:'24, 25, 26',desc:'Векторын координат, урт, нэмэх, хасах, тоогоор үржүүлэх, коллинеар вектор.',levels:[
 {name:'Координат',gen(){let a,b,c,d;do{a=ri(-6,6);b=ri(-6,6);c=ri(-6,6);d=ri(-6,6)}while(c-a===0||d-b===0||Math.abs(c-a)===Math.abs(d-b));const dx=c-a,dy=d-b;return ch(`${M(`A${pt(a,b)}`)}, ${M(`B${pt(c,d)}`)} бол ${M('\\overrightarrow{AB}')}-ийн координат хэд вэ?`,vt(dx,dy),[vt(a-c,b-d),vt(a+c,b+d),vt(dy,dx),vt(dx,-dy)],`Төгсгөлөөс эхлэлийг хасна: ${M(`\\overrightarrow{AB}=(${c}-${par(a)};\\ ${d}-${par(b)})=${pt(dx,dy)}`)}.`)}},
 {name:'Урт',gen(){const [x,y]=pick([[3,4],[4,3],[6,8],[5,12],[8,6],[0,5],[12,5],[9,12]]).map(z=>z*pick([1,-1]));const L=Math.hypot(x,y);return nm(`${M(`\\vec a=${pt(x,y)}`)} векторын уртыг ол.`,L,`${M(`|\\vec a|=\\sqrt{${par(x)}^{2}+${par(y)}^{2}}=\\sqrt{${x*x+y*y}}=${L}`)}.`)}},
 {name:'Үйлдэл',gen(){const a=[ri(-5,5),ri(-5,5)],b=[ri(-5,5),ri(-5,5)];const k=pick([2,3,-1,-2]),l=pick([1,-1,2]);const r=[k*a[0]+l*b[0],k*a[1]+l*b[1]];const e=(k===1?'':k===-1?'-':k)+'\\vec a'+(l<0?' - ':' + ')+(Math.abs(l)===1?'':Math.abs(l))+'\\vec b';
  return ch(`${M(`\\vec a=${pt(a[0],a[1])}`)}, ${M(`\\vec b=${pt(b[0],b[1])}`)} бол ${M(e)} хэд вэ?`,vt(r[0],r[1]),[vt(k*a[0]-l*b[0],k*a[1]-l*b[1]),vt(a[0]+b[0],a[1]+b[1]),vt(k*a[0]+l*b[1],k*a[1]+l*b[0]),vt(r[0]+1,r[1])],`Координат бүрээр: ${M(`(${k}\\cdot${par(a[0])}${l<0?'-':'+'}${Math.abs(l)}\\cdot${par(b[0])};\\ ${k}\\cdot${par(a[1])}${l<0?'-':'+'}${Math.abs(l)}\\cdot${par(b[1])})=${pt(r[0],r[1])}`)}.`)}},
 {name:'Тор дээр нийлбэр',gen(){let a,b;do{a=[ri(-4,4),ri(-4,4)];b=[ri(-4,4),ri(-4,4)]}while(!(a[0]||a[1])||!(b[0]||b[1])||Math.abs(a[0]+b[0])>6||Math.abs(a[1]+b[1])>6);const s=[a[0]+b[0],a[1]+b[1]];
  return gridP((P,e)=>{P.arrow(0,0,a[0],a[1],css('--navy'),'a');P.arrow(0,0,b[0],b[1],'#7a4fb5','b');if(e.pt)P.dot(e.pt[0],e.pt[1],'#f2a541',6);if(e.reveal){P.arrow(a[0],a[1],s[0],s[1],'#7a4fb5');P.arrow(0,0,s[0],s[1],css('--ok'),'a+b')}},q=>q[0]===s[0]&&q[1]===s[1],
  `Гурвалжны дүрэм: ${M('\\vec a')}-ийн төгсгөлөөс ${M('\\vec b')}-г үргэлжлүүлнэ. ${M(`\\vec a+\\vec b=${pt(s[0],s[1])}`)}.`,{q:`${M('\\vec a+\\vec b')} вектор ${M('O')}-оос гарвал төгсгөл нь хаана байх вэ? Тор дээр дар.`})}},
 {name:'Коллинеар',gen(){const m=nz(-4,4),n=nz(-4,4);const t=pick([2,3,-2,-1,4]);return nm(`${M(`\\vec a=${pt(m,n)}`)} ба ${M(`\\vec b=(${t*m};\\ k)`)} коллинеар байх ${M('k')}-г ол.`,t*n,`Коллинеар бол координат пропорциональ: ${M(`\\dfrac{${t*m}}{${m}}=\\dfrac{k}{${n}}`)}, ${M(`k=${t}\\cdot${par(n)}=${t*n}`)}.`)}}
]});

G.push({id:'huch',unit:U6,name:'Хүчний тэнцвэр',les:'26, 27',desc:'Хүчний векторуудыг тэнцвэржүүлэх, скаляр үржвэр, перпендикуляр ба векторуудын өнцөг.',levels:[
 {name:'Тэнцвэр',gen(){let a,b,c;do{a=[ri(-5,5),ri(-5,5)];b=[ri(-5,5),ri(-5,5)];c=[-(a[0]+b[0]),-(a[1]+b[1])]}while(!c[0]||!c[1]||Math.abs(c[0])===Math.abs(c[1]));return ch(`${M(`\\vec F_1=${pt(a[0],a[1])}`)}, ${M(`\\vec F_2=${pt(b[0],b[1])}`)}. Бие тэнцвэрт байхын тулд ${M('\\vec F_3')} ямар байх вэ?`,vt(c[0],c[1]),[vt(-c[0],-c[1]),vt(a[0]-b[0],a[1]-b[1]),vt(c[1],c[0]),vt(c[0],-c[1])],`${M('\\vec F_1+\\vec F_2+\\vec F_3=\\vec0')}: ${M(`\\vec F_3=-(\\vec F_1+\\vec F_2)=${pt(c[0],c[1])}`)}.`)}},
 {name:'Скаляр үржвэр',gen(){const a=[ri(-6,6),ri(-6,6)],b=[ri(-6,6),ri(-6,6)];const v=a[0]*b[0]+a[1]*b[1];return nm(`${M(`\\vec a=${pt(a[0],a[1])}`)}, ${M(`\\vec b=${pt(b[0],b[1])}`)} бол ${M('\\vec a\\cdot\\vec b')}-г ол.`,v,`${M(`\\vec a\\cdot\\vec b=x_1x_2+y_1y_2=${par(a[0])}\\cdot${par(b[0])}+${par(a[1])}\\cdot${par(b[1])}=${v}`)}.`)}},
 {name:'Перпендикуляр',gen(){let a,b,c;do{a=nz(-6,6);b=nz(-6,6);c=nz(-6,6)}while((a*b)%c);const m=-a*b/c;return nm(`${M(`\\vec a=(${a};\\ m)`)} ба ${M(`\\vec b=(${b};\\ ${c})`)} перпендикуляр байх ${M('m')}-г ол.`,m,`Перпендикуляр бол ${M('\\vec a\\cdot\\vec b=0')}: ${M(`${a}\\cdot${par(b)}+m\\cdot${par(c)}=0`)}, ${M('m='+m)}.`)}},
 {name:'Векторуудын өнцөг',gen(){const pool=[['(1;\\ 0)','(1;\\ 1)',45],['(1;\\ 0)','(0;\\ 2)',90],['(2;\\ 0)','(-3;\\ 0)',180],['(1;\\ 2)','(2;\\ 4)',0],['(1;\\ 0)','(-1;\\ 1)',135],['(3;\\ 4)','(4;\\ -3)',90],['(1;\\ 0)','(1;\\ \\sqrt3)',60],['(1;\\ 0)','(-1;\\ \\sqrt3)',120],['(\\sqrt3;\\ 1)','(1;\\ 0)',30],['(-\\sqrt3;\\ 1)','(1;\\ 0)',150],['(2;\\ 2)','(0;\\ 5)',45]];
  const [a,b,d]=pick(pool);const D=[0,30,45,60,90,120,135,150,180];return ch(`${M(`\\vec a=${a}`)}, ${M(`\\vec b=${b}`)} векторуудын хоорондох өнцгийг ол.`,M(deg(d)),sh(D.filter(x=>x!==d)).map(x=>M(deg(x))),`${M('\\cos\\varphi=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}')}. Бодоход ${M(`\\varphi=${deg(d)}`)}.`)}}
]});

/* ===== 7. МАТРИЦ ===== */
const rm=(r,c,a=-5,b=9)=>Array.from({length:r},()=>Array.from({length:c},()=>ri(a,b)));
const mmap=(A,f)=>A.map((r,i)=>r.map((x,j)=>f(x,i,j)));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
G.push({id:'matrits',unit:U7,name:'Матрицын дэлгүүр',les:'28, 29',desc:'Матрицын хэмжээс, нэмэх, тоогоор үржүүлэх, матриц үржүүлэх (мөр × багана).',levels:[
 {name:'Хэмжээс',gen(){let r,c;do{r=ri(1,4);c=ri(1,4)}while(r===c);return ch(`${M(mt(rm(r,c,0,9)))} матрицын хэмжээс хэд вэ?`,M(`${r}\\times${c}`),[M(`${c}\\times${r}`),M(`${r}\\times${c+1}`),M(`${r+1}\\times${c}`)],`${r} мөр, ${c} багана: ${M(`${r}\\times${c}`)} («мөр × багана»).`)}},
 {name:'Нэмэх',gen(){const A=rm(2,2),B=rm(2,2);const C=mmap(A,(x,i,j)=>x+B[i][j]);return ch(`${M(mt(A)+'+'+mt(B))} = ?`,M(mt(C)),[M(mt(mmap(A,(x,i,j)=>x-B[i][j]))),M(mt(mmap(C,(x,i,j)=>i===j?x+1:x))),M(mt([[C[0][0],C[1][0]],[C[0][1],C[1][1]]]))],`Харгалзах элементүүдийг нэмнэ: ${M(mt(C))}.`)}},
 {name:'Тоогоор үржүүлэх',gen(){const k=pick([2,3,-1,-2,4]);const A=rm(2,3,-4,6);const C=mmap(A,x=>k*x);return ch(`${M(k+'\\cdot'+mt(A))} = ?`,M(mt(C)),[M(mt(mmap(A,x=>x+k))),M(mt(mmap(C,(x,i,j)=>i===0?x:A[i][j])))].concat([M(mt(mmap(A,x=>-k*x)))]),`Элемент бүрийг ${k}-аар үржүүлнэ.`)}},
 {name:'Матриц үржүүлэх',gen(){const A=rm(2,2,-3,5),B=rm(2,2,-3,5);const C=mm(A,B);const i=ri(0,1),j=ri(0,1);return nm(`${M('A='+mt(A))}, ${M('B='+mt(B))}. ${M('AB')} үржвэрийн ${M(`c_{${i+1}${j+1}}`)} элементийг ол.`,C[i][j],`${i+1}-р мөрийг ${j+1}-р баганаар: ${M(`${par(A[i][0])}\\cdot${par(B[0][j])}+${par(A[i][1])}\\cdot${par(B[1][j])}=${C[i][j]}`)}. ${M('AB='+mt(C))}.`)}},
 {name:'Үржүүлж болох уу',gen(){const m=ri(1,4),n=ri(1,4),q=ri(1,4);const ok=Math.random()<0.6;const p=ok?n:(n%4)+1;const NO='Үржүүлж болохгүй';
  return ch(`${M(`A_{${m}\\times${n}}`)} ба ${M(`B_{${p}\\times${q}}`)} бол ${M('AB')} үржвэрийн хэмжээс ямар вэ?`,ok?M(`${m}\\times${q}`):NO,(ok?[NO,M(`${n}\\times${p}`),M(`${q}\\times${m}`),M(`${m}\\times${n}`)]:[M(`${m}\\times${q}`),M(`${n}\\times${p}`),M(`${m}\\times${p}`)]).concat([M(`${m+1}\\times${q}`),M(`${m}\\times${q+1}`),M(`${p+1}\\times${n+1}`)]),
  ok?`A-ийн багана (${n}) = B-ийн мөр (${p}) тул үржүүлж болно. Үр дүн ${M(`${m}\\times${q}`)}.`:`A-ийн баганын тоо ${n}, B-ийн мөрийн тоо ${p} — тэнцүү биш тул үржүүлж болохгүй.`)}}
]});

const det=A=>A[0][0]*A[1][1]-A[0][1]*A[1][0];
G.push({id:'nuuts',unit:U7,name:'Нууц код',les:'30, 31',desc:'Тодорхойлогч, урвуу матриц, системийг матрицаар бодох, мессеж шифрлэх.',levels:[
 {name:'Тодорхойлогч',gen(){const A=rm(2,2,-6,9);return nm(`${M('|A|')}-г ол: ${M('A='+mt(A))}`,det(A),`${M(`|A|=ad-bc=${par(A[0][0])}\\cdot${par(A[1][1])}-${par(A[0][1])}\\cdot${par(A[1][0])}=${det(A)}`)}.`)}},
 {name:'Урвуутай юу',gen(){let A;if(Math.random()<0.5){const a=nz(-4,4),b=nz(-4,4),k=pick([2,3,-1,-2]);A=[[a,b],[k*a,k*b]]}else{do A=rm(2,2,-5,6);while(!det(A))}const d=det(A);
  return ch(`${M('A='+mt(A))} урвуу матрицтай юу?`,d?'Тийм':'Үгүй',[d?'Үгүй':'Тийм'],`${M(`|A|=${d}`)}. ${d?'|A| ≠ 0 тул урвуутай.':'|A| = 0 тул урвуугүй.'}`,{fixed:YN})}},
 {name:'Урвуу матриц',gen(){let A;do A=rm(2,2,-4,5);while(Math.abs(det(A))!==1||A[0][1]===0||A[1][0]===0);const d=det(A);const I=[[A[1][1]*d,-A[0][1]*d],[-A[1][0]*d,A[0][0]*d]];
  return ch(`${M('A='+mt(A))} бол ${M('A^{-1}')}-г ол.`,M(mt(I)),[M(mt([[A[1][1],A[0][1]],[A[1][0],A[0][0]]])),M(mt([[A[0][0],-A[0][1]],[-A[1][0],A[1][1]]])),M(mt([[-I[0][0],-I[0][1]],[-I[1][0],-I[1][1]]])),M(mt([[I[0][0],I[1][0]],[I[0][1],I[1][1]]])),M(mt([[A[0][0],A[0][1]],[A[1][0],A[1][1]]])),M(mt([[I[0][0]+1,I[0][1]],[I[1][0],I[1][1]]]))],
  `${M(`|A|=${d}`)}. ${M('A^{-1}=\\dfrac{1}{|A|}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}')} ${M('='+mt(I))}. Шалгалт: ${M('A\\cdot A^{-1}=E')}.`)}},
 {name:'Систем бодох',gen(){let A;do A=rm(2,2,-4,5);while(!det(A));let x,y;do{x=ri(-5,5);y=ri(-5,5)}while(x===y||x===-y);const b=[A[0][0]*x+A[0][1]*y,A[1][0]*x+A[1][1]*y];const eq=(r,v)=>`${poly([r[0],0])}${r[1]?(r[1]<0?' - ':' + ')+(Math.abs(r[1])===1?'':Math.abs(r[1]))+'y':''}=${v}`;
  return ch(`Бод: ${M(`\\begin{cases}${eq(A[0],b[0])}\\\\ ${eq(A[1],b[1])}\\end{cases}`)}`,M(`x=${x},\\ y=${y}`),[M(`x=${y},\\ y=${x}`),M(`x=${-x},\\ y=${y}`),M(`x=${x},\\ y=${-y}`),M(`x=${x+1},\\ y=${y}`)],
  `${M('A\\cdot X=B')}, ${M(`|A|=${det(A)}`)}, ${M('X=A^{-1}B')}: ${M(`x=${x},\\ y=${y}`)}. Шалгалт: орлуулахад хоёр тэгшитгэл хангагдана.`)}},
 {name:'Мессеж тайлах',gen(){const AB='АБВГДЕЖЗИКЛМНОПРСТУХ';const x=ri(1,20),y=ri(1,20);const s=2*x+y,t=x+y;const L=i=>AB[i-1];
  const leg=AB.split('').map((c,i)=>c+(i+1)).join(' ');const opts=[[x,y],[y,x],[x,(y%20)+1],[(x%20)+1,y],[y,(x%20)+1],[t>20?1:t,x]].map(([u,v])=>(u>=1&&u<=20&&v>=1&&v<=20)?L(u)+L(v):null);
  return ch(`Үсэг бүрийг тоогоор (${leg}) кодлоод ${M('\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}')}-ээр үржүүлэхэд ${M(`\\begin{pmatrix}${s}\\\\${t}\\end{pmatrix}`)} гарсан. Анхны хоёр үсгийг ол.`,L(x)+L(y),opts.slice(1),
  `${M('|A|=1')}, ${M('A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}')}. ${M(`x=${s}-${t}=${x}`)}, ${M(`y=-${s}+2\\cdot${t}=${y}`)}: ${L(x)}${L(y)}.`)}}
]});

/* ===== 8. ХУВИРГАЛТ ===== */
function triDraw(T1,T2){return function(ctx,w,h,e){const P=window.M10plane(ctx.canvas,w,h,-7,7,-7,7);P.grid();P.poly(T1,'rgba(22,50,92,.25)',css('--navy'));P.poly(T2,'rgba(242,165,65,.35)','#f2a541');
  ['A','B','C'].forEach((l,i)=>{P.dot(T1[i][0],T1[i][1],css('--navy'),3.5,l);P.dot(T2[i][0],T2[i][1],'#f2a541',3.5,l+"′")})}}
const TR={Ox:{f:(x,y)=>[x,-y],n:'Ox тэнхлэгийн тэгш хэм',m:[[1,0],[0,-1]]},Oy:{f:(x,y)=>[-x,y],n:'Oy тэнхлэгийн тэгш хэм',m:[[-1,0],[0,1]]},O:{f:(x,y)=>[-x,-y],n:'O цэгийн тэгш хэм (180° эргүүлэлт)',m:[[-1,0],[0,-1]]},D:{f:(x,y)=>[y,x],n:'y = x шулууны тэгш хэм',m:[[0,1],[1,0]]},
 R90:{f:(x,y)=>[-y,x],n:'O-г тойруулан 90° эргүүлэлт (цагийн зүүний эсрэг)',m:[[0,-1],[1,0]]},R270:{f:(x,y)=>[y,-x],n:'O-г тойруулан 90° эргүүлэлт (цагийн зүүний дагуу)',m:[[0,1],[-1,0]]}};
function tri(lim=5){let T;do T=[[ri(-lim,lim),ri(-lim,lim)],[ri(-lim,lim),ri(-lim,lim)],[ri(-lim,lim),ri(-lim,lim)]];while(Math.abs((T[1][0]-T[0][0])*(T[2][1]-T[0][1])-(T[2][0]-T[0][0])*(T[1][1]-T[0][1]))<4);return T}
G.push({id:'huvirgalt',unit:U8,name:'Дүрс хувиргагч',les:'32, 33, 34, 35',desc:'Тэгш хэм, параллель зөөлт, эргүүлэлт, гомотети ба хувиргалтын матриц.',levels:[
 {name:'Тэгш хэм',gen(){const k=pick(['Ox','Oy','O','D']);let T,T2;do{T=tri();T2=T.map(p=>TR[k].f(p[0],p[1]))}while(JSON.stringify(T.slice().sort())===JSON.stringify(T2.slice().sort()));
  return ch('Хөх гурвалжин ABC-г шар гурвалжин A′B′C′ болгосон хувиргалт аль нь вэ?',TR[k].n,['Ox','Oy','O','D'].filter(z=>z!==k).map(z=>TR[z].n),`Жишээ нь ${M(`A${pt(T[0][0],T[0][1])}\\to A'${pt(T2[0][0],T2[0][1])}`)}: ${TR[k].n}.`,{draw:triDraw(T,T2),figH:1})}},
 {name:'Параллель зөөлт',gen(){let a,b,T;do{a=nz(-4,4);b=nz(-4,4);T=tri(3)}while(T.some(p=>Math.abs(p[0]+a)>6||Math.abs(p[1]+b)>6));const T2=T.map(p=>[p[0]+a,p[1]+b]);
  return ch(`ABC-г A′B′C′ болгосон параллель зөөлтийн векторыг ол.`,vt(a,b),[vt(-a,-b),vt(b,a),vt(a,-b),vt(-a,b)],`${M(`\\vec a=A'-A=(${T2[0][0]}-${par(T[0][0])};\\ ${T2[0][1]}-${par(T[0][1])})=${pt(a,b)}`)}.`,{draw:triDraw(T,T2),figH:1})}},
 {name:'Эргүүлэлт',gen(){const k=pick(['R90','R270','O']);const T=tri(4);const T2=T.map(p=>TR[k].f(p[0],p[1]));
  return ch('ABC-г A′B′C′ болгосон хувиргалт аль нь вэ?',TR[k].n,['R90','R270','O','Oy'].filter(z=>z!==k).map(z=>TR[z].n),`${M(`A${pt(T[0][0],T[0][1])}\\to A'${pt(T2[0][0],T2[0][1])}`)}. 90° (цагийн зүүний эсрэг): ${M('(x;\\ y)\\to(-y;\\ x)')}; цагийн зүүний дагуу: ${M('(x;\\ y)\\to(y;\\ -x)')}; 180°: ${M('(x;\\ y)\\to(-x;\\ -y)')}.`,{draw:triDraw(T,T2),figH:1})}},
 {name:'Хувиргалтын матриц',gen(){const k=pick(['Ox','Oy','O','D','R90','R270']);return ch(`«${TR[k].n}» хувиргалтын матрицыг сонго.`,M(mt(TR[k].m)),sh(Object.keys(TR).filter(z=>z!==k)).map(z=>M(mt(TR[z].m))),`Баганууд нь ${M('(1;\\ 0)')} ба ${M('(0;\\ 1)')}-ийн дүрүүд: ${M(pt(...TR[k].f(1,0)))} ба ${M(pt(...TR[k].f(0,1)))}.`)}},
 {name:'Гомотети',gen(){const k=pick([2,3,-2,0.5]);const T=k===0.5?[[2,2],[6,2],[2,6]]:tri(Math.abs(k)===3?2:3);const T2=T.map(p=>[k*p[0],k*p[1]]);const S=Math.abs((T[1][0]-T[0][0])*(T[2][1]-T[0][1])-(T[2][0]-T[0][0])*(T[1][1]-T[0][1]))/2;
  return nm(`O төвтэй, ${M('k='+String(k).replace('.','{,}'))} коэффициенттэй гомотетиор ABC (талбай ${M(dec(S))}) нь A′B′C′ болсон. A′B′C′-ийн талбайг ол.`,S*k*k,`Урт ${M('|k|')} дахин, талбай ${M('k^{2}')} дахин өөрчлөгдөнө: ${M(`${dec(S)}\\cdot${String(k*k).replace('.','{,}')}=${dec(S*k*k)}`)}.`,{draw:triDraw(T,T2),figH:1})}}
]});

function paintLevel(kind){return function(){const R=8,C=8;const z=()=>Array.from({length:R},()=>Array(C).fill(0));const g=z(),lock=z(),start=z();
  const given=(r,c)=>kind==='v'?c<4:kind==='h'?r<4:kind==='b'?(r<4&&c<4):kind==='p'?c<4:c<4;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){if(given(r,c)){lock[r][c]=1;g[r][c]=Math.random()<0.4?1:0}}
  if(kind==='t'){for(let r=4;r<R;r++)for(let c=0;c<C;c++){lock[r][c]=1;g[r][c]=0}for(let r=0;r<4;r++)for(let c=0;c<4;c++){g[r][c]=Math.random()<0.45?1:0}}
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){if(lock[r][c])start[r][c]=g[r][c];else{const src=kind==='v'?[r,7-c]:kind==='h'?[7-r,c]:kind==='b'?[r<4?r:7-r,c<4?c:7-c]:kind==='p'?[7-r,7-c]:[r,c-4];g[r][c]=g[src[0]][src[1]]}}
  if(kind==='t')for(let r=4;r<R;r++)for(let c=0;c<C;c++){g[r][c]=0}
  const info={v:['Босоо тэнхлэгийн тэгш хэм','Зүүн талын хээг босоо тэнхлэгийн хувьд тусгаж баруун талыг будна.'],h:['Хэвтээ тэнхлэгийн тэгш хэм','Дээд хэсгийг хэвтээ тэнхлэгийн хувьд тусгаж доод хэсгийг будна.'],b:['Хоёр тэнхлэгийн тэгш хэм','Зүүн дээд хэсгийг хоёр тэнхлэгээр тусгаж үлдсэн 3 хэсгийг будна.'],p:['Төвийн тэгш хэм','Зүүн талыг төвийн хувьд 180° эргүүлж баруун талыг будна.'],t:['Параллель зөөлт','Зүүн дээд 4×4 хэсгийг 4 нүд баруун тийш зөөж будна.']}[kind];
  return {type:'paint',rows:R,cols:C,goal:g,lock,start,legend:'Хөх нүд — өгөгдсөн хээ, улбар шар — таны будсан.',q:`<b>${info[0]}.</b> ${info[1]} Нүд дээр дарж будна, дахин дарвал арилна.`,sol:`${info[0]}: нүд бүрийн дүр нь ${({v:'(r; 7 − c)',h:'(7 − r; c)',b:'хоёр тэнхлэгийн тусгал',p:'(7 − r; 7 − c)',t:'(r; c + 4)'})[kind]} байрлалд очно. Ногоон — дутуу, улаан — илүү будсан нүд.`,n:3}}}
G.push({id:'hee',unit:U8,name:'Хээ бүтээгч',les:'33, 34',desc:'Тэгш хэм ба параллель зөөлтөөр хээ бүтээнэ: дутуу хэсгийг зөв будна.',levels:[
 {name:'Босоо тэгш хэм',gen:paintLevel('v'),n:3},{name:'Хэвтээ тэгш хэм',gen:paintLevel('h'),n:3},{name:'Хоёр тэнхлэг',gen:paintLevel('b'),n:3},{name:'Төвийн тэгш хэм',gen:paintLevel('p'),n:3},{name:'Параллель зөөлт',gen:paintLevel('t'),n:3}]});

/* ===== 9. СТАТИСТИК ===== */
function gdata(){let s,w,f;do{s=pick([0,10,20,140,150,40]);w=pick([10,10,5,20]);f=Array.from({length:4},()=>ri(2,12))}while(new Set(f).size<4);return {s,w,f,n:f.reduce((a,b)=>a+b,0)}}
const gtable=(d,cum)=>`<table style="border-collapse:collapse;margin:8px auto;font-size:15px"><tr><th style="border:1px solid var(--line);padding:4px 10px">Завсар</th><th style="border:1px solid var(--line);padding:4px 10px">Давтамж</th>${cum?'<th style="border:1px solid var(--line);padding:4px 10px">Хуримтлагдсан</th>':''}</tr>`+d.f.map((x,i)=>`<tr><td style="border:1px solid var(--line);padding:4px 10px">${d.s+i*d.w}–${d.s+(i+1)*d.w}</td><td style="border:1px solid var(--line);padding:4px 10px;text-align:center">${x}</td>${cum?`<td style="border:1px solid var(--line);padding:4px 10px;text-align:center">${d.f.slice(0,i+1).reduce((a,b)=>a+b,0)}</td>`:''}</tr>`).join('')+'</table>';
G.push({id:'ogogdol',unit:U9,name:'Өгөгдлийн мөрдөгч',les:'37, 39',desc:'Бүлэглэсэн өгөгдлийн дундаж, моод бүлэг, медиан, хуримтлагдсан давтамж, квартил.',levels:[
 {name:'Дундаж',gen(){const d=gdata();const mids=d.f.map((_,i)=>d.s+i*d.w+d.w/2);const sum=mids.reduce((a,m,i)=>a+m*d.f[i],0);const v=sum/d.n;
  return nm(`Бүлэглэсэн өгөгдлийн арифметик дунджийг ол (0,1 хүртэл нарийвчил).${gtable(d)}`,Math.round(v*10)/10,`Дунд цэгүүд: ${mids.map(x=>M(dec(x))).join(', ')}. ${M(`\\bar x=\\dfrac{${mids.map((m,i)=>dec(m)+'\\cdot'+d.f[i]).join('+')}}{${d.n}}=\\dfrac{${dec(sum)}}{${d.n}}\\approx${dec(Math.round(v*10)/10)}`)}.`,{tol:0.051})}},
 {name:'Моод бүлэг',gen(){const d=gdata();const mx=Math.max(...d.f);const i=d.f.indexOf(mx);const lab=k=>`${d.s+k*d.w}–${d.s+(k+1)*d.w}`;
  return ch(`Моод бүлгийг ол.${gtable(d)}`,lab(i),[0,1,2,3].filter(k=>k!==i).map(lab),`Хамгийн их давтамж ${mx} нь ${lab(i)} завсарт байна.`)}},
 {name:'Медиан бүлэг',gen(){let d,cum,k;do{d=gdata();cum=d.f.map((_,i)=>d.f.slice(0,i+1).reduce((a,b)=>a+b,0));const p1=Math.ceil(d.n/2),p2=Math.floor(d.n/2)+1;const k1=cum.findIndex(c=>c>=p1),k2=cum.findIndex(c=>c>=p2);k=k1===k2?k1:-1}while(k<0);
  const lab=j=>`${d.s+j*d.w}–${d.s+(j+1)*d.w}`;return ch(`Медиан аль бүлэгт байх вэ?${gtable(d,true)}`,lab(k),[0,1,2,3].filter(j=>j!==k).map(lab),`${M(`n=${d.n}`)}. Медиан нь ${d.n%2?(d.n+1)/2+'-р':d.n/2+' ба '+(d.n/2+1)+'-р'} утга. Хуримтлагдсан давтамж ${cum.join(', ')}: ${lab(k)} бүлэгт байна.`)}},
 {name:'Хуримтлагдсан давтамж',gen(){const d=gdata();const j=ri(1,3);const c=d.f.slice(0,j+1).reduce((a,b)=>a+b,0);return nm(`${d.s+(j+1)*d.w}-аас бага утгатай хэдэн өгөгдөл байх вэ?${gtable(d)}`,c,`Эхний ${j+1} бүлгийн давтамжийг нэмнэ: ${M(d.f.slice(0,j+1).join('+')+'='+c)}.`)}},
 {name:'Медиан (интерполяц)',gen(){let d,cum,k,before;do{d=gdata();cum=d.f.map((_,i)=>d.f.slice(0,i+1).reduce((a,b)=>a+b,0));k=cum.findIndex(c=>c>=d.n/2)}while(k<0);before=k?cum[k-1]:0;const L=d.s+k*d.w;const v=L+(d.n/2-before)/d.f[k]*d.w;
  return nm(`Медианыг ${M('Me=L+\\dfrac{n/2-F}{f}\\cdot h')} томьёогоор ол (0,1 хүртэл).${gtable(d,true)}`,Math.round(v*10)/10,`${M(`n/2=${dec(d.n/2)}`)}, медиан бүлэг ${L}–${L+d.w}: ${M(`L=${L},\\ F=${before},\\ f=${d.f[k]},\\ h=${d.w}`)}. ${M(`Me=${L}+\\dfrac{${dec(d.n/2)}-${before}}{${d.f[k]}}\\cdot${d.w}\\approx${dec(Math.round(v*10)/10)}`)}.`,{tol:0.051})}}
]});

function barsLevel(unequal){return function(){const edges=unequal?pick([[0,10,30,40,60],[0,20,30,50,60],[0,10,20,40,80],[0,5,10,20,40]]):[0,10,20,30,40];const k=edges.length-1;const ws=edges.slice(1).map((e,i)=>e-edges[i]);
  const dens=ws.map(()=>pick([0.5,1,1.5,2,2.5,3,3.5,4]));const f=ws.map((w,i)=>dens[i]*w);
  const target=unequal?dens:f;const maxH=unequal?5:Math.max(...f)+4;const step=unequal?0.5:1;
  const params=ws.map((w,i)=>({k:'h'+i,label:(edges[i])+'–'+edges[i+1],min:0,max:maxH,step,val:0}));
  return {type:'slider',q:unequal?`Завсрууд тэнцүү биш. Баганын өндөр = <b>давтамжийн нягт</b> = давтамж ÷ завсрын урт. Гистограммыг байгуул. Давтамжууд: ${ws.map((w,i)=>edges[i]+'–'+edges[i+1]+': <b>'+f[i]+'</b>').join(', ')}.`:`Гистограммыг байгуул: баганын өндөр = давтамж. Давтамжууд: ${ws.map((w,i)=>edges[i]+'–'+edges[i+1]+': <b>'+f[i]+'</b>').join(', ')}.`,
   params,live:v=>'',check:v=>params.every((p,i)=>Math.abs(v['h'+i]-target[i])<1e-9),figH:0.75,
   draw(ctx,w,h,e){const v=e.v||{};const L=36,B=26,Wd=w-L-10,H=h-B-10;ctx.clearRect(0,0,w,h);const X=x=>L+x/edges[k]*Wd,Y=y=>10+H-y/maxH*H;ctx.strokeStyle=css('--grid');ctx.fillStyle=css('--mut');ctx.font='11px system-ui';
    for(let y=0;y<=maxH;y+=unequal?1:Math.ceil(maxH/8)){ctx.beginPath();ctx.moveTo(L,Y(y));ctx.lineTo(L+Wd,Y(y));ctx.stroke();ctx.textAlign='right';ctx.fillText(y,L-4,Y(y)+4)}
    ctx.textAlign='center';edges.forEach(x=>ctx.fillText(x,X(x),h-8));
    ws.forEach((wd,i)=>{const hv=v['h'+i]||0;ctx.fillStyle='rgba(242,165,65,.75)';ctx.fillRect(X(edges[i])+1,Y(hv),X(edges[i+1])-X(edges[i])-2,Y(0)-Y(hv));if(e.reveal){ctx.strokeStyle=css('--ok');ctx.lineWidth=2.5;ctx.setLineDash([6,4]);ctx.strokeRect(X(edges[i])+1,Y(target[i]),X(edges[i+1])-X(edges[i])-2,Y(0)-Y(target[i]));ctx.setLineDash([])}});
    ctx.strokeStyle=css('--ax');ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,10);ctx.lineTo(L,Y(0));ctx.lineTo(L+Wd,Y(0));ctx.stroke()},
   sol:unequal?'Нягт: '+ws.map((w,i)=>`${f[i]} ÷ ${w} = ${String(dens[i]).replace('.',',')}`).join('; ')+'. Баганын талбай нь давтамжтай тэнцүү.':'Өндөр нь давтамжтай тэнцүү: '+f.join(', ')+'. Баганууд хоорондоо наалдана.',n:3}}}
G.push({id:'gisto',unit:U9,name:'Гистограмм бүтээгч',les:'38',desc:'Тэнцүү ба тэнцүү биш завсартай гистограмм байгуулах, цэгэн диаграммын дундаж цэг.',levels:[
 {name:'Тэнцүү завсар',gen:barsLevel(false),n:3},{name:'Тэнцүү биш завсар',gen:barsLevel(true),n:3},
 {name:'Гистограммаас унших',gen(){const w=pick([5,10,20]),d=pick([0.5,1,1.5,2,3,4]);return nm(`Гистограммын нэг багана ${w} урттай завсар дээр, өндөр нь (давтамжийн нягт) ${M(dec(d))}. Энэ бүлгийн давтамж хэд вэ?`,w*d,`Давтамж = нягт × завсрын урт = ${M(`${dec(d)}\\cdot${w}=${dec(w*d)}`)}.`)}},
 {name:'Дундаж цэг',gen(){const xs=[1,2,3,4,5].slice(0,ri(4,5));const ys=xs.map(()=>ri(4,18)*5);const mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
  const tb=`<table style="border-collapse:collapse;margin:8px auto;font-size:15px"><tr><th style="border:1px solid var(--line);padding:4px 8px">Цаг (x)</th>${xs.map(x=>`<td style="border:1px solid var(--line);padding:4px 10px">${x}</td>`).join('')}</tr><tr><th style="border:1px solid var(--line);padding:4px 8px">Оноо (y)</th>${ys.map(y=>`<td style="border:1px solid var(--line);padding:4px 10px">${y}</td>`).join('')}</tr></table>`;
  const A=M(pt(dec(mx),dec(my)));return ch(`Цэгэн диаграммын хандлагын шулуун дайрах дундаж цэгийг ол.${tb}`,A,[M(pt(dec(my),dec(mx))),M(pt(dec(mx),dec(my+5))),M(pt(dec(mx+0.5),dec(my))),M(pt(xs.length,dec(my)))],`${M(`\\bar x=${dec(mx)}`)}, ${M(`\\bar y=\\dfrac{${ys.join('+')}}{${ys.length}}=${dec(my)}`)}. Дундаж цэг ${A}.`)}}
]});

/* ===== 10. ТРИГОНОМЕТР ===== */
const SV={0:'0',30:'\\frac12',45:'\\frac{\\sqrt2}{2}',60:'\\frac{\\sqrt3}{2}',90:'1',120:'\\frac{\\sqrt3}{2}',135:'\\frac{\\sqrt2}{2}',150:'\\frac12',180:'0'};
const CV={0:'1',30:'\\frac{\\sqrt3}{2}',45:'\\frac{\\sqrt2}{2}',60:'\\frac12',90:'0',120:'-\\frac12',135:'-\\frac{\\sqrt2}{2}',150:'-\\frac{\\sqrt3}{2}',180:'-1'};
const TV={0:'0',30:'\\frac{\\sqrt3}{3}',45:'1',60:'\\sqrt3',90:null,120:'-\\sqrt3',135:'-1',150:'-\\frac{\\sqrt3}{3}',180:'0'};
const ALLV=['0','\\frac12','\\frac{\\sqrt2}{2}','\\frac{\\sqrt3}{2}','1','-\\frac12','-\\frac{\\sqrt2}{2}','-\\frac{\\sqrt3}{2}','-1','\\sqrt3','-\\sqrt3','\\frac{\\sqrt3}{3}','-\\frac{\\sqrt3}{3}'];
function ucDraw(a){return function(ctx,w,h,e){const P=window.M10plane(ctx.canvas,w,h,-1.35,1.35,-1.35,1.35);ctx.clearRect(0,0,w,h);ctx.strokeStyle=css('--ax');ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(P.X(-1.35),P.Y(0));ctx.lineTo(P.X(1.35),P.Y(0));ctx.moveTo(P.X(0),P.Y(-1.35));ctx.lineTo(P.X(0),P.Y(1.35));ctx.stroke();
  ctx.strokeStyle=css('--navy');ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.X(0),P.Y(0),P.X(1)-P.X(0),0,7);ctx.stroke();const r=a*Math.PI/180,x=Math.cos(r),y=Math.sin(r);
  ctx.strokeStyle='#f2a541';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.X(0),P.Y(0),26,0,-r,true);ctx.stroke();P.seg(0,0,x,y,'#f2a541',3);P.seg(x,0,x,y,css('--ok'),2,[5,4]);P.seg(0,y,x,y,'#7a4fb5',2,[5,4]);P.dot(x,y,'#f2a541',6,'M');
  ctx.fillStyle=css('--ink');ctx.font='bold 14px system-ui';ctx.fillText('α = '+a+'°',P.X(0)+30,P.Y(0)-30);ctx.font='12px system-ui';ctx.fillStyle=css('--ok');ctx.fillText('cos α',P.X(x/2)-14,P.Y(0)+16);ctx.fillStyle='#7a4fb5';ctx.fillText('sin α',P.X(x)+6,P.Y(y/2))}}
G.push({id:'negj',unit:U10,name:'Нэгж тойргийн радар',les:'40',desc:'Нэгж тойргоор 0°–180° өнцгийн sin, cos, tg: тэмдэг, утга, 180° − α, sin²α + cos²α = 1.',levels:[
 {name:'Тэмдэг',gen(){const a=pick([10,20,35,50,70,80,100,110,125,140,160,170,90,180,0]);const f=pick(['sin','cos']);const v=f==='sin'?Math.sin(a*Math.PI/180):Math.cos(a*Math.PI/180);const s=Math.abs(v)<1e-9?'0':v>0?'Эерэг (+)':'Сөрөг (−)';const L=['Эерэг (+)','Сөрөг (−)','0'];
  return ch(`${M(`\\${f}\\ ${deg(a)}`)}-ийн тэмдэг юу вэ?`,s,L.filter(z=>z!==s),`${M(`M(\\cos\\alpha;\\ \\sin\\alpha)`)}. ${f==='sin'?'sin нь M цэгийн y координат: 0°–180°-д сөрөг биш.':'cos нь M цэгийн x координат: 90°-аас бага бол эерэг, их бол сөрөг.'}`,{fixed:L,draw:ucDraw(a),figH:1})}},
 {name:'Онцлог утгууд',gen(){const a=pick([0,30,45,60,90,120,135,150,180]);let f=pick(['sin','cos','tg']);if(f==='tg'&&a===90&&Math.random()<0.5)f='sin';const T='Тодорхойлогдохгүй';const v=f==='sin'?SV[a]:f==='cos'?CV[a]:TV[a];
  const A=v===null?T:M(v);const w=sh(ALLV.filter(z=>z!==v)).slice(0,3).map(M).concat(v===null?[]:[T]);
  return ch(`${M(`\\${f==='tg'?'operatorname{tg}':f}\\ ${deg(a)}`)} = ?`,A,sh(w),`${M(`\\sin${deg(a)}=${SV[a]}`)}, ${M(`\\cos${deg(a)}=${CV[a]}`)}${a===90?', tg 90° тодорхойлогдохгүй (cos = 0).':', '+M(`\\operatorname{tg}${deg(a)}=\\dfrac{\\sin}{\\cos}=${TV[a]}`)}.`,{draw:ucDraw(a),figH:1})}},
 {name:'180° − α',gen(){const b=ri(1,8)*10;const a=180-b;const f=pick(['sin','cos']);return nm(`${M(`\\${f}\\ ${deg(a)}=${f==='sin'?'':'-'}\\${f}\\ x`)} байх хурц өнцөг ${M('x')}-ийг ол (градусаар).`,b,`${M(`\\sin(180^\\circ-\\alpha)=\\sin\\alpha`)}, ${M(`\\cos(180^\\circ-\\alpha)=-\\cos\\alpha`)}: ${M(`${a}=180-${b}`)} тул ${M('x='+b)}.`,{unit:'°',draw:ucDraw(a),figH:1})}},
 {name:'sin² + cos² = 1',gen(){const [p,q,r]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);const obt=Math.random()<0.5;const cosv=obt?-p:p;
  return nm(`${M(`\\cos\\alpha=${ft(cosv,r)}`)}, ${M('0^\\circ<\\alpha<180^\\circ')} бол ${M('\\sin\\alpha')}-г ол.`,q/r,`${M(`\\sin^{2}\\alpha=1-\\left(${ft(cosv,r)}\\right)^{2}=${ft(q*q,r*r)}`)}. 0°–180°-д ${M('\\sin\\alpha>0')} тул ${M(`\\sin\\alpha=${ft(q,r)}`)}.`,{ans:M(ft(q,r))})}},
 {name:'tg олох',gen(){const [p,q,r]=pick([[3,4,5],[5,12,13],[8,15,17]]);const obt=Math.random()<0.5;const s=q,c=obt?-p:p;
  return nm(`${M(`\\sin\\alpha=${ft(s,r)}`)} ба α ${obt?'мохоо':'хурц'} өнцөг бол ${M('\\operatorname{tg}\\alpha')}-г ол.`,s/c,`${M(`\\cos\\alpha=${obt?'-':''}\\sqrt{1-${ft(s*s,r*r)}}=${ft(c,r)}`)}. ${M(`\\operatorname{tg}\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}=${ft(s,c)}`)}.`,{ans:M(ft(s,c))})}}
]});

G.push({id:'guur',unit:U10,name:'Голын гүүр',les:'41, 42',desc:'Гурвалжин, параллелограммын талбай sin-ээр, косинусын ба синусын теорем.',levels:[
 {name:'Гурвалжны талбай',gen(){const a=ri(3,14),b=ri(3,14),C=pick([30,150,90]);const S=a*b/2*(C===90?1:0.5);return nm(`Гурвалжны хоёр тал ${M('a='+a)}, ${M('b='+b)}, хоорондох өнцөг ${M(deg(C))}. Талбайг ол.`,S,`${M(`S=\\tfrac12ab\\sin C=\\tfrac12\\cdot${a}\\cdot${b}\\cdot\\sin${deg(C)}=${dec(S)}`)}.`)}},
 {name:'Параллелограмм',gen(){const a=ri(3,12),b=ri(3,12),A=pick([30,150,90]);const S=a*b*(A===90?1:0.5);return nm(`Параллелограммын талууд ${M(a+'')} ба ${M(b+'')}, хоорондох өнцөг ${M(deg(A))}. Талбайг ол.`,S,`${M(`S=ab\\sin\\alpha=${a}\\cdot${b}\\cdot\\sin${deg(A)}=${dec(S)}`)}.`)}},
 {name:'Косинусын теорем',gen(){const [a,b,c,C]=pick([[3,8,7,60],[5,8,7,60],[7,15,13,60],[8,15,13,60],[5,21,19,60],[3,5,7,120],[7,8,13,120],[5,16,19,120],[6,10,14,120]]);
  return nm(`${M(`a=${a},\\ b=${b},\\ \\angle C=${deg(C)}`)}. ${M('c')}-г ол.`,c,`${M(`c^{2}=a^{2}+b^{2}-2ab\\cos C=${a*a}+${b*b}-2\\cdot${a}\\cdot${b}\\cdot\\left(${C===60?'\\tfrac12':'-\\tfrac12'}\\right)=${c*c}`)}, ${M('c='+c)}.`)}},
 {name:'Синусын теорем',gen(){const a=ri(2,12);const B=pick([90,45,60,135,120]);const R={90:`${2*a}`,45:`${a}\\sqrt2`,60:`${a}\\sqrt3`,135:`${a}\\sqrt2`,120:`${a}\\sqrt3`}[B];
  return ch(`Гурвалжинд ${M(`a=${a},\\ \\angle A=30^\\circ,\\ \\angle B=${deg(B)}`)}. ${M('b')}-г ол.`,M(R),[`${2*a}`,`${a}\\sqrt2`,`${a}\\sqrt3`,`\\frac{${a}}{2}`,`${a}\\sqrt6`].filter(z=>z!==R).slice(0,3).map(M),`${M(`\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}`)}: ${M(`b=\\dfrac{${a}\\cdot\\sin${deg(B)}}{\\sin30^\\circ}=${R}`)}.`)}},
 {name:'Талбайгаар өнцөг',gen(){const a=pick([4,6,8,10]),b=pick([5,6,7,8]);const opt=pick([['\\frac12',dec(a*b/4),'30° эсвэл 150°'],['\\frac{\\sqrt3}{2}',`${dec(a*b/4)}\\sqrt3`,'60° эсвэл 120°'],['\\frac{\\sqrt2}{2}',`${dec(a*b/4)}\\sqrt2`,'45° эсвэл 135°'],['1',dec(a*b/2),'90°']]);
  const L=['30° эсвэл 150°','60° эсвэл 120°','45° эсвэл 135°','90°'];return ch(`Гурвалжны талбай ${M(opt[1])}, хоёр тал нь ${M(a+'')} ба ${M(b+'')}. Хоорондох өнцгийг ол.`,opt[2],L.filter(z=>z!==opt[2]),`${M(`\\sin C=\\dfrac{2S}{ab}=${opt[0]}`)}. 0°–180°-д ${opt[2]}.`)}}
]});

/* ===== 11. ТОЙРОГ ===== */
function circFig(kind,vals){const W=300,H=240,cx=150,cy=120,R=95;let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Тойргийн зураг"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#16325c" stroke-width="2.5"/>`;
  const P=a=>[cx+R*Math.cos(a*Math.PI/180),cy-R*Math.sin(a*Math.PI/180)];const L=(p,t,dx=0,dy=0)=>`<text x="${p[0]+dx}" y="${p[1]+dy}" font-size="15" font-weight="700" fill="currentColor">${t}</text>`;const ln=(p,q,c='#f2a541')=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="2.5"/>`;
  if(kind==='angle'){const A=P(200),B=P(-20),C=P(100),O=[cx,cy];s+=ln(A,C)+ln(B,C)+ln(A,O,'#16325c')+ln(B,O,'#16325c')+L(A,'A',-16,4)+L(B,'B',6,4)+L(C,'C',-4,-8)+L(O,'O',-4,18)}
  if(kind==='chord'){const A=P(160),B=P(-30),C=P(80),D=P(250);s+=ln(A,B)+ln(C,D,'#7a4fb5')+L(A,'A',-16,0)+L(B,'B',6,6)+L(C,'C',0,-8)+L(D,'D',-6,18);const t=0.5;s+=L([cx-6,cy-6],'P')}
  if(kind==='tangent'){s=s.replace(`viewBox="0 0 ${W} ${H}"`,`viewBox="0 0 ${W+70} ${H}"`);const T=P(90),Q=[W+50,cy-R];const B2=P(215);const dx=B2[0]-Q[0],dy=B2[1]-Q[1];const fx=Q[0]-cx,fy=Q[1]-cy;const A_=dx*dx+dy*dy,B_=2*(fx*dx+fy*dy),C_=fx*fx+fy*fy-R*R;const t1=(-B_-Math.sqrt(B_*B_-4*A_*C_))/(2*A_);const A2=[Q[0]+t1*dx,Q[1]+t1*dy];
   s+=ln(Q,T)+ln(Q,B2,'#7a4fb5')+L(T,'T',-4,-8)+L(Q,'P',2,-6)+L(A2,'A',2,-8)+L(B2,'B',-16,10)}
  if(kind==='quad'){const A=P(150),B=P(30),C=P(-40),D=P(230);s+=`<polygon points="${[A,B,C,D].map(p=>p.join(',')).join(' ')}" fill="rgba(242,165,65,.2)" stroke="#f2a541" stroke-width="2.5"/>`+L(A,'A',-16,0)+L(B,'B',6,0)+L(C,'C',6,10)+L(D,'D',-16,12)}
  return s+'</svg>'}
G.push({id:'toirog',unit:U11,name:'Тойргийн өнцөг',les:'44, 45, 46',desc:'Багтсан ба төв өнцөг, хөвч, шүргэгч ба огтлогч, багтсан ба багтаасан тойрог.',levels:[
 {name:'Багтсан ба төв өнцөг',gen(){const c=ri(2,15)*20;if(Math.random()<0.5)return nm(`Нэг нумд тулсан төв өнцөг ${M('\\angle AOB='+deg(c))}. Багтсан өнцөг ${M('\\angle ACB')}-г ол.`,c/2,`Багтсан өнцөг нь төв өнцгийн хагас: ${M(`${c}:2=${c/2}^\\circ`)}.`,{unit:'°',fig:circFig('angle')});
  return nm(`Багтсан өнцөг ${M('\\angle ACB='+deg(c/2))}. Ижил нумд тулсан төв өнцөг ${M('\\angle AOB')}-г ол.`,c,`Төв өнцөг нь багтсан өнцгөөс 2 дахин их: ${M(`2\\cdot${c/2}=${c}^\\circ`)}.`,{unit:'°',fig:circFig('angle')})}},
 {name:'Дөрвөн өнцөгт, диаметр',gen(){if(Math.random()<0.75){const a=ri(5,16)*5+ri(0,4);return nm(`Тойрогт багтсан ABCD дөрвөн өнцөгтөд ${M('\\angle A='+deg(a))}. ${M('\\angle C')}-г ол.`,180-a,`Тойрогт багтсан дөрвөн өнцөгтийн эсрэг өнцгүүдийн нийлбэр 180°: ${M(`180-${a}=${180-a}^\\circ`)}.`,{unit:'°',fig:circFig('quad')})}
  return nm(`AB нь тойргийн диаметр, C нь тойрог дээрх цэг. ${M('\\angle ACB')} хэдэн градус вэ?`,90,`Диаметрт тулсан багтсан өнцөг: төв өнцөг 180°, хагас нь 90°.`,{unit:'°'})}},
 {name:'Огтлолцох хөвч',gen(){let a,b,c;do{a=ri(2,12);b=ri(2,12);c=ri(2,12)}while((a*b)%c||a*b/c>30||c===a||c===b);return nm(`AB ба CD хөвчүүд P цэгт огтлолцоно. ${M(`AP=${a},\\ PB=${b},\\ CP=${c}`)}. ${M('PD')}-г ол.`,a*b/c,`${M('AP\\cdot PB=CP\\cdot PD')}: ${M(`${a}\\cdot${b}=${c}\\cdot PD`)}, ${M(`PD=${a*b/c}`)}.`,{fig:circFig('chord')})}},
 {name:'Шүргэгч ба огтлогч',gen(){const t=ri(4,12);const ds=[];for(let d=1;d<t;d++)if((t*t)%d===0)ds.push(d);const pa=pick(ds),pb=t*t/pa;
  if(Math.random()<0.5)return nm(`P цэгээс PT шүргэгч ба PAB огтлогч татав. ${M(`PA=${pa},\\ PB=${pb}`)}. ${M('PT')}-г ол.`,t,`${M('PT^{2}=PA\\cdot PB')}: ${M(`PT^{2}=${pa}\\cdot${pb}=${t*t}`)}, ${M('PT='+t)}.`,{fig:circFig('tangent')});
  return nm(`P цэгээс PT шүргэгч ба PAB огтлогч татав. ${M(`PT=${t},\\ PA=${pa}`)}. ${M('PB')}-г ол.`,pb,`${M('PT^{2}=PA\\cdot PB')}: ${M(`${t*t}=${pa}\\cdot PB`)}, ${M('PB='+pb)}.`,{fig:circFig('tangent')})}},
 {name:'R ба r',gen(){const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]]);const S=a*b/2,p=(a+b+c)/2;
  if(Math.random()<0.5)return nm(`Тэгш өнцөгт гурвалжны талууд ${a}, ${b}, ${c}. Багтаасан тойргийн радиус ${M('R')}-г ол.`,c/2,`Тэгш өнцөгт гурвалжинд ${M('R=\\dfrac{c}{2}')} (гипотенузын хагас): ${M(`R=${dec(c/2)}`)}. Ерөнхий томьёо ${M('R=\\dfrac{abc}{4S}')} ч мөн адил гарна.`);
  return nm(`Гурвалжны талууд ${a}, ${b}, ${c}. Багтсан тойргийн радиус ${M('r')}-г ол.`,S/p,`${M(`S=\\tfrac12\\cdot${a}\\cdot${b}=${S}`)}, ${M(`p=${p}`)}. ${M(`r=\\dfrac{S}{p}=\\dfrac{${S}}{${p}}=${dec(S/p)}`)}.`)}}
]});

/* ===== 12. БИЕТ ===== */
const pk=(n,d=1)=>{const t=ft(n,d);return t==='1'?'\\pi':t==='-1'?'-\\pi':t+'\\pi'};
G.push({id:'ger',unit:U12,name:'Гэр барих',les:'47, 48, 49, 50',desc:'Нумын урт, секторын талбай, призм, пирамид, цилиндр, конус, бөмбөлөг ба монгол гэрийн тооцоо.',levels:[
 {name:'Нум ба сектор',gen(){const r=ri(2,12),a=pick([30,45,60,90,120,150,180,270]);const arc=Math.random()<0.5;const [n,d]=arc?fr(2*r*a,360):fr(r*r*a,360);
  const A=M(pk(n,d));const w=[pk(2*n,d),pk(n,2*d),arc?pk(r*r*a,360):pk(2*r*a,360),pk(n+d,d)].map(M);
  return ch(`Радиус ${M('r='+r)}, төв өнцөг ${M(deg(a))}. ${arc?'Нумын уртыг':'Секторын талбайг'} ол.`,A,w,arc?`${M(`l=\\dfrac{2\\pi r\\alpha}{360^\\circ}=\\dfrac{2\\pi\\cdot${r}\\cdot${a}}{360}=${pk(n,d)}`)}.`:`${M(`S=\\dfrac{\\pi r^{2}\\alpha}{360^\\circ}=\\dfrac{\\pi\\cdot${r*r}\\cdot${a}}{360}=${pk(n,d)}`)}.`)}},
 {name:'Призм ба пирамид',gen(){const a=ri(2,9),b=ri(2,9);const pyr=Math.random()<0.5;let h=ri(2,12);if(pyr)while((a*b*h)%3)h++;const V=pyr?a*b*h/3:a*b*h;
  return nm(`Суурь нь ${a}×${b} тэгш өнцөгт, өндөр ${h} ${pyr?'пирамидын':'призмийн'} эзэлхүүнийг ол.`,V,pyr?`${M(`V=\\tfrac13 S h=\\tfrac13\\cdot${a*b}\\cdot${h}=${V}`)}.`:`${M(`V=S h=${a*b}\\cdot${h}=${V}`)}.`)}},
 {name:'Цилиндр ба конус',gen(){const r=ri(1,8);const cone=Math.random()<0.5;let h=ri(2,12);if(cone)while((r*r*h)%3)h++;const k=cone?r*r*h/3:r*r*h;
  return ch(`Радиус ${M('r='+r)}, өндөр ${M('h='+h)} ${cone?'конусын':'цилиндрийн'} эзэлхүүнийг ол.`,M(pk(k)),[pk(cone?r*r*h:2*r*r*h),pk(2*r*h),pk(r*h),pk(k+r)].map(M),cone?`${M(`V=\\tfrac13\\pi r^{2}h=\\tfrac13\\pi\\cdot${r*r}\\cdot${h}=${pk(k)}`)}.`:`${M(`V=\\pi r^{2}h=\\pi\\cdot${r*r}\\cdot${h}=${pk(k)}`)}.`)}},
 {name:'Бөмбөлөг',gen(){const t=ri(0,2);if(t===0){const r=ri(1,12);return ch(`Радиус ${M(r+'')} бөмбөрцгийн гадаргууг ол.`,M(pk(4*r*r)),[pk(2*r*r),pk(r*r),pk(4*r),pk(4*r*r*r)].map(M),`${M(`S=4\\pi r^{2}=4\\pi\\cdot${r*r}=${pk(4*r*r)}`)}.`)}
  if(t===1){const r=pick([3,6,9,3,6]);return ch(`Радиус ${M(r+'')} бөмбөлгийн эзэлхүүнийг ол.`,M(pk(4*r**3/3)),[pk(4*r*r),pk(r**3),pk(2*r**3),pk(4*r**3)].map(M),`${M(`V=\\tfrac43\\pi r^{3}=\\tfrac43\\pi\\cdot${r**3}=${pk(4*r**3/3)}`)}.`)}
  const r=pick([3,6,9]);return nm(`Бөмбөлгийн эзэлхүүн ${M(pk(4*r**3/3))}. Радиусыг ол.`,r,`${M(`\\tfrac43\\pi r^{3}=${pk(4*r**3/3)}`)}, ${M(`r^{3}=${r**3}`)}, ${M('r='+r)}.`)}},
 {name:'Монгол гэр',gen(){const r=pick([2.5,3,3.5]);const hw=pick([1.4,1.5,1.6]);const hr=pick([0.9,1,1.2]);const V=Math.PI*r*r*(hw+hr/3);const v=Math.round(V*10)/10;
  return nm(`Гэрийн радиус ${M(dec(r))} м, ханын өндөр ${M(dec(hw))} м, дээврийн (конус) өндөр ${M(dec(hr))} м. Гэрийн эзэлхүүнийг ол (0,1 хүртэл, ${M('\\pi\\approx3{,}14')}).`,v,`${M(`V=\\pi r^{2}h_{\\text{хана}}+\\tfrac13\\pi r^{2}h_{\\text{дээвэр}}=\\pi\\cdot${dec(r*r)}\\cdot\\left(${dec(hw)}+\\tfrac{${dec(hr)}}{3}\\right)\\approx${dec(v)}`)} м³.`,{unit:'м³',tol:0.25})}}
]});

G.push({id:'ogtlol',unit:U12,name:'Огтлогч',les:'51, 52',desc:'Куб, цилиндр, конус, бөмбөрцгийн огтлолын дүрс ба огтлолын талбай.',levels:[
 {name:'Огтлолын дүрс',gen(){const pool=[['Кубыг нэг талстай нь параллель хавтгайгаар огтолсон.','Квадрат'],['Кубыг хоёр эсрэг ирмэгийг дайрсан (диагоналаар) босоо хавтгайгаар огтолсон.','Тэгш өнцөгт'],['Кубын нэг оройн гурван хөрш оройг дайрсан хавтгайгаар огтолсон.','Гурвалжин'],['Кубыг төвөөр нь, диагональд перпендикуляр хавтгайгаар огтолсон.','Зургаан өнцөгт'],['Цилиндрийг суурьтай нь параллель хавтгайгаар огтолсон.','Тойрог'],['Цилиндрийг тэнхлэгийг дайрсан хавтгайгаар огтолсон.','Тэгш өнцөгт'],['Цилиндрийг налуу хавтгайгаар (суурийг огтлохгүй) огтолсон.','Эллипс'],['Конусыг суурьтай нь параллель хавтгайгаар огтолсон.','Тойрог'],['Конусыг оройг нь дайрсан босоо хавтгайгаар огтолсон.','Гурвалжин'],['Бөмбөрцгийг дурын хавтгайгаар огтолсон.','Тойрог']];
  const [q,a]=pick(pool);const L=['Квадрат','Тэгш өнцөгт','Гурвалжин','Зургаан өнцөгт','Тойрог','Эллипс'];return ch(q+' Огтлол ямар дүрс вэ?',a,sh(L.filter(z=>z!==a)),`Огтлол: ${a.toLowerCase()}. Таамаглалаа хуванцар, хөөс, ногоогоор загвар огтолж шалгаарай.`)}},
 {name:'Бөмбөрцгийн огтлол',gen(){const [R,d]=pick([[5,3],[5,4],[13,5],[13,12],[10,6],[10,8],[17,8],[25,7]]);const r2=R*R-d*d;return ch(`Радиус ${M(R+'')} бөмбөрцгийг төвөөс ${M(d+'')} зайд огтолсон. Огтлолын талбайг ол.`,M(pk(r2)),[pk(R*R),pk(d*d),pk(R*R+d*d),pk((R-d)**2)].map(M),`${M(`r=\\sqrt{R^{2}-d^{2}}=\\sqrt{${R*R}-${d*d}}=${Math.sqrt(r2)}`)}, ${M(`S=\\pi r^{2}=${pk(r2)}`)}.`)}},
 {name:'Кубын огтлол',gen(){const a=ri(2,10);if(Math.random()<0.5)return ch(`Ирмэг нь ${M(a+'')} кубыг хоёр эсрэг ирмэгийг дайрсан диагональ хавтгайгаар огтлов. Огтлолын талбайг ол.`,M(`${a*a}\\sqrt2`),[M(String(a*a)),M(`${a*a}\\sqrt3`),M(`${2*a*a}`),M(`${a}\\sqrt2`)],`Огтлол нь ${M(a)} ба ${M(a+'\\sqrt2')} талтай тэгш өнцөгт: ${M(`S=${a}\\cdot${a}\\sqrt2=${a*a}\\sqrt2`)}.`);
  return nm(`Ирмэг нь ${M(a+'')} кубыг талстай нь параллель хавтгайгаар огтлов. Огтлолын талбайг ол.`,a*a,`Огтлол нь кубын талстай тэнцүү квадрат: ${M(`S=${a}^{2}=${a*a}`)}.`)}},
 {name:'Төсөөтэй огтлол',gen(){const [n,d]=pick([[1,2],[1,3],[2,3],[3,4],[1,4]]);const S=d*d*pick([4,6,9,12,16,20]);const v=S*n*n/(d*d);const body=pick(['Пирамидын','Конусын']);
  return nm(`${body} суурийн талбай ${S}. Оройгоос өндрийн ${M(ft(n,d))} хэсэгт суурьтай параллель огтлол хийв. Огтлолын талбайг ол.`,v,`Огтлол суурьтай төсөөтэй, ${M(`k=${ft(n,d)}`)}: ${M(`S'=k^{2}S=${ft(n*n,d*d)}\\cdot${S}=${dec(v)}`)}.`)}}
]});

/* ===== 3D: огторгуйн координат, биет ===== */
const D3=(()=>{
 const F0=14,PAL=['#60a5fa','#f59e0b','#34d399','#f472b6','#a78bfa','#fb7185','#22d3ee','#fbbf24'];
 const cam=(r,w,h,sc)=>{const cy=Math.cos(r.yaw),sy=Math.sin(r.yaw),cp=Math.cos(r.pitch),sp=Math.sin(r.pitch);
  return (x,y,z)=>{const x1=x*cy-y*sy,y1=x*sy+y*cy,up=z*cp+y1*sp,dp=y1*cp-z*sp,k=F0/(F0+dp);return [w/2+x1*sc*k,h/2-up*sc*k,dp]}};
 const ring=(n,rad,z,a0=0)=>Array.from({length:n},(_,i)=>[rad*Math.cos(a0+i*2*Math.PI/n),rad*Math.sin(a0+i*2*Math.PI/n),z]);
 const prism=(n,rad=1.25,hh=1.4,a0=0)=>{const V=ring(n,rad,-hh).concat(ring(n,rad,hh,a0)),F=[Array.from({length:n},(_,i)=>n-1-i),Array.from({length:n},(_,i)=>n+i)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n+(i+1)%n,n+i]);return {V,F}};
 const pyr=(n,rad=1.4,a0=0)=>{const V=ring(n,rad,-1.1,a0).concat([[0,0,1.5]]),F=[Array.from({length:n},(_,i)=>n-1-i)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return {V,F}};
 const box=(a,b,c)=>{const x=a/2,y=b/2,z=c/2,V=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]];return {V,F:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]}};
 const octa=()=>{const r=1.6,V=[[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]];const F=[];[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]].forEach(f=>F.push(f));return {V,F}};
 const SOL=[['Шоо (куб)',()=>box(2.2,2.2,2.2)],['Гурвалжин призм',()=>prism(3,1.5,1.2)],['Дөрвөн өнцөгт пирамид',()=>pyr(4,1.5,Math.PI/4)],['Гурвалжин пирамид (тетраэдр)',()=>pyr(3,1.6)],['Таван өнцөгт призм',()=>prism(5,1.3,1.1)],['Таван өнцөгт пирамид',()=>pyr(5)],['Зургаан өнцөгт призм',()=>prism(6,1.3,1.0)],['Зургаан өнцөгт пирамид',()=>pyr(6)],['Октаэдр (найман талст)',octa]];
 const cnt=S=>{const e=new Set();S.F.forEach(f=>f.forEach((a,i)=>{const b=f[(i+1)%f.length];e.add(a<b?a+'_'+b:b+'_'+a)}));return {V:S.V.length,E:e.size,F:S.F.length}};
 const rot=()=>({yaw:-.6+Math.random()*1.2,pitch:.45,auto:!matchMedia('(prefers-reduced-motion:reduce)').matches});
 function solid(ctx,w,h,r,S){ctx.clearRect(0,0,w,h);const P=cam(r,w,h,Math.min(w,h)*.30),pts=S.V.map(v=>P(v[0],v[1],v[2]));
  const fs=S.F.map((f,i)=>({f,i,d:f.reduce((a,j)=>a+pts[j][2],0)/f.length})).sort((a,b)=>b.d-a.d);
  ctx.lineJoin='round';fs.forEach(o=>{ctx.beginPath();o.f.forEach((j,k)=>k?ctx.lineTo(pts[j][0],pts[j][1]):ctx.moveTo(pts[j][0],pts[j][1]));ctx.closePath();ctx.globalAlpha=.42;ctx.fillStyle=PAL[o.i%PAL.length];ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#1f2937';ctx.lineWidth=1.8;ctx.stroke()});
  ctx.fillStyle='#1f2937';pts.forEach(q=>{ctx.beginPath();ctx.arc(q[0],q[1],3.2,0,7);ctx.fill()})}
 function axes(ctx,w,h,r,R,items,segs){ctx.clearRect(0,0,w,h);const P=cam(r,w,h,Math.min(w,h)*.38/R),L=(a,b,col,lw,dash)=>{const p=P(...a),q=P(...b);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();ctx.setLineDash([])};
  for(let i=-R;i<=R;i++){L([i,-R,0],[i,R,0],'#dbe3ee',.8);L([-R,i,0],[R,i,0],'#dbe3ee',.8)}
  [['x','#dc2626',[1,0,0]],['y','#16a34a',[0,1,0]],['z','#2563eb',[0,0,1]]].forEach(a=>{const d=a[2];L(d.map(v=>-v*R),d.map(v=>v*R),a[1],2.2);const t=P(d[0]*(R+.7),d[1]*(R+.7),d[2]*(R+.7));ctx.fillStyle=a[1];ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a[0],t[0],t[1]);
   ctx.font='10px system-ui';ctx.fillStyle='#64748b';for(let i=-R+1;i<R;i++){if(!i||(R>5&&i%2))continue;const q=P(d[0]*i,d[1]*i,d[2]*i);ctx.fillText(i,q[0]+(d[2]?-9:0),q[1]+(d[2]?0:9))}});
  (segs||[]).forEach(s=>L(s.a,s.b,s.c||'#f97316',s.w||2.5,s.dash));
  items.forEach(it=>{const [x,y,z]=it.p,c=it.c||'#f97316';if(it.proj!==false){L([x,y,z],[x,y,0],c,1.2,[4,3]);L([x,y,0],[x,0,0],c,1.2,[4,3]);L([x,y,0],[0,y,0],c,1.2,[4,3]);const f=P(x,y,0);ctx.fillStyle=c;ctx.beginPath();ctx.arc(f[0],f[1],2.6,0,7);ctx.fill()}
   const q=P(x,y,z);ctx.fillStyle=c;ctx.strokeStyle='#fff';ctx.lineWidth=2;if(it.star){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?5:11;ctx.lineTo(q[0]+rr*Math.cos(a),q[1]+rr*Math.sin(a))}ctx.closePath();ctx.fill();ctx.stroke()}else{ctx.beginPath();ctx.arc(q[0],q[1],6.5,0,7);ctx.fill();ctx.stroke()}
   if(it.t){ctx.fillStyle='#111827';ctx.font='bold 14px system-ui';ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillText(it.t,q[0]+9,q[1]-6)}})}
 function mount(p,c){const r=p._r||(p._r=rot());c.style.touchAction='none';c.style.cursor='grab';let dr=null;
  c.onpointerdown=e=>{dr=[e.clientX,e.clientY];r.auto=false;try{c.setPointerCapture(e.pointerId)}catch(x){}};
  c.onpointermove=e=>{if(!dr)return;r.yaw+=(e.clientX-dr[0])*.012;r.pitch=Math.max(-1.2,Math.min(1.35,r.pitch+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY]};
  c.onpointerup=c.onpointercancel=()=>{dr=null};
  const loop=()=>{if(!c.isConnected)return;if(p._wh){if(r.auto)r.yaw+=.012;p.draw(c.getContext('2d'),p._wh[0],p._wh[1],{reveal:p._rev})}requestAnimationFrame(loop)};loop()}
 return {SOL,cnt,rot,solid,axes,mount,box,prism,pyr};
})();
window.M103D=D3;
const s3=(t,S)=>{t.solid=true;t.figH=.85;t.draw=(ctx,w,h)=>{t._wh=[w,h];D3.solid(ctx,w,h,t._r||(t._r=D3.rot()),S)};return t};
const a3=(t,R,items,segs)=>{t.solid=true;t.figH=.95;t.draw=(ctx,w,h,ex)=>{t._wh=[w,h];if(ex&&ex.reveal!==undefined)t._rev=ex.reveal;D3.axes(ctx,w,h,t._r||(t._r=D3.rot()),R,typeof items==='function'?items(t._rev):items,segs)};return t};
const cr=p=>`(${p[0]};\\ ${p[1]};\\ ${p[2]})`,cs3=p=>M(cr(p));
const GN={V:'оройн',E:'ирмэгийн',F:'талсын'};

G.push({id:'biet3d',unit:U12,name:'3D биет: орой, ирмэг, талс',les:'51, 53',desc:'Биетийг хулганаар чирж эргүүлээд орой, ирмэг, талсыг тоолно. Эйлерийн томьёо, эзэлхүүн.',levels:[
 {name:'Тоолъё',n:6,gen(){const [nme,f]=pick(D3.SOL),S=f(),c=D3.cnt(S),k=pick(['V','E','F']);
  return s3(nm(`Зурагт биетийн ${GN[k]} тоог ол. Зургийг чирж эргүүлээд тоол.`,c[k],`Орой ${c.V}, ирмэг ${c.E}, талс ${c.F}. Шалгах: ${M(`${c.V}-${c.E}+${c.F}=2`)}.`),S)}},
 {name:'Эйлерийн томьёо',n:6,gen(){const [nme,f]=pick(D3.SOL),S=f(),c=D3.cnt(S),ks=sh(['V','E','F']),m=ks[0];
  return s3(nm(`Гүдгэр олон талстын ${GN[ks[1]]} тоо ${c[ks[1]]}, ${GN[ks[2]]} тоо ${c[ks[2]]}. ${M('V-E+F=2')} томьёогоор ${GN[m]} тоог ол.`,c[m],`${M(`V-E+F=2`)} ⇒ ${GN[m]} тоо ${c[m]}. Зургаас тоолж шалгаарай.`),S)}},
 {name:'Биетийн нэр',n:6,gen(){const i=ri(0,D3.SOL.length-1),S=D3.SOL[i][1](),nmz=D3.SOL.map(x=>x[0]),a=nmz[i];
  return s3(ch('Зурагт байгаа биет аль нь вэ? Эргүүлж харна уу.',a,sh(nmz.filter(z=>z!==a)).slice(0,3),`Энэ нь «${a}». Суурийн хэлбэр, талсын тоо, оройн тоогоор ялгана.`,{nopt:4}),S)}},
 {name:'Эзэлхүүн',n:5,gen(){const t=ri(0,2);
  if(t===0){const a=ri(2,8);return s3(nm(`Ирмэг нь ${M(a+'')} см шооны эзэлхүүнийг ол.`,a**3,`${M(`V=a^{3}=${a}^{3}=${a**3}`)} см³.`,{unit:'см³'}),D3.box(2.2,2.2,2.2))}
  if(t===1){let a,h;do{a=ri(3,9);h=ri(2,9)}while((a*a*h)%3);return s3(nm(`Суурь нь ${M(a+'')} см талтай квадрат, өндөр нь ${M(h+'')} см дөрвөн өнцөгт пирамидын эзэлхүүнийг ол.`,a*a*h/3,`${M(`V=\\tfrac13 S h=\\tfrac13\\cdot${a*a}\\cdot${h}=${a*a*h/3}`)} см³.`,{unit:'см³'}),D3.pyr(4,1.5,Math.PI/4))}
  let a,b;do{a=ri(3,9);b=ri(3,9)}while((a*b)%2);const h=ri(2,9);return s3(nm(`Суурь нь тэгш өнцөгт гурвалжин (катетууд ${M(a+'')} см, ${M(b+'')} см), өндөр нь ${M(h+'')} см гурвалжин призмийн эзэлхүүнийг ол.`,a*b*h/2,`${M(`S=\\tfrac12\\cdot${a}\\cdot${b}=${a*b/2}`)}, ${M(`V=S h=${a*b/2}\\cdot${h}=${a*b*h/2}`)} см³.`,{unit:'см³'}),D3.prism(3,1.5,1.2))}}
]});

const QD=[[1,2,2,3],[2,3,6,7],[2,2,1,3],[4,4,7,9],[1,4,8,9],[6,6,7,11],[4,8,8,12]];
const rs=()=>pick([-1,1]);
const SYM=[['Oxy хавтгай',v=>[v[0],v[1],-v[2]]],['Oxz хавтгай',v=>[v[0],-v[1],v[2]]],['Oyz хавтгай',v=>[-v[0],v[1],v[2]]],['Ox тэнхлэг',v=>[v[0],-v[1],-v[2]]],['координатын эхлэл',v=>[-v[0],-v[1],-v[2]]]];
G.push({id:'koord3d',unit:U5,name:'Огторгуйн координат (3D)',les:'31, 32',desc:'Гурван хэмжээст координатын системд цэг олох, зай бодох, тэгш хэмтэй цэг байрлуулах. Зургийг чирж эргүүлнэ.',levels:[
 {name:'Цэгийн координат',n:5,gen(){const P=[ri(1,5)*rs(),ri(1,5)*rs(),ri(1,5)*rs()],a=cs3(P);const w=[[P[1],P[0],P[2]],[P[0],P[2],P[1]],[P[2],P[1],P[0]],[-P[0],P[1],P[2]],[P[0],P[1],-P[2]],[P[0],-P[1],P[2]]].map(cs3);
  return a3(ch('Зурагт цэг P-ийн координатыг ол. Зургийг чирж эргүүл; тасархай шугамууд x, y, z тэнхлэг рүү буулгасан проекц.',a,sh(w.filter(z=>z!==a)).slice(0,3),`${M('x')} (улаан тэнхлэг), ${M('y')} (ногоон), ${M('z')} (цэнхэр) дагуух утгыг уншина: ${a}.`,{nopt:4}),6,[{p:P,t:'P'}])}},
 {name:'Эхлэлээс зай',n:5,gen(){const q=pick(QD),d=sh(q.slice(0,3)).map(v=>v*rs()),L=q[3];
  return a3(nm(`${M('O(0;\\ 0;\\ 0)')} ба ${M(`P${cr(d)}`)} цэгийн хоорондох зайг ол.`,L,`${M(`OP=\\sqrt{x^{2}+y^{2}+z^{2}}=\\sqrt{${d[0]**2}+${d[1]**2}+${d[2]**2}}=\\sqrt{${L*L}}=${L}`)}.`),Math.max(6,Math.max(...d.map(Math.abs))+1),[{p:d,t:'P'},{p:[0,0,0],t:'O',proj:false,c:'#374151'}],[{a:[0,0,0],b:d,c:'#f97316',w:2.5}])}},
 {name:'Хоёр цэгийн зай',n:5,gen(){const q=pick(QD),dv=sh(q.slice(0,3)).map(v=>v*rs()),L=q[3];const A=dv.map(v=>-Math.sign(v)*ri(0,Math.max(0,Math.min(2,8-Math.abs(v)))));const B=A.map((v,i)=>v+dv[i]);
  return a3(nm(`${M(`A${cr(A)}`)} ба ${M(`B${cr(B)}`)} цэгийн хоорондох зайг ол.`,L,`${M(`AB=\\sqrt{${dv[0]**2}+${dv[1]**2}+${dv[2]**2}}=\\sqrt{${L*L}}=${L}`)}.`),9,[{p:A,t:'A',c:'#2563eb'},{p:B,t:'B',c:'#f97316'}],[{a:A,b:B,c:'#7c3aed',w:2.5}])}},
 {name:'Цэгээ тавь',n:4,gen(){const T=[ri(-4,4),ri(-4,4),ri(-4,4)];
  return {type:'slider',figH:.95,q:`Гулсуураар ${M(`A${cr(T)}`)} цэгийг тавь. «Эргүүлэх» гулсуур харах өнцгийг өөрчилнө.`,params:[{k:'x',label:'x',min:-4,max:4,step:1,val:0},{k:'y',label:'y',min:-4,max:4,step:1,val:0},{k:'z',label:'z',min:-4,max:4,step:1,val:0},{k:'ry',label:'Эргүүлэх',min:0,max:360,step:5,val:40}],
   live:v=>M(`A${cr([v.x,v.y,v.z])}`),check:v=>v.x===T[0]&&v.y===T[1]&&v.z===T[2],
   draw(ctx,w,h,ex){const v=(ex&&ex.v)||{x:0,y:0,z:0,ry:40},it=[{p:[v.x,v.y,v.z],t:'A',c:'#f97316'}];if(ex&&ex.reveal)it.push({p:T,c:'#16a34a',star:true,t:'зорилт'});D3.axes(ctx,w,h,{yaw:v.ry*Math.PI/180,pitch:.45},6,it)},
   sol:`Хариу: ${cs3(T)}. ${M('x')}-ээр тэнхлэгийн дагуу, ${M('y')}-ээр хажуу тийш, ${M('z')}-ээр дээш доош хөдөлгөнө.`}}},
 {name:'Тэгш хэмтэй цэг',n:4,gen(){const O=[ri(1,4)*rs(),ri(1,4)*rs(),ri(1,4)*rs()],[nme,fn]=pick(SYM),T=fn(O);
  return {type:'slider',figH:.95,q:`${M(`A${cr(O)}`)} цэгийн ${nme}-д харьцсан тэгш хэмтэй цэгийг гулсуураар тавь.`,params:[{k:'x',label:'x',min:-4,max:4,step:1,val:0},{k:'y',label:'y',min:-4,max:4,step:1,val:0},{k:'z',label:'z',min:-4,max:4,step:1,val:0},{k:'ry',label:'Эргүүлэх',min:0,max:360,step:5,val:40}],
   live:v=>M(`B${cr([v.x,v.y,v.z])}`),check:v=>v.x===T[0]&&v.y===T[1]&&v.z===T[2],
   draw(ctx,w,h,ex){const v=(ex&&ex.v)||{x:0,y:0,z:0,ry:40},it=[{p:O,t:'A',c:'#2563eb'},{p:[v.x,v.y,v.z],t:'B',c:'#f97316'}];if(ex&&ex.reveal)it.push({p:T,c:'#16a34a',star:true,t:'зөв'});D3.axes(ctx,w,h,{yaw:v.ry*Math.PI/180,pitch:.45},6,it)},
   sol:`${nme}-д харьцсан тэгш хэмд харгалзах координатын тэмдэг солигдоно: ${cs3(O)} → ${cs3(T)}.`}}}
]});
G.sort((a,b)=>parseInt(a.unit)-parseInt(b.unit));

window.GAMES=G;
})();
