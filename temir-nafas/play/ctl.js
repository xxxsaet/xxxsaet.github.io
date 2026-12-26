// Boshqaruv: klavishalarni almashtirish (kompyuter) va tugmalar joyi (telefon)
/* ---------- klavishalar ---------- */
// harakat: [nomi, asl tugmasi, bosib turiladimi, izoh]
const ACT={u:["Oldinga","KeyW",1],d:["Orqaga","KeyS",1],l:["Chapga","KeyA",1],r:["O‘ngga","KeyD",1],run:["Yugurish","ShiftLeft",1],jump:["Sakrash","Space"],
 sit:["O‘tirish","ControlLeft",1,"Qisqa bossangiz o‘tirib qoladi, bosib tursangiz qo‘yganda turadi"],slide:["Sirpanish","KeyC",0,"Yugurib turib o‘tirish tugmasi ham sirpantiradi"],ll:["Chapga egilish","KeyQ",1],lr:["O‘ngga egilish","KeyE",1],
 fire:["Otish","Mouse0",1],aim:["Mo‘ljalga olish","Mouse2",1,"Pichoqda og‘ir zarba"],rel:["O‘qlash","KeyR"],nade:["Granata","KeyG"],w1:["Birinchi qurol","Digit1"],w2:["Ikkinchi qurol","Digit2"],w3:["Uchinchi qurol","Digit3"],wn:["Keyingi qurol","WheelDown"],wp:["Oldingi qurol","WheelUp"],
 use:["Yerdan qurol olish","KeyF"],med:["Bog‘lanish","KeyH"],cam:["Kamera","KeyV"],pause:["Pauza","KeyP",0,"Esc ham doim pauza qiladi"]};
const ACG=[["Yurish",["u","d","l","r","run","jump","sit","slide","ll","lr"]],["Jang",["fire","aim","rel","nade","w1","w2","w3","wn","wp"]],["Boshqa",["use","med","cam","pause"]]];
const ARW={ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r"},normK=c=>(c||"").replace(/^(Shift|Control|Alt)Right$/,"$1Left");
const KNM={Space:"Probel",ShiftLeft:"Shift",ControlLeft:"Ctrl",AltLeft:"Alt",Enter:"Enter",NumpadEnter:"Num Enter",Backspace:"Backspace",CapsLock:"Caps Lock",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Mouse0:"Chap tugma",Mouse1:"G‘ildirakni bosish",Mouse2:"O‘ng tugma",Mouse3:"Yon tugma 1",Mouse4:"Yon tugma 2",WheelDown:"G‘ildirak pastga",WheelUp:"G‘ildirak tepaga",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",IntlBackslash:"<",NumpadAdd:"Num +",NumpadSubtract:"Num -",NumpadMultiply:"Num *",NumpadDivide:"Num /",NumpadDecimal:"Num ."};
const keyNm=c=>!c?"Tanlanmagan":KNM[c]||c.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ");
let K={},KM={};
function keyMap(){K={};for(const a in ACT){const c=(SV.kb||{})[a];K[a]=typeof c=="string"?c:ACT[a][1]}KM={};for(const c in ARW)KM[c]=ARW[c];for(const a in K)if(K[a])KM[K[a]]=a;$("use").firstElementChild.textContent=keyNm(K.use)}
// band tugma tanlansa, ikkalasi o'rin almashadi
function keySet(a,c){const o=K[a];if(o==c)return"";const b=Object.keys(K).find(q=>K[q]==c);SV.kb=SV.kb||{};const put=(q,v)=>{if(v===ACT[q][1])delete SV.kb[q];else SV.kb[q]=v};put(a,c);let m=`${ACT[a][0]}: ${keyNm(c)}.`;if(b){const v=/^Wheel/.test(o)&&ACT[b][2]?"":o;put(b,v);m+=v?` ${ACT[b][0]} endi: ${keyNm(v)}.`:` ${ACT[b][0]} tugmasiz qoldi, unga ham tanlang.`}save();keyMap();return m}

/* ---------- bosish va qo'yish ---------- */
const keys={},TG=()=>SV.tg||{};let sitH=0,sitT=0;
function axes(){inp.x=(keys.r||0)-(keys.l||0);inp.y=(keys.u||0)-(keys.d||0);inp.run=!!keys.run;if(!TOUCH&&!TG().lean)inp.lean=(keys.lr||0)-(keys.ll||0)}
function press(a){switch(a){case"u":case"d":case"l":case"r":case"run":keys[a]=1;if(a=="run"&&TG().aim)inp.aim=false;return axes();
 case"ll":case"lr":{keys[a]=1;const d=a=="ll"?-1:1;if(TG().lean)inp.lean=inp.lean==d?0:d;return axes()}
 case"sit":sitT=performance.now();if(G.run){sitH=1;inp.slide=1}else{sitH=G.sit?0:1;inp.sit=1}return;
 case"fire":inp.fire=true;return;case"aim":inp.aim=TG().aim?!inp.aim:true;return;
 case"jump":case"slide":case"nade":case"rel":case"med":case"use":inp[a]=1;return;
 case"cam":return camBtn();case"pause":return pause();
 case"wn":case"wp":if(G.state=="play"&&!G.fly&&!(G.swT>0))nextW(a=="wn"?1:-1);return;
 case"w1":case"w2":case"w3":{const w=G.ws[a[1]-1];w&&G.state=="play"&&!G.fly&&setW(w)}}}
function release(a){if(a in keys)keys[a]=0;if(mode!="play")return;if(a=="fire")inp.fire=false;else if(a=="aim"){if(!TG().aim)inp.aim=false}else if(a=="sit"){if(sitH&&performance.now()-sitT>280&&G.sit)inp.sit=1;sitH=0}else if(ACT[a][2])axes()}
// tugma bosib turilsa: sirpanish yoki sakrashdan keyin yana o'tiradi
function sitStep(){if(sitH&&performance.now()-sitT>280&&!G.sit&&!inp.sit&&!inp.slide&&!inp.jump&&!inp.run&&G.ground&&!(G.slide>0)&&G.state=="play"&&!G.fly)inp.sit=1}
function keyZero(){for(const k in keys)keys[k]=0;sitH=0}

/* ---------- yangi tugma tanlash ---------- */
const KB={a:null,b:null,t:-1e9};
const kbSay=t=>{$("kbm").textContent=t};
function kbStop(t){if(!KB.b)return;KB.b.classList.remove("on");KB.b.textContent=keyNm(K[KB.a]);KB.a=KB.b=null;if(t!=null)kbSay(t)}
function kbGot(c){const a=KB.a;if(/^Wheel/.test(c)&&ACT[a][2])return kbSay("Bosib turiladigan harakatga g‘ildirak to‘g‘ri kelmaydi, boshqa tugma bosing.");
 if(!c||/^(Meta|OS|ContextMenu|Tab$|F\d|Print|Scroll|Pause|Browser|Media|Audio|Launch|Fn|Unidentified)/.test(c))return kbSay("Bu tugmani kompyuterning o‘zi ishlatadi, boshqasini bosing.");
 KB.t=performance.now();const m=keySet(a,c);KB.a=KB.b=null;sfx("rel2");keysUI();kbSay(m);const q=document.querySelector(`#keys [data-a="${a}"]`);q&&q.focus({preventScroll:true})}
function keysUI(){const R=$("keys");R.textContent="";for(const[t,L]of ACG){const s=el("section");s.append(el("h4","",t));for(const a of L){const r=el("div"),n=el("span","",ACT[a][0]),b=el("button",K[a]?"":"no",keyNm(K[a]));if(ACT[a][3])n.append(el("small","",ACT[a][3]));b.dataset.a=a;b.setAttribute("aria-label",ACT[a][0]+": "+keyNm(K[a]));b.onclick=()=>{const w=KB.b==b;kbStop();if(w)return;KB.a=a;KB.b=b;b.classList.add("on");b.textContent="Tugmani bosing";kbSay(ACT[a][0]+" uchun yangi tugmani bosing. Esc bekor qiladi.")};r.append(n,b);s.append(r)}R.append(s)}
 for(const[k,L]of[["aim",["Bosib turganda","Bir bosishda"]],["lean",["Bosib turganda","Bir bosishda"]]]){const b=$("tg-"+k);b.textContent="";L.forEach((t,i)=>{const on=!!TG()[k]==!!i,q=el("button",on?"on":"",t);q.setAttribute("role","radio");q.setAttribute("aria-checked",on);q.onclick=()=>{SV.tg={...TG(),[k]:i};save();sfx("rel2");keysUI()};b.append(q)})}}
$("kb-rs").onclick=()=>{SV.kb={};SV.tg={};save();keyMap();keysUI();sfx("rel2");kbSay("Hamma tugmalar asl holiga qaytdi.")};
const stopEv=e=>{e.preventDefault();e.stopImmediatePropagation()};
addEventListener("keydown",e=>{if(!KB.b)return;stopEv(e);if(e.repeat)return;if(e.code=="Escape")return kbStop("");kbGot(normK(e.code))},true);
addEventListener("mousedown",e=>{if(!KB.b)return;if(e.button==0&&!KB.b.contains(e.target))return kbStop("");stopEv(e);kbGot("Mouse"+e.button)},true);
addEventListener("wheel",e=>{if(!KB.b)return;if(!KB.b.contains(e.target))return kbStop("");stopEv(e);kbGot(e.deltaY>0?"WheelDown":"WheelUp")},{capture:true,passive:false});
addEventListener("click",e=>{if(performance.now()-KB.t<350)stopEv(e)},true);

/* ---------- o'yindagi klaviatura va sichqoncha ---------- */
addEventListener("keydown",e=>{const c=normK(e.code);if(mode!="play"){if(AR.on){if(c=="Escape"||c=="Enter"&&e.target.id!="g-ok"&&!e.target.closest("#s-gun"))arClose();return}if(mode=="pause"&&c==K.pause&&!$("s-pause").hidden){e.preventDefault();resume()}return}
 const a=KM[c];if(a||(e.ctrlKey||e.altKey)&&!/^F\d/.test(c)||c=="Space"||c=="Tab"||c=="AltLeft")e.preventDefault();if(e.repeat)return;if(c=="Escape")pause();else if(a)press(a)});
addEventListener("keyup",e=>{const a=KM[normK(e.code)];if(a)release(a)});
if(!TOUCH){addEventListener("mousedown",e=>{if(mode!="play"||e.target.closest("button"))return;if(e.button==1||e.button>2)e.preventDefault();if(!locked&&!noLock){lock();if(lockable)return}const a=KM["Mouse"+e.button];if(a)press(a)});
 addEventListener("mouseup",e=>{if(e.button>2&&mode=="play")e.preventDefault();const a=KM["Mouse"+e.button];if(a)release(a)});
 addEventListener("mousemove",e=>{if(mode!="play"||!(locked||noLock))return;const k=.0021*SV.sens*lerp(1,.6,G.ads);inp.lx+=clamp(e.movementX,-300,300)*k;inp.ly+=clamp(e.movementY,-300,300)*k});
 // Ctrl bosib turganda Ctrl+W kabi tugmalar o'yinni bexosdan yopmasin
 addEventListener("beforeunload",e=>{if(["play","perk","load"].includes(mode)){e.preventDefault();e.returnValue=""}})}
let whT=0;addEventListener("contextmenu",e=>e.preventDefault());addEventListener("wheel",e=>{if(mode!="play")return;e.preventDefault();const a=KM[e.deltaY>0?"WheelDown":"WheelUp"];if(!a||!e.deltaY||e.timeStamp-whT<90)return;whT=e.timeStamp;press(a)},{passive:false});

/* ---------- telefondagi tugmalar joyi ---------- */
// SV.lay = {l: yonbosh, p: tik: {tugma: [chap/o'ng, x, tepa/past, y, o'lcham, yarim eni, yarim bo'yi]}, o: ko'rinish}
const LYN={stick:"Yurish tayoqchasi","t-fire":"Otish","t-aim":"Mo‘ljal","t-jump":"Sakrash","t-slide":"Sirpanish","t-sit":"O‘tirish","t-ll":"Chapga egilish","t-lr":"O‘ngga egilish","t-nade":"Granata","t-rel":"O‘qlash","t-cam":"Kamera","t-med":"Bog‘lanish","t-use":"Qurol olish"};
const layK=()=>H>W?"p":"l",layM=()=>(SV.lay||{})[layK()]||{};
function layCss(){let s="";const L=SV.lay||{},px=(a,v,z)=>a?`calc(var(--${z})*100 - ${v}px)`:v+"px";for(const o of["l","p"])for(const id in L[o]||{}){if(!LYN[id])continue;const[ax,x,ay,y,k,hw,hh]=L[o][id],R=o=="p"?"html.por":"html:not(.por)",st=id=="stick",i=st?"":"!important",a=(hw*k).toFixed(1),b=(hh*k).toFixed(1);
  s+=`${R} #touch${st?"":":not(.fly)"} #${id}{left:clamp(${a}px,${px(ax,x,"vw")},calc(var(--vw)*100 - ${a}px))${i};bottom:clamp(${b}px,${px(ay,y,"vh")},calc(var(--vh)*100 - ${b}px))${i};right:auto${i};top:auto${i};translate:-50% 50%;scale:${k}}`;
  if(st&&ax)s+=`${R} #touch.fly #t-jump{right:auto;left:70px}`}
 if(L.o&&L.o<1)s+=`#touch button,#touch #stick{opacity:${L.o}}`;$("layc").textContent=s}
const stickZone=x=>{const q=layM().stick;return q&&q[0]?x>W*.58:x<W*.42},stickR=()=>52*((layM().stick||[])[4]||1);
const LE={id:null,g:null,old:""};
const layEl=()=>[...document.querySelectorAll("#touch button,#stick")];
// tugma markazi (o'yin koordinatasida), chapdan va pastdan
function layAt(id){const q=layM()[id],e=$(id);if(q)return{x:q[0]?W-q[1]:q[1],y:q[2]?H-q[3]:q[3],k:q[4],hw:q[5],hh:q[6]};const w=e.offsetWidth/2,h=e.offsetHeight/2;return{x:e.offsetLeft+w,y:H-e.offsetTop-h,k:1,hw:w,hh:h}}
function layPut(id,p){const L=SV.lay=SV.lay||{},o=layK(),a=p.hw*p.k,b=p.hh*p.k,x=clamp(p.x,a,W-a),y=clamp(p.y,b,H-b),r=x>W/2?1:0,t=y>H/2?1:0,n=v=>Math.round(v*10)/10;(L[o]=L[o]||{})[id]=[r,n(r?W-x:x),t,n(t?H-y:y),n(p.k),n(p.hw),n(p.hh)];layCss()}
function layUI(m){const p=LE.id&&layAt(LE.id);$("ly-n").textContent=m||(p?LYN[LE.id]:"Tugmani barmoq bilan suring");$("ly-s").textContent=p?Math.round(p.k*100)+"%":"-";$("ly-m").disabled=!p||p.k<.75;$("ly-p").disabled=!p||p.k>1.55;const o=(SV.lay||{}).o||1;$("ly-o").textContent=Math.round(o*100)+"%";$("ly-om").disabled=o<.35;$("ly-op").disabled=o>.95;layEl().forEach(e=>e.classList.toggle("sel",e.id==LE.id));
 if(p&&!LE.g){const b=$("lyb"),l=b.offsetLeft-b.offsetWidth/2,t=b.offsetTop,y=H-p.y;if(p.x>l-8&&p.x<l+b.offsetWidth+8&&y>t-8&&y<t+b.offsetHeight+8)layBar(W/2,t<H/2-b.offsetHeight/2?1e4:layTop())}}
// sozlash paneli: yuqorisidan ushlab surilsa ham bo'ladi, tanlangan tugmani to'sib qolsa o'zi narigi tomonga o'tadi
function layBar(x,y){const b=$("lyb"),w=b.offsetWidth/2;b.style.left=clamp(x,w,W-w)+"px";b.style.top=clamp(y,8,max(8,H-b.offsetHeight-8))+"px"}
const layTop=()=>H>W?190:8;
// pauza va qurollar paneli ustiga tushsa pastga suriladi, ustma-ust tushsa ogohlantiradi
function layFix(id){const p=layAt(id),a=p.hw*p.k,b=p.hh*p.k;const gh=[...document.querySelectorAll("#s-lay .gh")];for(const g of[...gh,...gh]){const l=g.offsetLeft,t=g.offsetTop,r=l+g.offsetWidth,q=t+g.offsetHeight,T=H-p.y;if(!g.classList.contains("free")&&p.x+a>l&&p.x-a<r&&T+b>t&&T-b<q){p.y=H-q-6-b;layPut(id,p)}}
 const c=layAt(id);for(const e of layEl()){if(e.id==id||e.id=="t-use"||id=="t-use")continue;const o=layAt(e.id);if(hypot(o.x-c.x,o.y-c.y)<(o.hw*o.k+c.hw*c.k)*.8)return`${LYN[id]} va ${LYN[e.id]} ustma-ust tushdi`}return""}
function layOpen(){LE.old=JSON.stringify(SV.lay||{});LE.id=null;LE.sc=$("s-set").scrollTop;LE.hud=$("hud").hidden;$("hud").hidden=true;document.body.classList.add("tch");const t=$("touch");LE.cl=t.className;t.className="edit";LE.md=$("t-med").hidden;LE.us=$("t-use").hidden;LE.tx=$("t-use").textContent;$("t-med").hidden=$("t-use").hidden=false;$("t-use").textContent="Qurol olish";t.hidden=false;show("s-lay");layCss();layUI();layBar(W/2,layTop())}
function layClose(ok){if(!ok)SV.lay=JSON.parse(LE.old);save();layCss();const t=$("touch");t.hidden=true;t.className=LE.cl;$("t-med").hidden=LE.md;$("t-use").hidden=LE.us;$("t-use").textContent=LE.tx;layEl().forEach(e=>e.classList.remove("sel"));$("hud").hidden=LE.hud;LE.g=null;sfx("ui");settings(setFrom);$("s-set").scrollTop=LE.sc}
{const ptr=e=>ROT?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY},t=$("touch"),ed=()=>t.classList.contains("edit");
 t.addEventListener("pointerdown",e=>{if(!ed()||LE.g)return;const b=e.target.closest("#touch button,#stick");if(!b)return;e.preventDefault();const p=layAt(b.id),c=ptr(e);LE.id=b.id;LE.g={i:e.pointerId,dx:p.x-c.x,dy:H-p.y-c.y,p,c,mv:false};try{t.setPointerCapture(e.pointerId)}catch(x){}layUI()});
 t.addEventListener("touchstart",e=>{if(ed())e.preventDefault()},{passive:false});
 t.addEventListener("pointermove",e=>{const g=LE.g;if(!g||g.i!=e.pointerId)return;const c=ptr(e);if(!g.mv&&hypot(c.x-g.c.x,c.y-g.c.y)<5)return;g.mv=true;$("lyb").classList.add("dim");g.p.x=c.x+g.dx;g.p.y=H-(c.y+g.dy);layPut(LE.id,g.p)});
 const up=e=>{const g=LE.g;if(!g||g.i!=e.pointerId)return;LE.g=null;$("lyb").classList.remove("dim");layUI(g.mv?layFix(LE.id):"")};t.addEventListener("pointerup",up);t.addEventListener("pointercancel",up);
 {const h=$("ly-n");let g=null;h.addEventListener("pointerdown",e=>{const c=ptr(e),b=$("lyb");g={i:e.pointerId,x:b.offsetLeft-c.x,y:b.offsetTop-c.y};h.setPointerCapture(e.pointerId)});h.addEventListener("touchstart",e=>e.preventDefault(),{passive:false});h.addEventListener("pointermove",e=>{if(!g||g.i!=e.pointerId)return;const c=ptr(e);layBar(c.x+g.x,c.y+g.y)});for(const k of["pointerup","pointercancel"])h.addEventListener(k,()=>g=null)}
 const sz=d=>()=>{const p=layAt(LE.id);p.k=clamp(Math.round((p.k+d)*10)/10,.7,1.6);layPut(LE.id,p);layUI(layFix(LE.id))},op=d=>()=>{SV.lay=SV.lay||{};SV.lay.o=clamp(Math.round(((SV.lay.o||1)+d)*10)/10,.3,1);layCss();layUI()};
 $("ly-m").onclick=sz(-.1);$("ly-p").onclick=sz(.1);$("ly-om").onclick=op(-.1);$("ly-op").onclick=op(.1);
 $("ly-rs").onclick=()=>{SV.lay=SV.lay||{};delete SV.lay[layK()];delete SV.lay.o;LE.id=null;layCss();layUI("Hammasi asl joyiga qaytdi")};$("ly-ok").onclick=()=>layClose(true);$("ly-no").onclick=()=>layClose(false);$("b-lay").onclick=()=>{sfx("ui");layOpen()}}
keyMap();
document.documentElement.classList.toggle("touch",TOUCH);if(TOUCH)$("kbd").open=false;
