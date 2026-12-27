// Boshqaruv, menyu va ekran ko'rsatkichlari
const SCR=["home","map","shop","sec","brief","pause","end","err"];let screen="",cur=0,playing=false,backTo="home";
const star=n=>[0,1,2].map(i=>`<span class="${i<n?"on":""}">★</span>`).join("");
const unlocked=i=>i==0||SV.stars[i-1]>0||SV.stars[i]>0,nextM=()=>{const i=MS.findIndex(m=>!SV.stars[m.id]);return i<0?99:i};
const modeBar=()=>Object.entries(MODES).map(([k,d])=>`<button data-d="${k}" aria-pressed="${k==SV.diff}">${d.n}</button>`).join("");
const drawModes=()=>{document.querySelectorAll(".modes").forEach(e=>e.innerHTML=modeBar());document.querySelectorAll(".mdesc").forEach(e=>e.textContent=MODES[SV.diff].d)};
function show(s){drawModes();screen=s;SCR.forEach(k=>$("s-"+k).hidden=k!=s);if(document.activeElement)document.activeElement.blur();const h=!s||s=="pause";$("hud").hidden=!(h&&playing);document.body.classList.toggle("t",touchOn);$("touch").hidden=!(touchOn&&!s&&playing);({home,map:mapS,shop,sec}[s]||(()=>{}))()}
function home(){if(!G||!G.menu)menuWorld();const d=done();$("b-play").textContent=d?"Davom etish":"O‘ynash";$("prog").textContent=d?`${d}/100 missiya, ${secN()}/100 sir, ${SV.coins} tanga`:"Sichqoncha va klaviatura yoki barmoq bilan o‘ynaladi."}
function menuWorld(){playing=false;build([0,12,21,32,40,53,61,71,81,92][floor(min(nextM(),99)/10)],true);for(const e of G.en)world.remove(e.u.g);G.en=[];if(G.boss)G.boss=null;P.u.g.position.set(5.3,gy(5.3,10.6),10.6);P.u.g.rotation.y=-.75;P.u.guns.forEach((o,i)=>o.visible=i==1);P.u.gunp.rotation.x=.25;P.u.aR.rotation.x=-1.05;P.u.aL.rotation.x=-1.15;P.u.aL.rotation.z=-.5;P.u.tail.rotation.x=-.3;for(const[x,z,k]of[[-6,-22,"grunt"],[1.5,-26,"heavy"],[9,-21,"grunt"]]){const e=spawn(k,x,z,{fight:1});e.ry=.1;pose(e)}if(P.sled)world.remove(P.sled)}
function coins(){document.querySelectorAll(".coins").forEach(e=>e.textContent=SV.coins+" tanga")}
function mapS(){coins();const n=nextM(),bg=["#2f6f93","#1f6a5c","#1f7f97","#6b4c78","#46627a","#12284a","#22646a","#4d6fa0","#0f4a4c","#2b3b4b"];$("chs").innerHTML=CH.map((c,i)=>`<div class="ch" style="background:${bg[i]}"><div><h3>${c.n}</h3><p>${c.d}</p></div><div class="ms">${MS.slice(i*10,i*10+10).map(m=>`<button data-m="${m.id}" title="${m.n}" class="${m.id==n?"cur":""}" ${unlocked(m.id)?"":"disabled"}>${m.id+1}<small>${"★".repeat(SV.md[SV.diff][m.id]||0)}</small></button>`).join("")}</div></div>`).join("");const e=document.querySelector(".cur");if(e&&n>19)e.scrollIntoView({block:"center"})}
function shop(){coins();$("ups").innerHTML=UPS.map(([k,n,d])=>{const l=upl(k);return`<div class="up"><b>${n}</b><span>${d}</span><div class="pips">${[0,1,2,3,4].map(i=>`<i class="${i<l?"on":""}"></i>`).join("")}</div><button data-u="${k}" ${l>4||SV.coins<COST[l]?"disabled":""}>${l>4?"To‘liq":COST[l]+" tanga"}</button></div>`}).join("");
 $("guns").innerHTML=GUNS.map((g,i)=>`<div class="up"><b>${g.n}</b><span>${hasGun(i)?"Ochilgan. Tugma: "+(i+1):i==4?"90 ta sir topilganda ochiladi":g.need+" ta missiyadan keyin ochiladi"}</span></div>`).join("")}
function sec(){const n=secN();document.querySelector(".seccount").textContent=n+"/100";$("rew").innerHTML=REW.map(r=>`<div class="up"><b>${r[1]}</b><span>${r[2]}. ${n>=r[0]?"Ochilgan":"Kerak: "+r[0]+" ta sir"}</span></div>`).join("");$("diary").innerHTML=DIARY.map((t,i)=>MS.some(m=>m.c==i&&SV.sec[m.id])?`<p>${t}</p>`:"").join("")||"<p>Har missiyada bitta sirli quti yashiringan. Yaqinlashsangiz, xaritada moviy nuqta paydo bo‘ladi.</p>"}
function brief(i,from){cur=i;backTo=from||"map";const m=MS[i],t=T[m.t];if(!G||!G.menu)menuWorld();show("brief");$("brk").textContent=`${CH[m.c].n}, ${i+1}-missiya. ${t.ic}`;$("brn").textContent=m.n;$("brt").textContent=m.b;$("brs").innerHTML=[t.tip[i%t.tip.length],"2-yulduz: "+starTxt(m)[0],"3-yulduz: "+starTxt(m)[1],SV.sec[i]?"Bu missiyaning siri topilgan":"Bu yerda bitta sirli quti yashiringan"].slice(0,m.t=="race"?3:4).map(x=>`<li>${x}</li>`).join("");
 $("keys").innerHTML=touchOn?"<span>Chap tayoqcha: yurish. Ekranni suring: qarash.</span>":(m.t=="race"?[["W A S D","haydash"],["P","pauza"]]:[["W A S D","yurish"],["Sichqoncha","qarash, otish"],["O‘ng tugma","mo‘ljal"],["Shift","yugurish"],["C","egilish"],["Bo‘shliq","dumalash"],["G","granata"],["R","o‘qlash"],["1–5","qurol"],["P","pauza"]]).map(k=>`<span><b>${k[0]}</b> ${k[1]}</span>`).join("")}
function start(i){cur=i;audio();if(AC&&AC.state=="suspended")AC.resume();build(i);playing=true;paused=false;Object.assign(inp,{x:0,y:0,run:0,crouch:0,fire:0,aim:0,roll:0,nade:0,reload:0});keys.clear();document.querySelector("[data-k=crouch]").classList.remove("on");show("");say(MS[i].n,2.6);lock()}
function pause(){if(!playing||screen||G.over)return;paused=true;$("sens").value=SV.sens;$("snd").checked=!SV.mute;show("pause");unlock()}
function resume(){paused=false;keys.clear();inp.fire=inp.aim=0;show("");lock()}
function finish(){const w=G.over=="win",m=G.m;playing=false;unlock();show("end");$("endh").textContent=w?(m.id==99?"Bahor keldi!":"Missiya bajarildi"):"Missiya barbod bo‘ldi";$("ends").innerHTML=w?star(G.stars):"";$("endt").textContent=w?(m.id==99?"Bo‘ron tindi. Siz 100 ta missiyani bosib o‘tdingiz. Endi topilmagan sirlar qoldi.":""):G.why+(G.D.help?". Keyingi urinishda joningiz ko‘proq bo‘ladi.":". Yana urinib ko‘ring yoki osonroq rejimni tanlang.");
 const L=[`Rejim: ${G.D.n}`,`Tanga: +${w?G.coins+G.rw:floor(G.coins/2)}`];if(G.kills)L.push(`Yo‘q qilindi: ${G.kills}, boshga: ${G.heads}`);if(G.best>2)L.push(`Eng uzun zarba: ketma-ket ${G.best}`);if(G.found)L.push(DIARY[m.c]);if(w&&G.newGun>0)L.unshift(`Yangi qurol: ${GUNS[G.newGun].n}!`);if(w&&m.t!="race"&&!SV.sec[m.id])L.push("Sirli quti topilmadi. Qayta kirib izlashingiz mumkin.");$("endl").replaceChildren(...L.map(t=>{const e=document.createElement("li");e.textContent=t;return e}));
 const n=m.id+1,b=$("b-next");b.hidden=!w||n>99;if(w&&n<100)b.textContent="Keyingi: "+MS[n].n;$("b-again").className=w?"":"main"}

/* ---------- tugmalar ---------- */
const keys=new Set,cv=$("cv");let locked=false,mx=0,my=0,edge=0,lockAt=0,dragT=null,stickT=null,run2=0;
const lock=()=>{lockAt=performance.now();if(touchOn||!cv.requestPointerLock)return;try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}};
const unlock=()=>{if(document.pointerLockElement)document.exitPointerLock()};
document.addEventListener("pointerlockchange",()=>{const n=document.pointerLockElement==cv;if(locked&&!n&&playing&&!screen&&!G.over){locked=n;pause()}locked=n;edge=0;lockAt=performance.now()});
const live=()=>playing&&!screen&&!G.over;
function look(dx,dy,k=1){if(!live()||P.sled)return;const z=inp.aim?(GUNS[P.gun].zoom?.28:.6):1;yaw-=clamp(dx,-160,160)*.0024*SV.sens*z*k;pitch=clamp(pitch-clamp(dy,-160,160)*.0021*SV.sens*z*k,-.95,.9)}
addEventListener("keydown",e=>{if(e.target.tagName=="INPUT")return;const k=e.code;if(!playing)return;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(k)&&!screen)e.preventDefault();if((k=="KeyP"||k=="Escape")&&!e.repeat){screen=="pause"?k=="KeyP"&&resume():pause();return}if(!live())return;keys.add(k);if(e.repeat)return;if(k=="Space")inp.roll=1;if(k=="KeyC")inp.crouch=inp.crouch?0:1;if(k=="KeyG")inp.nade=1;if(k=="KeyR")inp.reload=1;if(k=="KeyQ")cycle();if(/^Digit[1-5]$/.test(k))setGun(+k[5]-1)});
addEventListener("keyup",e=>keys.delete(e.code));
addEventListener("blur",()=>{keys.clear();if(live())pause()});
document.addEventListener("visibilitychange",()=>document.hidden&&pause());
cv.addEventListener("contextmenu",e=>e.preventDefault());
cv.addEventListener("wheel",e=>{if(live()){e.preventDefault();cycle(e.deltaY>0?1:-1)}},{passive:false});
cv.addEventListener("pointerdown",e=>{if(!live())return;if(e.pointerType=="touch"){setTouch();if(dragT==null)dragT={id:e.pointerId,x:e.clientX,y:e.clientY};lastT=performance.now();return}if(!locked)lock()});
addEventListener("pointerup",e=>{if(e.pointerType=="touch"){if(dragT&&dragT.id==e.pointerId)dragT=null}});
// pointerdown faqat birinchi tugmada keladi, shuning uchun mo'ljal + o'q birga ishlashi uchun mouse hodisalari kerak
let lastT=-9999;const btn=e=>{if(performance.now()-lastT<800)return;inp.fire=e.buttons&1?1:0;inp.aim=e.buttons&2?1:0};
cv.addEventListener("mousedown",e=>{if(live()){e.preventDefault();btn(e)}});addEventListener("mouseup",e=>live()&&btn(e));
addEventListener("pointercancel",e=>{if(dragT&&dragT.id==e.pointerId)dragT=null});
addEventListener("pointermove",e=>{if(e.pointerType=="touch"){if(dragT&&dragT.id==e.pointerId){look(e.clientX-dragT.x,e.clientY-dragT.y,2.1);dragT.x=e.clientX;dragT.y=e.clientY}return}if(performance.now()-lockAt<200||abs(e.movementX)>250||abs(e.movementY)>250)return;look(e.movementX||0,e.movementY||0);edge=locked?0:e.clientX<innerWidth*.06?-1:e.clientX>innerWidth*.94?1:0});
function setTouch(){if(touchOn)return;touchOn=true;document.body.classList.add("t");$("touch").hidden=!live()}
if(matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches)touchOn=true;
const st=$("stick");st.style.pointerEvents="auto";st.style.touchAction="none";
const sm=e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left-60)/50,y=(e.clientY-r.top-60)/50,l=max(1,hypot(x,y));stickT={x:x/l,y:-y/l,f:hypot(x,y)>1.25};st.firstElementChild.style.transform=`translate(${x/l*40}px,${y/l*40}px)`};
st.addEventListener("pointerdown",e=>{st.setPointerCapture(e.pointerId);sm(e)});st.addEventListener("pointermove",e=>stickT&&sm(e));for(const k of["pointerup","pointercancel"])st.addEventListener(k,()=>{stickT=null;st.firstElementChild.style.transform=""});
document.querySelectorAll("#touch button").forEach(b=>{const k=b.dataset.k;b.addEventListener("pointerdown",e=>{e.preventDefault();if(!live())return;b.setPointerCapture(e.pointerId);b._x=e.clientX;b._y=e.clientY;if(k=="crouch"){inp.crouch=inp.crouch?0:1;b.classList.toggle("on",!!inp.crouch)}else if(k=="gun")cycle();else inp[k]=1});b.addEventListener("pointermove",e=>{if(k=="fire"&&inp.fire){look(e.clientX-b._x,e.clientY-b._y,2);b._x=e.clientX;b._y=e.clientY}});for(const n of["pointerup","pointercancel"])b.addEventListener(n,()=>{if(k=="fire")inp.fire=0})});
function readInput(dt){const k=c=>keys.has(c)?1:0;inp.x=(k("KeyD")||k("ArrowRight"))-(k("KeyA")||k("ArrowLeft"));inp.y=(k("KeyW")||k("ArrowUp"))-(k("KeyS")||k("ArrowDown"));inp.run=k("ShiftLeft")||k("ShiftRight");if(stickT){inp.x=stickT.x;inp.y=stickT.y;inp.run=stickT.f}if(edge&&!locked&&!touchOn&&!P.sled)yaw-=edge*dt*2}
$("ui").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;audio();if(b.dataset.d){SV.diff=b.dataset.d;save();if(screen=="brief")brief(cur,backTo);else show(screen);return}if(b.dataset.m)return brief(+b.dataset.m);if(b.dataset.u){const k=b.dataset.u,l=upl(k);if(l<5&&SV.coins>=COST[l]){SV.coins-=COST[l];SV.up[k]=l+1;save();sfx("get");shop()}return}if(b.classList.contains("back"))return show(screen=="brief"?backTo:"home");
 ({"b-play":()=>brief(nextM(),"home"),"b-map":()=>show("map"),"b-shop":()=>show("shop"),"b-sec":()=>show("sec"),"b-go":()=>start(cur),"b-res":resume,"b-re":()=>start(cur),"b-quit":()=>{playing=false;menuWorld();show("map")},"b-next":()=>brief(cur+1),"b-again":()=>start(cur),"b-emap":()=>{menuWorld();show("map")}}[b.id]||(()=>{}))()});
$("bpause").addEventListener("click",pause);
$("sens").addEventListener("input",e=>{SV.sens=+e.target.value;save()});$("snd").addEventListener("change",e=>{SV.mute=!e.target.checked;save();if(!SV.mute)audio()});

/* ---------- ekran ---------- */
const mc=$("map").getContext("2d"),bars={hp:document.querySelector(".hp i"),wm:document.querySelector(".wm i"),b:document.querySelector("#boss i"),h:document.querySelector("#hold i")},set=(e,t)=>{if(e.textContent!=t)e.textContent=t};
function hud(){const g=G,m=g.m,t=T[m.t];set($("oname"),t.ic);set($("otext"),t.tx());$("hold").style.display=g.hold>0?"block":"none";bars.h.style.width=min(100,g.hold*100)+"%";
 bars.hp.style.width=clamp(P.hp/P.mhp*100,0,100)+"%";bars.hp.style.background=P.hp<P.mhp*.3?"#ff4a2e":"";bars.wm.style.width=P.w+"%";bars.wm.style.background=g.burn?"#ff4a2e":g.warm?"#ff8420":"";set($("perk"),[g.perk.dbl>0&&`Kuch x2: ${Math.ceil(g.perk.dbl)}`,g.perk.shield>0&&`Qalqon: ${Math.ceil(g.perk.shield)}`].filter(Boolean).join(", "));
 const G_=GUNS[P.gun];$("gun").style.visibility=P.sled||g.noGun?"hidden":"visible";set($("ammo"),P.rel>0?"O‘qlanmoqda":P.ammo[P.gun]+"/"+G_.mag);set($("gname"),G_.n);set($("nade"),"Granata: "+P.nade);
 $("cross").style.visibility=P.sled?"hidden":"visible";$("cross").className=inp.aim&&G_.zoom&&!P.sled&&!g.noGun?"scope":"";$("hit").style.opacity=g.hitT>0?1:0;
 const tm=t.tm?t.tm():null;set($("timer"),tm==null?"":`${floor(max(0,tm)/60)}:${String(floor(max(0,tm)%60)).padStart(2,"0")}`);$("timer").style.color=tm!=null&&tm<10&&m.t=="race"?"#ff4a2e":"";
 const B=g.boss&&!g.boss.dead?g.boss:null;$("boss").hidden=!B;if(B)bars.b.style.width=max(0,B.hp/B.mhp*100)+"%";
 set($("stealth"),P.hid?"Yashirindingiz":g.stealthy?(g.en.some(e=>e.fight&&!e.dead)?"Sizni ko‘rishdi!":g.en.some(e=>e.aw>.3&&!e.dead)?"Kimdir shubhalanyapti…":"Sezilmadingiz"):g.en.some(e=>e.pd<3.2&&!e.fight&&!e.boss&&!e.dead&&!e.d.fly)?"Jimgina yiqitish mumkin":"");
 set($("combo"),g.comboT>0&&g.comboN>1?"x"+g.comboN:"");set($("toast"),g.toast||"");$("toast").style.opacity=g.msgT>0?1:0;$("frost").style.opacity=clamp((55-P.w)/50,0,1);$("hurt").style.opacity=max(g.hurt*.7,P.hp<P.mhp*.25?.35:0);
 // belgi
 const l=t.tg().filter(Boolean),o=nearest(l),mk=$("mark");mk.hidden=!o||!!g.over;if(o){V.set(o.x,(o.y||gy(o.x,o.z))+(o.d?(o.d.h||2)+1.2:2.4),o.z).project(cam);const W=innerWidth,Hh=innerHeight;let x=V.x,y=V.y,b=V.z>1;if(b){x=-x;y=-1}const k=max(abs(x)/.88,abs(y)/.78);if(k>1||b){x/=k||1;y/=k||1}mk.style.transform=`translate(${(x+1)/2*W}px,${(1-y)/2*Hh}px) translate(-50%,-50%)`;set(mk.lastElementChild,Math.round(dist(P,o))+" m"+(t.mk&&!g.over?" "+t.mk.toLowerCase():""))}
 // xarita
 const S=150,sc=75/46;mc.clearRect(0,0,S,S);mc.save();mc.beginPath();mc.arc(75,75,73,0,7);mc.fillStyle="rgba(8,36,52,.62)";mc.fill();mc.clip();const dot=(x,z,c,r,q)=>{const dx=x-P.x,dz=z-P.z,cy=cos(yaw),sy=sin(yaw);let a=(dx*cy-dz*sy)*sc,b=(dx*sy+dz*cy)*sc;const L=hypot(a,b);if(L>69){if(!q)return;a*=69/L;b*=69/L}mc.fillStyle=c;mc.beginPath();mc.arc(75+a,75+b,r,0,7);mc.fill()};
 for(const o of g.obs)dot(o.x,o.z,"rgba(200,228,240,.35)",max(1.4,o.r*sc));for(const h of g.hides)dot(h.x,h.z,"#4fae92",3);for(const f of g.fires)if(f.on)dot(f.x,f.z,"#ff9a3c",4.5,f==g.fires[0]);for(const p of g.picks)dot(p.x,p.z,p.k=="med"?"#fff":p.k=="coin"?"#f2b81f":"#ffd0a0",2.4);if(g.drop)dot(g.drop.x,g.drop.z,"#7ff6ff",5,1);if(g.secret&&!g.secret.got&&dist(P,g.secret)<30)dot(g.secret.x,g.secret.z,"#7ff6ff",4.5+sin(g.t*6)*1.5);
 for(const e of g.en)if(!e.dead&&(e.fight||e.pd<34||g.stealthy))dot(e.x,e.z,e.k=="gold"?"#f7d154":e.fight?"#ff3a22":"#ffb3a6",e.boss?7:3.6,e.boss);for(const o of l)if(!o.d&&!(m.t=="hide"))dot(o.x,o.z,"#ff5a3c",5,1);mc.fillStyle="#fff";mc.beginPath();mc.moveTo(75,67);mc.lineTo(80,81);mc.lineTo(75,78);mc.lineTo(70,81);mc.fill();mc.restore()}

/* ---------- sikl ---------- */
let last=0,acc=0,slow=0,ql=0;
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
function frame(now){requestAnimationFrame(frame);const dt=min(.1,(now-last)/1000||0);last=now;
 // sekin kompyuterda sifatni o'zi pasaytiradi
 if(dt>.03)slow+=dt;else slow=max(0,slow-dt*.7);if(slow>3&&ql<2){slow=0;ql++;if(ql==1)ren.setPixelRatio(min(devicePixelRatio||1,1));else{sun.castShadow=false;ren.setPixelRatio(.75)}size()}
 if(!paused&&!(screen=="map"||screen=="shop"||screen=="sec")){if(playing)readInput(dt);acc=min(acc+dt,.12);while(acc>=1/60){step(1/60);acc-=1/60}if(playing&&G.over&&G.overT<=0)finish();render(dt);if(playing)hud()}}
initGL();
if(noGL){$("errt").textContent=noGL;show("err")}else{size();addEventListener("resize",size);
 const boot=d=>{show("home");if(d&&d.m!=null&&unlocked(d.m))brief(d.m,"home")};const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({m:playing?cur:null}));h&&h.ready?h.ready(boot):boot(h&&h.data);requestAnimationFrame(frame)}
