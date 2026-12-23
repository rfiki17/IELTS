// Jalankan: node --test tests/
const test=require("node:test"),assert=require("node:assert");
const L=require("../js/logic.js");

test("kunci ditempel, nomor di depan dibuang, angka tetap utuh",()=>{
  assert.deepStrictEqual(L.parseKey("1. B\n2) not given\n1950\n3.5\n\n"),["B","not given","1950","3.5"]);
});

test("penilaian: huruf besar, tanda baca, alternatif, singkatan, koreksi manual",()=>{
  const a={ans:[" Water  Charges. ","catalog","ng","","x"],key:["water charges","catalogue|catalog","NOT GIVEN","","y"],over:{}};
  assert.strictEqual(L.score(a),3);
  a.over={0:false,4:true};
  assert.strictEqual(L.score(a),3);
});

test("band mengikuti tabel Listening dan Reading",()=>{
  assert.strictEqual(L.band(32,"l"),7.5);
  assert.strictEqual(L.band(32,"r"),7);
  assert.strictEqual(L.band(0,"r"),3.5);
});

test("jenis soal per rentang",()=>{
  const t="1-6: T/F/NG\n7 isian\n8–10 pilihan ganda";
  assert.strictEqual(L.typeOf(t,3),"T/F/NG");
  assert.strictEqual(L.typeOf(t,7),"isian");
  assert.strictEqual(L.typeOf(t,9),"pilihan ganda");
  assert.strictEqual(L.typeOf(t,11),"");
});

test("set pendek adalah drill",()=>{
  assert.ok(L.isDrill({k:"r",m:10}));
  assert.ok(!L.isDrill({k:"r",m:40}));
  assert.ok(!L.isDrill({k:"w"}));
});

test("impor menggabungkan, tidak menimpa",()=>{
  const local={c:{x:true},s:{t:"draf lokal"},h:[{d:"2027-01-02",b:6}],v:[{w:"a",m:"satu"}],a:{p:{u:5,name:"baru"}}};
  const file={c:{x:false,y:true},s:{t:"draf lama",u:"lain"},h:[{d:"2027-01-02",b:6},{d:"2027-01-01",b:5}],v:[{w:"A",m:"satu"},{w:"b",m:"dua"}],a:{p:{u:3,name:"lama"},q:{u:1,name:"q"}}};
  const o=L.merge(local,file);
  assert.deepStrictEqual(o.c,{x:true,y:true});
  assert.deepStrictEqual(o.s,{t:"draf lokal",u:"lain"});
  assert.deepStrictEqual(o.h.map(e=>e.d),["2027-01-01","2027-01-02"]);
  assert.strictEqual(o.v.length,2);
  assert.strictEqual(o.a.p.name,"baru");
  assert.strictEqual(o.a.q.name,"q");
});

test("menolak berkas yang bukan cadangan",()=>{
  for(const bad of [null,[],"x",{},{h:"bukan daftar"}])assert.ok(!L.isBackup(bad));
  assert.ok(L.isBackup({c:{}}));
});

test("angka desimal tidak disamakan dengan angka bulat",()=>{
  assert.notStrictEqual(L.nm("3.5"),L.nm("35"));
  assert.strictEqual(L.nm("Water."),"water");
});

test("kunci bernomor tanpa titik, tanpa memotong jawaban berangka",()=>{
  assert.deepStrictEqual(L.parseKey("1 B\n2 15 minutes"),["B","15 minutes"]);
  assert.deepStrictEqual(L.parseKey("15 minutes\n20 000"),["15 minutes","20 000"]);
});

test("impor di perangkat kosong tidak membuang percobaan kembar",()=>{
  const e={d:"2027-01-01",b:6};
  assert.strictEqual(L.merge({},{h:[e,e]}).h.length,2);
});

test("label minggu 10 ke atas",()=>{
  assert.strictEqual(L.setLabel("10A"),"Minggu 10 Sesi A");
  assert.strictEqual(L.setLabel("1B"),"Minggu 1 Sesi B");
});

test("riwayat: drill ditandai, band sesi hanya untuk 40 soal, yang dihapus hilang",()=>{
  const sheet=(n,x)=>({k:"r",d:"2027-01-02",n,key:Array(n).fill("a"),ans:Array(n).fill("a"),...x});
  const list=L.entries({h:[{d:"2027-01-01",k:"l",w:"10B",n:8,m:10,b:7}],a:{x:sheet(40),y:sheet(13),z:{del:1},w:{k:"w",d:"2027-01-03",b:6.5,name:"Task 2"}}});
  assert.deepStrictEqual(list.map(e=>[e.k,e.drill||false,e.b]),[["l",true,7],["r",false,9],["r",true,null],["w",false,6.5]]);
});

test("log kesalahan disaring per keterampilan dan tanggal",()=>{
  const a={k:"r",d:"2027-01-10",n:3,key:["a","b","c"],ans:["a","x","x"],cause:{1:"ceroboh"},types:"1-2 isian"};
  const st={a:{p:a,q:{...a,k:"l",d:"2026-01-01"}}};
  assert.deepStrictEqual(L.errorLog(st,"r","2027-01-01"),{total:2,cause:{ceroboh:1,"belum diberi penyebab":1},type:{isian:1,"tanpa jenis":1}});
  assert.strictEqual(L.errorLog(st,"","").total,4);
});

test("band Writing dan Speaking dibulatkan ke bawah",()=>{
  assert.strictEqual(L.wsBand([6,6,7,7]),6.5);
  assert.strictEqual(L.wsBand([6,6,6,7]),6);
});
