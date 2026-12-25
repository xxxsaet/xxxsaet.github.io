// O'yin mantig'i: step(dt) dunyoni yuritadi, frame() chizadi
const $=i=>document.getElementById(i);
const KEY="temir-nafas-v1";let SV={stars:{},cr:0,up:{},best:0,runs:0,sens:1,mute:false,auto:true,land:true};
try{SV=Object.assign(SV,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
/* ---------- ovoz ---------- */
let AC,NB,out,wind,mus={t:0,i:0,k:0};
function audio(){if(AC){AC.resume&&AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext);const c=AC.createDynamicsCompressor();out=AC.createGain();out.gain.value=SV.mute?0:.8;out.connect(c).connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=420;wind=AC.createGain();wind.gain.value=.12;s.connect(f).connect(wind).connect(out);s.start()}catch(e){AC=null}}
function nz(f,v,t,f2=f*.2,type="lowpass",at=0){if(!AC)return;const n=AC.currentTime+at,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;b.type=type;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(max(30,f2),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(out);s.start(n,random());s.stop(n+t)}
function tn(f,v,t,f2=f,type="sine",at=0){if(!AC)return;const n=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(max(20,f2),n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(out);o.start(n);o.stop(n+t)}
const SFX={gun:()=>{nz(5200,.34,.13,500);nz(900,.4,.2,90);tn(170,.45,.1,45,"triangle");nz(2600,.05,.5,300,"bandpass",.05)},ebolt:()=>tn(620,.05,.16,170,"sawtooth"),hit:()=>nz(5200,.12,.05,3000,"highpass"),crit:()=>{tn(1750,.13,.1);tn(2600,.06,.1)},kill:()=>{nz(1500,.3,.3,120);tn(320,.12,.16,90,"square")},hurt:()=>{nz(600,.5,.22);tn(120,.35,.2,55)},boom:()=>{nz(900,1,1.2,45);tn(75,.8,.8,24);nz(3500,.25,.4,300)},rel1:()=>nz(2600,.16,.07,1500,"bandpass"),rel2:()=>{nz(1900,.22,.08,900,"bandpass");tn(210,.1,.05,120,"square")},empty:()=>nz(4200,.08,.03,3500,"highpass"),step:()=>{nz(300+random()*120,.13,.09,110);nz(2400,.02,.05,1800,"bandpass")},jump:()=>nz(700,.1,.16,300),land:()=>nz(260,.3,.16,70),nade:()=>{nz(500,.35,.16,120);tn(140,.3,.14,60)},ring:()=>[392,587,784,1175].forEach((f,i)=>tn(f,.14,.6,f,"triangle",i*.08)),warn:()=>{tn(196,.22,.35,185,"sawtooth");tn(196,.2,.35,185,"sawtooth",.42)},slam:()=>{nz(500,1,.7,40);tn(58,.9,.6,24);nz(4200,.3,.5,700,"bandpass")},servo:()=>tn(95,.12,.7,190,"sawtooth"),win:()=>[294,440,587,740,880].forEach((f,i)=>tn(f,.15,.8,f,"triangle",i*.13)),lose:()=>[220,174,130].forEach((f,i)=>tn(f,.2,.8,f*.97,"sawtooth",i*.24)),ui:()=>tn(660,.05,.06,880)};
const sfx=k=>AC&&!SV.mute&&SFX[k]();
function music(dt,hot){if(!AC||SV.mute)return;mus.k=damp(mus.k,hot,1,dt);mus.t-=dt;if(mus.t>0)return;mus.t+=.136;const i=mus.i++,b=[55,55,65.4,49][floor(i/32)%4],q=i%16;if(mus.t<-.5)mus.t=0;if(q%4==0&&mus.k>.3){tn(88,.3*mus.k,.16,34);}if(q%2==0)tn(b*(q==6||q==14?1.5:1),.05+.06*mus.k,.17,b,"sawtooth");if(q%8==4&&mus.k>.5)nz(2200,.09*mus.k,.12,700,"bandpass");if(q%2&&mus.k>.6)nz(8000,.022,.03,7000,"highpass");if(i%32==0){tn(b*2,.05,4.2,b*2.01,"triangle");tn(b*3,.03,4.2,b*2.99,"triangle")}}

/* ---------- holat ---------- */
let mode="home",G=null,time=0;const inp={x:0,y:0,fire:false,aim:false,jump:0,run:false,slide:0,nade:0,rel:0,lx:0,ly:0};
const P={p:V(),v:V(),yaw:0,pit:0};
let foesL=[],bolts=[],nades=[],boss=null;
function clearWorld(){mods.forEach(killMod);mods=[];nextS=0;foesL.forEach(e=>scene.remove(e.g));foesL=[];bolts=[];nades.forEach(n=>scene.remove(n.m));nades=[];if(boss){scene.remove(boss.o.g);scene.remove(boss.mark);boss=null}for(const a of[FX.sp,FX.pf,FX.db])a.forEach(s=>s.l=min(s.l,0));FX.bl=[]}
const upg=k=>SV.up[k]||0;
function stats(){const k=G.perk,n=x=>k[x]||0;G.dmg=13*(1+upg("dmg")*.1)*(1+n("dmg")*.18);G.rate=.092/(1+n("rate")*.12);G.mag=36+upg("mag")*5+n("mag")*10;const m=100+upg("hp")*12+n("hp")*25;G.hp=min(m,(G.hp??m)+(m-(G.mhp??m)));G.mhp=m;G.reg=9*(1+upg("reg")*.2)*(1+n("reg")*.4);G.ncap=2+upg("nade")+n("nade");G.spd=1+n("spd")*.07;G.jmp=8+min(3,n("jump"))*.6;G.crit=2.1*(1+n("crit")*.4)}
function start(m){clearWorld();audio();
 G={m,end:m==null,perk:{},t:0,kills:0,shots:0,hits:0,took:0,cr:0,zone:0,need:0,state:"play",front:null,goalS:0,cool:0,rec:0,recT:0,bloom:.0,shake:0,hurt:0,combo:0,comboT:0,ads:0,air:0,coy:0,buf:0,ground:true,step:0,safe:V(0,0,6),spT:3,slide:0,land:0,n8:0,since:9,dirs:[],killsM:0,cores:0,left:0,fade:1};
 stats();G.ammo=G.mag;G.nad=G.ncap;P.p.set(0,0,6);P.v.set(0,0,0);P.yaw=0;P.pit=0;
 if(G.end){setTheme(0);addMod("start",0,1);G.seed=floor(random()*1e6);zone()}
 else{setTheme(CH[m.ch][2]);m.mods.forEach((k,i)=>addMod(k,m.d,m.i*100+i+5));
  if(m.t=="core"){const c=mods.filter(q=>!["start","gate"].includes(q.kind));for(let i=0;i<m.n;i++){const q=c[i%c.length],y=q.kind=="gaps"?q.len-2:q.kind=="climb"?35:q.kind=="fort"?20:q.kind=="yard"?25.5:22;q.prop("reactor",y,(i&1?1:-1)*(q.kind=="fort"?5.4:q.kind=="gaps"?3:q.kind=="lane"?3.4:4.6))}}
  if(m.t=="chase")G.front=-34;if(m.t=="time")G.left=m.n;if(m.t=="hold")G.left=m.n;
  const g=mods[mods.length-1];G.goalS=g.ring;setGate(g,["run","time","chase"].includes(m.t))}
 buildMods(1e9);resetFar(0);leaveHome();mode="play";ammoScreen(G.ammo,G.mag);hudReset();flash(.6)}
function setGate(m,open){if(!m.gate)return;m.gate.q.on=!open;m.gate.m.visible=!open}
// cheksiz rejim: halqadan halqagacha bitta zona
function zone(){const z=G.zone++,r=rngOf(G.seed+z*13),d=z*.24;const bs=z%4==3,ch=!bs&&z%4==2;let last="";
 const list=[];const n=bs?1:ch?5:4+(z>5);for(let i=0;i<n;i++){let k;do k=pick(r,z==0?["yard","lane","fort"]:ch?["lane","gaps","plates","beams","yard","climb"]:PATHS);while(k==last);list.push(last=k)}
 if(bs)list.push("bossarena","bridge");else if(z%4==1)list.push("arena");list.push("gate");
 G.zs=nextS;G.pend=list.map((k,i)=>[k,d,floor(r()*1e9)]);G.zt=ch?"chase":bs?"boss":z%4==1?"kill":"run";G.killsM=0;G.need=G.zt=="kill"?8+z:0;G.goalS=0;pump()}
function pump(){while(G.pend&&G.pend.length&&nextS<-P.p.z+250){const[k,d,s]=G.pend.shift(),m=addMod(k,d,s);if(k=="gate"){setGate(m,G.zt!="kill");G.goalS=m.ring}}}
/* ---------- dushmanlar ---------- */
const ES={trooper:[62,11,1.65],heavy:[230,16,2.3],drone:[34,8,0],turret:[130,10,0],crawler:[26,24,0]};
function spawnFoe(t,x,y,z,b,d,drop){const m=ROB[t](),e={t,...m,p:V(x,y,z),b,d,hp:ES[t][0]*(1+d*.24),y0:y,yaw:0,cd:1.2+random()*1.6,bur:0,tx:x,tz:z,mt:0,see:false,st:random(),ph:random()*7,wk:0,on:false,drop:drop?16:0};e.g=m.g;e.g.position.copy(e.p);scene.add(e.g);foesL.push(e);return e}
const eye=V(),tmp=V(),tm2=V(),dir=V();
function foeHits(e){const p=e.p,f=tmp.set(sin(e.yaw),0,cos(e.yaw)),h=[];const a=(x,y,z,r,m)=>h.push([V(x,y,z),r,m]);
 if(e.t=="trooper"){a(p.x,p.y+1.6,p.z,.24,G.crit);a(p.x,p.y+1.15,p.z,.42,1);a(p.x,p.y+.5,p.z,.34,.8)}
 else if(e.t=="heavy"){const sx=f.x*.9-f.z*.42,sz=f.z*.9+f.x*.42;a(p.x+sx,p.y+2.1,p.z+sz,.5,.1);a(p.x+sx,p.y+1.45,p.z+sz,.62,.1);a(p.x+sx,p.y+.75,p.z+sz,.5,.1);a(p.x,p.y+2.32,p.z,.32,G.crit);a(p.x,p.y+1.7,p.z,.58,1);a(p.x,p.y+.7,p.z,.45,.8)}
 else if(e.t=="drone"){a(p.x,p.y,p.z,.46,1)}
 else if(e.t=="turret"){a(p.x,p.y+1.17,p.z,.55,1.2);a(p.x,p.y+.5,p.z,.45,.7)}else a(p.x,p.y+.38,p.z,.42,1);return h}
function hurtFoe(e,d,at,crit){if(e.dead)return;e.hp-=d;e.on=true;e.fl=.12;hitmark(crit,e.hp<=0);sfx(crit?"crit":"hit");if(e.hp<=0)killFoe(e)}
function killFoe(e,quiet){if(e.dead)return;e.dead=true;scene.remove(e.g);const c=V(e.p.x,e.p.y+(e.t=="drone"?0:1),e.p.z);boomFX(c,e.t=="heavy"?1.3:.55);sfx("kill");if(e.t=="crawler"||e.t=="heavy")blast(c,3.4,60,e);if(quiet)return;G.kills++;G.killsM++;G.combo++;G.comboT=4;const v=ceil({trooper:3,heavy:9,drone:2,turret:4,crawler:2}[e.t]*(1+(G.perk.cred||0)*.3));G.cr+=v;if(G.perk.leech)G.hp=min(G.mhp,G.hp+5*G.perk.leech);if(G.kills%5==0&&G.nad<G.ncap)G.nad++;combo(v)}
const ceil=Math.ceil;
function fireBolt(e,from,sp,dmg,to,spr=.03,o={}){dir.subVectors(to,from).normalize();dir.x+=(random()-.5)*spr*2;dir.y+=(random()-.5)*spr;dir.z+=(random()-.5)*spr*2;dir.normalize();bolts.push({p:from.clone(),v:dir.clone().multiplyScalar(sp),dmg,l:4,c:[8,1.8,.5],...o});light(from,5,0xff5030,9);sfx("ebolt")}
function stepFoes(dt){const pc=tm2.set(P.p.x,P.p.y+1.15,P.p.z).clone();
 for(const m of mods)for(let i=m.spawn.length;i--;){const s=m.spawn[i];if(s.a+P.p.z<78){m.spawn.splice(i,1);spawnFoe(s.t,s.x,s.y,-s.a,s.b,m.d)}}
 for(const e of foesL){if(e.dead)continue;const dx=P.p.x-e.p.x,dz=P.p.z-e.p.z,D=hypot(dx,dz),far=D>(G.m&&G.m.t=="hold"||e.drop?90:44);if(D>90||(e.p.z>P.p.z+38)){if(e.p.z>P.p.z+38&&G.end){e.dead=true;scene.remove(e.g)}continue}
  if(!far)e.on=true;if(G.front!=null&&-e.p.z<G.front){killFoe(e,true);continue}
  const da=1+e.d*.14;e.st-=dt;if(e.st<0){e.st=.25+random()*.2;const o=V(e.p.x,e.p.y+(e.t=="drone"?0:e.t=="heavy"?2.2:1.5),e.p.z),v=pc.clone().sub(o),L=v.length();v.divideScalar(L);e.see=L<62&&rayWorld(o,v,L-.4).t>=L-.5}
  const want=atan2(dx,dz);let dy=(want-e.yaw)%(2*PI);if(dy>PI)dy-=2*PI;if(dy<-PI)dy+=2*PI;if(e.on)e.yaw+=clamp(dy,-dt*(e.t=="heavy"?1.7:6),dt*(e.t=="heavy"?1.7:6));
  let my=0;if(e.drop>0){e.drop-=dt*26;if(e.drop<=0){e.drop=0;puffs(e.p,6,{c:[.3,.2,.16],a:.5,s:1.6,g:2,l:.8,v:4});sfx("land")}my=max(0,e.drop)}
  if(e.on&&!e.drop){e.cd-=dt;e.mt-=dt;
   if(e.t=="trooper"||e.t=="heavy"){if(e.mt<0){e.mt=1.2+random()*2.2;const w=e.t=="heavy"?6:9+random()*9;e.tx=clamp(P.p.x+(random()-.5)*12,e.b[0]+.6,e.b[1]-.6);e.tz=clamp(P.p.z-w,e.b[2]+.6,e.b[3]-.6)}
     const mx=e.tx-e.p.x,mz=e.tz-e.p.z,l=hypot(mx,mz),sp=(e.t=="heavy"?1.7:e.bur?1:3.6);let mv=0;if(l>.4){const nx=e.p.x+mx/l*sp*dt,nz=e.p.z+mz/l*sp*dt;let ok=true;const r=e.t=="heavy"?.6:.42;for(const q of near(nz-r,nz+r))if(!q.nb&&nx+r>q.x0&&nx-r<q.x1&&e.p.y+1.4>q.y0&&e.p.y+.3<q.y1){ok=false;break}if(ok){e.p.x=nx;e.p.z=nz;mv=1}else e.mt=min(e.mt,.15)}
     e.wk+=dt*sp*2.7*mv;const s=sin(e.wk)*.6*mv;e.L.rotation.x=damp(e.L.rotation.x,s,14,dt);e.R.rotation.x=damp(e.R.rotation.x,-s,14,dt);e.g.children[0].position.y=abs(cos(e.wk))*.05*mv;
     if(e.see&&e.cd<0&&!e.bur&&abs(dy)<.5){e.bur=e.t=="heavy"?6:3+(e.d>1);e.bt=.32}
     if(e.bur){e.bt-=dt;if(e.bt<0){e.bt=e.t=="heavy"?.11:.14;e.bur--;const o=e.muz.clone().multiplyScalar(e.g.scale.x).applyAxisAngle(_z.set(0,1,0),e.yaw).add(e.p);_z.set(0,0,1);fireBolt(e,o,27+e.d*3,ES[e.t][1]*da*.8,pc,.045);if(!e.bur)e.cd=(1.5+random()*1.5)/(1+e.d*.18)}}}
   else if(e.t=="drone"){if(e.mt<0){e.mt=1+random()*1.6;e.tx=clamp(P.p.x+(random()-.5)*16,-11,11);e.tz=P.p.z-8-random()*13;e.ty=max(P.p.y,e.y0-3)+2.4+random()*3}
     const k=dt*1.7;const ox=e.p.x;e.p.x=lerp(e.p.x,e.tx,k*.8);e.p.z=lerp(e.p.z,e.tz,k*.7);e.p.y=lerp(e.p.y,(e.ty||e.y0)+sin(time*2+e.ph)*.25,k);e.g.rotation.z=clamp((ox-e.p.x)*4,-.5,.5);
     if(e.see&&e.cd<0){fireBolt(e,V(e.p.x+sin(e.yaw)*.5,e.p.y-.05,e.p.z+cos(e.yaw)*.5),24+e.d*3,8*da,pc,.04);e.bur=(e.bur+1)%2;e.cd=e.bur?.2:(1.5+random()*1.3)/(1+e.d*.2)}}
   else if(e.t=="turret"){if(e.see&&e.cd<0){if(!e.bur){e.bur=7;e.bt=.6;sfx("servo")}}if(e.bur){e.bt-=dt;if(e.bt<0){e.bt=.09;e.bur--;const s=e.bur&1?1:-1,o=V(.46*s,1.13,1.25).applyAxisAngle(_z.set(0,1,0),e.yaw).add(e.p);_z.set(0,0,1);fireBolt(e,o,32,9*da,pc,.035);if(!e.bur)e.cd=2.2/(1+e.d*.15)}}}
   else{const sp=(5+e.d)*dt;if(D>.6){const nx=clamp(e.p.x+dx/D*sp,e.b[0],e.b[1]),nz=clamp(e.p.z+dz/D*sp,e.b[2],e.b[3]);let hop=0;for(const q of near(nz-.4,nz+.4))if(!q.nb&&nx+.4>q.x0&&nx-.4<q.x1&&q.y1>e.y0+.1&&q.y0<e.y0+1)hop=max(hop,q.y1);e.p.x=nx;e.p.z=nz;e.p.y=damp(e.p.y,hop||e.y0,9,dt)}e.wk+=dt*18;e.l.forEach((l,i)=>l.rotation.z=sin(e.wk+i*2.1)*.35);if(D<1.7&&abs(P.p.y-e.p.y)<2){hurt(24*da,e.p);killFoe(e,true)}}}
  if(e.r)e.r.forEach(r=>r.rotation.y+=dt*30);e.fl=max(0,(e.fl||0)-dt);e.g.position.set(e.p.x+(e.fl?(random()-.5)*.06:0),e.p.y+my,e.p.z);e.g.rotation.y=e.yaw}
 // robotlar bir-birining ustiga chiqmasin
 for(let i=0;i<foesL.length;i++)for(let j=i+1;j<foesL.length;j++){const a=foesL[i],b=foesL[j],x=a.p.x-b.p.x,z=a.p.z-b.p.z,l=x*x+z*z;if(l<1.4&&l>1e-4&&abs(a.p.y-b.p.y)<1&&a.t!="turret"&&b.t!="turret"){const k=dt*2/sqrt(l);a.p.x+=x*k;a.p.z+=z*k;b.p.x-=x*k;b.p.z-=z*k}}
 foesL=foesL.filter(e=>!e.dead)}
/* ---------- portlash va zarar ---------- */
function blast(p,R,d,src){for(const e of foesL)if(e!==src&&!e.dead){const l=hypot(e.p.x-p.x,e.p.y+.8-p.y,e.p.z-p.z);if(l<R)hurtFoe(e,d*(1.2-l/R),e.p)}for(const m of mods)for(const q of m.props)if(!q.dead&&q.p.distanceTo(p)<R)setTimeout(()=>G&&hurtProp(q,d),90);if(boss&&!boss.dead)for(const h of bossHits())if(h[0].distanceTo(p)<R+h[1]){hurtBoss(h,d*.8);break}
 const l=hypot(P.p.x-p.x,P.p.y+1-p.y,P.p.z-p.z);if(l<R)hurt(26*(1.1-l/R),p);G.shake=max(G.shake,1.2*clamp(1.4-l/22,0,1))}
function hurtProp(q,d){if(q.dead)return;q.hp-=d;hitmark(false,q.hp<=0);if(q.hp>0){sfx("hit");return}q.dead=true;q.q.on=false;q.o.visible=false;const c=q.p.clone();c.y+=1;sfx("boom");if(q.k=="reactor"){boomFX(c,1.8);sparks(c,60,18,[1.5,5,12]);light(c,30,0x60b8ff,40);G.cores++;G.cr+=8;blast(c,6,120);toast("Reaktor portladi")}else{boomFX(c,1.15);blast(c,5.4,130)}}
function hurt(d,from){if(G.state!="play"||G.inv>0)return;G.hp-=d;G.took+=d;G.since=0;G.hurt=min(1,G.hurt+d/32);G.shake=max(G.shake,min(1,d/22));sfx("hurt");if(from)dmgDir(from);if(G.hp<=0){G.hp=0;lose()}}
function lose(){G.state="dead";G.endT=1.5;sfx("lose")}
function win(){G.state="won";G.endT=1.1;sfx("win")}
/* ---------- ulkan changal ---------- */
const BK=1.3,bw=v=>v.multiplyScalar(BK).add(boss.p);
function mkBoss(s,d){const o=titan(),b={o,s,d,p:V(0,-32,-s),hp:0,t:0,st:"rise",cd:2,ai:0,vol:0,core:false,dead:false};o.g.position.copy(b.p);o.g.scale.setScalar(BK);scene.add(o.g);const L=190*(1+d*.5);o.lamps.forEach(l=>l.hp=L);b.chp=640*(1+d*.5);b.max=b.hp=L*4+b.chp;o.mkArm(-1);if(d>=.9)o.mkArm(1);o.arms.forEach((a,i)=>{a.st="idle";a.t=0;a.T=V(a.s*5,8,8);a.down=.2});
 b.mark=new T.Mesh(new T.RingGeometry(2.5,3,40),new T.MeshBasicMaterial({color:new T.Color(6,.8,.2),transparent:true,depthWrite:false,fog:false,side:T.DoubleSide}));b.mark.rotation.x=-PI/2;b.mark.visible=false;scene.add(b.mark);boss=b;sfx("warn");toast("Changal-9 yaqinlashmoqda");G.shake=1}
function bossHits(){const b=boss,h=[];if(b.st=="rise"||b.dead)return h;for(const l of b.o.lamps)if(l.hp>0)h.push([bw(V(l.g.position.x,l.g.position.y,2.8)),1,1.2,l]);if(b.core)h.push([bw(V(0,4.05,2.6)),1.5,1.4,"core"]);for(const a of b.o.arms){h.push([bw(a.W.clone()),a.st=="stuck"?1.4:1,a.st=="stuck"?1:.35,"arm"])}h.push([bw(V(0,4.6,-1)),4.2,.04,"hull"]);return h}
function hurtBoss(h,d){const b=boss,k=h[3];if(b.dead)return;d*=h[2];let l=k;if(k=="arm"||k=="hull")l=b.o.lamps.find(q=>q.hp>0)||"core";
 if(l=="core"){if(!b.core)return;b.chp-=d}else{l.hp-=d;if(l.hp<=0){l.hp=0;l.e.visible=false;const p=bw(l.g.position.clone());boomFX(p,1);sfx("boom");G.shake=.7;G.cr+=5;if(b.o.lamps.every(q=>q.hp<=0)){b.core=true;b.o.lid.visible=false;boomFX(bw(V(0,4,3)),1.5);toast("Yadro ochildi. Uring!");sfx("ring")}}}
 b.hp=b.o.lamps.reduce((s,q)=>s+max(0,q.hp),0)+max(0,b.chp);hitmark(k!="hull"&&k!="arm",b.hp<=0);sfx(k=="hull"?"hit":"crit");if(b.hp<=0){b.dead=true;b.t=0;b.st="die";b.mark.visible=false;G.cr+=60;G.killsM++;G.kills++;G.slow=1.6;for(const e of foesL)killFoe(e);bolts=[]}}
function stepBoss(dt){const b=boss;if(!b){for(const m of mods)if(m.boss&&!m.bd&&-P.p.z>m.s+3){m.bd=1;mkBoss(m.boss,m.d);b_m=m}return}
 b.t+=dt;const o=b.o,ph=b.core?1:0;
 if(b.st=="rise"){b.p.y=-32*(1-sst(0,3,b.t));if(random()<dt*20)puffs(V((random()-.5)*20,-1,b.p.z+3),2,{c:[.3,.18,.15],a:.5,s:5,g:2,l:1.6,v:3,up:2});G.shake=max(G.shake,.35);if(b.t>3){b.st="fight";b.p.y=0;sfx("slam")}}
 else if(b.dead){b.p.y=-(max(0,b.t-1.6)**2)*3.2;o.g.rotation.z=-b.t*.05;o.g.rotation.x=max(0,b.t-1.2)*.09;if(b.t<4&&random()<dt*9){const p=bw(V((random()-.5)*11,1+random()*8,2));boomFX(p,1+random());sfx("boom");G.shake=.8}if(b.t>5){scene.remove(o.g);scene.remove(b.mark);boss=null;setGate(b_m,true);if(G.end)G.bossN=(G.bossN||0)+1;toast("Yo‘l ochiq");return}}
 else{b.p.x=damp(b.p.x,clamp(P.p.x*.35,-2.5,2.5),.8,dt);b.p.y=sin(time*1.3)*.15;b.cd-=dt;
  if(b.cd<0){const free=o.arms.find(a=>a.st=="idle"),D=P.p.z-b.p.z,r=random();b.cd=(2.3-ph*.6)/(1+b.d*.14);
   if(free&&D<32&&r<.74){free.st=r<.42?"up":"side";free.t=0;free.k=V(P.p.x,0,P.p.z);if(free.st=="up"){b.mark.visible=true;b.mark.position.set(P.p.x,.06,P.p.z)}else{free.dir=P.p.x>0?-1:1;toast("Sakrang!",.9)}sfx("servo")}
   else if(r<.88||foesL.length>3){b.vol=8+floor(b.d*3);b.vt=0;sfx("servo")}
   else{for(let i=0;i<2+(b.d>1);i++){const e=spawnFoe("drone",(i-.5)*7,5,b.p.z+4,[-11,11,b.p.z+4,b.p.z+50],b.d);e.on=true}}}
  if(b.vol>0){b.vt-=dt;if(b.vt<0){b.vt=.13;b.vol--;const L=o.lamps.filter(l=>l.hp>0),f=L.length?pick(random,L).g.position:V(0,4,2.6);fireBolt(null,bw(V(f.x,f.y,3.4)),25,9*(1+b.d*.2),V(P.p.x+P.v.x*.25,P.p.y+1.1,P.p.z+P.v.z*.25),.05,{w:.17,len:1.5,c:[9,3.4,.6]})}}
 }
 for(const a of o.arms){a.t+=dt;let k=3;
  if(b.dead||b.st=="rise"){a.T.set(a.s*(5+(b.dead?3:0)),b.dead?3:9,7);a.open=damp(a.open,.9,2,dt)}
  else if(a.st=="idle"){a.T.set(a.s*(6+sin(time*.9+a.s)*1),7.5+sin(time*1.1)*.7,9+cos(time*.7)*1.2);a.down=damp(a.down,.15,3,dt);a.open=damp(a.open,.55+.3*sin(time*2),4,dt)}
  else if(a.st=="up"){a.T.set(a.k.x-b.p.x,8.5,a.k.z-b.p.z).divideScalar(BK);k=7;a.down=damp(a.down,1,6,dt);a.open=damp(a.open,1,6,dt);b.mark.scale.setScalar(1+.12*sin(time*22));if(a.t<.55){a.k.x=damp(a.k.x,P.p.x,6,dt);a.k.z=damp(a.k.z,P.p.z,6,dt);b.mark.position.set(a.k.x,.06,a.k.z)}if(a.t>1.05-b.d*.08){a.st="slam";a.t=0}}
  else if(a.st=="slam"){a.T.set(a.k.x-b.p.x,1.9,a.k.z-b.p.z).divideScalar(BK);k=26;if(a.t>.15){a.st="stuck";a.t=0;b.mark.visible=false;sfx("slam");G.shake=1.3;const q=V(a.k.x,.2,a.k.z);sparks(q,60,15,[9,4,1.2],null,6);puffs(q,14,{c:[.32,.2,.15],a:.75,s:2.6,g:2.4,l:1.4,v:9,up:1});debris(q,14,11);if(hypot(P.p.x-q.x,P.p.z-q.z)<3.2&&P.p.y<2.2){hurt(38*(1+b.d*.12),q);P.v.x+=(P.p.x-q.x)*3;P.v.z+=6;P.v.y=6}}}
  else if(a.st=="stuck"){a.T.set(a.k.x-b.p.x,1.9,a.k.z-b.p.z).divideScalar(BK);a.open=damp(a.open,.05,9,dt);if(a.t>1.7)a.st="idle"}
  else if(a.st=="side"){a.T.set(-a.dir*10-b.p.x,1.6,a.k.z-b.p.z).divideScalar(BK);k=6;a.down=damp(a.down,.8,6,dt);a.open=damp(a.open,.1,6,dt);if(a.t>1){a.st="sweep";a.t=0;sfx("servo")}}
  else if(a.st=="sweep"){const x=lerp(-a.dir*10,a.dir*10,sst(0,.95,a.t));a.T.set(x-b.p.x,1.15,a.k.z-b.p.z).divideScalar(BK);k=20;const w=V(a.W.x*BK+b.p.x,.3,a.W.z*BK+b.p.z);if(random()<dt*50)sparks(w,5,9,[9,4,1.2],null,4);if(!a.hitd&&abs(P.p.x-w.x)<1.6&&abs(P.p.z-w.z)<1.8&&P.p.y<.75){a.hitd=1;hurt(30*(1+b.d*.12),w);P.v.x+=a.dir*9;P.v.y=5}if(a.t>1.05){a.st="idle";a.hitd=0}}
  a.W.lerp(a.T,1-exp(-k*dt));const w=a.W.clone();solveArm(a,a.down)}
 o.g.position.copy(b.p)}
let b_m=null;
/* ---------- o'yinchi ---------- */
const fwd=V(),rgt=V();
function hitSolid(h){for(const q of near(P.p.z-.4,P.p.z+.4))if(overlap(P.p,.36,h,q))return q;return null}
function stepPlayer(dt){
 const s=TOUCH?1:1;P.yaw-=inp.lx;P.pit=clamp(P.pit-inp.ly,-1.45,1.45);G.mvx=inp.lx;G.mvy=inp.ly;inp.lx=inp.ly=0;
 fwd.set(-sin(P.yaw),0,-cos(P.yaw));rgt.set(cos(P.yaw),0,-sin(P.yaw));const l=min(1,hypot(inp.x,inp.y)),a=atan2(inp.y,inp.x);const wx=l?cos(a)*l:0,wy=l?sin(a)*l:0;
 G.run=(inp.run||l>.97&&TOUCH)&&wy>.5&&!inp.aim&&!G.firing;const ads=inp.aim&&G.rec<=0?1:0;G.ads=damp(G.ads,ads,14,dt);
 let sp=(G.run?8.7:inp.aim?3.4:5.7)*G.spd;const tx=(fwd.x*wy+rgt.x*wx)*sp,tz=(fwd.z*wy+rgt.z*wx)*sp;
 if(inp.slide>0&&G.ground&&G.slide<=0&&l>.3){G.slide=.62;const q=hypot(tx,tz)||1;P.v.x=tx/q*12.5*G.spd;P.v.z=tz/q*12.5*G.spd;sfx("jump")}inp.slide=0;
 G.slide=max(0,G.slide-dt);const k=G.slide>0?1.2:G.ground?11:3.2;P.v.x=damp(P.v.x,G.slide>0?P.v.x*.97:tx,k,dt);P.v.z=damp(P.v.z,G.slide>0?P.v.z*.97:tz,k,dt);
 G.coy=G.ground?.13:G.coy-dt;G.buf=inp.jump?.14:G.buf-dt;inp.jump=0;if(G.buf>0&&G.coy>0){P.v.y=G.jmp;G.buf=G.coy=0;G.ground=false;G.slide=0;sfx("jump")}
 P.v.y-=(P.v.y<0?24:20)*dt;
 const h=G.slide>0?.95:1.78,plat=G.on;if(plat&&plat.d&&plat.d.vx&&G.ground){P.p.x+=plat.d.vx*dt}
 for(const ax of["x","z"]){const o=P.p[ax];P.p[ax]+=P.v[ax]*dt;const q=hitSolid(h);if(q){const up=q.y1-P.p.y;if(up<=.5&&G.ground&&up>0){const y=P.p.y;P.p.y=q.y1+.001;if(hitSolid(h))P.p.y=y;else{G.land=min(.12,up*.4);continue}}
   if(!G.ground&&up<1.15&&up>0&&!q.thin&&!q.nb&&l>.3&&P.v.y<4){P.v.y=max(P.v.y,5.4)}P.p[ax]=o;P.v[ax]*=.2}}
 const vy=P.v.y;P.p.y+=P.v.y*dt;const was=G.ground;G.ground=false;G.on=null;const q=hitSolid(h);if(q){if(P.v.y<=0){P.p.y=q.y1;G.ground=true;G.on=q;if(!was&&vy<-6){G.land=min(.35,-vy*.022);sfx("land")}}else P.p.y=q.y0-h-.001;P.v.y=0}
 else if(was&&P.v.y<=0){P.p.y-=.06;const q2=hitSolid(h);if(q2){P.p.y=q2.y1;G.ground=true;G.on=q2;P.v.y=0}else P.p.y+=.06}
 if(G.on&&G.on.d&&!G.on.d.move&&!G.on.d.st){G.on.d.st=1;sfx("servo")}
 G.sT=(G.sT||0)-dt;if(G.ground&&G.on&&!G.on.d&&!G.on.thin&&!G.on.prop&&G.sT<0&&P.p.x>G.on.x0+.5&&P.p.x<G.on.x1-.5&&P.p.z>G.on.z0+.8&&P.p.z<G.on.z1-.8){G.sT=.2;G.safe.copy(P.p);G.safeM=G.on.mod}
 if(P.p.y<-14){const c=G.took;hurt(30);G.inv=1.2;if(G.state=="play"){let z=G.safe;if(G.front!=null){const m=mods.find(m=>m.s>G.front+6&&!m.dead)||mods[mods.length-1];if(-z.z<G.front+6){z=V(0,0,-(m.s+2.5))}G.front=min(G.front,-z.z-24)}P.p.copy(z);P.p.y+=.1;P.v.set(0,0,0);flash(.7);toast("Ehtiyot bo‘ling, pastda tubsizlik")}}
 G.inv=max(0,(G.inv||0)-dt);
 const v=hypot(P.v.x,P.v.z);if(G.ground&&G.slide<=0){G.step+=v*dt;if(G.step-(G.ls||0)>2.3){G.ls=G.step;if(v>2)sfx("step")}}G.v=damp(G.v||0,G.ground?v:0,9,dt)}
/* ---------- qurol ---------- */
const aimD=V();
function aimHit(o,d,L){let t=rayWorld(o,d,L).t,r=null;const tr=(c,R)=>{const x=c.x-o.x,y=c.y-o.y,z=c.z-o.z,b=x*d.x+y*d.y+z*d.z;if(b<0)return-1;const q=x*x+y*y+z*z-b*b;return q>R*R?-1:b-sqrt(R*R-q)};
 for(const e of foesL)if(e.p.z<o.z+30)for(const h of foeHits(e)){const k=tr(h[0],h[1]);if(k>0&&k<t){t=k;r={e,h}}}
 for(const m of mods)for(const q of m.props)if(!q.dead){const k=tr(tmp.set(q.p.x,q.p.y+(q.k=="reactor"?1.2:.55),q.p.z),q.k=="reactor"?1.1:.55);if(k>0&&k<t+.9){t=k;r={q}}}
 if(boss)for(const h of bossHits()){const k=tr(h[0],h[1]);if(k>0&&k<t){t=k;r={b:h}}}return{t,r}}
function shoot(){G.ammo--;G.shots++;G.cool=G.rate;G.recT=1;const spr=lerp(.016,.0025,G.ads)*(1+G.heat*.9)+(G.ground?0:.012);aimD.set((random()-.5)*2*spr,(random()-.5)*2*spr,-1).normalize().applyQuaternion(cam.quaternion);
 const{t,r}=aimHit(cam.position,aimD,160),p=cam.position.clone().addScaledVector(aimD,t);const mz=V(lerp(.13,0,G.ads),lerp(-.12,-.05,G.ads),-1).applyQuaternion(cam.quaternion).add(cam.position);tracer(mz,p,[7,4,1.6]);
 light(mz,7,0xffb060,15);lights.gun.intensity=5;GUN.fl.visible=true;GUN.flT=.035;GUN.fl.material.rotation=random()*6;GUN.fl.scale.setScalar(.2+random()*.14);
 if(t<159){const back=aimD.clone().negate();sparks(p,r?9:6,r?8:6,[8,3.6,1],back,2);if(!r)puffs(p,1,{c:[.4,.3,.25],a:.5,s:.5,g:2.4,l:.5,v:.8});if(random()<.4)light(p,3,0xffa050,6)}
 if(r){G.hits++;if(r.e)hurtFoe(r.e,G.dmg*r.h[2],p,r.h[2]>1.5);else if(r.q)hurtProp(r.q,G.dmg);else hurtBoss(r.b,G.dmg)}
 if(G.perk.boom&&++G.n8%8==0&&t<159){boomFX(p,.7);blast(p,2.6,28*G.perk.boom);sfx("boom")}
 const rk=lerp(1,.62,G.ads);P.pit+=.0062*rk;P.yaw+=(random()-.5)*.006*rk;G.heat=min(2,G.heat+.22);G.shake=max(G.shake,.1);sfx("gun");ammoScreen(G.ammo,G.mag,G.ammo<9)}
function stepGun(dt){G.heat=max(0,(G.heat||0)-dt*2.4);G.cool-=dt;let f=inp.fire;
 if(TOUCH&&SV.auto&&!f&&G.rec<=0){aimD.set(0,0,-1).applyQuaternion(cam.quaternion);const h=aimHit(cam.position,aimD,60).r;f=!!(h&&(h.e||h.b&&h.b[3]!="hull"||h.q&&h.q.k=="reactor"))}
 G.firing=f&&G.rec<=0;
 if(TOUCH&&G.state=="play"){let b=null,bd=.12;const o=cam.position;for(const e of foesL){if(!e.see)continue;const y=e.p.y+(e.t=="drone"?0:e.t=="heavy"?2:e.t=="crawler"?.4:1.2),dx=e.p.x-o.x,dz=e.p.z-o.z,D=hypot(dx,dz);if(D>50)continue;let a=(atan2(-dx,-dz)-P.yaw)%(2*PI);if(a>PI)a-=2*PI;if(a<-PI)a+=2*PI;const v=atan2(y-o.y,D)-P.pit,q=hypot(a,v);if(q<bd){bd=q;b=[a,v]}}if(b){P.yaw+=b[0]*min(1,dt*4.5);P.pit+=b[1]*min(1,dt*4.5)}}
 if(G.rec>0){G.rec-=dt;if(!G.r1&&G.rec<1){G.r1=1;sfx("rel1")}if(!G.r2&&G.rec<.42){G.r2=1;sfx("rel2")}if(G.rec<=0){G.ammo=G.mag;ammoScreen(G.ammo,G.mag)}}
 else if((inp.rel&&G.ammo<G.mag)||G.ammo<=0){G.rec=1.35;G.r1=G.r2=0}
 inp.rel=0;if(f&&G.cool<=0&&G.rec<=0&&G.ammo>0){shoot()}
 if(inp.nade){inp.nade=0;if(G.nad>0){G.nad--;const m=gm("gr",g=>{g.cyl(0,0,-.12,0,0,.12,.09,PAL.ye,{...PM,n:10});g.sph(0,0,.13,.07,"#ff5a20",GL(6));return g});const d=V(0,.13,-1).normalize().applyQuaternion(cam.quaternion);m.position.copy(cam.position).addScaledVector(d,.9);scene.add(m);nades.push({m,v:d.multiplyScalar(27).add(V(P.v.x*.4,0,P.v.z*.4)),t:0});G.recT=1.6;sfx("nade")}else sfx("empty")}
 for(const n of nades){n.t+=dt;n.v.y-=15*dt;const L=n.v.length()*dt;dir.copy(n.v).normalize();const h=aimHit(n.m.position,dir,L+.1);if(h.t<L+.1||n.t>3){const p=n.m.position.clone().addScaledVector(dir,min(L,h.t)*.9);n.dead=1;scene.remove(n.m);boomFX(p,1.4);sfx("boom");const inv=G.hp;blast(p,5.6,135*(1+upg("dmg")*.1))}else{n.m.position.addScaledVector(n.v,dt);n.m.rotation.x+=dt*9;if(random()<dt*60)puffs(n.m.position,1,{c:[.5,.35,.28],a:.5,s:.35,g:2,l:.5,v:.2})}}nades=nades.filter(n=>!n.dead)}
function poseGun(dt){const g=GUN.root,b=GUN.body,t=time,a=G.ads,v=(G.v||0)/8.7,run=G.runK=damp(G.runK||0,G.run&&G.ground?1:0,9,dt);G.recT=damp(G.recT,0,13,dt);
 const ph=G.step*1.36,bx=sin(ph)*.011*v*(1-a*.85),by=-abs(cos(ph))*.012*v*(1-a*.85);G.sx=damp(G.sx||0,clamp(G.mvx*2.2,-.09,.09),9,dt);G.sy=damp(G.sy||0,clamp(G.mvy*2.2,-.07,.07),9,dt);
 const r=G.rec>0?1-G.rec/1.35:0,rq=r?sst(0,.18,r)*(1-sst(.8,1,r)):0;
 const px=W<H?.09:.13;g.position.set(lerp(px,0,a)+bx+run*.02+G.sx*.3,lerp(-.142,-.1282,a)+by+sin(t*1.7)*.0016-run*.045-G.land*.12-rq*.05-G.sy*.2+(G.air||0),lerp(-.39,-.25,a)+G.recT*lerp(.04,.024,a)+rq*.03);
 g.rotation.set(G.recT*lerp(.035,.008,a)-run*.32+rq*.42+G.sy*.8,lerp(.055,0,a)+run*.62+G.sx*.9+rq*.25,lerp(-.03,0,a)+run*.18+bx*2+rq*-.5-(G.tilt||0));
 GUN.L.position.set(-.06*rq*sst(0,1,sin(r*PI*2)*.5+.5),-.22*rq*abs(sin(r*PI*1.5)),.12*rq);GUN.flT=(GUN.flT||0)-dt;if(GUN.flT<0)GUN.fl.visible=false;
 g.updateMatrixWorld();gcam.position.set(0,0,0);gcam.fov=lerp(50,40,a);gcam.updateProjectionMatrix()}
function poseCam(dt){const h=G.slide>0?.85:1.64;G.eh=damp(G.eh||1.64,h,13,dt);G.land=damp(G.land,0,8,dt);const v=(G.v||0)/8.7,ph=G.step*1.36;G.shake=damp(G.shake,0,5,dt);const s=CALM?0:G.shake*.035;const sn=k=>(sin(time*51+k)+sin(time*37+k*2.3))*.5*s;
 G.tilt=damp(G.tilt||0,-inp.x*.022+(G.slide>0?.09:0),8,dt);cam.position.set(P.p.x+rgt.x*sin(ph)*.035*v,P.p.y+G.eh-G.land*.7+abs(cos(ph))*.05*v,P.p.z+rgt.z*sin(ph)*.035*v);if(G.state=="dead"){const k=sst(0,.8,1.5-G.endT);cam.position.y-=k*1.2}
 cam.rotation.set(P.pit+sn(1)-G.land*.1,P.yaw+sn(4),G.tilt+sn(7)+(G.state=="dead"?.5*sst(0,1,1.5-G.endT):0),"YXZ");const f=(W<H?84:70)+(G.run?6:0);G.fov=damp(G.fov||f,lerp(f,46,G.ads),12,dt);cam.fov=G.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 // qurol sahnasi osmon aksini to'g'ri ko'rsatsin
 GUN.root.parent!==gcam&&gcam.add(GUN.root);gcam.quaternion.copy(cam.quaternion)}
/* ---------- maqsad ---------- */
function goal(dt){const s=-P.p.z,m=G.m,ty=G.end?G.zt:m.t;
 for(const q of mods)for(const d of q.dyn){if(d.move){const x=d.x+sin(time*.75+d.ph)*d.move,vx=(x-d.m.position.x)/max(dt,.001);d.vx=vx;d.m.position.x=x;d.q.x0=x-d.w/2;d.q.x1=x+d.w/2}else if(d.st){d.t+=dt;if(d.t<.75){d.m.position.x=d.x+sin(time*60)*.03}else{d.q.on=false;d.m.position.y-=(d.t-.75)*22*dt;d.m.rotation.x+=dt*.5;d.m.rotation.z+=dt*.3;if(d.t>4&&!d.back){d.t=0;d.st=0;d.q.on=true;d.m.position.set(d.x,d.y,d.m.position.z);d.m.rotation.set(0,0,0)}}}}
 const chase=G.end?G.zt=="chase"&&s>G.zs+4:ty=="chase";if(G.end&&chase&&G.front==null){G.front=s-24;toast("Ko‘prik qulayapti! Yuguring!");sfx("warn")}
 if(G.front!=null&&G.state=="play"){const lag=s-G.front;const d=G.end?G.zone*.1:m.d;G.front+=dt*(lag>34?9.5:min(7.1,4.9+d*.6));G.ft=(G.ft||0)-dt;if(G.ft<0&&lag<80){G.ft=.13;const p=V((random()-.5)*13,random()*2-1,-G.front);boomFX(p,.8+random()*.5);if(random()<.5)sfx("boom");G.shake=max(G.shake,.8*clamp(1.2-lag/40,0,1))}
  for(const q of mods){for(const o of q.solids)if(o.on&&-o.z1<G.front&&-o.z0<G.front)o.on=false;if(!q.fall&&G.front>q.s+q.len-7){q.fall=.01}}}
 for(const q of mods)if(q.fall){q.fall+=dt;q.solids.forEach(o=>o.on=false);q.o.position.y=-(q.fall**2)*5;q.o.rotation.x=-q.fall*.12;q.o.rotation.z=q.fall*.05*(q.s%2?1:-1);if(q.fall>4)q.o.visible=false}
 if(G.state!="play")return;
 const gate=G.goalS;let open=true;
 if(!G.end){const g=mods[mods.length-1];
  if(ty=="kill"){open=G.killsM>=m.n;G.spT-=dt;if(!open&&s>g.s-46&&foesL.filter(e=>e.on).length<3+m.d&&G.spT<0){G.spT=1.1;drop(m.d)}}
  if(ty=="hold"){const A=mods.find(q=>q.kind=="arena");if(s>A.s+4){G.left-=dt;G.act=true;G.spT-=dt;if(G.left>0&&G.spT<0&&foesL.length<4+m.d*2){G.spT=max(.7,2-m.d*.35);drop(m.d)}}open=G.left<=0;if(open&&!G.op){for(const e of foesL)killFoe(e,true)}}
  if(ty=="core")open=G.cores>=m.n;if(ty=="boss")open=!boss&&!!mods.find(q=>q.bd);
  if(ty=="time"){G.left-=dt;if(G.left<=0){G.left=0;toast("Vaqt tugadi");lose();return}}
  if(open&&!G.op){G.op=true;setGate(g,true);if(!["run","time","chase"].includes(ty)){toast("Halqa ochildi");sfx("ring")}}
  if(open&&s>gate){flash(1);sfx("ring");win()}}
 else{pump();if(G.zt=="kill"&&G.goalS){const g=mods.find(q=>q.ring==G.goalS);open=G.killsM>=G.need;G.spT-=dt;if(!open&&s>g.s-44&&foesL.filter(e=>e.on).length<3+G.zone*.25&&G.spT<0){G.spT=1;drop(g.d)}if(open&&g.gate.q.on){setGate(g,true);toast("Halqa ochildi");sfx("ring")}}
  if(gate&&s>gate){flash(1);sfx("ring");G.front=null;G.cr+=15+G.zone*3;if(G.zone%2==0)setTheme((themeI+1)%5);G.hp=min(G.mhp,G.hp+30);zone();perkPick()}
  while(mods.length&&mods[0].s+mods[0].len<s-46)killMod(mods.shift())}
 G.since+=dt;if(G.since>4&&G.hp<G.mhp)G.hp=min(G.mhp,G.hp+G.reg*dt);G.comboT-=dt;if(G.comboT<0)G.combo=0}
function drop(d){const r=random(),t=d>1.1&&r<.12?"heavy":r<.45?"drone":d>.4&&r<.62?"crawler":"trooper";const A=mods.find(q=>q.kind=="arena"&&abs(q.s+22+P.p.z)<60);if(!A){return}const z0=-(A.s+41),z1=-(A.s+5);let x,z,n=0;do{x=(random()*2-1)*10;z=lerp(z0,z1,random())}while(++n<20&&(abs(z-P.p.z)<9||[...near(z-.8,z+.8)].some(q=>x+.8>q.x0&&x-.8<q.x1&&q.y1>.1)));const e=spawnFoe(t,x,t=="drone"?6:0,z,[-11,11,z0,z1],d,t!="drone");e.on=true}
function stepBolts(dt){const px=P.p.x,pz=P.p.z,hh=G.slide>0?.9:1.75;for(const b of bolts){b.l-=dt;const L=b.v.length()*dt;dir.copy(b.v).normalize();const w=rayWorld(b.p,dir,L+.05);const a=b.p.clone();b.p.addScaledVector(b.v,dt);for(let i=1;i<=3;i++){const k=i/3,x=lerp(a.x,b.p.x,k),y=lerp(a.y,b.p.y,k),z=lerp(a.z,b.p.z,k);if(hypot(x-px,z-pz)<.42&&y>P.p.y&&y<P.p.y+hh){hurt(b.dmg,a.addScaledVector(b.v,-.3));b.l=0;break}}if(b.l>0&&w.t<L+.05){b.l=0;sparks(b.p.copy(a).addScaledVector(dir,w.t),6,5,[8,2,.6])}}bolts=bolts.filter(b=>b.l>0)}
function step(dt){if(G.slow>0){G.slow-=dt;dt*=.35}time+=dt;G.t+=G.state=="play"?dt:0;if(G.state!="play"){G.endT-=dt;inp.fire=inp.aim=false;inp.x=inp.y=0;if(G.state=="dead"){P.v.x*=.9;P.v.z*=.9}if(G.endT<0){finish();return}}
 stepPlayer(dt);poseCam(dt);if(G.state=="play")stepGun(dt);poseGun(dt);stepFoes(dt);if(G.state!="dead"||boss)stepBoss(dt);stepBolts(dt);goal(dt);
 G.hurt=damp(G.hurt,0,2.2,dt);buildMods(TOUCH?3:4);stepFar(-P.p.z);WALLM.uniforms.t.value=time;music(dt,foesL.some(e=>e.on)||boss||G.front!=null?1:.15)}
let fl=0;const flash=v=>fl=CALM?v*.3:v;
/* ---------- kadr ---------- */
let lastT=0,acc=0,fc=0,slowN=0;
function render(dt){stepFX(dt,time);drawBolts(bolts,dt);const u=POST.out.uniforms;fl=damp(fl,0,3.2,dt);u.fl.value=fl;u.t.value=time%10;if(G){u.hurt.value=clamp(G.hurt+(1-G.hp/G.mhp)**3*.6,0,1);u.ca.value=.012+G.hurt*.05+G.shake*.012;u.mv.value.set(clamp(-(G.mvx||0)*.32,-.016,.016),clamp((G.mvy||0)*.32,-.016,.016));if(CALM)u.mv.value.set(0,0)}else{u.hurt.value=0;u.ca.value=.01;u.mv.value.set(0,0)}draw(!!G&&G.state!="dead")}
function frame(t){requestAnimationFrame(frame);if(window.HOLD)return;const raw=(t-lastT)/1000;lastT=t;const dt=clamp(raw,.001,.04);if(document.hidden)return;
 if(mode=="play"){step(dt);if(G&&mode=="play")hud(dt)}else if(mode=="home")homeStep(dt);
 render(mode=="pause"?0.0001:dt);
 // sekin qurilmada tiniqlik o'zi pasayadi
 acc+=raw;if(++fc>=40){const a=acc/fc;acc=fc=0;if(a>.027&&scale>.5&&a<.4){scale=max(.5,scale*.86);resize()}else if(a<.0175&&scale<1&&++slowN>5){slowN=0;scale=min(1,scale*1.1);resize()}}}
