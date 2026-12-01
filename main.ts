import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const K=c=>({e:c}),KV=K('#VALUE!'),KN=K('#N/A'),KD=K('#DIV/0!'),KU=K('#NUM!'),KR=K('#REF!'),KE=K('#NAME?'),TF={TRUE:!0,FALSE:!1},H=v=>v?.e,G=x=>isFinite(x)?x:KU;
const TK=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rc=s=>[s.charCodeAt()-64,+s.slice(1)];let C=new Map,Q=new Set,Rf;
const LV=['^','*/','+-','&',"=<>=<="];
const parse=s=>{let t=[],m;while(m=TK.exec(s))t.push(m);let i=0;Rf=[];const is=v=>t[i]?.[5]===v;
function ex(p){let a=p?ex(p-1):pc();while(t[i]&&LV[p].includes(t[i][5])){let o=t[i++][5];a=[6,o,a,p?ex(p-1):pc()]}return a}
function prim(){if(is('-')||is('+'))return[5,t[i++][5],prim()];let x=t[i++];if(!x)throw 0;
if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1)];
if(x[3]){let p=x[3].replaceAll('$','').split(':'),a=rc(p[0]),b=rc(p[1]||p[0]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];Rf.push(q);return p[1]?[2,...q]:[1,a[0],a[1]]}
if(x[4]){let w=x[4].toUpperCase();if(is('(')){i++;let A=[];while(!is(')')){A.push(ex(4));if(is(','))i++}i++;return[4,w,A]}return w in TF?[0,TF[w]]:[3,w]}
if(x[5]=='('){let e=ex(4);i++;return e}throw 0}
function pc(){let a=prim();while(is('%')){i++;a=[5,'%',a]}return a}
let a=ex(4);if(t[i])throw 0;return a};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>R(v)==0?v:v===null?0:H(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[4]?+m[1]/100:+m[1]:KV)(NT.exec(v));
const T=v=>R(v)==1?v:v===null?'':H(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v.toPrecision(15)-0+'';
const B=v=>typeof v=='boolean'?v:H(v)?v:v===null?!1:R(v)==0?v!==0:TF[v.toUpperCase()]??KV;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;const z=v=>R(v)==0?0:R(v)==1?'':!1;
const D=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);let x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const k=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x===null||v===null||H(x)||H(v)||R(x)!==R(v))continue;let o=D(x,v);if(t===0){if(!o)return i}else if(t===1?o<=0:o>=0)f=i;else break}return f};
const Y=n=>n[0]==2?n:n[0]==1?[0,n[1],n[2],n[1],n[2]]:null;
const V=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Q.has(x))return K('#CIRC!');return x.v??(x.v=W(x.a)??0)};
const L=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const S=A=>{let o=[];for(let a of A){let q=Y(a);for(let v of q?L(q):[N(W(a))]){if(H(v))return v;if(R(v)==0)o.push(v)}}return o};
const Z=v=>H(v)?v:Math.trunc(v),cn=(A,a,b)=>A.length>=a&&A.length<=b;
const M=(A,op)=>{let x=S(A);if(H(x))return x;let s=0,lo=x[0],hi=x[0],n=x.length;for(let v of x){s+=v;if(v<lo)lo=v;if(v>hi)hi=v}return[G(s),n?G(s/n):KD,n?lo:0,n?hi:0][op]};
const vr=A=>{let v=W(A[0]);if(H(v))return v;if(v===null)return KN;let q=Y(A[1]);return q?[v,q]:KV};
const sd=(A,l)=>{if(!cn(A,1,2))return KV;let t=T(W(A[0]));if(H(t))return t;let n=A[1]?Z(N(W(A[1]))):1;return H(n)?n:n<0?KV:l?t.slice(0,n):n===0?'':t.slice(-n)};
const D0=Date.UTC(1899,11,30);const g=(A,k)=>{if(!cn(A,1,1))return KV;let n=N(W(A[0]));if(H(n))return n;n=Math.floor(n);if(n<61||n>2958465)return KU;let t=new Date(D0+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const F={SUM:A=>M(A,0),AVERAGE:A=>M(A,1),MIN:A=>M(A,2),MAX:A=>M(A,3),COUNT:A=>{let n=0;for(let a of A){let q=Y(a);if(q){for(let v of L(q))if(R(v)==0)n++}else{let v=W(a);n+=R(v)==0||typeof v=='boolean'||R(v)==1&&!H(N(v))?1:0}}return n},
IF:A=>{if(!cn(A,2,3))return KV;let c=B(W(A[0]));if(H(c))return c;return c?W(A[1]):A[2]?W(A[2]):!1},
VLOOKUP:A=>{if(!cn(A,3,4))return KV;let r=vr(A);if(H(r))return r;let[v,q]=r,c=Z(N(W(A[2])));if(H(c))return c;let p=A[3]?B(W(A[3])):!0;if(H(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?KV:KR;let i=k(v,L([0,q[1],q[2],q[1],q[4]]),p?1:0);return i<0?KN:V(q[1]+c-1,q[2]+i)},
INDEX:A=>{if(!cn(A,2,3))return KV;let q=Y(A[0]);if(!q)return KV;let r=Z(N(W(A[1])));if(H(r))return r;let c=1;if(A[2]){c=Z(N(W(A[2])));if(H(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?KV:KR;return V(q[1]+c-1,q[2]+r-1)},
MATCH:A=>{if(!cn(A,2,3))return KV;let r=vr(A);if(H(r))return r;let[v,q]=r,t=1;if(A[2]){t=Z(N(W(A[2])));if(H(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return KN;let i=k(v,L(q),t);return i<0?KN:i+1},
CONCAT:A=>{let s='';for(let a of A){let q=Y(a);for(let v of q?L(q):[W(a)]){let t=T(v);if(H(t))return t;s+=t}}return s},LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),LEN:A=>{if(!cn(A,1,1))return KV;let t=T(W(A[0]));return H(t)?t:t.length},
DATE:A=>{if(!cn(A,3,3))return KV;let p=A.map(a=>Z(N(W(a))));for(let x of p)if(H(x))return x;let[y,m,d]=p;if(y<1900||y>9999)return KU;let s=(Date.UTC(y,m-1,d)-D0)/864e5;return s>=61&&s<=2958465?s:KU},
YEAR:A=>g(A,0),MONTH:A=>g(A,1),DAY:A=>g(A,2)};
const W=n=>{let k=n[0];if(k==5){let v=W(n[2]);if(n[1]=='+')return v;let x=N(v);return H(x)?x:n[1]=='%'?x/100:-x}
if(k==4)return(F[n[1]]||(()=>KE))(n[2]);if(k!=6)return k==0?n[1]:k==1?V(n[1],n[2]):k==2?KV:KE;
let o=n[1],a=W(n[2]);if(H(a))return a;let b=W(n[3]);if(H(b))return b;if(o=='&')return T(a)+T(b);
let d=D(a,b),r={'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];if(r!=null)return r;
let x=N(a);if(H(x))return x;let y=N(b);if(H(y))return y;if(o=='/')return y===0?KD:G(x/y);
if(o!='^')return G(o=='+'?x+y:o=='-'?x-y:x*y);
if(x===0&&(y===0||y<0))return y===0?KU:KD;let p=x**y;return p!==p?KU:G(p)};
const U=v=>H(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
const wb=t=>{C=new Map;Q=new Set;let A=[];
for(let ln of t.split('\n')){if(!ln)continue;let[f,s]=ln.split('\t'),[c,r]=rc(f),x={f:s[0]=='=',c,r,n:f};
if(x.f){x.a=parse(s.slice(1));x.rf=Rf;A.push(x)}else x.v=s[0]=="'"?s.slice(1):TF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C.set(r*32+c,x)}
for(let f of A)f.d=new Set(A.filter(h=>f.rf.some(n=>h.c>=n[0]&&h.c<=n[2]&&h.r>=n[1]&&h.r<=n[3])));
for(let f of A){let sn=new Set,st=[...f.d];while(st[0]){let w=st.pop();if(w===f){Q.add(f);break}if(!sn.has(w)){sn.add(w);st.push(...w.d)}}}
return A.map(x=>x.n+'\t'+U(V(x.c,x.r))+'\n').join('')};
for(let id of fs.readdirSync(I).sort()){let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
