// Birinchi shaxs ko'rinishi: qurol, qo'llar, tepki, o'qlash, pichoq
const GUN={};
function makeGun(){const r=GUN.root=new T.Group;GUN.body=new T.Group;r.add(GUN.body);gcam.add(r);GUN.arms=new T.Group;gcam.add(GUN.arms);
 GUN.fl=new T.Group;GUN.body.add(GUN.fl);GUN.fl.visible=false;mkFlash(GUN.fl);GUN.shell=new T.Mesh(shellGeo(12,1),BRM[12]);GUN.shell.visible=false;GUN.body.add(GUN.shell)}
// og'iz olovi: ikki tekislik yulduz va yon tillar, har otishda boshqa kadr
const FLT=[];
function flashTex(v){const S=128,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d");x.translate(S/2,S/2);x.globalCompositeOperation="lighter";const R=mulb(v*77+5),blob=(px,py,r,a)=>{const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(255,250,235,${a})`);g.addColorStop(.35,`rgba(255,196,110,${a*.55})`);g.addColorStop(1,"rgba(190,70,10,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
 const n=3+v%3;for(let i=0;i<n;i++){const a=i/n*2*PI+R()*.7,l=S*(.24+R()*.2);for(let j=0;j<9;j++){const u=j/8;blob(cos(a+(R()-.5)*.25)*l*u,sin(a+(R()-.5)*.25)*l*u,S*(.13*(1-u*.8)+.012),.34*(1-u*.6))}}for(let i=0;i<14;i++){const a=R()*7,l=R()*S*.3;blob(cos(a)*l,sin(a)*l,S*(.03+R()*.05),.2)}blob(0,0,S*.2,.95);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t}
function mulb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mkFlash(g){for(let i=0;i<4;i++)FLT.push(flashTex(i));const m=g.m=new T.MeshBasicMaterial({map:FLT[0],color:new T.Color(5.5,3.4,1.7),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,side:T.DoubleSide}),q=new T.PlaneGeometry(1,1);const f=new T.Mesh(q,m);g.add(f);for(const r of[0,PI/2]){const l=new T.Mesh(q,m);l.rotation.set(-PI/2,0,0);l.position.z=-.34;l.scale.set(.42,1,1);const h=new T.Group;h.rotation.z=r;h.add(l);g.add(h)}g.q=f}
function flashOn(w){const f=GUN.fl;f.visible=!0;GUN.flT=w.pel?.045:.03;f.m.map=FLT[floor(random()*4)];f.q.rotation.z=random()*6.3;f.rotation.z=random()*1.6;const s=(w.cl=="pi"?.10:w.cl=="smg"?.11:w.pel?.24:w.cl=="sr"?.26:.15)*(.7+random()*.6);f.scale.set(s,s,s*(.7+random()*.7));f.m.color.setRGB(5.5,3.4,1.7).multiplyScalar(.7+random()*.5)}
function setGunModel(k){GUN.k=k;if(GUN.o)GUN.body.remove(GUN.o);GUN.o=null;const q=GM[WP[k].g];if(!q||!q.ok){needGun(k).then(()=>{if(GUN.k==k)setGunModel(k)}).catch(()=>{});return}gunHi(k);const o=GUN.o=gunObj(k);o.traverse(m=>{m.castShadow=m.receiveShadow=false});GUN.body.add(o);const z=muzz(k);GUN.fl.position.set(0,z[0],z[1]-.01);GUN.gd=WP[k].kn?null:gunDat(k);GUN.act="";GUN.drw=0;fpArms()}
// qurol o'lchamlari va qo'l siljishlari
const CLP={ar:{i:6.1,f:.2,T:[.30,2.22],E:[2.30,4.42],d:[4.80,4.97],D:[4.80,5.86],run:6.93,mr:1,hr:3.9,ev:{T:[.24,.62,.78],E:[.22,.56,.70]}},sr:{i:0,f:.2,T:[1.66,3.02],b:[.46,1.64],d:[3.36,3.73],run:4.82,mr:2.2,ev:{T:[.13,.36,.62]}},sg:{i:0,f:.4,p:[.40,.88],d:[2.76,3.4],run:4.30,ev:{T:[2,2,2]}},pi:{i:0,f:.3,T:[.42,2.72],E:[3.15,5.85],d:[6.27,6.95],D:[6.27,7.8],mr:1,hr:4.85,ev:{T:[.10,.52,.66]}}};
const GD={},bcen=g=>{const b=g.boundingBox;return[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,(b.min.z+b.max.z)/2]},sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
function gunDat(k){if(GD[k])return GD[k];const w=WP[k],q=GM[w.g],P=q.parts,c=w.hc,C=CLP[c],F=FPA[c];if(!FPA.ok)return null;const d=GD[k]={C,F,c,R:new Float32Array(F.w),S:new Float32Array(F.w),I:new Float32Array(F.w),X:new Float32Array(F.w),cen:{}};for(const n in P)d.cen[n]=bcen(P[n]);const ro=t=>fpaRead(c,t,new Float32Array(F.w)),W=(r,o)=>[r[o],r[o+1],r[o+2]];fpaRead(c,C.i,d.I);
 d.w0=W(d.I,7);d.wr=W(d.I,85);d.fo=w.fo||[0,0,0];const pi=n=>F.parts.indexOf(n);d.pi={mag:pi("mag"),bolt:pi("bolt"),handle:pi("handle"),slide:pi("slide"),pump:pi("pump"),shell:pi("shell")};d.anc=[[d.w0,d.fo,-1]];
 const an=(t,n,ours)=>{const j=d.pi[n],r=ro(t),o=163+j*7,wr=W(r,7);d.anc.push([[wr[0]-r[o],wr[1]-r[o+1],wr[2]-r[o+2]],sub3(ours,F.pc[n]),j])};
 if(C.mr!=null&&P.mag)an(C.mr,"mag",d.cen.mag);if(C.hr!=null&&(P.bolt||P.slide))an(C.hr,c=="pi"?"slide":"handle",P.slide?d.cen.slide:handP(P.bolt,w));
 if(w.bolt){const h=handP(P.bolt,w);d.bh=sub3(h,[.0615,-.0707,-.0161])}return d}
// zatvor dastasi uchi: o'ng yoki chapdagi eng chetki nuqta
function handP(g,w){const a=g.attributes.position,s=w.g=="mp5"||w.g=="tec"?-1:1;let i0=0;for(let i=1;i<a.count;i++)if(a.getX(i)*s>a.getX(i0)*s)i0=i;if(w.g=="p90")return[-.03,-.072,-.09];if(w.g=="famas")return[0,.0,-.066];return[a.getX(i0),a.getY(i0),a.getZ(i0)]}
function fpArms(){if(!FPA.ok){needHands().then(fpArms).catch(()=>{});return}const s=SKINS[SV.char||0];if(GUN.aid==s.id)return;GUN.aid=s.id;const m=armMat(s);if(GUN.H)GUN.H.m.material=m;else{GUN.H=mkHands(m);GUN.arms.add(GUN.H.g)}if(GUN.k&&!WP[GUN.k].kn&&!GUN.gd&&GUN.o)GUN.gd=gunDat(GUN.k)}
const SHP={pi:[V(-.27,-.40,.02),V(.25,-.40,.04)],kn:[V(-.24,-.36,.02),V(.25,-.36,.05)],x:[V(-.19,-.27,.02),V(.20,-.29,.06)]};
const _fp=V(),_ft=V(),_fv=V(),_fq=new T.Quaternion,_fQ=new T.Quaternion,_fe=new T.Euler,_fO=[[0,0,0],[0,0,0]],_fD=[null,null],_fz=new T.Quaternion,bump=(a,b,c,d,t)=>sst(a,b,t)*(1-sst(c,d,t));
const HIP={ar:[.080,-.052,-.345],sr:[.086,-.058,-.345],sg:[.084,-.056,-.35],smg:[.076,-.048,-.355],pi:[.056,-.028,-.365],kn:[.15,-.17,-.5]},ADD={ar:.13,sr:.12,sg:.2,smg:.14,pi:.36,kn:.3},AVF={ar:34,sr:36,sg:38,smg:36,pi:34};
// tepki prujinalari: orqaga, tepaga, yonga, qiyshayish
const RK={z:[0,0],p:[0,0],y:[0,0],r:[0,0]};
function kickGun(w){const a=G.ads,k=sqrt(w.rec),pi=w.cl=="pi",m=pi?1.35:w.cl=="smg"?.75:1;RK.z[1]+=(pi?.42:.85)*k*lerp(1,.55,a);RK.p[1]+=(pi?2.6:w.cl=="sr"||w.pel?1.25:.95)*k*m*lerp(1,.34,a);RK.y[1]+=(random()-.5)*(pi?1.1:.9)*k*lerp(1,.3,a);RK.r[1]+=(random()-.45)*1.9*k*lerp(1,.35,a)}
function stepRK(dt){let n=ceil(dt/.008);const h=dt/n;while(n-->0)for(const i in RK){const s=RK[i],K=i=="r"?230:330,c=i=="r"?17:23;s[1]+=(-K*s[0]-c*s[1])*h;s[0]+=s[1]*h}}
// hozirgi harakat: [nomi, klip vaqti]
function gunAct(w,d,r){const C=d.C,el=G.rate-max(0,G.cool),sh=G.cool>0&&G.shT!=null?time-G.shT:9;
 if(r>=0){if(w.shl){const n=G.rn||1,D=G.rD,t=r*D,a=.22,s=.46;if(t<a)return["r0",lerp(.90,1.10,t/a)];const j=floor((t-a)/s);if(j<n)return["r"+(j+1),lerp(1.10,2.05,(t-a-j*s)/s)];const u=t-a-n*s;return G.rE&&u>.2?["rp",lerp(.40,.88,clamp((u-.2)/.46,0,1))]:["re",lerp(2.05,2.4,clamp(u/.2,0,1))]}
  if(w.strip){const t=r*w.rel;return t<.55?["b0",lerp(.46,1.0,t/.55)]:t<2.15?["b1",1]:["b2",lerp(1,1.64,(t-2.15)/.55)]}
  if(w.bolt)return r<.54?["rl",lerp(C.T[0],C.T[1],r/.54)]:["rb",lerp(C.b[0],C.b[1],(r-.54)/.46)];const e=G.rE&&w.re=="E"?C.E:C.T;return["r"+(e===C.E?"E":"T"),lerp(e[0],e[1],r)]}
 if(w.bolt&&G.cool>0&&G.shT!=null){return sh<.24?["f",min(sh,C.f)]:["b",min(C.b[1],C.b[0]+(sh-.24)*(C.b[1]-C.b[0])/max(.5,G.rate-.27))]}
 if(w.pump&&G.cool>0&&G.shT!=null){return sh<.17?["f",sh]:["p",min(.88,.40+(sh-.17)*.48/max(.3,G.rate-.22))]}
 if(sh<C.f&&sh<9)return["f",sh];
 if(GUN.drw!=null){const D=C.D&&G.drF?C.D:C.d;const t=D[0]+GUN.drw*(D===C.d?(D[1]-D[0])/.36:1.15);if(t<D[1])return["d",t];GUN.drw=null}
 return["i",C.i]}
function poseGun(dt){const w=WP[G.w],g=GUN.root,o=GUN.o,t=time,kn=w.kn,a=kn?0:G.ads,v=(G.v||0)/8.7,run=G.runK=damp(G.runK||0,G.run&&G.ground&&!(G.slT>0)&&G.rec<=0&&!(G.cool>0)?1:0,9,dt);G.sk=max(0,(G.sk||0)-dt*14);stepRK(dt);
 GUN.flT=(GUN.flT||0)-dt;if(GUN.flT<0)GUN.fl.visible=false;const H=GUN.H,d=GUN.gd,see=!!o&&!!H&&w.g==WP[GUN.k].g&&(kn||!!d);g.visible=GUN.arms.visible=see;gcam.fov=lerp(W<H?62:54,kn?54:w.av||AVF[w.cl],a);gcam.updateProjectionMatrix();if(!see)return;if(GUN.drw!=null)GUN.drw+=dt;
 const ph=G.step*1.36,bk=(1-a*.9),bx=sin(ph)*.0085*v*bk,by=-abs(cos(ph))*.0095*v*bk;G.sx=damp(G.sx||0,clamp(G.mvx*2.2,-.09,.09),9,dt);G.sy=damp(G.sy||0,clamp(G.mvy*2.2,-.07,.07),9,dt);const HP=HIP[w.cl];
 // nishonga olish: orqa va old nishon chizig'i ko'z o'qiga tushadi
 let ax=0,ay=0,az=0,ar=0;if(!kn){ar=atan2(w.fs[0]-w.rs[0],-(w.fs[1]-w.rs[1]))*-1;const c=cos(ar),s=sin(ar);ay=-(w.rs[0]*c-w.rs[1]*s);az=-(w.rs[0]*s+w.rs[1]*c)-(w.ad||ADD[w.cl])}
 const br=sin(t*1.7)*.0013*lerp(1,.25,a),hs=G.thT>0?bump(0,.12,.5,.95,1-G.thT/.75):0,md=G.medT>0?1:0;G.mdK=damp(G.mdK||0,md,8,dt);
 _fp.set(lerp(HP[0],0,a)+bx+G.sx*.26*bk+hs*.05,lerp(HP[1],ay,a)+by+br+clamp(G.dip||0,-.5,.5)*.05*bk-G.land*.12*bk-G.sy*.18*bk-hs*.10-G.mdK*.2,lerp(HP[2],az,a)+hs*.05);
 _fe.set(lerp(0,ar,a)+G.sy*.7*bk-hs*.35-G.mdK*.5,G.sx*.8*bk+hs*.2,lerp(-.015,0,a)+bx*2.2-(G.tilt||0)*bk+clamp(G.dip||0,-.5,.5)*.12*bk-hs*.3,"YXZ");
 if(kn)return poseKnife(dt,o,run,bx,by);
 // ---- harakat klipi ----
 const r=G.rec>0?clamp(1-G.rec/1.35,0,1):-1,[act,ct]=gunAct(w,d,r),R=d.R,nw=d.F.w;if(act!==GUN.act){d.S.set(d.X);GUN.mxT=GUN.act?(act[0]=="f"?.03:.13):0;GUN.act=act}
 if(act=="i")R.set(d.I);else fpaRead(d.c,ct,R);if(act=="f"){fpaMix(R,d.I,lerp(.45,.8,a),nw)}
 if(run>.002){if(d.C.run!=null){const Q=GUN.rr||(GUN.rr=new Float32Array(256));fpaRead(d.c,d.C.run+sin(ph)*.0,Q);fpaMix(R,Q,run*.92,nw);_fp.y+=sin(ph*2)*.006*run;_fp.x+=cos(ph)*.012*run;_fe.z+=cos(ph)*.03*run}else{_fe.x-=.62*run;_fe.y+=.28*run;_fp.y-=.045*run;_fp.z+=.05*run}}
 if(GUN.mxT>0){GUN.mxT-=dt;const u=clamp(GUN.mxT/.13,0,1);if(u>0)fpaMix(R,d.S,u*u*(3-2*u),nw)}d.X.set(R);
 // o'qlashda qurol ko'tarilib, magazin tomoni ko'rinadi
 const lf=r>=0?bump(0,.16,.58,.84,r)*(1-a):0;if(lf>0){const s=w.cl=="pi"?.7:w.shl?.45:w.top?.35:w.bolt?.6:1;_fp.y+=.058*lf*s;_fp.x-=.018*lf*s;_fp.z-=.02*lf*s;_fe.z-=.20*lf*s;_fe.x+=.10*lf*s}
 // ---- qurol o'rni ----
 const k=1-a*.9,pi=w.cl=="pi",th=RK.p[0],pz=pi?.07:.24,py=pi?-.10:-.05;qGet(R,3,_fz);if(k<1)_fz.slerp(_fQ.set(0,0,0,1),1-k);_fe.x+=th;_fe.y+=RK.y[0];_fe.z+=RK.r[0]*.6;_fp.y+=th*pz;_fp.z+=RK.z[0]*.5+th*py*-.3;_fp.x-=RK.y[0]*pz*.6;
 _fq.setFromEuler(_fe).multiply(_fz);_fp.x+=R[0]*k;_fp.y+=R[1]*k;_fp.z+=R[2]*k;g.position.copy(_fp);g.quaternion.copy(_fq);
 // ---- qismlar ----
 const P=d.pi,emp=G.ammo<=0&&r<0,cyc=sin(min(1,G.sk)*PI*.92),hold=pi||w.re=="T",E=G.rE,j=(n,c)=>R[163+P[n]*7+c];
 if(o.slide)o.slide.position.z=max(emp?.034:0,cyc*.036,r>=0&&E?max(0,j("slide",2)):0);
 if(o.bolt&&!w.bolt){let z=w.nr?0:cyc*.062;if(emp&&hold)z=max(z,.055);if(r>=0&&E)z=max(z,act=="rE"?clamp(j("handle",2)*1.0,0,.085):j("bolt",2));o.bolt.position.z=z}
 const c=d.cen;if(w.bolt){const B=act=="b"||act=="rb"||act[0]=="b"||GUN.mxT>0;if(B){qGet(R,163+P.bolt*7+3,_fQ);const an=2*atan2(_fQ.z,_fQ.w);boltTurn(o.bolt,w,clamp(ANG(an),0,1.2));o.bolt.position.z+=clamp(j("bolt",2),0,.12)}else{boltTurn(o.bolt,w,0);o.bolt.position.z=0}}
 if(o.pump&&w.pump)partPose(o.pump,R,P.pump,c.pump);
 if(o.mg){const m=163+P.mag*7;if(r>=0&&act!="rb"&&!w.strip){if(w.top){o.mg.position.set(R[m]*1.0,-R[m+1]*.55,R[m+2]*.6);o.mg.rotation.set(0,0,clamp(-R[m+1]*2.2,0,.8))}else partPose(o.mg,R,P.mag,c.mag)}else{o.mg.position.set(0,0,0);o.mg.quaternion.set(0,0,0,1)}}
 const S=GUN.shell;S.visible=!!w.shl&&act[0]=="r"&&act!="rp"&&act!="re";if(S.visible){const q=163+P.shell*7,p=d.F.pc.shell;qGet(R,q+3,S.quaternion);S.position.set(p[0]+R[q],p[1]+R[q+1],p[2]+R[q+2])}
 // ---- qo'llar: ushlash nuqtalariga yumshoq siljish ----
 const O=_fO[0],Or=_fO[1],A=d.anc;let sw=0;O[0]=O[1]=O[2]=0;for(const[p,f,n]of A){let x=p[0],y=p[1],z=p[2];if(n>=0){const q=163+n*7;x+=R[q];y+=R[q+1];z+=R[q+2]}const e=Math.exp(-hypot(x-R[7],y-R[8],z-R[9])/.035)+1e-9;sw+=e;O[0]+=f[0]*e;O[1]+=f[1]*e;O[2]+=f[2]*e}O[0]/=sw;O[1]/=sw;O[2]/=sw;
 const ro=w.ro;Or[0]=ro?ro[0]:0;Or[1]=(ro?ro[1]:0)+(w.ra||0)*a;Or[2]=ro?ro[2]:0;if(d.bh){const q=sst(.03,.10,hypot(R[85]-d.wr[0],R[86]-d.wr[1],R[87]-d.wr[2]));Or[0]+=d.bh[0]*q;Or[1]+=d.bh[1]*q;Or[2]+=d.bh[2]*q}
 let D=null;if(w.top&&r>=0){const m=163+P.mag*7,q=GUN.tq=bump(0,.18,.62,.8,r);O[1]+=(-R[m+1]*1.55+.10)*q;O[0]-=.03*q;_fD[0]=(GUN.dq||(GUN.dq=new T.Quaternion)).setFromAxisAngle(ZA,-1.5*q);D=_fD;H.eo=_ft.set(-.12*q,-.34*q,.02*q)}else H.eo=null
 if(act=="b1"){const u=(r*w.rel-.55)/1.6,q=bump(0,.18,.86,1,u),z=bump(.25,.4,.42,.6,u)+bump(.6,.72,.74,.86,u);O[0]+=(.012-O[0]*0)*q;O[1]+=(.19-.035*z)*q;O[2]+=.23*q;_fD[0]=(GUN.dq||(GUN.dq=new T.Quaternion)).setFromAxisAngle(ZA,-1.35*q);D=_fD;H.eo=_ft.set(-.10*q,-.36*q,.02*q)}
 H.S=SHP[pi?"pi":"x"];H.ov=null;if(hs>0){const q=1-G.thT/.75,u=GUN.ov||(GUN.ov={p:V(),q:new T.Quaternion,k:0});u.k=bump(0,.16,.72,1,q);const z=sst(.18,.42,q);u.p.set(lerp(-.30,-.06,z),lerp(-.16,.02,z)-.3*sst(.45,.9,q),lerp(-.16,-.52,z));u.q.setFromEuler(_eu.set(lerp(1.4,-.5,z),lerp(.3,-.2,z),lerp(.2,.7,z),"YXZ"));H.ov=u}
 handsPose(H,R,_fp,_fq,_fO,D)}
// zatvor o'z o'qi atrofida buriladi
function boltTurn(m,w,a){const y=w.by??.0;m.rotation.z=a;m.position.x=sin(a)*y;m.position.y=y-cos(a)*y}
/* ---------- pichoq ---------- */
// panja to'pponcha dastasini ushlagandek; pichoq shu dasta o'rnida turadi
const KFR={};
function knFrame(k){if(KFR[k])return KFR[k];const n=KNG[k],q=basisQ(new T.Quaternion,V(0,-.36,-.933).normalize(),V(-1,0,0),n.F.clone(),n.P.clone());const p=n.c.clone().sub(V(0,-.118,.047).applyQuaternion(q));const R=fpaRead("pi",0,new Float32Array(FPA.pi.w));for(const s of[85]){for(let i=0;i<3;i++)for(let m=0;m<4;m++)R[s+18+(3+i)*4+m]=R[s+18+(6+i)*4+m]}const L=fpaRead("ar",6.1,new Float32Array(FPA.ar.w));for(let j=7;j<85;j++)R[j]=L[j];return KFR[k]={q,p,R}}
function poseKnife(dt,o,run,bx,by){const g=GUN.root,sw=G.swT>0?sst(0,.38,G.swT):0,HP=HIP.kn,q=G.slT>0?1-G.slT/G.slD:0,ty=G.slK||0;let sp=0;_fp.y-=run*.055+sw*.26;_fp.z+=run*.04;_fe.set(run*-.2-sw*.9,run*.35,run*.1,"YXZ");
 if(q>0){if(ty==2){const z=bump(.18,.36,.55,.95,q),b=bump(0,.16,.2,.36,q);_fp.x-=.13*z-.03*b;_fp.y+=.10*z-.02*b;_fp.z+=-.26*z+.09*b;_fe.x+=-.25*z+.3*b;_fe.y+=.1*z}else{const d=ty?-1:1,b=bump(0,.2,.22,.5,q),z=sst(.18,.48,q),e=1-sst(.6,1,q);_fp.x+=d*(.06*b-.30*z*e)+(ty?-.16*bump(0,.2,.5,1,q):0);_fp.y+=.10*b+.05*z*e;_fp.z+=-.12*bump(.12,.35,.55,.95,q);_fe.y+=d*(-.35*b+1.15*z*e);_fe.z+=d*(.9*b+.25*z*e);_fe.x+=.15*b}}
 const ins=G.insT>0?1-G.insT/2.6:0;if(ins>0){const z=bump(0,.2,.8,1,ins);_fp.x-=.08*z;_fp.y+=.07*z;_fp.z+=.05*z;_fe.y+=.9*z;_fe.x+=.35*z;_fe.z+=.55*z*sin(ins*9);sp=sst(.2,.75,ins)}if(G.insT>0)G.insT-=dt;
 if(o.bl){const op=G.swT>0?1-sst(0,.3,G.swT):1,tr=ins>0?sp*2:0;o.bl[0].rotation.y=-PI*(1-op)*1.5+tr*PI;o.bl[1].rotation.y=PI*(1-op)*2+tr*PI*2;G.blS=damp(G.blS||0,(G.slN||0)&1?PI:0,9,dt);o.bl[1].rotation.y+=G.blS}
 else if(G.w=="burgut"){const q2=(G.swT>0?sst(0,.38,G.swT):0)+(ins>0?-sp:0);o.rotation.set(q2*PI*2,0,0)}else o.rotation.set(ins>0?sp*PI*2:0,0,0);
 _fq.setFromEuler(_fe).multiply(KNG[G.w].q);g.position.copy(_fp);g.quaternion.copy(_fq);const F=knFrame(G.w),u=GUN.ov||(GUN.ov={p:V(),q:new T.Quaternion,k:0}),z=q>0?sin(q*PI):0;_ft.copy(F.p).applyQuaternion(_fq).add(_fp);_fQ.copy(_fq).multiply(F.q);
 u.k=1;u.p.set(-.20-z*.05+bx,-.255-z*.05+by-sw*.2,-.33+z*.05);u.q.setFromEuler(_eu.set(.15,-.35,-.5,"YXZ"));if(G.thT>0){const t=1-G.thT/.75,m=sst(.18,.42,t),k=bump(0,.16,.72,1,t);u.p.lerp(_fv.set(lerp(-.30,-.06,m),lerp(-.16,.02,m)-.3*sst(.45,.9,t),lerp(-.16,-.52,m)),k)}GUN.H.ov=u;GUN.H.S=SHP.kn;handsPose(GUN.H,F.R,_ft,_fQ,null,null)}
/* ---------- pichoq zarbasi ---------- */
function knife(hv){const w=WP[G.w];G.slK=hv?2:(G.slN=(G.slN||0)+1)&1;G.slD=G.slT=hv?w.rate*2.1:w.rate*1.25;G.cool=hv?w.rate*2.1:w.rate;G.insT=0;G.hitAt=G.slD*(hv?.34:.26);G.hv=hv;sfx("swing");if(ME)ME.sl=1;G.shake=max(G.shake,.05)}
function knifeHit(){const w=WP[G.w],A=aimRay(),L=w.rch*(G.hv?.85:1),X=V(1,0,0).applyQuaternion(cam.quaternion);let b=null;for(const a of[0,-.16,.16,-.34,.34]){const d=A.d.clone().addScaledVector(X,a).normalize(),h=aimHit(A.o,d,L);if(h.r&&(!b||!b.r||h.t<b.t))b={...h,d};else if(!b&&h.t<L)b={...h,d}}if(!b)return;const p=A.o.clone().addScaledVector(b.d,b.t);G.shake=max(G.shake,.25);
 if(!b.r){sfx("clang");sparks(p,7,5,[7,4,1.6],b.d.clone().negate(),2);return}G.hits++;let d=G.dmg*(G.hv?1.9:1);const r=b.r;if(r.e){let bk=false;if(r.e.yaw!=null&&r.e.t=="man")bk=abs(ANG(atan2(P.p.x-r.e.p.x,P.p.z-r.e.p.z)-r.e.yaw))>2;if(bk)d*=2.6;puffs(p,3,{c:[.34,.10,.07],a:.55,s:.22,g:2.2,l:.4,v:.9});sfx("stab");if(r.e.t=="man"&&G.map)hitMan(r.e,d,PLR,bk,{w:G.w,bk});else{G.kI={w:G.w,bk};hurtFoe(r.e,d*(r.h[2]<.3?.5:1),p,bk);G.kI=null}}else if(r.q)hurtProp(r.q,d*2);else hurtBoss(r.b,d*2)}
