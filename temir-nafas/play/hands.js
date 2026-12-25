// Birinchi shaxs qo'llari: suyakli qo'lqopli qo'llar va yozib olingan harakatlar (qurol fazosida)
// Asl qo'l va harakatlar: DJMaesen (CC BY 4.0), shu o'yin uchun qayta hisoblangan
const FPA={ok:0},FPN=["arm","elbow","wrist","thumb1","thumb2","thumb3","point1","point2","point3","middle1","middle2","middle3","ring1","ring2","ring3","pink1","pink2","pink3"];
function needHands(){if(FPA.p)return FPA.p;return FPA.p=Promise.all([loadJS("m/fpa.js"),loadJS("m/fparm.js")]).then(()=>{const d=MESH.fpa;for(const k of["ar","sg","sr","pi"]){const c=d[k],s=atob(c.b),B=new Uint8Array(s.length);for(let i=0;i<s.length;i++)B[i]=s.charCodeAt(i);c.q=new Int16Array(B.buffer);delete c.b;FPA[k]=c}
 const L=FPA.loc=[],bd=FPA.bd=[];for(const s of["L","R"])for(let i=0;i<18;i++){const v=d.bind[s+"_"+FPN[i]];bd.push({p:V(v[0],v[1],v[2]),q:new T.Quaternion(v[3],v[4],v[5],v[6])})}
 for(let i=0;i<36;i++){const j=i%18,b=i-j;const p=j<1?-1:j<3?i-1:(j-3)%3?i-1:b+2;L.push(p<0?{p:-1}:{p,o:bd[i].p.clone().sub(bd[p].p).applyQuaternion(bd[p].q.clone().invert())})}
 FPA.l1=L[1].o.length();FPA.l2=L[2].o.length();FPA.inv=bd.map(b=>new T.Matrix4().compose(b.p,b.q,V(1,1,1)).invert());const g=FPA.geo=unp(MESH.fparm);g.boundingSphere=new T.Sphere(V(),9);delete MESH.fpa;delete MESH.fparm;FPA.ok=1})}
// klip kadrini o'qish
function fpaRead(k,t,R){const c=FPA[k],w=c.w,x=clamp(t*30,0,c.n-1),i=min(c.n-2,floor(x)),u=x-i,q=c.q,sc=c.sc,a=i*w,b=a+w;for(let j=0;j<w;j++)R[j]=(q[a+j]+(q[b+j]-q[a+j])*u)*sc[j]/32767;
 // kvaternion ishorasi kadrlar orasida almashsa, chiziqli aralashma buziladi
 for(let s=0,n=c.qi||(c.qi=qIdx(w)),l=n.length;s<l;s++){const j=n[s];if(q[a+j]*q[b+j]+q[a+j+1]*q[b+j+1]+q[a+j+2]*q[b+j+2]+q[a+j+3]*q[b+j+3]<0)for(let m=0;m<4;m++)R[j+m]=(q[a+j+m]*(1-u)-q[b+j+m]*u)*sc[j+m]/32767}return R}
function qIdx(w){const o=[3];for(const b of[7,85]){o.push(b+3,b+10,b+14);for(let i=0;i<15;i++)o.push(b+18+i*4)}for(let j=163;j<w;j+=7)o.push(j+3);return o}
// A ni B tomon u ulushga aralashtirish
function fpaMix(A,B,u,w){const n=qIdx.c||(qIdx.c={}),Q=n[w]||(n[w]=qIdx(w));for(const j of Q){let d=0;for(let m=0;m<4;m++)d+=A[j+m]*B[j+m];const s=d<0?-1:1;for(let m=0;m<4;m++)A[j+m]=A[j+m]*(1-u)+B[j+m]*u*s}let j=0;for(const q of Q){for(;j<q;j++)A[j]+=(B[j]-A[j])*u;j=q+4}for(;j<w;j++)A[j]+=(B[j]-A[j])*u;return A}
function mkHands(mat){const g=new T.Group,b=FPA.bd.map(()=>{const x=new T.Bone;x.matrixAutoUpdate=true;g.add(x);return x});const m=new T.SkinnedMesh(FPA.geo,mat);m.bind(new T.Skeleton(b,FPA.inv),new T.Matrix4);m.frustumCulled=false;g.add(m);return{g,b,m,S:[V(-.19,-.27,.02),V(.20,-.29,.06)]}}
const _h1=V(),_h2=V(),_h3=V(),_h4=V(),_h5=V(),_hS=V(),_hE=V(),_hW=V(),_hq=new T.Quaternion,_hr=new T.Quaternion,_he=new T.Quaternion,HZ=V(0,0,-1);
const qGet=(R,j,q)=>q.set(R[j],R[j+1],R[j+2],R[j+3]).normalize();
// R: klip qatori; gp,gq: qurol o'rni; of: [chap,o'ng] siljish {x,y,z}; dq: qo'shimcha burilish (qurol fazosida)
function handsPose(H,R,gp,gq,of,dq,noL){const b=H.b,L=FPA.loc;for(let s=0;s<2;s++){const o=s?85:7,B=s*18,f=of&&of[s];_hW.set(R[o],R[o+1],R[o+2]);qGet(R,o+3,_hq);const r=dq&&dq[s];if(r){_h1.copy(L[B+9].o).add(L[B+6].o).multiplyScalar(.5).applyQuaternion(_hq);_hW.add(_h1);_hq.premultiply(r);_h1.copy(L[B+9].o).add(L[B+6].o).multiplyScalar(.5).applyQuaternion(_hq);_hW.sub(_h1)}
  _hE.set(R[o+7],R[o+8],R[o+9]);if(f){_hW.x+=f[0];_hW.y+=f[1];_hW.z+=f[2];_hE.x+=f[0];_hE.y+=f[1];_hE.z+=f[2]}_hW.applyQuaternion(gq).add(gp);_hE.applyQuaternion(gq).add(gp);if(!s&&H.eo)_hE.add(H.eo);const wq=b[B+2].quaternion.copy(gq).multiply(_hq);if(!s&&H.ov&&H.ov.k>0){const u=H.ov;_hW.lerp(u.p,u.k);wq.slerp(u.q,u.k);_hE.lerp(_h5.set(u.p.x-.12,u.p.y-.22,u.p.z+.18),u.k)}armSolve(H,s,R,o,B,wq);
  for(let i=3;i<18;i++){const p=L[B+i].p,q=b[B+i].quaternion;qGet(R,o+18+(i-3)*4,q);q.premultiply(b[p].quaternion);b[B+i].position.copy(L[B+i].o).applyQuaternion(b[p].quaternion).add(b[p].position)}}}
// yelka-tirsak-bilak: _hW bilak, _hE tirsak ishorasi
function armSolve(H,s,R,o,B,wq){const b=H.b,l1=FPA.l1,l2=FPA.l2;_hS.copy(H.S[s]);_h1.subVectors(_hW,_hS);let d=_h1.length();const mx=(l1+l2)*.985;if(d>mx){_hS.addScaledVector(_h1,(d-mx)/d);d=mx}_h1.subVectors(_hW,_hS).normalize();const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),h=l1*sqrt(1-c*c);_h2.subVectors(_hE,_hS);_h2.addScaledVector(_h1,-_h2.dot(_h1)).normalize();_hE.copy(_hS).addScaledVector(_h1,l1*c).addScaledVector(_h2,h);
 b[B+2].position.copy(_hW);qGet(R,o+10,_he);_hr.copy(wq).multiply(_he);_h3.copy(HZ).applyQuaternion(_hr);_h4.subVectors(_hW,_hE).normalize();_he.setFromUnitVectors(_h3,_h4);b[B+1].quaternion.copy(_hr).premultiply(_he);b[B+1].position.copy(_hE);
 qGet(R,o+14,_he);_hr.copy(b[B+1].quaternion).multiply(_he);_h3.copy(HZ).applyQuaternion(_hr);_h4.subVectors(_hE,_hS).normalize();_he.setFromUnitVectors(_h3,_h4);b[B].quaternion.copy(_hr).premultiply(_he);b[B].position.copy(_hS)}
// qurol qismi: klipdagi siljish va burilishni o'z markazi atrofida qo'llash
function partPose(m,R,i,c,k=1){const j=163+i*7;qGet(R,j+3,m.quaternion);_h1.set(c[0],c[1],c[2]);_h2.copy(_h1).applyQuaternion(m.quaternion);m.position.set(c[0]-_h2.x+R[j]*k,c[1]-_h2.y+R[j+1]*k,c[2]-_h2.z+R[j+2]*k)}

// har askarning o'z yengi: gazlama rangi shu yerda beriladi
// yeng va qo'lqop har agentning o'z rangida; normal va AO umumiy
const ARMC={};let ARMG=null;
function armMat(s){let m=ARMC[s.id];if(m)return m;const z=TOUCH?"1":"",G=ARMG=ARMG||{n:mtex("m/fparmn"+z+".jpg",0),a:mtex("m/fparma"+z+".jpg",0)},d=mtex("m/fparm_"+s.id+"d"+z+".jpg",1);m=ARMC[s.id]=new T.MeshStandardMaterial({map:d,normalMap:G.n,roughnessMap:G.a,metalnessMap:G.a,aoMap:G.a,roughness:1,metalness:1,envMapIntensity:.75,aoMapIntensity:.9});m.ready=Promise.all([d.ready,G.n.ready,G.a.ready]);return m}
