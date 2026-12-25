// Ko'prik bo'laklari: har bo'lak s (oldinga masofa, z=-s) o'qi bo'ylab quriladi
let mods=[],nextS=0,farObj=[];
class Mod{
 constructor(kind,s,d,r){this.kind=kind;this.s=s;this.d=d;this.r=r;this.g=new Lazy(.25);this.solids=[];this.dyn=[];this.spawn=[];this.props=[];this.o=new T.Group;this.o.position.z=-s;scene.add(this.o);this.len=KIND[kind](this,r,d)||40;this.ready=false}
 solid(x0,x1,y0,y1,a,b,o={}){const q={x0,x1,y0,y1,z0:-(this.s+b),z1:-(this.s+a),on:true,mod:this,...o};this.solids.push(q);return q}
 box(a,x,y,w,h,l,col,o){this.g.box(x,y,-a,w,h,l,col,o);return this}
 // plakat: z bo'yicha o'yinchiga qaragan
 poster(id,a,x,y,w){const t=posterTex(id),m=new T.Mesh(new T.PlaneGeometry(w,w*t.k),t.m);m.position.set(x,y,-a);m.receiveShadow=true;this.o.add(m);return this}
 // yo'lak: plitalar, yon to'sin, ostki ferma, panjara
 deck(a,b,x0,x1,y=0,rail="lr"){const g=this.g,w=x1-x0,c=(x0+x1)/2,L=b-a,n=max(1,Math.round(L/5));this.solid(x0,x1,y-.6,y,a,b);
  for(let i=0;i<n;i++)g.box(c,y-.15,-(a+(i+.5)*L/n),w-.02,.3,L/n-.05,[PAL.gy,"#7d858b",PAL.gy,"#5d656c"][floor(this.r()*4)],{...PM,b:.05,m:.6,r:.55,u:.35});
  for(const s of[x0+.15,x1-.15]){g.box(s,y-.5,-(a+L/2),.35,.6,L,PAL.ru,{...PM,b:.06,u:.5});g.box(s,y+.02,-(a+L/2),.3,.05,L-.1,PAL.ye,{...PM,u:.55})}
  g.box(c,y-1.9,-(a+L/2),.4,.4,L,PAL.ru,{...PM,u:.6});for(let i=0;i<=n;i++){const z=-(a+i*L/n+(i?-.15:.15));g.box(c,y-.55,z,w-.3,.4,.25,PAL.dk,PM);g.cyl(x0+.3,y-.7,z,c,y-1.9,z,.09,PAL.ru,{...PM,n:6,open:1});g.cyl(x1-.3,y-.7,z,c,y-1.9,z,.09,PAL.ru,{...PM,n:6,open:1})}
  for(const k of rail)this.rail(a,b,k=="l"?x0+.12:x1-.12,y)}
 rail(a,b,x,y){const g=this.g;this.solid(x-.08,x+.08,y,y+1.12,a,b,{thin:1});const n=max(1,Math.round((b-a)/2.4));for(let i=0;i<=n;i++){const z=-(a+(b-a)*i/n);g.box(x,y+.55,z,.07,1.1,.07,PAL.ye,{...PM,u:.35})}for(const h of[.55,1.08])g.cyl(x,y+h,-a,x,y+h,-b,.04,PAL.ye,{...PM,n:6,u:.35});g.box(x,y+.08,-(a+b)/2,.04,.16,b-a,PAL.ye,PM)}
 cont(a,x,y=0,col=PAL.bl,turn){const g=this.g,w=turn?6:2.44,l=turn?2.44:6,h=2.6;this.solid(x-w/2,x+w/2,y,y+h,a-l/2,a+l/2);g.push(x,y,-a,0,turn?PI/2:0,0);const P={...PM,u:.42};
  g.box(0,h/2,0,2.3,2.4,5.85,col,P);for(let i=0;i<14;i++)for(const s of[-1,1])g.box(s*1.17,h/2,-2.7+i*.415,.09,2.25,.2,col,P);for(const s of[-1,1])for(const t of[-1,1]){g.box(s*1.15,h/2,t*2.93,.14,h,.14,PAL.dk,P);g.box(0,t>0?h-.07:.07,s*2.93,2.44,.14,.14,PAL.dk,P);g.box(s*1.15,t>0?h-.07:.07,0,.14,.14,6,PAL.dk,P)}
  for(const s of[-.55,.55]){g.box(s,h/2,2.95,1.02,2.3,.06,col,{...P,b:.02});g.cyl(s-.2,.2,3.02,s-.2,2.4,3.02,.03,PAL.st,SM);g.cyl(s+.2,.2,3.02,s+.2,2.4,3.02,.03,PAL.st,SM)}g.box(0,1.75,3,.9,.3,.03,PAL.wh,PM);g.pop();const n=floor(this.s*.37+a*1.7+x+50);if(n%5<3){const id=["oya","shox","duel","reflex","wanted","rec"][n%6],q=turn?1.29:3.07;g.box(x,y+1.32,-a+q-.02,1.5,2.08,.03,PAL.dk,PM);this.poster(id,a-q,x,y+1.32,1.42)}return this}
 crate(a,x,w=1.2,y=0,h=w,col=PAL.ol){const g=this.g;this.solid(x-w/2,x+w/2,y,y+h,a-w/2,a+w/2);g.box(x,y+h/2,-a,w-.06,h-.06,w-.06,col,{...PM,b:.04,u:.35});for(const s of[-1,1])for(const t of[-1,1]){g.box(x+s*w*.44,y+h/2,-a+t*w*.44,w*.13,h,w*.13,PAL.dk,{...PM,b:.02})}g.box(x,y+h*.6,-a+w/2,w*.4,h*.16,.02,PAL.ye,PM);return this}
 cover(a,x,w=2.6,y=0){this.solid(x-w/2,x+w/2,y,y+1.15,a-.28,a+.28);this.g.prism([[.4,0],[.4,.25],[.16,.45],[.14,1.15],[-.14,1.15],[-.16,.45],[-.4,.25],[-.4,0]].map(p=>[p[0]-a,p[1]+y]),w,x,PAL.gy,{...PM,m:.1,r:.85,u:.2,b:.04});this.g.box(x,y+.95,-a+.15,w*.8,.12,.02,PAL.ye,PM);return this}
 arch(a,w=9,h=7){const g=this.g;for(const s of[-1,1]){g.box(s*w,h/2-3,-a,.8,h+6,1,PAL.ru,{...PM,b:.1,u:.5});g.box(s*w,.8,-a,1.1,1.6,1.3,PAL.ye,{...PM,b:.08,u:.4});g.cyl(s*(w-.4),h-2,-a,s*(w-2.4),h,-a,.16,PAL.ru,PM);g.box(s*(w-3),h-.55,-a,.9,.2,.4,"#ffe2b0",GL(6))}g.box(0,h,-a,w*2+.8,.9,1,PAL.ru,{...PM,b:.1,u:.5});g.cyl(-w,h+.8,-a,w,h+.8,-a,.22,PAL.dk,{...PM,n:8});g.box(0,h,-a+.52,3.6,.6,.05,PAL.dk,BM);const n=floor(this.s*.21+a),id=["team","garaj","osh"][n%3];g.box(0,h-1.55,-a+.4,4.7,1.9,.1,PAL.dk,{...PM,b:.03});for(const q of[-1.9,1.9])g.cyl(q,h-.6,-a+.4,q,h-.4,-a+.4,.05,PAL.st,{...PM,n:6});this.poster(id,a-.47,0,h-1.55,4.5);return this}
 pipes(a,b,x,y){const g=this.g;g.cyl(x,y,-a,x,y,-b,.42,PAL.st,{...PM,n:12,u:.5});g.cyl(x+(x>0?.9:-.9),y-.3,-a,x+(x>0?.9:-.9),y-.3,-b,.28,PAL.ye,{...PM,n:10,u:.4});for(let i=a+2;i<b;i+=6)g.torus(x,y,-i,.44,.08,0,0,PAL.dk,{...PM,n:14});return this}
 en(t,a,x,y=0,bx=[-5,5],ba){this.spawn.push({t,a:this.s+a,x,y,b:[bx[0],bx[1],-(this.s+(ba?ba[1]:min(a+8,this.L||99))),-(this.s+(ba?ba[0]:max(0,a-8)))]});return this}
 plate(a,b,x0,x1,y=0,o={}){const g=new Geo(.25),w=x1-x0,l=b-a;g.box(0,-.2,0,w,.4,l,o.move?PAL.bl:PAL.gy,{...PM,b:.08,m:.6});g.box(0,-.55,0,w*.7,.4,l*.7,PAL.dk,{...PM,b:.06});for(const s of[-1,1]){g.box(s*(w/2-.15),.01,0,.24,.05,l-.1,o.move?"#58b8ff":PAL.or,o.move?GL(2.4):PM);g.box(0,.01,s*(l/2-.15),w-.4,.05,.24,PAL.ye,PM)}
  const m=g.mesh();m.position.set((x0+x1)/2,y,-(a+b)/2);this.o.add(m);const q=this.solid(x0,x1,y-.5,y,a,b);const D={m,q,x:m.position.x,y,w,l,st:0,t:0,move:o.move,ph:this.r()*6,vx:0};q.d=D;this.dyn.push(D);return this}
 prop(k,a,x,y=0){const p={k,p:V(x,y,-(this.s+a)),hp:k=="reactor"?160:18,mod:this};const o=k=="reactor"?reactor().g:barrel();o.position.set(x,y,-a);this.o.add(o);p.o=o;p.q=k=="reactor"?this.solid(x-.7,x+.7,y,y+2.4,a-.7,a+.7,{prop:p}):this.solid(x-.32,x+.32,y,y+1.05,a-.32,a+.32,{prop:p});this.props.push(p);return this}
 wall(a,w=9,h=7){const m=new T.Mesh(new T.PlaneGeometry(w*2,h),WALLM);m.position.set(0,h/2,-a);this.o.add(m);this.gate={m,q:this.solid(-13,13,-2,14,a-.15,a+.15,{nb:1}),a:this.s+a};return this}
}
let WALLM;
const initWall=()=>WALLM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{n:{value:NOISE},t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D n;uniform float t;void main(){vec2 g=abs(fract(u*vec2(24.,10.))-.5);float l=smoothstep(.44,.5,max(g.x,g.y));float k=texture2D(n,u*vec2(1.6,.8)+vec2(0.,t*.12)).r;gl_FragColor=vec4(vec3(.16,.55,1.5)*(l*.8+pow(k,3.)*2.4+.10)*(1.-u.y*u.y),1.);}"});
const pick=(r,a)=>a[floor(r()*a.length)],CC=[PAL.bl,PAL.re,PAL.ye,PAL.gy,PAL.ru];
function foe(r,d){const k=r();if(d>1&&k<.14+d*.03)return"heavy";if(d>.45&&k<.32)return"crawler";if(k<.55)return"drone";return"trooper"}
function foes(m,n,a,b,x=5){const r=m.r;for(let i=0;i<n;i++){const t=foe(r,m.d),s=lerp(a,b,(i+.3+r()*.5)/n);m.en(t,s,(r()*2-1)*x*.8,t=="drone"?3+r()*2.5:0,[-x,x],[a,b])}}
const cnt=(d,b=2)=>min(6,floor(b+d*1.1));
const KIND={
 start(m){m.deck(-14,30,-6,6);m.arch(6);m.cont(-9,-4,0,PAL.bl);m.cont(-9,4,0,PAL.re);m.crate(12,-3.6);m.crate(20,3.8,1.4);m.pipes(-14,30,8,-.6);return 30},
 yard(m,r,d){m.deck(0,42,-8,8);m.pipes(0,42,-9.4,-.5);const f=r()<.5?1:-1;m.cont(9,f*4.4,0,pick(r,CC));m.cont(16,-f*3.4,0,pick(r,CC),1);if(r()<.6)m.cont(16,-f*3.8,2.6,pick(r,CC));m.cont(28,f*3,0,pick(r,CC),1);m.crate(22,-f*1.2,1.1);m.crate(33,-f*4.6,1.4);m.crate(35,-f*3.2,1);m.cover(24,f*4);if(r()<.7)m.prop("barrel",20,f*2.4);m.prop("barrel",31.5,-f*2.2);m.arch(38);foes(m,cnt(d,2),18,40,6.5);return 42},
 lane(m,r,d){m.deck(0,34,-5,5);m.arch(4);m.cover(11,-2.6);m.cover(17,2.6);m.cover(25,-1.4);m.pipes(0,34,6.4,.4);if(r()<.6)m.prop("barrel",18.4,3.6);m.crate(30,3.4,1.3);foes(m,cnt(d,1.6),16,33,4);if(d>.5&&r()<.6)m.en("turret",31,-3.4);return 34},
 gaps(m,r,d){const g=min(4.6,3+d*.5);m.deck(0,8,-4,4);let a=8+g,x=0;for(let i=0;i<3;i++){const nx=clamp(x+(r()*2-1)*3.4,-3.6,3.6),l=6.5;m.deck(a,a+l,nx-3,nx+3,(i==1?.7:0),r()<.5?"l":"r");a+=l+g-(i==1?.3:0);x=nx}m.deck(a,a+7,-4.5,4.5);m.arch(a+3);foes(m,cnt(d,1),a-8,a+6,4);m.spawn.forEach(e=>{if(e.t!="drone"){e.t="drone";e.y=3.5}});return a+7},
 plates(m,r,d){m.deck(0,6,-4,4);let a=7.6,x=0;const n=5;for(let i=0;i<n;i++){const l=4.4;m.plate(a,a+l,x-2.3,x+2.3,i%2*.5,{});a+=l+1.7+min(1.5,d*.4);x=clamp(x+(r()*2-1)*3,-3,3)}m.deck(a-.6,a+7,-4.5,4.5);m.pipes(0,a+7,-7.5,-1);if(d>.2)m.en("drone",a+2,2,4,[-6,6]);if(d>1)m.en("drone",a-6,-4,4,[-6,6]);return a+7},
 lift(m,r,d){m.deck(0,7,-4,4);const s=r()<.5?1:-1;m.plate(9.4,14.4,-2.4,2.4,0,{move:s*3.2});m.plate(17.4,22.4,-2.4,2.4,.4,{move:-s*3.6});m.deck(25,37,-5,5);m.cover(31,s*2.4);m.arch(33);foes(m,cnt(d,1),27,36,4);return 37},
 climb(m,r,d){m.deck(0,42,-6.5,6.5);const f=r()<.5?1:-1;m.crate(9,f*2,1.1);m.crate(11,f*3,2.0,0,2);m.cont(16,f*2.4,0,pick(r,CC));m.cont(16,-f*3.8,0,pick(r,CC));m.cont(16,0,0,pick(r,CC));m.box(16,f*4.9,.5,2.4,1,3,PAL.dk,PM);m.solid(-6.5,-5,0,4,13,19);m.solid(5,6.5,0,4,13,19);for(const s of[-1,1])m.box(16,s*5.75,2,1.5,4,6,PAL.gy,{...PM,b:.1,u:.4});m.crate(27,-f*3,1.4);m.cover(31,f*1.5);m.prop("barrel",26,f*2.6);m.arch(38,7.6);foes(m,cnt(d,2),24,40,5);return 42},
 beams(m,r,d){m.deck(0,7,-5,5);for(const s of[-1,1]){m.deck(7,29,s*3.2-1.25,s*3.2+1.25,0,"")}m.plate(16,20,-2,2,0,{});m.deck(29,37,-5,5);m.crate(33,0,1.4);foes(m,cnt(d,1),30,36,4);m.en("drone",22,0,4,[-7,7]);m.pipes(0,37,7.4,-.8);return 37},
 fort(m,r,d){m.deck(0,44,-8,8);m.cover(8,-3);m.cover(8,3.4);m.cover(17,0,3.4);m.deck(24,38,-8,-3.4,1.6,"");m.deck(24,38,3.4,8,1.6,"");for(const s of[-1,1]){m.solid(s>0?3.4:-8,s>0?8:-3.4,0,1.05,24,38);m.box(31,s*5.7,.5,4.5,1,13.8,PAL.dk,{...PM,b:.05});m.crate(22.9,s*5.6,1.1,0,.8);m.cover(25.4,s*5.6,2.6,1.6);m.en("turret",33,s*5.7,1.6)}m.prop("barrel",28,-1.4);m.prop("barrel",28.8,1.2);m.arch(42);foes(m,cnt(d,1),20,42,3);return 44},
 arena(m,r,d){m.deck(0,4,-6,6,0,"");m.deck(4,42,-12,12);m.L=42;const q=[[12,-6],[12,6],[22,0],[31,-7],[31,7]];for(const[a,x]of q)r()<.4?m.crate(a,x,1.6):m.cover(a,x,3.4);m.cont(20,-9.6,0,pick(r,CC));m.cont(26,9.6,0,pick(r,CC));m.prop("barrel",18,6);m.prop("barrel",27,-5);m.prop("barrel",35,1);m.arch(3,12.6,8);return 42},
 bossarena(m,r,d){m.deck(0,4,-6,6,0,"");m.deck(4,40,-12,12);m.cover(9,-6,3.4);m.cover(9,6,3.4);m.cover(17,0,3.4);m.crate(24,-8,1.6);m.crate(24,8,1.6);m.prop("barrel",14,9);m.prop("barrel",14,-9);m.boss=m.s+54;m.wall(39.6,12,1.9);return 40},
 bridge(m){m.deck(0,26,-4,4);return 26},
 gate(m,r,d){m.deck(0,18,-6,6);const g=m.g;g.torus(0,3.6,-9,4.7,.5,0,0,PAL.dk,{...PM,k:8,n:40});g.torus(0,3.6,-9,5.2,.22,0,0,PAL.ye,{...PM,n:40});for(let i=0;i<20;i++){const a=i/20*2*PI;g.sph(cos(a)*4.3,3.6+sin(a)*4.3,-8.7,.17,"#7cc8ff",GL(11))}for(const s of[-1,1]){g.box(s*5.4,2,-9,1.2,8,1.6,PAL.ru,{...PM,b:.12,u:.5});m.solid(s>0?4.8:-9,s>0?9:-4.8,-1,6,8.2,9.8);g.cyl(s*5.4,6,-9,s*5.4,9.6,-9,.3,PAL.gy,SM);g.sph(s*5.4,9.7,-9,.22,"#7cc8ff",GL(9))}m.ring=m.s+9;m.wall(9.3,4.4);return 18}};
function addMod(k,d,seed){const m=new Mod(k,nextS,d,rngOf(seed));nextS+=m.len;mods.push(m);return m}
function killMod(m){scene.remove(m.o);m.mesh&&m.mesh.geometry.dispose();m.dyn.forEach(d=>d.m.geometry.dispose());m.dead=true}
function buildMods(ms){for(const m of mods)if(!m.ready){if(!m.g.run(ms))return;m.mesh=m.g.g.build();m.mesh=new T.Mesh(m.mesh,MAT);m.mesh.castShadow=m.mesh.receiveShadow=true;m.o.add(m.mesh);m.g=null;m.ready=true;if(ms<50)return}}
const farGeo=[];
function initFar(){FAR.forEach(f=>{const g=new Geo(.06);f(g);farGeo.push(g.build())});for(let i=0;i<9;i++){const m=new T.Mesh(farGeo[[0,1,2,3,4,0,2,1,4][i]],MAT);scene.add(m);farObj.push(m)}}
function placeFar(m,i,s){const r=rngOf(floor(s)*13+i*77+floor(random()*999)),k=r(),a=i&1?1:-1;m.position.set(a*(56+k*80),-8+r()*10,-s-r()*24);m.rotation.y=(r()-.5)*1.1+(a>0?0:PI*(m.geometry==farGeo[3]?0:1));m.userData.s=s}
function resetFar(s){farObj.forEach((m,i)=>placeFar(m,i,s+30+i*36))}
function stepFar(s){for(let i=0;i<farObj.length;i++)if(farObj[i].userData.s<s-50)placeFar(farObj[i],i,farObj[i].userData.s+farObj.length*36)}

/* ---------- to'qnashuv ---------- */
function* near(z0,z1,x0=-1e3,x1=1e3){if(WD){yield*WD.q(x0,x1,z0,z1);return}for(const m of mods){if(-m.s+16<z0||-(m.s+m.len)-2>z1)continue;for(const q of m.solids)if(q.on&&q.z0<z1&&q.z1>z0)yield q}}
function rayWorld(o,d,L,forPlayer){if(WD)return WD.ray(o,d,L,forPlayer);let best=L,hit=null;const zA=o.z,zB=o.z+d.z*L;for(const q of near(min(zA,zB)-.01,max(zA,zB)+.01)){if(q.nb||(q.thin&&!forPlayer))continue;let a=0,b=best,ax=-1;
  let i=1/(d.x||1e-9),t0=(q.x0-o.x)*i,t1=(q.x1-o.x)*i;if(t0>t1)[t0,t1]=[t1,t0];if(t0>a){a=t0;ax=0}b=min(b,t1);if(a>b)continue;
  i=1/(d.y||1e-9);t0=(q.y0-o.y)*i;t1=(q.y1-o.y)*i;if(t0>t1)[t0,t1]=[t1,t0];if(t0>a){a=t0;ax=1}b=min(b,t1);if(a>b)continue;
  i=1/(d.z||1e-9);t0=(q.z0-o.z)*i;t1=(q.z1-o.z)*i;if(t0>t1)[t0,t1]=[t1,t0];if(t0>a){a=t0;ax=2}b=min(b,t1);if(a>b||ax<0)continue;best=a;hit={q,ax}}
 return{t:best,hit}}
const overlap=(p,r,h,q)=>p.x+r>q.x0&&p.x-r<q.x1&&p.z+r>q.z0&&p.z-r<q.z1&&p.y+h>q.y0&&p.y<q.y1;
