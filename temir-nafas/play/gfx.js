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
 {f:[.40,.38,.62],a:[.06,.09,.30],b:[.42,.36,.66],l:[.98,.62,.68],d:[.20,.13,.27],s:[1,.90,.82]}];
let SD=SUN;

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
let ren,scene,cam,gscene,gcam,sun,dome,abyss,sheets=[],motes,lights=[],glErr="",W=1,H=1,scale=1;
const FS="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const POST={};let quad,qs,qc;
const shade=(f,u,x={})=>new T.ShaderMaterial({vertexShader:FS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,...x});
function pass(m,rt){quad.material=m;ren.setRenderTarget(rt);ren.render(qs,qc)}
let skyRT,pmrem,envRT,themeI=-1;const f3=a=>a.map(v=>v.toFixed(3)).join();
function setTheme(i){if(i===themeI)return;themeI=i;const th=THEMES[i];
 pass(shade(`varying vec2 u;const vec3 S=vec3(${SUN.map(v=>(v/hypot(...SUN)).toFixed(3))});
 float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+1.7;a*=.5;}return s;}
 float den(vec3 d){vec3 q=d*vec3(2.6,4.2,2.6)+11.;q+=1.5*vec3(fb(q),fb(q+4.),fb(q+9.));float c=fb(q);return smoothstep(.36+max(d.y,0.)*.34,.68+max(d.y,0.)*.34,c+.16*smoothstep(.5,.0,d.y));}
 void main(){float a=(u.x-.5)*6.2831853,b=(u.y-.5)*3.14159265;vec3 d=vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a));float sd=max(dot(d,S),0.);
  vec3 fog=vec3(${f3(th.f)});vec3 c=mix(vec3(${f3(th.b)}),vec3(${f3(th.a)}),pow(clamp(d.y*1.3,0.,1.),.6));c+=vec3(1.,.72,.45)*pow(sd,8.)*.35;
  float k=den(normalize(d+vec3(0,.02,0))),k2=den(normalize(d+S*.07));vec3 lit=mix(vec3(${f3(th.d)}),vec3(${f3(th.l)}),clamp(.55+(k-k2)*1.6+.35*sd,0.,1.));
  c=mix(c,lit,k*.95);c=mix(c,fog,smoothstep(.16,-.02,d.y));c+=vec3(1.,.55,.28)*pow(sd,5.)*.28;c+=vec3(1.,.8,.55)*9.*smoothstep(.9988,.9995,sd)*(1.-k*.8);
  c=mix(c,fog*.55,smoothstep(-.15,-.9,d.y));gl_FragColor=vec4(c,1.);}`,{}),skyRT);
 ren.setRenderTarget(null);skyRT.texture.mapping=T.EquirectangularReflectionMapping;const o=envRT;envRT=pmrem.fromEquirectangular(skyRT.texture);scene.environment=gscene.environment=envRT.texture;o&&o.dispose();
 scene.fog.color.setRGB(...th.f);sun.color.setRGB(...th.s);const u=abyss.material.uniforms;u.f.value.set(...th.f);u.l.value.set(...th.l);u.d.value.set(...th.d);sheets.forEach(m=>m.material.color.setRGB(...th.l.map(v=>v*.9)))}
function initGL(){
 if(!T)return glErr="3D kutubxona yuklanmadi. Internetni tekshirib, sahifani yangilang.";
 try{ren=new T.WebGLRenderer({canvas:document.getElementById("cv"),antialias:false,powerPreference:"high-performance"})}catch(e){return glErr="Brauzerda WebGL o‘chirilgan. Chrome yoki Edge’ning yangi versiyasida oching."}
 if(!ren.capabilities.isWebGL2)return glErr="Bu brauzer eskirgan. Chrome’ni yangilab, qayta oching.";
 ren.autoClear=false;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 qs=new T.Scene;qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
 textures();
 scene=new T.Scene;scene.fog=new T.FogExp2(0xffffff,.0068);cam=new T.PerspectiveCamera(72,1,.08,900);
 gscene=new T.Scene;gcam=new T.PerspectiveCamera(50,1,.01,10);gscene.add(gcam);
 skyRT=new T.WebGLRenderTarget(TOUCH?1536:2048,TOUCH?768:1024,{type:T.HalfFloatType,depthBuffer:false});pmrem=new T.PMREMGenerator(ren);
 dome=new T.Mesh(new T.SphereGeometry(600,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{s:{value:skyRT.texture}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform sampler2D s;void main(){vec3 d=normalize(p);gl_FragColor=vec4(texture2D(s,vec2(atan(d.x,d.z)/6.2831853+.5,asin(d.y)/3.14159265+.5)).rgb,1.);}"}));dome.renderOrder=-5;dome.frustumCulled=false;scene.add(dome);
 sun=new T.DirectionalLight(0xffd9b0,3.1);sun.castShadow=true;const sm=TOUCH?1024:2048;sun.shadow.mapSize.set(sm,sm);const sc=sun.shadow.camera;sc.left=sc.bottom=-36;sc.right=sc.top=36;sc.far=160;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);
 const gs=new T.DirectionalLight(0xffdcb8,2.6);gs.position.set(...SUN);gscene.add(gs,gs.target);
 for(let i=0;i<3;i++){const l=new T.PointLight(0xffa050,0,26,1.8);scene.add(l);lights.push(l)}
 lights.gun=new T.PointLight(0xffb060,0,3,1.5);gscene.add(lights.gun);
 // pastdagi chang dengizi
 abyss=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.ShaderMaterial({uniforms:{n:{value:NOISE},t:{value:0},f:{value:V()},l:{value:V()},d:{value:V()}},vertexShader:"varying vec2 p;varying float D;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;vec4 v=viewMatrix*w;D=length(v.xyz);gl_Position=projectionMatrix*v;}",
  fragmentShader:`varying vec2 p;varying float D;uniform sampler2D n;uniform float t;uniform vec3 f,l,d;void main(){vec2 q=p*.0042;float a=texture2D(n,q+vec2(t*.004,t*.002)).r,b=texture2D(n,q*2.7+a*.25-vec2(t*.007,0.)).g,c=texture2D(n,q*2.7+a*.25-vec2(t*.007,0.)+vec2(.012,.02)).g;float k=a*.6+b*.4;vec3 c3=mix(d,l*.9,clamp((k-.35)*2.4+(b-c)*2.5,0.,1.));gl_FragColor=vec4(mix(c3,f,1.-exp(-D*D*.00002)),1.);}`}));abyss.rotation.x=-PI/2;abyss.position.y=-34;scene.add(abyss);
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
function initPost(){
 const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 POST.rt=new T.WebGLRenderTarget(4,4,{...o,samples:TOUCH?2:4});POST.l=[0,1,2,3,4].map(()=>new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false}));
 POST.down=shade("varying vec2 u;uniform sampler2D s;uniform vec2 p;uniform float k;void main(){vec3 c=(texture2D(s,u+p).rgb+texture2D(s,u-p).rgb+texture2D(s,u+vec2(p.x,-p.y)).rgb+texture2D(s,u+vec2(-p.x,p.y)).rgb)*.25;if(k>0.){c=min(c,vec3(24.));float l=max(c.r,max(c.g,c.b));c*=max(0.,l-1.15)/max(l,.001);}gl_FragColor=vec4(c,1.);}",{s:{value:null},p:{value:new T.Vector2},k:{value:0}});
 POST.up=shade("varying vec2 u;uniform sampler2D s;uniform vec2 p;void main(){vec3 c=texture2D(s,u).rgb*4.;c+=(texture2D(s,u+vec2(p.x,0.)).rgb+texture2D(s,u-vec2(p.x,0.)).rgb+texture2D(s,u+vec2(0.,p.y)).rgb+texture2D(s,u-vec2(0.,p.y)).rgb)*2.;c+=texture2D(s,u+p).rgb+texture2D(s,u-p).rgb+texture2D(s,u+vec2(p.x,-p.y)).rgb+texture2D(s,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(c/16.,1.);}",{s:{value:null},p:{value:new T.Vector2}},{blending:T.AdditiveBlending,transparent:true});
 POST.out=shade(`varying vec2 u;uniform sampler2D s,b;uniform vec2 mv;uniform float t,hurt,ca,ex,fl;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 d=u-.5;float r=dot(d,d);vec3 c=vec3(0.);for(int i=0;i<5;i++){vec2 q=u+mv*(float(i)/4.-.5);vec2 e=d*r*ca;c+=vec3(texture2D(s,q+e).r,texture2D(s,q).g,texture2D(s,q-e).b);}c/=5.;
  c+=texture2D(b,u).rgb*.2;c+=vec3(1.,.85,.7)*fl;c*=ex;c=aces(c);c=mix(c,c*c*(3.-2.*c),.75);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12);c=mix(c*vec3(.93,.98,1.1),c*vec3(1.05,1.,.94),smoothstep(.1,.7,l));
  c*=1.-r*.95;c=mix(c,vec3(.55,.03,.02)*(l+.25),clamp(hurt*r*3.2,0.,.85));
  c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(u*1000.+t,vec2(12.98,78.23)))*43758.5)-.5)*.028;gl_FragColor=vec4(c,1.);}`,{s:{value:null},b:{value:null},mv:{value:new T.Vector2},t:{value:0},hurt:{value:0},ca:{value:.012},ex:{value:.8},fl:{value:0}})}
let ROT=false,wantLand=()=>true;
function resize(){const a=innerWidth,b=innerHeight,de=document.documentElement;ROT=TOUCH&&b>a&&wantLand();W=ROT?b:a;H=ROT?a:b;de.style.setProperty("--vw",W/100+"px");de.style.setProperty("--vh",H/100+"px");for(const[k,v]of[["rot",ROT],["nar",W<=640],["por",H>W],["low",H<=480]])de.classList.toggle(k,v);
 const p=min(devicePixelRatio||1,TOUCH?1.35:1.5)*scale;if(!ren)return;ren.setPixelRatio(p);ren.setSize(W,H,false);cam.aspect=gcam.aspect=W/H;cam.updateProjectionMatrix();gcam.updateProjectionMatrix();const w=max(8,floor(W*p)),h=max(8,floor(H*p));POST.rt.setSize(w,h);POST.l.forEach((r,i)=>r.setSize(max(2,w>>i+1),max(2,h>>i+1)))}
function draw(gun){
 ren.setRenderTarget(POST.rt);ren.clear();ren.render(scene,cam);
 if(gun){ren.clearDepth();ren.render(gscene,gcam)}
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
 a=FX.pm.geometry.attributes.position;c=FX.pm.geometry.attributes.c;const z=FX.pm.geometry.attributes.z;FX.pm.material.uniforms.h.value=H*ren.getPixelRatio()/(2*Math.tan(cam.fov*PI/360));
 FX.pf.forEach((s,i)=>{if(s.l>0){s.l-=dt;s.p.addScaledVector(s.v,dt);s.v.multiplyScalar(1-dt*1.6);const k=max(0,s.l/s.L),q=k*min(1,(1-k)*8+.3);a.setXYZ(i,s.p.x,s.p.y,s.p.z);c.setXYZW(i,s.c[0]*q,s.c[1]*q,s.c[2]*q,s.a*q);z.setXY(i,s.s*lerp(s.g,1,k),s.r+k)}else c.setXYZW(i,0,0,0,0),z.setXY(i,0,0)});a.needsUpdate=c.needsUpdate=z.needsUpdate=true;
 FX.db.forEach((s,i)=>{if(s.l>0){s.l-=dt;s.v.y-=16*dt;s.p.addScaledVector(s.v,dt);s.r.addScaledVector(s.w,dt);const k=s.s*min(1,s.l*2);_m.compose(s.p,_q.setFromEuler(_e.set(s.r.x,s.r.y,s.r.z)),_s.set(k,k,k))}else _m.makeScale(0,0,0);FX.dm.setMatrixAt(i,_m)});FX.dm.instanceMatrix.needsUpdate=true;
 for(const l of lights)l.intensity*=exp(-dt*9);lights.gun.intensity*=exp(-dt*30);
 const mu=motes.material.uniforms;mu.o.value.x+=dt*7;mu.o.value.y+=dt*.5*sin(t);mu.o.value.z+=dt*2;mu.c.value.copy(cam.position);
 abyss.material.uniforms.t.value=t;abyss.position.x=cam.position.x;abyss.position.z=cam.position.z;dome.position.copy(cam.position);
 for(const m of sheets){const u=m.userData;u.x+=u.v*dt;if(u.x>90)u.x=-90;let z=((-u.s-cam.position.z)%180-180)%180;m.position.set(u.x,u.y,cam.position.z+z);m.material.opacity=.3*sst(6,30,-z)*(1-sst(120,178,-z))}
 sun.target.position.set(0,0,cam.position.z-16);sun.position.set(SD[0]*80,SD[1]*80,cam.position.z-16+SD[2]*80)}
// uchayotgan o'qlar va izlarni bitta meshda chizish
function drawBolts(bolts,dt){let i=0;const put=(p,d,l,w,c)=>{if(i>=90)return;_q.setFromUnitVectors(_z,_s.copy(d).normalize());_m.compose(p,_q,_a.set(w,w,l));FX.bm.setMatrixAt(i,_m);FX.bm.instanceColor.setXYZ(i,...c);i++};
 for(const b of bolts)put(b.p,b.v,b.len||1.1,b.w||.09,b.c);
 FX.bl=FX.bl.filter(b=>{b.t+=dt;const k=b.t/.07;if(k>1)return false;_n.subVectors(b.b,b.a);const L=_n.length(),s=L*min(1,k*.9),l=min(L-s,9);if(l>0)put(_c.copy(b.a).addScaledVector(_n,(s+l/2)/L).clone(),_n.clone(),l,b.w,b.c);return true});
 FX.bm.count=i;FX.bm.instanceMatrix.needsUpdate=true;FX.bm.instanceColor.needsUpdate=true}
