/* ===== 4. 職人：腕と体を道具の動きに合わせて動かす ===== */
const still=matchMedia('(prefers-reduced-motion:reduce)');
const PAR={water:['#9fe3ea','#d9f7f9','#5cc3cf'],spark:['#fff1b0','#ffb02e','#fff'],smoke:['#e8d9c5','#cbb9a5'],dust:['#e0c08a','#b98b5c'],drop:['#ffe9a0','#f6c22e'],shine:['#fff','#cdf3f0'],note:['#ffe08a','#fff'],coin:['#ffd23b','#ffe98a']};
const G=h=>{const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=h;return e};
/** 手袋のない道具で手を置く場所 [x,y,固定なら1]。手袋つきの道具は絵から自動で読み取る */
const HOLD={log1:[[484,80],[300,150,1]],mat2:[[495,165],[495,205]],tsuno0:[[330,62],[400,150,1]],tsuno1:[[200,22],[380,150,1]],
 bell0:[[592,80],[592,116]],bell1:[[400,34],[300,130,1]],bell2:[[300,60],[500,60]],bell3:[[600,70],[300,122,1]],bell4:[[450,44],[350,110,1]],
 slide0:[[400,104],[250,160,1]],slide1:[[340,222],[520,170,1]],slide2:[[400,70],[320,150,1]],asm1:[[400,30],[290,150,1]],asm_cl1:[[400,60],[290,150,1]],asm_cl2:[[580,190],[290,150,1]],asm_sx1:[[400,60],[290,150,1]],asm_sx2:[[580,190],[290,150,1]],fin_sx0:[[400,50],[290,150,1]],fin_sx1:[[350,66],[450,66]],fin_sx2:[[290,150,1],[500,150,1]],
 fin1:[[470,72],[300,130,1]],fin2:[[590,64],[300,130,1]],shop0:[[215,170,1],[340,170,1]],rot0:[[470,72],[290,150,1]],rot1:[[400,28],[290,150,1]],rot3:[[400,50],[290,150,1]],
 pis0:[[400,20],[290,120,1]],pis1:[[400,28],[290,120,1]],pis2:[[470,72],[290,110,1]],wood0:[[270,150,1],[540,150,1]],wood1:[[140,143],[270,160,1]],wood3:[[400,20],[290,130,1]],
 key0:[[340,30],[470,30]],key1:[[512,172],[512,208]],key2:[[400,28],[290,190,1]],big1:[[330,24],[470,24]],big2:[[140,66],[300,95,1]],hole2:[[400,28],[290,120,1]]};
const PIVOT={hit:[620,75],burn:[400,150],spin:[470,72]};
/** 振りかぶり(-1)→打つ(+1)→戻る(0) */
const swing=u=>u<.45?-Math.sin(u/.45*Math.PI/2):u<.6?-1+(u-.45)/.15*2:Math.cos((u-.6)/.4*Math.PI/2);
/** 道具の動き。u=1回の動作の進み0〜1 → {x,y,r,s} */
const MOTION={hit:u=>({r:swing(u)<0?-swing(u)*40:-swing(u)*14}),drop:u=>({y:swing(u)<0?swing(u)*62:swing(u)*14}),press:u=>({y:swing(u)<0?swing(u)*34:swing(u)*16}),lift:u=>({y:-swing(u)*36}),
 cut:u=>({x:-swing(u)*46}),run:u=>({x:Math.sin(u*Math.PI*2)*115}),pull:u=>({x:swing(u)*58}),rub:u=>({x:Math.sin(u*Math.PI*4)*54}),slidey:u=>({x:Math.sin(u*Math.PI*2)*58}),spin:u=>({r:u*360,y:Math.sin(u*Math.PI*2)*7}),burn:u=>({s:1+Math.sin(u*Math.PI*4)*.13}),give:u=>({x:u<.3?0:Math.sin((u-.3)/.7*Math.PI)*170})};
const SKIN=['#f3c9a0','#e8b68a','#c98f62','#f6d5b3'],HAIR=['#2b1710','#6b3b1c','#3a2a3f','#8a5a2a'];
/** 時代ごとの服の色と、頭にかぶるもの（頭の中心が0,0・半径58） */
const WEAR=[
 {c:'#8a5a35',hat:`<path d="M-60-18q60-26 120 0v14q-60-24-120 0z" fill="#c9a26b"/><path d="M36-26q8-50 34-58 2 38-20 62z" fill="#a82c12"/>`},
 {c:'#efe4cf',hat:`<path d="M-60-20q60-26 120 0v10q-60-24-120 0z" fill="#8a5a35"/>`+[-46,-26,26,46].map(x=>`<ellipse cx="${x}" cy="${-30-(46-Math.abs(x))*.35}" rx="11" ry="6" fill="#6f9a3a" transform="rotate(${x} ${x} -30)"/>`).join('')},
 {c:'#a82c12',hat:`<path d="M-66-22q-8-62 66-60 88 0 74 44-2 20-26 8-60-22-114 8z" fill="#a82c12"/><path d="M-62-24q60-24 122 0v12q-60-22-122 0z" fill="#7a1d0b"/>`},
 {c:'#3b5f7d',hat:`<path d="M-86-26q86-54 172 0-24-4-46-10-6-40-40-40t-40 40q-22 6-46 10z" fill="#2b1710"/><path d="M-60-28q60-24 120 0" stroke="#e8b430" stroke-width="5" fill="none"/>`},
 {c:'#5f6f52',hat:`<path d="M-62-20q0-52 60-52t64 46l24 10q-70-18-148-4z" fill="#6b6459"/><path d="M-60-20q60-22 146 2l-4 9q-70-20-142 0z" fill="#4c463d"/>`},
 {c:'#123f5a',hat:`<path d="M-62-18q0-54 62-54t62 54q-60-22-124 0z" fill="#3a2a22"/><path d="M-60-24q60-22 120 0v11q-60-22-120 0z" fill="#8a5a35"/>`+[-23,23].map(x=>`<circle cx="${x}" cy="-36" r="17" fill="#e8b430"/><circle cx="${x}" cy="-36" r="11" fill="#9fe3ea"/>`).join('')}];
/** 頭。mood: work見つめる / joyうれしい / waitひま */
const face=(mood,h,sk,bun,hat)=>`${bun?`<circle cx="52" cy="6" r="24" fill="${h}"/>`:''}<circle r="58" fill="${sk}"/><path d="M-60 6q-6-66 60-66t60 66q-14-30-34-34-40 10-66-2-14 10-20 36z" fill="${h}"/>`
 +(mood==='joy'?`<path d="M-32 12q10-14 20 0M12 12q10-14 20 0" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-15 24h30q-2 20-15 20t-15-20z" fill="#7a1d0b"/>`
  :mood==='wait'?`<path d="M-32 12h18M14 12h18M-7 32h14" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`
  :`<g class="eye"><ellipse cx="-21" cy="14" rx="7" ry="9" fill="${K}"/><ellipse cx="21" cy="14" rx="7" ry="9" fill="${K}"/><circle cx="-19" cy="11" r="2.6" fill="#fff"/><circle cx="23" cy="11" r="2.6" fill="#fff"/></g><path d="M-32-4l20 5M32-4l-20 5" stroke="${h}" stroke-width="6" stroke-linecap="round"/><path d="M-8 34q8 5 16 0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`)
 +`<circle cx="-38" cy="28" r="9" fill="#e8785a" opacity=".45"/><circle cx="38" cy="28" r="9" fill="#e8785a" opacity=".45"/>`+hat;
const torso=(c,own)=>`<path d="M-98 330Q-104 60-62 6q62-34 124 0 42 54 36 324z" fill="${c}"/><path d="M-54 330V74q54 22 108 0v256z" fill="#f0dcae"/><path d="M-54 80L-44 0M54 80L44 0" stroke="#f0dcae" stroke-width="13"/>`+(own?`<path d="M-46-4q46 34 92 0l-6 24q-40 22-80 0z" fill="#a82c12"/>`:'');
/** 奥で手伝う弟子（小さめ） */
const mate=(x,i,cls)=>`<g transform="translate(${x} 60) scale(.72)"><g class="${cls}" style="animation-delay:${-i*.17}s">${torso(coat[i%4],0)}<g transform="translate(0 -62)">${face('work',HAIR[(i+1)%4],SKIN[(i+1)%4],i%2,WEAR[S.era].hat)}</g></g></g>`;
/** できた物を運ぶ弟子 */
const porter=i=>`<g class="walk" style="animation-delay:${-i*4.3}s"><g transform="translate(0 40) scale(.62)"><g class="step">${torso(coat[(i+2)%4],0)}<g transform="translate(0 -62)">${face('joy',HAIR[(i+2)%4],SKIN[(i+2)%4],i%2===0,WEAR[S.era].hat)}</g><path d="M-70 40Q-30 90 10 70M70 40Q50 90 10 70" stroke="${coat[(i+2)%4]}" stroke-width="30" fill="none" stroke-linecap="round"/>${S.era?`<g transform="translate(-270 -90) scale(.75)">${horn(3,60,B,L)}</g>`:`<g transform="translate(-10 40)">${tusk(0,0,1)}</g>`}</g></g></g>`;
const crew=lv=>[1,3,6,10].filter(n=>lv>=n).length;
const gear=(x,y,r)=>`<g class="gr" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c98a50" stroke-width="${r*.5}"/><circle cx="${x}" cy="${y}" r="${r*1.3}" fill="none" stroke="#c98a50" stroke-width="${r*.3}" stroke-dasharray="${r*.51} ${r*.51}"/></g>`;
/* ===== 5. 作業場の描画 ===== */
const WALL=['#e9a35c','#d9c7a3','#54463b','#7d5a33','#7c3a22','#4f3346'],BACK=['#7a5a34','#a08a63','#3b3029','#5a3e20','#54230f','#33202c'];
$('scene').innerHTML=`<g id="room"></g><clipPath id="lc"><rect x="-900" y="-1300" width="2600" height="1046"/></clipPath><g clip-path="url(#lc)"><g id="loft"></g></g><g id="stage"><g id="mates"></g><g id="man"><g id="torso"></g><g id="head"></g></g><rect x="-900" y="222" width="2600" height="400" fill="#5a2a18"/><rect x="-900" y="222" width="2600" height="9" fill="#a55a35"/><g id="piece"></g><path id="a0" fill="none" stroke-width="36" stroke-linecap="round"/><path id="a1" fill="none" stroke-width="36" stroke-linecap="round"/><g id="tool"></g><g id="mitts"></g><g id="wait"></g></g><g id="gauge"><rect x="172" y="246" width="456" height="26" rx="13" fill="${K}"/><rect x="180" y="253" width="440" height="12" rx="6" fill="#8a5a3c"/><rect id="zn" y="249" height="20" rx="7"/><g id="mk"><path d="M-8 240h16v38h-16z" fill="#fff" stroke="${K}" stroke-width="4"/></g></g><g id="fx"></g>`;
/** 画面の形に合わせて見える範囲を決める：作業台と職人の頭が必ず入る */
const fit=()=>{const b=$('view').getBoundingClientRect();if(!b.width||!b.height)return;const k=Math.min(b.width/560,b.height/520),w=b.width/k,h=b.height/k;$('scene').setAttribute('viewBox',`${400-w/2} ${318-h} ${w} ${h}`);$('loft').style.display=h>800?'':'none'};
let tall=false;
const ro=new ResizeObserver(fit);ro.observe($('view'));fit();
let cur=null,next=null,swapAt=0,swingAt=-1e9,joyAt=0,mood='',roomKey='',seen=null,lastFx=0,beat=0;
const manX=()=>tab==='shop'?265:400;
const holds=(tool,key)=>{const g=[...tool.matchAll(/translate\((-?[\d.]+) (-?[\d.]+)\)"><path d="M-16-70/g)].map(m=>[+m[1],+m[2]-58,0,1]);const h=HOLD[key]||[];return[...g,...h].sort((a,b)=>a[0]-b[0]).slice(0,2)};
/** 道具を持ちかえる */
function setTool(id,k){const m=moveOf(id,k),g=gOf(id),b=g.base||id,alt=b+'_'+twin(g.kind)+k;let h=holds(m[0],HOLD[alt]?alt:b+k);if(h.length<2)h=[[manX()-125,170,1],...h].sort((a,b)=>a[0]-b[0]);cur={id,k,mv:m[1],h,m};$('tool').innerHTML=m[0];
 $('mitts').innerHTML=h.map((q,i)=>q[3]?'':`<g id="m${i}"><circle r="21" fill="#fff6dc"/><path d="M-8 3v11M4 4v11" stroke="#c9b58a" stroke-width="3"/></g>`).join('')}
function dress(g,x,w){const own=!x.lv,i=STAGES.indexOf(g),md=w?'wait':performance.now()<joyAt?'joy':'work',key=[tab,own,md,S.era].join();if(key===mood)return;mood=key;const c=own?'#0d6e73':WEAR[S.era].c;
 $('torso').innerHTML=torso(c,own);$('head').innerHTML=face(md,own?HAIR[0]:HAIR[i%4],own?SKIN[0]:SKIN[i%4],!own&&i%2,WEAR[S.era].hat);for(const a of['a0','a1'])$(a).setAttribute('stroke',c)}
/** 部屋と、奥の弟子たち */
function backdrop(lv){const e=S.era,key=[e,lv,tab==='shop'].join();if(key===roomKey)return;roomKey=key;const c=crew(lv);
 $('room').innerHTML=`<rect x="-900" y="-1200" width="2600" height="1500" fill="${WALL[e]}"/>`+[-1280,0,1280].map(d=>`<g transform="translate(${-240+d} -262) scale(1.6)" opacity="${d?.6:.85}">${ROOM[e]()}</g>`).join('')+`<rect x="-900" y="93" width="2600" height="140" fill="${BACK[e]}"/><rect x="-900" y="93" width="2600" height="9" fill="#ffffff22"/>`+(e>3&&lv>=5?gear(140,-150,44):'')+(e>3&&lv>=10?gear(672,-170,50):'');
 $('mates').innerHTML=(c>0?porter(0):'')+(c>3?porter(1):'')+(tab==='shop'?'':(c>1?mate(172,0,'help'):'')+(c>2?mate(630,1,'help'):''))}
/** 縦長の画面で見える2階：ほかの工程の職人たち。押すとその工程へ移る */
let loftKey='';
function loft(){const a=live(),i=a.findIndex(g=>g.id===tab),o=a.length>3?[1,2,3].map(d=>a[(i+d)%a.length]):a.filter(g=>g.id!==tab),key=S.era+o.map(g=>g.id+S.s[g.id].lv+(idle(g,S.s[g.id])?'w':'')).join();if(key===loftKey)return;loftKey=key;
 $('loft').innerHTML=`<rect x="-900" y="-278" width="2600" height="24" fill="#5a2a18"/><rect x="-900" y="-278" width="2600" height="6" fill="#a55a35"/>`+o.map((g,n)=>{const x=o.length>2?[212,400,588][n]:[270,530][n],q=S.s[g.id],w=idle(g,q),j=STAGES.indexOf(g);
  return`<g data-go="${g.id}"><rect x="${x-90}" y="-480" width="180" height="200" fill="#fff" opacity="0"/>`+(q.lv?`<g transform="translate(${x} -366) scale(.6)"><g class="${w?'':'help'}" style="animation-delay:${-n*.13}s">${torso(WEAR[S.era].c,0)}<g transform="translate(0 -62)">${face(w?'wait':'work',HAIR[j%4],SKIN[j%4],j%2,WEAR[S.era].hat)}</g></g></g>`:'')
   +rc(x-84,-322,168,46,'#8a4a2a',6)+rc(x-84,-322,168,8,'#c98a50',4)+`<text x="${x}" y="-288" text-anchor="middle" font-size="${Math.min(22,156/(g.tab.length+(q.lv?0:4)))}" font-weight="900" fill="#fff6dc">${g.tab}${q.lv?'':'（空き）'}</text>`+(q.lv&&!w?`<g transform="translate(${x-44} -352) scale(.17)"><g class="ham">${rc(0,0,34,240,'#c98a50',10)+rc(-60,-60,154,96,'#e6b27a',14)}<circle cx="17" cy="210" r="66" fill="#fff6dc"/></g></g>`:'')+'</g>'}).join('')}
/** 毎フレーム：道具・腕・体・目印を動かす */
function frame(now){requestAnimationFrame(frame);const g=STAGES.find(z=>z.id===tab);if(!g||view==='map'||!$('sheet').hidden)return;const x=S.s[tab],w=idle(g,x);
 if(next&&now>swapAt&&(cur?.id!==next[0]||cur.k!==next[1]))setTool(...next);
 const auto=x.lv>0&&!w,since=now-swingAt;let u=0,m={},live_=false;
 if(since<520){u=.3+since/520*.7;live_=true}else if(auto){const p=1700;u=now%p/p;live_=true;if(Math.floor(now/p)!==beat){beat=Math.floor(now/p);if(cur)puff(cur.m[2],cur.m[3],3)}}
 if(cur&&!still.matches)m=live_?MOTION[cur.mv](u):{y:Math.sin(now/700)*5-6};
 const X=m.x||0,Yy=m.y||0,r=m.r||0,[px,py]=PIVOT[cur?.mv]||[400,130],rad=r*Math.PI/180;
 $('tool').setAttribute('transform',`translate(${X} ${Yy}) rotate(${r} ${px} ${py})`+(m.s?` translate(${px} ${py}) scale(${m.s}) translate(${-px} ${-py})`:''));$('tool').style.display=$('mitts').style.display=w?'none':'';
 const cx=manX(),lean=X*.09,dip=cur?.mv==='hit'?-r*.28:Yy*.22,br=Math.sin(now/600)*3;
 $('man').setAttribute('transform',`translate(${cx+lean} ${dip+br+6})`);$('head').setAttribute('transform',`translate(${lean*.9} ${-66+dip*.5}) rotate(${lean*.8+(w?-7+Math.sin(now/900)*4:0)})`);
 const eye=$('head').querySelector('.eye');if(eye)eye.setAttribute('transform',now%3600<130?'translate(0 13) scale(1 .12)':'');
 (cur?.h||[]).forEach((q,i)=>{const sx=cx+lean+(i?70:-70),sy=26+dip;let hx=q[0],hy=q[1];
  if(w){hx=cx+(i?96:-96);hy=214}else if(!q[2]){if(r&&cur.mv==='hit'){const a=hx-px,b=hy-py;hx=px+a*Math.cos(rad)-b*Math.sin(rad);hy=py+a*Math.sin(rad)+b*Math.cos(rad)}hx+=X;hy+=Yy}
  const d=Math.hypot(hx-sx,hy-sy),out=Math.max(14,95-d*.32)*(i?1:-1);$('a'+i).setAttribute('d',`M${sx} ${sy}Q${(sx+hx)/2+out} ${(sy+hy)/2+34} ${hx} ${hy}`);$('m'+i)?.setAttribute('transform',`translate(${hx} ${hy})`)});
 $('mk').setAttribute('transform',`translate(${180+440*mark()} 0)`);$('zn').setAttribute('width',880*half());$('zn').setAttribute('x',180+440*(zone-half()));$('zn').setAttribute('fill',hitZone()?'#fff':L)}
/** 粒を飛ばす */
function puff([x,y],kind,n){if(still.matches||$('fx').children.length>70)return;for(let i=0;i<n;i++){const c=PAR[kind][i%PAR[kind].length],r=4+Math.random()*7,a=Math.random()*Math.PI*2,d=55+Math.random()*120,up=kind==='smoke'||kind==='note';
 const e=G(kind==='note'?`<text x="${x}" y="${y}" font-size="46" fill="${c}">${i%2?'♪':'♫'}</text>`:kind==='coin'?`<circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="${D}" stroke-width="4"/>`:kind==='spark'?`<rect x="${x-2.5}" y="${y-r}" width="5" height="${r*2.6}" rx="2" fill="${c}" transform="rotate(${a*57+90} ${x} ${y})"/>`:`<circle cx="${x}" cy="${y}" r="${up?r*2:r}" fill="${c}"/>`);$('fx').append(e);
 e.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.7-(up?80:30)}px)`,opacity:.9,offset:.6},{transform:`translate(${Math.cos(a)*d*1.3}px,${Math.sin(a)*d*.7+(up?-140:50)}px)`,opacity:0}],{duration:450+Math.random()*350,easing:'ease-out'}).onfinish=()=>e.remove()}}
const text=(t,x,y,size,c,ms)=>{const e=G(`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" stroke="${K}" stroke-width="${size*.22}" paint-order="stroke" stroke-linejoin="round" style="font-family:'Dela Gothic One',sans-serif">${t}</text>`);e.style.transformOrigin=`${x}px ${y}px`;$('fx').append(e);
 e.animate(still.matches?[{opacity:1},{opacity:0}]:[{transform:'scale(.5)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.2},{transform:'scale(1)',opacity:1,offset:.65},{transform:'translateY(-26px)',opacity:0}],{duration:ms}).onfinish=()=>e.remove()};
const shout=(t,c)=>text(t,400,-6,Math.min(64,520/t.length),c,1000);
/** 1手順の演出 */
function burst(id,k,fin,mine){if(tab!==id)return;const m=moveOf(id,k);setTool(id,k);swapAt=performance.now()+(mine?430:300);if(mine)swingAt=performance.now();
 puff(m[2],m[3],still.matches?0:mine?14:6);if(mine||fin)text(m[4],k%2?232:568,-70+(k%3)*22,Math.min(46,210/m[4].length),'#fff6dc',700);
 if(!still.matches){$('piece').animate([{transform:'scale(1.06,.9)'},{transform:'scale(.97,1.05)'},{transform:'none'}],{duration:220});if(mine&&/hit|drop/.test(m[1]))$('stage').animate([{transform:'translateY(7px)'},{transform:'translateY(-3px)'},{transform:'none'}],{duration:170})}
 if(fin){const e=G(pieceOf(id,k+1));$('fx').append(e);e.animate([{transform:'none',opacity:1},{transform:'translateY(-22px)',opacity:1,offset:.45},{transform:'translateY(-150px)',opacity:0}],{duration:1000}).onfinish=()=>e.remove();if(mine)joyAt=performance.now()+800;fly(id)}}
/** 前に札を出してからできた数 */
let flown={};const count=id=>{const m=S.s[id].made,n=Math.max(STAGES.find(g=>g.id===id).out||1,m-(flown[id]??m));flown[id]=m;return n.toLocaleString()};
/** 札が次の工程（お店は所持金）へ飛ぶ */
function fly(id){const i=STAGES.findIndex(g=>g.id===id),to=id==='shop'?$('money'):$('t-'+edges(id)[0]);if(!to||still.matches)return;const a=$('view').getBoundingClientRect(),b=to.getBoundingClientRect(),e=document.createElement('div');
 e.className='chip';e.textContent=id==='shop'?'+'+yen(S.pay||price()):`${STAGES[i].item} +${count(id)}`;document.body.append(e);
 const x=a.left+a.width/2-e.offsetWidth/2,y=a.top+a.height*.55,tx=Math.max(4,Math.min(innerWidth-60,b.left+b.width/2-e.offsetWidth/2));
 e.animate([{transform:`translate(${x}px,${y}px) scale(.6)`,opacity:0},{transform:`translate(${x}px,${y-14}px) scale(1.15)`,opacity:1,offset:.3},{transform:`translate(${tx}px,${b.top}px) scale(.6)`,opacity:.7}],{duration:1000,easing:'ease-in-out'}).onfinish=()=>e.remove()}
/** 部品の絵を更新し、手順が進んでいたら演出を出す */
function paint(g,x,at,w,total){const n=g.steps.length,key=[tab,at,!!w,total,tab==='shop'?shopKind():'',S.era].join();if(seen?.key===key)return;const old=seen?.total,moved=seen&&seen.tab===tab&&total>old;
 $('piece').innerHTML=pieceOf(tab,at);$('piece').style.opacity=w?.15:1;$('gauge').style.display=w?'none':'';$('wait').innerHTML=w?`<path d="M${manX()+10}-226h190a18 18 0 0 1 18 18v52a18 18 0 0 1-18 18h-150l-38 26 8-26h-10a18 18 0 0 1-18-18v-52a18 18 0 0 1 18-18z" fill="#fff6dc"/><text x="${manX()+105}" y="-171" text-anchor="middle" font-size="29" font-weight="900" fill="${K}">${w}</text>`:'';
 next=[tab,at];if(!moved){setTool(tab,at)}seen={key,tab,total};
 if(moved){const mine=performance.now()<tapAt,from=mine?Math.max(old,total-3):total-1;if(!mine&&performance.now()-lastFx<=500){setTool(tab,at);return}lastFx=performance.now();
  for(let i=from;i<total;i++)setTimeout((id,j)=>{burst(id,j%n,(j+1)%n===0,mine);play(sfxOf(id,j%n),mine?1:.25)},(i-from)*170,tab,i)}}
/** お祝い */
function party(t){say(t);joyAt=performance.now()+2200;play(()=>[[233.1,0,.2],[293.7,.16,.2],[349.2,.32,.2],[466.2,.5,.9],[349.2,.5,.9],[293.7,.5,.9]].forEach(([f,a,d])=>bone(f,d,.22,a)));
 const b=document.createElement('b');b.textContent=t;b.style.fontWeight=400;if(t.length>9)b.style.fontSize=Math.max(20,Math.min(60,innerWidth*.88/t.length))+'px';$('cheer').append(b);b.animate(still.matches?[{opacity:1},{opacity:0}]:[{transform:'scale(.4)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.15},{transform:'none',opacity:1,offset:.75},{opacity:0}],{duration:1900}).onfinish=()=>b.remove();
 if(!still.matches)for(let i=0;i<40;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=[B,T,'#fff',R][i%4];$('cheer').append(e);e.animate([{transform:'none'},{transform:`translate(${Math.random()*90-45}px,${innerHeight}px) rotate(500deg)`}],{duration:1300+Math.random()*1300,easing:'ease-in'}).onfinish=()=>e.remove()}}
/* ===== 5b. 俯瞰：工房全体を上から見渡す ===== */
let view='map',pos={},mapKey='',earn=0,sold=0,slow=null,runAt={},mapAt={};
/** いちばん流れを止めている工程：全楽器を1本ずつ作って売るのに必要な数に対して、速さが足りない所 */
const need=(g,o)=>g.id==='shop'?o.length:g.kind?1:g.raw?live().filter(q=>q.use[g.id]).reduce((a,q)=>a+q.use[g.id]*need(q,o),0):o.filter(k=>k.parts.includes(g.id)).length;
function bottleneck(lv){const o=KINDS.filter(active);return live().map(g=>[lv[g.id]?rate(g)*grow1(g)**(lv[g.id]-S.s[g.id].lv)*(g.out||1)/need(g,o):0,g]).sort((a,b)=>a[0]-b[0])}
/** 今のお金で、伸びしろの大きい工程から順に育てたときの結果 */
function plan(){const lv={};for(const g of live())lv[g.id]=S.s[g.id].lv;let m=S.money,n=0;const mx=topLv();for(;n<300;){const g=bottleneck(lv).map(q=>q[1]).find(g=>lv[g.id]&&lv[g.id]<mx);if(!g)break;const c=Math.round(g.cost*COST**(lv[g.id]-1)/100)*100;if(c>m)break;m-=c;lv[g.id]++;n++}return{n,lv,cost:S.money-m}}
const FLOOR=[['#9dbb62','#8fae56'],['#e3d2ab','#d6c298'],['#8b8177','#7d736a'],['#b98552','#a97646'],['#a65c3c','#974f31'],['#7f7687','#726979']];
/** 時代ごとの床もよう */
const TILE=[c=>`<circle cx="20" cy="22" r="3" fill="${c}"/><path d="M60 60l4-12 4 12M66 60l5-9" stroke="${c}" stroke-width="3" fill="none"/>`,c=>`<path d="M0 0h80v80h-80zM40 0v80M0 40h80" stroke="${c}" stroke-width="3" fill="none"/>`,c=>rc(3,3,44,34,c,7)+rc(51,3,26,34,c,7)+rc(3,41,28,36,c,7)+rc(35,41,42,36,c,7),c=>`<path d="M0 20h80M0 40h80M0 60h80M0 80h80M24 0v20M62 20v20M14 40v20M50 60v20" stroke="${c}" stroke-width="3"/>`,c=>`<path d="M0 20h80M0 40h80M0 60h80M0 80h80M20 0v20M60 0v20M0 20v20M40 20v20M20 40v20M60 40v20M0 60v20M40 60v20" stroke="${c}" stroke-width="3"/>`,c=>`<path d="M0 0h80v80h-80z" stroke="${c}" stroke-width="4" fill="none"/><circle cx="10" cy="10" r="3" fill="${c}"/><circle cx="70" cy="10" r="3" fill="${c}"/><circle cx="10" cy="70" r="3" fill="${c}"/><circle cx="70" cy="70" r="3" fill="${c}"/>`];
/** 時代ごとの道。[色, 太さ, 点線, 不透明度, 先の形, 流れるか] を下から重ねる。fは床の色
 * 0踏み固めた土の道 1石だたみの街道 2丸石の道 3赤いじゅうたん 4トロッコの線路 5ベルトコンベア */
const ROAD=[
 f=>[['#c9a468',30,'',.9,'round'],['#b58d52',18,'2 26',.7,'round'],['#8a6636',5,'1 19',.8,'round']],
 f=>[['#a8936a',36,'',1,'butt'],['#f3ead6',30,'19 3',1,'butt'],['#d9c9a6',3,'',1,'butt']],
 f=>[['#5b534b',34,'',.9,'round'],['#a79d92',13,'1 16',1,'round'],['#c2b9ae',7,'1 24',.8,'round']],
 f=>[['#e8b430',32,'',1,'butt'],['#9c2418',26,'',1,'butt'],['#c8503c',4,'8 10',1,'butt']],
 f=>[['#4a2a1a',36,'7 13',1,'butt'],['#c5ccd0',22,'',1,'butt'],[f,14,'',1,'butt'],['#4a2a1a',14,'7 13',1,'butt']],
 f=>[['#c9a24a',34,'',1,'butt'],['#2f2b33',27,'',1,'butt'],['#6b6573',27,'3 17',1,'butt',1],['#e8b430',4,'8 12',1,'butt',1]]];
/** 時代ごとの飾り（通路のじゃまにならない端に置く） */
const PROP=[(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-34 0L0-70 34 0z" fill="#8a4a2a"/><path d="M0-70L34 0H12z" fill="#6b3820"/><path d="M-9 0L0-30 9 0z" fill="#2b1710"/></g>`,(x,y)=>rc(x-13,y-84,26,84,'#f2e8d3',3)+rc(x-9,y-80,5,76,'#fff',2)+rc(x-20,y-92,40,11,'#e3d4b4',3)+rc(x-20,y-6,40,11,'#e3d4b4',3),(x,y)=>rc(x-30,y-62,60,62,'#54463b',6)+`<path d="M${x-20} ${y}v-28q20-26 40 0v28z" fill="#2b1b14"/>`+flame(x,y,.42),(x,y)=>rc(x-16,y-30,32,30,'#a5522f',5)+`<circle cx="${x}" cy="${y-52}" r="26" fill="#5f8a3c"/><circle cx="${x-12}" cy="${y-60}" r="13" fill="#7aa64f"/>`,(x,y)=>rc(x-26,y-66,52,66,'#b87333',10)+rc(x-20,y-60,9,54,'#e0a266',4)+`<circle cx="${x+6}" cy="${y-42}" r="11" fill="#fff6dc" stroke="${K}" stroke-width="3"/>`+rc(x+8,y-96,13,32,'#8d5524',3),(x,y)=>`<g transform="translate(${x} ${y-34})">${gear(0,0,20)}</g>`+rc(x-30,y-9,60,9,'#33202c',3)];
/** 工程を並べる：材料と部品が上、楽器ごとの専門の机が下。完成品はその下のお店へ */
let floorY=0;
function place(){const b=$('view').getBoundingClientRect(),wide=b.width>b.height*1.2,ids=live().map(g=>g.id),raws=ids.filter(i=>gOf(i).raw),lines=KINDS.filter(k=>active(k)&&LINE[k.id]).map(k=>'L'+k.id),rest=ids.filter(i=>!gOf(i).kind&&!gOf(i).raw&&i!=='shop'),all=raws.length+rest.length+lines.length,n=wide?(all>11?3:2):all>11?4:3,first=[...raws,...(n>3?rest.splice(0,4-raws.length):[])],parts=rest,rows=[first];
 for(const l of[parts,lines])for(let i=0;i<l.length;i+=n)rows.push(l.slice(i,i+n));
 const m=Math.max(...rows.map(r=>r.length)),U=n>3&&!wide?184:196,V=176,W=wide?rows.length*U+20:Math.max(2,m)*U+10,H=wide?m*V+10:rows.length*V+8;pos={};floorY=H+30;const cells=[];
 rows.forEach((r,i)=>r.forEach((id,j)=>{const p=wide?[10+(i+.5)*U,H*(j+.5)/r.length+50]:[W*(j+.5)/r.length,(i+.5)*V+50];cells.push([id,...p]);
  if(id[0]==='L'&&LINE[id.slice(1)]){const k=id.slice(1);if(LINE[k].asm){pos['asm_'+k]=[p[0]-42,p[1]];pos['fin_'+k]=[p[0]+42,p[1]]}else pos['fin_'+k]=p}else pos[id]=p}));return{W,H,wide,b,cells,free:wide?[]:first.length>2?[]:[W*.5/first.length-150,W*(1-.5/first.length)+150].filter(x=>x>30&&x<W-30).map(x=>[x,V*.5+58])}}
const small=(g,own)=>{const j=STAGES.indexOf(g);return torso(own?'#0d6e73':WEAR[S.era].c,own)+`<path d="M66 26Q118 70 74 128" stroke="${own?'#0d6e73':WEAR[S.era].c}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="72" cy="130" r="20" fill="#fff6dc"/><g class="arm"><path d="M-66 26Q-130 40-122-18" stroke="${own?'#0d6e73':WEAR[S.era].c}" stroke-width="34" fill="none" stroke-linecap="round"/>${rc(-131,-104,17,96,'#c98a50',6)+rc(-164,-136,84,46,g.id==='shop'?B:N,9)}<circle cx="-122" cy="-20" r="20" fill="#fff6dc"/></g><g transform="translate(0 -62)"><g class="fw">${face('work',own?HAIR[0]:HAIR[j%4],own?SKIN[0]:SKIN[j%4],!own&&j%2,WEAR[S.era].hat)}</g><g class="fz">${face('wait',own?HAIR[0]:HAIR[j%4],own?SKIN[0]:SKIN[j%4],!own&&j%2,WEAR[S.era].hat)}</g></g>`};
/** 1人ぶんの職人と机の上の部品。w=机の幅（専門の机は半分ずつ使う） */
function seat(g,x,y,half){const q=S.s[g.id],me=g.id===tab,man=q.lv>0||me,c=half?0:crew(q.lv),s=half?.28:.36,z=half?.125:.2,w=half?84:190,l=half?39:94;
 const mateS=(dx,h,sk,b,co)=>`<svg x="${x+dx}" y="${y-120}" width="80" height="90" viewBox="0 0 80 90"><g transform="translate(40 70) scale(.25)"><g class="help">${torso(coat[co],0)}<g transform="translate(0 -62)">${face('work',HAIR[h],SKIN[sk],b,WEAR[S.era].hat)}</g></g></g></svg>`;
 return[`<rect x="${x-l-(half?2:0)}" y="${y-(half?118:126)}" width="${half?82:188}" height="${half?160:168}" rx="${half?14:20}" fill="#fff6dc" fill-opacity="${me?.6:.001}" stroke="${me?'#0d6e73':'none'}" stroke-width="5"/>`,
  (c>1?mateS(18,2,1,1,1):'')+(c>2?mateS(-98,3,2,0,3):'')+(man?`<svg x="${x-w/2}" y="${y-180}" width="${w}" height="150" viewBox="0 0 ${w} 150"><g transform="translate(${w/2} ${half?123:117}) scale(${s})"><g class="bod" style="animation-delay:${-STAGES.indexOf(g)*.13}s">${small(g,!q.lv)}</g></g></svg>`:''),
  `<g id="p-${g.id}" transform="translate(${x-400*z} ${y-32-222*z}) scale(${z})"></g>`+(man?'':`<g class="call"><rect x="${x-(half?39:62)}" y="${y-(half?94:104)}" width="${half?78:124}" height="${half?28:34}" rx="16" fill="#0d6e73"/><text x="${x}" y="${y-(half?74:80)}" text-anchor="middle" font-size="${half?17:21}" fill="#fff">タップ！</text></g>`)
  +`<g id="f-${g.id}" class="flag"><rect x="${x-(half?40:58)}" y="${y-146}" width="${half?80:116}" height="28" rx="14" fill="#ffe08a" stroke="#2b1710" stroke-width="2"/><text x="${x}" y="${y-126}" text-anchor="middle" font-size="18" fill="#2b1710">${q.lv?'育てどき':'雇える！'}</text></g>`]}
/** 床・通路・机・職人を描く（顔ぶれが変わったときだけ） */
function drawMap(){const {W,H,wide,b,cells,free}=place();if(!b.width)return;const key=[S.era,wide,W,H,b.width|0,b.height|0,tab].join()+live().map(g=>g.id+(S.s[g.id].lv>0)+crew(S.s[g.id].lv)).join();if(key===mapKey)return;mapKey=key;mapAt={};
 const top=b.width>=760?72:124,bot=60,k=Math.min(b.width/W,(b.height-top-bot)/H),vw=b.width/k,vh=b.height/k,x0=(W-vw)/2,y0=-top/k-((b.height-top-bot)/k-H)/2,[f,d]=FLOOR[S.era];$('map').setAttribute('viewBox',`${x0} ${y0} ${vw} ${vh}`);floorY=y0+vh+20;
 const line=live().filter(g=>g.id!=='shop').flatMap(g=>edges(g.id).map(t=>{const a=pos[g.id],c=t==='shop'?[a[0],floorY]:pos[t];return`<path d="M${a[0]} ${a[1]}L${c[0]} ${c[1]}"/>`})).join(''),thin=live().length>14?.5:live().length>8?.8:1,desk=['#8a5a34','#b99c66','#6b4a34','#8a5a30','#5a2a18','#4a3a48'][S.era];
 $('map').innerHTML=`<defs><pattern id="fl" width="80" height="80" patternUnits="userSpaceOnUse">${TILE[S.era](d)}</pattern></defs><rect x="${x0-9}" y="${y0-9}" width="${vw+18}" height="${vh+18}" fill="${f}"/><rect x="${x0-9}" y="${y0-9}" width="${vw+18}" height="${vh+18}" fill="url(#fl)"/>`+ROAD[S.era](f).map(([c,w,a,o,cap,mv])=>`<g stroke="${c}" stroke-width="${w*thin}" ${a?`stroke-dasharray="${a}"`:''} stroke-linecap="${cap}" opacity="${o}" ${mv?'class="belt"':''}>${line}</g>`).join('')+free.map(p=>PROP[S.era](...p)).join('')
 +`<g id="runs"></g>`+cells.sort((p,q)=>p[2]-q[2]).map(([id,x,y])=>{const L=id[0]==='L'&&LINE[id.slice(1)]?id.slice(1):'',gs=L?live().filter(g=>g.kind===L):[gOf(id)],half=gs.length>1,st=gs.map(g=>[g,seat(g,pos[g.id][0],y,half)]);
  return`<ellipse cx="${x}" cy="${y}" rx="88" ry="13" fill="#2b1710" opacity=".22"/>`+st.map(([g,s])=>`<g data-s="${g.id}" class="cell" id="c-${g.id}">${s[0]}${s[1]}</g>`).join('')
  +rc(x-83,y-34,166,38,L?'#2f5d5a':desk,7)+rc(x-83,y-34,166,8,L?'#e8b430':'#ffffff55',5)+`<text x="${L?x:x-74}" y="${y-6}" font-size="24" ${L?'text-anchor="middle"':''} fill="#fff6dc" stroke="#2b1710" stroke-width="5" paint-order="stroke" pointer-events="none">${gs[0].lab||gs[0].tab}</text>`+(L?'':`<text id="l-${id}" x="${x+76}" y="${y-7}" text-anchor="end" font-size="19" fill="#ffe08a" stroke="#2b1710" stroke-width="5" paint-order="stroke" pointer-events="none"></text>`)
  +st.map(([g,s])=>{const gx=pos[g.id][0],bw=half?78:166;return`<g data-s="${g.id}" class="cell" id="d-${g.id}">${s[2]}${rc(gx-bw/2,y+8,bw,10,'#2b171055',5)}<rect id="q-${g.id}" x="${gx-bw/2}" y="${y+8}" height="10" rx="5" fill="#0d6e73"/><text id="k-${g.id}" x="${gx}" y="${y+40}" text-anchor="middle" font-size="${half?19:21}" fill="#2b1710" stroke="#fff6dc" stroke-width="5" paint-order="stroke"></text></g>`}).join('')}).join('')+`<g id="mfx"></g>`}
/** 10分の1秒ごと：進み具合・在庫・待ちの表示 */
function liveMap(){drawMap();drawShelf();const now=performance.now();for(const g of live()){if(g.id==='shop')continue;const x=S.s[g.id],w=idle(g,x),{at,fast:quick}=shown(g,x),bw=g.kind&&LINE[g.kind].asm?78:166,cl='cell '+(w?'zz':x.lv||now<tapAt&&g.id===tab?'on':'')+(g===slow&&chance(g)?' slow':'');if(!$('c-'+g.id))continue;
 $('c-'+g.id).setAttribute('class',cl);$('d-'+g.id).setAttribute('class',cl);$('q-'+g.id).setAttribute('width',bw*(quick&&!w?1:x.busy?x.p:0));const lv=x.lv?'Lv'+x.lv:g.tab.length>3?'':'手作業';
 if(g.kind)$('k-'+g.id).textContent=w?'待ち':!x.lv?(g.base==='asm'?'組み立て':'仕上げ'):(LINE[g.kind].asm?(g.base==='asm'?'組 ':'仕 '):'仕上げ ')+lv;else{$('l-'+g.id).textContent=lv;$('k-'+g.id).textContent=w||(g.to?'お店へ':`${x.stock}個`)}
 const m=mapAt[g.id],key=at+(w?'w':'');if(m?.key!==key&&(!m||now-m.t>600)){mapAt[g.id]={key,t:now};$('p-'+g.id).innerHTML=w?'':pieceOf(g.id,at)}
 if(runAt[g.id]===undefined)runAt[g.id]={made:x.made,t:0};const r=runAt[g.id];if(x.made>r.made&&now-r.t>2600){r.t=now;run(g.id)}r.made=x.made}}
/** 札を出すのは、今のお金で育てられるときだけ（できないことを責めない） */
const chance=g=>live().length>2&&!maxed(g)&&S.money>=upCost(g);
/** お店の棚：楽器ごとの在庫が積み上がり、お客さんが来るたびに減る */
let shelfKey='',was={};
function drawShelf(){const o=KINDS.filter(q=>active(q)||shelf(q.id)>0),x=S.s.shop,k=o.map(q=>q.id+active(q)).join();if(k!==shelfKey){shelfKey=k;was={};$('rack').innerHTML=o.map(q=>`<button id="r-${q.id}" data-s="shop"><i></i><span>${active(q)?q.short||q.name:(q.short||q.name)+' 残り'}</span><b class="num"></b><u></u></button>`).join('');$('rack').style.setProperty('--n',o.length>4?4:Math.max(2,o.length))}
 $('ad').textContent=`宣伝Lv${x.lv}・お客さん毎分${(rate(gOf('shop'))*60).toFixed(rate(gOf('shop'))*60<10?1:0)}人`;$('come').style.width=(rate(gOf('shop'))>1.5&&x.busy?100:x.busy?x.p*100:0)+'%';$('shelf').className=(tab==='shop'?'me ':'')+(slow?.id==='shop'&&chance(slow)?'late':'');
 for(const q of o){const e=$('r-'+q.id),n=shelf(q.id),s=S.sold[q.id]||0,p=was[q.id]||{n,s,t:0},now=performance.now();e.querySelector('b').textContent=n.toLocaleString();{const u=KIN.filter(z=>z.of.includes(q.id)&&(S.res[z.res]||kinShelf(q.id,z.res))).map(z=>`${z.nick} ${kinShelf(q.id,z.res).toLocaleString()}`).join('\n');if(e.querySelector('u').textContent!==u)e.querySelector('u').textContent=u}e.firstChild.style.height=Math.min(100,n?18+Math.log10(n)*27:0)+'%';
  if(p.s<s&&now-p.t>1500){p.t=now;if(!still.matches){const f=document.createElement('em');f.textContent='+'+yen(S.s.shop.last===q.id&&s-p.s===1?S.pay:price()*worth(q.id)*variety()*(s-p.s));f.style.fontSize=Math.max(10,Math.min(14,150/f.textContent.length))+'px';e.append(f);f.animate([{transform:'translateY(6px)',opacity:0},{transform:'none',opacity:1,offset:.2},{transform:'translateY(-26px)',opacity:0}],{duration:1300}).onfinish=()=>f.remove()}p.s=s}else if(p.n<n&&!still.matches&&now-(p.u||0)>700){p.u=now;e.querySelector('b').animate([{transform:'scale(1.35)'},{transform:'none'}],{duration:260})}
  p.n=n;was[q.id]=p}}
/** できた物を次の工程へ走って届ける人 */
function run(id){if(still.matches||$('runs').children.length>16)return;const t=edges(id),q=t[Math.random()*t.length|0],a=pos[id],to=q==='shop'?[a[0],floorY]:pos[q];if(!to)return;const dx=to[0]-a[0],dy=to[1]-a[1],d=Math.hypot(dx,dy),i=STAGES.findIndex(g=>g.id===id),n=(Math.random()*4)|0;
 const load=/wood|log|kaku/.test(id)?'#a87447':B,e=G(S.era>4?`<ellipse cy="8" rx="26" ry="6" fill="#000" opacity=".3"/>${rc(-23,-24,46,30,'#a5713c',4)+rc(-23,-24,46,7,'#c98a50',3)+rc(-17,-36,34,15,load,5)+rc(-17,-36,34,4,'#ffffff77',2)}`:`<g transform="scale(${dx<0?-1:1} 1)"><g class="${S.era>3?'':'step'}"><ellipse cy="14" rx="17" ry="5" fill="#2b1710" opacity=".3"/><rect x="-10" y="2" width="7" height="12" rx="3" fill="#2b1710"/><rect x="3" y="2" width="7" height="12" rx="3" fill="#2b1710"/><path d="M-17 5Q-19-12-11-19h22q8 7 6 24z" fill="${coat[n]}"/><g transform="translate(0 -20) scale(.23)"><g transform="translate(0 -62)">${face('joy',HAIR[n],SKIN[n],n%2,WEAR[S.era].hat)}</g><path d="M-62 80Q-130-20-70-110M62 80Q130-20 70-110" stroke="${coat[n]}" stroke-width="26" fill="none" stroke-linecap="round"/></g>${rc(-24,-66,48,19,/wood|log|kaku/.test(id)?'#a87447':B,6)+rc(-24,-66,48,5,'#ffffff77',3)}${S.era>3?rc(-27,-8,54,20,'#7a4a2a',4)+rc(-27,-8,54,5,'#b0774a',3)+[-15,15].map(x=>`<circle cx="${x}" cy="14" r="7" fill="#2b1710"/><circle cx="${x}" cy="14" r="3" fill="#c5ccd0"/>`).join(''):''}</g></g>`);
 $('runs').append(e);e.animate([{transform:`translate(${a[0]}px,${a[1]-14}px)`},{transform:`translate(${to[0]}px,${to[1]-14}px)`}],{duration:Math.max(1600,d*10),easing:'linear'}).onfinish=()=>e.remove()}
/** 工程の上に文字を浮かべる */
function pop(id,t,c='#fff6dc'){const p=pos[id];if(!p||$('mfx').children.length>14)return;const e=G(`<text x="${p[0]}" y="${p[1]-128}" text-anchor="middle" font-size="27" fill="${c}" stroke="#2b1710" stroke-width="7" paint-order="stroke" stroke-linejoin="round" style="font-family:'Dela Gothic One',sans-serif">${t}</text>`);$('mfx').append(e);e.animate([{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1,offset:.25},{transform:'translateY(-22px)',opacity:0}],{duration:1300}).onfinish=()=>e.remove()}
/** 視点の切りかえ：map=全体 / hand=手元 */
function look(v){if(v===view)return;view=v;const p=pos[tab],b=$('map').viewBox.baseVal;$('app').className=v;seen=null;drawn='';fit();mapKey='';render();
 if(!still.matches){if(v==='hand')$('scene').animate([{transform:'scale(.35)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});else{$('map').style.transformOrigin=p&&b.width?`${(p[0]-b.x)/b.width*100}% ${(p[1]-b.y)/b.height*100}%`:'';$('map').animate([{transform:'scale(2.4)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'ease-out'})}}
 if(v==='hand')$('t-'+tab)?.scrollIntoView({inline:'center',block:'nearest'})}
/* ===== 6. 操作パネル ===== */
/** お金は「万」「億」を使わず、すべて数字で表す */
const yen=n=>Math.floor(n).toLocaleString('ja-JP')+'円';
const say=t=>{$('toast').textContent=t;msg=Date.now()+4500};
function tabs(){$('tabs').innerHTML=live().map(g=>`<button role="tab" id="t-${g.id}" data-t="${g.id}">${g.tab}<small id="n-${g.id}"></small><div class="bar"><i id="b-${g.id}"></i></div></button>`).join('')}
/** 工程を切りかえる。dは画面が流れる向き */
function goTo(id,d){if(id===tab)return;if(view==='map'){tab=id;seen=null;drawn='';render();return}const a=live(),i=a.findIndex(g=>g.id===id),j=a.findIndex(g=>g.id===tab);tab=id;seen=null;drawn='';render();$('t-'+id)?.scrollIntoView({inline:'center',block:'nearest'});if(!still.matches)$('stage').animate([{transform:`translateX(${(d||Math.sign(i-j))*520}px)`},{transform:'none'}],{duration:240,easing:'ease-out'})}
const hop=d=>{const a=live(),i=a.findIndex(g=>g.id===tab);goTo(a[(i+d+a.length)%a.length].id,d)};
/** もう意味のない研究（進化して作らなくなった楽器のもの）は隠す */
const stale=q=>q.id==='warm'&&!S.res.warm&&!live().some(g=>g.id==='tsuno');
const can=q=>!stale(q)&&!S.res[q.id]&&S.rp>=q.cost&&S.era>=q.era&&(!q.need||S.res[q.need]);
const ready=()=>live().every(g=>S.s[g.id].lv),canEra=()=>S.era<ERAS.length-1&&ready()&&S.money>=ERAS[S.era+1].cost;
const WAY={brass:'金管ルート',wood:'木管ルート',both:'共通'};
let panel='',sheetKey='',best={n:0};
function lab(){const nx=ERAS[S.era+1];$('body').innerHTML=`<p>楽器が1本売れると2、会心の一打で1、ひらめきがたまります。棚に並ぶ楽器の種類が多いほど、品ぞろえボーナスで売値が上がります。</p>`+(nx?`<button id="go" ${canEra()?'':'disabled'}>次の時代「${nx.name}」へ（${yen(nx.cost)}）</button><p class="hint">${ready()?'工房を建て直して、特典つきで新しい時代を始めます':'全工程に弟子を雇うと進めます'}</p>`:polish())
 +ERAS.map((e,n)=>{const on=n<=S.era,qs=RES.filter(q=>q.era===n&&!stale(q));if(n>S.era+1)return'';if(n<S.era&&qs.every(q=>S.res[q.id]))return`<section><h3>${e.year}　${e.name}（研究ずみ）</h3><p>${e.story}</p></section>`;
 return`<section class="${on?'':'far'}"><h3>${e.year}　${e.name}</h3><p>${on?e.story:'この時代に進むと、くわしい話が読めます。'}</p><div class="cards${qs.some(q=>q.way==='wood')?'':' solo'}">`+qs.map(q=>{const ok=S.res[q.id],w=ok?'研究済み':!on?`ひらめき${q.cost}`:q.need&&!S.res[q.need]?`先に「${RES.find(z=>z.id===q.need).name}」`:'';
 return`<article class="${q.way}${ok?' got':''}"><em>${WAY[q.way]}</em><b>${q.name}</b><p>${q.why}</p><strong>${q.fx}</strong>${w?`<span>${w}</span>`:`<button data-r="${q.id}" ${can(q)?'':'disabled'}>研究する（ひらめき${q.cost}）</button>`}</article>`}).join('')+'</div></section>'}).join('')}
/** 最後の時代：余ったひらめきで、何度でも進められる研究 */
const polish=()=>`<section><h3>工房の極み（何度でも研究できる）</h3><p>余ったひらめきで、付属品やケースを磨いていく。段階が上がるほど、売値がどんどん伸びる。</p><div class="cards solo">`+ADV.filter(advOn).map(q=>{const n=advLv(q.id),x=v=>q.lift?`Lv${ERAS[S.era].max+2*v}`:`${(+(q.up**v).toPrecision(4)).toLocaleString()}倍`,end=n>=q.max;
 return`<article class="brass"><em>${q.of?kindOf(q.of).name+'の付属品':q.lift?'全部の職人':'全部の楽器'}・${n}段階</em><b>${q.name}</b><p>${q.why}</p><strong>${q.lift?'弟子の上限':q.of?'この楽器の売値':'全楽器の売値'}　${x(n)}${end?'':` → ${x(n+1)}`}</strong>${end?'<span>極めた！</span>':`<button data-a="${q.id}" ${canAdv(q)?'':'disabled'}>磨く（ひらめき${advCost(q).toLocaleString()}）</button>`}</article>`}).join('')+'</div></section>';
/** 番付：楽器ごとの売上と、工房どうしの記録くらべ（このブラウザの中だけ） */
const past=()=>{try{return JSON.parse(localStorage.getItem(KEY+'-past'))||[]}catch{return[]}};
const span=t=>t==null?'―':t<60?`${Math.floor(t)}秒`:t<3600?`${Math.floor(t/60)}分`:`${Math.floor(t/3600)}時間${Math.floor(t%3600/60)}分`;
const run1=()=>({at:Date.now(),t:S.t,sum:sum(S.got),era:S.era,all:S.marks.all??null,me:1});
/* みんなの番付：online.js があるとき（サイト版）だけ動く */
const NET=window.HIBIKI,esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let net=null,netErr='',netAt=-1e9,sentAt=-1e9,netBusy=false,netTry=false;
/** 送る記録：今の工房と過去の工房の、いちばん良い値 */
const bestRun=()=>{const r=[...past(),run1()],f=r.map(x=>x.all).filter(x=>x!=null);return{sum:Math.max(...r.map(x=>x.sum)),era:Math.max(...r.map(x=>x.era)),all:f.length?Math.ceil(Math.min(...f)):null}};
async function netLoad(){if(!NET?.on||netBusy||performance.now()-netAt<60000)return;netBusy=true;netAt=performance.now();try{net=await NET.read();netErr=''}catch(e){netErr=e.message}netBusy=false;sheetKey=''}
/** 参加している人の記録を送る。名前を渡すと新しく参加する */
async function netSend(name){if(!NET?.on||netTry)return;netTry=true;sentAt=performance.now();try{await NET.send('score',{name,...bestRun()});netErr='';netAt=-1e9;await netLoad()}catch(e){netErr=e.message}netTry=false;sheetKey=''}
const netRow=(r,i,v,sub)=>`<li class="${r.key===NET.me.key&&NET.me.name?'me':''}"><b>${i+1}位</b><span>${esc(r.name)}${sub?`<small>${sub}</small>`:''}</span><em class="num${v.length>18?' long':''}">${v}</em></li>`;
function netHtml(){if(!NET.on)return'<h3>みんなの番付</h3><p>もうすぐ始まります。今は下の「自分の工房くらべ」で遊べます。</p>';
 const nm=NET.me.name,at=net?.sales.findIndex(r=>r.key===NET.me.key)??-1;
 return`<h3>みんなの番付（売上の合計）</h3>`+(netErr?`<p>${esc(netErr)}</p>`:'')+(!net?(netErr?'':'<p>読みこみ中…</p>'):net.sales.length?`<ol class="rank">${net.sales.slice(0,10).map((r,i)=>netRow(r,i,yen(r.sum),ERAS[r.era]?.name)).join('')}</ol>`:'<p>まだだれもいません。一番乗りできます！</p>')
 +(nm?`<p>「${esc(nm)}」で参加中${at>=0?`（${net.players}人中 ${at+1}位）`:''}。記録は遊んでいる間、自動で送られます。</p><button class="plain" id="net-off">番付から自分を消す</button>`:`<form id="net-in"><input id="nick" maxlength="12" autocomplete="off" placeholder="ニックネーム（12文字まで）" aria-label="ニックネーム"><button ${netTry?'disabled':''}>番付にのる</button></form><p class="hint">ニックネームと、売上・時代・かかった時間だけが送られて、だれでも見られます。本名や学校名は書かないでね。</p>`)
 +(net?.fast.length?`<h3>みんなの速さ（全楽器がそろうまで）</h3><ol class="rank">${net.fast.map((r,i)=>netRow(r,i,span(r.all))).join('')}</ol>`:'')}
function ranks(){netLoad();const g=Object.entries(S.got).sort((a,b)=>b[1]-a[1]),top=g[0]?.[1]||1,W=[...past(),run1()].sort((a,b)=>b.sum-a.sum).slice(0,10),F=[...past(),run1()].filter(r=>r.all!=null).sort((a,b)=>a.all-b.all).slice(0,5),day=r=>r.me?'今の工房':new Date(r.at).toLocaleDateString('ja-JP');
 const typed=$('nick')?.value;$('body').innerHTML=(NET?`<div id="net">${netHtml()}</div>`:'')+`<h3>楽器の売上番付</h3>`+(g.length?`<ol class="rank">${g.map(([n,v],i)=>`<li><b>${['横綱','大関','関脇','小結'][i]||'前頭'}</b><span>${n}<i style="width:${Math.max(1,v/top*100)}%"></i></span><em class="num${yen(v).length>18?' long':''}">${yen(v)}</em></li>`).join('')}</ol>`:'<p>まだ1本も売れていません。売れると、ここに並びます。</p>')
 +`<h3>${NET?'自分の工房くらべ':'工房の番付'}（売上の合計）</h3><ol class="rank">${W.map((r,i)=>`<li class="${r.me?'me':''}"><b>${i+1}位</b><span>${day(r)}<small>${ERAS[r.era].name}・${span(r.t)}</small></span><em class="num${yen(r.sum).length>18?' long':''}">${yen(r.sum)}</em></li>`).join('')}</ol>`
 +`<h3>全楽器がそろうまでの速さ</h3>`+(F.length?`<ol class="rank">${F.map((r,i)=>`<li class="${r.me?'me':''}"><b>${i+1}位</b><span>${day(r)}</span><em>${span(r.all)}</em></li>`).join('')}</ol>`:'<p>研究で全部の楽器がそろうと、かかった時間が載ります。</p>')
 +`<h3>今の工房が時代に着いた時間</h3><table>${ERAS.slice(1,S.era+1).map((e,i)=>`<tr><th>${e.name}</th><td>${span(S.marks[i+1])}</td></tr>`).join('')||'<tr><td>まだ最初の時代です</td></tr>'}</table><p class="hint">時間は、閉じている間に進んだ分も数えます。設定の「最初からやり直す」を押すと、今の工房の記録が番付に残ります。</p>`;if($('nick')&&typed!=null)$('nick').value=typed}
/** 時代の扉：新しい時代の話と特典を見せてから、工房が始まる */
function chapter(){const e=ERAS[S.era],c=$('card');c.innerHTML=`<div><small>${e.year}</small><h2>${e.name}</h2><p>${e.story}</p><ul><li>弟子は<b>Lv${e.base}</b>から</li><li>お客さん<b>${e.fame}倍</b></li><li>弟子の上限<b>Lv${e.max}</b></li></ul><button>工房をひらく</button></div>`;c.hidden=false;c.querySelector('button').focus();
 if(!still.matches)c.animate([{opacity:0},{opacity:1}],{duration:500});c.onclick=()=>{c.hidden=true;render();party(e.name+'！')};render()}
/** ノートに載せる工程：今あるものと、進化する前に作ったもの */
const noted=g=>g.notes.length&&(S.s[g.id].made>0||live().includes(g));
function notes(){$('body').innerHTML=STAGES.filter(noted).sort((a,b)=>(b.id===tab)-(a.id===tab)).map(g=>`<h3>${g.name}</h3>`+g.notes.map(n=>`<div class="note">${S.s[g.id].made>=n[0]?`<b>${n[1]}</b><p>${n[2]}</p><a href="${n[4]}" target="_blank" rel="noopener">出典：${n[3]}</a>`:`<b>まだ読めません</b><p>累計${n[0]}で開きます（今 ${S.s[g.id].made}）</p>`}</div>`).join('')).join('')}
function prefs(){$('body').innerHTML=`<p>売れた楽器　${KINDS.filter(isOpen).map(k=>`${k.name} ${(S.sold[k.id]||0).toLocaleString()}`).join('・')}</p><p>基本の売値　${yen(price())}</p>
 <button class="plain" id="bgm">BGM：${bgm?'オン':'オフ'}</button><button class="plain" id="snd">効果音：${mute?'オフ':'オン'}</button>${NET?'':`<button class="plain" id="fast">10倍速で試す：${fast?'オン':'オフ'}</button>`}<button class="plain" id="reset">最初からやり直す</button>
 ${NET?'<p><a href="./#reviews">感想を書く・ゲームの紹介を見る</a></p>':''}<h3>このゲームについて</h3><p>楽器の登場順は歴史に合わせましたが、作り方はおもに現代の工程を、ゲーム用に簡略にしています。記録はこのブラウザに保存され、閉じている間も最大8時間ぶん進みます。値段や時間のバランスは、これからも調整します。</p>`}
/** 時代を進める前の確認：何が新しくなり、何が残るか */
function move(){const a=ERAS[S.era],n=ERAS[S.era+1];if(!n){shut();return}$('body').innerHTML=`<p>${a.name}の工房をたたんで、${n.year}の新しい工房を建てます。</p>
 <h3>特典</h3><table><tr><th>弟子の基本レベル</th><td>Lv${a.base}</td><td>Lv${n.base}</td></tr><tr><th>お客さん</th><td>${a.fame}倍</td><td>${n.fame}倍</td></tr><tr><th>弟子の上限</th><td>Lv${a.max}</td><td>Lv${n.max}</td></tr><tr><th>閉店セール</th><td colspan="2">在庫がひらめき${farewell().toLocaleString()}に変わる</td></tr></table>
 <h3>残るもの</h3><p>研究、ひらめき、工程ノート、弟子（基本レベルLv${n.base}からやり直し）</p><h3>なくなるもの</h3><p>お金、部品と楽器の在庫、育てたレベル、宣伝のレベル</p>
 <button id="move" ${canEra()?'':'disabled'}>建て直して${n.name}へ</button> <button class="plain" id="stay">もう少しここで続ける</button>`}
const SHEET={era:['時代を進める',move],lab:['研究',lab],note:['工程ノート',notes],rank:['番付',ranks],set:['設定',prefs]};
/** 下から出る画面。中身が変わったときだけ描き直す */
function drawSheet(){if(!panel||document.activeElement?.id==='nick'&&panel==='rank'&&sheetKey)return;$('rp').textContent=panel==='lab'?`ひらめき ${S.rp.toLocaleString()}`:'';const k=panel+JSON.stringify(panel==='lab'?[S.res,S.adv,S.era,ready(),canEra(),RES.map(can),ADV.map(canAdv)]:panel==='rank'?Math.floor(performance.now()/3000):panel==='era'?[S.era,canEra(),farewell()]:panel==='note'?STAGES.filter(noted).map(g=>g.notes.filter(n=>S.s[g.id].made>=n[0]).length):[mute,bgm,fast,S.era]);if(k===sheetKey)return;const same=sheetKey.startsWith(panel),y=$('body').scrollTop;sheetKey=k;$('st').textContent=SHEET[panel][0];SHEET[panel][1]();$('body').scrollTop=same?y:0}
const openSheet=n=>{panel=panel===n?'':n;sheetKey='';$('sheet').hidden=!panel;drawSheet()},shut=()=>{panel='';$('sheet').hidden=true};
/** 見た目の手順。速く作れる工程でも、動きは1手順ずつゆっくり見せる。実際の生産数とは切り離している */
const PACE=1150;let skip={};
const shown=(g,x)=>{const n=g.steps.length;if(x.lv&&rate(g)*n>1000/PACE){const t=Math.floor(performance.now()/PACE)+(skip[g.id]||0);return{at:t%n,total:t,fast:true}}const at=x.busy?Math.min(n-1,Math.floor(x.p*n+1e-6)):0;return{at,total:Math.round(x.made/(g.out||1))*n+(x.busy?at:0)}};
const idle=(g,x)=>!x.busy&&(full(g)?'置き場がいっぱい':lack(g).length?lack(g).join('と')+'待ち':'');
function render(){
 {const t=yen(S.money);$('money').textContent=t;$('money').style.fontSize=t.length>13?`clamp(12px,${(118/t.length).toFixed(2)}vw,30px)`:''}$('era').textContent=ERAS[S.era].name;$('income').textContent=`毎分 ${yen(earn*60)}`;
 const cE=canEra(),cR=RES.some(can)||ADV.some(canAdv);$('rpk').textContent=cE?'時代へ！':cR?'できる':`★${S.rp.toLocaleString()}`;$('k-lab').className=cE||cR?'hot':'';$('nk').textContent=`${STAGES.filter(noted).reduce((a,g)=>a+g.notes.filter(n=>S.s[g.id].made>=n[0]).length,0)}件`;$('sk').textContent=mute&&!bgm?'音オフ':'音オン';
 for(const g of live()){const x=S.s[g.id],t=$('t-'+g.id);t.setAttribute('aria-selected',g.id===tab);t.className=idle(g,x)?'stop':'';$('n-'+g.id).textContent=`${x.lv?'Lv'+x.lv:'手作業'}・${(g.id==='shop'?KINDS.reduce((a,k)=>a+shelf(k.id),0):g.to?shelf(g.to):x.stock).toLocaleString()}`;$('b-'+g.id).style.width=(x.busy?x.p*100:0)+'%'}
 if(msg&&Date.now()>msg){$('toast').textContent='';msg=0}drawSheet();
 const g=STAGES.find(z=>z.id===tab),x=S.s[tab],w=idle(g,x),ST=stepsOf(g),{at,total}=shown(g,x);
 $('name').textContent=`${g.name}${x.lv?' Lv'+x.lv:''}`;$('status').textContent=w||(g.id==='shop'?`毎分${(rate(g)*60).toFixed(1)}人`:g.to?`お店に${shelf(g.to).toLocaleString()}本`:`在庫 ${x.stock}/${cap(g)}`);$('status').className=w?'wait':'';
 $('do').textContent=w?'待ち':ST[at];$('do').style.fontSize=ST[at].length>8&&!w?'14px':'';$('cnt').textContent=w||(g.id==='shop'?'タップで呼び込み':x.lv?'タップで手伝う':'タップで進める');$('help').disabled=!!w;const dk=ST.length+'/'+at+w;if(dk!==drawn){drawn=dk;$('dots').innerHTML=ST.map((_,i)=>`<i class="${!w&&i<=at?'on':''}"></i>`).join('')}
 const mx=maxed(g),bk=bulk(g);$('up').innerHTML=mx?`Lv${x.lv}が上限<small>${S.era<ERAS.length-1?'次の時代で伸びる':advLv('master')<5?'「匠の技」で伸びる':'これ以上なし'}</small>`:!x.lv?`弟子を雇う<small>${yen(upCost(g))}</small><small>${ERAS[S.era].base>1?`Lv${ERAS[S.era].base}で来る`:'この工程が自動に'}</small>`:`${g.id==='shop'?'宣伝する':'弟子を育てる'}<small>${yen(upCost(g))}</small><small>${g.id==='shop'?'お客さん1.27倍':(x.lv+1)%5?'速さ1.25倍':'速さと売値アップ'}</small>`;
 $('up').disabled=mx||S.money<upCost(g);if(view==='map'){$('max').innerHTML=`全体を<small>${best.n?`+${best.n}レベル`:'育てる'}</small>`;$('max').disabled=!best.n}else{$('max').innerHTML=`まとめて<small>${bk.n>1?`+${bk.n}レベル`:'育てる'}</small>`;$('max').disabled=bk.n<2}
 $('look').textContent=view==='map'?'手元を見る':'全体を見る';
 if(view==='map')liveMap();else{backdrop(x.lv);loft();dress(g,x,w);paint(g,x,at,w,total)}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const tap=()=>{const g=STAGES.find(g=>g.id===tab),x=S.s[tab];wake();if(idle(g,x))return;const map=view==='map',at0=x.busy?Math.floor(x.p*g.steps.length+1e-6):0,ok=!map&&hitZone();combo=ok?combo+1:0;const n=!ok?1:combo>=3?3:2;tapAt=performance.now()+350;work(g,n/g.steps.length);if(shown(g,x).fast)skip[tab]=(skip[tab]||0)+n;render();if(map){pop(tab,moveOf(tab,at0)[4]);play(sfxOf(tab,at0))}
 if(ok){S.crit=(S.crit||0)+1;S.rp+=RP_CRIT;joyAt=performance.now()+900;zone=.2+Math.random()*.6;shout(combo>=3?`会心！${combo}連続`:'会心の一打！',L);play(()=>{const p=1+Math.min(combo,8)*.06;ring([1174*p,1760*p,2349*p],.6,.16,.03,'triangle')})}};
let sx=null;
$('help').onclick=tap;$('scene').onpointerdown=e=>{if(!e.isPrimary)return;const up=e.target.closest?.('[data-go]');if(up){goTo(up.dataset.go);return}sx=e.clientX;tap()};
// 横に払うと隣の工程へ
addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60)hop(e.clientX<sx?1:-1);sx=null});
$('prev').onclick=()=>hop(-1);$('next').onclick=()=>hop(1);
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)goTo(b.dataset.t)};
addEventListener('keydown',e=>{if(e.key==='Escape')shut();if(!panel&&e.key==='ArrowRight')hop(1);if(!panel&&e.key==='ArrowLeft')hop(-1)});
const grow=(n,c)=>{const g=STAGES.find(g=>g.id===tab),x=S.s[tab],was=ready(),first=!x.lv;if(!n||maxed(g)||S.money<c)return;S.money-=c;x.lv=first?ERAS[S.era].base:x.lv+n;joyAt=performance.now()+1200;wake();play(()=>[523,784,1046].forEach((f,i)=>ring([f],.35,.2,i*.06,'triangle')));say(first?(ready()&&!was?'全工程が自動になった！もう放っておいても回ります':`弟子が来た！「${g.tab}」は自動で進みます`):g.id==='shop'?`宣伝がLv${x.lv}になった！お客さんが増える`:`${g.tab}がLv${x.lv}になった！`);save();render()};
$('up').onclick=()=>grow(1,upCost(STAGES.find(g=>g.id===tab)));$('look').onclick=()=>look(view==='map'?'hand':'map');
// 全体図：選んでいない工程を押すと選ぶ。手作業の工程は、押すとそのまま1手順進む
$('shelf').onclick=()=>goTo('shop');
$('map').onclick=e=>{const c=e.target.closest('[data-s]');if(!c)return;const id=c.dataset.s,same=id===tab;goTo(id);if(!S.s[id].lv)tap();else if(same)look('hand')};
$('max').onclick=()=>{if(view==='map'){best=plan();if(!best.n)return;S.money-=best.cost;for(const i in best.lv)S.s[i].lv=best.lv[i];wake();play(()=>[523,659,784,1046].forEach((f,i)=>ring([f],.3,.2,i*.06,'triangle')));say(`みんなで合わせて${best.n}レベル成長した！`);save();render();return}const b=bulk(STAGES.find(g=>g.id===tab));grow(b.n,b.sum)};
$('k-lab').onclick=()=>openSheet('lab');$('k-note').onclick=()=>openSheet('note');$('k-rank').onclick=()=>openSheet('rank');$('k-set').onclick=()=>openSheet('set');$('shut').onclick=shut;
$('body').onsubmit=e=>{e.preventDefault();const n=$('nick')?.value.trim();$('nick')?.blur();if(!n){netErr='ニックネームを入れてください。';sheetKey='';return}netSend(n)};
$('body').onclick=e=>{const id=e.target.closest('button')?.id;
 if(id==='go'&&canEra()){openSheet('era');return}
 if(id==='stay'){openSheet('lab');return}
 if(id==='move'&&canEra()){reborn();tabs();tab=live()[0].id;seen=null;mapKey=roomKey=loftKey=mood=shelfKey='';earn=0;runAt={};flown={};wake();shut();look('map');chapter();save();return}
 if(id==='snd'){mute=!mute;try{localStorage.setItem(KEY+'-mute',mute?'1':'0')}catch{}if(!mute){wake();setTimeout(()=>play(()=>bone(233.1,.6,.4)),120)}render();return}
 if(id==='bgm'){bgm=!bgm;try{localStorage.setItem(KEY+'-bgm',bgm?'1':'0')}catch{}if(bgm)wake();else if(band){band.gain.cancelScheduledValues(AC.currentTime);band.gain.setTargetAtTime(.0001,AC.currentTime,.05)}render();return}
 if(id==='net-off'){NET.send('leave',{}).then(()=>{net=null;netAt=-1e9;netErr=''},e=>{netErr=e.message}).then(()=>{sheetKey=''});return}
 if(id==='fast'){fast=!fast;render();return}
 if(id==='reset'){if(Date.now()>armed){armed=Date.now()+4000;$('reset').textContent='もう一度押すと消えます';setTimeout(()=>{if($('reset'))$('reset').textContent='最初からやり直す'},4000);return}armed=0;if(S.t>60)try{const{me,...r}=run1();localStorage.setItem(KEY+'-past',JSON.stringify([...past(),r].sort((a,b)=>b.sum-a.sum).slice(0,20)))}catch{}S=fresh();earn=0;tab='kaku';seen=null;tabs();shut();$('toast').textContent='';save();render();return}
 const u=e.target.closest('[data-a]'),v=u&&ADV.find(z=>z.id===u.dataset.a);if(v){if(!canAdv(v))return;S.rp-=advCost(v);S.adv[v.id]=advLv(v.id)+1;wake();play(()=>ring([523,784,1046,1568],.5,.2,0,'triangle'));say(v.lift?`弟子の上限がLv${topLv()}になった！`:`${v.name}が${advLv(v.id)}段階に！売値がまた伸びた`);render();save();return}
 const b=e.target.closest('[data-r]'),q=b&&RES.find(z=>z.id===b.dataset.r);if(!q||!can(q))return;S.rp-=q.cost;S.res[q.id]=true;wake();const k=KINDS.find(k=>k.res===q.id);
 if(k){if(k.old)evolve(k);tabs();shut();goTo(live().find(g=>(g.kind===k.id||k.parts.includes(g.id))&&!S.s[g.id].lv)?.id||k.parts[0]);seen=null;render();party(KINDS.every(isOpen)?'全楽器そろった！':k.old?`${k.name}に進化！`:k.name+'解放！')}else{say(`${q.name}が完成！${q.fx}`);play(()=>ring([523,659,784,1046],.5,.2,0,'triangle'));render()}save()};
/* ===== 7. 起動 ===== */
function start(d){let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(o?.s){const f=fresh();S={...f,...o,s:{...f.s}};if(!(o.ver>=3))for(const i of['kaku','log'])o.s[i]={...o.s.mat,busy:false,p:0};for(const i in f.s)S.s[i]={...f.s[i],...o.s[i]};
  // 前の版の記録を引き継ぐ
  if(!('rp' in o))S.rp=S.s.shop.made*RP_SALE+(S.crit||0);
  if(!(o.ver>=2)){S.era=('era' in o?o.era:o.res?.piston?2:0)+2;S.res={...S.res,metal:true,slide:true};if(S.s.bell.lv)S.s.tsuno.lv=1}
  if(!(o.ver>=3)){const {asm:a={},fin:f={},shop:h={}}=o.s,of=(x,k)=>x.k?x.k[k]||0:k==='tb'?x.stock||0:0,sh=S.s.shop;S.sold=h.k||{tb:h.made||0};sh.k={};sh.busy=false;sh.p=0;sh.lv=Math.max(1,h.lv||0);sh.k.tn=S.s.tsuno.stock||0;S.s.tsuno.stock=0;
   for(const k of KINDS.filter(isOpen)){sh.k[k.id]=(sh.k[k.id]||0)+of(f,k.id);const A=S.s['asm_'+k.id],F=S.s['fin_'+k.id];if(A){A.lv=a.lv||0;A.stock=of(a,k.id)}if(F)F.lv=f.lv||0}}
  if(!(o.ver>=4)){for(const k of KINDS)if(k.old&&isOpen(k))evolve(k);S.ver=4}
  // 仲間の楽器を種類ごとに数えるようにした。バストランペットはコルネットに置きかえ
  if(!(o.ver>=5)){if(S.res.k_bp){delete S.res.k_bp;S.res.k_co=true}const v=S.s.shop.v||{},w={};for(const k in v){const q=KIN.find(z=>z.of.includes(k)&&S.res[z.res]);if(q&&v[k]>0)w[k]={[q.res]:v[k]}}S.s.shop.v=w;S.ver=5}}
 if(d?.tab&&S.s[d.tab])tab=d.tab;if(!live().some(g=>g.id===tab))tab=live()[0].id;tabs();
 const away=Math.min(OFFLINE,Math.max(0,(Date.now()-S.at)/1000)),m=S.money,n=S.s.shop.made;leap(away);clock(away);if(away>60&&S.s.shop.made>n)say(`留守の間に${(S.s.shop.made-n).toLocaleString()}本売れて、${yen(S.money-m)}入りました`);
 S.at=Date.now();render();requestAnimationFrame(frame);let k=0;setInterval(()=>{if(k%5===0){best=plan();slow=bottleneck(Object.fromEntries(live().map(g=>[g.id,S.s[g.id].lv])))[0]?.[1]}const m0=S.money;const now=Date.now(),dt=Math.min(OFFLINE,Math.max(0,(now-S.at)/1000));S.at=now;{const d=dt*(fast?10:1);leap(d);clock(d)}if(dt>0&&dt<2)earn+=((S.money-m0)/dt-earn)*Math.min(1,dt/15);render();if(++k%30===0)save();if(k%600===0&&NET?.me.name&&performance.now()-sentAt>290000&&!document.hidden)netSend(NET.me.name)},100);addEventListener('pagehide',save);new ResizeObserver(()=>{mapKey=''}).observe($('view'))}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,tab}));if(hot?.ready)hot.ready(start);else start(hot?.data);
}
</script></body></html>
