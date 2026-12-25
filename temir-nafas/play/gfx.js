// Grafika: shakl yig'uvchi, materiallar, osmon, zarralar va yakuniy effektlar
const T=window.THREE;
const {sin,cos,abs,min,max,hypot,atan2,sqrt,floor,random,exp,acos,PI}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const damp=(a,b,k,dt)=>lerp(a,b,1-exp(-k*dt));
const rngOf=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const TOUCH=matchMedia("(pointer:coarse)").matches||/touch/.test(location.search);
const CALM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const SUN=[-.62,.52,-.42];
// osmon mavzulari: tuman, tepa, o'rta, yorug' bulut, soya bulut
const THEMES=[
 {f:[.50,.29,.26],a:[.10,.15,.36],b:[.50,.38,.52],l:[1.02,.60,.47],d:[.25,.15,.22],s:[1,.84,.70]},
 {f:[.55,.26,.13],a:[.03,.13,.42],b:[.32,.42,.62],l:[1.10,.54,.28],d:[.32,.13,.12],s:[1,.80,.58]},
 {f:[.36,.40,.50],a:[.04,.09,.22],b:[.30,.38,.52],l:[.78,.80,.90],d:[.14,.16,.25],s:[.88,.93,1]},
 {f:[.50,.15,.09],a:[.12,.03,.07],b:[.45,.16,.14],l:[1.05,.33,.17],d:[.17,.05,.06],s:[1,.66,.50]},
 {f:[.52,.45,.22],a:[.06,.16,.20],b:[.42,.46,.36],l:[1.00,.86,.46],d:[.22,.20,.12],s:[1,.93,.68]},
 {f:[.40,.38,.62],a:[.06,.09,.30],b:[.42,.36,.66],l:[.98,.62,.68],d:[.20,.13,.27],s:[1,.90,.82]},
 {f:[.80,.76,.70],a:[.05,.17,.46],b:[.34,.52,.78],l:[1.05,.98,.90],d:[.50,.50,.54],s:[1,.92,.80],cv:.17,g:.0024,i:2.5,ph:'s_town',hm:.62,hs:[.80,.87,1],hg:[.95,.80,.62],el:30,kk:1.15,gd:[.38,.32,.25],ex:.86,sa:.50,hz:[.62,2.6],sk:.93},
 {f:[.56,.66,.80],a:[.04,.17,.48],b:[.32,.54,.82],l:[1.08,1.04,1.0],d:[.48,.54,.62],s:[1,.93,.80],cv:.12,g:.0020,i:2.4,ph:'s_isl',hm:.38,hs:[.75,.86,1],hg:[.62,.62,.40],el:46,kk:1.0,gd:[.17,.19,.12],ex:.86,sa:.62,hz:[.45,2.8],sk:.94},
 {f:[.50,.52,.53],a:[.09,.13,.24],b:[.40,.40,.50],l:[1.02,.72,.50],d:[.20,.20,.26],s:[1,.80,.60],cv:.02,g:.0036,i:2.2,ph:'s_base',hm:.40,hs:[.80,.90,1],hg:[.8,.72,.58],el:21,kk:.62,gd:[.17,.16,.14],ex:.92}];
let SD=SUN,WD=null;

/* ---------- shakl yig'uvchi: hammasi bitta materialda chiziladi ---------- */
const colC={};
const lin=c=>colC[c]||(colC[c]=new T.Color(c).convertSRGBToLinear());
const _a=V(),_b=V(),_n=V(),_c=V();
class Geo{
 constructor(uv=.25){this.P=[];this.N=[];this.C=[];this.M=[];this.U=[];this.uv=uv;this.m=new T.Matrix4;this.st=[];this.k=0}
 push(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1){this.st.push(this.m.clone());this.m.multiply(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(s,s,s)));return this}
 pop(){this.m=this.st.pop();return this}
 vert(p,n,u,v,c,o){_a.copy(p).applyMatrix4(this.m);this.P.push(_a.x,_a.y,_a.z);_b.copy(n).transformDirection(this.m);this.N.push(_b.x,_b.y,_b.z);this.C.push(c.r,c.g,c.b);this.M.push(o.m??.45,o.r??.6,o.e??0,o.u??.3);this.U.push(u,v)}
 // tekis ko'pburchak; dir tashqariga qaragan yo'nalish
 poly(p,dir,c,o,tris){
  _n.subVectors(p[1],p[0]).cross(_c.subVectors(p[2],p[0]));if(_n.lengthSq()<1e-14&&p[3])_n.subVectors(p[2],p[0]).cross(_c.subVectors(p[3],p[0]));_n.normalize();
  const n=_n.clone(),f=n.dot(dir)<0;if(f)n.negate();
  const ax=abs(n.x),ay=abs(n.y),az=abs(n.z),k=this.k*.37,s=this.uv;
  const uv=q=>ay>=ax&&ay>=az?[q.x*s+k,q.z*s+k]:ax>=az?[q.z*s+k,q.y*s]:[q.x*s+k,q.y*s];
  if(!tris){tris=[];for(let i=1;i<p.length-1;i++)tris.push([0,i,i+1])}
  for(const t of tris){let q=[p[t[0]],p[t[1]],p[t[2]]];_a.subVectors(q[1],q[0]).cross(_b.subVectors(q[2],q[0]));if(_a.dot(n)<0)q=[q[0],q[2],q[1]];for(const w of q)this.vert(w,n,...uv(w),c,o)}
 }
 box(x,y,z,w,h,d,col,o={}){
  const c=lin(col),b=min(o.b||0,w*.45,h*.45,d*.45),r=o.t||[0,0,0];this.k++;this.push(x,y,z,...r);const H=[w/2,h/2,d/2];
  const mk=(a,s,e)=>{const u=(a+1)%3,v=(a+2)%3,q=[];for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const t=[0,0,0];t[a]=s*H[a];t[u]=i*(H[u]-b);t[v]=j*(H[v]-b);q.push(V(...t))}const n=[0,0,0];n[a]=s;this.poly(q,V(...n),c,e)};
  for(let a=0;a<3;a++)for(const s of[-1,1])mk(a,s,o);
  if(b){const e={...o,r:max(.2,(o.r??.6)-.12)};
   for(let a=0;a<3;a++){const u=(a+1)%3,v=(a+2)%3;for(const i of[-1,1])for(const j of[-1,1]){const q=[];for(const[s,k]of[[-1,0],[1,0],[1,1],[-1,1]]){const t=[0,0,0];t[a]=s*(H[a]-b);t[u]=i*(H[u]-(k?b:0));t[v]=j*(H[v]-(k?0:b));q.push(V(...t))}const n=[0,0,0];n[u]=i;n[v]=j;this.poly(q,V(...n),c,e)}}
   for(const i of[-1,1])for(const j of[-1,1])for(const k of[-1,1])this.poly([V(i*H[0],j*(H[1]-b),k*(H[2]-b)),V(i*(H[0]-b),j*H[1],k*(H[2]-b)),V(i*(H[0]-b),j*(H[1]-b),k*H[2])],V(i,j,k),c,e)}
  this.pop();return this}
 // [z,y] kontur, x bo'ylab qalinlik w
 prism(pts,w,x,col,o={}){
  const c=lin(col),b=o.b||0;let A=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];A+=p[0]*q[1]-q[0]*p[1]});if(A<0)pts=pts.slice().reverse();this.k++;
  const n=pts.length,en=pts.map((p,i)=>{const q=pts[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],l=hypot(dx,dy)||1;return[dy/l,-dx/l]});
  const ins=pts.map((p,i)=>{const e=en[(i+n-1)%n],f=en[i],k=1+e[0]*f[0]+e[1]*f[1],m=b/max(k,.4);return[p[0]-(e[0]+f[0])*m,p[1]-(e[1]+f[1])*m]});
  const tr=T.ShapeUtils.triangulateShape(ins.map(p=>new T.Vector2(p[0],p[1])),[]);
  for(const s of[-1,1]){this.poly(ins.map(p=>V(x+s*w/2,p[1],p[0])),V(s,0,0),c,o,tr);
   if(b)for(let i=0;i<n;i++){const j=(i+1)%n,h=x+s*(w/2-b);this.poly([V(h,pts[i][1],pts[i][0]),V(h,pts[j][1],pts[j][0]),V(x+s*w/2,ins[j][1],ins[j][0]),V(x+s*w/2,ins[i][1],ins[i][0])],V(s,en[i][1],en[i][0]),c,o)}}
  for(let i=0;i<n;i++){const j=(i+1)%n,h=w/2-b;this.poly([V(x-h,pts[i][1],pts[i][0]),V(x+h,pts[i][1],pts[i][0]),V(x+h,pts[j][1],pts[j][0]),V(x-h,pts[j][1],pts[j][0])],V(0,en[i][1],en[i][0]),c,o)}
  return this}
 cyl(ax,ay,az,bx,by,bz,r,col,o={}){
  const c=lin(col),A=V(ax,ay,az),B=V(bx,by,bz),D=B.clone().sub(A),L=D.length();D.normalize();const n=o.n||10,r2=o.r2??r;this.k++;
  const X=abs(D.y)>.9?V(1,0,0):V(0,1,0),Y=X.clone().cross(D).normalize();X.crossVectors(D,Y);const R=[];
  for(let i=0;i<=n;i++){const t=i/n*2*PI;R.push(X.clone().multiplyScalar(cos(t)).addScaledVector(Y,sin(t)))}
  const s=this.uv,cu=2*PI*r*s;
  for(let i=0;i<n;i++){const p=R[i],q=R[i+1],a=A.clone().addScaledVector(p,r),b=A.clone().addScaledVector(q,r),d=B.clone().addScaledVector(p,r2),e=B.clone().addScaledVector(q,r2),u=i/n*cu,v=(i+1)/n*cu,k=this.k*.31;
   this.vert(a,p,u,k,c,o);this.vert(b,q,v,k,c,o);this.vert(e,q,v,L*s+k,c,o);this.vert(a,p,u,k,c,o);this.vert(e,q,v,L*s+k,c,o);this.vert(d,p,u,L*s+k,c,o)}
  if(!o.open){const N=D.clone().negate();this.poly(R.slice(0,n).map(p=>A.clone().addScaledVector(p,r)),N,c,o);if(r2>.001)this.poly(R.slice(0,n).map(p=>B.clone().addScaledVector(p,r2)),D,c,o)}
  return this}
 geom(g,x,y,z,sx,sy,sz,rx,ry,rz,col,o={}){
  const c=lin(col),q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal,m=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m),a=V(),b=V();this.k++;
  for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i).applyMatrix4(m);b.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();this.vert(a.clone(),b.clone(),(a.x+a.z)*this.uv,a.y*this.uv,c,o)}return this}
 sph(x,y,z,r,col,o={}){return this.geom(SPH,x,y,z,r*(o.sx||1),r*(o.sy||1),r*(o.sz||1),0,0,0,col,o)}
 torus(x,y,z,R,r,rx,ry,col,o={}){return this.geom(new T.TorusGeometry(R,r,o.k||7,o.n||22),x,y,z,1,1,1,rx,ry,0,col,o)}
 build(){const g=new T.BufferGeometry,f=(k,a,n)=>g.setAttribute(k,new T.Float32BufferAttribute(a,n));f("position",this.P,3);f("normal",this.N,3);f("color",this.C,3);f("mr",this.M,4);f("uv",this.U,2);return g}
 mesh(mat=MAT,sh=true){const m=new T.Mesh(this.build(),mat);m.castShadow=sh;m.receiveShadow=true;return m}
}
// navbat bilan yig'iladigan shakl: uzoqdagi bo'laklar kadrni to'xtatmaydi
class Lazy{constructor(uv){this.g=new Geo(uv);this.q=[];this.i=0}
 run(ms){const t=performance.now();while(this.i<this.q.length){const[k,a]=this.q[this.i++];this.g[k](...a);if(!(this.i&7)&&performance.now()-t>ms)return false}return true}}
for(const k of["push","pop","box","prism","cyl","geom","sph","torus"])Lazy.prototype[k]=function(...a){this.q.push([k,a]);return this};
const SPH=T&&new T.SphereGeometry(1,20,14).toNonIndexed();

/* ---------- metall teksturasi ---------- */
let MAT,GMAT,NOISE;
function noiseTile(n,oct,seed){ // takrorlanadigan shovqin
 const r=rngOf(seed),out=new Float32Array(n*n);let amp=1,tot=0;
 for(let o=0;o<oct;o++){const f=4<<o,g=new Float32Array(f*f).map(()=>r());for(let y=0;y<n;y++){const v=y/n*f,j=floor(v),b=v-j,sb=b*b*(3-2*b),j0=(j%f)*f,j1=((j+1)%f)*f;for(let x=0;x<n;x++){const u=x/n*f,i=floor(u),a=u-i,sa=a*a*(3-2*a),i0=i%f,i1=(i+1)%f;out[y*n+x]+=amp*lerp(lerp(g[j0+i0],g[j0+i1],sa),lerp(g[j1+i0],g[j1+i1],sa),sb)}}tot+=amp;amp*=.55}
 for(let i=0;i<out.length;i++)out[i]/=tot;return out}
function textures(){
 const n=512,N1=noiseTile(n,7,3),N2=noiseTile(n,6,9),c=document.createElement("canvas");c.width=c.height=n;const x=c.getContext("2d",{willReadFrequently:true}),r=rngOf(5);
 x.fillStyle="#808080";x.fillRect(0,0,n,n);
 const rects=[[0,0,300,190],[300,0,212,120],[300,120,212,70],[0,190,140,322],[140,190,232,150],[372,190,140,210],[140,340,232,172],[372,400,140,112]];
 for(const[a,b,w,h]of rects){const s=118+floor(r()*22);x.fillStyle=`rgb(${s},${s},${s})`;x.fillRect(a,b,w,h);x.strokeStyle="#1c1c1c";x.lineWidth=3;x.strokeRect(a,b,w,h);x.strokeStyle="#a8a8a8";x.lineWidth=1.2;x.strokeRect(a+3,b+3,w-6,h-6);
  x.fillStyle="#c4c4c4";for(let i=a+12;i<a+w-6;i+=38)for(const j of[b+11,b+h-11]){x.beginPath();x.arc(i,j,2.6,0,7);x.fill()}}
 x.fillStyle="#303030";for(let i=0;i<5;i++)x.fillRect(410,225+i*13,64,5);
 for(let i=0;i<190;i++){const a=r()*n,b=r()*n,l=6+r()*46,t=r()*.7-.35;x.strokeStyle=r()<.5?"rgba(40,40,40,.5)":"rgba(215,215,215,.45)";x.lineWidth=.6+r()*.7;x.beginPath();x.moveTo(a,b);x.lineTo(a+l*cos(t),b+l*sin(t));x.stroke()}
 const H=x.getImageData(0,0,n,n).data,h=(i,j)=>H[(((j+n)%n)*n+(i+n)%n)*4]/255+N2[((j+n)%n)*n+(i+n)%n]*.28;
 const A=new Uint8Array(n*n*4),R=new Uint8Array(n*n*4),B=new Uint8Array(n*n*4),NO=new Uint8Array(n*n*4);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i,q=k*4,g=H[q]/255,s=N1[k],t=N2[k],a=clamp(.62+(g-.5)*.8+(t-.5)*.55,0,1)*255;
  A[q]=A[q+1]=A[q+2]=a;A[q+3]=255;R[q]=clamp((s-.24)*1.9+(g<.3?.25:0),0,1)*255;R[q+1]=clamp(.72+(t-.5)*1.1-(g-.5)*.4,.2,1)*255;R[q+2]=255;R[q+3]=255;
  let dx=(h(i-1,j)-h(i+1,j))*2.2,dy=(h(i,j-1)-h(i,j+1))*2.2,l=1/hypot(dx,dy,1);B[q]=(dx*l*.5+.5)*255;B[q+1]=(dy*l*.5+.5)*255;B[q+2]=(l*.5+.5)*255;B[q+3]=255;NO[q]=s*255;NO[q+1]=t*255;NO[q+2]=N1[(k*7+99)%(n*n)]*255;NO[q+3]=255}
 const mk=d=>{const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?2:8;t.needsUpdate=true;return t};
 NOISE=mk(NO);const tA=mk(A),tR=mk(R),tN=mk(B);
 const mat=dust=>{const m=new T.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1,map:tA,roughnessMap:tR,normalMap:tN,normalScale:new T.Vector2(.7,.7),envMapIntensity:1.05});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nattribute vec4 mr;varying vec4 vMR;varying vec3 vWN,vWQ;").replace("#include <begin_vertex>","#include <begin_vertex>\nvWQ=(modelMatrix*vec4(position,1.)).xyz;").replace("#include <beginnormal_vertex>","#include <beginnormal_vertex>\nvMR=mr;vWN=(modelMatrix*vec4(objectNormal,0.)).xyz;");
   s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec4 vMR;varying vec3 vWN,vWQ;").replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
    metalnessFactor*=vMR.x;roughnessFactor=clamp(roughnessFactor*vMR.y*1.3,.05,1.);
    float ru=smoothstep(1.-vMR.w*.85,1.12-vMR.w*.85,texelRoughness.r)*step(.001,vMR.w);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.06,.025),ru);metalnessFactor*=1.-ru;roughnessFactor=mix(roughnessFactor,.95,ru);
    float du=${dust.toFixed(2)}*smoothstep(.55,.95,normalize(vWN).y)*smoothstep(.34,.66,texture2D(roughnessMap,vWQ.xz*.043).r*.6+texture2D(roughnessMap,vWQ.xz*.19+.3).r*.4+texelRoughness.r*.12);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.24,.14),du);metalnessFactor*=1.-du;roughnessFactor=mix(roughnessFactor,.95,du);`)
    .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor*vMR.z;")};
  m.customProgramCacheKey=()=>"d"+dust;return m};
 MAT=mat(.55);GMAT=mat(0)}

/* ---------- sahna ---------- */
let hemi,ren,scene,cam,gscene,gcam,sun,dome,abyss,sheets=[],motes,lights=[],glErr="",W=1,H=1,scale=1;
const FS="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const POST={};let quad,qs,qc;
const shade=(f,u,x={})=>new T.ShaderMaterial({vertexShader:FS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,...x});
function pass(m,rt){quad.material=m;ren.setRenderTarget(rt);ren.render(qs,qc)}
let skyRT,pmrem,envRT,themeI=-1;const f3=a=>a.map(v=>v.toFixed(3)).join();
const SKY={};
function skyPhoto(th){const t=SKY[th.ph],S=SD,l=hypot(...S);pass(shade(`varying vec2 u;uniform sampler2D m;const vec3 S=vec3(${S.map(v=>(v/l).toFixed(4))});
 void main(){float a=(u.x-.5)*6.2831853,b=(u.y-.5)*3.14159265;vec3 d=vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a));float az=atan(d.x,d.z)-(${atan2(S[0],S[2]).toFixed(4)});
  vec3 c=pow(texture2D(m,vec2(fract(.5+${(th.su||.6).toFixed(3)}-.5-az/6.2831853),clamp(max(b,.012)/1.5707963,.004,.996))).rgb,vec3(2.2))*6.*${th.kk.toFixed(2)};
  vec3 fog=vec3(${f3(th.f)});float l0=dot(c,vec3(.25,.6,.15));c=mix(vec3(l0),c,${(th.sa||1).toFixed(3)});c=mix(c,fog*vec3(.93,.99,1.06),${(th.hz?th.hz[0]:0).toFixed(3)}*exp(-max(d.y,0.)*${(th.hz?th.hz[1]:3).toFixed(3)}));c=mix(c,fog,smoothstep(.10,-.01,d.y));float sd=max(dot(d,S),0.);c+=vec3(1.,.9,.74)*(14.*smoothstep(.99955,.9998,sd)+.35*pow(sd,220.));
  c=mix(c,vec3(${f3(th.gd)}),smoothstep(-.02,-.35,d.y));gl_FragColor=vec4(c,1.);}`,{m:{value:t}}),skyRT)}
function setTheme(i){if(i===themeI)return;themeI=i;const th=THEMES[i];SD=SUN;if(th.ph){const e=th.el*PI/180,h=hypot(SUN[0],SUN[2]);SD=[SUN[0]/h*cos(e),sin(e),SUN[2]/h*cos(e)]}
 if(th.ph&&SKY[th.ph])skyPhoto(th);else pass(shade(`varying vec2 u;const vec3 S=vec3(${SUN.map(v=>(v/hypot(...SUN)).toFixed(3))});
 float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+1.7;a*=.5;}return s;}
 float den(vec3 d){vec3 q=d*vec3(2.6,4.2,2.6)+11.;q+=1.5*vec3(fb(q),fb(q+4.),fb(q+9.));float c=fb(q);return smoothstep(.36+${(th.cv||0).toFixed(2)}+max(d.y,0.)*.34,.68+${(th.cv||0).toFixed(2)}+max(d.y,0.)*.34,c+.16*smoothstep(.5,.0,d.y));}
 void main(){float a=(u.x-.5)*6.2831853,b=(u.y-.5)*3.14159265;vec3 d=vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a));float sd=max(dot(d,S),0.);
  vec3 fog=vec3(${f3(th.f)});vec3 c=mix(vec3(${f3(th.b)}),vec3(${f3(th.a)}),pow(clamp(d.y*1.3,0.,1.),.6));c+=vec3(1.,.72,.45)*pow(sd,8.)*.35;
  float k=den(normalize(d+vec3(0,.02,0))),k2=den(normalize(d+S*.07));vec3 lit=mix(vec3(${f3(th.d)}),vec3(${f3(th.l)}),clamp(.55+(k-k2)*1.6+.35*sd,0.,1.));
  c=mix(c,lit,k*.95);c=mix(c,fog,smoothstep(.16,-.02,d.y));c+=vec3(1.,.55,.28)*pow(sd,5.)*.28;c+=vec3(1.,.8,.55)*9.*smoothstep(.9988,.9995,sd)*(1.-k*.8);
  c=mix(c,fog*.55,smoothstep(-.15,-.9,d.y));gl_FragColor=vec4(c,1.);}`,{}),skyRT);
 ren.setRenderTarget(null);skyRT.texture.mapping=T.EquirectangularReflectionMapping;const o=envRT;envRT=pmrem.fromEquirectangular(skyRT.texture);scene.environment=gscene.environment=envRT.texture;o&&o.dispose();
 scene.fog.color.setRGB(...th.f);scene.fog.density=th.g||.0068;sun.intensity=th.i||3.1;hemi.intensity=th.hm||0;if(th.hm){hemi.color.setRGB(...th.hs);hemi.groundColor.setRGB(...th.hg)}sun.color.setRGB(...th.s);abyss.material.uniforms.S.value.set(...SD).normalize();{const o=POST.out.uniforms,m=!!th.ph;o.gk.value=m?.30:.75;o.sk.value=th.sk||(m?1.06:1.12);o.ex.value=th.ex||.8;o.vg.value=m?.62:.95}const u=abyss.material.uniforms;u.f.value.set(...th.f);u.l.value.set(...th.l);u.d.value.set(...th.d);u.s.value.set(...th.b);u.k.value=(th.g||.0045)**2;sheets.forEach(m=>m.material.color.setRGB(...th.l.map(v=>v*.9)))}
// telefon: soya 17 o'rniga 4 namuna bilan silliq, bitta a.jpg uch marta emas bir marta o'qiladi
function fastGL(){const C=T.ShaderChunk,k="shadowmap_pars_fragment",s=C[k],i=s.indexOf("float getShadow("),j=s.indexOf("vec2 cubeToUV(");
 if(i>0&&j>i)C[k]=s.slice(0,i)+`float getShadow(sampler2D sm,vec2 sz,float bi,float rd,vec4 c){c.xyz/=c.w;c.z+=bi;if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>1.)return 1.;vec2 p=c.xy*sz-.5,f=fract(p),b=(floor(p)+.5)/sz,e=1./sz;
  vec4 h=vec4(texture2DCompare(sm,b,c.z),texture2DCompare(sm,b+vec2(e.x,0.),c.z),texture2DCompare(sm,b+vec2(0.,e.y),c.z),texture2DCompare(sm,b+e,c.z));f=smoothstep(0.,1.,f);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}\n\t`+s.slice(j);
 C.metalnessmap_fragment=C.metalnessmap_fragment.replace("texture2D( metalnessMap, vUv )","texelRoughness").replace("#ifdef USE_METALNESSMAP","#if defined(USE_METALNESSMAP)&&defined(USE_ROUGHNESSMAP)");
 C.aomap_fragment=C.aomap_fragment.replace("texture2D( aoMap, vUv2 ).r","AOT").replace("#ifdef USE_AOMAP","#ifdef USE_AOMAP\n#if defined(USE_METALNESSMAP)&&defined(USE_ROUGHNESSMAP)\n#define AOT texelRoughness.r\n#else\n#define AOT texture2D(aoMap,vUv2).r\n#endif");
 C.cube_uv_reflection_fragment=C.cube_uv_reflection_fragment.replace("float mipF = fract( mip );","if(roughness>.45){mip=floor(mip+.5);}\n\t\tfloat mipF = fract( mip );")}
function initGL(){if(T&&TOUCH)fastGL();
 if(!T)return glErr="3D kutubxona yuklanmadi. Internetni tekshirib, sahifani yangilang.";
 try{ren=new T.WebGLRenderer({canvas:document.getElementById("cv"),antialias:false,powerPreference:"high-performance"})}catch(e){return glErr="Brauzerda WebGL o‘chirilgan. Chrome yoki Edge’ning yangi versiyasida oching."}
 if(!ren.capabilities.isWebGL2)return glErr="Bu brauzer eskirgan. Chrome’ni yangilab, qayta oching.";
 ren.autoClear=false;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 qual(0);qs=new T.Scene;qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
 textures();
 scene=new T.Scene;scene.fog=new T.FogExp2(0xffffff,.0068);cam=new T.PerspectiveCamera(72,1,.08,2600);
 gscene=new T.Scene;gcam=new T.PerspectiveCamera(50,1,.01,10);gscene.add(gcam);
 skyRT=new T.WebGLRenderTarget(2048,1024,{type:T.HalfFloatType,depthBuffer:false});pmrem=new T.PMREMGenerator(ren);
 dome=new T.Mesh(new T.SphereGeometry(600,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{s:{value:skyRT.texture}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform sampler2D s;void main(){vec3 d=normalize(p);gl_FragColor=vec4(texture2D(s,vec2(atan(d.x,d.z)/6.2831853+.5,asin(d.y)/3.14159265+.5)).rgb,1.);}"}));dome.renderOrder=60;dome.frustumCulled=false;scene.add(dome);
 sun=new T.DirectionalLight(0xffd9b0,3.1);sun.castShadow=true;const sm=TOUCH?1024:2048;sun.shadow.mapSize.set(sm,sm);const sc=sun.shadow.camera;sc.left=sc.bottom=-36;sc.right=sc.top=36;sc.far=160;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);hemi=new T.HemisphereLight(0xffffff,0xffffff,0);scene.add(hemi);
 const gs=new T.DirectionalLight(0xffdcb8,2.6);gs.position.set(...SUN);gscene.add(gs,gs.target);lights.gs=gs;
 for(let i=0;i<2;i++){const l=new T.PointLight(0xffa050,0,26,1.8);scene.add(l);lights.push(l)}
 lights.gun=new T.PointLight(0xffb060,0,3,1.5);gscene.add(lights.gun);
 // pastdagi chang dengizi
 abyss=new T.Mesh(new T.PlaneGeometry(5200,5200),new T.ShaderMaterial({uniforms:{n:{value:NOISE},t:{value:0},f:{value:V()},l:{value:V()},d:{value:V()},s:{value:V()},k:{value:.00002},wm:{value:0},sk:{value:skyRT.texture},wv:{value:null},hm:{value:null},hd:{value:new T.Vector4(0,0,1,0)},S:{value:V(...SUN).normalize()}},transparent:true,vertexShader:"varying vec2 p;varying float D;varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;W=w.xyz;vec4 v=viewMatrix*w;D=length(v.xyz);gl_Position=projectionMatrix*v;}",
  fragmentShader:`varying vec2 p;varying float D;uniform sampler2D n;uniform float t;uniform vec3 f,l,d,s,S;uniform float k,wm;varying vec3 W;uniform sampler2D sk,wv;uniform highp sampler2D hm;uniform vec4 hd;void main(){if(wm>.5){vec3 e=cameraPosition-W;float D=length(e);e/=D;float fd=1./(1.+D*.018),ff=1./(1.+D*.09);
   float dep=5.;vec2 q=(W.xz+hd.xy)/max(hd.z,.01);if(hd.w>1.&&min(q.x,q.y)>0.&&max(q.x,q.y)<hd.w-1.01){ivec2 i=ivec2(floor(q));vec2 r=fract(q);dep=-mix(mix(texelFetch(hm,i,0).r,texelFetch(hm,i+ivec2(1,0),0).r,r.x),mix(texelFetch(hm,i+ivec2(0,1),0).r,texelFetch(hm,i+ivec2(1,1),0).r,r.x),r.y);float ed=min(min(q.x,q.y),hd.w-1.-max(q.x,q.y))*hd.z;dep=mix(5.,dep,smoothstep(0.,22.,ed));}
   #define WV(q) texture2D(wv,q).rg
   vec2 m=WV(p*.021+vec2(t*.010,t*.006))*.17+WV(p.yx*vec2(1.,-1.)*.047-vec2(t*.013,-t*.017)).yx*vec2(-1.,1.)*.20*mix(.5,1.,fd)+WV(p*.13+vec2(t*.030,-t*.022))*.24*fd+WV(p.yx*vec2(1.,-1.)*.41+vec2(t*.06,t*.045)).yx*vec2(-1.,1.)*.20*ff;
   vec3 N=normalize(vec3(-m.x,1.,-m.y));float F=.02+.98*pow(1.-max(dot(N,e),0.),5.);F*=mix(.62,1.,fd);
   vec3 r=reflect(-e,N);r.y=abs(r.y)+.015;r=normalize(r);vec3 rc=min(textureLod(sk,vec2(atan(r.x,r.z)/6.2831853+.5,asin(clamp(r.y,-1.,1.))/3.14159265+.5),0.).rgb,vec3(3.2));
   float am=dot(s,vec3(.33));vec3 dc=mix(vec3(.040,.150,.140),vec3(.010,.052,.066),1.-exp(-max(dep,0.)*.55))*am*1.25;
   vec3 c=mix(dc,rc,clamp(F,0.,1.));c+=vec3(1.,.88,.68)*pow(max(dot(reflect(-e,N),S),0.),260.)*5.;
   float fn=texture2D(n,p*.35+t*.02).r*.6+texture2D(n,p*1.3-t*.03).g*.4,wq=sin(t*.8+texture2D(n,p*.03).r*9.),sh=dep-.10-.10*wq,fo=smoothstep(.42,.0,sh)*smoothstep(.36,.60,fn)+smoothstep(.10,.0,abs(sh-.55-.16*wq))*smoothstep(.46,.66,fn)*.55;fo*=step(-.2,dep);
   c=mix(c,vec3(.80,.86,.88)*am*.95,clamp(fo,0.,.85));float al=clamp((1.-exp(-max(dep,0.)*1.5))+F*.55+fo,0.,1.)*smoothstep(-.02,.10,dep);
   vec3 hz=textureLod(sk,vec2(atan(-e.x,-e.z)/6.2831853+.5,.505),0.).rgb;float ds=smoothstep(140.,560.,D);gl_FragColor=vec4(mix(mix(f,hz,ds),c,exp(-D*D*k)*(1.-smoothstep(260.,640.,D))),al);return;}vec2 q=p*.0042;float a=texture2D(n,q+vec2(t*.004,t*.002)).r,b=texture2D(n,q*2.7+a*.25-vec2(t*.007,0.)).g,c=texture2D(n,q*2.7+a*.25-vec2(t*.007,0.)+vec2(.012,.02)).g;float k=a*.6+b*.4;vec3 c3=mix(d,l*.9,clamp((k-.35)*2.4+(b-c)*2.5,0.,1.));gl_FragColor=vec4(mix(c3,f,1.-exp(-D*D*.00002)),1.);}`}));abyss.rotation.x=-PI/2;abyss.position.y=-34;scene.add(abyss);
 // yumshoq dog' tekstura
 const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),r=rngOf(2);for(let i=0;i<46;i++){const a=r()*7,q=r()*30,R=14+r()*22,X=64+q*cos(a),Y=64+q*sin(a),g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,128,128)}
 const puff=new T.CanvasTexture(c);
 for(let i=0;i<(TOUCH?7:13);i++){const m=new T.Sprite(new T.SpriteMaterial({map:puff,color:new T.Color(1,.52,.33),transparent:true,opacity:.3,depthWrite:false,fog:false}));const s=26+r()*40;m.scale.set(s*1.7,s,1);m.userData={x:(r()-.5)*150,y:-16+r()*16,s:r()*180,v:2+r()*4};scene.add(m);sheets.push(m)}
 // havodagi chang chiziqlari
 const N=TOUCH?700:1700,a=new Float32Array(N*6),e=new Float32Array(N*2);for(let i=0;i<N;i++){const X=random()*44,Y=random()*24,Z=random()*44;a.set([X,Y,Z,X,Y,Z],i*6);e[i*2+1]=1}
 const mg=new T.BufferGeometry;mg.setAttribute("position",new T.BufferAttribute(a,3));mg.setAttribute("e",new T.BufferAttribute(e,1));
 motes=new T.LineSegments(mg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{o:{value:V()},v:{value:V(.35,.02,.1)},c:{value:V()}},vertexShader:"attribute float e;uniform vec3 o,v,c;varying float f;void main(){vec3 b=vec3(44.,24.,44.);vec3 p=mod(position+o-c,b)-b*.5;float l=length(p);f=(1.-smoothstep(10.,21.,l))*smoothstep(.8,3.,l)*(1.-e);p+=c-v*e*(.5+fract(position.x*9.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float f;void main(){gl_FragColor=vec4(vec3(1.,.72,.5)*f*.5,1.);}"}));motes.frustumCulled=false;scene.add(motes);
 initFX(puff);initPost()}

/* ---------- yakuniy effektlar ---------- */
// to'lqin: tasodifiy sinuslar yig'indisining qiyaligi, choksiz takrorlanadi
let WAVT=null;function waveTex(){if(WAVT)return WAVT;const N=256,r=rngOf(77),X=new Float32Array(N*N),Y=new Float32Array(N*N),sn=new Float32Array(N);for(let i=0;i<N;i++)sn[i]=Math.sin(i/N*2*PI);
 for(let q=0;q<64;q++){const k=1+q*.42,a=(r()-.5)*2.5+(q%5==0?PI/2:0),kx=Math.round(cos(a)*k),kz=Math.round(sin(a)*k);if(!kx&&!kz)continue;const l=hypot(kx,kz),A=1/Math.pow(l,.62),ph=floor(r()*N),gx=kx/l*A,gz=kz/l*A;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const v=sn[(kx*i+kz*j+ph)&255],c=v*(.75+.25*v*v),o=j*N+i;X[o]+=gx*c;Y[o]+=gz*c}}
 let mx=0;for(let i=0;i<N*N;i++)mx=max(mx,abs(X[i]),abs(Y[i]));const H=T.DataUtils.toHalfFloat,d=new Uint16Array(N*N*4),o1=H(1);for(let i=0;i<N*N;i++){d[i*4]=H(X[i]/mx);d[i*4+1]=H(Y[i]/mx);d[i*4+3]=o1}
 const t=WAVT=new T.DataTexture(d,N,N,T.RGBAFormat,T.HalfFloatType);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
function initPost(){
 const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 const dt=new T.DepthTexture(4,4,T.UnsignedIntType);POST.rt=new T.WebGLRenderTarget(4,4,{...o,samples:TOUCH?2:4,depthTexture:dt});POST.ao=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false}));
 POST.aoP=shade(`varying vec2 u;uniform sampler2D d;uniform vec4 P;uniform vec2 px;
  vec3 pos(vec2 q){float z=P.z*P.w/(P.w-texture2D(d,q).r*(P.w-P.z));return vec3((q*2.-1.)*P.xy*z,z);}
  void main(){vec3 p=pos(u);if(p.z>95.){gl_FragColor=vec4(1.,p.z,0.,1.);return;}
   vec3 r=pos(u+vec2(px.x,0.))-p,l=p-pos(u-vec2(px.x,0.)),t=pos(u+vec2(0.,px.y))-p,b=p-pos(u-vec2(0.,px.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b;vec3 n=normalize(cross(dy,dx));if(n.z>0.)n=-n;
   float R=1.15,s=min(R/(p.z*P.y)*.5,.16),a=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.;
   for(int i=0;i<${TOUCH?8:12};i++){float k=(float(i)+.5)/${TOUCH?"8.":"12."},g=a+float(i)*2.39996;vec3 v=pos(u+vec2(cos(g)*P.y/P.x,sin(g))*s*k)-p;float q=dot(v,v),e=dot(v,n)-.012*p.z*.25-.015;o+=max(0.,e)/(q+.06)*smoothstep(R*R*1.6,0.,q)*sqrt(q+.06);}
   gl_FragColor=vec4(clamp(1.-o*${TOUCH?".30":".20"},.3,1.),p.z,0.,1.);}`,{d:{value:dt},P:{value:new T.Vector4},px:{value:new T.Vector2}});
 POST.aoB=shade(`varying vec2 u;uniform sampler2D s;uniform vec2 p;void main(){vec2 c=texture2D(s,u).rg;float a=0.,w=0.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 q=texture2D(s,u+vec2(float(i),float(j))*p).rg;float k=exp(-abs(q.g-c.g)*3./(1.+c.g*.1));a+=q.r*k;w+=k;}gl_FragColor=vec4(a/w,c.g,0.,1.);}`,{s:{value:null},p:{value:new T.Vector2}});
 POST.aoM=shade("varying vec2 u;uniform sampler2D s;void main(){vec2 c=texture2D(s,u).rg;float a=pow(c.r,1.5);a=mix(a,1.,smoothstep(40.,95.,c.g));gl_FragColor=vec4(vec3(a)+vec3(.05,.02,0.)*(1.-a),1.);}",{s:{value:null}},{blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendEquation:T.AddEquation,transparent:true});POST.l=[0,1,2,3,4].map(()=>new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false}));
 POST.down=shade("varying vec2 u;uniform sampler2D s;uniform vec2 p;uniform float k;void main(){vec3 c=(texture2D(s,u+p).rgb+texture2D(s,u-p).rgb+texture2D(s,u+vec2(p.x,-p.y)).rgb+texture2D(s,u+vec2(-p.x,p.y)).rgb)*.25;if(k>0.){c=min(c,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=max(0.,l-1.15)/max(l,.001);}gl_FragColor=vec4(c,1.);}",{s:{value:null},p:{value:new T.Vector2},k:{value:0}});
 POST.up=shade("varying vec2 u;uniform sampler2D s;uniform vec2 p;void main(){vec3 c=texture2D(s,u).rgb*4.;c+=(texture2D(s,u+vec2(p.x,0.)).rgb+texture2D(s,u-vec2(p.x,0.)).rgb+texture2D(s,u+vec2(0.,p.y)).rgb+texture2D(s,u-vec2(0.,p.y)).rgb)*2.;c+=texture2D(s,u+p).rgb+texture2D(s,u-p).rgb+texture2D(s,u+vec2(p.x,-p.y)).rgb+texture2D(s,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(c/16.,1.);}",{s:{value:null},p:{value:new T.Vector2}},{blending:T.AdditiveBlending,transparent:true});
 POST.out=shade(`varying vec2 u;uniform sampler2D s,b;uniform vec2 mv,px;uniform float t,hurt,ca,ex,fl,gk,sk,vg,gr,up;
  vec3 tw(vec2 q){vec3 c=texture2D(s,q).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
  vec3 cr(vec2 q){vec2 z=1./px,p=q*z,b=floor(p-.5)+.5,f=p-b,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(b-1.)*px,m=(b+o)*px,e=(b+2.)*px;
   float k0=w12.x*w0.y,k1=w0.x*w12.y,k2=w12.x*w12.y,k3=w3.x*w12.y,k4=w12.x*w3.y;vec3 M=tw(m),A=tw(vec2(m.x,a.y)),B=tw(vec2(a.x,m.y)),C=tw(vec2(e.x,m.y)),D=tw(vec2(m.x,e.y));vec3 r=(A*k0+B*k1+M*k2+C*k3+D*k4)/(k0+k1+k2+k3+k4);
   r=clamp(r,min(M,min(min(A,B),min(C,D))),max(M,max(max(A,B),max(C,D))));return r/max(1.-max(r.r,max(r.g,r.b)),.004);}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=u-.5;float r=dot(d,d);vec3 c=vec3(0.);if(dot(mv,mv)<1e-7&&up>1.02){c=cr(u);}else if(dot(mv,mv)<1e-7){vec2 e=d*r*ca;c=vec3(texture2D(s,u+e).r,texture2D(s,u).g,texture2D(s,u-e).b);vec3 m=(texture2D(s,u+vec2(px.x,0.)).rgb+texture2D(s,u-vec2(px.x,0.)).rgb+texture2D(s,u+vec2(0.,px.y)).rgb+texture2D(s,u-vec2(0.,px.y)).rgb)*.25;c+=clamp((c-m)*.45,-c*.22,c*.22+.004);}else{for(int i=0;i<5;i++){vec2 q=u+mv*(float(i)/4.-.5);vec2 e=d*r*ca;c+=vec3(texture2D(s,q+e).r,texture2D(s,q).g,texture2D(s,q-e).b);}c/=5.;}
  c+=texture2D(b,u).rgb*.2;c+=vec3(1.,.85,.7)*fl;c*=ex;c=aces(c);c=mix(c,c*c*(3.-2.*c),gk);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,sk);c=mix(c*vec3(.93,.98,1.1),c*vec3(1.05,1.,.94),smoothstep(.1,.7,l));
  c*=1.-r*vg;c=mix(c,vec3(.55,.03,.02)*(l+.25),clamp(hurt*r*3.2,0.,.85));
  c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u*1000.+t,vec2(12.98,78.23)))*43758.5)-.5)*gr;gl_FragColor=vec4(c,1.);}`,{s:{value:null},b:{value:null},mv:{value:new T.Vector2},t:{value:0},hurt:{value:0},ca:{value:.012},ex:{value:.8},fl:{value:0},gk:{value:.75},sk:{value:1.12},vg:{value:.95},gr:{value:.028},up:{value:1},px:{value:new T.Vector2(1/1280,1/720)}})}
let RP=1,QL=0,shN=0;let ROT=false,wantLand=()=>true;
function resize(){const a=innerWidth,b=innerHeight,de=document.documentElement;ROT=TOUCH&&b>a&&wantLand();W=ROT?b:a;H=ROT?a:b;de.style.setProperty("--vw",W/100+"px");de.style.setProperty("--vh",H/100+"px");for(const[k,v]of[["rot",ROT],["nar",W<=640],["por",H>W],["low",H<=480]])de.classList.toggle(k,v);
 const R=devicePixelRatio||1,o=min(R,TOUCH?1.8:1.5),p=RP=min(R,TOUCH?1.4:1.5)*scale;if(!ren)return;POST.out.uniforms.up.value=o/p;ren.setPixelRatio(o);ren.setSize(W,H,false);cam.aspect=gcam.aspect=W/H;cam.updateProjectionMatrix();gcam.updateProjectionMatrix();const w=max(8,floor(W*p)),h=max(8,floor(H*p));POST.rt.setSize(w,h);POST.out.uniforms.px.value.set(1/w,1/h);POST.ao.forEach(r=>r.setSize(max(2,w>>1),max(2,h>>1)));POST.l.forEach((r,i)=>r.setSize(max(2,w>>i+1),max(2,h>>i+1)))}
function sunBox(r,m,b){const c=sun.shadow.camera;if(c.right===r)return;c.left=c.bottom=-r;c.right=c.top=r;c.far=220;c.updateProjectionMatrix();sun.shadow.normalBias=b;if(sun.shadow.mapSize.x!==m){sun.shadow.mapSize.set(m,m);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
// QL: 1 soya har ikkinchi kadrda, 2 chuqurlik soyasisiz va kichik nur, 3 yengil soya
function qual(q){QL=clamp(q,TOUCH?1:0,3);if(!ren)return;ren.shadowMap.autoUpdate=QL<1;ren.shadowMap.needsUpdate=true}
function draw(gun){if(QL)ren.shadowMap.needsUpdate=ren.shadowMap.needsUpdate||++shN%(QL>2?3:2)==0;
 ren.setRenderTarget(POST.rt);ren.clear();ren.render(scene,cam);
 if(WD&&POST.useAO!==false&&QL<2){const a=POST.aoP.uniforms,t=Math.tan(cam.fov*PI/360)/cam.zoom,r=POST.ao[0];a.P.value.set(t*cam.aspect,t,cam.near,cam.far);a.px.value.set(1/r.width,1/r.height);pass(POST.aoP,r);POST.aoB.uniforms.s.value=r.texture;POST.aoB.uniforms.p.value.set(1/r.width,1/r.height);pass(POST.aoB,POST.ao[1]);POST.aoM.uniforms.s.value=POST.ao[1].texture;pass(POST.aoM,POST.rt)}
 if(gun){ren.setRenderTarget(POST.rt);ren.clearDepth();ren.render(gscene,gcam)}
 let src=POST.rt;const D=POST.down.uniforms,U=POST.up.uniforms;
 POST.l.forEach((r,i)=>{D.s.value=src.texture;D.p.value.set(.5/r.width,.5/r.height);D.k.value=i?0:1;pass(POST.down,r);src=r});
 for(let i=POST.l.length-1;i>0;i--){const r=POST.l[i];U.s.value=r.texture;U.p.value.set(1/r.width,1/r.height);pass(POST.up,POST.l[i-1])}
 const o=POST.out.uniforms;o.s.value=POST.rt.texture;o.b.value=POST.l[0].texture;pass(POST.out,null)}

/* ---------- zarralar ---------- */
const FX={};
function initFX(puff){
 const n=TOUCH?380:800;FX.sp=[];for(let i=0;i<n;i++)FX.sp.push({l:0,p:V(),v:V()});FX.si=0;
 const g=new T.BufferGeometry;g.setAttribute("position",new T.BufferAttribute(new Float32Array(n*6),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(n*6),3));FX.sm=new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));FX.sm.frustumCulled=false;scene.add(FX.sm);
 const k=TOUCH?150:320;FX.pf=[];for(let i=0;i<k;i++)FX.pf.push({l:0,p:V(),v:V(),c:[0,0,0],a:0,s:1,g:1,L:1});FX.pi=0;
 const h=new T.BufferGeometry;h.setAttribute("position",new T.BufferAttribute(new Float32Array(k*3),3));h.setAttribute("c",new T.BufferAttribute(new Float32Array(k*4),4));h.setAttribute("z",new T.BufferAttribute(new Float32Array(k*2),2));
 FX.pm=new T.Points(h,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{m:{value:puff},h:{value:600}},vertexShader:"attribute vec4 c;attribute vec2 z;varying vec4 k;varying float r;uniform float h;void main(){k=c;r=z.y;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(z.x*h/max(-v.z,.3),700.);}",fragmentShader:"varying vec4 k;varying float r;uniform sampler2D m;void main(){vec2 q=gl_PointCoord-.5;float s=sin(r),c=cos(r);q=mat2(c,-s,s,c)*q+.5;float a=texture2D(m,q).a;gl_FragColor=vec4(k.rgb*a,k.a*a);}"}));FX.pm.frustumCulled=false;scene.add(FX.pm);
 const d=70;FX.db=[];for(let i=0;i<d;i++)FX.db.push({l:0,p:V(),v:V(),r:V(),w:V(),s:1});FX.di=0;const dg=new Geo;dg.box(0,0,0,1,.5,.8,"#5b4a40",{b:.12,u:.6});FX.dm=new T.InstancedMesh(dg.build(),MAT,d);FX.dm.frustumCulled=false;scene.add(FX.dm);
 // o'q izlari
 FX.bl=[];const bg=new T.BoxGeometry(1,1,1);FX.bm=new T.InstancedMesh(bg,new T.MeshBasicMaterial({fog:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),90);FX.bm.frustumCulled=false;for(let i=0;i<90;i++)FX.bm.setColorAt(i,new T.Color(1,1,1));scene.add(FX.bm);
 FX.li=0}
const _m=new T.Matrix4,_q=new T.Quaternion,_s=V(),_e=new T.Euler,_z=V(0,0,1);
function sparks(p,n,sp,col=[6,2.6,.8],dir,up=2){for(let i=0;i<n;i++){const s=FX.sp[FX.si=(FX.si+1)%FX.sp.length];s.p.copy(p);s.v.set(random()-.5,random()-.5,random()-.5).normalize().multiplyScalar(sp*(.3+random()));if(dir)s.v.addScaledVector(dir,sp*.7);s.v.y+=random()*up;s.l=s.L=.2+random()*.55;s.c=col}}
function puffs(p,n,o){for(let i=0;i<n;i++){const s=FX.pf[FX.pi=(FX.pi+1)%FX.pf.length],j=o.j||0;s.p.set(p.x+(random()-.5)*j,p.y+(random()-.5)*j,p.z+(random()-.5)*j);s.v.set((random()-.5)*(o.v||1),(random()-.3)*(o.v||1)+(o.up||0),(random()-.5)*(o.v||1));s.c=o.c;s.a=o.a;s.s=o.s*(.7+random()*.6);s.g=o.g||1;s.l=s.L=o.l*(.6+random()*.7);s.r=random()*6}}
function debris(p,n,v){for(let i=0;i<n;i++){const s=FX.db[FX.di=(FX.di+1)%FX.db.length];s.p.copy(p);s.v.set((random()-.5)*v,random()*v*.8,(random()-.5)*v);s.w.set(random()*9-4,random()*9-4,random()*9-4);s.s=.12+random()*.4;s.l=2.4}}
function light(p,i,c=0xff9a48,d=26){const l=lights[FX.li=(FX.li+1)%2];l.position.copy(p);l.intensity=i;l.color.set(c);l.distance=d}
function boomFX(p,s=1){sparks(p,floor(46*s),15*s,[9,3.4,.8],null,6);puffs(p,floor(9*s),{c:[5,1.7,.35],a:0,s:2.6*s,g:2.4,l:.35,v:5*s,j:s});puffs(p,floor(10*s),{c:[.12,.07,.055],a:.85,s:2.8*s,g:2.2,l:1.7,v:4*s,up:1.6,j:1.6*s});debris(p,floor(9*s),13);light(p,26*s,0xff8a38,34)}
function tracer(a,b,col,w=.022){if(FX.bl.length<60)FX.bl.push({a:a.clone(),b:b.clone(),t:0,c:col,w})}
function stepFX(dt,t){
 let a=FX.sm.geometry.attributes.position,c=FX.sm.geometry.attributes.color;
 FX.sp.forEach((s,i)=>{if(s.l>0){s.l-=dt;s.v.y-=14*dt;s.v.multiplyScalar(1-dt*1.2);s.p.addScaledVector(s.v,dt);const k=max(0,s.l/s.L);a.setXYZ(i*2,s.p.x,s.p.y,s.p.z);a.setXYZ(i*2+1,s.p.x-s.v.x*.028,s.p.y-s.v.y*.028,s.p.z-s.v.z*.028);c.setXYZ(i*2,s.c[0]*k,s.c[1]*k,s.c[2]*k);c.setXYZ(i*2+1,0,0,0)}else if(s.l>-9){s.l=-10;c.setXYZ(i*2,0,0,0);c.setXYZ(i*2+1,0,0,0);a.setXYZ(i*2,0,-999,0);a.setXYZ(i*2+1,0,-999,0)}});a.needsUpdate=c.needsUpdate=true;
 a=FX.pm.geometry.attributes.position;c=FX.pm.geometry.attributes.c;const z=FX.pm.geometry.attributes.z;FX.pm.material.uniforms.h.value=H*RP/(2*Math.tan(cam.fov*PI/360));
 FX.pf.forEach((s,i)=>{if(s.l>0){s.l-=dt;s.p.addScaledVector(s.v,dt);s.v.multiplyScalar(1-dt*1.6);const k=max(0,s.l/s.L),q=k*min(1,(1-k)*8+.3);a.setXYZ(i,s.p.x,s.p.y,s.p.z);c.setXYZW(i,s.c[0]*q,s.c[1]*q,s.c[2]*q,s.a*q);z.setXY(i,s.s*lerp(s.g,1,k),s.r+k)}else c.setXYZW(i,0,0,0,0),z.setXY(i,0,0)});a.needsUpdate=c.needsUpdate=z.needsUpdate=true;
 FX.db.forEach((s,i)=>{if(s.l>0){s.l-=dt;s.v.y-=16*dt;s.p.addScaledVector(s.v,dt);s.r.addScaledVector(s.w,dt);const k=s.s*min(1,s.l*2);_m.compose(s.p,_q.setFromEuler(_e.set(s.r.x,s.r.y,s.r.z)),_s.set(k,k,k))}else _m.makeScale(0,0,0);FX.dm.setMatrixAt(i,_m)});FX.dm.instanceMatrix.needsUpdate=true;
 for(const l of lights)l.intensity*=exp(-dt*9);lights.gun.intensity*=exp(-dt*30);
 const mu=motes.material.uniforms;mu.o.value.x+=dt*7;mu.o.value.y+=dt*.5*sin(t);mu.o.value.z+=dt*2;mu.c.value.copy(cam.position);
 abyss.material.uniforms.t.value=t;abyss.position.x=cam.position.x;abyss.position.z=cam.position.z;dome.position.copy(cam.position);
 if(!WD)for(const m of sheets){const u=m.userData;u.x+=u.v*dt;if(u.x>90)u.x=-90;let z=((-u.s-cam.position.z)%180-180)%180;const hm=mode=="home";m.position.set(u.x,hm?m.scale.y*.5:u.y,cam.position.z+z);m.material.opacity=(hm?.17:.3)*sst(6,30,-z)*(1-sst(120,178,-z))}
 if(WD){cam.getWorldDirection(_a);const h=hypot(_a.x,_a.z)||1,x=Math.round((cam.position.x+_a.x/h*(TOUCH?20:30))/2)*2,z=Math.round((cam.position.z+_a.z/h*(TOUCH?20:30))/2)*2,y=min(cam.position.y,20)-2;sun.target.position.set(x,y,z);sun.position.set(x+SD[0]*110,y+SD[1]*110,z+SD[2]*110)}else{sun.target.position.set(0,0,cam.position.z-16);sun.position.set(SD[0]*80,SD[1]*80,cam.position.z-16+SD[2]*80)}}
// uchayotgan o'qlar va izlarni bitta meshda chizish
function drawBolts(bolts,dt){let i=0;const put=(p,d,l,w,c)=>{if(i>=90)return;_q.setFromUnitVectors(_z,_s.copy(d).normalize());_m.compose(p,_q,_a.set(w,w,l));FX.bm.setMatrixAt(i,_m);FX.bm.instanceColor.setXYZ(i,...c);i++};
 for(const b of bolts)put(b.p,b.v,b.len||1.1,b.w||.09,b.c);
 FX.bl=FX.bl.filter(b=>{b.t+=dt;const k=b.t/.07;if(k>1)return false;_n.subVectors(b.b,b.a);const L=_n.length(),s=L*min(1,k*.9),l=min(L-s,9);if(l>0)put(_c.copy(b.a).addScaledVector(_n,(s+l/2)/L).clone(),_n.clone(),l,b.w,b.c);return true});
 FX.bm.count=i;FX.bm.instanceMatrix.needsUpdate=true;FX.bm.instanceColor.needsUpdate=true}
