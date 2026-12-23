/* ===== 3c'. BGM（時代ごとのオリジナル曲。その場で演奏する） =====
 * 曲の書き方：bpm=速さ / beats=1小節の拍数 / ch=小節ごとの和音 / mel=旋律 [音の高さ(MIDI番号。0は休み), 拍数] の並び / style=伴奏の型 / g=音量の補正 / v=旋律の音色（1周ごとに交代、nullは伴奏だけ）
 * MIDI番号：60=C, 62=D, 63=Es, 65=F, 67=G, 69=A, 70=B, 72=C */
const m2=s=>s.trim().split(/\s+/).map(q=>{const[a,b]=q.split(':');return[+a,+b]});
const SONGS=[
 {bpm:76,beats:4,style:'tribe',ch:'Am Am Am Am Am Am Am Am',v:['horn','horn',null],mel:m2('57:2 60:1 62:1 64:3 0:1 67:1 64:1 62:1 60:1 57:3 0:1 57:2 60:1 64:1 67:3 0:1 64:1 62:1 60:1 62:1 57:3 0:1')},
 {bpm:92,beats:3,style:'lyre',g:1.5,ch:'Dm C C Dm Dm Am Dm Am Dm G Am C Dm C Dm Dm',v:['pluck','pipe',null],mel:m2('62:1 65:1 69:1 67:2 65:1 64:1 65:1 67:1 62:3 62:1 65:1 69:1 72:2 71:1 69:1 67:1 65:1 69:3 74:2 72:1 71:1 69:1 71:1 72:2 69:1 67:3 69:1 67:1 65:1 64:1 65:1 60:1 62:3 62:2 0:1')},
 {bpm:148,beats:3,style:'dance',ch:'Gm Bb Gm D Gm F D Gm Gm Bb Gm F Gm F D Gm',v:['pipe','brass','pipe',null],mel:m2('67:1.5 69:.5 70:1 74:2 72:1 70:1 69:1 67:1 69:3 67:1.5 69:.5 70:1 72:2 70:1 69:1 67:1 66:1 67:3 74:1.5 74:.5 74:1 77:2 75:1 74:1 72:1 70:1 72:3 70:1.5 72:.5 74:1 72:1 70:1 69:1 67:1 66:1 69:1 67:3')},
 {bpm:104,beats:4,style:'alberti',g:1.9,ch:'Bb Bb Cm Bb Bb F F Bb Bb F Cm Bb Bb Cm F Bb',v:['reed','pipe',null],mel:m2('70:1 74:1 77:1.5 75:.5 74:1 72:1 70:2 72:1 75:1 79:1.5 77:.5 77:1 75:1 74:2 70:1 74:1 77:1.5 82:.5 81:1 79:1 77:2 75:.5 74:.5 72:1 74:.5 72:.5 69:1 70:3 0:1 77:1 77:1 79:1 77:1 75:1 74:1 72:2 75:1 75:1 77:1 75:1 74:1 72:1 70:2 70:1 74:1 77:1 82:1 79:1 75:1 72:2 74:1 70:1 72:1 69:1 70:3 0:1')},
 {bpm:160,beats:3,style:'waltz',ch:'Eb Eb Bb Eb Ab Ab Bb Eb Eb Eb Bb Bb Ab Eb Bb Eb',v:['horn','reed','brass',null],mel:m2('70:2 75:1 79:2 75:1 77:2 74:1 75:3 72:2 75:1 80:2 79:1 77:2 74:1 75:3 82:2 79:1 75:2 79:1 80:2 77:1 74:3 72:1 74:1 75:1 79:2 75:1 77:1 75:1 74:1 75:2 0:1')},
 {bpm:112,beats:4,style:'march',g:1.9,ch:'Bb Bb F F Bb Eb F Bb Eb Bb Cm Bb Bb Eb F Bb',v:['brass','reed','brass',null],mel:m2('74:1.5 74:.5 77:1 74:1 70:2 65:1 70:1 72:1.5 72:.5 75:1 72:1 69:2 0:1 65:1 74:1.5 75:.5 77:1 82:1 79:2 75:2 74:1 77:1 72:1 69:1 70:3 0:1 79:1.5 79:.5 82:1 79:1 77:2 74:2 75:1.5 75:.5 79:1 75:1 74:2 0:2 74:1 75:1 76:1 77:1 79:1 82:1 77:2 75:1 74:1 72:1 69:1 70:3 0:1')}];
const ROOT={C:48,Cm:48,D:50,Dm:50,Eb:51,F:53,G:55,Gm:55,Ab:56,Am:57,Bb:58},hz=m=>440*2**((m-69)/12);
let bgm=true,band=null,song=-1,bar=0,lap=0,nextT=0;try{bgm=localStorage.getItem(KEY+'-bgm')!=='0'}catch{}
/** 1音鳴らす。t=時刻 / d=長さ / v=音量 / k=音色 */
function tone(m,t,d,v,k){const g=AC.createGain(),soft=/pipe|horn|brass|reed/.test(k),a=k==='horn'?.07:soft?.035:.006;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(soft){g.gain.setValueAtTime(v,t+Math.max(a,d*.6));g.gain.linearRampToValueAtTime(.0001,t+d)}else g.gain.exponentialRampToValueAtTime(.0001,t+d);
 let to=g;if(k==='brass'||k==='reed'||k==='bass'){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(hz(m)*(k==='brass'?3.2:k==='bass'?3:4),t);f.connect(g);to=f}g.connect(band);
 for(const[ty,r,w]of({pipe:[['sine',1,1],['triangle',2,.12]],horn:[['triangle',1,.9],['sine',2,.3]],brass:[['sawtooth',1,.5],['sawtooth',1.003,.4]],reed:[['square',1,.45]],pluck:[['triangle',1,1],['sine',2,.3]],bass:[['triangle',1,1],['sawtooth',1,.25]]})[k]){const o=AC.createOscillator(),q=AC.createGain();o.type=ty;o.frequency.value=hz(m)*r;q.gain.value=w;o.connect(q);q.connect(to);o.start(t);o.stop(t+d+.05)}}
/** 太鼓。lo=高さ */
function drum(t,v,lo=80){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(lo*1.8,t);o.frequency.exponentialRampToValueAtTime(lo*.7,t+.16);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g);g.connect(band);o.start(t);o.stop(t+.26)}
/** 1小節ぶんの伴奏 */
const ACCOMP={
 tribe:(c,t,b)=>{drum(t,.5,62);drum(t+b*1.5,.28,95);drum(t+b*2,.42,62);drum(t+b*3.5,.24,95);tone(c[0]-12,t,b*4,.16,'horn')},
 lyre:(c,t,b)=>{[0,1,2,1,2,1].forEach((i,n)=>tone(c[i]+(n===3?12:0),t+b*n/2,b*1.4,.17,'pluck'));tone(c[0]-12,t,b*3,.2,'bass')},
 dance:(c,t,b)=>{drum(t,.4,78);drum(t+b*1.5,.2,120);drum(t+b*2,.28,100);tone(c[0]-12,t,b*2.8,.22,'bass');tone(c[2],t,b*2.6,.08,'pipe');[1,2].forEach(i=>tone(c[i]+12,t+b*i,b*.7,.08,'pluck'))},
 alberti:(c,t,b)=>{for(let n=0;n<8;n++)tone(c[[0,2,1,2][n%4]],t+b*n/2,b*.8,.15,'pluck');tone(c[0]-12,t,b*2,.18,'bass');tone(c[0]-12,t+b*2,b*2,.13,'bass')},
 waltz:(c,t,b)=>{tone(c[0]-12,t,b*1.1,.34,'bass');[1,2].forEach(i=>{tone(c[1]+(c[1]<60?12:0),t+b*i,b*.5,.09,'horn');tone(c[2],t+b*i,b*.5,.09,'horn')})},
 march:(c,t,b)=>{[0,2].forEach((i,n)=>{tone(c[n?2:0]-(n?24:12),t+b*i,b*.8,.36,'bass');drum(t+b*i,.34,64)});[1,3].forEach(i=>{for(const q of c)tone(q,t+b*i,b*.35,.055,'brass');drum(t+b*i,.12,190)});tone(c[1]-(c[1]>60?12:0),t,b*3.6,.05,'brass')}};
/** 少し先の小節まで予約していく（画面が重くても音が途切れないように） */
function conduct(){if(!bgm||!AC||AC.state!=='running'||document.hidden){nextT=0;return}
 if(!band){band=AC.createGain();const c=AC.createDynamicsCompressor();band.connect(c);c.connect(AC.destination)}
 if(song!==S.era){if(song>=0){band.gain.cancelScheduledValues(AC.currentTime);band.gain.setValueAtTime(.0001,AC.currentTime);nextT=AC.currentTime+1.2}song=S.era;bar=0;lap=0}
 band.gain.setTargetAtTime(.34*(SONGS[song].g||1),Math.max(AC.currentTime,nextT-.1),.3);if(nextT<AC.currentTime)nextT=AC.currentTime+.15;
 const s=SONGS[song],b=60/s.bpm,ch=s.ch.split(' ');while(nextT<AC.currentTime+.9){const n=ch[bar],r=ROOT[n]-(ROOT[n]>55?12:0),c=[r,r+(/m$/.test(n)?3:4),r+7];ACCOMP[s.style](c,nextT,b);
  const v=s.v[lap%s.v.length];if(v){let p=0;for(const[m,d]of s.mel){if(p>=bar*s.beats&&p<(bar+1)*s.beats&&m)tone(m,nextT+(p-bar*s.beats)*b,d*b*.94,{pipe:.24,horn:.27,brass:.12,reed:.12,pluck:.3}[v],v);p+=d}}
  nextT+=b*s.beats;if(++bar>=ch.length){bar=0;lap++}}}
setInterval(conduct,200);document.addEventListener('visibilitychange',()=>{if(document.hidden&&band)band.gain.setTargetAtTime(.0001,AC.currentTime,.05)});
