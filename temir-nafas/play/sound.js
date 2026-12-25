// Haqiqiy ovozlar (CC0 yozuvlar) va masofaga qarab ovoz
const SB={};let sndP=null;
const SLIST=("g_gun g_gun2 g_ak g_ak2 g_galil g_aug g_gunS g_vss g_uspS g_awm g_snip g_shot g_smg g_mp5 g_p90 g_pist g_pist2 g_tec g_deag boom bolt rel1 rel2 rel3 empty pump swing stab thud clang ins wall wood land st0 st1 st2 st3 st4 st5 sa0 sa1 sa2 sa3 sa4 sa5 hu0 hu1 hu2 hu3 de0 de1 de2 de3 sea0 sea1 bird0 bird1 bird2 gull shell eng").split(" ");
// mp3 boshidagi jimlik kesib tashlanadi
const s0=b=>{const d=b.getChannelData(0),n=min(d.length,4000);for(let i=0;i<n;i++)if(abs(d[i])>.02)return max(0,i-30)/b.sampleRate;return 0};
function sndLoad(){if(sndP||!AC)return;sndP=Promise.all(SLIST.map(k=>fetch("snd/"+k+".mp3").then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n))).then(b=>{b.s0=s0(b);SB[k]=b}).catch(()=>{})))}
function play(k,v=1,rate=1,pan=0,lp=0,at=0){const b=SB[k];if(!AC||!b)return null;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;let n=s;if(lp&&lp<15000){const f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=lp;n.connect(f);n=f}if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);n.connect(p);n=p}n.connect(g).connect(out);s.start(AC.currentTime+at,b.s0||0);s.gg=g;return s}
const pr=(a=.03)=>1+(random()*2-1)*a,pv=(k,n)=>k+floor(random()*n);
// haqiqiy yozuvlar: qurol nomi -> ovoz fayli (ikkita yozuv bo'lsa almashib turadi)
const GV={gun:2,ak:2},gk=k=>GV[k]&&random()<.5?"g_"+k+"2":"g_"+k,GAIN={gunS:.5,vss:.5,uspS:.5,smg:.62,mp5:.62,p90:.6,pist:.66,pist2:.66,tec:.66,awm:.95,shot:.9,deag:.85};
const soft=()=>!!G&&!!G.map&&(G.map=="isl"||G.map=="base")&&!!WD&&P.p.y<WD.ter(P.p.x,P.p.z)+.12;
const RS={step:()=>play(pv(soft()?"sa":"st",6),(G&&(G.v||0)>5?.30:.17),pr(.06)),land:()=>play("land",.55,pr()),boom:()=>play("boom",1,pr(.05)),hurt:()=>{if(random()<.55)play(pv("hu",4),.42,pr(.05));return play("thud",.75,pr(.08))},hit:()=>{play("thud",.22,1.3);return null}};
for(const[k,v]of Object.entries({bolt:.8,pump:.8,rel1:.6,rel2:.7,rel3:.7,empty:.4,swing:.55,stab:.8,clang:.5,ins:.35}))RS[k]=()=>play(k,v,pr());
for(const k of["gun","gunS","ak","galil","aug","awm","vss","snip","shot","smg","mp5","p90","uspS","pist","pist2","tec","deag"])RS[k]=()=>{const q=play(gk(k),.86*(GAIN[k]||.78),pr(.025));if(q&&random()<.7)play("shell",.10,pr(.12),.25,0,.42+random()*.12);return q};
// atrof ovozi: to'lqin, qushlar, chag'alaylar; samolyot va kema dvigateli
let amT=1,amS=.3,ENG=null;
function ambient(dt){if(!AC||SV.mute)return;const on=G&&G.map&&(mode=="play")&&(G.fly&&G.fly.s=="plane"||G.ride);if(on&&!ENG&&SB.eng){ENG=play("eng",.0001,G.ride?.8:1.05,0,G.ride?1400:900);if(ENG){ENG.loop=true;ENG.loopStart=.15;ENG.loopEnd=4.15}}if(ENG){const g=ENG.gg.gain;g.value=damp(g.value,on?.5:0,on?2:1.4,dt);if(!on&&g.value<.01){ENG.stop();ENG=null}}
 if(!G||!G.map||mode!="play"||G.fly&&G.fly.s!="chute")return;const sea=G.map=="town"?0:G.map=="base"?clamp((P.p.z-6)/42,0,1):clamp((hypot(P.p.x,P.p.z)-60)/60,0,1);amS-=dt;if(amS<0){amS=1.7+random()*1.5;if(sea>.02)play(pv("sea",2),.38*sea,pr(.12),random()*1.2-.6)}
 amT-=dt;if(amT<0){amT=4+random()*9;const r=random();if(sea>.25&&r<.5)play("gull",.10,pr(.1),random()*1.6-.8);else if(G.map!="base")play(pv("bird",3),G.map=="town"?.06:.13,pr(.08),random()*1.6-.8)}}
// joydagi ovoz: masofa, tomon, uzoqda bo'g'iq
let vN=0,vT=0;
function snd3(k,p,v=1,far=0){if(!AC||!p)return;const dx=p.x-cam.position.x,dz=p.z-cam.position.z,d=hypot(dx,dz),R=far?9:5,g=v/(1+(d/R)**1.35);if(g<.015)return;if(time-vT>.05){vT=time;vN=0}if(vN++>4)return;const pan=d>.5?clamp((dx*cos(P.yaw)-dz*sin(P.yaw))/d,-1,1)*.8:0,at=min(.4,d/340);const R3=RS3[k],S=S3[k];if(R3&&R3(g,pan,d,at))return;S?S(g,pan,d,at):sfx(k)}
const lpd=d=>max(650,17000/(1+(d/20)**1.25)),RS3={step:(g,p,d,at)=>play(pv(soft()?"sa":"st",6),.85*g,pr(.08),p,lpd(d),at),rel:(g,p,d,at)=>play("rel1",.6*g,pr(),p,lpd(d),at),boom:(g,p,d,at)=>play("boom",1.3*g,pr(.06),p,lpd(d*.6),at),wall:(g,p,d,at)=>play(random()<.8?"wall":"wood",.5*g,pr(.15),p,lpd(d),at),die:(g,p,d,at)=>play(pv("de",4),.5*g,pr(.07),p,lpd(d),at)};
for(const k of["gun","gunS","ak","galil","aug","awm","vss","snip","shot","smg","mp5","p90","uspS","pist","pist2","tec","deag"])RS3["g_"+k]=(g,p,d,at)=>play(gk(k),1.15*g*(GAIN[k]||.78),pr(.04),p,lpd(d),at);
const synth=(f,v,t,f2,ty,at,pan)=>nz(f,v,t,f2,ty,at);
const S3={beep:(g,p,d,at)=>tn(1900,.16*g,.09,1900,"square",at),step:(g,p,d,at)=>nz(280,.16*g,.09,110,"lowpass",at),rel:(g,p,d,at)=>nz(2400,.2*g,.07,1200,"bandpass",at),whiz:g=>nz(3200,.12*g,.12,900,"bandpass"),boom:(g,p,d,at)=>{nz(800,.9*g,1.1,45,"lowpass",at);tn(70,.6*g,.8,26,"sine",at)}};
const GS={aug:[3500,.42,.17],mp5:[4000,.3,.11],p90:[4400,.3,.1],gun:[3600,.42,.16],gunS:[1700,.16,.12],ak:[2900,.5,.2],galil:[3400,.44,.17],awm:[3000,.8,.5],vss:[1500,.14,.14],snip:[3000,.7,.42],shot:[2400,.6,.3],smg:[4200,.32,.11],uspS:[1800,.13,.1],pist:[3800,.36,.13],pist2:[4200,.34,.12],tec:[3900,.34,.12],deag:[2700,.56,.24]};
for(const k in GS){const[f,v,t]=GS[k];S3["g_"+k]=(g,p,d,at)=>{const m=clamp(1-d/120,.12,1);nz(f*m,v*g,t*(1+d/60),180,"lowpass",at);nz(700*m,v*g*.8,t*1.6,70,"lowpass",at)};SFX[k]=()=>{nz(f*1.4,v*1.1,t,300);nz(800,v*1.2,t*1.7,70);tn(150,v*.9,.12,38,"triangle")}}
Object.assign(SFX,{swing:()=>nz(2600,.16,.16,700,"bandpass"),clang:()=>{tn(2300,.12,.16,2100,"triangle");nz(5200,.14,.06,2600,"highpass")},stab:()=>nz(900,.34,.12,200),ins:()=>nz(3000,.06,.2,1500,"bandpass"),bolt:()=>{nz(2400,.16,.06,1400,"bandpass");nz(1900,.18,.07,900,"bandpass",.28)},pump:()=>{nz(1900,.24,.08,900,"bandpass");nz(2300,.24,.07,1100,"bandpass",.2)},rel3:()=>nz(2300,.18,.06,1100,"bandpass")});
Object.assign(SFX,{smg:()=>{nz(5600,.28,.1,700);nz(1000,.3,.15,110);tn(210,.3,.07,60,"triangle")},shot:()=>{nz(3400,.6,.24,300);nz(700,.8,.42,60);tn(110,.6,.2,32,"triangle")},snip:()=>{nz(4600,.6,.2,300);nz(800,.8,.7,60);tn(120,.6,.22,30,"triangle");nz(2200,.08,1.1,250,"bandpass",.08)},pist:()=>{nz(5200,.32,.11,600);nz(1000,.32,.16,100);tn(190,.36,.08,52,"triangle")},chute:()=>{nz(900,.6,.5,140);nz(2400,.2,.7,500,"bandpass",.1)}});
const stepSnd=v=>sfx("step");
