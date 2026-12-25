// Oynalar, HUD va boshqaruv
const show=(...ids)=>{for(const s of document.querySelectorAll("#ui>section"))s.hidden=!ids.includes(s.id)};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const starsEl=(n,box=el("small"))=>{for(let i=0;i<3;i++)box.append(el("i","st"+(i<n?" on":"")));return box};
const done=()=>Object.keys(SV.stars).length,nextM=()=>{for(let i=0;i<100;i++)if(!SV.stars[i])return i;return 99};
const mmss=t=>floor(t/60)+":"+String(floor(t%60)).padStart(2,"0");
/* ---------- HUD ---------- */
const hs={};const put=(id,v)=>{if(hs[id]!==v){hs[id]=v;$(id).textContent=v}};
{const r=rngOf(12);let d="",n=13;const pt=(a,l)=>[100+cos(a)*l,100+sin(a)*l],A=[];for(let i=0;i<n;i++)A.push(i/n*2*PI+(r()-.5)*.35);const R=A.map(()=>50+r()*48);A.forEach((a,i)=>{let p="M100 100";for(let k=1;k<=4;k++){const[x,y]=pt(a+(r()-.5)*.13,R[i]*k/4);p+=`L${x.toFixed(1)} ${y.toFixed(1)}`}d+=p});for(const q of[14,29,46])for(let i=0;i<n;i++)if(r()<.78){const[a,b]=pt(A[i],q*(.85+r()*.3)),[c,e]=pt(A[(i+1)%n],q*(.85+r()*.3));d+=`M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${e.toFixed(1)}`}$("crack").innerHTML=`<path d="${d}"/>`}
function hudReset(){for(const k in hs)delete hs[k];$("hud").hidden=false;$("touch").hidden=!TOUCH;document.body.classList.toggle("tch",TOUCH);show();$("dmg").textContent="";$("toast").style.opacity=0;$("combo").style.opacity=0;const m=G.m;toast(m?m.name:"Cheksiz rejim",2.2);SV.runs++;save()}
let toT,coT,hmT;
function toast(t,s=1.9){$("toast").textContent=t;$("toast").style.opacity=1;clearTimeout(toT);toT=setTimeout(()=>$("toast").style.opacity=0,s*1000)}
function combo(v){$("combo").textContent=(G.combo>1?G.combo+" ta ketma-ket  ":"")+"+"+v+" temir";$("combo").style.opacity=1;clearTimeout(coT);coT=setTimeout(()=>$("combo").style.opacity=0,1400)}
function hitmark(c,k){const h=$("hm");h.className=k?"k":c?"c":"";h.style.opacity=1;clearTimeout(hmT);hmT=setTimeout(()=>h.style.opacity=0,k?220:90)}
function dmgDir(p){const i=el("i"),a=atan2(p.x-P.p.x,-(p.z-P.p.z))+P.yaw;i.style.transform=`rotate(${a}rad)`;$("dmg").append(i);requestAnimationFrame(()=>requestAnimationFrame(()=>i.style.opacity=0));setTimeout(()=>i.remove(),950)}
function segs(id,n,on){const k=n+"/"+on;if(hs[id]===k)return;hs[id]=k;const b=$(id);while(b.children.length<n)b.append(el("i"));while(b.children.length>n)b.lastChild.remove();[...b.children].forEach((e,i)=>e.className=i<on?"on":"")}
function hud(){const m=G.m,s=-P.p.z,ty=G.end?G.zt:m.t,left=max(0,floor(G.goalS-s));let o="Halqagacha yeting",d=left+" m",bar=0,bt="";
 if(ty=="kill"){const n=G.end?G.need:m.n;if(G.killsM<n){o="Robotlarni yo‘q qiling";d=min(G.killsM,n)+" / "+n}}
 if(ty=="hold"){if(!G.act)o="Maydonga boring",d=max(0,floor(mods.find(q=>q.kind=="arena").s+4-s))+" m";else if(G.left>0)o="Omon qoling",d=mmss(ceil(G.left))}
 if(ty=="core"&&G.cores<m.n){o="Reaktorlarni portlating";d=G.cores+" / "+m.n}
 if(ty=="chase"&&G.front!=null){o="Yuguring!";d=left+" m, qulash "+max(0,floor(s-G.front))+" m orqada"}
 if(ty=="time"){o="Halqaga ulguring"}if(ty=="boss"&&(boss||!G.op&&!G.end))o="Changalni yenging",d=boss?(boss.core?"Yadrosini uring":"Chiroqlarini uring"):left+" m";
 if(!d||G.end&&!G.goalS&&ty!="boss")d=ty=="chase"?d:"";
 if(boss){bar=boss.hp/boss.max;bt="CHANGAL-9"}else if(G.end){const M=max(0,floor(s));bar=SV.best?M/SV.best:1;bt=SV.best?(M>SV.best?"YANGI REKORD  "+M+" m":M+" m  /  REKORD "+SV.best+" m"):M+" m  /  REKORD YO‘Q"}
 else if(ty=="time"){bar=G.left/m.n;bt=mmss(ceil(G.left))}else if(ty=="hold"){bar=1-G.left/m.n;bt=G.act?mmss(ceil(G.left)):""}else{bar=clamp(s/G.goalS,0,1);bt=(m.i+1)+"-missiya"}
 put("ot",o);put("od",d);put("bart",bt);const w=(clamp(bar,0,1)*100).toFixed(1)+"%";if(hs.bar!==w)$("bar").firstChild.style.width=hs.bar=w;$("hud").classList.toggle("boss",!!boss);
 segs("hp",10,G.hp>0?ceil(G.hp/G.mhp*10):0);$("hp").classList.toggle("low",G.hp<G.mhp*.32);segs("nd",G.ncap,G.nad);put("am",G.rec>0?"--":G.ammo);put("amx","/ "+G.mag);$("am").classList.toggle("low",G.ammo<9);
 const sp=8+(G.heat||0)*9+(G.v||0)*1.3+(G.ground?0:10),c=$("cross");c.style.opacity=G.ads>.5||G.rec>0?0:.9;const k=c.children;k[0].style.left=sp+"px";k[1].style.left=-sp-9+"px";k[2].style.top=sp+"px";k[3].style.top=-sp-9+"px";$("crack").style.transform=`scale(${(.62+(1-G.hp/G.mhp)*1.15).toFixed(2)})`}
/* ---------- oqim ---------- */
function goHome(){$("hud").hidden=$("touch").hidden=true;unlock();home();refreshHome();show("s-home")}
function refreshHome(){$("h-best").textContent=SV.best?"Rekord "+SV.best+" m":"Rekord hali yo‘q";$("h-mis").textContent=done()+" / 100 bajarildi";$("b-cont").hidden=!done()||done()>99;$("h-cont").textContent=(nextM()+1)+"-missiya, "+MIS[nextM()].name;document.querySelectorAll(".cr").forEach(e=>e.textContent=SV.cr+" temir")}
function openMap(){refreshHome();const b=$("chs"),n=nextM();b.textContent="";CH.forEach(([a,t],c)=>{const s=el("section"),h=el("h3","",a);h.append(el("small","",t));const g=el("div","lv");for(let k=0;k<10;k++){const i=c*10+k,m=MIS[i],q=el("button",(SV.stars[i]?"dn ":"")+(i==n?"now ":"")+(m.t=="boss"?"bs":""),i+1);q.append(starsEl(SV.stars[i]||0));q.disabled=i>n;q.title=m.name;q.setAttribute("aria-label",`${i+1}-missiya, ${m.name}`);q.onclick=()=>{sfx("ui");brief(m)};g.append(q)}s.append(h,g);b.append(s)});show("s-map");const q=b.querySelector(".now");q&&q.scrollIntoView({block:"center"})}
let cur=null;
function brief(m){cur=m;$("brk").textContent=`${m.i+1}-missiya, ${CH[m.ch][0]}`;$("brn").textContent=m.name;const x={kill:` Kerak: ${m.n} ta robot.`,time:` Vaqt: ${m.n} soniya.`,hold:` ${m.n} soniya.`,core:` Kerak: ${m.n} ta reaktor.`}[m.t]||"";$("brt").textContent=TY[m.t][1]+x;const u=$("brs");u.textContent="";["Missiyani bajaring","70 dan kam zarar oling",m.par?`${m.par} soniyadan tez tugating`:"Kamida 12 ta robotni urib tushiring"].forEach((t,i)=>{const l=el("li","",t);l.prepend(el("i","st"+(i<(SV.stars[m.i]||0)?" on":"")));u.append(l)});show("s-brief")}
const lockable=!TOUCH&&"requestPointerLock"in document.body;let locked=false,noLock=false;
function lock(){if(!lockable||noLock)return;try{const p=$("cv").requestPointerLock();p&&p.catch&&p.catch(()=>noLock=true)}catch(e){noLock=true}}
function unlock(){locked&&document.exitPointerLock()}
document.addEventListener("pointerlockchange",()=>{const w=locked;locked=document.pointerLockElement==$("cv");if(w&&!locked&&mode=="play"&&G&&G.state=="play")pause()});
document.addEventListener("pointerlockerror",()=>noLock=true);
function full(){if(!TOUCH)return;const d=document.documentElement;try{const p=d.requestFullscreen&&d.requestFullscreen();p&&p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch(e){}}
function go(m){zero();show("s-load");lock();full();audio();setTimeout(()=>start(m),40)}
function zero(){inp.x=inp.y=inp.lx=inp.ly=0;inp.fire=inp.aim=inp.run=false;for(const k in keys)keys[k]=0;document.querySelectorAll("#touch .on").forEach(b=>b.classList.remove("on"))}
function pause(){if(mode!="play"||!G)return;mode="pause";zero();unlock();$("touch").hidden=true;show("s-pause")}
function resume(){show();$("touch").hidden=!TOUCH;lock();audio();mode="play"}
function perkPick(){mode="perk";zero();unlock();$("touch").hidden=true;const a=PERKS.slice(),b=$("pks");$("pkh").textContent=`${G.zone-1}-halqa ortda`;b.textContent="";for(let i=0;i<3;i++){const p=a.splice(floor(random()*a.length),1)[0],q=el("button");q.append(el("b","",p[1]),el("span","",p[2]));q.onclick=()=>{if(mode!="perk")return;G.perk[p[0]]=(G.perk[p[0]]||0)+1;stats();if(p[0]=="hp")G.hp=G.mhp;if(p[0]=="nade")G.nad=G.ncap;ammoScreen(G.ammo,G.mag);sfx("ui");resume();toast({chase:"Ko‘prik qulashi mumkin",boss:"Oldinda Changal bor",kill:"Oldinda qurshov",run:"Yo‘l davom etadi"}[G.zt])};b.append(q)}show("s-perk")}
function finish(){mode="end";unlock();zero();$("touch").hidden=true;$("hud").hidden=true;const w=G.state=="won",m=G.m,s=max(0,floor(-P.p.z)),L=[];let cr=G.cr;
 $("es").textContent="";if(G.end){const nw=s>SV.best,old=SV.best;if(nw)SV.best=s;$("eh").textContent=nw?"Yangi rekord!":"Askar yiqildi";$("et").textContent=nw?(old?`Avvalgi rekord ${old} m edi.`:"Birinchi rekordingiz yozildi."):`Rekordgacha ${old-s} m qoldi.`;L.push(["Masofa",s+" m"],["O‘tilgan halqa",G.zone-1]);$("b-next").textContent="Yana bir marta";$("b-next").onclick=()=>go(null);$("b-ex").textContent="Bosh oyna";$("b-ex").onclick=goHome}
 else{let st=0;if(w){st=1+(G.took<70)+(m.par?G.t<m.par:G.kills>=12);const o=SV.stars[m.i]||0;cr+=o?5:20+m.ch*4;SV.stars[m.i]=max(o,st);starsEl(st,$("es"));$("es").style.color="#ffb020"}
  $("eh").textContent=w?"Missiya bajarildi":"Missiya bajarilmadi";$("et").textContent=w?(m.i==99?"100 ta missiya tugadi. Mayoq yondi!":m.name):"Ustaxonada qurolni kuchaytirib, yana urinib ko‘ring.";L.push(["Vaqt",mmss(G.t)]);const nx=w&&m.i<99;$("b-next").textContent=nx?"Keyingi missiya":"Qayta o‘ynash";$("b-next").onclick=()=>nx?brief(MIS[m.i+1]):go(m);$("b-ex").textContent="Missiyalar";$("b-ex").onclick=()=>{goHome();openMap()}}
 SV.cr+=cr;save();L.push(["Yo‘q qilingan robot",G.kills],["Aniqlik",(G.shots?Math.round(G.hits/G.shots*100):0)+"%"],["Topilgan temir","+"+cr]);const d=$("el");d.textContent="";for(const[a,b]of L)d.append(el("dt","",a),el("dd","",b));show("s-end")}
function shop(){refreshHome();const b=$("ups");b.textContent="";for(const[k,n,t]of UPS){const l=upg(k),r=el("div","up"),i=el("div"),p=el("div","pips"),q=el("button","main",l>4?"To‘liq":COST[l]+" temir");i.append(el("b","",n),el("span","",t));for(let j=0;j<5;j++)p.append(el("i",j<l?"on":""));q.disabled=l>4||SV.cr<COST[l];q.onclick=()=>{SV.cr-=COST[l];SV.up[k]=l+1;save();sfx("rel2");shop()};r.append(i,p,q);b.append(r)}show("s-shop")}
let setFrom="home";function settings(f){setFrom=f;$("sens").value=SV.sens;$("snd").checked=!SV.mute;$("auto").checked=SV.auto;$("land").checked=SV.land;show("s-set")}
$("keys").append(...[["Yurish","W A S D"],["Nishon va otish","Sichqoncha, chap tugma"],["Mo‘ljalga olish","O‘ng tugma"],["Yugurish","Shift"],["Sakrash","Probel"],["Sirpanish","C"],["Granata","G yoki Q"],["O‘qlash","R"],["Pauza","Esc yoki P"]].map(([a,b])=>{const d=el("div","",a);d.append(el("b","",b));return d}));
$("b-end").onclick=()=>{audio();go(null)};$("b-mis").onclick=()=>{audio();sfx("ui");openMap()};document.querySelectorAll("nav button").forEach((b,i,a)=>{const f=()=>a.forEach(q=>q.classList.toggle("sel",q==b));b.onpointerenter=b.onfocus=f;if(!i)f();b.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){const v=[...a].filter(q=>!q.hidden);v[(v.indexOf(b)+d+v.length)%v.length].focus();e.preventDefault()}}});$("b-cont").onclick=()=>{audio();sfx("ui");brief(MIS[nextM()])};$("b-shop").onclick=()=>{audio();sfx("ui");shop()};$("b-set").onclick=()=>settings("home");$("b-go").onclick=()=>go(cur);$("b-res").onclick=resume;$("b-re").onclick=()=>go(G.m);$("b-pset").onclick=()=>settings("pause");$("b-quit").onclick=goHome;$("bp").onclick=pause;
document.querySelectorAll(".back").forEach(b=>b.onclick=()=>{sfx("ui");const s=b.closest("section").id;if(s=="s-brief"){if(mode!="home")goHome();openMap()}else if(s=="s-set"&&setFrom=="pause")show("s-pause");else{refreshHome();show("s-home")}});
$("sens").oninput=e=>{SV.sens=+e.target.value;save()};$("snd").onchange=e=>{SV.mute=!e.target.checked;if(out)out.gain.value=SV.mute?0:.8;save()};$("land").onchange=e=>{SV.land=e.target.checked;save();resize()};$("auto").onchange=e=>{SV.auto=e.target.checked;save()};
/* ---------- klaviatura va sichqoncha ---------- */
const keys={};const KM={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run"};
function axes(){inp.x=(keys.r||0)-(keys.l||0);inp.y=(keys.u||0)-(keys.d||0);inp.run=!!keys.run}
addEventListener("keydown",e=>{if(mode!="play"){if(mode=="pause"&&e.code=="KeyP"&&!$("s-pause").hidden)resume();return}const k=KM[e.code];if(k){keys[k]=1;axes()}if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code))e.preventDefault();if(e.repeat)return;if(e.code=="Space")inp.jump=1;if(e.code=="KeyC")inp.slide=1;if(e.code=="KeyG"||e.code=="KeyQ")inp.nade=1;if(e.code=="KeyR")inp.rel=1;if(e.code=="KeyP"||e.code=="Escape")pause()});
addEventListener("keyup",e=>{const k=KM[e.code];if(k){keys[k]=0;if(mode=="play")axes()}});
if(!TOUCH){addEventListener("mousedown",e=>{if(mode!="play"||e.target.closest("button"))return;if(!locked&&!noLock){lock();if(lockable)return}if(e.button==0)inp.fire=true;if(e.button==2)inp.aim=true});addEventListener("mouseup",e=>{if(e.button==0)inp.fire=false;if(e.button==2)inp.aim=false});
 addEventListener("mousemove",e=>{if(mode!="play"||!(locked||noLock))return;const k=.0021*SV.sens*lerp(1,.6,G.ads);inp.lx+=clamp(e.movementX,-300,300)*k;inp.ly+=clamp(e.movementY,-300,300)*k})}
addEventListener("contextmenu",e=>e.preventDefault());
/* ---------- telefon ---------- */
if(TOUCH){const T0={};const pt=t=>ROT?{x:t.clientY,y:innerWidth-t.clientX}:{x:t.clientX,y:t.clientY};let st=null;const knob=$("stick").firstElementChild,S=$("stick");
 const stick=(x,y)=>{let dx=(x-st.x)/52,dy=(y-st.y)/52;const l=hypot(dx,dy);if(l>1){dx/=l;dy/=l}inp.x=dx;inp.y=-dy;knob.style.transform=`translate(${dx*42}px,${dy*42}px)`};
 const down=(t,btn)=>{const c=pt(t);if(btn){btn.classList.add("on");const k=btn.id;if(k=="t-fire")inp.fire=true;if(k=="t-jump")inp.jump=1;if(k=="t-slide")inp.slide=1;if(k=="t-nade")inp.nade=1;if(k=="t-rel")inp.rel=1;if(k=="t-aim"){inp.aim=!inp.aim;btn.classList.toggle("on",inp.aim)}T0[t.identifier]={b:btn,x:c.x,y:c.y}}
  else if(c.x<W*.42&&!st){st={id:t.identifier,x:c.x,y:c.y};S.style.left=c.x-62+"px";S.style.top=c.y-62+"px";S.style.bottom="auto"}else T0[t.identifier]={x:c.x,y:c.y}};
 const move=t=>{const c=pt(t);if(st&&t.identifier==st.id)return stick(c.x,c.y);const q=T0[t.identifier];if(!q)return;const k=.0052*SV.sens*(G?lerp(1,.6,G.ads):1);inp.lx+=(c.x-q.x)*k;inp.ly+=(c.y-q.y)*k;q.x=c.x;q.y=c.y};
 const up=t=>{if(st&&t.identifier==st.id){st=null;inp.x=inp.y=0;knob.style.transform="";S.style.left=S.style.top=S.style.bottom="";return}const q=T0[t.identifier];if(q&&q.b){if(q.b.id!="t-aim")q.b.classList.remove("on");if(q.b.id=="t-fire")inp.fire=false}delete T0[t.identifier]};
 addEventListener("touchstart",e=>{if(mode!="play"||e.target.closest("#bp"))return;e.preventDefault();for(const t of e.changedTouches)down(t,t.target.closest&&t.target.closest("#touch button"))},{passive:false});
 addEventListener("touchmove",e=>{if(mode!="play")return;e.preventDefault();for(const t of e.changedTouches)move(t)},{passive:false});
 for(const k of["touchend","touchcancel"])addEventListener(k,e=>{for(const t of e.changedTouches)up(t)})}
document.addEventListener("visibilitychange",()=>{if(document.hidden){pause();AC&&AC.suspend()}else AC&&AC.resume()});addEventListener("blur",()=>{if(!window.HOLD)pause()});
// burilgan ekranda brauzer o'zi surmaydi: ro'yxatni qo'lda suramiz
if(TOUCH){let b=null,x=0,v=0,t0=0;addEventListener("touchstart",e=>{v=0;b=ROT&&e.target.closest&&!e.target.closest("input")?e.target.closest(".sheet,.card,.wide"):null;x=e.touches[0].clientX;t0=e.timeStamp},{passive:true});
 addEventListener("touchmove",e=>{if(!b)return;const n=e.touches[0].clientX,d=n-x;b.scrollTop+=d;v=lerp(v,d/max(4,e.timeStamp-t0)*16,.5);x=n;t0=e.timeStamp},{passive:true});
 addEventListener("touchend",e=>{const q=b;b=null;if(!q||e.timeStamp-t0>80)return;const f=()=>{if(b||abs(v)<.4)return;q.scrollTop+=v;v*=.95;requestAnimationFrame(f)};f()},{passive:true})}
/* ---------- ishga tushirish ---------- */
wantLand=()=>SV.land;
setTimeout(()=>{initGL();if(glErr){$("errt").textContent=glErr;show("s-err");return}initWall();initFar();makeGun();resize();addEventListener("resize",resize);
 $("cv").addEventListener("webglcontextlost",e=>{e.preventDefault();mode="lost";$("errt").textContent="Qurilma xotirasi yetmadi. Sahifani yangilang, natijalar saqlangan.";show("s-err")});
 for(const k in ROB)ROB[k]();barrel();reactor();goHome();requestAnimationFrame(t=>{lastT=t;frame(t)})},30);
