// Logika tanpa DOM: penilaian, band, dan gabung data. Diuji di tests/logic.test.js.
const TL=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[0,3.5]],TR=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[0,3.5]];
const band=(right,k)=>(k==="l"?TL:TR).find(a=>right>=a[0])[1];
const nm=s=>String(s??"").toLowerCase().replace(/[^a-z0-9. ]/g,"").replace(/(\d)\.(?=\d)/g,"$1_").replace(/\./g,"").replace(/_/g,".").replace(/\s+/g," ").trim();
const ABBR={t:"true",f:"false",ng:"not given",y:"yes",n:"no"};
const norm=s=>{const x=nm(s);return ABBR[x]||x};
function parseKey(t){
  const lines=String(t).trim().split("\n").map(l=>l.trim());
  // "1 B" hanya dianggap bernomor kalau semua baris diawali nomornya sendiri; kalau tidak, "15 minutes" ikut terpotong
  const numbered=lines.every((l,i)=>new RegExp("^"+(i+1)+"([.)]|\\s)").test(l));
  return lines.map(l=>l.replace(numbered?/^\d+[.)]?\s*/:/^\d+\s*[.)]\s+/,"").trim())}
const isRight=(a,i)=>{const o=a.over&&a.over[i];if(o!=null)return o;const x=norm(a.ans[i]);return !!x&&String(a.key[i]??"").split("|").map(norm).includes(x)};
const score=a=>a.key.reduce((n,_,i)=>n+(isRight(a,i)?1:0),0);
// "1-6: T/F/NG" atau "7 isian", satu per baris
const typeOf=(text,no)=>{for(const l of String(text||"").split("\n")){const m=l.match(/^\s*(\d+)(?:\s*[-–]\s*(\d+))?(?:\s*[:=]\s*|\s+)(.+?)\s*$/);if(m&&no>=+m[1]&&no<=+(m[2]||m[1]))return m[3]}return ""};
const isDrill=e=>(e.k==="r"||e.k==="l")&&e.m>0&&e.m<40;
// Gabung cadangan ke data lokal tanpa membuang apa pun.
// shortcut: centang, riwayat, dan kosakata belum punya waktu ubah, jadi yang dihapus bisa muncul lagi; beri id dan waktu di fase 3.
function merge(a,b){
  const o={...a,c:{...a.c},s:{...a.s},a:{...a.a},h:[...(a.h||[])],v:[...(a.v||[])]};
  for(const k in b.c||{})o.c[k]=o.c[k]||b.c[k];
  for(const k in b.s||{})if(o.s[k]==null||o.s[k]==="")o.s[k]=b.s[k];
  const add=(list,extra,id)=>{const have={};for(const x of list)have[id(x)]=(have[id(x)]||0)+1;for(const x of extra||[])if(x){const k=id(x);if(have[k])have[k]--;else list.push(x)}};
  add(o.h,b.h,x=>JSON.stringify(x));o.h.sort((p,q)=>String(p.d).localeCompare(String(q.d)));
  add(o.v,b.v,x=>(x.w+"|"+x.m).toLowerCase());
  for(const [id,x] of Object.entries(b.a||{}))if(x&&(!o.a[id]||(x.u||0)>(o.a[id].u||0)))o.a[id]=x;
  return o}
const isBackup=o=>!!o&&typeof o==="object"&&!Array.isArray(o)&&["c","s","h","v","a"].some(k=>k in o)&&["h","v"].every(k=>!(k in o)||Array.isArray(o[k]));
const pad=n=>String(n).padStart(2,"0");
// tanggal lokal, bukan UTC: sebelum jam 7 pagi di WIB, UTC masih kemarin
const today=(shift=0)=>{const d=new Date();d.setDate(d.getDate()+shift);return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
const clock=s=>pad(Math.floor(s/60))+":"+pad(s%60);
const setLabel=w=>"Minggu "+String(w).slice(0,-1)+" Sesi "+String(w).slice(-1);
const wsBand=list=>Math.floor(list.reduce((p,q)=>p+q,0)/list.length*2)/2;
const graded=a=>!a.del&&!!(a.key&&a.key.length);
// riwayat latihan mingguan dan sesi tab Tes dalam satu daftar, urut tanggal
function entries(st){
  const list=(st.h||[]).map(e=>({...e,label:e.w?setLabel(e.w):"",drill:isDrill(e)}));
  for(const a of Object.values(st.a||{})){
    if(a.del)continue;
    if(a.k==="w"||a.k==="s")list.push({d:a.d,k:a.k,b:a.b,label:a.name});
    else if(graded(a)){const e={d:a.d,k:a.k,n:score(a),m:a.n,label:a.name};e.b=a.n===40?band(e.n,a.k):null;e.drill=isDrill(e);list.push(e)}}
  return list.sort((p,q)=>String(p.d).localeCompare(String(q.d)))}
function errorLog(st,k,since){
  const cause={},type={};let total=0;
  for(const a of Object.values(st.a||{})){
    if(!graded(a)||(k&&a.k!==k)||(since&&a.d<since))continue;
    for(let i=0;i<a.n;i++){if(isRight(a,i))continue;total++;
      const c=(a.cause&&a.cause[i])||"belum diberi penyebab",t=typeOf(a.types,i+1)||"tanpa jenis";
      cause[c]=(cause[c]||0)+1;type[t]=(type[t]||0)+1}}
  return{total,cause,type}}
if(typeof module!=="undefined")module.exports={band,nm,norm,parseKey,isRight,score,typeOf,isDrill,merge,isBackup,today,clock,setLabel,wsBand,entries,errorLog};
