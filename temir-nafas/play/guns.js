// Qurollar: ro'yxat, modellarni yuklash, yig'ish
/* s: tur (main, pist, kn), g: model fayli, hc: qo'l harakati (ar, sr, sg, pi), rs/fs: orqa va old nishon [y,z], ad: ko'zdan orqa nishongacha, av: nishonga olgandagi ko'rish burchagi,
 fo: chap qo'l siljishi, l: uchinchi shaxsda chap qo'l [y,z], st: qo'ndoq [y,z], ej: gilza teshigi [x,y,z], re: bo'sh magazinda "T" zatvor tutqichi yoki "E" dasta tortiladi, cal: gilza turi */
const WP={
 m4:{n:"M4A4",s:"main",cl:"ar",hc:"ar",g:"rifle",dmg:13,rate:.09,mag:30,rel:2.05,rle:2.3,re:"T",spr:1,rec:.95,fov:46,snd:"gun",rs:[.0377,.045],fs:[.0302,-.328],ad:.18,av:34,fo:[0,.004,-.075],l:[-.066,-.25],st:[-.075,.30],ej:[.026,-.028,-.055],cal:556,d:"Aniq va barqaror avtomat, tepkisi yumshoq"},
 m4s:{n:"M4A4 glushitel",s:"main",cl:"ar",hc:"ar",g:"rifle",sup:[.175,.0185],dmg:12.4,rate:.1,mag:25,rel:2.05,rle:2.3,re:"T",spr:.8,rec:.72,fov:44,snd:"gunS",qt:1,rs:[.0377,.045],fs:[.0302,-.328],ad:.18,av:34,fo:[0,.004,-.075],l:[-.066,-.25],st:[-.075,.30],ej:[.026,-.028,-.055],cal:556,d:"Ovozi past, olovi ko‘rinmaydi, tepki kam"},
 ak:{n:"AK-47",s:"main",cl:"ar",hc:"ar",g:"ak",dmg:16.5,rate:.1,mag:30,rel:2.1,rle:2.75,re:"E",spr:1.2,rec:1.35,fov:48,snd:"ak",rs:[-.0045,-.21],fs:[-.0012,-.516],ad:.38,av:33,fo:[0,.004,-.075],l:[-.084,-.25],st:[-.10,.31],ej:[.024,-.035,-.06],cal:762,d:"Kuchli zarba, tepkisi katta"},
 galil:{n:"Galil",s:"main",cl:"ar",hc:"ar",g:"galil",dmg:13,rate:.088,mag:35,rel:2.2,rle:2.85,re:"E",spr:1.15,rec:1.05,fov:48,snd:"galil",rs:[.0161,.040],fs:[.019,-.418],ad:.13,av:34,fo:[0,.002,-.075],l:[-.075,-.24],st:[-.085,.34],ej:[.024,-.03,-.06],cal:556,d:"35 o‘qli magazin, arzon va ishonchli"},
 hk:{n:"HK416",s:"main",cl:"ar",hc:"ar",g:"hk",dmg:14.2,rate:.077,mag:30,rel:2.1,rle:2.35,re:"T",spr:.95,rec:1.08,fov:46,snd:"hk",rs:[.0331,.03],fs:[.038,-.385],ad:.135,av:34,fo:[0,.002,-.08],l:[-.068,-.25],st:[-.08,.33],ej:[.026,-.03,-.05],cal:556,d:"Maxsus kuchlar avtomati, juda aniq"},
 famas:{n:"FAMAS",s:"main",cl:"ar",hc:"ar",g:"famas",dmg:12.8,rate:.066,mag:25,rel:2.2,rle:2.8,re:"E",nr:1,spr:1.05,rec:.98,fov:48,snd:"famas",rs:[.060,.08],fs:[.0558,-.15],ad:.15,av:36,fo:[0,.0,-.02],l:[-.082,-.18],st:[-.08,.37],ej:[.036,-.04,.10],cal:556,d:"Magazini orqada, juda tez otadi"},
 awm:{n:"AWM",s:"main",cl:"sr",hc:"sr",g:"awm",ln:[[.0215,.0617,.0162],[.0254,-.2377,.0245]],dmg:104,rate:1.45,mag:5,rel:2.6,spr:.1,hip:4.2,rec:6,fov:13,snd:"awm",scope:1,bolt:1,by:-.033,rs:[.034,.15],fs:[.034,-.18],fo:[0,-.012,-.02],l:[-.10,-.25],st:[-.10,.31],ej:[.02,-.03,-.06],cal:338,d:"Bitta o‘q yetadi, sekin va og‘ir"},
 vss:{n:"SVD",s:"main",cl:"sr",hc:"ar",g:"svd",ln:[[.0318,.0826,.0160],[.0292,-.2266,.0143]],dmg:46,rate:.30,mag:10,rel:2.3,rle:2.6,re:"T",spr:.2,hip:3,rec:3.1,fov:17,snd:"svd",scope:1,rs:[.034,.11],fs:[.034,-.15],fo:[0,-.004,-.13],l:[-.078,-.32],st:[-.085,.30],ej:[.022,-.03,-.13],cal:762,d:"O‘zi o‘qlanadigan snayper miltig‘i"},
 sniper:{n:"Mosin",s:"main",cl:"sr",hc:"sr",g:"sniper",ln:[[.0043,-.0222,.0078],[.0043,-.1307,.0092]],old:1,dmg:84,rate:1.35,mag:5,rel:2.7,spr:.15,hip:4,rec:5.2,fov:19,snd:"snip",scope:1,bolt:1,by:-.0415,strip:1,rs:[-.008,-.02],fs:[-.008,-.13],fo:[0,.028,-.10],l:[-.05,-.29],st:[-.1,.35],ej:[.02,-.03,-.06],cal:762,d:"Eski, lekin aniq miltiq"},
 shotgun:{n:"Pompali miltiq",s:"main",cl:"sg",hc:"sg",g:"shotgun",dmg:9,pel:9,rate:.85,mag:8,rel:2,shl:1,spr:3.6,rec:4,fov:54,snd:"shot",pump:1,rs:[.008,.05],fs:[-.0132,-.59],ra:-.032,ad:.20,av:38,fo:[0,-.004,.0],ro:[0,-.012,.0],l:[-.094,-.34],st:[-.13,.33],ej:[.014,-.04,-.115],cal:12,d:"Yaqin masofada eng xavflisi"},
 mp5:{n:"MP5",s:"main",cl:"smg",hc:"ar",g:"mp5",dmg:11.5,rate:.075,mag:30,rel:2,rle:2.6,re:"E",nr:1,spr:1,rec:.66,fov:50,snd:"mp5",rs:[.049,.057],fs:[.041,-.277],ad:.14,av:35,fo:[0,.0,-.055],l:[-.062,-.22],st:[-.075,.32],ej:[.024,-.02,-.06],cal:9,d:"Yengil, tepkisi kichik, yurib ham aniq otadi"},
 p90:{n:"P90",s:"main",cl:"smg",hc:"ar",g:"p90",dmg:9.6,rate:.067,mag:50,rel:2.3,rle:2.9,re:"E",nr:1,top:1,spr:1.3,rec:.55,fov:52,snd:"p90",rs:[.0305,.025],fs:[.0305,-.089],ad:.18,av:38,fo:[.012,-.018,.055],l:[-.135,-.068],lv:1,gb:.036,st:[-.1,.30],ej:[0,-.16,.12],cal:57,d:"50 o‘qli magazin, to‘xtovsiz otadi"},
 usp:{n:"USP",s:"pist",cl:"pi",hc:"pi",g:"usp",sup:[.165,.0155],dmg:13.5,rate:.17,mag:12,rel:1.75,spr:.8,rec:.9,fov:54,snd:"uspS",qt:1,rs:[-.0355,.075],fs:[-.0315,-.081],ej:[.014,-.045,-.01],cal:45,d:"Glushitelli, aniq to‘pponcha"},
 glock:{n:"Glock",s:"pist",cl:"pi",hc:"pi",g:"glock",dmg:10.5,rate:.12,mag:20,rel:1.7,spr:1.2,rec:.8,fov:56,snd:"pist",rs:[-.0395,.073],fs:[-.0392,-.091],ej:[.014,-.05,-.01],cal:9,d:"20 o‘qli, tez otadi"},
 p250:{n:"P250",s:"pist",cl:"pi",hc:"pi",g:"p250",dmg:15,rate:.16,mag:13,rel:1.75,spr:1.05,rec:1.15,fov:56,snd:"pist",rs:[-.0415,.07],fs:[-.041,-.08],ej:[.014,-.05,-.01],cal:9,d:"Arzon va kuchli"},
 five:{n:"Five-SeveN",s:"pist",cl:"pi",hc:"pi",g:"five",dmg:13.5,rate:.145,mag:20,rel:1.75,spr:.95,rec:.85,fov:56,snd:"pist2",rs:[-.0405,.066],fs:[-.0405,-.12],ej:[.014,-.05,-.01],cal:57,d:"Zirhni teshadi, 20 o‘q"},
 m92:{n:"Beretta 92",s:"pist",cl:"pi",hc:"pi",g:"m92",ev:.6,mb:[.0195,.092,.034,.062,-.166,.33],dmg:12.5,rate:.14,mag:15,rel:1.7,spr:1,rec:.85,fov:56,snd:"pist",rs:[-.0375,.061],fs:[-.0345,-.10],ej:[.014,-.05,-.01],cal:9,d:"Mashhur armiya to‘pponchasi, 15 o‘q"},
 tec:{n:"Tec-9",s:"pist",cl:"pi",hc:"pi",g:"tec",dmg:12.5,rate:.115,mag:18,rel:1.85,spr:1.35,rec:.9,fov:56,snd:"tec",rs:[-.028,.09],fs:[-.0255,-.17],ej:[.02,-.04,-.03],cal:9,d:"Yugurib otish uchun"},
 deagle:{n:"Desert Eagle",s:"pist",cl:"pi",hc:"pi",g:"deagle",ev:.5,dmg:33,rate:.27,mag:7,rel:1.9,spr:.9,rec:3,fov:52,snd:"deag",rs:[-.0305,.064],fs:[-.0285,-.15],ej:[.016,-.04,-.02],cal:50,d:"Boshga bitta o‘q yetadi"},
 yarim:{n:"Yarimoy",s:"kn",cl:"kn",g:"yarim",kn:1,dmg:42,rate:.42,rch:2.7,d:"Tig‘lari aylanadigan yorug‘ o‘roq"},
 burgut:{n:"Burgut",s:"kn",cl:"kn",g:"burgut",kn:1,dmg:36,rate:.33,rch:2.2,d:"Tirnoq pichoq, barmoqda aylanadi"},
 bori:{n:"Bo‘ri",s:"kn",cl:"kn",g:"bori",kn:1,dmg:40,rate:.4,rch:2.35,d:"Og‘ir jangovar pichoq"},
 chust:{n:"Chust pichog‘i",s:"kn",cl:"kn",g:"chust",kn:1,dmg:38,rate:.36,rch:2.35,d:"Suyak dastali, naqshli o‘zbek pichog‘i"}};
for(const k in WP){const w=WP[k];if(w.kn)Object.assign(w,{mag:1,rel:1,spr:0,rec:0,fov:66,snd:"swing"})}
const MAINS=Object.keys(WP).filter(k=>WP[k].s=="main"),PISTS=Object.keys(WP).filter(k=>WP[k].s=="pist"),KNIVES=Object.keys(WP).filter(k=>WP[k].s=="kn");
const loadout=()=>{const l=SV.lo||{};return[WP[l.m]&&WP[l.m].s=="main"?l.m:"m4",WP[l.p]&&WP[l.p].s=="pist"?l.p:"usp",WP[l.k]&&WP[l.k].kn?l.k:"yarim"]};
const GM={};
// yengil nusxa (botlar, yerdagi qurollar): bitta mesh, 512 rasm
const gmOf=id=>GM[id]||(GM[id]={});
function needLite(k){const w=WP[k],id=w.g,q=gmOf(id);if(w.kn)return needGun(k);return q.pl||(q.pl=loadJS("m/g_"+id+"_l.js").then(()=>{q.lod=unp(MESH[id+"_l"].lod);delete MESH[id+"_l"];tipOf(q,q.lod);q.matL=pbrMat("m/g_"+id,"m/g_"+id,0,1,"0");q.okL=1;return q.matL.ready}))}
// to'liq model: qismlar alohida; kompyuterda 2048, telefonda 1024 rasm
function needGun(k){const w=WP[k],id=w.g,q=gmOf(id);if(q.p)return q.p;return q.p=loadJS("m/g_"+id+".js").then(()=>{const d=MESH[id];q.parts={};for(const n in d)q.parts[n]=unp(d[n]);delete MESH[id];delete LJS["m/g_"+id+".js"];q.mat=pbrMat("m/g_"+id,"m/g_"+id,0,1,w.kn||!TOUCH?"":"1");if(w.ev)q.mat.envMapIntensity=w.ev;if(id=="yarim")q.glow=new T.MeshBasicMaterial({color:new T.Color(2.6,3.1,5.2),fog:false,toneMapped:true});
  if(!w.kn)tipOf(q,q.parts.body);if(w.kn){q.matL=q.mat;q.okL=1;q.mz=q.parts[Object.keys(q.parts)[0]].boundingBox.min.z;q.my=0}q.ok=1;return q.mat.ready})}
// stvol uchi
function tipOf(q,g){const P=g.attributes.position;let lo=1e9,y=0,c=0;for(let i=0;i<P.count;i++)lo=min(lo,P.getZ(i));for(let i=0;i<P.count;i++)if(P.getZ(i)<lo+.012&&abs(P.getX(i))<.02){y+=P.getY(i);c++}if(q.mz==null){q.mz=lo;q.my=c?y/c:-.03}}
// glushitel: ariqchali quvur
const SUPM=new T.MeshStandardMaterial({color:"#1b1c1e",roughness:.52,metalness:.72,envMapIntensity:.9}),SUPG={};
function supGeo(l,r){const k=l+"_"+r;if(SUPG[k])return SUPG[k];const P=[[0,.006],[0,r*.86],[.003,r*.95],[.02,r*.95],[.021,r*.87],[.024,r*.87],[.025,r],[l*.30,r],[l*.305,r*.95],[l*.32,r*.95],[l*.325,r],[l-.026,r],[l-.025,r*.94],[l-.021,r*.94],[l-.020,r],[l-.003,r],[l,r*.93],[l,.0062],[l-.03,.006]].map(p=>new T.Vector2(p[1],p[0])),g=new T.LatheGeometry(P,TOUCH?20:32);g.rotateX(-PI/2);g.computeVertexNormals();return SUPG[k]=g}
// durbin oynalari
const LNG=[24,40].map(n=>new T.CircleGeometry(1,n)),LNM=["#0d1116","#150f1c"].map(c=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:.05,envMapIntensity:.9}));
// qurolni yig'ish; lite: botlar uchun bitta yengil mesh
function gunObj(k,lite){const w=WP[k],q=gmOf(w.g),o=new T.Group;o.k=k;const L=lite&&q.okL&&q.lod;if(!L&&!q.ok)return o;const add=(g,m,n)=>{const e=new T.Mesh(g,m);e.castShadow=true;e.receiveShadow=true;o.add(e);if(n)o[n]=e;return e};
 if(w.sup)add(supGeo(...w.sup),SUPM).position.set(0,q.my,q.mz+.012);if(L){add(q.lod,q.matL);return o}for(const n in q.parts)if(n!="glow"&&n!="blade")add(q.parts[n],q.mat,n=="mag"?"mg":n);
 if(w.ln)w.ln.forEach(([y,z,r],i)=>{const e=add(LNG[TOUCH?0:1],LNM[i]);e.scale.setScalar(r);e.position.set(0,y,z);if(i)e.rotation.y=PI});
 if(w.mb&&o.mg){const b=w.mb,g=GC["mb"+k]||(GC["mb"+k]=(()=>{const g=new T.BoxGeometry(b[0],b[1],b[2]),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)+b[1]/2;a.setXYZ(i,a.getX(i),b[4]+y,a.getZ(i)+b[3]-y*b[5])}g.computeVertexNormals();return g})());o.mg.add(new T.Mesh(g,SUPM))}
 if(k=="yarim"){o.bl=[0,1].map(i=>{const h=new T.Group,s=new T.Group;for(const n of["blade","glow"]){const e=new T.Mesh(q.parts[n],n=="glow"?q.glow:q.mat);e.castShadow=n!="glow";s.add(e)}h.add(s);if(i)h.rotation.z=PI;o.add(h);return s})}
 return o}
const muzz=k=>{const w=WP[k],q=gmOf(w.g);return q.mz!=null?[q.my,q.mz-(w.sup?w.sup[0]-.012:0)]:[-.03,-.55]};
// hamma kerakli modellar; "~" bilan boshlangani yengil nusxada
function needAll(guns,men,ui){const L=[...new Set(guns)].map(k=>k[0]=="~"?needLite(k.slice(1)):needGun(k)).concat(men.map(needMan),[needHands().then(()=>armMat(SKINS[SV.char||0]).ready)]);let n=0;return Promise.all(L.map(p=>p.catch(()=>{}).then(()=>{n++;if(ui&&n<L.length)$("lds").textContent="Qurol va askarlar yuklanmoqda "+floor(n/L.length*100)+"%"})))}
// telefonda to'liq modellardan faqat oxirgi beshtasi xotirada
const HIQ=[];function gunHi(k){const id=WP[k].g,i=HIQ.indexOf(id);if(i>=0)HIQ.splice(i,1);HIQ.push(id);if(!TOUCH)return;const keep=new Set((typeof G!="undefined"&&G&&G.ws||[]).map(w=>WP[w].g));while(HIQ.length>5){const j=HIQ.findIndex(x=>!keep.has(x)&&x!=id);if(j<0)break;const o=GM[HIQ.splice(j,1)[0]];if(!o||!o.ok||o.matL===o.mat)continue;for(const t of[o.mat.map,o.mat.normalMap,o.mat.aoMap])t.dispose();o.mat.dispose();for(const n in o.parts)o.parts[n].dispose();o.parts=o.mat=o.p=null;o.ok=0}}
