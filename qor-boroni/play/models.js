// Modellar: hammasi oddiy shakllardan yig'iladi, tashqi fayl yo'q
const T3=window.THREE,PI=Math.PI;
const GEO={};
const g_=(k,f)=>GEO[k]||(GEO[k]=f());
const box=()=>g_("box",()=>new T3.BoxGeometry(1,1,1)),cyl=(t=1,n=8)=>g_("cyl"+t+n,()=>new T3.CylinderGeometry(t/2,.5,1,n)),
 cone=(n=7)=>g_("cone"+n,()=>new T3.ConeGeometry(.5,1,n)),sph=(d=1)=>g_("sph"+d,()=>new T3.IcosahedronGeometry(.5,d));
// [geometriya, rang, x,y,z, sx,sy,sz, rx,ry,rz]
function merge(parts){
 const P=[],N=[],C=[],m=new T3.Matrix4,q=new T3.Quaternion,e=new T3.Euler,c=new T3.Color;
 for(const[g0,col,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0]of parts){
  const g=g0.index?g0.toNonIndexed():g0.clone();
  g.applyMatrix4(m.compose(new T3.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T3.Vector3(sx,sy,sz)));
  g.computeVertexNormals();c.set(col);
  const p=g.attributes.position.array,n=g.attributes.normal.array;
  for(let i=0;i<p.length;i+=3){P.push(p[i],p[i+1],p[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(c.r,c.g,c.b)}
 }
 const o=new T3.BufferGeometry;o.setAttribute("position",new T3.Float32BufferAttribute(P,3));o.setAttribute("normal",new T3.Float32BufferAttribute(N,3));o.setAttribute("color",new T3.Float32BufferAttribute(C,3));return o}
const VC=T3&&new T3.MeshLambertMaterial({vertexColors:true}),GLOW=T3&&new T3.MeshBasicMaterial({vertexColors:true,fog:false});
const mesh=(g,m=VC,sh=true)=>{const o=new T3.Mesh(g,m);o.castShadow=sh;return o};
const model=(k,parts,m,sh)=>mesh(g_(k,()=>merge(parts())),m,sh);
const pivot=(o,x,y,z)=>{const g=new T3.Group;g.position.set(x,y,z);g.add(o);return g};

function human(k,coat,hat,gun){
 const g=new T3.Group,b=new T3.Group;g.add(b);
 b.add(model("hb"+k,()=>[[cyl(.72),coat,0,1.0,0,.78,.95,.6],[cyl(),"#2b3b45",0,.86,0,.8,.1,.62],[box(),"#38505c",0,1.12,-.4,.5,.62,.28],[cyl(),"#5b7683",0,1.5,-.4,.2,.56,.2,0,0,PI/2],
  [cyl(),"#e63a26",0,1.52,.02,.56,.2,.5],[box(),"#e63a26",.16,1.25,.3,.15,.5,.07,-.1,0,.08],[box(),"#ffffff",0,.56,0,.74,.1,.6]]));
 const head=pivot(model("hh"+k,()=>[[sph(),"#e9b48e",0,.2,0,.44,.48,.44],[cyl(.85),hat,0,.38,0,.54,.28,.54],[box(),hat,0,.2,-.14,.5,.4,.26],[box(),"#f4f4ee",0,.33,.01,.58,.13,.56],[box(),hat,.25,.12,0,.1,.34,.26],[box(),hat,-.25,.12,0,.1,.34,.26],
  [box(),"#1b2a33",.09,.2,.215,.06,.07,.03],[box(),"#1b2a33",-.09,.2,.215,.06,.07,.03]]),0,1.6,0);b.add(head);
 const leg=()=>model("hl"+k,()=>[[cyl(.9),"#2b4350",0,-.26,0,.27,.54,.27],[box(),"#1c2b33",0,-.55,.06,.27,.16,.42]]);
 const L=pivot(leg(),.19,.64,0),R=pivot(leg(),-.19,.64,0);g.add(L,R);
 const arm=()=>model("ha"+k,()=>[[cyl(.85),coat,0,-.27,0,.25,.6,.25],[sph(),"#1c2b33",0,-.6,0,.24]]);
 const aL=pivot(arm(),.45,1.4,0),aR=pivot(arm(),-.45,1.4,0);b.add(aL,aR);
 let tail=pivot(model("ht",()=>[[box(),"#e63a26",0,-.05,-.4,.2,.07,.8]]),-.1,1.52,-.2);b.add(tail);
 const u={g,b,head,L,R,aL,aR,tail,guns:[]};
 if(gun){u.gunp=new T3.Group;u.gunp.position.set(-.3,1.3,.45);b.add(u.gunp);
  const D="#22303a",M="#6b8290";
  [[[box(),D,0,0,.05,.09,.13,.4],[box(),D,0,-.13,-.08,.08,.22,.1]],
   [[box(),D,0,0,.1,.1,.16,.7],[cyl(),M,0,.02,.62,.05,.5,.05,PI/2],[box(),M,0,-.2,.2,.08,.32,.12,.25],[box(),"#7a5136",0,-.04,-.36,.09,.17,.3]],
   [[cyl(),D,.045,.02,.4,.09,.9,.09,PI/2],[cyl(),D,-.045,.02,.4,.09,.9,.09,PI/2],[box(),"#7a5136",0,-.03,-.15,.13,.16,.6]],
   [[box(),"#dfe9ee",0,0,.05,.1,.15,.8],[cyl(),D,0,.02,.85,.05,1,.05,PI/2],[cyl(),D,0,.17,.08,.1,.4,.1,PI/2],[box(),"#dfe9ee",0,-.05,-.42,.09,.2,.3]],
   [[box(),"#e7f4f8",0,0,.1,.18,.22,.75],[cyl(),"#17c3c9",0,0,.55,.2,.12,.2,PI/2],[cyl(),"#17c3c9",0,.13,.1,.1,.5,.1,PI/2]]
  ].forEach((p,i)=>{const m=model("gun"+i,()=>p);u.gunp.add(m);u.guns.push(m)})}
 return u}
const ROB={grunt:["#44545f","#5d717d",1],heavy:["#5a3b38","#7c524c",1.45],sniper:["#dbe7ec","#a9bfca",1.05],gold:["#e0a81c","#f7d154",.9]};
function robot(kind){
 const[a,b,s]=ROB[kind],g=new T3.Group,u={g};g.scale.setScalar(s);
 g.add(model("rb"+kind,()=>[[box(),a,0,1.15,0,.86,.72,.52],[box(),b,0,1.2,.27,.6,.4,.06],[box(),a,0,.7,0,.5,.22,.4],[box(),b,.5,1.42,0,.26,.24,.42],[box(),b,-.5,1.42,0,.26,.24,.42],[box(),a,0,1.72,0,.46,.36,.44],[cyl(),b,.16,2.04,0,.03,.34,.03],[box(),"#ffffff",0,1.92,0,.48,.05,.46],[box(),"#ffffff",.5,1.55,0,.28,.05,.44],[box(),"#ffffff",-.5,1.55,0,.28,.05,.44]]));
 g.add(model("re",()=>[[box(),"#ff2a12",0,1.74,.23,.34,.09,.03],[box(),"#ff2a12",0,1.2,.31,.12,.12,.03],[sph(0),"#ff2a12",.16,2.24,0,.09]],GLOW,false));
 const leg=()=>model("rl"+kind,()=>[[box(),a,0,-.28,0,.2,.6,.24],[box(),b,0,-.58,.06,.28,.12,.42]]);
 u.L=pivot(leg(),.24,.64,0);u.R=pivot(leg(),-.24,.64,0);
 const arm=()=>model("ra"+kind,()=>[[box(),a,0,-.25,0,.18,.6,.2]]);
 u.aL=pivot(arm(),.54,1.35,0);u.aR=pivot(arm(),-.54,1.35,0);
 u.aR.add(model("rg"+(kind=="sniper"),()=>[[box(),"#1d262c",0,-.6,.1,.12,kind=="sniper"?1.3:.7,.14]]));
 g.add(u.L,u.R,u.aL,u.aR);return u}
function drone(){const g=new T3.Group,u={g};
 g.add(model("db",()=>[[sph(),"#44545f",0,0,0,.7,.4,.7],[box(),"#5d717d",0,.05,0,1.5,.07,.1],[box(),"#5d717d",0,.05,0,.1,.07,1.5]]),model("de",()=>[[sph(0),"#ff2a12",0,-.06,.3,.2]],GLOW,false));
 u.rot=[[.75,0],[-.75,0],[0,.75],[0,-.75]].map(([x,z])=>{const r=model("dr",()=>[[box(),"#dfe9ee",0,0,0,.7,.02,.09]],VC,false);r.position.set(x,.14,z);g.add(r);return r});return u}
function wolf(k,col,eye){const g=new T3.Group,u={g,legs:[]};
 g.add(model("wb"+k,()=>[[box(),col,0,.78,-.1,.44,.46,1.15],[box(),"#eef3f5",0,.86,.36,.52,.56,.42],[box(),col,0,1.14,.72,.36,.34,.4],[box(),"#dfe6e9",0,1.06,1,.2,.18,.32],[box(),"#1a2227",0,1.12,1.17,.1,.08,.04],[cone(4),col,.12,1.4,.64,.14,.26,.12],[cone(4),col,-.12,1.4,.64,.14,.26,.12],[box(),col,0,.92,-.86,.16,.18,.6,-.5]]),
  model("we"+eye,()=>[[box(),eye,.1,1.2,.925,.07,.05,.02],[box(),eye,-.1,1.2,.925,.07,.05,.02]],GLOW,false));
 for(const[x,z]of[[.16,.3],[-.16,.3],[.16,-.55],[-.16,-.55]]){const l=pivot(model("wl"+k,()=>[[box(),col,0,-.28,0,.13,.6,.15]]),x,.6,z);g.add(l);u.legs.push(l)}
 return u}
function yeti(){const g=new T3.Group,u={g};
 g.add(model("yb",()=>[[sph(),"#eef6fa",0,2.5,0,2.7,2.9,2.1],[sph(),"#d6e6ee",0,1.7,.1,2.3,1.9,1.9],[sph(),"#f8fcff",0,4,.35,1.5,1.5,1.4],[sph(),"#7ea6b8",0,3.85,.86,.95,.95,.5],[box(),"#24404e",0,3.6,1.08,.5,.12,.1],[cone(4),"#fff",.17,3.62,1.12,.1,.22,.08],[cone(4),"#fff",-.17,3.62,1.12,.1,.22,.08],[cone(6),"#4f6f7e",.6,4.6,.3,.3,.9,.3,0,0,-.6],[cone(6),"#4f6f7e",-.6,4.6,.3,.3,.9,.3,0,0,.6]]),
  model("ye",()=>[[sph(0),"#ff2a12",.2,4,1.1,.17],[sph(0),"#ff2a12",-.2,4,1.1,.17]],GLOW,false));
 const arm=()=>model("ya",()=>[[sph(),"#e4eff5",0,-.8,0,.95,2.2,.95],[sph(),"#7ea6b8",0,-1.9,.1,.85]]);
 u.aL=pivot(arm(),1.45,3.2,0);u.aR=pivot(arm(),-1.45,3.2,0);const leg=()=>model("yl",()=>[[sph(),"#d6e6ee",0,-.5,0,1,1.4,1.1]]);u.L=pivot(leg(),.65,1.1,0);u.R=pivot(leg(),-.65,1.1,0);g.add(u.aL,u.aR,u.L,u.R);return u}
function mech(){const g=new T3.Group,u={g};
 g.add(model("mb",()=>[[box(),"#3d4c57",0,3.7,0,2.4,1.5,2],[box(),"#5d717d",0,4.6,-.2,1.6,.5,1.4],[box(),"#fff",0,4.88,-.2,1.7,.1,1.5],[box(),"#e63a26",0,3.05,0,2.5,.16,2.1],[cyl(),"#22303a",0,2.8,0,1.1,.6,1.1],[box(),"#22303a",.75,4.75,.2,.5,.5,1],[box(),"#22303a",-.75,4.75,.2,.5,.5,1]]),
  model("me",()=>[[sph(),"#ff2a12",0,3.75,.95,.8],[box(),"#ff2a12",0,4.62,.51,1,.1,.04]],GLOW,false));
 const leg=()=>model("ml",()=>[[box(),"#4b5d69",0,-.7,-.2,.5,1.6,.6,.35],[box(),"#3d4c57",0,-1.9,-.2,.42,1.5,.5,-.3],[box(),"#22303a",0,-2.65,.1,.9,.3,1.4]]);
 const arm=()=>model("ma",()=>[[box(),"#5d717d",0,-.2,.1,.6,.9,.8],[cyl(),"#22303a",0,-.4,1,.36,1.7,.36,PI/2]]);
 u.L=pivot(leg(),.95,2.8,0);u.R=pivot(leg(),-.95,2.8,0);u.aL=pivot(arm(),1.6,3.9,0);u.aR=pivot(arm(),-1.6,3.9,0);g.add(u.L,u.R,u.aL,u.aR);return u}
const SM={
 fire:()=>model("fire",()=>{const a=[];for(let i=0;i<8;i++)a.push([sph(0),"#6f7f88",Math.cos(i*PI/4)*.95,.1,Math.sin(i*PI/4)*.95,.42]);for(let i=0;i<4;i++)a.push([cyl(),"#6b4630",0,.22,0,.18,1.3,.18,PI/2-.25,i*PI/4,0]);return a}),
 flame:()=>model("flame",()=>[[cone(6),"#ff5a1e",0,.75,0,.8,1.4,.8],[cone(6),"#ffb02e",.05,.6,.05,.5,1,.5],[cone(5),"#fff0a8",0,.45,0,.26,.6,.26]],GLOW,false),
 house:()=>model("house",()=>[[box(),"#8a5a3c",0,1.5,0,5,3,4],[box(),"#6d452d",0,.5,0,5.1,.12,4.1],[box(),"#6d452d",0,1.5,0,5.1,.12,4.1],[box(),"#6d452d",0,2.4,0,5.1,.12,4.1],[cyl(1,3),"#7b2f25",0,3.7,0,4.9,5.5,3.2,0,0,PI/2],[box(),"#ffffff",0,4.05,1.15,5.8,.3,2.9,.72],[box(),"#ffffff",0,4.05,-1.15,5.8,.3,2.9,-.72],[box(),"#4e3121",0,1.05,2.03,1,2.1,.1],[box(),"#5b6a72",1.6,4.9,-.4,.6,1.6,.6],[box(),"#fff",1.6,5.75,-.4,.7,.14,.7]]),
 win:()=>model("win",()=>[[box(),"#ffd27a",1.6,1.6,2.03,.9,.9,.06],[box(),"#ffd27a",-1.6,1.6,2.03,.9,.9,.06],[box(),"#ffd27a",2.53,1.6,0,.06,.9,1]],GLOW,false),
 bush:()=>model("bush",()=>[[sph(),"#ffffff",0,.15,0,3.7,.9,3.7],[cone(6),"#2f6b5b",.8,.75,.4,1.1,1.6,1.1,.2],[cone(6),"#3b7c69",-.8,.7,.3,1.1,1.5,1.1,0,0,.25],[cone(6),"#2f6b5b",0,.8,-.9,1.2,1.7,1.2,-.2],[cone(6),"#3b7c69",.2,.6,1.1,.9,1.2,.9,.3],[sph(0),"#fff",.8,1.4,.4,.5,.3,.5],[sph(0),"#fff",0,1.5,-.9,.5,.3,.5]]),
 cage:()=>model("cage",()=>[[cyl(.7,6),"#8fdcf0",0,1.2,0,1.9,2.6,1.9]],g_("icem",()=>new T3.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.55})),false),
 gen:()=>model("gen",()=>[[cyl(),"#3d4c57",0,.4,0,2.4,.8,2.4],[cyl(.6),"#5d717d",0,1.7,0,1.5,2,1.5],[box(),"#fff",0,.83,0,1.9,.08,1.9],[cyl(),"#22303a",0,3.2,0,.16,1.6,.16]]),
 genc:()=>model("genc",()=>[[sph(),"#23d5e8",0,4.1,0,.8],[cyl(),"#23d5e8",0,1.6,0,1.42,.14,1.42],[cyl(),"#23d5e8",0,2.1,0,1.2,.12,1.2]],GLOW,false),
 core:()=>model("core",()=>[[cyl(),"#3d4c57",0,.35,0,1.1,.7,1.1],[cyl(),"#5d717d",0,.75,0,.7,.14,.7]]),
 coreg:()=>model("coreg",()=>[[sph(0),"#ff7a1c",0,1.35,0,.6]],GLOW,false),
 chest:()=>model("chest",()=>[[box(),"#7a4a2c",0,.35,0,1.2,.6,.8],[cyl(),"#8f5a36",0,.65,0,.8,1.2,.7,0,0,PI/2],[box(),"#e0a81c",0,.5,.4,.2,.26,.08],[box(),"#e0a81c",.4,.5,0,.1,.75,.84],[box(),"#e0a81c",-.4,.5,0,.1,.75,.84]]),
 crate:()=>model("crate",()=>[[box(),"#17868f",0,.45,0,.9],[box(),"#0e5d64",0,.45,0,.94,.16,.94],[box(),"#ffffff",0,.92,0,.86,.06,.86]]),
 crateg:()=>model("crateg",()=>[[box(),"#7ff6ff",0,.62,.46,.3,.09,.02],[box(),"#7ff6ff",.12,.52,.46,.09,.16,.02],[box(),"#7ff6ff",0,.42,.46,.09,.12,.02],[box(),"#7ff6ff",0,.27,.46,.09,.07,.02]],GLOW,false),
 med:()=>model("med",()=>[[box(),"#fff",0,.3,0,.6,.45,.4],[box(),"#e63a26",0,.3,.21,.3,.1,.02],[box(),"#e63a26",0,.3,.21,.1,.3,.02]]),
 tea:()=>model("tea",()=>[[cyl(),"#e63a26",0,.35,0,.32,.6,.32],[cyl(),"#dfe9ee",0,.72,0,.26,.16,.26],[box(),"#dfe9ee",.2,.38,0,.08,.3,.08]]),
 coin:()=>model("coin",()=>[[cyl(1,10),"#f2b81f",0,.5,0,.55,.1,.55,PI/2],[cyl(1,10),"#ffdc6b",0,.5,0,.36,.13,.36,PI/2]]),
 wood:()=>model("wood",()=>[[cyl(),"#7a5136",0,.18,.15,.28,1.1,.28,0,0,PI/2],[cyl(),"#8d6144",0,.18,-.17,.28,1.1,.28,0,0,PI/2],[cyl(),"#7a5136",0,.42,0,.28,1.1,.28,0,0,PI/2]]),
 gate:()=>model("gate",()=>[[cyl(),"#e63a26",3.4,1.6,0,.18,3.2,.18],[cyl(),"#e63a26",-3.4,1.6,0,.18,3.2,.18],[box(),"#e63a26",0,3.1,0,7,.5,.1],[box(),"#fff",1.4,3.1,0,.9,.5,.13],[box(),"#fff",-1.4,3.1,0,.9,.5,.13]]),
 sled:()=>model("sled",()=>[[box(),"#e63a26",0,.6,.2,.8,.4,1.7],[box(),"#c42d1b",0,.75,1.05,.7,.3,.7,.35],[box(),"#22303a",0,.9,-.35,.55,.24,1],[box(),"#bfe6f2",0,1.15,.85,.6,.45,.05,-.5],[box(),"#22303a",.45,.12,.8,.14,.1,1.4],[box(),"#22303a",-.45,.12,.8,.14,.1,1.4],[box(),"#1c2b33",0,.25,-.5,.6,.35,1.5],[box(),"#22303a",0,1.05,.5,.9,.06,.06]]),
 roll:()=>model("roll",()=>[[sph(),"#f8fcff",0,0,0,3.2],[sph(0),"#cfe0ea",.5,.6,.4,2.2],[box(),"#5a4636",.9,.9,.6,.9,.2,.2]]),
 mast:()=>model("mast",()=>[[cyl(.4),"#5d717d",0,9,0,1,18,1],[box(),"#3d4c57",0,1,0,3,2,3],[box(),"#fff",0,2.05,0,3.1,.12,3.1],[cone(10),"#dfe9ee",.9,14,0,3.4,1.2,3.4,0,0,1.2]]),
 cont:()=>model("cont",()=>[[box(),"#2f7f88",0,1.3,0,6,2.6,2.6],[box(),"#256770",0,1.3,1.32,5.6,.2,.05],[box(),"#256770",0,1.9,1.32,5.6,.2,.05],[box(),"#fff",0,2.65,0,6.1,.16,2.7]]),
 crystal:()=>model("crystal",()=>[[cone(5),"#8fe9f0",0,1.6,0,1.6,4,1.6],[cone(5),"#6fd0dd",.8,.9,.3,1,2.4,1,0,0,-.5],[cone(5),"#b9f6f7",-.6,.8,.4,.9,2,.9,.3,0,.5]]),
};
