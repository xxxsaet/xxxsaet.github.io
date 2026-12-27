// O'yin mantig'i: step(dt) dunyoni yuritadi, render() chizadi
const {sin,cos,abs,min,max,hypot,atan2,sqrt,floor,random,exp}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const angd=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const $=i=>document.getElementById(i),dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- saqlash ---------- */
const KEY="qor-boroni-v1";
let SV={stars:{},coins:0,up:{},sec:{},mute:false,sens:1};
try{SV=Object.assign(SV,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
// eski yulduzlar Oson rejimda olingan deb hisoblanadi; SV.stars missiya ochilishini belgilaydi
if(!SV.md)SV.md={e:Object.assign({},SV.stars),n:{},h:{}};
/* Rejimlar: dmg zarar, hp dushman joni, n dushman soni, see ko'rish, cd otish oralig'i, sp tarqalish,
   rg o'zi to'lish, rf gulxan yonida to'lish, med dori ehtimoli, st yulduz vaqti, ok yulduz uchun jon, T poyga vaqti, gm tanga */
const MODES={
 e:{n:"Oson",d:"Jon asta-sekin o‘zi to‘ladi. Dushman kamroq zarar yetkazadi.",dmg:.9,hp:1,n_:1,see:1,cd:1,sp:1,rg:2.5,rf:8,med:.24,box:1,st:1,ok:.4,T:1,tk:.15,gm:1,help:1},
 n:{n:"Normal",d:"Jon o‘zi to‘lmaydi: gulxan yoki dori kerak.",dmg:1.25,hp:1.15,n_:1.15,see:1.2,cd:.9,sp:.8,rg:0,rf:4,med:.18,box:2,st:.75,ok:.55,T:.78,tk:.15,gm:1.5,help:0},
 h:{n:"Qiyin",d:"Jonni faqat dori to‘ldiradi. Dushman ko‘p, kuchli va aniq otadi.",dmg:1.65,hp:1.4,n_:1.35,see:1.6,cd:.75,sp:.6,rg:0,rf:0,med:.12,box:2,st:.55,ok:.7,T:.62,tk:.12,gm:2.5,help:0}};
if(!MODES[SV.diff])SV.diff="n";
const cnt=n=>max(1,Math.round(n*G.D.n_)),starT=(m,D)=>Math.round(T[m.t].star(m.c)*D.st/5)*5;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
const done=()=>Object.keys(SV.stars).length,secN=()=>Object.keys(SV.sec).length;
const upl=k=>SV.up[k]||0;
const UPS=[["dmg","O‘q kuchi","Har daraja zararni 12% oshiradi"],["hp","Zirhli kamzul","Har daraja jonga 15 qo‘shadi"],["coat","Issiq po‘stin","Sovuq 11% sekinroq o‘tadi"],["boots","Yengil etik","Yugurish tezligi 4% oshadi"],["nade","Granata xaltasi","Har missiyada yana bitta granata"]];
const COST=[40,80,140,220,320];
const GUNS=[{n:"To‘pponcha",dmg:17,rate:.23,mag:14,rel:1,spr:.006,need:0},{n:"Avtomat",dmg:12,rate:.095,mag:34,rel:1.5,spr:.016,need:3},{n:"Qo‘shotar",dmg:10,pel:9,rate:.72,mag:6,rel:1.8,spr:.06,need:12},{n:"Snayper",dmg:110,rate:1.05,mag:5,rel:2,spr:.001,zoom:17,need:25},{n:"Plazma to‘pi",dmg:52,rate:.34,mag:16,rel:1.5,spr:.004,blast:3.4,need:999}];
const REW=[[10,"Oltin qurol","Barcha o‘qlar 15% kuchliroq"],[30,"Bo‘ri hamroh","Sodiq bo‘ri yoningizda jang qiladi"],[60,"Qora zirh","Jonga yana 30 qo‘shiladi"],[90,"Plazma to‘pi","Portlaydigan maxfiy qurol"]];
const hasGun=i=>i==4?secN()>=90:done()>=GUNS[i].need;

/* ---------- ovoz ---------- */
let AC,wg,wf,NB;
function audio(){if(AC||SV.mute)return;try{AC=new(window.AudioContext||webkitAudioContext);NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;
 const s=AC.createBufferSource();s.buffer=NB;s.loop=true;wf=AC.createBiquadFilter();wf.type="bandpass";wf.Q.value=.8;wg=AC.createGain();wg.gain.value=0;s.connect(wf).connect(wg).connect(AC.destination);s.start()}catch(e){AC=null}}
function nz(f,v,t,f2=f*.3,type="lowpass"){if(!AC||SV.mute)return;const n=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;b.type=type;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(max(30,f2),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(AC.destination);s.start(n,random());s.stop(n+t)}
function tn(f,v,t,f2=f,type="sine",del=0){if(!AC||SV.mute)return;const n=AC.currentTime+del,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(max(20,f2),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+t)}
const SFX={gun0:()=>{nz(2600,.3,.12);tn(240,.2,.08,70,"square")},gun1:()=>{nz(3200,.22,.09);tn(190,.14,.06,60,"square")},gun2:()=>{nz(1700,.55,.32);tn(110,.35,.2,40,"square")},gun3:()=>{nz(4200,.5,.5,200);tn(150,.35,.25,40,"sawtooth")},gun4:()=>tn(900,.18,.22,140,"sawtooth"),
 bolt:()=>tn(520,.06,.14,180,"square"),hit:()=>tn(1300,.09,.05),crit:()=>tn(1900,.13,.09),kill:()=>{tn(420,.14,.1,640,"triangle");nz(900,.2,.2)},hurt:()=>{nz(500,.4,.2);tn(130,.25,.18,70)},boom:()=>{nz(700,.9,.9,60);tn(80,.6,.6,28)},rel:()=>{nz(3000,.1,.05,2000,"bandpass");setTimeout(()=>nz(2000,.13,.06,1500,"bandpass"),260)},
 get:()=>{tn(660,.12,.1);tn(990,.12,.15,990,"sine",.08)},howl:()=>{tn(300,.13,1.1,620);tn(600,.09,1,290,"sine",.8)},alert:()=>{tn(720,.12,.1,720,"square");tn(960,.12,.16,960,"square",.12)},ping:()=>tn(1250,.1,.12),secret:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.13,.3,f,"triangle",i*.1)),win:()=>[392,523,659,784].forEach((f,i)=>tn(f,.16,.5,f,"triangle",i*.13)),lose:()=>[330,262,196].forEach((f,i)=>tn(f,.16,.5,f,"triangle",i*.2)),roar:()=>{tn(110,.5,1,45,"sawtooth");nz(420,.6,1,90)},roll:()=>nz(500,.18,.25,200),warn:()=>tn(440,.12,.4,300,"triangle")};
const sfx=k=>AC&&SFX[k]();

/* ---------- sahna ---------- */
let ren,scene,cam,sun,hemi,fireL,lamp,muzL,dome,snow,flakes,peaks,world,terr,partM,tracers=[],feet,footI=0,noGL="";
const parts=[];for(let i=0;i<220;i++)parts.push({l:0});let pi=0;
function initGL(){
 if(!T3)return noGL="3D kutubxona yuklanmadi. Internetni tekshirib, sahifani yangilang.";
 try{ren=new T3.WebGLRenderer({canvas:$("cv"),antialias:true,powerPreference:"high-performance"})}catch(e){return noGL="Brauzeringizda WebGL o‘chirilgan. Chrome yoki Edge’da apparat tezlatishni yoqib ko‘ring."}
 ren.setPixelRatio(min(devicePixelRatio||1,1.6));ren.shadowMap.enabled=true;ren.shadowMap.type=T3.PCFSoftShadowMap;
 scene=new T3.Scene;scene.fog=new T3.FogExp2(0xffffff,.01);cam=new T3.PerspectiveCamera(62,1,.1,420);
 hemi=new T3.HemisphereLight(0xffffff,0x9fb9c8,.6);sun=new T3.DirectionalLight(0xffffff,.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const c=sun.shadow.camera;c.left=c.bottom=-34;c.right=c.top=34;c.far=130;sun.shadow.bias=-.002;
 fireL=new T3.PointLight(0xff8a3c,1.3,22,1.6);lamp=new T3.PointLight(0xffe2b0,0,30,1.3);muzL=new T3.PointLight(0xffc070,0,14,1.6);
 scene.add(hemi,sun,sun.target,fireL,lamp,muzL);
 dome=new T3.Mesh(new T3.SphereGeometry(300,24,14),new T3.ShaderMaterial({side:T3.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T3.Color},b:{value:new T3.Color},t:{value:0},au:{value:0},g:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"varying vec3 p;uniform vec3 a,b;uniform float t,au,g;void main(){float h=clamp(p.y*1.5,0.,1.);vec3 c=mix(b,a,pow(h,.65)*(1.-g*.7));float x=atan(p.x,p.z);float w=.33+.09*sin(x*3.+t*.25)+.05*sin(x*7.-t*.4);float r=smoothstep(w,w+.03,p.y)*exp(-(p.y-w)*6.);c+=au*r*(.65+.35*sin(x*42.+t))*mix(vec3(.1,.95,.6),vec3(.55,.3,.85),clamp((p.y-w)*3.,0.,1.));gl_FragColor=vec4(c,1.);}"}));dome.renderOrder=-2;scene.add(dome);
 peaks=new T3.Group;for(let k=0;k<2;k++){const v=[],R=k?205:240,n=64;for(let i=0;i<n;i++){const y=j=>(k?14:26)+(k?16:34)*abs(sin(j*1.7+k*2)*cos(j*.63+k))+7*sin(j*2.9);const j2=(i+1)%n,A=i/n*2*PI,B=(i+1)/n*2*PI;const p=[R*cos(A),-12,R*sin(A)],q=[R*cos(B),-12,R*sin(B)],r=[p[0],y(i),p[2]],s=[q[0],y(j2),q[2]];v.push(...p,...q,...r,...q,...s,...r)}
  const g=new T3.BufferGeometry;g.setAttribute("position",new T3.Float32BufferAttribute(v,3));const m=new T3.Mesh(g,new T3.MeshBasicMaterial({side:T3.DoubleSide,fog:false,depthWrite:false}));m.renderOrder=-1;peaks.add(m)}scene.add(peaks);
 // qor: chiziq bo'lib uchadi, shamol kuchaygan sari uzayadi
 const N=6500,a=new Float32Array(N*6),e=new Float32Array(N*2);for(let i=0;i<N;i++){const x=random()*56,y=random()*30,z=random()*56;a.set([x,y,z,x,y,z],i*6);e[i*2+1]=1}
 const sg=new T3.BufferGeometry;sg.setAttribute("position",new T3.BufferAttribute(a,3));sg.setAttribute("e",new T3.BufferAttribute(e,1));
 snow=new T3.LineSegments(sg,new T3.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{o:{value:new T3.Vector3},v:{value:new T3.Vector3},c:{value:new T3.Vector3},k:{value:.7}},vertexShader:"attribute float e;uniform vec3 o,v,c;varying float f;void main(){vec3 b=vec3(56.,30.,56.);vec3 p=mod(position+o-c,b)-b*.5;f=(1.-smoothstep(14.,27.,length(p)))*smoothstep(.6,2.5,length(p));p+=c-v*e;f*=1.-e*.75;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float f;void main(){gl_FragColor=vec4(1.,1.,1.,f*k);}"}));snow.frustumCulled=false;scene.add(snow);
 const fg=new T3.BufferGeometry,fa=new Float32Array(7000*3);for(let i=0;i<7000;i++)fa.set([random()*56,random()*30,random()*56],i*3);fg.setAttribute("position",new T3.BufferAttribute(fa,3));
 flakes=new T3.Points(fg,new T3.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:snow.material.uniforms,vertexShader:"uniform vec3 o,c;varying float f;void main(){vec3 b=vec3(56.,30.,56.);vec3 q=position+o*1.;q.x+=sin(o.y*.4+position.z)*.6;vec3 p=mod(q-c,b)-b*.5;float l=length(p);f=(1.-smoothstep(16.,27.,l))*smoothstep(1.,3.,l);vec4 m=viewMatrix*vec4(p+c,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((70.+70.*fract(position.x*7.))/-m.z,1.5,16.);}",fragmentShader:"varying float f;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,f*.9*(1.-smoothstep(.25,.5,d)));}"}));flakes.frustumCulled=false;scene.add(flakes);
 partM=new T3.InstancedMesh(new T3.TetrahedronGeometry(.16),new T3.MeshBasicMaterial({}),220);partM.frustumCulled=false;for(let i=0;i<220;i++)partM.setColorAt(i,new T3.Color(1,1,1));scene.add(partM);
 for(let i=0;i<30;i++){const m=new T3.Mesh(new T3.BoxGeometry(1,1,1),new T3.MeshBasicMaterial({color:0xfff0c0,transparent:true,fog:false}));m.visible=false;m.l=0;tracers.push(m);scene.add(m)}
 feet=new T3.InstancedMesh(new T3.CircleGeometry(.16,7).rotateX(-PI/2),new T3.MeshBasicMaterial({color:0x7fa3b8,transparent:true,opacity:.5,depthWrite:false}),180);feet.frustumCulled=false;scene.add(feet);
 world=new T3.Group;scene.add(world)}
const M4=T3&&new T3.Matrix4,Z4=T3&&new T3.Matrix4().makeScale(0,0,0),V=T3&&new T3.Vector3,V2=T3&&new T3.Vector3,Q0=T3&&new T3.Quaternion;

/* ---------- dunyo ---------- */
const fails={}; // yutqazgan sari jon biroz ko'payadi
let G=null,P=null,CC=CH[0];const inp={x:0,y:0,run:0,crouch:0,fire:0,aim:0,roll:0,nade:0,reload:0};
let yaw=0,pitch=-.05;
function rawH(x,z){const s=G.seed*.37;return CC.amp*(1.5*sin(x*.05+s)*cos(z*.043+s*2)+.5*sin(x*.11+z*.09+s))}
function H(x,z){const r=hypot(x,z);let h=rawH(x,z)*sst(9,26,r);if(G.lake){const d=hypot(x-G.lake.x,z-G.lake.z);h=lerp(-1,h,sst(G.lake.r,G.lake.r+9,d))}if(r>82)h+=min(34,(r-82)**1.2*.3)*(1+.4*sin(x*.13)*cos(z*.11));return h}
const onIce=(x,z)=>G.lake&&hypot(x-G.lake.x,z-G.lake.z)<G.lake.r+3&&H(x,z)<-.5;
const gy=(x,z)=>{const h=H(x,z);return G.lake&&h<-.5&&hypot(x-G.lake.x,z-G.lake.z)<G.lake.r+5?-.5:h};
function put(o,x,z,ry=0,y=0){o.position.set(x,gy(x,z)+y,z);o.rotation.y=ry;world.add(o);return o}
function clearWorld(){while(world.children.length){const o=world.children[0];world.remove(o);o.traverse(c=>{if(c.own){c.geometry.dispose();c.material.dispose()}if(c.isInstancedMesh)c.dispose()})}for(let i=0;i<180;i++)feet.setMatrixAt(i,Z4);feet.instanceMatrix.needsUpdate=true;parts.forEach(p=>p.l=0)}
function obs(x,z,r,h,k){G.obs.push({x,z,r,h,k})}
function spot(r0,r1,gap=9,tries=60){for(let i=0;i<tries;i++){const a=G.rng()*2*PI,r=lerp(r0,r1,sqrt(G.rng())),x=cos(a)*r,z=sin(a)*r;if(G.used.every(u=>hypot(u.x-x,u.z-z)>gap+(u.r||0))&&!(G.lake&&hypot(x-G.lake.x,z-G.lake.z)<G.lake.r+4&&G.rng()<.85)){const p={x,z};G.used.push(p);return p}if(i%12==11)gap*=.75}const p={x:cos(G.rng()*6)*r0,z:-r0};G.used.push(p);return p}
function beam(p,h=26){const m=new T3.Mesh(g_("beam",()=>{const g=new T3.CylinderGeometry(.5,.5,1,8,1,true);const c=[];const y=g.attributes.position;for(let i=0;i<y.count;i++)c.push(1,1,1);g.translate(0,.5,0);return g}),g_("beamM",()=>new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){gl_FragColor=vec4(.95,.25,.12,.5*(1.-y));}"})));m.scale.y=h;m.position.set(p.x,gy(p.x,p.z),p.z);world.add(m);return m}

function build(id,menu){
 const m=MS[id];CC=CH[m.c];clearWorld();
 G={m,id,menu,D:MODES[SV.diff],dk:SV.diff,seed:id+11,rng:rngOf(id*977+13),t:0,obs:[],used:[{x:0,z:0,r:6}],fires:[],hides:[],en:[],bolts:[],nades:[],picks:[],rolls:[],bombs:[],allies:[],rings:[],over:0,overT:0,kills:0,heads:0,coins:0,comboN:0,comboT:0,best:0,shots:0,spotted:0,gust:0,gustT:9,warned:0,noise:0,evT:14+random()*20,evDone:0,white:0,perk:{},hurt:0,shake:0,hold:0,found:0,toast:[],msgT:0,log:[]};
 const g=G,c=CC,R=G.rng;
 if(c.lake){const a=R()*6.28;G.lake={x:cos(a)*46,z:sin(a)*46,r:c.lake}}
 G.wa=R()*6.28;G.wind={x:cos(G.wa),z:sin(G.wa)};
 P={x:0,z:5,y:0,vx:0,vz:0,kx:0,kz:0,ry:PI,hp:0,mhp:100+upl("hp")*15+(secN()>=60?30:0),w:100,inv:0,crouch:0,roll:0,rollCd:0,gun:0,ammo:GUNS.map(x=>x.mag),cd:0,rel:0,nade:2+upl("nade"),hid:0,ph:0,regen:0,step:0,sled:null};P.mhp=floor(P.mhp*(1+(G.D.help?.2*min(3,fails[id]||0):0)));P.hp=P.mhp;yaw=0;pitch=-.06;
 for(let i=4;i>=0;i--)if(hasGun(i)&&i!=3&&i!=2){P.gun=i;break}
 // uy va gulxan
 const hs=[[0,-9,0],[-11,-5,.7],[11,-4,-.7],[-13,8,1.6],[13,9,-1.7]];for(let i=0;i<(menu?min(3,c.houses):c.houses);i++){const[x,z,r]=hs[i];put(SM.house(),x,z,r);world.children[world.children.length-1].add(SM.win());obs(x,z,2.9,5,"house")}
 if(menu)addFire(0,0,1);else addFire(0,0,1);
 T[m.t].init(m.c,m.k);
 const road=(x,z)=>G.gates&&G.gates.some((b,i)=>{const a=i?G.gates[i-1]:{x:0,z:5},dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1);return hypot(a.x+dx*t-x,a.z+dz*t-z)<6});
 if(c.station){if(!road(-14,-14)){put(SM.mast(),-14,-14);obs(-14,-14,1.8,16,"cont")}[[16,-12,.3],[-20,6,1.4],[22,8,-.8],[-2,-24,.1]].forEach(([x,z,r])=>{if(road(x,z)||G.used.some(u=>hypot(u.x-x,u.z-z)<7))return;put(SM.cont(),x,z,r);for(const k of[-2,0,2])obs(x+cos(r)*k,z-sin(r)*k,1.4,2.7,"cont");G.used.push({x,z,r:3})})}
 // qo'shimcha gulxanlar, butalar, sirli quti
 if(!menu){const nf=m.t=="race"?0:3;for(let i=0;i<nf;i++){const p=spot(26,66,18);addFire(p.x,p.z,1)}
  const nb=m.t=="hide"||m.t=="steal"?34:13;for(let i=0;i<nb;i++){const p=spot(10,72,5.5);G.hides.push(p);put(SM.bush(),p.x,p.z,R()*6)}
  if(m.t!="race"){const p=spot(28,72,8);const b=put(SM.crate(),p.x,p.z,R()*6);b.add(SM.crateg());b.scale.setScalar(.85);G.secret={x:p.x,z:p.z,o:b,t:0}}
  for(let i=0;i<4;i++){const p=spot(14,70,6);pick(p.x,p.z,i<2?"tea":"coin")}
  if(m.t!="race")for(let i=0;i<G.D.box;i++){const p=spot(16,60,6);pick(p.x,p.z,"med")}
 }
 // daraxt va toshlar
 const free=(x,z,r)=>hypot(x,z)>17&&!(G.lake&&hypot(x-G.lake.x,z-G.lake.z)<G.lake.r+5)&&G.used.every(u=>hypot(u.x-x,u.z-z)>r+(u.r||0)*.5+2)&&!road(x,z);
 const tr=[],rk=[];for(let i=0;i<c.trees*3&&tr.length<c.trees;i++){const a=R()*6.28,r=17+R()*78,x=cos(a)*r,z=sin(a)*r;if(free(x,z,1.5)&&tr.every(q=>hypot(q.x-x,q.z-z)>2.6)){const s=.75+R()*.8;tr.push({x,z,s,r:R()*6});if(r<90)obs(x,z,.45*s,6*s,"tree")}}
 for(let i=0;i<c.rocks*3&&rk.length<c.rocks;i++){const a=R()*6.28,r=17+R()*70,x=cos(a)*r,z=sin(a)*r;if(free(x,z,2.5)&&tr.every(q=>hypot(q.x-x,q.z-z)>2.5)){const s=1+R()*1.5;rk.push({x,z,s,r:R()*6});obs(x,z,1.05*s,1.7*s,"rock")}}
 inst(g_("treeG",()=>merge([[cyl(.7),"#6b4a35",0,.8,0,.5,1.8,.5],[cone(7),"#2c6a5a",0,2.4,0,3.4,2.6,3.4],[cone(7),"#35796a",0,3.8,0,2.7,2.3,2.7],[cone(7),"#418a79",0,5.1,0,1.9,2,1.9],[cone(7),"#ffffff",0,2.95,0,2.5,1.75,2.5],[cone(7),"#ffffff",0,4.3,0,1.95,1.55,1.95],[cone(7),"#ffffff",0,5.6,0,1.35,1.4,1.35]])),tr,1);
 inst(g_("rockG",()=>merge([[sph(0),"#71858f",0,.6,0,2.3,2.2,2],[sph(0),"#5e717b",.7,.35,.4,1.3,1.1,1.3],[sph(0),"#ffffff",-.05,1.35,-.05,1.7,.75,1.5]])),rk,1);
 if(c.aurora)for(let i=0;i<9;i++){const p=spot(24,76,8);put(SM.crystal(),p.x,p.z,R()*6);obs(p.x,p.z,1.1,4,"rock")}
 // yer
 terr=new T3.PlaneGeometry(270,270,108,108).rotateX(-PI/2);const pos=terr.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,H(pos.getX(i),pos.getZ(i)));
 const tg=terr.toNonIndexed();terr.dispose();tg.computeVertexNormals();const n=tg.attributes.normal,col=[],A=new T3.Color(c.shade),B=new T3.Color(c.snow).lerp(new T3.Color(c.shade),.16),X=new T3.Color;for(let i=0;i<n.count;i++){X.copy(A).lerp(B,sst(.86,.995,n.getY(i)));col.push(X.r,X.g,X.b)}tg.setAttribute("color",new T3.Float32BufferAttribute(col,3));
 const tm=new T3.Mesh(tg,new T3.MeshLambertMaterial({vertexColors:true}));tm.receiveShadow=true;tm.own=1;world.add(tm);
 if(G.lake){const ic=new T3.Mesh(new T3.CircleGeometry(G.lake.r+5,40).rotateX(-PI/2),new T3.MeshPhongMaterial({color:c.night?0x2f7f93:0x8fdcec,shininess:90,specular:0x99bbcc}));ic.position.set(G.lake.x,-.5,G.lake.z);ic.receiveShadow=true;ic.own=1;world.add(ic)}
 // qahramon
 P.u=human("p","#14566b","#8a5a3c",1);world.add(P.u.g);P.u.guns.forEach((o,i)=>o.visible=i==P.gun);
 if(m.t=="race"){P.sled=SM.sled();world.add(P.sled);P.sp=0;P.hd=atan2(G.gates[0].x,G.gates[0].z-5);yaw=P.hd+PI;P.ry=P.hd}
 if(secN()>=30&&!menu&&m.t!="race"){const w=wolf("ally","#c7d6de","#7ff6ff");w.x=2;w.z=7;w.cd=0;w.ph=0;G.pet=w;world.add(w.g)}
 // yorug'lik
 dome.material.uniforms.a.value.set(c.top);dome.material.uniforms.b.value.set(c.fog);dome.material.uniforms.au.value=c.aurora?.9:0;scene.fog.color.set(c.fog);
 hemi.color.set(c.night?"#8fb4e0":"#ffffff");hemi.groundColor.set(c.shade);hemi.intensity=c.hi*.9;sun.color.set(c.sun);sun.intensity=c.si*.82;lamp.intensity=c.night?1.1:0;
 peaks.children.forEach((k,i)=>k.material.color.set(c.fog).lerp(new T3.Color(c.top),i?.42:.24));
 P.y=gy(P.x,P.z);camera(1);G.st0=G.obs.length}
function inst(g,l,sh){if(!l.length)return;const m=new T3.InstancedMesh(g,VC,l.length);l.forEach((p,i)=>m.setMatrixAt(i,M4.compose(V.set(p.x,gy(p.x,p.z)-.1,p.z),Q0.setFromAxisAngle(V2.set(0,1,0),p.r),new T3.Vector3(p.s,p.s,p.s))));m.castShadow=!!sh;m.frustumCulled=false;world.add(m)}
function addFire(x,z,on){const o=put(SM.fire(),x,z),f=SM.flame();o.add(f);const F={x,z,o,f,on,fuel:100};f.visible=!!on;G.fires.push(F);return F}
function pick(x,z,k){const o=put(SM[k](),x,z);G.picks.push({x,z,k,o});return o}
const say=(s,t=2.6)=>{if(!G)return;G.toast=s;G.msgT=t};

/* ---------- dushmanlar ---------- */
const ET={grunt:{hp:42,sp:3.1,rg:27,h:1.9,r:.62,hy:1.72,hr:.34,coin:2,cd:1.9,burst:3,dmg:7},heavy:{hp:150,sp:2.2,rg:20,h:2.7,r:.95,hy:2.5,hr:.42,coin:5,cd:2.3,burst:6,dmg:7},sniper:{hp:36,sp:2.4,rg:62,h:2,r:.62,hy:1.8,hr:.36,coin:4,cd:3.2,dmg:26},drone:{hp:26,sp:5,rg:22,h:.9,r:.75,hy:.2,hr:.01,coin:3,cd:1.7,burst:2,dmg:6,fly:3.6},gold:{hp:70,sp:6.6,rg:0,h:1.7,r:.6,hy:1.5,hr:.34,coin:30,cd:9},wolf:{hp:34,sp:7,rg:1.9,h:1.3,r:.7,hy:1.08,hr:.36,coin:2,cd:1.3,dmg:10}};
function spawn(k,x,z,o={}){const d=ET[k],c=G.m.c,u=k=="wolf"?wolf("w"+(c>=8?1:0),c>=8?"#e2ebef":"#5f6f79",c==5||c==8?"#ffe14d":"#ff5a2a"):k=="drone"?drone():robot(k);
 const s=(1+c*.1)*G.D.hp;const e=Object.assign({k,d,u,x,z,hx:x,hz:z,hp:d.hp*s,mhp:d.hp*s,ry:random()*6.28,aw:0,fight:0,lost:0,cd:.6+random()*1.5,burst:0,bt:0,ph:random()*6,st:0,los:0,lt:random()*.2,wt:0,tx:x,tz:z,lx:x,lz:z,fl:0,sd:random()<.5?1:-1},o);
 e.y=gy(x,z)+(d.fly||0);world.add(u.g);u.g.position.set(x,e.y,z);G.en.push(e);return e}
const near=(r0,r1)=>{for(let i=0;i<30;i++){const a=random()*6.28,r=lerp(r0,r1,random()),x=P.x+cos(a)*r,z=P.z+sin(a)*r;if(hypot(x,z)<78&&!G.obs.some(o=>hypot(o.x-x,o.z-z)<o.r+1))return{x,z}}const l=hypot(P.x,P.z)||1;return{x:P.x-P.x/l*r0,z:P.z-P.z/l*r0-1}};
function mix(c,i){const l=["grunt"];if(c>=1&&i%4==2)return"drone";if(c>=2&&i%5==3)return"heavy";if(c>=4&&i%6==4)return"sniper";return l[0]}
function squad(p,n,c,o){for(let i=0;i<n;i++){const a=i/n*6.28+G.rng();spawn(mix(c,i+(G.sq=(G.sq||0)+1)),p.x+cos(a)*(3.5+G.rng()*3),p.z+sin(a)*(3.5+G.rng()*3),Object.assign({hx:p.x,hz:p.z},o))}}
function losClear(ax,az,bx,bz,ya,yb){const dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1;for(const o of G.obs){const t=((o.x-ax)*dx+(o.z-az)*dz)/L;if(t<=.02||t>=.98)continue;if(hypot(ax+dx*t-o.x,az+dz*t-o.z)<o.r&&lerp(ya,yb,t)<gy(o.x,o.z)+o.h)return false}return true}
function hurtP(d,x,z,why){if(P.inv>0||G.over)return;d*=G.D.dmg;const b=G.perk.shield;if(b>0){const u=min(b,d);G.perk.shield-=u;d-=u}P.hp-=d;P.regen=5;G.hurt=1;G.shake=.35;if(d>0)sfx("hurt");if(x!=null){const l=hypot(P.x-x,P.z-z)||1;P.kx+=(P.x-x)/l*d*.35;P.kz+=(P.z-z)/l*d*.35}if(P.hp<=0)end("lose",why||"Kuchingiz tugadi")}
function hurtE(e,d,crit,from){if(e.dead||e.gone)return;if(e.boss&&e.stun>0)d*=1.6;if(G.perk.dbl>0)d*=2;e.hp-=d;e.fl=.09;if(from!="pet"){$("hit").className=e.hp<=0?"k":"";G.hitT=.16;sfx(crit?"crit":"hit")}
 if(!e.fight){e.fight=1;e.aw=1;e.lx=P.x;e.lz=P.z}
 if(e.hp<=0){e.dead=1;G.kills++;if(crit)G.heads++;G.comboN=G.comboT>0?G.comboN+1:1;G.comboT=4;G.best=max(G.best,G.comboN);const y=e.y+(e.d.h||2)*.5;puff(e.x,y,e.z,e.k=="wolf"?"#ffffff":"#ff8a3c",14,5);puff(e.x,y,e.z,"#5d717d",8,4);sfx("kill");
  const n=(e.d.coin||0)*(G.comboN>=3?2:1);G.coins+=n;if(random()<G.D.med&&e.k!="gold")pick(e.x,e.z,"med");if(e.k=="gold")say("Oltin robot yiqildi: +"+n+" tanga");if(!e.boss)world.remove(e.u.g)}}
function alertAll(x,z,r){for(const e of G.en)if(!e.dead&&!e.fight&&hypot(e.x-x,e.z-z)<r){e.aw=max(e.aw,.7);e.lx=x;e.lz=z;e.sus=5}}
function puff(x,y,z,c,n=8,s=3){for(let i=0;i<n;i++){const p=parts[pi=(pi+1)%220];p.x=x;p.y=y;p.z=z;p.vx=(random()-.5)*2*s;p.vy=random()*s;p.vz=(random()-.5)*2*s;p.l=p.m=.4+random()*.5;p.c=c;p.n=1}}
function trace(a,b,c="#fff0c0",w=.035){const m=tracers.find(q=>q.l<=0)||tracers[0];const d=a.distanceTo(b);m.position.copy(a).lerp(b,.5);m.lookAt(b);m.scale.set(w,w,d);m.material.color.set(c);m.l=.09;m.visible=true}
function boom(x,y,z,r,d,own){sfx("boom");puff(x,y,z,"#ffb02e",16,9);puff(x,y,z,"#ffffff",16,8);G.shake=max(G.shake,clamp(1-hypot(P.x-x,P.z-z)/40,0,.8));for(const e of G.en){const q=hypot(e.x-x,e.z-z);if(q<r+e.d.r&&own!="e")hurtE(e,d*(1-.55*min(1,q/r)))}const q=hypot(P.x-x,P.z-z);if(own!="g"&&q<r)hurtP(d*(own=="p"?.3:1)*(1-.6*q/r),x,z);if(own!="e")alertAll(x,z,40);
 const m=new T3.Mesh(sph(1),new T3.MeshBasicMaterial({color:0xffd28a,transparent:true,fog:false}));m.own=0;m.position.set(x,y,z);world.add(m);G.rings.push({o:m,t:.28,m:.28,r:r*1.6,k:"b"})}
function bolt(x,y,z,tx,ty,tz,sp,dmg,k){const d=hypot(tx-x,ty-y,tz-z)||1,o=k=="ice"?mesh(g_("iceb",()=>merge([[sph(0),"#a8e4f2",0,0,0,1.1]]))):model("bolt",()=>[[sph(0),"#ff4a22",0,0,0,.24,.24,.7]],GLOW,false);o.position.set(x,y,z);o.lookAt(tx,ty,tz);world.add(o);G.bolts.push({o,x,y,z,vx:(tx-x)/d*sp,vy:(ty-y)/d*sp+(k=="ice"?d*.21:0),vz:(tz-z)/d*sp,l:4,dmg,k})}

function visR(e){return(34+G.m.c)*(1-.6*G.gust)*(G.white>0?.3:1)*(P.crouch?.6:1)*(CC.night?.8:1)*(.8+.2*G.D.see)}
function sense(e,dt){ // ko'rish: masofa, burchak, to'siq, buta
 const d=dist(e,P);e.pd=d;e.lt-=dt;if(e.lt<=0){e.lt=.14;const R=visR(e)*(e.fight?1.5:1),a=abs(angd(e.ry,atan2(P.x-e.x,P.z-e.z)));e.los=(P.hid?d<2.4:d<R&&(e.fight||a<1.15||d<3.5))&&losClear(e.x,e.z,P.x,P.z,e.y+1.5,P.y+(P.crouch?.8:1.4))}
 if(e.los){e.lost=0;e.lx=P.x;e.lz=P.z;if(!e.fight){e.aw+=dt*G.D.see*(.5+1.7*clamp(1-d/30,0,1));e.sus=3;if(e.aw>=1){e.fight=1;G.spotted++;if(G.stealthy){sfx("alert");say("Sizni ko‘rib qolishdi!");}alertAll(e.x,e.z,16)}}}
 else{if(!e.fight)e.aw=max(0,e.aw-dt*.22);else{e.lost+=dt;if(e.lost>(G.m.t=="hide"?5:9)&&!e.hunt){e.fight=0;e.aw=.5;e.sus=5;e.hx=e.lx;e.hz=e.lz}}}}
function walk(e,tx,tz,sp,dt,r=.6){const dx=tx-e.x,dz=tz-e.z,l=hypot(dx,dz);if(l<.3)return true;let mx=dx/l,mz=dz/l;if(!e.d.fly){let sx=0,sz=0;for(const o of G.obs){const ox=o.x-e.x,oz=o.z-e.z,q=hypot(ox,oz),R=o.r+2.2;if(q<R&&ox*mx+oz*mz>0){const s=(ox*mz-oz*mx>0?-1:1)*(R-q)/2.2*1.6;sx+=mz*s;sz-=mx*s}}mx+=sx;mz+=sz}
 const n=hypot(mx,mz)||1;e.x+=mx/n*sp*dt;e.z+=mz/n*sp*dt;if(!e.d.fly){const q=push(e.x,e.z,e.d.r*.8);e.x=q.x;e.z=q.z}e.mv=1;e.ph+=dt*sp*2;e.ry+=angd(e.ry,atan2(mx,mz))*min(1,dt*8);return l<1.2}
function push(x,z,r){let hit=null;for(const o of G.obs){const dx=x-o.x,dz=z-o.z,l=hypot(dx,dz),R=o.r+r;if(l<R){const k=l||.01;x=o.x+dx/k*R;z=o.z+dz/k*R;hit=o}}const l=hypot(x,z);if(l>84){x*=84/l;z*=84/l;hit=hit||1}return{x,z,hit}}
function enemy(e,dt){
 const d=e.d;e.mv=0;e.fl-=dt;e.cd-=dt;
 if(e.boss)return boss(e,dt);
 if(e.k=="gold"){e.life-=dt;if(e.life<0){e.gone=1;world.remove(e.u.g);puff(e.x,e.y+1,e.z,"#f7d154",20,5);say("Oltin robot qochib ketdi");return}const a=atan2(e.x-P.x,e.z-P.z)+sin(e.ph*.13)*.9;walk(e,clamp(e.x+sin(a)*9,-74,74),clamp(e.z+cos(a)*9,-74,74),dist(e,P)<26?d.sp:3,dt);return pose(e)}
 if(e.k=="wolf"){const q=dist(e,P);e.pd=q;let F=null;for(const f of G.fires)if(f.on&&hypot(f.x-e.x,f.z-e.z)<6)F=f;
  if(!e.fight&&(q<(e.hunt?999:P.hid?3:24*(1-.4*G.gust)))){e.fight=1;if(random()<.4)sfx("howl")}
  if(P.hid&&q>4&&e.fight&&!e.hunt)e.fight=0;
  if(e.st>0){e.st-=dt;e.x+=sin(e.ry)*13*dt;e.z+=cos(e.ry)*13*dt;const p=push(e.x,e.z,.5);e.x=p.x;e.z=p.z;e.mv=1;if(q<1.7&&!e.bit){e.bit=1;hurtP(d.dmg+G.m.c*.7,e.x,e.z,"Bo‘rilar yengdi")}}
  else if(F&&!e.boss){walk(e,e.x*2-F.x,e.z*2-F.z,5,dt)}
  else if(e.fight){if(e.cd<=0&&q<4.6){e.st=.34;e.bit=0;e.cd=1.5+random();e.ry=atan2(P.x-e.x,P.z-e.z)}else if(e.cd>0&&q<8){const a=atan2(e.x-P.x,e.z-P.z)+e.sd*.8;walk(e,P.x+sin(a)*6.5,P.z+cos(a)*6.5,d.sp*.8,dt)}else walk(e,P.x,P.z,(d.sp+G.m.c*.12)*(onIce(e.x,e.z)?.8:1),dt)}
  else wander(e,dt,2.4);
  sep(e,1.6);return pose(e)}
 sense(e,dt);const q=e.pd;
 if(e.fight){
  if(e.los){const want=e.k=="heavy"?9:e.k=="sniper"?40:e.k=="drone"?11:14;
   if(e.burst<=0&&!e.aim){if(q>want+4)walk(e,P.x,P.z,d.sp*1.25,dt);else if(q<want-6&&e.k!="heavy")walk(e,e.x*2-P.x,e.z*2-P.z,d.sp,dt);else{const a=atan2(e.x-P.x,e.z-P.z)+e.sd*.35;if(random()<dt*.5)e.sd*=-1;walk(e,P.x+sin(a)*q,P.z+cos(a)*q,d.sp*.7,dt)}}
   e.ry+=angd(e.ry,atan2(P.x-e.x,P.z-e.z))*min(1,dt*7);
   if(e.k=="sniper"){if(e.cd<=0){e.aim=(e.aim||0)+dt;if(!e.laser){e.laser=model("laser",()=>[[box(),"#ff2a12",0,0,.5,1,1,1]],GLOW,false);world.add(e.laser);sfx("warn")}const y=e.y+1.6;if(e.aim<1.15){e.ax=P.x;e.ay=P.y+1;e.az=P.z}e.laser.position.set(e.x,y,e.z);e.laser.lookAt(e.ax,e.ay,e.az);const w=e.aim>1.15?.09:.025;e.laser.scale.set(w,w,hypot(e.ax-e.x,e.az-e.z));if(e.aim>1.5){trace(new T3.Vector3(e.x,y,e.z),new T3.Vector3(e.ax,e.ay,e.az),"#ff4a22",.08);sfx("gun3");if(hypot(P.x-e.ax,P.z-e.az)<.95&&P.roll<=0)hurtP(d.dmg+G.m.c,e.x,e.z,"Mergan nishonga oldi");e.aim=0;e.cd=d.cd;world.remove(e.laser);e.laser=null}}}
   else{if(e.cd<=0&&q<d.rg*1.3){e.burst=d.burst;e.cd=(d.cd+random()*.9-G.m.c*.06)*G.D.cd;e.bt=.28}
    if(e.burst>0){e.bt-=dt;if(e.bt<=0){e.burst--;e.bt=e.k=="heavy"?.09:.15;const s=q*.045*G.D.sp,v=.35*q/27;bolt(e.x+sin(e.ry)*.7,e.y+(d.fly?0:1.2),e.z+cos(e.ry)*.7,P.x+P.vx*v+(random()-.5)*2*s,P.y+(P.crouch?.75:1.05)+(random()-.5)*s*.5,P.z+P.vz*v+(random()-.5)*2*s,25+G.m.c*.6,(d.dmg+G.m.c*.5)*.85);sfx("bolt")}}}}
  else{drop(e);e.burst=0;if(e.hunt){e.lx=P.x;e.lz=P.z}walk(e,e.lx,e.lz,d.sp*1.1,dt)}}
 else{drop(e);if(e.sus>0){e.sus-=dt;if(e.los)e.ry+=angd(e.ry,atan2(P.x-e.x,P.z-e.z))*min(1,dt*3);else if(e.aw>.35)walk(e,e.lx,e.lz,d.sp*.75,dt);else e.ry+=dt*.8}else wander(e,dt,d.sp*.5)}
 sep(e,1.8);pose(e)}
function drop(e){if(e.laser){world.remove(e.laser);e.laser=null;e.aim=0}}
function wander(e,dt,sp){e.wt-=dt;if(e.wt<=0){if(e.pause>0){e.pause-=dt;e.ry+=sin(G.t*1.2+e.ph)*dt*.9;return}const a=random()*6.28,r=e.roam||9;e.tx=clamp(e.hx+cos(a)*r,-76,76);e.tz=clamp(e.hz+sin(a)*r,-76,76);e.wt=5;e.pause=1+random()*2.4}if(walk(e,e.tx,e.tz,sp,dt))e.wt=0}
function sep(e,r){for(const o of G.en)if(o!=e&&!o.dead&&!o.boss){const dx=e.x-o.x,dz=e.z-o.z,l=hypot(dx,dz);if(l<r&&l>.01){e.x+=dx/l*(r-l)*.3;e.z+=dz/l*(r-l)*.3}}}
function pose(e){const u=e.u,d=e.d;const gyy=gy(e.x,e.z);e.y=d.fly?lerp(e.y,gyy+d.fly+sin(e.ph*.2+G.t*2)*.3,.1):gyy;u.g.position.set(e.x,e.y,e.z);u.g.rotation.y=e.ry;const s=e.mv?sin(e.ph)*.6:0;
 if(u.legs){u.legs.forEach((l,i)=>l.rotation.x=(i==1||i==2?1:-1)*(e.st>0?.9:s*1.3));u.g.rotation.x=e.st>0?-.25:0}else if(u.rot){u.rot.forEach(r=>r.rotation.y+=.9);u.g.rotation.x=e.mv?.18:0}
 else{u.L.rotation.x=s;u.R.rotation.x=-s;u.aL.rotation.x=e.fight&&!e.boss?-1.1:-s;u.aR.rotation.x=e.fight&&!e.boss?-1.5:s}
 if(!e.ic&&!e.boss&&e.k!="wolf"&&e.k!="gold"){e.ic=new T3.Mesh(cone(4),new T3.MeshBasicMaterial({color:0xffe14d,fog:false}));e.ic.rotation.x=PI;u.g.add(e.ic)}if(e.ic){e.ic.visible=e.fight||e.aw>.08;const k=e.fight?.42:.18+.3*e.aw;e.ic.scale.set(k,k*1.6,k);e.ic.position.y=d.h/(u.g.scale.x)+.75;e.ic.material.color.set(e.fight?"#ff2a12":"#ffe14d")}
 const f=e.fl>0?1.12:1;u.g.scale.setScalar((e.s0=e.s0||u.g.scale.x)*f)}

/* ---------- bosslar ---------- */
function spawnBoss(k,hpK=1){const c=G.m.c,p=k=="yeti"?{x:0,z:-34}:{x:0,z:-38};const u=k=="yeti"?yeti():mech(),hp=(900+c*330)*hpK*G.D.hp;G.obs=G.obs.filter(o=>hypot(o.x-p.x,o.z-p.z)>4);const e={k,boss:1,d:{r:k=="yeti"?1.7:1.6,h:4.8,coin:40},u,x:p.x,z:p.z,y:0,hp,mhp:hp,ry:0,cd:3,st:"walk",sT:0,ph:0,fl:0,stun:0,fight:1,aw:1,n:0};G.en.push(e);world.add(u.g);G.boss=e;$("bname").textContent=e.name=c==9?(k=="yeti"?"Bo‘ron shohi":"“Ayoz”"):G.m.n;return e}
function boss(e,dt){const c=G.m.c,q=dist(e,P),toP=atan2(P.x-e.x,P.z-e.z),rage=e.hp<e.mhp*.45,sp=1+c*.03+(rage?.2:0);e.pd=q;e.stun-=dt;const u=e.u;
 if(rage&&!e.rg){e.rg=1;sfx("roar");say(e.k=="yeti"?"U g‘azablandi!":"Qo‘shimcha kuchlar chaqirildi!");const n=2+floor(c/3);for(let i=0;i<n;i++){const p=near(16,26);spawn(e.k=="yeti"?"wolf":"drone",p.x,p.z,{hunt:1,fight:1,aw:1})}}
 const turn=v=>e.ry+=angd(e.ry,toP)*min(1,dt*v);let aL=0,aR=0;
 if(e.stun>0){aL=aR=.5;u.g.rotation.z=sin(G.t*9)*.05}
 else if(e.st=="walk"){u.g.rotation.z=0;if(q>6)walk(e,P.x,P.z,(e.k=="yeti"?4:2.7)*sp,dt,1.4);else turn(3);if(e.cd<=0){e.n++;e.st=e.k=="yeti"?(q<7.5?"slam":e.n%2?"throw":"charge"):(e.n%3==0?"mortar":e.n%3==1?"volley":"fan");e.sT=0;e.go=0;if(e.st=="charge")sfx("roar")}}
 else{e.sT+=dt;const t=e.sT;
  if(e.st=="throw"){turn(5);aL=aR=-2.6*min(1,t/.7);if(t>.8&&e.go<3&&t>.8+e.go*.32){e.go++;const v=q/21*.8;bolt(e.x,e.y+4.6,e.z,P.x+P.vx*v,P.y+1,P.z+P.vz*v,21,16+c*1.3,"ice");sfx("roll")}if(t>2)next(1.8)}
  if(e.st=="charge"){if(t<.85){turn(6);aL=aR=1;u.g.rotation.x=-.12}else if(t<2){u.g.rotation.x=.3;e.x+=sin(e.ry)*17*sp*dt;e.z+=cos(e.ry)*17*sp*dt;const p=push(e.x,e.z,1.3);puff(e.x,e.y+.3,e.z,"#ffffff",1,3);if(q<3&&!e.go){e.go=1;if(P.roll<=0)hurtP(22+c*1.5,e.x,e.z,G.m.n+" sizni yiqitdi")}if(p.hit&&t>1){e.x=p.x;e.z=p.z;e.stun=2.3;G.shake=.6;sfx("boom");say("U gangib qoldi. Oting!",1.6);u.g.rotation.x=0;next(1.2)}else{e.x=p.x;e.z=p.z}}else{u.g.rotation.x=0;next(1.4)}}
  if(e.st=="slam"){aL=aR=-2.8*min(1,t/.6);if(t>.75&&!e.go){e.go=1;sfx("boom");G.shake=.6;puff(e.x,e.y+.3,e.z,"#ffffff",26,9);if(q<8&&P.roll<=0)hurtP(18+c*1.5,e.x,e.z,G.m.n+" sizni ezdi")}if(t>.75)aL=aR=-.7;if(t>1.3)next(1.6)}
  if(e.st=="volley"){turn(3);aL=aR=-.1;if(t>.5&&e.go<10&&t>.5+e.go*.13){const s=e.go++%2?1:-1,a=e.ry+PI/2;bolt(e.x+sin(a)*1.6*s+sin(e.ry)*2,e.y+3.5,e.z+cos(a)*1.6*s+cos(e.ry)*2,P.x+(random()-.5)*2,P.y+1,P.z+(random()-.5)*2,26+c*.5,7+c*.6);sfx("bolt")}if(t>2.1)next(1.5)}
  if(e.st=="fan"){turn(2);if(t>.7&&e.go<3&&t>.7+e.go*.55){const o=e.go++%2*.09;for(let i=-4;i<=4;i++){const a=toP+i*.18+o;bolt(e.x+sin(a)*2,e.y+2.4,e.z+cos(a)*2,e.x+sin(a)*26,P.y+1,e.z+cos(a)*26,17,9+c*.6)}sfx("gun2")}if(t>2.4)next(1.5)}
  if(e.st=="mortar"){turn(2);if(!e.go){e.go=1;for(let i=0;i<4+floor(c/3);i++){const a=random()*6.28,r=i?random()*9:0;strike(P.x+P.vx*.6+cos(a)*r,P.z+P.vz*.6+sin(a)*r,1.3+i*.14,20+c)}sfx("warn")}if(t>1)next(2)}}
 function next(cd){e.st="walk";e.cd=cd*(rage?.7:1)}
 pose(e);u.aL.rotation.x=aL||sin(e.ph*.5)*.3;u.aR.rotation.x=aR||-sin(e.ph*.5)*.3}
function strike(x,z,t,d){const o=new T3.Mesh(g_("ring",()=>new T3.RingGeometry(.86,1,28).rotateX(-PI/2)),g_("ringM",()=>new T3.MeshBasicMaterial({color:0xff2a12,fog:false,side:T3.DoubleSide,depthTest:false})));o.position.set(x,gy(x,z)+.15,z);o.scale.setScalar(3.6);world.add(o);G.rings.push({o,t,m:t,x,z,d,k:"s"})}

/* ---------- missiya turlari ---------- */
const guards=(p,n,c)=>squad(p,cnt(n),c);
const left=l=>l.filter(o=>!o.done);
function holdAt(o,sec,dt,r=2.7){if(dist(P,o)<r){o.t=(o.t||0)+dt;G.hold=o.t/sec;return o.t>=sec}o.t=max(0,(o.t||0)-dt*.5);return false}
const nearest=l=>{let b=null,q=1e9;for(const o of l){const d=dist(P,o);if(d<q){q=d;b=o}}return b};
const alive=()=>G.en.filter(e=>!e.dead&&!e.gone&&e.k!="gold");
const fin=(o)=>{o.done=1;if(o.beam)world.remove(o.beam);G.hold=0};
const HOME={x:0,z:0};
const T={
 clear:{ic:"Otishma",tip:["Robotlarning boshiga oting: zarar ikki baravar.","Daraxt va toshlar o‘qdan himoya qiladi.","Ketma-ket yiqitsangiz, tangalar ko‘payadi."],star:c=>70+c*10,
  init(c,k){this.n=cnt(5+c+floor(k/4));let r=this.n;while(r>0){const n=min(r,3+floor(c/4));squad(spot(28,58,20),n,c);r-=n}},
  up(){const l=alive().filter(e=>!e.ev);if(l.length<=2)l.forEach(e=>{e.fight=1;e.hunt=1});if(!l.length)end("win")},tg:()=>alive().filter(e=>!e.ev),tx(){return"Dushmanlar qoldi: "+alive().filter(e=>!e.ev).length}},
 wolves:{ic:"Bo‘ri ovi",tip:["Bo‘rilar olovdan qo‘rqadi. Gulxan yonida nafas oling.","Bo‘ri sakraganda Bo‘shliq tugmasi bilan chetga dumalang."],star:c=>75+c*8,
  init(c,k){this.n=cnt(8+floor(c*1.5)+floor(k/4));G.pool=this.n;for(let i=0;i<min(3+floor(c/3),this.n);i++){const p=spot(30,46,6);spawn("wolf",p.x,p.z,{hunt:1});G.pool--}},
  up(){const a=alive().filter(e=>!e.ev).length;if(G.pool>0&&a<3+floor(G.m.c/3)){G.pool--;const p=near(28,40);spawn("wolf",p.x,p.z,{hunt:1})}else if(!a&&!G.pool)end("win")},tg:()=>alive().filter(e=>!e.ev),tx(){return"Bo‘rilar qoldi: "+(G.pool+alive().filter(e=>!e.ev).length)}},
 hide:{ic:"Yashirinish",tip:["Oq uyum va butalar ichida egiling: sizni ko‘rmay qolishadi.","Kuchli shamolda dushmanlar yomon ko‘radi. O‘shanda yuring.","Orqadan egilib boring va o‘q tugmasini bosing: jimgina yiqitasiz."],star:()=>0,
  init(c,k){G.stealthy=1;G.noGun=1;this.T=55+c*6;const n=cnt(4+floor(c*.7));for(let i=0;i<n;i++){const p=spot(24,56,12);spawn(c>=1&&i%3==2?"drone":"grunt",p.x,p.z,{roam:16})}G.scan=12},
  up(dt){G.scan-=dt;if(G.scan<=0){G.scan=13;const l=alive().filter(e=>!e.fight),e=l[floor(random()*l.length)];if(e){const a=random()*6.28;e.hx=P.x+cos(a)*11;e.hz=P.z+sin(a)*11;e.wt=0;e.pause=0;say("Ular sizni qidiryapti. Butaga kiring!",2)}}if(G.t>this.T)end("win")},
  tg:()=>P.hid?[]:G.hides.length?[nearest(G.hides)]:[],mk:"Buta",tm(){return this.T-G.t},tx(){return"Vaqt tugaguncha topilmang"}},
 steal:{ic:"Maxfiy topshiriq",tip:["C tugmasi bilan egilib yuring: ancha kech sezishadi.","O‘q ovozi yaqindagilarni chaqiradi.","Bo‘ron kuchaygan payt eng yaxshi imkoniyat."],star:c=>100+c*10,
  init(c,k){G.stealthy=1;G.ob=[];const n=2+floor(c/4);for(let i=0;i<n;i++){const p=spot(30,66,22);const o=put(SM.core(),p.x,p.z);p.g=SM.coreg();o.add(p.g);p.beam=beam(p);G.ob.push(p);guards(p,2+floor(c/4),c)}},
  up(dt){for(const o of left(G.ob)){o.g.rotation.y+=dt*2;if(holdAt(o,1.6,dt)){fin(o);o.g.visible=false;sfx("get");say(left(G.ob).length?"Olindi! Keyingisiga o‘ting":"Hammasi olindi. Gulxanga qayting!")}}if(!left(G.ob).length&&dist(P,HOME)<6)end("win")},tg:()=>left(G.ob).length?left(G.ob):[HOME],tx(){const l=left(G.ob).length;return l?`Yadrolar: ${G.ob.length-l}/${G.ob.length}`:"Gulxanga qayting"}},
 survive:{ic:"Omon qolish",tip:["Gulxan so‘nmasin: o‘tin olib kelib turing.","To‘lqinlar orasida o‘qlang va choy iching.","Gulxan oldida isinasiz, lekin juda yaqin borsangiz kuyasiz."],star:()=>0,
  init(c,k){this.T=70+c*7;G.wv=0;G.wt=5;G.wood=0;for(let i=0;i<4;i++){const p=spot(16,34,8);pick(p.x,p.z,"wood")}},
  up(dt){const F=G.fires[0],c=G.m.c;F.fuel=max(0,F.fuel-dt*(1.7+c*.12));if(!F.fuel&&F.on){F.on=0;G.fireOut=1;F.f.visible=false;say("Gulxan o‘chdi! O‘tin olib keling")}if(G.wood&&dist(P,F)<4.5){F.fuel=min(100,F.fuel+38*G.wood);G.wood=0;F.on=1;F.f.visible=true;sfx("get")}if(G.picks.filter(p=>p.k=="wood").length<3&&random()<dt*.3){const p=near(14,26);pick(p.x,p.z,"wood")}
   G.wt-=dt;if(G.wt<=0&&this.T-G.t>8){G.wv++;G.wt=15-c*.3;const n=cnt(min(3+floor((G.wv+c)/2),8));const w=(G.wv+c)%3==1&&c+G.wv>1;if(w)sfx("howl");say(G.wv+"-to‘lqin"+(w?": bo‘rilar":""),1.8);if(alive().length<11)for(let i=0;i<n;i++){const p=near(28,38);spawn(w?"wolf":mix(c,i),p.x,p.z,{hunt:1,fight:1,aw:1,lx:P.x,lz:P.z})}}
   if(G.t>this.T)end("win")},tg:()=>G.wood?[HOME]:G.fires[0].fuel<55?[nearest(G.picks.filter(p=>p.k=="wood"))||HOME]:[],tm(){return this.T-G.t},tx(){return`Gulxan: ${Math.round(G.fires[0].fuel)}%${G.wood?", o‘tin: "+G.wood:""}`}},
 rescue:{ic:"Qutqaruv",tip:["Avval qorovullarni yo‘q qiling, keyin muzni eriting.","Muz qafas yonida turing: u o‘zi eriydi."],star:c=>110+c*12,
  init(c,k){G.ob=[];const n=2+floor((c+1)/3);for(let i=0;i<n;i++){const p=spot(28,64,20);const h=human("v"+i%4,["#b5533c","#3f7f5a","#7a5a96","#c98a2b"][i%4],["#33454f","#8a5a3c"][i%2]);p.h=h;p.o=put(SM.cage(),p.x,p.z);put(h.g,p.x,p.z);p.beam=beam(p);p.ph=0;G.ob.push(p);guards(p,2+floor(c/3),c)}},
  up(dt){let pr=P;for(const o of G.ob){if(!o.done&&holdAt(o,1.8,dt,3.2)){fin(o);world.remove(o.o);puff(o.x,1.5+gy(o.x,o.z),o.z,"#a8e4f2",24,6);sfx("get");say("Ozod bo‘ldi! U ortingizdan ergashadi")}
    if(o.done){const d=hypot(pr.x-o.x,pr.z-o.z),home=dist(o,HOME)<7;if(home&&!o.home){o.home=1;sfx("get")}if(d>2.3&&!o.home){const s=min(10,d*2.6);o.ry=atan2(pr.x-o.x,pr.z-o.z);o.x+=sin(o.ry)*s*dt;o.z+=cos(o.ry)*s*dt;const q=push(o.x,o.z,.35);o.x=q.x;o.z=q.z;o.ph+=dt*s*2}const u=o.h,s=d>2.3&&!o.home?sin(o.ph)*.7:0;u.L.rotation.x=s;u.R.rotation.x=-s;u.aL.rotation.x=o.home?-2.7:-s;u.aR.rotation.x=o.home?-2.7:s;u.g.position.set(o.x,gy(o.x,o.z),o.z);u.g.rotation.y=o.ry||0;if(!o.home)pr=o}}
   if(G.ob.every(o=>o.home))end("win")},tg:()=>left(G.ob).length?left(G.ob):[HOME],tx(){const l=left(G.ob).length;return l?`Ozod qilindi: ${G.ob.length-l}/${G.ob.length}`:"Ularni gulxanga olib boring"}},
 search:{ic:"Izlash",tip:["Belgi yo‘q: faqat signal foizi va ovoziga ishoning.","Sandiqlarning biri tuzoq bo‘lishi mumkin."],star:c=>100+c*8,
  init(c,k){G.ob=[];const n=2+floor(c/3);for(let i=0;i<n;i++){const p=spot(24,68,16);p.o=put(SM.chest(),p.x,p.z,G.rng()*6);p.trap=i==n-1||(c>4&&i==0);G.ob.push(p)}for(let i=0;i<2+floor(c/2);i++){const p=spot(26,62,14);spawn(mix(c,i),p.x,p.z,{roam:13})}G.pg=0},
  up(dt){const o=nearest(left(G.ob));if(!o)return end("win");const d=dist(P,o);G.sig=clamp(1-d/75,0,1);G.pg-=dt;if(G.pg<=0){sfx("ping");G.pg=.18+d*.028}for(const q of left(G.ob)){q.o.visible=dist(P,q)<9;if(holdAt(q,1.3,dt)){fin(q);q.o.visible=true;G.coins+=8;if(q.trap){say("Tuzoq! Atrofingizga qarang!");sfx("alert");for(let i=0;i<3+floor(G.m.c/3);i++){const p=near(13,19);spawn(i%2?"wolf":mix(G.m.c,i),p.x,p.z,{hunt:1,fight:1,aw:1,ev:1,lx:P.x,lz:P.z})}}else{sfx("secret");say("Sandiq topildi: +8 tanga")}}}},
  tg:()=>[],bot:()=>[nearest(left(G.ob))],tx(){return`Signal: ${Math.round((G.sig||0)*100)}%. Topildi: ${G.ob.length-left(G.ob).length}/${G.ob.length}`}},
 sabotage:{ic:"Portlatish",tip:["Generator yonida turib bomba qo‘ying, keyin qoching.","Portlash yaqindagi robotlarni ham yo‘q qiladi."],star:c=>105+c*12,
  init(c,k){G.ob=[];const n=2+floor(c/3);for(let i=0;i<n;i++){const p=spot(28,64,20);p.o=put(SM.gen(),p.x,p.z);p.o.add(SM.genc());p.beam=beam(p);obs(p.x,p.z,1.2,4,"gen");p.ob=G.obs[G.obs.length-1];G.ob.push(p);guards(p,2+floor(c/3),c)}},
  up(dt){for(const o of G.ob){if(!o.done&&holdAt(o,2.2,dt,3.4)){fin(o);o.bomb=3;say("Bomba qo‘yildi. Qoching!");sfx("alert")}if(o.bomb>0){const b=o.bomb;o.bomb-=dt;if(floor(b*3)!=floor(o.bomb*3))sfx("ping");if(o.bomb<=0){world.remove(o.o);G.obs.splice(G.obs.indexOf(o.ob),1);boom(o.x,gy(o.x,o.z)+1.5,o.z,8,150,"p");o.gone=1}}}if(G.ob.every(o=>o.gone))end("win")},
  tg:()=>left(G.ob),tx(){return`Portlatildi: ${G.ob.filter(o=>o.gone).length}/${G.ob.length}`}},
 race:{ic:"Poyga",tip:["W: tezlik, S: tormoz, A va D: burilish.","Daraxtga urilish tezlikni ham, jonni ham oladi."],star:()=>0,
  init(c,k){G.gates=[];let a=0,x=0,z=5,L=0;const n=9+floor(c*.7);for(let i=0;i<n;i++){let nx,nz,q=0;do{const b=a+(G.rng()-.5)*(1.1+c*.05+q*.1);nx=x+sin(b)*24;nz=z+cos(b)*24;if(hypot(nx,nz)<68&&hypot(nx,nz)>16&&(!i||[.25,.5,.75].every(f=>hypot(lerp(x,nx,f),lerp(z,nz,f))>(q>40?11:15)))){a=b;break}}while(q++<60);L+=hypot(nx-x,nz-z);const p={x:nx,z:nz,ry:atan2(nx-x,nz-z)};p.o=put(SM.gate(),nx,nz,p.ry);G.gates.push(p);G.used.push({x:nx,z:nz,r:4});x=nx;z=nz}
   G.gi=0;this.T=(L/(10.8+c*.17)+13)*G.D.T;G.gates[0].beam=beam(G.gates[0])},
  up(dt){const g=G.gates[G.gi];if(g&&dist(P,g)<4.6){world.remove(g.beam);world.remove(g.o);sfx("get");G.gi++;G.coins++;const h=G.gates[G.gi];if(h)h.beam=beam(h);else return end("win")}if(G.t>this.T)end("lose","Vaqt tugadi")},tg:()=>G.gates[G.gi]?[G.gates[G.gi]]:[],tm(){return this.T-G.t},tx(){return`Darvoza: ${G.gi}/${G.gates.length}`}},
 boss:{ic:"Boss",tip:["U hujum qilishidan oldin harakatiga qarang.","Bo‘shliq tugmasi bilan dumalasangiz, zarar yetmaydi.","Yeti daraxt yoki toshga urilsa, gangib qoladi."],star:c=>110+c*14,
  init(c,k){spawnBoss(c==9||c%2?"mech":"yeti");G.used.push({x:0,z:-36,r:5})},
  up(){const b=G.boss;if(!b.dead)return;if(G.m.c==9&&b.k=="mech"&&!G.tw){G.tw=1;boom(b.x,b.y+3,b.z,9,0,"g");world.remove(b.u.g);sfx("roar");say("Mashina ichidan nimadir chiqdi…",4);G.gust=1;G.gustT=5;const y=spawnBoss("yeti",.8);y.x=b.x;y.z=b.z;y.cd=2.5;pick(P.x+2,P.z,"med");return}if(!b.end){b.end=1;boom(b.x,b.y+2,b.z,7,0,"g");world.remove(b.u.g);end("win")}},tg:()=>G.boss.dead?[]:[G.boss],tx(){return G.boss.stun>0?"Gangib qoldi. Oting!":"Uni yenging"}}
};

/* ---------- kutilmagan voqealar ---------- */
const EV={
 drop(){const p=near(12,22);const o=put(SM.crate(),p.x,p.z,0,34);o.add(SM.crateg());G.drop={x:p.x,z:p.z,o,y:34};say("Osmondan quti tushyapti!")},
 gold(){const p=near(16,24);spawn("gold",p.x,p.z,{life:22,ev:1});say("Oltin robot! Qochib ketguncha oting");sfx("secret")},
 ambush(){sfx("howl");say("Bo‘rilar pistirmasi!");for(let i=0;i<2+floor(G.m.c/4);i++){const p=near(22,30);spawn("wolf",p.x,p.z,{hunt:1,fight:1,ev:1})}},
 white(){G.white=13;say("Oq zulmat! Hech kim hech narsani ko‘rmaydi",3);sfx("warn")},
 slide(){G.slide=9;say("Ko‘chki! Dumalayotgan sharlardan qoching",3);sfx("boom")}
};
function perk(){const r=random();if(r<.2){G.perk.dbl=18;say("Ikki baravar kuch: 18 soniya!")}else if(r<.4){G.perk.shield=60;say("Muz qalqon: 60 zarargacha himoya")}else if(r<.55){P.nade+=3;say("+3 granata")}else if(r<.72){P.hp=P.mhp;P.w=100;say("Jon va issiqlik to‘ldi")}else if(r<.86){G.coins+=25;say("Jekpot: +25 tanga")}else{say("Bu quti emas ekan!");sfx("alert");for(let i=0;i<2;i++){const p=near(7,11);spawn(i?"wolf":"grunt",p.x,p.z,{hunt:1,fight:1,aw:1,ev:1,lx:P.x,lz:P.z})}}}
function events(dt){const m=G.m;if(m.t!="race"&&!G.evDone&&G.t>G.evT){G.evDone=1;const l=G.stealthy?["white","drop","white"]:m.t=="boss"?["drop","white"]:["drop","gold","ambush","white","slide","drop","gold"];EV[l[floor(random()*l.length)]]()}
 G.white-=dt;const D=G.drop;if(D){D.y=max(0,D.y-dt*7);D.o.position.y=gy(D.x,D.z)+D.y;D.o.rotation.y+=D.y?dt:0;if(!D.y&&dist(P,D)<2.2){world.remove(D.o);G.drop=null;sfx("get");perk()}}
 const S=G.secret;if(S&&!S.got){const d=dist(P,S);if(d<2.2){S.got=1;world.remove(S.o);sfx("secret");puff(S.x,gy(S.x,S.z)+1,S.z,"#7ff6ff",24,6);const nw=!SV.sec[m.id];if(nw){SV.sec[m.id]=1;save();const r=REW.find(r=>r[0]==secN());G.found=1;G.coins+=15;say(r?`Mukofot ochildi: ${r[1]}!`:`Sir topildi: ${secN()}/100. +15 tanga`,3.4)}else{say("Sirli quti yana ochildi");perk()}}}
 // dumalaydigan sharlar
 const on=(CC.roll||G.slide>0)&&m.t!="hide";G.slide-=dt;if(on){G.rt=(G.rt==null?4:G.rt)-dt;if(G.rt<=0){G.rt=G.slide>0?1.1:5.5;const w=G.wind,s=(random()-.5)*16,x=P.x-w.x*44-w.z*s,z=P.z-w.z*44+w.x*s,o=SM.roll();world.add(o);G.rolls.push({x,z,o,l:7.5});nz(200,.3,1.2,80)}}
 G.rolls=G.rolls.filter(r=>{r.l-=dt;r.x+=G.wind.x*13*dt;r.z+=G.wind.z*13*dt;r.o.position.set(r.x,gy(r.x,r.z)+1.4,r.z);r.o.rotation.z-=G.wind.x*8*dt;r.o.rotation.x+=G.wind.z*8*dt;if(random()<.4)puff(r.x,gy(r.x,r.z)+.2,r.z,"#ffffff",1,2);if(dist(P,r)<2.1&&P.roll<=0){hurtP(20,r.x,r.z,"Qor shari bosib ketdi");P.kx=G.wind.x*13;P.kz=G.wind.z*13;r.l=0}for(const e of G.en)if(!e.dead&&!e.boss&&!e.d.fly&&dist(e,r)<2)hurtE(e,80);if(r.l<=0){world.remove(r.o);puff(r.x,gy(r.x,r.z)+1,r.z,"#ffffff",18,6);return false}return true})}

/* ---------- otish ---------- */
const eye=T3&&new T3.Vector3,dirv=T3&&new T3.Vector3,piv=T3&&new T3.Vector3;let camD=4.4,fov=62;
function camera(snap){const y=yaw,p=pitch,race=P.sled;dirv.set(-sin(y)*cos(p),sin(p),-cos(y)*cos(p));const rx=cos(y),rz=-sin(y),zoom=inp.aim&&!race;const h=P.crouch?1.25:1.85,s=race?0:innerWidth<innerHeight?.35:.75;
 piv.set(P.x+rx*s,P.y+h,P.z+rz*s);let D=race?7.5:zoom?2.3:4.4;
 for(const o of G.obs){const dx=-dirv.x,dz=-dirv.z,ox=o.x-piv.x,oz=o.z-piv.z,l=dx*dx+dz*dz||1,t=(ox*dx+oz*dz)/l;if(t>0&&t<D+.4&&hypot(dx*t-ox,dz*t-oz)<o.r+.15&&piv.y-dirv.y*t<gy(o.x,o.z)+o.h)D=min(D,max(.5,t-o.r-.3))}
 camD=snap?D:lerp(camD,D,D<camD?.5:.12);eye.copy(piv).addScaledVector(dirv,-camD);eye.y+=race?1.6:.15;const g=gy(eye.x,eye.z)+.45;if(eye.y<g)eye.y=g;
 const gz=GUNS[P.gun].zoom,w=race?66+min(14,abs(P.sp||0)*.7):zoom?(gz||44):62;fov=snap?w:lerp(fov,w,.2)}
const spheres=e=>e.boss?(e.k=="yeti"?[[2.2,1.45,1],[4,.85,1.8]]:[[4.2,1.1,1],[2.6,1,1],[3.75,.62,2,1]]):e.d.fly?[[0,.72,1]]:e.k=="wolf"?[[.8,.68,1],[1.1,.42,2,.75]]:[[e.d.h*.32,e.d.r*.85,1],[e.d.h*.62,e.d.r*.85,1],[e.d.hy,e.d.hr,2]];
function ray(o,d,far=130){let t=far,hit=null,mul=1;for(const e of G.en){if(e.dead||e.gone)continue;for(const[yc,r,m,f]of spheres(e)){const x=e.x+(f?sin(e.ry)*f:0)-o.x,y=e.y+yc-o.y,z=e.z+(f?cos(e.ry)*f:0)-o.z,b=x*d.x+y*d.y+z*d.z;if(b<camD*.7)continue;const q=x*x+y*y+z*z-b*b;if(q<r*r){const s=b-sqrt(r*r-q);if(s<t-(m>1?0:.25)||(hit==e&&m>mul&&s<t+.7)){t=s;hit=e;mul=m}}}}
 const L=hypot(d.x,d.z)||1e-6;for(const q of G.obs){const ux=d.x/L,uz=d.z/L,x=q.x-o.x,z=q.z-o.z,b=x*ux+z*uz;if(b<camD*L*.8)continue;const p=x*x+z*z-b*b;if(p<q.r*q.r){const s=(b-sqrt(q.r*q.r-p))/L;if(s<t&&s>camD*.7&&o.y+d.y*s<gy(q.x,q.z)+q.h){t=s;hit=null}}}
 for(let s=camD+1;s<t;s+=1.5)if(o.y+d.y*s<gy(o.x+d.x*s,o.z+d.z*s)){t=s;hit=null;break}return{t,hit,mul}}
let touchOn=false;
function shoot(){const g=GUNS[P.gun];P.cd=g.rate;
 // orqadan jimgina yiqitish
 for(const e of G.en)if(!e.dead&&!e.boss&&!e.fight&&!e.d.fly&&dist(e,P)<2.8&&abs(angd(P.ry,atan2(e.x-P.x,e.z-P.z)))<1.2){hurtE(e,9999,1);say("Jimgina!",1.2);P.cd=.5;return}
 if(G.noGun){if(!G.ngT||G.t-G.ngT>4){G.ngT=G.t;say("Qurol muzlagan. Yashirining!",1.6)}P.cd=.4;return}
 if(P.ammo[P.gun]<=0)return reload();P.ammo[P.gun]--;G.shots++;sfx("gun"+P.gun);G.muz=.05;G.kick=min(1,(G.kick||0)+(P.gun==1?.18:.6));alertAll(P.x,P.z,30*(1-.6*G.gust));
 const mv=hypot(P.vx,P.vz)>3?1.5:1,sp=g.spr*mv*(inp.aim?.45:1)*(P.crouch?.8:1),a=P.ry,mz=new T3.Vector3(P.x+sin(a)*1.1-cos(a)*.3,P.y+(P.crouch?.95:1.35),P.z+cos(a)*1.1+sin(a)*.3),d=new T3.Vector3;
 let as=null;if(touchOn||inp.aim){let bq=touchOn?.09:.018;for(const e of G.en){if(e.dead||e.gone)continue;V.set(e.x-eye.x,e.y+(e.boss?3:e.d.h*.6)-eye.y,e.z-eye.z);const l=V.length();V.divideScalar(l);const q=V.angleTo(dirv);if(q<bq&&l<70){bq=q;as=V.clone()}}}
 const base=as||dirv,dm=g.dmg*(1+upl("dmg")*.12)*(secN()>=10?1.15:1);
 for(let i=0;i<(g.pel||1);i++){d.copy(base);d.x+=(random()-.5)*2*sp;d.y+=(random()-.5)*2*sp;d.z+=(random()-.5)*2*sp;d.normalize();const r=ray(eye,d),end=new T3.Vector3().copy(eye).addScaledVector(d,r.t);trace(mz,end,P.gun==4?"#7ff6ff":"#fff0c0",P.gun==4?.12:P.gun==3?.06:.03);
  if(r.hit){puff(end.x,end.y,end.z,r.hit.k=="wolf"||r.hit.k=="yeti"?"#ffffff":"#ffb02e",3,2.5);if(!g.blast)hurtE(r.hit,dm*r.mul*(g.pel?clamp(1.25-r.t/38,.25,1):1),r.mul>1)}else if(r.t<125)puff(end.x,end.y,end.z,"#ffffff",4,2.4);if(g.blast&&r.t<125)boom(end.x,end.y,end.z,g.blast,dm,"g")}
 pitch=min(.9,pitch+(P.gun==1?.004:.012));if(P.ammo[P.gun]<=0)reload()}
function reload(){const g=GUNS[P.gun];if(P.rel>0||P.ammo[P.gun]>=g.mag)return;P.rel=g.rel;sfx("rel")}
function setGun(i){if(!G||G.over||P.sled||i==P.gun||!hasGun(i))return;P.gun=i;P.rel=0;P.cd=.25;P.u.guns.forEach((o,j)=>o.visible=j==i);sfx("rel")}
function cycle(d=1){for(let k=1;k<=5;k++){const i=(P.gun+d*k+25)%5;if(hasGun(i))return setGun(i)}}

/* ---------- asosiy qadam ---------- */
function step(dt){
 const g=G,m=g.m;g.t+=dt;g.hurt=max(0,g.hurt-dt*2);g.shake=max(0,g.shake-dt);g.msgT-=dt;g.hitT-=dt;g.muz-=dt;g.kick=max(0,(g.kick||0)-dt*5);g.comboT-=dt;g.hold=0;
 // shamol: tinch va kuchli davrlar almashadi
 g.gustT-=dt;if(g.gustT<=0){g.gOn=!g.gOn;g.gustT=g.gOn?5+random()*4:13+random()*8;if(g.gOn&&!g.menu&&g.stealthy)say("Bo‘ron kuchaydi. Hozir yuring!",2)}g.gust+=((g.gOn?1:0)-g.gust)*min(1,dt*.9);
 for(const f of g.fires)if(f.on){const s=(m.t=="survive"&&f==g.fires[0]?.45+f.fuel/160:1)*(1+sin(g.t*11+f.x)*.09+sin(g.t*17)*.06);f.f.scale.set(s,s*(1+sin(g.t*14+f.z)*.1),s);f.f.rotation.y=g.t*2;f.f.rotation.z=-g.wind.x*.25*g.gust}
 fx(dt);if(g.menu)return;
 if(g.over){g.overT-=dt;for(const e of g.en)if(!e.dead&&!e.boss)pose(e);body(dt);camera();return}
 P.inv-=dt;P.cd-=dt;P.rollCd-=dt;for(const k of["dbl"])if(g.perk[k]>0)g.perk[k]-=dt;
 if(P.sled)sled(dt);else move(dt);
 // gulxan: oldida isitadi (yaqinroq bo'lsa tezroq), juda yaqinda kuydiradi, ustida juda tez kuydiradi
 const F=nearestFire(P.x,P.z),fd=F?dist(P,F):99,warm=fd<6.5?1:0,heat=lerp(24,10,clamp((fd-FIRE.near)/(6.5-FIRE.near),0,1));g.warm=warm;
 g.burn=fd<FIRE.on?2:fd<FIRE.near?1:0;if(g.burn){P.hp-=(g.burn>1?FIRE.hot:FIRE.warm)*dt;P.regen=max(P.regen,1.5);g.hurt=max(g.hurt,g.burn>1?.9:.5);g.burnT=(g.burnT||0)-dt;if(g.burnT<=0){g.burnT=.5;sfx("hurt");puff(P.x,P.y+.8,P.z,"#ff8a2a",g.burn>1?9:4,2);say(g.burn>1?"Olov ustidasiz! Tez chiqing!":"Kuyyapsiz! Olovdan uzoqroq turing",1.2)}if(P.hp<=0)end("lose","Gulxanda kuyib qoldingiz")}
 // sovuq
 const cold=(.62+m.c*.095)*(1+g.gust*.7)*(1-upl("coat")*.11)*(P.sled?.5:1)*(m.c==8?1.15:1);P.w=clamp(P.w+(warm?heat:-cold)*dt,0,100);if(P.w<=0){P.hp-=dt*7;P.regen=2;if(P.hp<=0)end("lose","Sovuqdan muzlab qoldingiz")}else if(P.w<25&&!g.cw){g.cw=1;say("Muzlayapsiz! Gulxan yoki choy toping")}if(P.w>50)g.cw=0;
 P.regen-=dt;if(P.regen<0&&P.hp<P.mhp)P.hp=min(P.mhp,P.hp+dt*(warm?G.D.rf:G.D.rg));
 // yig'iladigan narsalar
 g.picks=g.picks.filter(p=>{p.o.rotation.y+=dt*1.5;if(dist(P,p)>2)return true;if(p.k=="med"){if(P.hp>=P.mhp)return true;P.hp=min(P.mhp,P.hp+45);say("+45 jon",1.2)}else if(p.k=="tea"){if(P.w>88)return true;P.w=min(100,P.w+55);say("Issiq choy ichdingiz",1.4)}else if(p.k=="coin"){g.coins+=5}else if(p.k=="wood"){if(g.wood>=3)return true;g.wood++;say("O‘tin olindi. Gulxanga olib boring",1.4)}sfx("get");world.remove(p.o);return false});
 for(const e of g.en)if(!e.dead&&!e.gone){enemy(e,dt);if(g.over)return}
 if(g.pet)pet(dt);
 g.bolts=g.bolts.filter(b=>{b.l-=dt;if(b.k=="ice")b.vy-=9*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.o.position.set(b.x,b.y,b.z);let die=b.l<0||b.y<gy(b.x,b.z);const top=P.crouch?1.15:1.85;if(!die&&hypot(b.x-P.x,b.z-P.z)<(b.k=="ice"?1.15:.55)&&b.y>P.y&&b.y<P.y+top+.2&&P.roll<=0){hurtP(b.dmg,b.x-b.vx,b.z-b.vz);die=1}if(!die)for(const o of g.obs)if(abs(o.x-b.x)<o.r&&abs(o.z-b.z)<o.r&&hypot(o.x-b.x,o.z-b.z)<o.r&&b.y<gy(o.x,o.z)+o.h){die=1;break}if(die){world.remove(b.o);puff(b.x,b.y,b.z,b.k=="ice"?"#a8e4f2":"#ffffff",b.k=="ice"?12:3,b.k=="ice"?5:2);return false}return true});if(g.over)return;
 g.nades=g.nades.filter(n=>{n.t-=dt;n.vy-=16*dt;n.x+=n.vx*dt;n.y+=n.vy*dt;n.z+=n.vz*dt;const y=gy(n.x,n.z)+.15;if(n.y<y){n.y=y;n.vy*=-.35;n.vx*=.6;n.vz*=.6}n.o.position.set(n.x,n.y,n.z);if(n.t>0&&!(n.t<1.4&&g.en.some(e=>!e.dead&&dist(e,n)<1.6)))return true;world.remove(n.o);boom(n.x,n.y+.3,n.z,6.5,95*(1+upl("dmg")*.12),"p");return false});
 g.rings=g.rings.filter(r=>{r.t-=dt;if(r.k=="b"){const k=1-r.t/r.m;r.o.scale.setScalar(r.r*(.3+k*.7));r.o.material.opacity=1-k}if(r.t>0)return true;world.remove(r.o);if(r.k=="s")boom(r.x,gy(r.x,r.z)+.4,r.z,3.8,r.d,"e");else r.o.material.dispose();return false});if(g.over)return;
 g.en=g.en.filter(e=>(!e.dead&&!e.gone)||e.boss);events(dt);if(g.over)return;
 const t=T[m.t];t.up(dt);body(dt);camera()}
function move(dt){const g=G,ice=onIce(P.x,P.z);
 P.crouch=inp.crouch&&P.roll<=0?1:0;P.hid=P.crouch&&g.hides.some(h=>dist(P,h)<2.1)?1:0;
 let x=inp.x,y=inp.y,l=hypot(x,y);if(l>1){x/=l;y/=l}l=min(1,l);const F=[-sin(yaw),-cos(yaw)],R=[cos(yaw),-sin(yaw)];let sp=(P.crouch?2.9:inp.run&&!inp.aim&&!inp.fire&&y>-.1?8.4:inp.aim?3.6:5.6)*(1+upl("boots")*.04);
 let wx=(F[0]*y+R[0]*x)*sp,wz=(F[1]*y+R[1]*x)*sp;
 if(inp.roll&&P.rollCd<=0){P.roll=.42;P.rollCd=1;const h=l>.1?atan2(wx,wz):P.ry;P.rx=sin(h)*13;P.rz=cos(h)*13;sfx("roll");puff(P.x,P.y+.2,P.z,"#ffffff",8,3)}inp.roll=0;
 if(P.roll>0){P.roll-=dt;wx=P.rx;wz=P.rz}
 const a=min(1,dt*(ice?1.7:P.roll>0?20:12));P.vx+=(wx-P.vx)*a;P.vz+=(wz-P.vz)*a;const pw=g.gust*CC.storm*1.1*(P.crouch?.3:1);P.kx*=1-min(1,dt*6);P.kz*=1-min(1,dt*6);
 const q=push(P.x+(P.vx+P.kx+g.wind.x*pw)*dt,P.z+(P.vz+P.kz+g.wind.z*pw)*dt,.42);P.x=q.x;P.z=q.z;P.y=gy(P.x,P.z);P.ry=yaw+PI;P.mv=hypot(P.vx,P.vz);P.ph+=dt*P.mv*1.75;
 if(P.rel>0){P.rel-=dt;if(P.rel<=0)P.ammo[P.gun]=GUNS[P.gun].mag}if(inp.reload){inp.reload=0;reload()}
 if(inp.nade){inp.nade=0;if(P.nade>0&&!g.noGun){P.nade--;const o=model("nade",()=>[[sph(),"#2b3b45",0,0,0,.3],[box(),"#e63a26",0,.15,0,.1,.12,.1]]);world.add(o);g.nades.push({o,x:P.x,y:P.y+1.6,z:P.z,vx:dirv.x*17+P.vx*.4,vy:dirv.y*17+5.5,vz:dirv.z*17+P.vz*.4,t:2})}}
 if(inp.fire&&P.cd<=0&&P.rel<=0&&P.roll<=0){if(!g.over)shoot()}
 P.step-=P.mv*dt;if(P.step<0&&P.mv>.5&&!ice){P.step=.95;footI++;const s=footI%2?.17:-.17,h=atan2(P.vx,P.vz);feet.setMatrixAt(footI%180,M4.makeTranslation(P.x+cos(h)*s,P.y+.05,P.z-sin(h)*s));feet.instanceMatrix.needsUpdate=true}}
function sled(dt){const ice=onIce(P.x,P.z),mx=19*(1+upl("boots")*.02);P.crouch=0;P.sp+=((inp.y>.1?mx*inp.y:inp.y<-.1?-5:0)-P.sp)*dt*(inp.y<-.1?2.2:inp.y>.1?.9:.5);P.hd-=inp.x*dt*2.1*clamp(P.sp/7,-1,1)*(1.15-.3*abs(P.sp)/mx);const a=min(1,dt*(ice?1.4:6));P.vx+=(sin(P.hd)*P.sp-P.vx)*a;P.vz+=(cos(P.hd)*P.sp-P.vz)*a;
 const q=push(P.x+(P.vx+P.kx)*dt,P.z+(P.vz+P.kz)*dt,.75);P.kx*=1-min(1,dt*5);P.kz*=1-min(1,dt*5);if(q.hit&&abs(P.sp)>6){if(q.hit!=1)hurtP(P.sp*.8,null,null,"Chana qattiq urildi");P.sp*=.25;G.shake=.4;puff(q.x,P.y+1,q.z,"#ffffff",18,6)}P.x=q.x;P.z=q.z;P.y=gy(P.x,P.z);P.ry=P.hd;P.mv=0;yaw+=angd(yaw,P.hd+PI)*min(1,dt*4);pitch=lerp(pitch,-.12,dt*3);
 if(abs(P.sp)>3&&random()<.6)puff(P.x-sin(P.hd)*1.3,P.y+.2,P.z-cos(P.hd)*1.3,"#ffffff",1,2.4);const n=P.sled;n.position.set(P.x,P.y,P.z);n.rotation.y=P.hd;n.rotation.z=inp.x*.13;const e=.9;n.rotation.x=-atan2(gy(P.x+sin(P.hd)*e,P.z+cos(P.hd)*e)-gy(P.x-sin(P.hd)*e,P.z-cos(P.hd)*e),2*e)}
function body(dt){const u=P.u,s=P.mv>.3?sin(P.ph)*min(.85,P.mv*.13):0;u.g.visible=!(inp.aim&&GUNS[P.gun].zoom&&!P.sled&&!G.over);u.g.position.set(P.x,P.y+(P.sled?.42:0),P.z);u.g.rotation.y=P.ry;u.L.rotation.x=P.sled?-1.3:s;u.R.rotation.x=P.sled?-1.3:-s;u.b.position.y=P.crouch?-.42:abs(s)*.06;u.b.rotation.x=P.crouch?.35:inp.run&&P.mv>6?.16:.02;if(P.crouch){u.L.rotation.x=s-.7;u.R.rotation.x=.7-s}u.g.rotation.x=0;if(P.roll>0){u.b.rotation.x=(1-P.roll/.42)*6.28;u.b.position.y=-.5}
 u.gunp.visible=!P.sled&&!G.noGun;u.gunp.rotation.x=-pitch-(G.kick||0)*.12+(P.rel>0?.7:0)-(P.crouch?.35:0);u.gunp.position.z=.45-(G.kick||0)*.12;const g=!P.sled&&!G.noGun;u.aR.rotation.x=g?-1.25-pitch:P.sled?-1.1:-s;u.aL.rotation.x=g?-1.4-pitch:P.sled?-1.1:s;u.aL.rotation.y=g?.0:0;u.aL.rotation.z=g?-.55:0;u.tail.rotation.x=-.85+sin(G.t*9)*.16*(1+G.gust)+G.gust*.55+min(.4,P.mv*.05);u.tail.rotation.y=sin(G.t*6)*.3;u.head.rotation.x=-pitch*.6;
 if(G.over=="lose"){u.g.rotation.x=-min(1.45,(1.6-G.overT)*3)}}
function pet(dt){const w=G.pet;w.cd-=dt;let t=null,b=18;for(const e of G.en)if(!e.dead&&!e.boss&&!e.d.fly&&e.fight){const d=dist(w,e);if(d<b){b=d;t=e}}if(G.stealthy&&!G.spotted)t=null;const q=t||P,d=dist(w,q),st=t?1.5:3;if(d>st){const a=atan2(q.x-w.x,q.z-w.z),s=min(9.5,d*2.5);w.x+=sin(a)*s*dt;w.z+=cos(a)*s*dt;const p=push(w.x,w.z,.4);w.x=p.x;w.z=p.z;w.ry=a;w.ph+=dt*s*2;w.mv=1}else{w.mv=0;if(t&&w.cd<=0){w.cd=.9;hurtE(t,16+G.m.c*3,0,"pet")}}w.g.position.set(w.x,gy(w.x,w.z),w.z);w.g.rotation.y=w.ry||0;w.legs.forEach((l,i)=>l.rotation.x=w.mv?sin(w.ph)*(i==1||i==2?.8:-.8):0)}
function fx(dt){const c=new T3.Color;for(let i=0;i<220;i++){const p=parts[i];if(p.l>0){p.l-=dt;p.vy-=7*dt;p.x+=(p.vx+G.wind.x*2*CC.storm)*dt;p.y+=p.vy*dt;p.z+=(p.vz+G.wind.z*2*CC.storm)*dt;const s=max(0,p.l/p.m)*1.4;partM.setMatrixAt(i,M4.makeScale(s,s,s).setPosition(p.x,p.y,p.z));if(p.n){p.n=0;partM.setColorAt(i,c.set(p.c));partM.instanceColor.needsUpdate=true}}else partM.setMatrixAt(i,Z4)}partM.instanceMatrix.needsUpdate=true;for(const t of tracers)if(t.l>0){t.l-=dt;t.material.opacity=t.l/.09;if(t.l<=0)t.visible=false}}
function end(k,why){if(G.over)return;G.over=k;G.why=why;G.overT=k=="win"?1.5:1.7;inp.fire=inp.aim=0;sfx(k);if(k=="win"){say("Missiya bajarildi!",2);const m=G.m,t=T[m.t];let s=1;const D=G.D,st=starT(m,D),h=P.hp/P.mhp;if(m.t=="race"?t.T-G.t>=t.T*D.tk:st?G.t<=st:m.t=="hide"?!G.spotted:h>=D.ok)s++;if(m.t=="steal"?!G.spotted:m.t=="survive"?!G.fireOut:m.t=="hide"?h>=min(.9,D.ok+.3):h>=D.ok&&P.w>=30)s++;G.stars=s;const md=SV.md[G.dk],old=md[m.id]||0,first=!SV.stars[m.id];G.coins=Math.round(G.coins*D.gm);G.rw=Math.round(((old?6:25+m.c*5)+max(0,s-old)*8)*D.gm);md[m.id]=max(old,s);G.newGun=GUNS.findIndex(x=>first&&x.need==done()+1);SV.stars[m.id]=max(SV.stars[m.id]||0,s);SV.coins+=G.coins+G.rw;save()}else{fails[G.id]=(fails[G.id]||0)+1;SV.coins+=floor(G.coins/2);save()}}
const starTxt=m=>{const D=MODES[SV.diff],s=starT(m,D),pc=x=>Math.round(x*100);return[m.t=="race"?`Vaqtning kamida ${pc(D.tk)} foizi qolsin`:s?`${floor(s/60)}:${String(s%60).padStart(2,"0")} ichida bajaring`:m.t=="hide"?"Bir marta ham ko‘rinmang":`Oxirida jon ${pc(D.ok)}% dan kam bo‘lmasin`,m.t=="steal"?"Hech kimga ko‘rinmang":m.t=="survive"?"Gulxanni biror marta ham o‘chirmang":m.t=="hide"?`Oxirida jon ${pc(min(.9,D.ok+.3))}% dan kam bo‘lmasin`:`Oxirida jon ${pc(D.ok)}%, issiqlik 30% dan kam bo‘lmasin`]};

/* ---------- chizish ---------- */
const snowO=T3&&new T3.Vector3;
function render(dt){const c=CC,g=G,w=(.35+g.gust*1.1)*(.5+c.storm)*13,W=g.wind;if(g.menu){const nar=innerWidth<innerHeight,o=calm?0:sin(g.t*.25);g.gust=.55;eye.set(2.6+o*.5,2.3,16.4);cam.position.copy(eye);cam.lookAt(nar?4.6:1.4,nar?.1:2.5,6);cam.fov=nar?64:52}else{cam.position.copy(eye);if(g.shake&&!calm){cam.position.x+=(random()-.5)*g.shake*.5;cam.position.y+=(random()-.5)*g.shake*.5}V.copy(eye).add(dirv);cam.lookAt(V);cam.fov=fov}cam.updateProjectionMatrix();
 const wh=clamp(g.white,0,1);scene.fog.density=c.den*1.25*(1+g.gust*.85*c.storm+wh*1.9)*(inp.aim&&GUNS[P.gun].zoom?.6:1);dome.position.copy(cam.position);peaks.position.set(cam.position.x*.6,0,cam.position.z*.6);dome.material.uniforms.t.value=g.t;dome.material.uniforms.g.value=max(g.gust*c.storm,wh);const fc=scene.fog.color;peaks.children.forEach((k,i)=>{k.material.color.set(c.top).lerp(fc,clamp((i?.55:.74)+g.gust*c.storm*.4+wh,0,1))});
 const vx=W.x*w,vz=W.z*w,vy=-4.2-c.storm*2;snowO.x=(snowO.x+vx*dt)%56;snowO.y=(snowO.y+vy*dt)%30;snowO.z=(snowO.z+vz*dt)%56;const u=snow.material.uniforms,k=.016+g.gust*.012;u.o.value.copy(snowO);u.v.value.set(vx*k,vy*k*1.2,vz*k);u.c.value.copy(cam.position);u.k.value=.75;flakes.geometry.setDrawRange(0,floor(7000*clamp(.45+c.storm*.5+g.gust*.3,0,1)));snow.geometry.setDrawRange(0,2*floor(6500*clamp(.42+c.storm*.45+g.gust*.4+wh*.3,0,1)));
 const px=g.menu?0:P.x,pz=g.menu?0:P.z;sun.position.set(px+26,46,pz+18);sun.target.position.set(px,0,pz);const F=nearestFire(px,pz);if(F){fireL.position.set(F.x,gy(F.x,F.z)+1.4,F.z);fireL.intensity=(CC.night?.85:.5)+sin(g.t*13)*.15}else fireL.intensity=0;lamp.position.set(px-sin(yaw)*2,(P.y||0)+2.6,pz-cos(yaw)*2);muzL.intensity=g.muz>0?2.2:0;muzL.position.set(P.x+sin(P.ry)*1.3,P.y+1.5,P.z+cos(P.ry)*1.3);
 if(wg&&AC){const n=AC.currentTime;wg.gain.setTargetAtTime(SV.mute||paused?0:.05+(.06+g.gust*.16)*(.4+c.storm),n,.4);wf.frequency.setTargetAtTime(260+g.gust*380+sin(g.t*.7)*70,n,.4)}
 ren.render(scene,cam)}
let paused=false;
// gulxan markazidan masofa (m) va soniyasiga ketadigan jon
const FIRE={on:1.3,near:2.4,hot:28,warm:9};
function nearestFire(x,z){let b=null,q=1e9;for(const f of G.fires)if(f.on){const d=hypot(f.x-x,f.z-z);if(d<q){q=d;b=f}}return b}
