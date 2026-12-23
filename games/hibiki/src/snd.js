/* ===== 3b. 音（録音ではなく、その場で合成） ===== */
let AC=null,out=null,mute=false;try{mute=localStorage.getItem(KEY+'-mute')==='1'}catch{}
/** 音の準備。ブラウザの決まりで、最初に画面を押したあとから鳴る */
function wake(){if(mute&&!bgm)return;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();const c=AC.createDynamicsCompressor();out=AC.createGain();out.gain.value=.5;out.connect(c);c.connect(AC.destination)}if(AC.state!=='running')AC.resume().catch(()=>{})}
for(const e of['pointerup','click','keydown'])addEventListener(e,wake);
const env=(v,d,at,a=.004)=>{const g=AC.createGain(),t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(out);return[g,t]};
/** 金属などの響き。fs=周波数の列 / d=長さ / v=音量 / at=遅れ秒 / to=音程の行き先(倍率) */
const ring=(fs,d,v,at=0,type='sine',to=1)=>fs.forEach((f,i)=>{const[g,t]=env(v/(1+i*.6),d/(1+i*.35),at),o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*to,t+d);o.connect(g);o.start(t);o.stop(t+d)});
let nz=null;
/** 雑音（火・やすり・スプレー）。a→bへ音の明るさが動く */
const hiss=(d,a,b,v,at=0,q=1,type='bandpass')=>{if(!nz){nz=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const x=nz.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}
 const[g,t]=env(v,d,at,.015),s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=nz;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d);s.connect(f);f.connect(g);s.start(t,Math.random()*.5);s.stop(t+d)};
/** 金管っぽい音。息が入るほど明るくなる */
const bone=(f,d,v,at=0,type='sawtooth')=>{const[g,t]=env(v,d,at,.05),p=AC.createBiquadFilter();p.type='lowpass';p.Q.value=1.5;p.frequency.setValueAtTime(f*1.5,t);p.frequency.linearRampToValueAtTime(f*7,t+.09);p.frequency.linearRampToValueAtTime(f*3,t+d);p.connect(g);for(const c of[-4,4]){const o=AC.createOscillator();o.type=type;o.detune.value=c;o.frequency.setValueAtTime(f*.96,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);o.connect(p);o.start(t);o.stop(t+d)}};
const clang=(f,v=.3)=>{ring([f,f*2.76,f*5.4],.5,v);hiss(.05,3500,1500,v)},thud=(v=.6)=>{ring([150],.16,v,0,'sine',.4);hiss(.06,700,300,v*.5)},snip=()=>{hiss(.09,2500,6000,.4);ring([2100,3300],.12,.14,.07)};
/** 試奏で吹く音：Bの長音階（ドイツ音名）を1人1音ずつ */
const SCALE=[233.1,261.6,293.7,311.1,349.2,392,440,466.2];
const SFX={kaku:[()=>thud(.5),()=>hiss(.35,700,1600,.35,0,1),()=>[0,.12].forEach(a=>ring([420],.07,.25,a))],log:[()=>{thud(.8);ring([95],.3,.3,0,'sine',.6)},()=>[0,.15,.3].forEach(a=>hiss(.13,800,1300,.5,a,2)),()=>{thud(.4);ring([300],.08,.25)}],tsuno:[()=>[0,.13,.26].forEach(a=>hiss(.11,900,1500,.5,a,2)),()=>{hiss(.35,600,1100,.45,0,3);ring([170],.3,.12,0,'sawtooth',1.3)},()=>[0,.14].forEach(a=>hiss(.12,2000,3000,.3,a))],mat:[()=>{thud();clang(420,.12)},()=>{clang(760,.2);ring([980,2600],.4,.1,.09)},snip],
 bell:[snip,()=>hiss(.35,5200,3000,.35,0,.7),()=>hiss(.55,250,900,.8,0,.6),()=>clang(620+Math.random()*70,.36),()=>{hiss(.35,1200,4200,.25,0,4);ring([500],.35,.08,0,'triangle',1.7)}],
 slide:[()=>{ring([260],.4,.12,0,'sawtooth',2.2);hiss(.4,900,3000,.2)},()=>ring([1318,1976],.35,.12),()=>{ring([1500],.05,.3);ring([1900],.07,.25,.07)},()=>{thud(.4);ring([1046,2093],.5,.13,.06)}],
 rot:[()=>{hiss(.45,3200,5200,.3,0,3);ring([520],.4,.07,0,'sawtooth',1.4)},()=>hiss(.45,6500,2200,.4,0,.6),()=>[0,.13,.26].forEach(a=>hiss(.11,2200,3400,.28,a,2)),()=>{[0,.07,.14].forEach((a,i)=>ring([1100+i*220],.05,.22,a));ring([1568],.4,.12,.2)}],
 big:[()=>{thud(.5);ring([180],.5,.2,.03,'triangle',1.5)},()=>{thud(.8);ring([240],.45,.2,0,'sawtooth',.45)},()=>{hiss(.6,500,2600,.6,0,.7);ring([90],.5,.25,.05,'sine',2.2)}],
 hole:[()=>hiss(.22,1100,700,.35,0,2),()=>{ring([300],.25,.16,0,'sawtooth',2);ring([1240,2700],.35,.16,.18)},()=>hiss(.3,6500,3000,.4,0,.6)],
 pis:[()=>{ring([190],.4,.16,0,'sawtooth',1.9);hiss(.35,2600,3600,.2)},()=>hiss(.45,6500,2200,.4,0,.6),()=>{hiss(.45,4200,6200,.3,0,3);ring([880],.4,.05,0,'sawtooth',1.1)},()=>{thud(.4);ring([300],.12,.4,.04,'sine',2.6)}],
 wood:[()=>{for(let i=0;i<5;i++)hiss(.04,1800,900,.3,i*.07+Math.random()*.03)},()=>{hiss(.4,500,900,.5,0,3);ring([110],.35,.15,0,'sawtooth',1.3)},()=>[0,.14].forEach(a=>hiss(.13,1500,2600,.3,a)),()=>{hiss(.25,1200,2600,.35,0,3);ring([240],.25,.1,0,'sawtooth',1.6)}],
 key:[()=>{thud(.7);clang(300,.2)},snip,()=>hiss(.45,6500,2200,.4,0,.6),()=>ring([1318,1976,2637],.6,.14)],
 asm:[()=>{clang(900,.18);thud(.3)},()=>hiss(.45,6500,2200,.4,0,.6),()=>hiss(.25,900,4200,.4,0,2)],
 fin:[()=>[0,.12,.24].forEach(a=>hiss(.1,3000,4600,.35,a)),()=>{ring([330],.45,.1,0,'sawtooth',1.8);hiss(.45,2400,5200,.2)},()=>hiss(.4,7500,5000,.35,0,.5,'highpass')],
 asm_cl:[null,()=>[0,.12,.24].forEach(a=>ring([1200],.04,.2,a)),null],asm_sx:[null,()=>[0,.12,.24].forEach(a=>ring([1000],.04,.2,a)),null],
 fin_sx:[()=>[0,.12].forEach(a=>ring([1300],.04,.2,a)),()=>ring([880],.7,.2),()=>bone(311.1,.7,.35,0,'square')],
 shop:[()=>{const k=kindOf(shopKind()),v=KIN.find(q=>q.name===S.s.shop.kin);bone(SCALE[S.s.shop.made%8]*k.oct*(v?.oct||1),k.oct<1?1:.75,k.wave==='triangle'?.6:.4,0,k.wave)},()=>{thud(.5);ring([1700],.05,.2,.05)},()=>{ring([1318],.12,.22,0,'triangle');ring([1976],.5,.22,.09,'triangle')}]};
/** 1手順の音。弟子の作業は小さめに鳴らす */
function play(f,vol=1){if(mute||!AC||AC.state!=='running'||document.hidden)return;out.gain.value=.5*vol;try{f()}catch{}}
/* ===== 3c. 会心の一打（タイミング） ===== */
const SWING=1600,half=()=>.12*done().reduce((a,q)=>a*(q.zone||1),1);let zone=.5,combo=0;
/** 目印の位置0〜1。往復で1.6秒 */
const mark=()=>{const t=performance.now()%SWING/SWING*2;return t<1?t:2-t};
const hitZone=()=>Math.abs(mark()-zone)<=half();
