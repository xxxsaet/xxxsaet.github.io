// Modellar: qurol, askar, robotlar, ulkan mashina. Hammasi kod bilan yasaladi
const PAL={st:"#b4bcc3",wh:"#dde2e4",dk:"#272c33",bk:"#14171b",ye:"#e08f12",or:"#d9551c",re:"#a82a1c",bl:"#2f5f8f",ru:"#7b4a34",gy:"#6d757c",ol:"#51452f",br:"#4a3526"};
const PM={m:.35,r:.5,u:.25},SM={m:.9,r:.34,u:.1},BM={m:.3,r:.55,u:0},CL={m:0,r:.95,u:0},GL=(e=4)=>({m:0,r:1,e,u:0});


const CLO={m:0,r:.92,u:.1},LEA={m:.05,r:.75,u:.06};
/* ---------- robotlar (oldi +z) ---------- */
const GC={};const gm=(k,f,uv=.6)=>{const g=GC[k]||(GC[k]=f(new Geo(uv)).build()),m=new T.Mesh(g,MAT);m.castShadow=true;m.receiveShadow=true;return m};
const piv=(o,x,y,z)=>{const g=new T.Group;g.position.set(x,y,z);g.add(...[].concat(o));return g};
const ROB={
 trooper:g0=>{const g=new T.Group,S={...PM,m:.6,b:.03},D={...BM,m:.7,b:.02};
  const b=gm("rb",g=>{g.box(0,1.18,0,.62,.5,.42,PAL.wh,{...S,b:.09});g.box(0,1.22,.2,.4,.3,.1,PAL.re,{...S});g.box(0,.86,0,.3,.24,.26,PAL.dk,D);g.box(0,1.2,-.27,.42,.42,.16,PAL.dk,D);for(const s of[-1,1]){g.cyl(s*.12,1.35,-.33,s*.16,1.75,-.4,.03,PAL.gy,SM);g.box(s*.43,1.34,0,.24,.2,.34,PAL.re,{...S,b:.05});g.cyl(s*.44,1.28,0,s*.46,.98,.1,.06,PAL.dk,SM);g.cyl(s*.46,.98,.1,s*.3,.98,.42,.055,PAL.gy,SM)}g.box(.3,1,.5,.13,.17,.6,PAL.dk,D);g.cyl(.3,1.02,.78,.3,1.02,1.08,.035,PAL.gy,SM);g.box(.3,1.1,.5,.05,.03,.3,PAL.ye,PM);return g});
  const h=piv(gm("rh",g=>{g.box(0,.14,0,.28,.24,.32,PAL.wh,{...S,b:.06});g.box(0,.15,.16,.24,.07,.03,"#ff3a16",GL(7));g.box(0,.03,.08,.16,.1,.2,PAL.dk,D);g.cyl(.1,.24,-.05,.12,.44,-.1,.01,PAL.dk,SM);return g}),0,1.44,.02);
  const leg=()=>gm("rl",g=>{g.cyl(0,0,0,0,-.4,.09,.075,PAL.gy,{...SM,r2:.06});g.sph(0,-.4,.09,.085,PAL.ye,PM);g.cyl(0,-.4,.09,0,-.8,-.05,.07,PAL.wh,{...PM,r2:.05});g.box(0,-.82,.04,.17,.09,.34,PAL.dk,D);return g});
  const L=piv(leg(),.17,.86,0),R=piv(leg(),-.17,.86,0);g.add(b,h,L,R);return{g,h,L,R,muz:V(.3,1.02,1.1)}},
 heavy:()=>{const o=ROB.trooper();o.g.scale.setScalar(1.45);const sh=gm("rs",g=>{g.box(-.3,1.05,.62,.75,1.25,.09,PAL.ye,{...PM,b:.04,u:.4});for(let i=0;i<4;i++)g.box(-.3,.62+i*.28,.67,.7,.08,.03,PAL.bk,{...BM,t:[0,0,.5]});return g});o.g.add(sh);o.sh=sh;return o},
 drone:()=>{const g=new T.Group,D={...BM,m:.7,b:.02};
  g.add(gm("db",g=>{g.geom(SPH,0,0,0,.34,.27,.38,0,0,0,PAL.wh,{...PM,m:.6});g.cyl(0,-.02,.28,0,-.02,.41,.16,PAL.dk,{...SM,n:18});g.cyl(0,-.02,.4,0,-.02,.42,.105,"#ff3a16",{...GL(7),n:18});for(const s of[-1,1]){g.box(s*.5,.03,0,.42,.05,.14,PAL.re,{...PM,b:.015});g.torus(s*.86,.03,0,.25,.04,PI/2,0,PAL.dk,{...SM,n:22});g.cyl(s*.86,-.03,0,s*.86,.09,0,.05,PAL.gy,SM);g.cyl(s*.2,-.2,.1,s*.2,-.2,.5,.035,PAL.dk,SM)}g.box(0,.25,-.1,.08,.14,.2,PAL.ye,{...PM,b:.02});return g}));
  const r=[-1,1].map(s=>{const m=gm("dr",g=>{for(let i=0;i<3;i++)g.box(0,0,0,.44,.012,.05,PAL.dk,{...BM,t:[.2,i*PI/3,0]});return g});m.position.set(s*.86,.06,0);g.add(m);return m});return{g,r,muz:V(0,-.05,.6)}},
 turret:()=>{const g=new T.Group,D={...BM,m:.7,b:.03};
  g.add(gm("tb",g=>{g.cyl(0,0,0,0,.35,0,.62,PAL.dk,{...PM,r2:.45,n:8});g.cyl(0,.35,0,0,.95,0,.2,PAL.gy,SM);for(let i=0;i<4;i++){const a=i*PI/2+.78;g.box(cos(a)*.62,.09,sin(a)*.62,.22,.18,.22,PAL.ye,{...PM,b:.03,t:[0,-a,0]})}return g}));
  const h=piv(gm("th",g=>{g.box(0,0,0,.72,.5,.8,PAL.wh,{...PM,m:.6,b:.1});g.box(0,.02,.41,.3,.16,.04,"#ff3a16",GL(7));for(const s of[-1,1]){g.box(s*.46,-.02,.1,.2,.34,.6,PAL.re,{...PM,b:.04});g.cyl(s*.46,-.02,.4,s*.46,-.02,1.15,.055,PAL.dk,SM);g.cyl(s*.46,-.02,1.05,s*.46,-.02,1.2,.08,PAL.gy,SM)}return g}),0,1.15,0);g.add(h);return{g,h,muz:V(.46,1.13,1.25)}},
 crawler:()=>{const g=new T.Group;g.add(gm("cb",g=>{g.geom(SPH,0,.36,0,.32,.2,.36,0,0,0,PAL.dk,{...PM,m:.6});g.sph(0,.48,0,.17,"#ff5a12",GL(5));g.box(0,.36,.33,.2,.06,.04,"#ff3a16",GL(7));return g}));
  const l=[];for(let i=0;i<6;i++){const s=i<3?1:-1,z=(i%3-1)*.24,p=piv(gm("cl",g=>{g.cyl(0,0,0,.34,.22,0,.035,PAL.gy,SM);g.cyl(.34,.22,0,.56,-.34,0,.032,PAL.ye,{...PM,r2:.012});return g}),s*.18,.34,z);p.rotation.y=(s<0?PI:0)+(i%3-1)*-.45*s;g.add(p);l.push(p)}return{g,l}}};
function reactor(){const g=new T.Group;g.add(gm("re",g=>{g.cyl(0,0,0,0,.3,0,.85,PAL.dk,{...PM,n:12});g.cyl(0,2.1,0,0,2.4,0,.75,PAL.dk,{...PM,n:12});for(let i=0;i<4;i++){const a=i*PI/2+.4;g.cyl(cos(a)*.68,.25,sin(a)*.68,cos(a)*.62,2.15,sin(a)*.62,.07,PAL.ye,PM)}g.cyl(0,2.4,0,0,2.9,0,.2,PAL.gy,SM);return g}),gm("rc",g=>{g.cyl(0,.3,0,0,2.1,0,.42,"#58b8ff",{...GL(3.2),n:14});return g}));return{g}}
const barrel=()=>gm("ba",g=>{g.cyl(0,0,0,0,1.05,0,.32,PAL.re,{...PM,n:14});for(const y of[.04,.36,.7,1.02])g.torus(0,y,0,.325,.022,PI/2,0,PAL.dk,{...SM,n:16});g.box(0,.53,.32,.22,.2,.02,"#ffb020",GL(1.6));return g});

/* ---------- ulkan changalli mashina ---------- */
function titan(){
 const g=new T.Group,P={...PM,b:.14,u:.5,m:.5},D={...BM,b:.08,m:.8,u:.3},o={g,lamps:[],arms:[]};
 const mk=(f)=>f(new Geo(.25)).mesh();
 const body=mk(g=>{
  g.box(0,4.2,-1,10,3.6,7,PAL.re,P);g.box(0,6.8,-1.6,7.4,2.2,5.4,PAL.dk,D);g.box(0,8.5,-2.4,4.6,1.4,3.6,PAL.ru,P);g.box(0,2.2,.4,8.2,.7,5.4,PAL.dk,D);
  g.box(0,5.2,2.7,7.6,.5,.5,PAL.ye,P);g.box(0,3,2.7,8.6,.5,.6,PAL.ye,P);for(let i=-3;i<=3;i++)g.box(i*1.25,3,3.02,.5,.5,.04,PAL.bk,{...BM,t:[0,0,.5]});
  for(const s of[-1,1]){g.cyl(s*2.6,8,-3.4,s*2.6,12.5,-3.8,.55,PAL.dk,{...SM,n:14,u:.4});g.cyl(s*2.6,12.3,-3.8,s*2.6,13.2,-3.86,.72,PAL.gy,{...SM,n:14});
   g.box(s*7.2,3,-1,3,2.2,4,PAL.dk,D);g.box(s*8.6,-2.5,-1,1.7,11,2.4,PAL.gy,{...P,m:.8});g.box(s*8.6,.6,-1,2.3,1.1,3.1,PAL.ye,P);g.box(s*8.6,-9,-1,3,2.6,8,PAL.dk,D);
   for(let i=0;i<4;i++)g.cyl(s*5.05,3.2+i*.7,-3+i*.2,s*5.05,3.2+i*.7,1.6,.12,PAL.gy,{...SM,n:8});g.cyl(s*4.2,6,2,s*7.2,4,1.2,.2,PAL.bk,{...CL,n:10});g.cyl(s*3.4,7.6,.6,s*7,4.4,-.4,.16,PAL.or,{...CL,n:10})}
  for(let i=0;i<6;i++)g.box(-2.9+i*1.16,6.9,1.14,.8,1.5,.08,PAL.bk,{...BM,u:0});for(let i=0;i<12;i++)g.box(-3.6+i*.65,5.62,2.72,.08,.6,.08,PAL.ye,PM);g.box(0,5.95,2.72,7.4,.08,.08,PAL.ye,PM);
  g.cyl(-1.4,9,-2,-1.4,15.5,-2,.07,PAL.dk,SM);g.sph(-1.4,15.5,-2,.18,"#ff3010",GL(8));g.torus(0,4.05,2.62,1.15,.24,0,0,PAL.dk,{...SM,n:28});
  return g});g.add(body);
 o.core=mk(g=>{g.sph(0,4.05,2.45,.95,"#ff4a14",GL(4));return g});g.add(o.core);
 o.lid=mk(g=>{g.cyl(0,4.05,2.5,0,4.05,2.95,1.12,PAL.gy,{...SM,n:8,u:.4});g.box(0,4.05,2.98,1.5,.3,.1,PAL.ye,PM);return g});g.add(o.lid);
 for(const[x,y]of[[-2.6,6.3],[2.6,6.3],[-3.5,4.1],[3.5,4.1]]){const l=new T.Group;l.position.set(x,y,2.6);l.add(gm("tl0",g=>{g.cyl(0,0,-.3,0,0,.22,.66,PAL.dk,{...SM,n:18});g.torus(0,0,.22,.6,.09,0,0,PAL.st,{...SM,n:24});return g}));const e=gm("tl1",g=>{g.cyl(0,0,.18,0,0,.26,.52,"#fff0cf",{...GL(9),n:20});return g});l.add(e);g.add(l);o.lamps.push({g:l,e,hp:1})}
 const arm=s=>{const a={s,sh:V(s*6.4,5.6,1.2),A:V(),E:V(),W:V(s*6,8,6),open:.7,L1:11,L2:11,c:new T.Group,j:[]};
  a.u=gm("ta1",g=>{g.box(0,0,5.5,1.25,1.5,10.4,PAL.re,P);g.box(0,.86,5.5,.6,.4,9,PAL.dk,D);for(let i=0;i<6;i++)g.box(0,0,1.6+i*1.6,1.32,.5,.24,PAL.ye,PM);g.cyl(-.95,0,0,.95,0,0,1.05,PAL.dk,{...SM,n:18});g.cyl(-.8,1.1,1,-.8,1.1,6,.24,PAL.st,{...SM,r:.2});g.cyl(.8,1.1,1,.8,1.1,6,.24,PAL.st,{...SM,r:.2});return g},.25);
  a.f=gm("ta2",g=>{g.box(0,0,5.3,.95,1.15,10,PAL.re,P);g.cyl(-.85,0,0,.85,0,0,.9,PAL.ye,{...PM,n:18});g.cyl(0,-.85,1.5,0,-.75,8,.2,PAL.st,{...SM,r:.2});g.cyl(0,.75,.6,0,.62,9.6,.13,PAL.bk,CL);g.cyl(0,0,9.8,0,0,11,.62,PAL.dk,{...SM,r2:.8,n:14});return g},.25);
  const hook=g=>{const p=[];for(let i=0;i<=8;i++){const t=i/8,A=-.2+t*2.15;p.push([.2+2.7*sin(A)*(1-.12*t),.35+2.15*(1-cos(A))*.62+.55*(1-t)])}for(let i=8;i>=0;i--){const t=i/8,A=-.2+t*2.15;p.push([.15+(2.7-.95*(1-t)-.12)*sin(A)*(1-.12*t),.35+2.15*(1-cos(A))*.62-.62*(1-t)])}g.prism(p,.7,0,PAL.st,{...SM,b:.12,u:.25});g.cyl(-.5,.35,.2,.5,.35,.2,.5,PAL.dk,{...SM,n:14});for(let i=0;i<3;i++)g.cyl(-.38,.95+i*.42,1.5+i*.36,.38,.95+i*.42,1.5+i*.36,.13,PAL.dk,SM);return g};
  a.c.add(gm("tc",g=>{g.cyl(0,0,-.5,0,0,.5,.95,PAL.dk,{...PM,n:14});g.torus(0,0,.45,.8,.14,0,0,PAL.ye,{...PM,n:20});g.sph(0,0,.55,.42,"#ff4a14",GL(5));return g},.25));
  for(const k of[0,1,2]){const w=new T.Group,j=gm("tj",hook,.3);w.rotation.z=k*PI*2/3;const q=piv(j,0,.0,.2);w.add(q);a.c.add(w);a.j.push(q)}
  return a};
 o.mkArm=s=>{const a=arm(s);g.add(a.u,a.f,a.c);o.arms.push(a);return a};
 return o}
// ikki bo'g'imli qo'l: W lokal nuqtaga yetadi
function solveArm(a,down){const D=_n.subVectors(a.W,a.sh);let d=D.length();const mx=a.L1+a.L2-.1;if(d>mx){D.multiplyScalar(mx/d);a.W.copy(a.sh).add(D);d=mx}D.divideScalar(d);const c=clamp((a.L1*a.L1+d*d-a.L2*a.L2)/(2*a.L1*d),-1,1),s=sqrt(1-c*c);_b.set(a.s*.35,1,0).addScaledVector(D,-(_b.set(a.s*.35,1,0).dot(D))).normalize();a.E.copy(a.sh).addScaledVector(D,c*a.L1).addScaledVector(_b,s*a.L1);
 const or=(m,p,q)=>{m.position.copy(p);m.quaternion.setFromRotationMatrix(_m.lookAt(q,p,_a.set(0,1,.01)))};or(a.u,a.sh,a.E);or(a.f,a.E,a.W);a.c.position.copy(a.W);_c.copy(a.W).sub(a.E).normalize().lerp(_a.set(0,-1,.05),down).normalize().add(a.W);a.c.quaternion.setFromRotationMatrix(_m.lookAt(_c,a.W,_a.set(0,.1,1)));for(const j of a.j)j.rotation.x=-a.open}

/* ---------- uzoqdagi inshootlar ---------- */
function lattice(g,x,y,z,w,h,col,n,o=PM){const t=w*.09;for(const i of[-1,1])for(const k of[-1,1])g.box(x+i*w/2,y+h/2,z+k*w/2,t,h,t,col,o);const s=h/n;for(let i=0;i<n;i++){const y0=y+i*s,q=i&1?1:-1;for(const k of[-1,1]){g.box(x,y0,z+k*w/2,w,t*.7,t*.7,col,o);g.box(x+k*w/2,y0,z,t*.7,t*.7,w,col,o);g.cyl(x-q*w/2,y0,z+k*w/2,x+q*w/2,y0+s,z+k*w/2,t*.36,col,{...o,n:5,open:1});g.cyl(x+k*w/2,y0,z-q*w/2,x+k*w/2,y0+s,z+q*w/2,t*.36,col,{...o,n:5,open:1})}}}
const FAR=[
 g=>{lattice(g,0,-40,0,7,78,PAL.ru,11);g.box(0,39,0,11,3,11,PAL.dk,{...PM,b:.4});g.push(0,42,0,.12);lattice(g.push(0,0,0,PI/2),0,-18,0,4,64,PAL.ye,15);g.pop();g.box(0,1,-14,5,5,7,PAL.gy,{...PM,b:.4});g.pop();g.cyl(0,45,38,0,14,38,.12,PAL.bk,CL);g.box(0,12,38,4,3,4,PAL.ye,{...PM,b:.3});g.sph(0,47,0,.7,"#ff3010",GL(9))},
 g=>{for(const s of[-1,1]){lattice(g,s*15,-40,0,6,70,PAL.gy,10);g.cyl(s*15,30,0,s*15,38,0,4,PAL.st,{...PM,n:16})}g.torus(0,24,0,12,1.3,0,0,PAL.dk,{...PM,k:8,n:40});for(let i=0;i<18;i++){const a=i/18*2*PI;g.sph(cos(a)*10.6,24+sin(a)*10.6,.6,.75,"#7cc8ff",GL(9))}g.box(0,8,0,36,3,5,PAL.ru,{...PM,b:.3})},
 g=>{for(let i=0;i<3;i++){g.cyl(-14+i*14,-40,0,-14+i*14,34+i*9,0,4.6,PAL.st,{...PM,n:20,r2:3.4,u:.6});for(let k=0;k<5;k++)g.torus(-14+i*14,-6+k*9+i*2,0,4.5-k*.14,.3,PI/2,0,PAL.ru,{...PM,n:24});g.sph(-14+i*14,36+i*9,0,.6,"#ff3010",GL(9))}g.box(0,-4,5,46,9,9,PAL.ru,{...PM,b:.4});for(let i=0;i<16;i++)g.box(-21+i*2.8,-3,9.6,1.1,1.6,.1,"#ffc070",GL(i%3?2.6:0))},
 g=>{ // g'ildirakli ekskavator
  g.box(0,-14,0,26,16,20,PAL.ru,{...PM,b:.6});g.box(-4,2,0,14,15,12,PAL.dk,{...PM,b:.5});lattice(g,-6,9,0,6,26,PAL.ye,5);g.push(10,2,0,0,0,-1.32);lattice(g,0,0,0,5,54,PAL.ye,12);g.pop();g.cyl(-6,35,0,46,14,0,.3,PAL.bk,CL);g.torus(66,14,0,9,1.8,0,0,PAL.st,{...PM,n:30});for(let i=0;i<14;i++){const a=i/14*2*PI;g.box(66+cos(a)*11,14+sin(a)*11,0,3,3.4,4,PAL.dk,{...PM,b:.2,t:[0,0,a]})}for(let i=0;i<6;i++)g.box(-9+i*3,4,6.2,1.2,1.4,.1,"#ffc070",GL(3))},
 g=>{for(let i=0;i<4;i++)lattice(g,-24+i*16,-40,0,5,44,PAL.gy,7);g.box(0,6,0,62,4,10,PAL.ru,{...PM,b:.4});g.cyl(-32,11,2,32,11,2,2.2,PAL.st,{...PM,n:14,u:.6});g.cyl(-32,10,-3,32,10,-3,1.4,PAL.ye,{...PM,n:12});g.box(12,16,0,12,10,9,PAL.dk,{...PM,b:.4});for(let i=0;i<8;i++)g.box(-26+i*7.4,6,5.1,1.2,1,.1,"#ffc070",GL(3))}];
