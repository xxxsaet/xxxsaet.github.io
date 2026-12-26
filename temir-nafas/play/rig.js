// Haqiqiy modellar: qurollar, askarlar, harakatlar, qo'l egilishi (IK)
const MESH={};
const LJS={},loadJS=s=>LJS[s]||(LJS[s]=new Promise((r,j)=>{const e=document.createElement("script");e.src=s;e.onload=r;e.onerror=()=>{delete LJS[s];j(new Error(s))};document.head.append(e)}));
function unp(d,ox=0,oy=0,oz=0,sx=1){const s=atob(d.b),n=s.length,B=new Uint8Array(n);for(let i=0;i<n;i++)B[i]=s.charCodeAt(i);const b=B.buffer,nv=d.nv,q=new Uint16Array(b,0,nv*3),p=new Float32Array(nv*3),off=[ox,oy,oz];for(let i=0;i<nv*3;i++)p[i]=(q[i]/65535*d.sz[i%3]+d.lo[i%3])*(i%3?1:sx)+off[i%3];
 let o=nv*6;o+=(4-o%4)%4;const uq=new Uint16Array(b,o,nv*2),u=new Float32Array(nv*2);for(let i=0;i<nv*2;i++)u[i]=uq[i]/65535*d.us[i&1]+d.ul[i&1];o+=nv*4;const nm=new Int8Array(b,o,nv*3);o+=nv*3;o+=(4-o%4)%4;const ix=d.w?new Uint32Array(b,o,d.ni):new Uint16Array(b,o,d.ni);
 const g=new T.BufferGeometry;g.setAttribute("position",new T.BufferAttribute(p,3));const ua=new T.BufferAttribute(u,2);g.setAttribute("uv",ua);g.setAttribute("uv2",ua);g.setAttribute("normal",new T.BufferAttribute(nm,3,true));g.setIndex(new T.BufferAttribute(ix,1));
 if(d.so!=null){g.setAttribute("skinIndex",new T.BufferAttribute(new Uint8Array(b,d.so,nv*4),4));g.setAttribute("skinWeight",new T.BufferAttribute(new Uint8Array(b,d.so+nv*4,nv*4),4,true))}g.computeBoundingSphere();g.computeBoundingBox();return g}
// rasm: telefonda kichraytiriladi
function mtex(src,srgb,mx){const t=new T.Texture;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=TOUCH?4:8;if(srgb)t.encoding=T.sRGBEncoding;t.ready=new Promise(r=>{const im=new Image;im.onload=()=>{let q=im;if(mx&&im.width>mx){q=document.createElement("canvas");q.width=mx;q.height=im.height*mx/im.width;const x=q.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,q.width,q.height)}t.image=q;t.needsUpdate=true;r()};im.onerror=()=>r();im.src=src});return t}
function pbrMat(p,a,mx,e=.9,z=""){const m=new T.MeshStandardMaterial({map:mtex(p+"d"+z+".jpg",1,mx),normalMap:mtex(a+"n"+z+".jpg",0,mx),roughness:1,metalness:1,envMapIntensity:e});m.roughnessMap=m.metalnessMap=m.aoMap=mtex(a+"a"+z+".jpg",0,mx);m.aoMapIntensity=.9;m.ready=Promise.all([m.map.ready,m.normalMap.ready,m.aoMap.ready]);return m}

/* ---------- odamlar ---------- */
// f: gazniqob ovozi, sl: birinchi shaxs yengi rangi, gl: qo'lqop rangi
const SKINS=[
 {id:"nafas",n:"Nafas",d:"Keng oynali gazniqob, og‘ir bronejilet",g:"naf"},
 {id:"chol",n:"Cho‘l burguti",d:"Cho‘l kamuflyaji, dala kaskasi va ko‘zoynak",g:"pol"},
 {id:"bars",n:"Qoplon",d:"O‘rmon razvedkachisi, niqob va yuk kamari",g:"rai"},
 {id:"soya",n:"Soya",d:"Qop-qora shturm libosi, quloqchinli kaska",g:"opr"},
 {id:"lola",n:"Lola",d:"Shahar kamuflyaji, ratsiya va yuk jileti",g:"fem"},
 {id:"qorbori",n:"Qor bo‘ri",d:"Oq qish libosi, tungi ko‘rish asbobi",g:"wol"}];
const TEAMS={foe:[{id:"f1",g:"rai"},{id:"f2",g:"rai"}],ally:[{id:"a1",g:"pol"},{id:"a2",g:"opr"}]};
const HM_={};let ANIM=null;
const BN=["hips","sp1","sp2","chest","neck","head","clL","uaL","faL","twL","haL","clR","uaR","faR","twR","haR","thL","shL","ftL","toL","thR","shR","ftR","toR"],BI={};BN.forEach((b,i)=>BI[b]=i);
const BPAR=[-1,0,1,2,3,4,3,6,7,8,9,3,11,12,13,14,0,16,17,18,0,20,21,22];
function needAnim(){return loadJS("m/anim.js").then(()=>{if(ANIM)return;ANIM={};for(const k in MESH.anim){const a=MESH.anim[k],s=atob(a.q),B=new Uint8Array(s.length);for(let i=0;i<s.length;i++)B[i]=s.charCodeAt(i);const q=new Int16Array(B.buffer),f=new Float32Array(q.length);for(let i=0;i<q.length;i++)f[i]=q[i]/32767;ANIM[k]={t:a.t,n:a.n,h:a.h,q:f}}})}
function needMan(s){return Promise.all([needAnim(),needGeo(s.g),needSkin(s)])}
// qo'lqop bilagi: panja bukilganda manjet bilakda qoladi (vaznlar silliq bo'linadi)
function cuffW(g,J){const p=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(!I)return;for(const s of["L","R"]){const h=BI["ha"+s],t=BI["tw"+s],a=V().fromArray(J,h*3),e=V().fromArray(J,BI["fa"+s]*3),d=a.clone().sub(e).normalize();for(let i=0;i<p.count;i++){const x=p.getX(i)-a.x,y=p.getY(i)-a.y,z=p.getZ(i)-a.z;if(x*x+y*y+z*z>.0225)continue;let w=0,jh=-1,jt=-1,mn=0;for(let k=0;k<4;k++){const q=I.array[i*4+k],v=W.array[i*4+k];if(q==h&&v){w+=v;jh=k}else if(q==t&&v){w+=v;jt=k}if(v<W.array[i*4+mn])mn=k}if(w<8)continue;const pj=x*d.x+y*d.y+z*d.z,rd=x*x+y*y+z*z-pj*pj,u=sst(-.018,.026,pj)*(pj<.03?1-sst(.040,.050,Math.sqrt(rd)):1),wh=Math.round(w*u);if(jh<0){if(wh<2)continue;jh=mn;if(jh==jt)continue}if(jt<0){if(w-wh<2)continue;jt=mn==jh?(jh+1)%4:mn;if(W.array[i*4+jt]>12)continue}for(let k=0;k<4;k++)if(I.array[i*4+k]==h||I.array[i*4+k]==t)W.array[i*4+k]=0;I.array[i*4+jh]=h;W.array[i*4+jh]=wh;I.array[i*4+jt]=t;W.array[i*4+jt]=w-wh}}}
function needGeo(g){const q=HM_[g];if(q)return q.p;const o=HM_[g]={};return o.p=loadJS("m/h_"+g+".js").then(()=>{const d=MESH["h_"+g];o.J=new Float32Array(d.j.flat());for(const n of["m","l1","l2"]){o[n]=unp(d[n]);cuffW(o[n],o.J);o[n].boundingSphere=new T.Sphere(V(0,.9,0),1.7)}delete MESH["h_"+g];o.yo=-o.m.boundingBox.min.y;
  o.inv=[];for(let i=0;i<24;i++)o.inv.push(new T.Matrix4().makeTranslation(-o.J[i*3],-o.J[i*3+1],-o.J[i*3+2]));o.ok=1})}
const SKM={},SKG={};
// bir xil tanli jangchilar normal va AO xaritalarini bo'lishadi
function needSkin(s){if(SKM[s.id])return SKM[s.id].ready;const z=TOUCH?"1":"",G=SKG[s.g]=SKG[s.g]||{n:mtex("m/h_"+s.g+"n"+z+".jpg",0),a:mtex("m/h_"+s.g+"a"+z+".jpg",0)},d=mtex("m/h_"+s.id+"d"+z+".jpg",1),m=SKM[s.id]=new T.MeshStandardMaterial({map:d,normalMap:G.n,roughnessMap:G.a,metalnessMap:G.a,aoMap:G.a,roughness:1,metalness:1,aoMapIntensity:.9,envMapIntensity:.8});return m.ready=Promise.all([d.ready,G.n.ready,G.a.ready])}
// ko'nikma o'zgaruvchilar
const _q1=new T.Quaternion,_q2=new T.Quaternion,_q3=new T.Quaternion,_qg=new T.Quaternion,_v1=V(),_v2=V(),_v3=V(),_v4=V(),_v5=V(),_m1=new T.Matrix4,_m2=new T.Matrix4,XA=V(1,0,0),YA=V(0,1,0),ZA=V(0,0,1);
function basisQ(out,d0,p0,d1,p1){ // d0,p0 juftligini d1,p1 ga buradi
 const f=(m,d,p)=>{_v4.crossVectors(d,p).normalize();_v5.crossVectors(_v4,d).normalize();m.makeBasis(d,_v5,_v4)};f(_m1,d0,p0);f(_m2,d1,p1);_m1.transpose();_m2.multiply(_m1);return out.setFromRotationMatrix(_m2)}
const HF={R:{f:V(-.4348,-.4673,.7698),t:V(.5035,.5826,.6381),s:-1},L:{f:V(.4348,-.4673,.7698),t:V(-.5035,.5826,.6381),s:1}};
// qo'l panjasi yo'nalishi: F barmoqlar tomon, Pm kaft qaragan tomon
function handQ(out,side,F,Pm){const h=HF[side];_v3.crossVectors(Pm,F).multiplyScalar(h.s).normalize();_v2.copy(F);return basisQ(out,h.f,h.t,_v2,_v3)}
// ikki bo'g'inli qo'l: S yelka, W bilak, Qh panja, pole tirsak tomoni; natija B[] ga
let ARM={};const ARMJ=new Map;
function armInit(J){const c=ARMJ.get(J);if(c){ARM=c;return}ARM={};ARMJ.set(J,ARM);for(const s of["L","R"]){const g=n=>V().fromArray(J,BI[n+s]*3),S=g("ua"),E=g("fa"),W=g("ha"),Tw=g("tw");const u=E.clone().sub(S),f=W.clone().sub(E),L=W.clone().sub(S).normalize();const pl=E.clone().sub(S);pl.addScaledVector(L,-pl.dot(L)).normalize();ARM[s]={lu:u.length(),lf:f.length(),du:u.normalize(),df:f.normalize(),pl,tw:Tw.distanceTo(E)}}}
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

const MERCW=["ak","mp5","galil"];
const STATM=new T.MeshStandardMaterial({color:"#77806a",roughness:.62,metalness:.75});
function mkMan(s,w="m4",full){const g=new T.Group,o={g,s,full,ph:random()*6,w,die:0,am:0,yw:0,Q:new Float32Array(96),H:V(),k:{},rt:0,ld:-1};o.b=BN.map(()=>{const b=new T.Bone;g.add(b);return b});o.gun=new T.Group;g.add(o.gun);o.gk=w;if(s.k)g.scale.setScalar(s.k);const q=HM_[s.g];if(q&&q.ok&&ANIM)rigMan(o);else needMan(s).then(()=>rigMan(o));return o}
function rigMan(o){if(o.m)return;const q=HM_[o.s.g];if(!q||!q.ok)return;o.q=q;armInit(q.J);o.sk=new T.Skeleton(o.b,q.inv);const m=o.m=new T.SkinnedMesh(q.m,o.s.stat?STATM:SKM[o.s.id]);m.bind(o.sk,new T.Matrix4);m.castShadow=m.receiveShadow=true;o.g.add(m);manGun(o,o.gk);if(o.bv===false){o.bv=undefined;bodyMat(o,false)}animMan(o,.01,0,0,0,"aim")}
function manGun(o,k,full){o.gk=k;const w=WP[k],q=gmOf(w.g),L=!full&&!o.full&&!w.kn;if(!(L?q.okL:q.ok)){(L?needLite(k):needGun(k)).then(()=>{if(o.gk==k)manGun(o,k,full)}).catch(()=>{});return}o.g.remove(o.gun);const n=gunObj(k,L);n.position.copy(o.gun.position);n.quaternion.copy(o.gun.quaternion);o.gun=n;o.g.add(n);if(o.bv===false){o.bv=undefined;bodyMat(o,false)}}
const SHM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
function bodyMat(o,vis){if(o.bv===vis)return;o.bv=vis;o.g.traverse(m=>{if(m.isMesh){m.userData.mt=m.userData.mt||m.material;m.material=vis?m.userData.mt:SHM}})}
// klipni o'qish: ph 0..1; og'irlik bilan qo'shiladi
function clipAdd(o,k,ph,w,first){const a=ANIM[k],x=(ph-floor(ph))*(a.n-1),i=min(a.n-2,floor(x)),u=x-i,Q=o.Q,A=a.q,p=i*96,q=p+96;for(let b=0;b<96;b+=4){let x0=A[p+b]*(1-u)+A[q+b]*u,y0=A[p+b+1]*(1-u)+A[q+b+1]*u,z0=A[p+b+2]*(1-u)+A[q+b+2]*u,w0=A[p+b+3]*(1-u)+A[q+b+3]*u,s=w;if(first){Q[b]=x0*s;Q[b+1]=y0*s;Q[b+2]=z0*s;Q[b+3]=w0*s}else{if(Q[b]*x0+Q[b+1]*y0+Q[b+2]*z0+Q[b+3]*w0<0)s=-s;Q[b]+=x0*s;Q[b+1]+=y0*s;Q[b+2]+=z0*s;Q[b+3]+=w0*s}}
 const H=a.h,h=i*3;if(first)o.H.set(0,0,0);for(const[c,n]of[["x",0],["y",1],["z",2]])o.H[c]+=(H[h+n]*(1-u)+H[h+3+n]*u)*w}
const UPW=[0,.16,.36,.62,.8,.92];
function fk(o,skipArms){const J=o.q.J,b=o.b,n=24;for(let i=0;i<n;i++){const p=BPAR[i];if(skipArms&&(i>=7&&i<=10||i>=12&&i<=15))continue;if(p<0){b[i].position.set(J[0]+o.H.x,J[1]+o.H.y+o.q.yo,J[2]+o.H.z);continue}b[i].position.set(J[i*3]-J[p*3],J[i*3+1]-J[p*3+1],J[i*3+2]-J[p*3+2]).applyQuaternion(b[p].quaternion).add(b[p].position)}}
function lodMan(o){const d=o.g.position.distanceTo(cam.position)*(cam.fov/65),w=o.full?0:d<(TOUCH?6:11)?0:d<(TOUCH?20:34)?1:2;if(w!==o.ld){o.ld=w;o.m.geometry=w==0?o.q.m:w==1?o.q.l1:o.q.l2;}}
const _S=V(),_W=V(),_Qh=new T.Quaternion,_gp=V(),_pl=V(),_eu=new T.Euler;
// v tezlik, rel yurish yo'nalishi (tanaga nisbatan), pit nishon balandligi
function animMan(o,dt,v,rel,pit,st,kick=0){if(!o.m){return}lodMan(o);armInit(o.q.J);const b=o.b,back=abs(rel)>1.9,r=v>.35?(back?rel-Math.sign(rel)*PI:rel):0;o.yw=damp(o.yw,clamp(r,-1.1,1.1),9,dt);const duck=st=="slide"||st=="crouch"||o.sit?1:0,ln=o.ln||0,air=st=="air"||st=="chute"?1:0;o.dk=damp(o.dk||0,duck,11,dt);o.ar=damp(o.ar||0,air,8,dt);o.vv=damp(o.vv||0,v,10,dt);
 // qadam aralashmasi: turish, yurish, yugurish
 const V0=o.vv,wi=clamp(1-V0/.9,0,1),ww=clamp(V0/.9,0,1)*clamp((3.1-V0)/1.7,0,1),wr=clamp((V0-5.4)/1.8,0,1),wj=max(0,1-wi-ww-wr);o.rt+=dt;const cyc=ww>wj+wr?V0/1.75:wr>.5?V0/4.4:V0/3.3;o.ph+=dt*(back?-1:1)*cyc*(V0>.25);
 let F=1;const add=(k,ph,w)=>{if(w>.004){clipAdd(o,k,ph,w,F);F=0}},S1=1-o.dk;const la=o.ar;add("idle",o.rt/2.5,wi*S1*(1-la));add("walk",o.ph,ww*S1*(1-la));add("jog",o.ph,wj*S1*(1-la));add("run",o.ph,wr*S1*(1-la));add("cidle",o.rt/2.9,o.dk*(1-la)*clamp(1-V0/1.2,0,1));add("cwalk",o.ph*.8,o.dk*(1-la)*clamp(V0/1.2,0,1));add("air",o.rt/2.5,la);
 const Q=o.Q;for(let i=0;i<24;i++){b[i].quaternion.set(Q[i*4],Q[i*4+1],Q[i*4+2],Q[i*4+3]).normalize()}
 // pastki tana yurish tomonga, yuqori tana nishonga
 const w=WP[o.gk],pist=w.s=="pist"||w.hd,kn=w.kn,low=st=="low",aim=!low&&!air;o.aw=damp(o.aw||0,aim?1:0,9,dt);const yb=(pist||kn?.12:-.42)*(o.s.lh?-1:1)*o.aw;_q1.setFromAxisAngle(YA,o.yw);for(let i=16;i<24;i++)b[i].quaternion.premultiply(_q1);b[0].quaternion.premultiply(_q1);
 const kk=o.kk=damp(o.kk||0,kick,22,dt),ap=pit*(low?.25:1);
 for(let i=1;i<6;i++){const u=UPW[i],q=b[i].quaternion;q.slerp(_q2.identity(),i<4?.45*o.aw+.1:.6);_eu.set(-ap*u+(i<4?.13*u*o.aw+.05*o.vv*.12*u:0)-kk*.02*u+(i>=4?.05*o.aw:0),(i<4?yb*u/.62:0)+o.yw*(1-u)*.7,(i==5&&!pist&&!kn?.12*o.aw*-1:0)+ln*.62*u,"YXZ");q.premultiply(_q3.setFromEuler(_eu))}
 if(ln){o.H.x-=ln*.12}fk(o,1);
 for(const c of[6,11]){b[c].quaternion.copy(b[3].quaternion);b[c].position.copy(_v1.fromArray(o.q.J,c*3).sub(_v2.fromArray(o.q.J,9))).applyQuaternion(b[3].quaternion).add(b[3].position)}
 // qurol o'rni
 const J=o.q.J,sh=(i,x,y,z,out)=>out.set(J[i*3]-J[9]+x,J[i*3+1]-J[10]+y,J[i*3+2]-J[11]+z).applyQuaternion(b[3].quaternion).add(b[3].position),gq=_qg,gp=_gp;
 const rl=o.rl=damp(o.rl||0,st=="reload"?1:0,8,dt),lw=o.lw=damp(o.lw||0,low?1:0,7,dt),ta=o.ta=damp(o.ta||0,air?1:0,8,dt);
 _eu.set(ap+kk*.03-lw*.62-rl*(pist?-.12:-.1)-ta*.5,PI+lw*.75,rl*.32+lw*.15-ln*.3,"YXZ");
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
