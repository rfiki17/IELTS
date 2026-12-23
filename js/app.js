const START=new Date(2027,0,4),$=s=>document.querySelector(s),H=(e,c,h)=>{const n=document.createElement(e);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n};
const tabs=[["info","Info"],["plan","Rencana"],["prac","Latihan"],["tes","Tes"],["skor","Skor"],["vocab","Kosakata"]];
tabs.forEach(([i,l])=>{const b=H("button","",l);b.dataset.t=i;b.setAttribute("role","tab");b.onclick=()=>show(i);$("#nav").append(b)});
function show(id){tabs.forEach(([t])=>$("#"+t).classList.toggle("on",t===id));document.querySelectorAll("#nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===id));if(id==="tes")rt();if(id==="skor")rs();if(id==="vocab")rv()}
const cur=Math.min(19,Math.max(1,Math.floor((new Date()-START)/6048e5)+1));
function box(id,t,w){const r=H("div","row"+(st.c[id]?" d":""));const i=document.createElement("input");i.type="checkbox";i.id=id;i.checked=!!st.c[id];const l=H("label","",t);l.htmlFor=id;i.onchange=()=>{st.c[id]=i.checked;r.classList.toggle("d",i.checked);sv();cnt()};r.append(i,l);w.append(r)}
function cnt(){for(let w=1;w<=19;w++){let d=0;TK.forEach((_,i)=>{if(st.c["w"+w+"_"+i])d++});const e=$("#cn"+w);if(e)e.textContent=d+"/6"+(SETS[w]?" · set tersedia":"")}}
for(let w=1;w<=19;w++){const d=H("details","",`<summary>Minggu ${w} · ${new Date(START.getTime()+(w-1)*6048e5).toLocaleDateString("id-ID",{day:"numeric",month:"short"})} · ${FOC[w-1]} <span class="m" id="cn${w}"></span></summary>`);if(w===cur)d.open=true;TK.forEach((t,i)=>box("w"+w+"_"+i,t,d));$("#pl").append(d)}
cnt();
const ws=$("#ws");Object.keys(SETS).forEach(k=>ws.append(new Option("Minggu "+k,k)));
const subs=[["r","Reading"],["l","Listening"],["w","Writing"],["s","Speaking"]];let sc="r";
subs.forEach(([k,l])=>{const b=H("button","",l);b.dataset.k=k;b.onclick=()=>{sc=k;rp()};$("#sub").append(b)});
const ss=$("#ss");ws.onchange=rp;ss.onchange=rp;
function sh(qs,seed){return qs.map((q,i)=>{if(q[1]!=="mc")return q;const m=q[0].match(/^(.*): A (.*); B (.*); C (.*?)(?:; D (.*))?$/);if(!m)return q;const o=[m[2],m[3],m[4].replace(/\.$/,"")];if(m[5])o.push(m[5].replace(/\.$/,""));else o[2]=m[4].replace(/\.$/,"");let x=0;for(const c of seed+i)x=(x*31+c.charCodeAt(0))>>>0;const ix=o.map((_,j)=>j);for(let j=ix.length-1;j>0;j--){x=(x*1664525+1013904223)>>>0;const r=x%(j+1);[ix[j],ix[r]]=[ix[r],ix[j]]}return [m[1]+": "+ix.map((j,n)=>"ABCD"[n]+" "+o[j]).join("; ")+".","mc","ABCD"[ix.indexOf("ABCD".indexOf(q[2]))]]})}
function qz(w,qs,k){qs=sh(qs,w+k);const box=H("div");qs.forEach((q,i)=>{const o=q[1]==="tf"?["True","False","Not Given"]:q[1]==="mc"?["A","B","C","D"]:null;const inp=o?`<select data-i="${i}"><option value="">pilih</option>${o.map(x=>`<option>${x}</option>`).join("")}</select>`:`<input type="text" data-i="${i}" autocomplete="off" aria-label="Jawaban ${i+1}">`;box.append(H("div","q",`<p>${i+1}. ${q[0].replace("______","<b>______</b>")}</p>${inp}<span class="r"></span>`))});
const b=H("button","btn","Periksa jawaban"),out=H("p","big",""),fb=H("p","m","");b.onclick=()=>{let n=0,bad={},tt={};box.querySelectorAll("[data-i]").forEach(e=>{const i=e.dataset.i,q=qs[i],ok=q[2].toLowerCase().split("|").map(nm).includes(nm(e.value)),r=e.parentNode.querySelector(".r");if(ok)n++;else bad[q[1]]=1;const a=tt[q[1]]=tt[q[1]]||[0,0];a[0]+=ok?1:0;a[1]++;r.className="r "+(ok?"ok":"no");r.innerHTML=ok?"Benar":"Salah. Jawaban: <b>"+q[2].split("|")[0]+"</b>. "+((EXP[w+k]||[])[i]||"").replace(/Jawaban [A-D]\./,q[1]==="mc"?"Jawaban "+q[2]+".":"$&")});const bd=band(Math.round(n/qs.length*40),k);out.textContent=n+"/"+qs.length+" · drill (set pendek, tanpa band)";fb.innerHTML="<b>Feedback:</b> "+(bd>=6.5?"Akurasinya sudah cukup untuk target. ":"Akurasinya masih di bawah target; baca penjelasan lalu ulangi sesi ini. ")+(Object.keys(bad).length?Object.keys(bad).map(t=>TIP[t]).join(" "):"Semua benar. Coba sesi lain dengan batas waktu.");st.s["w"+w+k]=bd;(st.h=st.h||[]).push({d:today(),w:w,k:k,b:bd,n:n,m:qs.length,ty:tt});sv();if(k==="l"){const x=$("#tr");if(x)x.open=true}};
return [box,b,out,fb]}
function tmr(sec,lab){const w=H("div","",`<span class="tm">${lab}</span> `),o=w.querySelector(".tm"),b=H("button","btn g","Mulai timer");let id,t;b.onclick=()=>{clearInterval(id);t=sec;const f=()=>{o.textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");if(t--<=0)clearInterval(id)};f();id=setInterval(f,1e3)};w.append(b);return w}
function rp(){document.querySelectorAll("#sub button").forEach(b=>b.setAttribute("aria-selected",b.dataset.k===sc));const wk=ws.value,w=wk+ss.value,S=SETS[wk][ss.value==="A"?0:1],c=$("#pc");c.innerHTML="";
if(sc==="r"){c.append(H("h3","",S.rt));const p=H("div","card pass");S.rp.forEach((x,i)=>p.append(H("p","",`<b>${"ABCD"[i]}</b> ${x}`)));const cols=H("div","split"),qa=H("div");qa.append(...qz(w,S.rq,"r"));cols.append(p,qa);c.append(cols)}
if(sc==="l"){c.append(H("h3","",S.lt));const can="speechSynthesis"in window;c.append(H("p","m",can?"Audio dibuat oleh suara browser (bahasa Inggris). Di tes asli audio diputar sekali; coba putar sekali dulu.":"Browser ini tidak mendukung audio. Baca transkrip di bawah setelah mencoba."));const a=H("button","btn","Putar audio"),s=H("button","btn g","Berhenti");a.onclick=()=>{if(!can)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(S.ls);u.lang="en-GB";u.rate=.9;speechSynthesis.speak(u)};s.onclick=()=>can&&speechSynthesis.cancel();const [bx,bt,ot,fb]=qz(w,S.lq,"l");c.append(a,s,bx,bt,ot,fb);const d=H("details","","<summary>Transkrip (buka setelah selesai)</summary><p>"+S.ls+"</p>");d.id="tr";c.append(d)}
if(sc==="w"){c.append(H("h3","","Task 1"),H("p","",S.t1));const t=H("table");t.innerHTML=S.t1d.map((r,i)=>"<tr>"+r.map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join("")+"</tr>").join("");c.append(t,tmr(1200,"20:00"));wr(c,150,"t1"+w);c.append(H("h3","","Task 2"),H("p","",S.t2),tmr(2400,"40:00"));wr(c,250,"t2"+w)}
if(sc==="s"){c.append(H("h3","","Part 1 (4–5 menit)"),H("ul","",S.s1.map(x=>`<li>${x}</li>`).join("")),H("h3","","Part 2: cue card"),H("div","card",S.s2),tmr(60,"01:00 persiapan"),tmr(120,"02:00 bicara"),H("h3","","Part 3"),H("ul","",S.s3.map(x=>`<li>${x}</li>`).join("")),H("p","m","Rekam suaramu, dengarkan ulang, lalu nilai di bawah. Jawab Part 1 dalam 2–3 kalimat, Part 3 dengan opini, alasan, contoh."));rub(c,"s",w,["Fluency: berbicara lancar tanpa jeda panjang","Vocabulary: variasi kata, bukan pengulangan","Grammar: struktur beragam dan akurat","Pronunciation: jelas, intonasi natural"])}}
function wr(c,min,key){const t=document.createElement("textarea");t.value=st.s[key]||"";t.placeholder="Tulis jawabanmu di sini";const n=H("p","m","0 kata");const u=()=>{const k=t.value.trim()?t.value.trim().split(/\s+/).length:0;n.textContent=k+" kata (minimal "+min+")"+(k<min?"":" ✓");st.s[key]=t.value;sv()};t.oninput=u;u();const b=H("button","btn g","Salin tulisan");b.onclick=()=>{t.select();const ok=()=>b.textContent="Tersalin. Tempel ke chat Claude untuk feedback",no=()=>b.textContent="Teks sudah terpilih; salin manual";if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(ok,no);else no()};c.append(t,n,b);if(key.startsWith("t2"))rub(c,"w",key.slice(2),["Task Response: semua bagian pertanyaan dijawab, posisi jelas","Coherence: paragraf teratur, penghubung tidak berlebihan","Lexical Resource: kosakata tepat, kolokasi alami","Grammar: kalimat kompleks akurat, sedikit kesalahan"])}
function rub(c,k,w,items){const d=H("div","card","<b>Rubrik penilaian diri</b>");items.forEach((t,i)=>box("rb"+k+w+"_"+i,t,d));const s=H("select");s.innerHTML='<option value="">band perkiraan</option>'+[4,4.5,5,5.5,6,6.5,7,7.5,8].map(x=>`<option>${x}</option>`).join("");s.value=st.s["w"+w+k]||"";s.onchange=()=>{st.s["w"+w+k]=+s.value||"";if(s.value)(st.h=st.h||[]).push({d:today(),w:w,k:k,b:+s.value});sv()};d.append(H("p","m","Band keseluruhan menurutmu: "),s);c.append(d)}
const E=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KN={l:"Listening",r:"Reading",w:"Writing",s:"Speaking"};
// riwayat bisa berasal dari kode impor: escape semua string sebelum masuk innerHTML
// ---------- Tab Tes: lembar jawaban dan catatan ----------
const CAUSE=["kosakata","salah paham teks/audio","kehabisan waktu","ejaan/format","strategi jenis soal","ceroboh"],CR={w:["Task Response / Achievement","Coherence and Cohesion","Lexical Resource","Grammar"],s:["Fluency and Coherence","Lexical Resource","Grammar","Pronunciation"]},BY=["diri sendiri","tutor","Claude"],BANDS=Array.from({length:17},(_,i)=>1+i/2);
let sid=null,tick,redo=false;
const opts=(list,cur)=>list.map(x=>{const[v,l]=Array.isArray(x)?x:[x,x];return `<option value="${E(v)}"${String(v)===String(cur)?" selected":""}>${E(l)}</option>`}).join("");
const sel=html=>{const s=H("select");s.innerHTML=html;return s};
const inp=(type,val)=>{const i=H("input");i.type=type;i.value=val;return i};
const field=(label,el)=>{const l=H("label","f",label);l.append(el);return l};
const btn=(text,fn,cls)=>{const b=H("button",cls||"btn",text);b.onclick=fn;return b};
// tindakan yang tidak bisa dibatalkan perlu dua ketukan
const arm=(text,again,fn)=>{let on=0;const b=btn(text,()=>{if(on)return fn();on=1;b.textContent=again;setTimeout(()=>{on=0;b.textContent=text},4000)},"btn g");return b};
const put=a=>{a.u=Date.now();(st.a=st.a||{})[a.id]=a;sv()};
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const go=id=>{sid=id;redo=false;rt();scrollTo(0,0)};
function rt(){clearInterval(tick);const c=$("#ts");c.innerHTML="";const a=sid&&st.a&&st.a[sid];if(a&&!a.del)return sheet(c,a);sid=null;newForm(c);sessions(c)}
function newForm(c){const d=H("div","card","<h3>Sesi baru</h3>"),k=sel(opts(Object.entries(KN),"r")),name=inp("text",""),src=inp("text",""),rest=H("div"),msg=H("p","no","");
name.placeholder="misal: IDP contoh 1";src.placeholder="misal: IDP, Cambridge 19";let f;
const draw=()=>{rest.innerHTML="";msg.textContent="";const v=k.value;
if(v==="r"||v==="l"){f={n:inp("number",40),lim:inp("number",v==="r"?60:30)};rest.append(field("Jumlah soal",f.n),field("Batas waktu (menit)",f.lim),btn("Mulai sesi (timer langsung jalan)",save),msg)}
else{f={d:inp("date",today()),cr:CR[v].map(()=>sel('<option value="">pilih band</option>'+opts(BANDS))),by:sel(opts(BY)),note:H("textarea")};rest.append(field("Tanggal",f.d),...CR[v].map((x,i)=>field(x,f.cr[i])),field("Dinilai oleh",f.by),field("Catatan (opsional)",f.note),btn("Simpan catatan",save),msg)}};
const save=()=>{const v=k.value,a={id:newId(),k:v,name:name.value.trim()||KN[v]+" "+today(),src:src.value.trim()};
if(v==="r"||v==="l"){const n=+f.n.value,lim=+f.lim.value;if(!(Number.isInteger(n)&&n>0&&n<=100&&lim>0)){msg.textContent="Isi jumlah soal 1 sampai 100 dan batas waktu lebih dari 0.";return}put({...a,d:today(),n,lim,start:Date.now(),ans:[]});go(a.id)}
else{const cr=f.cr.map(x=>+x.value);if(cr.some(x=>!x)){msg.textContent="Isi band keempat kriteria.";return}put({...a,d:f.d.value||today(),cr,b:wsBand(cr),by:f.by.value,note:f.note.value.trim()});go(a.id)}};
k.onchange=draw;draw();d.append(field("Keterampilan",k),field("Nama tes atau tugas",name),field("Sumber",src),rest);c.append(d)}
function sessions(c){const list=Object.values(st.a||{}).filter(a=>!a.del).sort((p,q)=>String(q.d).localeCompare(String(p.d))||String(q.id).localeCompare(String(p.id)));
if(!list.length)return;c.append(H("h3","",`Sesi tersimpan (${list.length})`));
list.forEach(a=>{const s=a.k==="w"||a.k==="s"?"band "+a.b:!a.end?"sedang berjalan":!a.key?"menunggu kunci":score(a)+"/"+a.n;c.append(btn(`<b>${E(a.name)}</b><span class="m">${E([KN[a.k],a.d,s].join(" · "))}</span>`,()=>go(a.id),"item"))})}
function sheet(c,a){c.append(btn("← Daftar sesi",()=>go(null),"btn g"),H("h3","",E(a.name)),H("p","m",E([KN[a.k],a.src,a.d].filter(Boolean).join(" · "))));
if(a.k==="w"||a.k==="s")c.append(H("p","big","band "+E(a.b)),H("table","",CR[a.k].map((x,i)=>`<tr><td>${x}</td><td>${E(a.cr[i])}</td></tr>`).join("")),H("p","m","Dinilai oleh "+E(a.by)),H("p","note",E(a.note||"")));
else if(!a.end)running(c,a);else if(!a.key||redo)keyForm(c,a);else result(c,a);
c.append(arm("Hapus sesi","Tekan lagi untuk menghapus",()=>{put({id:a.id,del:1});go(null)}))}
function running(c,a){const t=H("p","tm clock",""),list=H("div","sheet"),all=[];
const f=()=>{const left=a.lim*60-Math.floor((Date.now()-a.start)/1000);t.textContent=left>=0?clock(left):"Waktu habis +"+clock(-left)};f();tick=setInterval(f,1000);
for(let i=0;i<a.n;i++){const x=inp("text",a.ans[i]||"");x.autocomplete="off";x.setAttribute("autocapitalize","off");x.spellcheck=false;x.enterKeyHint="next";x.oninput=()=>{a.ans[i]=x.value;put(a)};x.onkeydown=e=>{if(e.key==="Enter"&&all[i+1]){e.preventDefault();all[i+1].focus()}};all.push(x);const row=H("label","ans",`<span>${i+1}</span>`);row.append(x);list.append(row)}
c.append(t,H("p","m","Jawaban tersimpan saat diketik. Timer terus berjalan walau halaman ditutup."),list,arm("Selesai","Tekan lagi untuk mengakhiri",()=>{a.end=Date.now();put(a);go(a.id)}))}
function keyForm(c,a){const t=H("textarea"),msg=H("p","no",""),filled=a.ans.filter(x=>x&&x.trim()).length;t.value=(a.key||[]).join("\n");t.placeholder="1. TRUE\n2. water charges\n3. catalogue|catalog";
c.append(H("p","",`Selesai dalam ${Math.round((a.end-a.start)/6e4)} menit (batas ${E(a.lim)}). Terisi ${filled} dari ${E(a.n)} soal.`),field("Kunci jawaban, satu baris per soal. Jawaban alternatif dipisah |",t),btn("Nilai",()=>{const k=parseKey(t.value);if(k.length!==a.n){msg.textContent=`Kunci berisi ${k.length} baris, seharusnya ${a.n}.`;return}a.key=k;a.over={};put(a);go(a.id)}),msg)}
function result(c,a){const n=score(a),types=H("textarea");types.value=a.types||"";types.placeholder="1-6: T/F/NG\n7-13: isian";types.oninput=()=>{a.types=types.value;put(a)};
c.append(H("p","big",n+"/"+E(a.n)+(a.n===40?" · perkiraan band "+band(n,a.k):"")),H("p","m",(a.n===40?"":"Band hanya dihitung untuk sesi 40 soal. ")+`Waktu ${Math.round((a.end-a.start)/6e4)} menit dari ${E(a.lim)}. Ketuk Benar/Salah untuk mengoreksi, lalu beri penyebab tiap jawaban salah.`),field("Jenis soal per rentang nomor (opsional)",types));
const list=H("div","marks");c.append(list);
for(let i=0;i<a.n;i++){const ok=isRight(a,i),r=H("div","mark",`<span><b>${i+1}.</b> ${E(a.ans[i]||"(kosong)")}${ok?"":` <i class="m">kunci: ${E(a.key[i])}</i>`}</span>`),b=btn(ok?"✓ Benar":"✗ Salah",()=>{(a.over=a.over||{})[i]=!isRight(a,i);put(a);rt()},"tog "+(ok?"ok":"no"));b.setAttribute("aria-label",`Nomor ${i+1}: ${ok?"benar":"salah"}, ketuk untuk mengubah`);r.append(b);
if(!ok){const s=sel('<option value="">penyebab</option>'+opts(CAUSE,a.cause&&a.cause[i]));s.setAttribute("aria-label","Penyebab salah nomor "+(i+1));s.onchange=()=>{(a.cause=a.cause||{})[i]=s.value;put(a)};r.append(s)}list.append(r)}
c.append(btn("Ubah kunci",()=>{redo=true;rt()},"btn g"))}
// ---------- Tab Skor ----------
function rs(){const c=$("#sk");c.innerHTML="";const all=entries(st),h=all.filter(e=>!e.drill&&e.b!=null),K=[["l","#a8174f"],["r","#e0679a"],["w","#6d3a66"],["s","#c9822b"]];
if(!all.length){c.append(H("p","m","Belum ada skor. Kerjakan satu latihan atau sesi di tab Tes, dan perkembanganmu muncul di sini."));bk(c);return}
const last={},t=H("table");let x="<tr><th>Subtes</th><th>Terakhir</th><th>Terbaik</th><th>Rata-rata</th><th>Percobaan</th></tr>";
K.forEach(([k])=>{const a=h.filter(e=>e.k===k).map(e=>+e.b);if(a.length){last[k]=a[a.length-1];x+=`<tr><td>${KN[k]}</td><td>${last[k]}</td><td>${Math.max(...a)}</td><td>${(a.reduce((p,q)=>p+q,0)/a.length).toFixed(1)}</td><td>${a.length}</td></tr>`}else x+=`<tr><td>${KN[k]}</td><td colspan="4">belum ada</td></tr>`});
t.innerHTML=x;const v=Object.values(last),ov=v.length===4?Math.round(v.reduce((p,q)=>p+q,0)/4*2)/2:null;
c.append(H("p","",`Overall terbaru: <span class="big">${ov||"belum lengkap"}</span> · target 6.5, usulan 7.0`),t);
if(h.length){const W=Math.min(560,c.clientWidth-32),HT=230,n=Math.max(2,...K.map(([k])=>h.filter(e=>e.k===k).length)),X=i=>40+i*(W-60)/(n-1),Y=b=>HT-34-(b-3.5)*(HT-50)/5.5;
let g=`<svg viewBox="0 0 ${W} ${HT}" width="100%" role="img" aria-label="Grafik progres band per subtes">`;
[4,5,6,7,8,9].forEach(b=>g+=`<line x1="36" x2="${W-16}" y1="${Y(b)}" y2="${Y(b)}" stroke="currentColor" opacity=".15"/><text x="8" y="${Y(b)+4}" font-size="11" fill="currentColor">${b}</text>`);
g+=`<line x1="36" x2="${W-16}" y1="${Y(6.5)}" y2="${Y(6.5)}" stroke="#237a4b" stroke-width="2" stroke-dasharray="6 4"/>`;
K.forEach(([k,col],ki)=>{const a=h.filter(e=>e.k===k);g+=`<rect x="${8+ki*(W-8)/4}" y="${HT-14}" width="10" height="10" fill="${col}"/><text x="${22+ki*(W-8)/4}" y="${HT-5}" font-size="12" fill="currentColor">${KN[k]}</text>`;if(!a.length)return;g+=`<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${a.map((e,i)=>X(i)+","+Y(e.b)).join(" ")}"/>`+a.map((e,i)=>`<circle cx="${X(i)}" cy="${Y(e.b)}" r="4" fill="${col}"><title>${E(e.b)}</title></circle>`).join("")});
c.append(H("h3","","Grafik progres (garis hijau putus-putus = 6.5)"),H("div","card",g+"</svg>"))}
errs(c);
const TY={tf:"True/False/Not Given",fill:"Isian",mc:"Pilihan ganda"},ag={};(st.h||[]).forEach(e=>{if(e.ty)for(const k in e.ty){const a=ag[k]=ag[k]||[0,0];a[0]+=e.ty[k][0];a[1]+=e.ty[k][1]}});const ks=Object.keys(ag).sort((p,q)=>ag[p][0]/ag[p][1]-ag[q][0]/ag[q][1]);
if(ks.length){const wk=H("table");let z="<tr><th>Jenis soal</th><th>Benar</th><th>Akurasi</th></tr>";ks.forEach(k=>{const p=Math.round(ag[k][0]/ag[k][1]*100);z+=`<tr><td>${TY[k]}</td><td>${ag[k][0]}/${ag[k][1]}</td><td><div class="bar"><i style="width:${p}%"></i></div>${p}%</td></tr>`});wk.innerHTML=z;c.append(H("h3","","Titik lemah latihan mingguan (terendah di atas)"),wk,H("p","m",`Fokus berikutnya: <b>${TY[ks[0]]}</b>. ${TIP[ks[0]]}`))}
const t2=H("table");t2.innerHTML="<tr><th>Tanggal</th><th>Set atau sesi</th><th>Subtes</th><th>Benar</th><th>Band</th></tr>"+all.slice(-15).reverse().map(e=>`<tr><td>${E(e.d)}</td><td>${E(e.label)}</td><td>${KN[e.k]}</td><td>${e.m?E(e.n+"/"+e.m):"-"}</td><td>${e.drill?"drill":E(e.b??"-")}</td></tr>`).join("");
c.append(H("h3","","Riwayat 15 percobaan terakhir"),t2);bk(c)}
let ef={k:"",p:""};
function errs(c){if(!Object.values(st.a||{}).some(graded))return;
const k=sel(opts([["","Reading dan Listening"],["r","Reading"],["l","Listening"]],ef.k)),p=sel(opts([["","Semua waktu"],["4","4 minggu terakhir"]],ef.p)),out=H("div");k.setAttribute("aria-label","Saring keterampilan");p.setAttribute("aria-label","Saring waktu");
const table=(title,o)=>`<table><tr><th>${title}</th><th>Salah</th></tr>`+Object.entries(o).sort((x,y)=>y[1]-x[1]).map(([x,n])=>`<tr><td>${E(x)}</td><td>${n}</td></tr>`).join("")+"</table><br>";
const draw=()=>{ef={k:k.value,p:p.value};const r=errorLog(st,ef.k,ef.p?today(-27):"");out.innerHTML=r.total?table("Penyebab",r.cause)+table("Jenis soal",r.type):'<p class="m">Tidak ada jawaban salah pada saringan ini.</p>'};
k.onchange=p.onchange=draw;draw();c.append(H("h3","","Log kesalahan (dari tab Tes)"),k," ",p,out)}
function bk(c){const d=H("div","card",'<h3>Cadangan data</h3><p class="m">Unduh berkas cadangan atau salin kodenya, lalu simpan di tempat pribadi. Impor menggabungkan dengan data di perangkat ini, tidak menimpanya.</p>'),t=H("textarea"),file=inp("file",""),ms=H("p","m","");t.style.minHeight="90px";t.placeholder="Tempel kode cadangan di sini";t.setAttribute("aria-label","Kode cadangan");file.accept=".json,application/json";
const load=txt=>{let o;try{o=JSON.parse(txt)}catch(e){}if(!isBackup(o)){ms.textContent="Kode atau berkas tidak valid.";return}st=merge(st,o);sv();ms.textContent="Data digabungkan. Halaman dimuat ulang.";setTimeout(()=>location.reload(),1200)};
file.onchange=()=>file.files[0]&&file.files[0].text().then(load);
const down=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:"application/json"})),x=H("a");x.href=u;x.download="ielts-cadangan-"+today()+".json";document.body.append(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),1e4)};
const copy=()=>{t.value=JSON.stringify(st);t.select();const ok=()=>ms.textContent="Kode disalin.",no=()=>ms.textContent="Kode sudah terpilih; salin manual dengan Ctrl+C atau tahan lalu pilih Salin.";if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(ok,no);else no()};
d.append(btn("Unduh berkas",down),btn("Salin kode",copy,"btn g"),field("Impor dari berkas",file),t,btn("Impor dari kode",()=>load(t.value),"btn g"),ms);c.append(d)}
let vq="",vcur=null;
function rv(){const c=$("#vc");c.innerHTML="";const v=st.v=st.v||[];
const f=H("div","card","<h3>Tambah kata baru</h3>");
const mk=ph=>{const i=H("input");i.type="text";i.placeholder=ph;i.setAttribute("aria-label",ph);i.style.cssText="width:100%;margin:3px 0";return i};
const a=mk("Kata atau frasa (Inggris)"),m=mk("Arti (Indonesia)"),e=mk("Contoh kalimat (opsional)");
const b=H("button","btn","Simpan kata");b.onclick=()=>{const w=a.value.trim(),mm=m.value.trim();if(!w||!mm)return;v.unshift({w:w,m:mm,e:e.value.trim(),d:0});sv();rv()};
f.append(a,m,e,b);c.append(f);
const left=v.filter(x=>!x.d),fc=H("div","card",`<h3>Kartu acak</h3><p class="m">${left.length} kata belum hafal.</p>`),face=H("p","big",vcur?E(vcur.w):""),nb=H("button","btn g","Kartu berikutnya"),fl=H("button","btn g","Balik kartu");let sh=0;
nb.onclick=()=>{if(left.length){vcur=left[Math.floor(Math.random()*left.length)];sh=0;face.textContent=vcur.w}};fl.onclick=()=>{if(vcur){sh=!sh;face.textContent=sh?vcur.m:vcur.w}};
fc.append(face,nb,fl);c.append(fc);
const q=H("input");q.type="text";q.placeholder="Cari kata";q.setAttribute("aria-label","Cari kata");q.value=vq;const ls=H("div");
const rl=()=>{ls.innerHTML="";v.forEach((x,i)=>{if(vq&&!(x.w+" "+x.m).toLowerCase().includes(vq))return;const r=H("div","row"+(x.d?" d":"")),k=document.createElement("input");k.type="checkbox";k.checked=!!x.d;k.setAttribute("aria-label","Sudah hafal");k.onchange=()=>{x.d=k.checked?1:0;sv();rv()};const t=H("label","",`<b>${E(x.w)}</b>: ${E(x.m)}${x.e?`<br><i class="m">${E(x.e)}</i>`:""}`),dl=H("button","btn g","Hapus");dl.onclick=()=>{v.splice(i,1);sv();rv()};r.append(k,t,dl);ls.append(r)})};
q.oninput=()=>{vq=q.value.toLowerCase();rl()};rl();c.append(H("h3","",`Daftar kata (${v.length})`),q,ls)}
rp();const run=Object.values(st.a||{}).find(a=>!a.del&&a.start&&!a.end);if(run){sid=run.id;show("tes")}else show("info");
