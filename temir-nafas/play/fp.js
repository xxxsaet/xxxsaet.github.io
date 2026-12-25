// Birinchi shaxs ko'rinishi: qo'llar, qurol harakati, o'qlash, pichoq
const GUN={};
function makeGun(){const r=GUN.root=new T.Group;GUN.body=new T.Group;r.add(GUN.body);gcam.add(r);GUN.arms=new T.Group;gcam.add(GUN.arms);
 GUN.fl=new T.Sprite(new T.SpriteMaterial({map:flashTex(),color:new T.Color(7,3.6,1.3),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));GUN.fl.visible=false;GUN.body.add(GUN.fl);GUN.dot=new T.Mesh(new T.CircleGeometry(.0115,18),new T.MeshBasicMaterial({color:new T.Color(2.4,.015,.01),fog:false,transparent:true,depthTest:false,depthWrite:false}));GUN.dot.renderOrder=9;r.add(GUN.dot)}
function flashTex(){const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.translate(64,64);const g=x.createRadialGradient(0,0,0,0,0,34);g.addColorStop(0,"#fff");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(-64,-64,128,128);x.fillStyle="rgba(255,255,255,.75)";for(let i=0;i<7;i++){x.rotate(PI*2/7);x.beginPath();x.moveTo(-6,0);x.lineTo(0,-62+(i%3)*14);x.lineTo(6,0);x.fill()}return new T.CanvasTexture(c)}
function setGunModel(k){GUN.k=k;if(GUN.o)GUN.body.remove(GUN.o);GUN.o=null;const q=GM[WP[k].g];if(!q||!q.ok){needGun(k).then(()=>{if(GUN.k==k)setGunModel(k)}).catch(()=>{});return}gunHi(k);const o=GUN.o=gunObj(k);o.traverse(m=>{m.castShadow=m.receiveShadow=false});GUN.body.add(o);const z=muzz(k);GUN.fl.position.set(0,z[0],z[1]-.05);GUN.R=gripW(k);GUN.md=o.mg?magC(k):null;fpArms()}
// magazin markazi va zatvor dastasi
const magC=k=>{const b=GM[WP[k].g].parts.mag.boundingBox;return[(b.min.y*.75+b.max.y*.25),(b.min.z+b.max.z)/2]};
const boltC=k=>{const p=GM[WP[k].g].parts.bolt;if(!p)return null;const a=p.attributes.position;let i0=0;for(let i=1;i<a.count;i++)if(a.getX(i)>a.getX(i0))i0=i;return[a.getX(i0),a.getY(i0),a.getZ(i0)]};
const gripW=k=>WP[k].kn?KNG[k]:gpt(k).R;
function fpArms(){const s=SKINS[SV.char||0],q=HM_[s.g],m=SKM[s.id];if(!q||!q.ok||!m){needMan(s).then(fpArms).catch(()=>{});return}if(GUN.aid==s.id)return;GUN.aid=s.id;if(GUN.am){GUN.arms.clear()}armInit(q.J);const b=GUN.b=BN.map(()=>{const x=new T.Bone;GUN.arms.add(x);return x}),mm=GUN.mm=m.clone(),a=GUN.am=new T.SkinnedMesh(q.arms,mm);mm.side=T.DoubleSide;a.bind(new T.Skeleton(b,q.inv),new T.Matrix4);a.frustumCulled=false;GUN.arms.add(a);GUN.J=q.J;GUN.sh={};
 const J=q.J,h=BI.head,ex=J[h*3],ey=J[h*3+1]+.085,ez=J[h*3+2]+.07;for(let i=0;i<24;i++){b[i].quaternion.setFromAxisAngle(YA,PI);b[i].position.set(-(J[i*3]-ex),J[i*3+1]-ey-.03,-(J[i*3+2]-ez)+.02);GUN.sh[i]=b[i].position.clone()}}
// bo'laklab silliq yo'l: [[t,x,y,z],...]
function keyP(K,t,out){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=clamp((t-a[0])/max(1e-5,b[0]-a[0]),0,1),s=u*u*(3-2*u);return out.set(lerp(a[1],b[1],s),lerp(a[2],b[2],s),lerp(a[3],b[3],s))}
const _fL=V(),_fR=V(),_fp=V(),_fS=V(),_ft=V(),_fq=new T.Quaternion,_fQ=new T.Quaternion,_fe=new T.Euler,_fh={c:V(),F:V(),P:V(),a:0,b:0},bump=(a,b,c,d,t)=>sst(a,b,t)*(1-sst(c,d,t));
const MDR=[-.088,-.34,.16],AD={ar:.2,sr:.12,sg:.27,smg:.33,pi:.44,kn:.3};
const HIP={ar:[.10,-.078,-.35],sr:[.11,-.085,-.35],sg:[.11,-.075,-.36],smg:[.095,-.06,-.41],pi:[.085,-.045,-.46],kn:[.15,-.17,-.5]};
function poseGun(dt){const w=WP[G.w],g=GUN.root,o=GUN.o,t=time,kn=w.kn,a=kn?0:G.ads,v=(G.v||0)/8.7,run=G.runK=damp(G.runK||0,G.run&&G.ground&&!(G.slT>0)&&G.rec<=0?1:0,9,dt);G.recT=damp(G.recT,0,13,dt);G.sk=max(0,(G.sk||0)-dt*15);
 GUN.flT=(GUN.flT||0)-dt;if(GUN.flT<0)GUN.fl.visible=false;const see=!!o&&!!GUN.am&&w.g==WP[GUN.k].g;g.visible=GUN.arms.visible=see;gcam.fov=lerp(W<H?62:54,kn?54:w.cl=="pi"?38:44,a);gcam.updateProjectionMatrix();if(!see)return;
 const ph=G.step*1.36,bk=(1-a*.88),bx=sin(ph)*.010*v*bk,by=-abs(cos(ph))*.011*v*bk;G.sx=damp(G.sx||0,clamp(G.mvx*2.2,-.09,.09),9,dt);G.sy=damp(G.sy||0,clamp(G.mvy*2.2,-.07,.07),9,dt);
 const r=G.rec>0?clamp(1-G.rec/1.35,0,1):0,sw=G.swT>0?sst(0,.38,G.swT):0,rq=r?bump(0,.12,.86,1,r):0,HP=HIP[w.cl],cy=G.cool>0?clamp(1-G.cool/G.rate,0,1):1;
 // nishonga olish: orqa va old nishon chizig'i ko'z o'qiga tushadi
 let ax=0,ay=0,az=0,ar=0;if(!kn){ar=(w.fs[0]-w.rs[0])/(w.fs[1]-w.rs[1]);const c=cos(ar),s=sin(ar);ay=-(w.rs[0]*c-w.rs[1]*s);az=-(w.rs[0]*s+w.rs[1]*c)-(w.ad||AD[w.cl])}
 const k1=G.recT,cz=(w.bolt&&cy<1?bump(.12,.24,.7,.86,cy):0)+(w.pump&&cy<1?bump(.1,.2,.55,.75,cy)*.4:0);
 _fp.set(lerp(HP[0],0,a)+bx+run*.015+G.sx*.3*bk-cz*.02,lerp(HP[1],ay,a)+by+sin(t*1.7)*.0014*bk-run*.055-G.land*.12*bk+rq*(w.cl=="pi"?.03:.055)-G.sy*.2*bk-sw*.26-cz*.012,lerp(HP[2],az,a)+k1*lerp(.034,.016,a)+rq*.03+run*.04);
 _fe.set(lerp(0,ar,a)+k1*lerp(.045,.006,a)*(w.cl=="pi"?1.9:1)-run*.42+rq*(w.cl=="pi"?.34:.22)+G.sy*.8*bk-sw*1.05-cz*.05,lerp(.035,0,a)+run*.62+G.sx*.9*bk+rq*(w.cl=="pi"?.32:.12)+sw*.35,lerp(-.02,0,a)+run*.22+bx*2+rq*(w.cl=="pi"?-.35:-.42)-(G.tilt||0)*bk-cz*.16+sw*.3,"YXZ");
 // ---- pichoq ----
 const R=GUN.R;let sp=0;if(kn){const q=G.slT>0?1-G.slT/G.slD:0,ty=G.slK||0;_fe.set(run*-.2-sw*.9,run*.35,run*.1,"YXZ");if(q>0){if(ty==2){const z=bump(.18,.36,.55,.95,q),b=bump(0,.16,.2,.36,q);_fp.x-=.13*z-.03*b;_fp.y+=.10*z-.02*b;_fp.z+=-.26*z+.09*b;_fe.x+=-.25*z+.3*b;_fe.y+=.1*z}else{const d=ty?-1:1,b=bump(0,.2,.22,.5,q),z=sst(.18,.48,q),e=1-sst(.6,1,q);_fp.x+=d*(.06*b-.30*z*e)+(ty?-.16*bump(0,.2,.5,1,q):0);_fp.y+=.10*b+.05*z*e;_fp.z+=-.12*bump(.12,.35,.55,.95,q);_fe.y+=d*(-.35*b+1.15*z*e);_fe.z+=d*(.9*b+.25*z*e);_fe.x+=.15*b}}
  const ins=G.insT>0?1-G.insT/2.6:0;if(ins>0){const z=bump(0,.2,.8,1,ins);_fp.x-=.08*z;_fp.y+=.07*z;_fp.z+=.05*z;_fe.y+=.9*z;_fe.x+=.35*z;_fe.z+=.55*z*sin(ins*9);sp=sst(.2,.75,ins)}if(G.insT>0)G.insT-=dt;
  if(o.bl){const op=G.swT>0?1-sst(0,.3,G.swT):1,tr=ins>0?sp*2:0;o.bl[0].rotation.y=-PI*(1-op)*1.5+tr*PI;o.bl[1].rotation.y=PI*(1-op)*2+PI*((G.slN||0)&1?1:0)*0+tr*PI*2;G.blS=damp(G.blS||0,(G.slN||0)&1?PI:0,9,dt);o.bl[1].rotation.y+=G.blS}
  else if(G.w=="burgut"){const q2=(G.swT>0?sst(0,.38,G.swT):0)+(ins>0?-sp:0);o.rotation.set(q2*PI*2,0,0)}else o.rotation.set(ins>0?sp*PI*2:0,0,0)}
 _fq.setFromEuler(_fe);if(kn)_fq.multiply(KNG[G.w].q);g.position.copy(_fp);g.quaternion.copy(_fq);
 const dt_=GUN.dot;dt_.visible=!!w.dot&&a>.7;if(dt_.visible)dt_.position.set(0,w.rs[0]+(w.fs[0]-w.rs[0])/(w.fs[1]-w.rs[1])*-3,w.rs[1]-3);
 // ---- qismlar ----
 const pl=w.cl=="pi",emp=G.ammo<=0&&!G.rec,M=GUN.md;let mo=0,mv=1;_ft.set(0,0,0);
 if(o.slide){const lk=emp||r&&G.rE&&r<.8?1:r?bump(.74,.8,.8,.84,r):0;o.slide.position.z=.034*max(lk,sin(min(1,G.sk)*PI*.9))}
 if(o.bolt&&!w.bolt)o.bolt.position.z=.055*max(emp?.9:0,sin(min(1,G.sk)*PI*.9),r?bump(.76,.82,.83,.87,r):0);
 let bz=0,bl=0;if(o.bolt&&w.bolt){const c=r?r:cy,A=r?[.06,.13,.2,.8,.88,.95]:[.2,.3,.44,.46,.62,.74];if(r||cy<1){bl=bump(A[0],A[1],A[4],A[5],c);bz=bump(A[1],A[2],A[3],A[4],c)}const B=GUN.bc||(GUN.bc={}),q=B[w.g]||(B[w.g]=boltC(G.w));const by0=w.bx!=null?w.bx:q[1]+.5*(-q[1]);o.bolt.position.set(0,0,bz*.085);boltTurn(o.bolt,w,bl*1.05)}
 if(o.pump&&w.pump)o.pump.position.z=.1*(cy<1?bump(.16,.36,.4,.62,cy):r?bump(.86,.9,.91,.96,r):0);
 // ---- chap qo'l yo'li ----
 const L=kn?null:gpt(G.w).L;let lf=0;if(L){_fL.copy(L.c);if(o.pump)_fL.z+=o.pump.position.z;
  if(r&&o.mg&&w.cl!="sr"||r&&w.g=="awm"){const X=[-.012,M[0],M[1]],m3=w.md||MDR,D=[m3[0]-.012,M[0]+m3[1],M[1]+m3[2]],c=L.c;keyP([[0,c.x,c.y,c.z],[.13,...X],[.2,...X],[.38,...D],[.46,...D],[.62,...X],[.67,...X],[.78,c.x-(pl?0:.03),pl?.0:c.y+.03,pl?.05:.03],[.84,c.x-(pl?0:.03),pl?.0:c.y+.03,pl?.09:.08],[.96,c.x,c.y,c.z],[1,c.x,c.y,c.z]],r,_fL);lf=bump(.04,.13,.68,.78,r);mo=r<.42?sst(.2,.38,r):1-sst(.46,.62,r);mv=r>.4&&r<.44?0:1;_ft.set(m3[0]*mo,m3[1]*mo,m3[2]*mo)}
  else if(r&&w.cl=="sg"){const c=L.c,q=(r*3.2)%1,in3=r<.86;if(in3){keyP([[0,-.05,-.36,.14],[.45,.0,-.08,-.07],[.62,.0,-.062,-.1],[1,-.05,-.36,.14]],r<.08?0:q,_fL);const k=sst(0,.08,r)*(1-sst(.8,.88,r));_fL.lerpVectors(_ft.set(c.x,c.y,c.z),_fL,k);_ft.set(0,0,0);lf=k}}
  else if(r&&w.cl=="sr"){const c=L.c,D=[-.12,-.34,.1],X=[-.01,.055,-.035];keyP([[0,c.x,c.y,c.z],[.2,c.x,c.y,c.z],[.34,...D],[.5,...X],[.58,X[0],X[1]-.025,X[2]],[.66,...D],[.8,c.x,c.y,c.z],[1,c.x,c.y,c.z]],r,_fL);lf=bump(.24,.36,.62,.76,r)}}
 if(o.mg){o.mg.position.copy(_ft);o.mg.visible=!!mv}
 // ---- IK ----
 const b=GUN.b,J=GUN.J,P0=GUN.am?1:0,sh=(i,x,y,z,out)=>out.copy(GUN.sh[i]).add(_v4.set(x,y,z));
 _fh.c.copy(R.c);_fh.F.copy(R.F);_fh.P.copy(R.P);_fh.a=R.a;_fh.b=R.b;
 // o'ng qo'l zatvorga o'tadi
 if(w.bolt&&(r&&w.g!="awm"||cy<1||r)){const c=r?r:cy,k=r?bump(0,.07,.94,1,r)*(1-bump(.22,.28,.7,.78,r)):bump(.08,.2,.72,.88,c);if(k>0){const q=GUN.bc[w.g];_ft.set(q[0],q[1],q[2]);boltPt(_ft,w,bl*1.05);_ft.z+=bz*.085;_fh.c.lerp(_ft,k);_fh.F.lerp(_v5.set(-.62,.1,-.78),k).normalize();_fh.P.lerp(_v5.set(-.55,-.62,.3),k).normalize();_fh.a=lerp(R.a,.10,k)}}
 handAt("R",_fh,_fp,_fq,_W,_Qh);sh(12,0,0,0,_S);fpS(_S,_W);pl?_pl.set(1,-.6,.1):_pl.set(.75,-1,.25);if(pl)_S.y+=.05;ikArm(b,"R",_S,_W,_Qh,_pl);
 if(L){_fh.c.copy(_fL);_fh.F.copy(L.F);_fh.P.copy(L.P);_fh.a=L.a;_fh.b=L.b*(1-lf)+.02*lf;if(lf>0){_fh.F.lerp(_v5.set(.5,.35,-.8),lf).normalize();_fh.P.lerp(_v5.set(.85,.45,.1),lf).normalize()}handAt("L",_fh,_fp,_fq,_W,_Qh);sh(7,0,0,0,_S);fpS(_S,_W);pl?_pl.set(-1,-.6,.1):_pl.set(-.8,-1,.3);if(pl)_S.y+=.05;ikArm(b,"L",_S,_W,_Qh,_pl)}
 else{const q=G.slT>0?sin(clamp(1-G.slT/G.slD,0,1)*PI):0;_W.set(-.21-q*.05+bx,-.30-q*.06+by-sw*.2,-.30+q*.05);handQ(_Qh,"L",_v1.set(.42,.52,-.74).normalize().clone(),_v5.set(.75,-.1,.6).normalize().clone());sh(7,0,0,0,_S);fpS(_S,_W);_pl.set(-.8,-1,.3);ikArm(b,"L",_S,_W,_Qh,_pl)}}
// yelka ko'rinmaydi: qo'l yetmasa oldinga suriladi
function fpS(S,W){_v4.subVectors(W,S);const d=_v4.length(),m=.965*(ARM.L.lu+ARM.L.lf);if(d>m)S.addScaledVector(_v4,(d-m)/d)}
// zatvor o'z o'qi atrofida buriladi
function boltTurn(m,w,a){const y=w.by??.0;m.rotation.z=a;m.position.x=sin(a)*y;m.position.y=y-cos(a)*y}
function boltPt(p,w,a){const y=w.by??.0,x0=p.x,y0=p.y-y,c=cos(a),s=sin(a);p.x=x0*c-y0*s;p.y=y+x0*s+y0*c}
/* ---------- pichoq zarbasi ---------- */
function knife(hv){const w=WP[G.w];G.slK=hv?2:(G.slN=(G.slN||0)+1)&1;G.slD=G.slT=hv?w.rate*2.1:w.rate*1.25;G.cool=hv?w.rate*2.1:w.rate;G.insT=0;G.hitAt=G.slD*(hv?.34:.26);G.hv=hv;sfx("swing");if(ME)ME.sl=1;G.shake=max(G.shake,.05)}
function knifeHit(){const w=WP[G.w],A=aimRay(),L=w.rch*(G.hv?.85:1),X=V(1,0,0).applyQuaternion(cam.quaternion);let b=null;for(const a of[0,-.16,.16,-.34,.34]){const d=A.d.clone().addScaledVector(X,a).normalize(),h=aimHit(A.o,d,L);if(h.r&&(!b||!b.r||h.t<b.t))b={...h,d};else if(!b&&h.t<L)b={...h,d}}if(!b)return;const p=A.o.clone().addScaledVector(b.d,b.t);G.shake=max(G.shake,.25);
 if(!b.r){sfx("clang");sparks(p,7,5,[7,4,1.6],b.d.clone().negate(),2);return}G.hits++;let d=G.dmg*(G.hv?1.9:1);const r=b.r;if(r.e){let bk=false;if(r.e.yaw!=null&&r.e.t=="man")bk=abs(ANG(atan2(P.p.x-r.e.p.x,P.p.z-r.e.p.z)-r.e.yaw))>2;if(bk)d*=2.6;puffs(p,3,{c:[.34,.10,.07],a:.55,s:.22,g:2.2,l:.4,v:.9});sfx("stab");r.e.t=="man"&&G.map?hitMan(r.e,d,PLR,bk):hurtFoe(r.e,d*(r.h[2]<.3?.5:1),p,bk)}else if(r.q)hurtProp(r.q,d*2);else hurtBoss(r.b,d*2)}
