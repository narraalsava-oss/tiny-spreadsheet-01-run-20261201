import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const[D,X,Y,Z,W,U,H]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const E=v=>v?.e!==undefined,T=e=>{throw e;},f=x=>isFinite(x)?x:T(U),A=s=>[s.charCodeAt(0)-64,+s.slice(1)],Q={number:0,string:'',boolean:false};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;const d=[];R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);let i=0;
const o=v=>t[i]&&t[i][5]===v;
const r=()=>{const x=t[i++];if(!x)return['m'];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const p=x[3].replace(/\$/g,'').split(':').map(A),[a,b]=p[0];if(!p[1]){d.push([a,b,a,b]);return['r',a,b];}const[c,e]=p[1],w=a<c?a:c,v=b<e?b:e,u=a<c?c:a,y=b<e?e:b;d.push([w,v,u,y]);return[w,v,u,y];}if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(k(0));while(o(',')){i++;a.push(k(0));}}i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m'];}const e=k(0);i++;return e;};
const h=()=>{let a=o('-')||o('+')?['n',t[i++][5],h()]:r();while(o('%')){i++;a=['p',a];}return a;};
const k=p=>{let a=h();while(t[i]){const o=t[i][5],q='<=>'.includes(o?.[0])?1:o==='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o==='^'?5:0;if(!q||q<p)break;i++;a=['b',o,a,k(q+1)];}return a;};
return[k(0),d];}
function S(t){
const C={},O=[];
for(const L of t.split('\n')){
if(!L)continue;
const j=L.indexOf('\t'),e=L.slice(0,j),s=L.slice(j+1),[c,r]=A(e),x={c,r,f:e};
if(s[0]==='='){[x.a,x.d]=P(s.slice(1));O.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[r*32+c]=x;}
const M=Object.values(C).filter(x=>x.a);
const nb=q=>{const o=[];for(const r of q.d)for(const g of M)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])o.push(g);return o;};
const cy=new Set();
for(const q of M){const e=[q],s=nb(q);while(s.length){const w=s.pop();if(w===q){cy.add(q);break;}if(e.includes(w))continue;e.push(w);s.push(...nb(w));}}
const g=(c,r,t)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(cy.has(x)){if(t)T(H);return H;}if(x.v===undefined){try{x.v=ev(x.a)??0;}catch(e){x.v=e;}}if(E(x.v)&&t)T(x.v);return x.v;};
const J=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(v===null)return 0;if(typeof v!=='string')return typeof v==='number'?v:v?1:0;const m=J.exec(v);if(!m)T(X);return +m[1]/(m[2]?100:1);};
const G=v=>{if(typeof v==='string')return v;if(typeof v!=='number')return v===null?'':v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
const B=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:v===null?false:v!==0;const u=v.toUpperCase();if(u!=='TRUE'&&u!=='FALSE')T(X);return u==='TRUE';};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const or=(a,b)=>{if(a===null)a=b===null?false:Q[typeof b];if(b===null)b=Q[typeof a];const c=rk(a),d=rk(b);if(c!==d)return c<d?-1:1;if(c===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>typeof n[0]==='number'?n:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=(q,t)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r,t));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q,1))if(typeof v==='number')o.push(v);}else o.push(N(ev(x)));}return o;};
const lk=(v,l,t)=>{let o=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const y=or(x,v),z=t===0?y===0:t===1?y<=0:y>=0;if(z){if(t===0)return k;o=k;}else if(t!==0)break;}return o;};
const wn=x=>Math.trunc(N(ev(x)));
const ck=(fn,l,h)=>a=>{if(a.length<l||a.length>h)T(X);return fn(a);};
const sd=(a,l)=>{const t=G(ev(a[0]));const n=a.length===2?wn(a[1]):1;if(n<0)T(X);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=F(N(ev(a[0])));if(n<61||n>2958465)T(U);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const su=a=>{const x=ns(a);let s=0;for(const v of x)s+=v;return[s,x.length];};
const ex=(a,h)=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const K={
SUM:a=>f(su(a)[0]),
AVERAGE:a=>{const x=su(a);if(!x[1])T(D);return f(x[0]/x[1]);},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q,0))if(typeof v==='number')n++;continue;}let v;try{v=ev(x)}catch{v=null}if(typeof v==='number')n++;else if(typeof v==='boolean')n++;else if(typeof v==='string'&&J.test(v))n++;}return n;},
IF:ck(a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},2,3),
VLOOKUP:ck(a=>{const v=ev(a[0]);if(v===null)T(W);const q=rc(a[1]);if(!q)T(X);const c=wn(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)T(X);if(c>q[2]-q[0]+1)T(Y);const k=lk(v,cs([q[0],q[1],q[0],q[3]],0),p?1:0);if(k<0)T(W);return g(q[0]+c-1,q[1]+k,1);},3,4),
INDEX:ck(a=>{const q=rc(a[0]);if(!q)T(X);let r=wn(a[1]);let c=1;if(a.length===3)c=wn(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)T(X);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(Y);return g(q[0]+c-1,q[1]+r-1,1);},2,3),
MATCH:ck(a=>{const v=ev(a[0]);if(v===null)T(W);const q=rc(a[1]);if(!q)T(X);let t=1;if(a.length===3)t=Math.sign(wn(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])T(W);const k=lk(v,cs(q,0),t);if(k<0)T(W);return k+1;},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q,1):[ev(x)])s+=G(v);}return s;},
LEFT:ck(a=>sd(a,1),1,2),RIGHT:ck(a=>sd(a,0),1,2),
LEN:ck(a=>G(ev(a[0])).length,1,1),
DATE:ck(a=>{const[y,m,d]=a.map(wn);if(y<1900||y>9999)T(U);const o=y*12+m-1,j=F(o/12);if(j<100)T(U);const s=Date.UTC(j,o-j*12,d)/864e5+25569;if(s!==s||s<61||s>2958465)T(U);return s;},3,3),
YEAR:ck(a=>pt(a,0),1,1),MONTH:ck(a=>pt(a,1),1,1),DAY:ck(a=>pt(a,2),1,1)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[1],n[2],1);
if(typeof k==='number')T(X);
if(k==='m')T(Z);
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return -x||0;}
if(k==='p')return N(ev(n[1]))/100;
if(k==='f'){const w=K[n[1]];if(w===undefined)T(Z);return w(n[2]);}
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&')return G(a)+G(b);
if('<=>'.includes(o[0])){const r=or(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
const x=N(a),y=N(b);
if(o==='+')return f(x+y);if(o==='-')return f(x-y);if(o==='*')return f(x*y);
if(o==='/'){if(y===0)T(D);return f(x/y);}
if(x===0&&y===0)T(U);if(x===0&&y<0)T(D);
const p=Math.pow(x,y);if(p!==p)T(U);return f(p);}
const fm=v=>E(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return O.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');}
for(const id of b(I)){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',S(c(I+'/'+id+'/workbook.txt','utf8')));}
