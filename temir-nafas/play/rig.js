// Haqiqiy modellar: qurollar, askarlar, harakatlar, qo'l egilishi (IK)
const MESH={};
const LJS={},loadJS=s=>LJS[s]||(LJS[s]=new Promise((r,j)=>{const e=document.createElement("script");e.src=s;e.onload=r;e.onerror=()=>{delete LJS[s];j(new Error(s))};document.head.append(e)}));
function unp(d,ox=0,oy=0,oz=0,sx=1){const s=atob(d.b),n=s.length,B=new Uint8Array(n);for(let i=0;i<n;i++)B[i]=s.charCodeAt(i);const b=B.buffer,nv=d.nv,q=new Uint16Array(b,0,nv*3),p=new Float32Array(nv*3),off=[ox,oy,oz];for(let i=0;i<nv*3;i++)p[i]=(q[i]/65535*d.sz[i%3]+d.lo[i%3])*(i%3?1:sx)+off[i%3];
 let o=nv*6;o+=(4-o%4)%4;const uq=new Uint16Array(b,o,nv*2),u=new Float32Array(nv*2);for(let i=0;i<nv*2;i++)u[i]=uq[i]/65535*d.us[i&1]+d.ul[i&1];o+=nv*4;const nm=new Int8Array(b,o,nv*3);o+=nv*3;o+=(4-o%4)%4;const ix=d.w?new Uint32Array(b,o,d.ni):new Uint16Array(b,o,d.ni);
 const g=new T.BufferGeometry;g.setAttribute("position",new T.BufferAttribute(p,3));const ua=new T.BufferAttribute(u,2);g.setAttribute("uv",ua);g.setAttribute("uv2",ua);g.setAttribute("normal",new T.BufferAttribute(nm,3,true));g.setIndex(new T.BufferAttribute(ix,1));
 if(d.so!=null){g.setAttribute("skinIndex",new T.BufferAttribute(new Uint8Array(b,d.so,nv*4),4));g.setAttribute("skinWeight",new T.BufferAttribute(new Uint8Array(b,d.so+nv*4,nv*4),4,true))}g.computeBoundingSphere();g.computeBoundingBox();return g}
// rasm: telefonda kichraytiriladi
function mtex(src,srgb,mx){const t=new T.Texture;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=TOUCH?4:8;if(srgb)t.encoding=T.sRGBEncoding;t.ready=new Promise(r=>{const im=new Image;im.onload=()=>{let q=im;if(mx&&im.width>mx){q=document.createElement("canvas");q.width=mx;q.height=im.height*mx/im.width;const x=q.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,q.width,q.height)}t.image=q;t.needsUpdate=true;r()};im.onerror=()=>r();im.src=src});return t}
function pbrMat(p,a,mx,e=.9){const m=new T.MeshStandardMaterial({map:mtex(p+"d.jpg",1,mx),normalMap:mtex(a+"n.jpg",0,mx),roughness:1,metalness:1,envMapIntensity:e});m.roughnessMap=m.metalnessMap=m.aoMap=mtex(a+"a.jpg",0,mx);m.aoMapIntensity=.9;m.ready=Promise.all([m.map.ready,m.normalMap.ready,m.aoMap.ready]);return m}

/* ---------- qurollar ro'yxati ----------
 s: tur (main, pist, kn), g: model, rs/fs: orqa va old nishon [y,z], l: chap qo'l [y,z], st: qo'ndoq [y,z], ej: gilza chiqish z */
const WP={
 m4:{n:"M4A4",s:"main",cl:"ar",g:"rifle",dmg:13,rate:.09,mag:30,rel:1.5,spr:1,rec:.95,fov:46,snd:"gun",dot:1,ad:.24,rs:[.0475,.03],fs:[.0475,-.3],l:[-.059,-.27],st:[-.055,.29],ej:-.05,d:"Aniq va barqaror avtomat, kollimator nishon"},
 m4s:{n:"M4A4 glushitel",s:"main",cl:"ar",g:"rifle",sup:1,dmg:12.4,rate:.1,mag:25,rel:1.5,spr:.8,rec:.72,fov:44,snd:"gunS",qt:1,dot:1,ad:.24,rs:[.0475,.03],fs:[.0475,-.3],l:[-.059,-.27],st:[-.055,.29],ej:-.05,d:"Ovozi past, olovi ko‘rinmaydi, tepki kam"},
 ak:{n:"AK-47",s:"main",cl:"ar",g:"ak",sx:1.2,dmg:16.5,rate:.1,mag:30,rel:1.6,spr:1.2,rec:1.35,fov:48,snd:"ak",ad:.46,rs:[-.0015,-.17],fs:[-.0025,-.5],l:[-.071,-.26],st:[-.085,.32],ej:-.05,d:"Kuchli zarba, tepkisi katta"},
 galil:{n:"Galil",s:"main",cl:"ar",g:"galil",o:1,dmg:13,rate:.088,mag:35,rel:1.7,spr:1.15,rec:1.05,fov:48,snd:"galil",ad:.15,rs:[-.011,.139],fs:[.012,-.329],l:[-.079,-.18],st:[-.1,.4],ej:-.03,d:"35 o‘qli magazin, arzon va ishonchli"},
 awm:{n:"AWM",s:"main",cl:"sr",g:"awm",o:1,dmg:104,rate:1.35,mag:5,rel:2.3,spr:.1,hip:4.2,rec:6,fov:13,snd:"awm",scope:1,bolt:1,rs:[.024,.13],fs:[.024,-.18],l:[-.1,-.2],st:[-.1,.395],ej:-.05,d:"Bitta o‘q yetadi, sekin va og‘ir"},
 vss:{n:"VSS",s:"main",cl:"ar",g:"vss",o:1,dmg:24,rate:.15,mag:20,rel:1.7,spr:.45,hip:1.6,rec:1.1,fov:22,snd:"vss",scope:1,qt:1,rs:[.02,.15],fs:[.02,-.17],l:[-.077,-.21],st:[-.08,.36],ej:-.04,d:"Jimjit snayper avtomat"},
 sniper:{n:"Mosin",s:"main",cl:"sr",g:"sniper",dmg:84,rate:1.2,mag:5,rel:2.1,spr:.15,hip:4,rec:5.2,fov:19,snd:"snip",scope:1,bolt:1,rs:[-.008,-.02],fs:[-.008,-.13],l:[-.05,-.29],st:[-.1,.35],ej:-.04,d:"Eski, lekin aniq miltiq"},
 shotgun:{n:"Drobovik",s:"main",cl:"sg",g:"shotgun",dmg:9,pel:9,rate:.78,mag:8,rel:2,spr:3.6,rec:4,fov:54,snd:"shot",pump:1,ad:.22,rs:[-.004,.0],fs:[-.006,-.8],l:[-.094,-.33],st:[-.12,.375],ej:-.05,d:"Yaqin masofada eng xavflisi"},
 smg:{n:"MAC-10",s:"main",cl:"smg",g:"smg",dmg:9.5,rate:.058,mag:32,rel:1.2,spr:1.6,rec:.75,fov:54,snd:"smg",dot:1,rs:[.027,.02],fs:[.027,-.3],l:[-.072,-.2],hd:1,ej:-.02,d:"Juda tez otadi, yugurishga yengil"},
 mp5:{n:"MP5",s:"main",cl:"smg",g:"mp5",o:1,ad:.13,dmg:11.5,rate:.076,mag:30,rel:1.35,spr:1,rec:.66,fov:50,snd:"mp5",rs:[-.010,.127],fs:[-.0088,-.264],l:[-.084,-.175],st:[-.106,.4],ej:-.04,d:"Yengil, tepkisi kichik, yurib ham aniq otadi"},
 aug:{n:"AUG",s:"main",cl:"ar",g:"aug",o:1,dmg:13.8,rate:.092,mag:30,rel:1.75,spr:.85,hip:1.2,rec:.92,fov:32,snd:"aug",scope:1,rs:[.020,.107],fs:[.020,-.08],l:[-.115,-.149],lv:1,gb:.036,st:[-.1,.4],ej:.135,d:"Magazini orqada, optik nishonli avtomat"},
 p90:{n:"P90",s:"main",cl:"smg",g:"p90",o:1,dmg:9.6,rate:.064,mag:50,rel:1.85,spr:1.3,rec:.55,fov:52,snd:"p90",dot:1,ad:.2,rs:[.036,.054],fs:[.036,-.03],l:[-.128,-.062],lv:1,gb:.036,md:[-.30,.07,.22],st:[-.1,.36],ej:.18,d:"50 o‘qli magazin, to‘xtovsiz otadi"},
 usp:{n:"USP",s:"pist",cl:"pi",g:"usp",o:1,dmg:13.5,rate:.17,mag:12,rel:1.15,spr:.8,rec:.9,fov:54,snd:"uspS",qt:1,rs:[-.038,.085],fs:[-.037,-.09],d:"Glushitelli, aniq to‘pponcha"},
 glock:{n:"Glock",s:"pist",cl:"pi",g:"glock",o:1,sx:1.42,dmg:10.5,rate:.12,mag:20,rel:1.1,spr:1.2,rec:.8,fov:56,snd:"pist",rs:[-.0515,.07],fs:[-.0515,-.09],d:"20 o‘qli, tez otadi"},
 p250:{n:"P250",s:"pist",cl:"pi",g:"p250",o:1,dmg:15,rate:.16,mag:13,rel:1.1,spr:1.05,rec:1.15,fov:56,snd:"pist",rs:[-.0365,.065],fs:[-.0355,-.092],d:"Arzon va kuchli"},
 five:{n:"Five-SeveN",s:"pist",cl:"pi",g:"five",o:1,dmg:13.5,rate:.145,mag:20,rel:1.1,spr:.95,rec:.85,fov:56,snd:"pist2",rs:[-.0395,.059],fs:[-.0385,-.119],d:"Zirhni teshadi, 20 o‘q"},
 tec:{n:"Tec-9",s:"pist",cl:"pi",g:"tec",o:1,dmg:12.5,rate:.115,mag:18,rel:1.25,spr:1.35,rec:.9,fov:56,snd:"tec",rs:[-.032,.095],fs:[-.026,-.172],d:"Yugurib otish uchun"},
 deagle:{n:"Desert Eagle",s:"pist",cl:"pi",g:"deagle",o:1,dmg:33,rate:.27,mag:7,rel:1.35,spr:.9,rec:3,fov:52,snd:"deag",rs:[-.0255,.083],fs:[-.0245,-.161],d:"Boshga bitta o‘q yetadi"},
 yarim:{n:"Yarimoy",s:"kn",cl:"kn",g:"yarim",kn:1,dmg:42,rate:.42,rch:2.7,d:"Tig‘lari aylanadigan yorug‘ o‘roq"},
 burgut:{n:"Burgut",s:"kn",cl:"kn",g:"burgut",kn:1,dmg:36,rate:.33,rch:2.2,d:"Tirnoq pichoq, barmoqda aylanadi"},
 bori:{n:"Bo‘ri",s:"kn",cl:"kn",g:"bori",kn:1,dmg:40,rate:.4,rch:2.35,d:"Og‘ir jangovar pichoq"},
 chust:{n:"Chust pichog‘i",s:"kn",cl:"kn",g:"chust",kn:1,dmg:38,rate:.36,rch:2.35,d:"Suyak dastali, naqshli o‘zbek pichog‘i"}};
for(const k in WP){const w=WP[k];if(w.kn)Object.assign(w,{mag:1,rel:1,spr:0,rec:0,fov:66,snd:"swing"})}
const MAINS=Object.keys(WP).filter(k=>WP[k].s=="main"),PISTS=Object.keys(WP).filter(k=>WP[k].s=="pist"),KNIVES=Object.keys(WP).filter(k=>WP[k].s=="kn");
const loadout=()=>{const l=SV.lo||{};return[WP[l.m]&&WP[l.m].s=="main"?l.m:"m4",WP[l.p]&&WP[l.p].s=="pist"?l.p:"usp",WP[l.k]&&WP[l.k].kn?l.k:"yarim"]};
const GM={};
// qurol modelini yuklash: qismlar, bitta umumiy geometriya va yengil nusxa
function needGun(k){const w=WP[k],id=w.g;if(GM[id])return GM[id].p;const G0=GM[id]={};return G0.p=loadJS("m/g_"+id+".js").then(()=>{const d=MESH[id],o=w.o?[0,-.092,.005]:[0,0,0];G0.parts={};for(const n in d){const g=unp(d[n],...o,w.sx||1);if(n=="lod")G0.lod=g;else G0.parts[n]=g}delete MESH[id];
  G0.mat=pbrMat("m/g_"+id,"m/g_"+id,TOUCH?512:0,1);if(id=="yarim")G0.glow=new T.MeshBasicMaterial({color:new T.Color(2.6,3.1,5.2),fog:false,toneMapped:true});G0.mat.normalScale.set(1,1);
  if(id=="rifle"){const c=new T.CylinderGeometry(.0165,.0165,.17,TOUCH?16:28,1).toNonIndexed();c.rotateX(PI/2);c.translate(0,-.028,-.60);G0.sup=c;G0.supM=new T.MeshStandardMaterial({color:"#1a1b1d",roughness:.55,metalness:.6,envMapIntensity:.8})}
  let lo=1e9;for(const n in G0.parts)lo=min(lo,G0.parts[n].boundingBox.min.z);G0.mz=lo;const P=(G0.parts.sup||G0.parts.body).attributes.position;let y=0,c=0;for(let i=0;i<P.count;i++)if(P.getZ(i)<lo+.02){y+=P.getY(i);c++}G0.my=c?y/c:-.03;G0.ok=1;return G0.mat.ready})}
// qurolni yig'ish; lite: botlar uchun bitta yengil mesh
function gunObj(k,lite){const w=WP[k],q=GM[w.g],o=new T.Group;o.k=k;if(!q||!q.ok)return o;const M=!lite&&q.hi||q.mat;const add=(g,m,n)=>{const e=new T.Mesh(g,m);e.castShadow=true;e.receiveShadow=true;o.add(e);if(n)o[n]=e;return e};
 if(lite){add(q.lod,q.mat);if(w.sup)add(q.sup,q.supM);return o}for(const n in q.parts)if(n!="glow"&&n!="blade")add(q.parts[n],M,n=="mag"?"mg":n);if(w.sup)add(q.sup,q.supM);
 if(k=="yarim"){o.bl=[0,1].map(i=>{const h=new T.Group,s=new T.Group;for(const n of["blade","glow"]){const e=new T.Mesh(q.parts[n],n=="glow"?q.glow:M);e.castShadow=n!="glow";s.add(e)}h.add(s);if(i)h.rotation.z=PI;o.add(h);return s})}
 return o}
const muzz=k=>{const q=GM[WP[k].g];return q&&q.ok?[q.my,WP[k].sup?-.685:q.mz]:[-.03,-.55]};

/* ---------- odamlar ---------- */
const SKINS=[
 {id:"nafas",n:"Nafas",d:"Gazniqob, og‘ir palto",g:"g6",f:"g6"},
 {id:"chol",n:"Cho‘l burguti",d:"Cho‘l kamuflyaji, tungi ko‘rish asbobi",g:"g1"},
 {id:"bars",n:"Qoplon",d:"O‘rmon kiyimi, beret va soqol",g:"g4"},
 {id:"soya",n:"Soya",d:"Qop-qora kiyim, niqob, kaska",g:"g2"},
 {id:"lola",n:"Lola",d:"Shahar kamuflyaji, qizil kepka",g:"g5",k:.95},
 {id:"qorbori",n:"Qor bo‘ri",d:"Oq qish kiyimi, niqob va ko‘zoynak",g:"g2"}];
const TEAMS={foe:[{id:"f1",g:"g3"},{id:"f2",g:"g1"}],ally:[{id:"a1",g:"g1"},{id:"a2",g:"g4"}]};
const HM_={};let ANIM=null;
const BN=["hips","sp1","sp2","chest","neck","head","clL","uaL","faL","twL","haL","clR","uaR","faR","twR","haR","thL","shL","ftL","toL","thR","shR","ftR","toR"],BI={};BN.forEach((b,i)=>BI[b]=i);
const BPAR=[-1,0,1,2,3,4,3,6,7,8,9,3,11,12,13,14,0,16,17,18,0,20,21,22];
function needAnim(){return loadJS("m/anim.js").then(()=>{if(ANIM)return;ANIM={};for(const k in MESH.anim){const a=MESH.anim[k],s=atob(a.q),B=new Uint8Array(s.length);for(let i=0;i<s.length;i++)B[i]=s.charCodeAt(i);const q=new Int16Array(B.buffer),f=new Float32Array(q.length);for(let i=0;i<q.length;i++)f[i]=q[i]/32767;ANIM[k]={t:a.t,n:a.n,h:a.h,q:f}}})}
function needMan(s){return Promise.all([needAnim(),needGeo(s.g),needSkin(s)])}
// qo'lqop bilagi: panja bukilganda manjet bilakda qoladi (vaznlar silliq bo'linadi)
function cuffW(g,J){const p=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(!I)return;for(const s of["L","R"]){const h=BI["ha"+s],t=BI["tw"+s],a=V().fromArray(J,h*3),e=V().fromArray(J,BI["fa"+s]*3),d=a.clone().sub(e).normalize();for(let i=0;i<p.count;i++){const x=p.getX(i)-a.x,y=p.getY(i)-a.y,z=p.getZ(i)-a.z;if(x*x+y*y+z*z>.0225)continue;let w=0,jh=-1,jt=-1,mn=0;for(let k=0;k<4;k++){const q=I.array[i*4+k],v=W.array[i*4+k];if(q==h&&v){w+=v;jh=k}else if(q==t&&v){w+=v;jt=k}if(v<W.array[i*4+mn])mn=k}if(w<8)continue;const u=sst(-.045,.022,x*d.x+y*d.y+z*d.z),wh=Math.round(w*u);if(jh<0){if(wh<2)continue;jh=mn;if(jh==jt)continue}if(jt<0){if(w-wh<2)continue;jt=mn==jh?(jh+1)%4:mn;if(W.array[i*4+jt]>12)continue}for(let k=0;k<4;k++)if(I.array[i*4+k]==h||I.array[i*4+k]==t)W.array[i*4+k]=0;I.array[i*4+jh]=h;W.array[i*4+jh]=wh;I.array[i*4+jt]=t;W.array[i*4+jt]=w-wh}}}
function needGeo(g){const q=HM_[g];if(q)return q.p;const o=HM_[g]={};return o.p=loadJS("m/h_"+g+".js").then(()=>{const d=MESH["h_"+g];o.J=new Float32Array(d.j.flat());o.m=unp(d.m);o.l1=unp(d.l1);o.l2=unp(d.l2);o.arms=unp(d.arms);if(d.hair){o.hair=unp(d.hair)}delete MESH["h_"+g];o.yo=-o.m.boundingBox.min.y;for(const n of["m","l1","l2","hair"])if(o[n])o[n].boundingSphere=new T.Sphere(V(0,.9,0),1.7);o.arms.boundingSphere=new T.Sphere(V(),9);for(const n of["m","l1","l2","arms"])if(o[n])cuffW(o[n],o.J);
  o.inv=[];for(let i=0;i<24;i++)o.inv.push(new T.Matrix4().makeTranslation(-o.J[i*3],-o.J[i*3+1],-o.J[i*3+2]));o.ok=1})}
const SKM={};
function needSkin(s){if(SKM[s.id])return SKM[s.id].ready;const m=SKM[s.id]=pbrMat("m/h_"+s.id,"m/h_"+s.g,TOUCH?1024:2048,.8);m.normalScale.set(1.15,1.15);if(s.hair)m.hair=1;return m.ready}
// hammasini yuklash; ui: foiz ko'rsatiladi
function needAll(guns,men,ui){const L=[...new Set(guns)].map(needGun).concat(men.map(needMan));let n=0;return Promise.all(L.map(p=>p.catch(()=>{}).then(()=>{n++;if(ui&&n<L.length)$("lds").textContent="Qurol va askarlar yuklanmoqda "+floor(n/L.length*100)+"%"})))}
// qo'ldagi qurol uchun tiniqroq rasm (telefonda); faqat oxirgi to'rttasi xotirada
const HIQ=[];function gunHi(k){if(!TOUCH)return;const id=WP[k].g,q=GM[id];const i=HIQ.indexOf(id);if(i>=0)HIQ.splice(i,1);HIQ.push(id);if(!q.hi){const m=pbrMat("m/g_"+id,"m/g_"+id,1024,1);m.ready.then(()=>{q.hi=m;if(GUN.o&&WP[GUN.k].g==id)GUN.o.traverse(e=>{if(e.material===q.mat)e.material=m})})}while(HIQ.length>4){const o=GM[HIQ.shift()];if(o.hi){for(const t of[o.hi.map,o.hi.normalMap,o.hi.aoMap])t.dispose();o.hi.dispose();o.hi=null}}}
// ko'nikma o'zgaruvchilar
const _q1=new T.Quaternion,_q2=new T.Quaternion,_q3=new T.Quaternion,_qg=new T.Quaternion,_v1=V(),_v2=V(),_v3=V(),_v4=V(),_v5=V(),_m1=new T.Matrix4,_m2=new T.Matrix4,XA=V(1,0,0),YA=V(0,1,0),ZA=V(0,0,1);
function basisQ(out,d0,p0,d1,p1){ // d0,p0 juftligini d1,p1 ga buradi
 const f=(m,d,p)=>{_v4.crossVectors(d,p).normalize();_v5.crossVectors(_v4,d).normalize();m.makeBasis(d,_v5,_v4)};f(_m1,d0,p0);f(_m2,d1,p1);_m1.transpose();_m2.multiply(_m1);return out.setFromRotationMatrix(_m2)}
const HF={R:{f:V(-.4348,-.4673,.7698),t:V(.5035,.5826,.6381),s:-1},L:{f:V(.4348,-.4673,.7698),t:V(-.5035,.5826,.6381),s:1}};
// qo'l panjasi yo'nalishi: F barmoqlar tomon, Pm kaft qaragan tomon
function handQ(out,side,F,Pm){const h=HF[side];_v3.crossVectors(Pm,F).multiplyScalar(h.s).normalize();_v2.copy(F);return basisQ(out,h.f,h.t,_v2,_v3)}
// ikki bo'g'inli qo'l: S yelka, W bilak, Qh panja, pole tirsak tomoni; natija B[] ga
const ARM={};
function armInit(J){const k=J;if(ARM.k===k)return;ARM.k=k;for(const s of["L","R"]){const g=n=>V().fromArray(J,BI[n+s]*3),S=g("ua"),E=g("fa"),W=g("ha"),Tw=g("tw");const u=E.clone().sub(S),f=W.clone().sub(E),L=W.clone().sub(S).normalize();const pl=E.clone().sub(S);pl.addScaledVector(L,-pl.dot(L)).normalize();ARM[s]={lu:u.length(),lf:f.length(),du:u.normalize(),df:f.normalize(),pl,tw:Tw.distanceTo(E)}}}
function ikArm(bones,side,S,W,Qh,pole){const a=ARM[side],i=BI["ua"+side],d=_v1.subVectors(W,S);let L=d.length();const mx=(a.lu+a.lf)*.997;if(L>mx){W.copy(S).addScaledVector(d,mx/L);L=mx}d.normalize();const c=clamp((a.lu*a.lu+L*L-a.lf*a.lf)/(2*a.lu*L),-1,1),h=a.lu*sqrt(1-c*c);const p=_p1.copy(pole).addScaledVector(d,-pole.dot(d)).normalize();const E=_p2.copy(S).addScaledVector(d,a.lu*c).addScaledVector(p,h);
 const du=_p3.subVectors(E,S).normalize(),df=_p4.subVectors(W,E).normalize();const ua=bones[i],fa=bones[i+1],tw=bones[i+2],ha=bones[i+3];ua.position.copy(S);basisQ(ua.quaternion,a.du,a.pl,du,p);fa.position.copy(E);basisQ(fa.quaternion,a.df,a.pl,df,p);tw.position.copy(E).addScaledVector(df,a.tw);
 // bilak buralishining yarmi tw suyagiga
 _q1.copy(fa.quaternion).invert().premultiply(Qh);const s=_q1.x*df.x+_q1.y*df.y+_q1.z*df.z,n=Math.hypot(s,_q1.w)||1;let tg=2*atan2(s/n,_q1.w/n);if(tg>PI)tg-=2*PI;if(tg<-PI)tg+=2*PI;_q2.setFromAxisAngle(df,tg*.55);tw.quaternion.copy(fa.quaternion).premultiply(_q2);ha.position.copy(W);ha.quaternion.copy(Qh)}
const _p1=V(),_p2=V(),_p3=V(),_p4=V();
// qurol tutish nuqtalari (qurol fazosida, stvol -z)
const GR={F2:V(0,-.24,-.971),F:V(0,-.36,-.933),P:V(-1,0,0)},GRC=V(.0,-.118,.047);
function gripPts(k,rl){const w=WP[k];const o={R:{c:GRC.clone(),F:GR.F,P:GR.P,a:.078,b:.030}};
 if(w.kn)return o;if(w.s=="pist"||w.hd)o.R.F=GR.F2;if(w.gb)o.R.b=w.gb;if(w.lv)o.L={c:V(0,w.l[0],w.l[1]),F:V(.30,-.20,-.93).normalize(),P:V(.95,.02,.30).normalize(),a:.078,b:.030};else if(w.s=="pist")o.L={c:V(-.026,-.142,.012),F:V(.34,-.30,-.89).normalize(),P:V(.93,.08,.33).normalize(),a:.075,b:.018,pl:1};
 else o.L={c:V(-.002,w.l[0],w.l[1]),F:V(.66,.12,-.74).normalize(),P:V(.34,.93,.12).normalize(),a:.075,b:.024};return o}
const GPT={};const gpt=k=>GPT[k]||(GPT[k]=gripPts(k));
// panja markazidan bilak nuqtasini topish; g: qurol o'rni (p,q)
function handAt(side,pt,gp,gq,W,Q){const F=_p3.copy(pt.F).applyQuaternion(gq),Pm=_p4.copy(pt.P).applyQuaternion(gq);handQ(Q,side,F,Pm);W.copy(pt.c).applyQuaternion(gq).add(gp).addScaledVector(F,-pt.a).addScaledVector(Pm,-pt.b);return W}

const MERCW=["ak","smg","galil"];
const STATM=new T.MeshStandardMaterial({color:"#77806a",roughness:.62,metalness:.75});
function mkMan(s,w="m4",full){const g=new T.Group,o={g,s,full,ph:random()*6,w,die:0,am:0,yw:0,Q:new Float32Array(96),H:V(),k:{},rt:0,ld:-1};o.b=BN.map(()=>{const b=new T.Bone;g.add(b);return b});o.gun=new T.Group;g.add(o.gun);o.gk=w;if(s.k)g.scale.setScalar(s.k);const q=HM_[s.g];if(q&&q.ok&&ANIM)rigMan(o);else needMan(s).then(()=>rigMan(o));return o}
function rigMan(o){if(o.m)return;const q=HM_[o.s.g];if(!q||!q.ok)return;o.q=q;armInit(q.J);o.sk=new T.Skeleton(o.b,q.inv);const m=o.m=new T.SkinnedMesh(q.m,o.s.stat?STATM:SKM[o.s.id]);m.bind(o.sk,new T.Matrix4);m.castShadow=m.receiveShadow=true;o.g.add(m);if(q.hair&&SKM.hair){const h=o.hr=new T.SkinnedMesh(q.hair,SKM.hair);h.bind(o.sk,new T.Matrix4);h.castShadow=true;o.g.add(h)}manGun(o,o.gk);if(o.bv===false){o.bv=undefined;bodyMat(o,false)}animMan(o,.01,0,0,0,"aim")}
function manGun(o,k,full){o.gk=k;const w=WP[k],q=GM[w.g];if(!q||!q.ok){needGun(k).then(()=>{if(o.gk==k)manGun(o,k,full)}).catch(()=>{});return}o.g.remove(o.gun);const n=gunObj(k,!full&&!o.full&&!w.kn);n.position.copy(o.gun.position);n.quaternion.copy(o.gun.quaternion);o.gun=n;o.g.add(n);if(o.bv===false){o.bv=undefined;bodyMat(o,false)}}
const SHM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
function bodyMat(o,vis){if(o.bv===vis)return;o.bv=vis;o.g.traverse(m=>{if(m.isMesh){m.userData.mt=m.userData.mt||m.material;m.material=vis?m.userData.mt:SHM}})}
// klipni o'qish: ph 0..1; og'irlik bilan qo'shiladi
function clipAdd(o,k,ph,w,first){const a=ANIM[k],x=(ph-floor(ph))*(a.n-1),i=min(a.n-2,floor(x)),u=x-i,Q=o.Q,A=a.q,p=i*96,q=p+96;for(let b=0;b<96;b+=4){let x0=A[p+b]*(1-u)+A[q+b]*u,y0=A[p+b+1]*(1-u)+A[q+b+1]*u,z0=A[p+b+2]*(1-u)+A[q+b+2]*u,w0=A[p+b+3]*(1-u)+A[q+b+3]*u,s=w;if(first){Q[b]=x0*s;Q[b+1]=y0*s;Q[b+2]=z0*s;Q[b+3]=w0*s}else{if(Q[b]*x0+Q[b+1]*y0+Q[b+2]*z0+Q[b+3]*w0<0)s=-s;Q[b]+=x0*s;Q[b+1]+=y0*s;Q[b+2]+=z0*s;Q[b+3]+=w0*s}}
 const H=a.h,h=i*3;if(first)o.H.set(0,0,0);for(const[c,n]of[["x",0],["y",1],["z",2]])o.H[c]+=(H[h+n]*(1-u)+H[h+3+n]*u)*w}
const UPW=[0,.16,.36,.62,.8,.92];
function fk(o,skipArms){const J=o.q.J,b=o.b,n=24;for(let i=0;i<n;i++){const p=BPAR[i];if(skipArms&&(i>=7&&i<=10||i>=12&&i<=15))continue;if(p<0){b[i].position.set(J[0]+o.H.x,J[1]+o.H.y+o.q.yo,J[2]+o.H.z);continue}b[i].position.set(J[i*3]-J[p*3],J[i*3+1]-J[p*3+1],J[i*3+2]-J[p*3+2]).applyQuaternion(b[p].quaternion).add(b[p].position)}}
function lodMan(o){const d=o.g.position.distanceTo(cam.position)*(cam.fov/65),w=o.full?0:d<(TOUCH?6:11)?0:d<(TOUCH?20:34)?1:2;if(w!==o.ld){o.ld=w;o.m.geometry=w==0?o.q.m:w==1?o.q.l1:o.q.l2;if(o.hr)o.hr.visible=w<2}}
const _S=V(),_W=V(),_Qh=new T.Quaternion,_gp=V(),_pl=V(),_eu=new T.Euler;
// v tezlik, rel yurish yo'nalishi (tanaga nisbatan), pit nishon balandligi
function animMan(o,dt,v,rel,pit,st,kick=0){if(!o.m){return}lodMan(o);const b=o.b,back=abs(rel)>1.9,r=v>.35?(back?rel-Math.sign(rel)*PI:rel):0;o.yw=damp(o.yw,clamp(r,-1.1,1.1),9,dt);const duck=st=="slide"||st=="crouch"?1:0,air=st=="air"||st=="chute"?1:0;o.dk=damp(o.dk||0,duck,11,dt);o.ar=damp(o.ar||0,air,8,dt);o.vv=damp(o.vv||0,v,10,dt);
 // qadam aralashmasi: turish, yurish, yugurish
 const V0=o.vv,wi=clamp(1-V0/.9,0,1),ww=clamp(V0/.9,0,1)*clamp((3.1-V0)/1.7,0,1),wr=clamp((V0-5.4)/1.8,0,1),wj=max(0,1-wi-ww-wr);o.rt+=dt;const cyc=ww>wj+wr?V0/1.75:wr>.5?V0/4.4:V0/3.3;o.ph+=dt*(back?-1:1)*cyc*(V0>.25);
 let F=1;const add=(k,ph,w)=>{if(w>.004){clipAdd(o,k,ph,w,F);F=0}},S1=1-o.dk;const la=o.ar;add("idle",o.rt/2.5,wi*S1*(1-la));add("walk",o.ph,ww*S1*(1-la));add("jog",o.ph,wj*S1*(1-la));add("run",o.ph,wr*S1*(1-la));add("cidle",o.rt/2.9,o.dk*(1-la)*clamp(1-V0/1.2,0,1));add("cwalk",o.ph*.8,o.dk*(1-la)*clamp(V0/1.2,0,1));add("air",o.rt/2.5,la);
 const Q=o.Q;for(let i=0;i<24;i++){b[i].quaternion.set(Q[i*4],Q[i*4+1],Q[i*4+2],Q[i*4+3]).normalize()}
 // pastki tana yurish tomonga, yuqori tana nishonga
 const w=WP[o.gk],pist=w.s=="pist"||w.hd,kn=w.kn,low=st=="low",aim=!low&&!air;o.aw=damp(o.aw||0,aim?1:0,9,dt);const yb=(pist||kn?.12:-.42)*(o.s.lh?-1:1)*o.aw;_q1.setFromAxisAngle(YA,o.yw);for(let i=16;i<24;i++)b[i].quaternion.premultiply(_q1);b[0].quaternion.premultiply(_q1);
 const kk=o.kk=damp(o.kk||0,kick,22,dt),ap=pit*(low?.25:1);
 for(let i=1;i<6;i++){const u=UPW[i],q=b[i].quaternion;q.slerp(_q2.identity(),i<4?.45*o.aw+.1:.6);_eu.set(-ap*u+(i<4?.13*u*o.aw+.05*o.vv*.12*u:0)-kk*.02*u+(i>=4?.05*o.aw:0),(i<4?yb*u/.62:0)+o.yw*(1-u)*.7,i==5&&!pist&&!kn?.12*o.aw*-1:0,"YXZ");q.premultiply(_q3.setFromEuler(_eu))}
 fk(o,1);
 for(const c of[6,11]){b[c].quaternion.copy(b[3].quaternion);b[c].position.copy(_v1.fromArray(o.q.J,c*3).sub(_v2.fromArray(o.q.J,9))).applyQuaternion(b[3].quaternion).add(b[3].position)}
 // qurol o'rni
 const J=o.q.J,sh=(i,x,y,z,out)=>out.set(J[i*3]-J[9]+x,J[i*3+1]-J[10]+y,J[i*3+2]-J[11]+z).applyQuaternion(b[3].quaternion).add(b[3].position),gq=_qg,gp=_gp;
 const rl=o.rl=damp(o.rl||0,st=="reload"?1:0,8,dt),lw=o.lw=damp(o.lw||0,low?1:0,7,dt),ta=o.ta=damp(o.ta||0,air?1:0,8,dt);
 _eu.set(ap+kk*.03-lw*.62-rl*(pist?-.12:-.1)-ta*.5,PI+lw*.75,rl*.32+lw*.15,"YXZ");
 // stvol -z: pitch ishorasi teskari emas, chunki PI ga burilgan
 gq.setFromEuler(_eu);if(kn)gq.multiply(KNG[o.gk].q);
 if(kn){sh(12,.02,-.24,.30,gp);if(o.sl>0){o.sl=max(0,o.sl-dt*2.6);const t=1-o.sl,z=sin(min(1,t*1.6)*PI);gp.x+=.34*sst(.05,.55,t)*z+.0;gp.y+=.22*z;gp.z+=.24*z;_q1.setFromEuler(_eu.set(-.5*z,.9*z-1.6*sst(.1,.6,t)*z,.6*z,"YXZ"));gq.premultiply(_q1)}}
 else if(pist){gp.set(-.045,.30+.02*rl,.54-lw*.12-rl*.12).applyQuaternion(_q1.setFromEuler(_eu.set(-ap,0,0))).add(b[3].position);gp.y-=lw*.26;gp.x+=.0;gp.z-=kk*.02}
 else{const s0=w.st;sh(12,.045,.035-lw*.10,.055,gp);_v1.set(0,s0[0],s0[1]-kk*.022).applyQuaternion(gq);gp.sub(_v1)}
 o.gun.position.copy(gp);o.gun.quaternion.copy(gq);
 const pt=gpt(o.gk);
 if(kn){handAt("R",KNG[o.gk]||KNG.bori,gp,gq,_W,_Qh)}else handAt("R",pt.R,gp,gq,_W,_Qh);
 _S.copy(sh(12,0,0,0,_v1));_pl.set(-.55,-1,-.35+(low?-.3:0));ikArm(b,"R",_S,_W,_Qh,_pl);
 _S.copy(sh(7,0,0,0,_v1));if(kn||air&&st=="chute"){const up=air&&st=="chute";if(up)_W.set(.24,1.98,.06);else sh(7,-.02,-.22,.30,_W);handQ(_Qh,"L",_v1.set(up?.05:-.45,up?1:.55,up?.1:.7).normalize(),_v5.set(up?-.2:-.8,up?0:.0,up?1:-.55).normalize().clone());_pl.set(.7,-1,-.2)}
 else{handAt("L",pt.L,gp,gq,_W,_Qh);if(rl>.02){const t=(o.rt*1.1)%1,m=GM[w.g]&&GM[w.g].parts&&GM[w.g].parts.mag,z=sin(t*PI);_v1.set(-.02,m?-.17:-.12,m&&m.boundingBox?(m.boundingBox.min.z+m.boundingBox.max.z)/2:-.05).applyQuaternion(gq).add(gp);_v1.y-=.22*z;_v1.x+=.1*z;_v1.z-=.14*z;_W.lerp(_v1,rl)}_pl.set(.55,-1,-.05)}
 ikArm(b,"L",_S,_W,_Qh,_pl)}
// pichoqni ushlash
// g: panja (pichoq fazosida), B: tig' yo'nalishi, E: dam yo'nalishi (kamera fazosida)
const KNG=(()=>{const F=V(0,-.97,-.24).normalize(),K=(z,B,E,s=-1,y=0)=>{const b=V(...B).normalize(),e=V(...E);e.addScaledVector(b,-e.dot(b)).normalize();const m=new T.Matrix4().makeBasis(V().crossVectors(e.clone().negate(),b.clone().negate()),e.clone().negate(),b.clone().negate());return{c:V(0,y,z),F:s<0?F:V(0,-.97,.24).normalize(),P:V(s,0,0),a:.074,b:.026,q:new T.Quaternion().setFromRotationMatrix(m)}};
 return{bori:K(.022,[-.34,.62,-.70],[-.25,-.25,-1]),chust:K(.034,[-.34,.62,-.70],[-.25,-.25,-1]),burgut:K(.012,[-.62,-.28,-.74],[-.2,.55,-1],1),yarim:{c:V(0,0,0),F:V(0,-.05,-1).normalize(),P:V(-1,0,0),a:.075,b:.024,q:new T.Quaternion().setFromEuler(new T.Euler(.10,.32,-.10,"YXZ"))}}})();
// yiqilish: t soniya, d>0 orqaga
function dieMan(o,t,d){if(!o.m)return;lodMan(o);const b=o.b,a=ANIM.die,k=min(.999,t/(a.t*.78));if(!o.dq){o.dq=b.map(x=>x.quaternion.clone());o.dp=o.b[0].position.clone();o.dv=random()<.5?-1:1}clipAdd(o,"die",k,1,1);const Q=o.Q,m=sst(0,.32,t);for(let i=0;i<24;i++){_q1.set(Q[i*4],Q[i*4+1],Q[i*4+2],Q[i*4+3]).normalize();b[i].quaternion.copy(o.dq[i]).slerp(_q1,m)}
 fk(o);if(o.gun.parent==o.g&&!WP[o.gk].kn||o.dg){if(!o.dg){o.dg={v:V(o.dv*.6,.8,.7*d),y0:o.gun.position.y}}const g=o.dg;g.v.y-=9.8*.016;o.gun.position.addScaledVector(g.v,min(.03,max(0,t-(g.t||0))));g.t=t;if(o.gun.position.y<.06){o.gun.position.y=.06;g.v.set(0,0,0);o.gun.rotation.set(0,o.gun.rotation.y,PI/2)}else o.gun.rotateZ(.05)}}
