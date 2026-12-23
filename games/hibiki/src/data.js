/* ===== 1. 調整用データ（まずここを触る） ===== */
const Y='https://www.yamaha.com/ja/musical_instrument_guide/trombone/';
const YE='https://www.yamaha.com/en/musical_instrument_guide/trombone/';
const SPEED=1.25, COST=1.6, PRICE=12000, OFFLINE=8*3600;
/**
 * 工程の定義。sec=弟子が1回作る秒数(Lv1) / hire=弟子を雇う費用 / out=1回でできる数(省略時1) / cost=Lv1→2の強化費 / use=使う部品{id:個数}
 * steps=工程内の手順 / notes=[必要な累計個数, 見出し, 本文, 出典名, URL]
 */
const STAGES=[
 {id:'kaku',raw:1,tab:'角',name:'角を集める',item:'角',sec:8,hire:16000,out:2,cost:8000,use:{},steps:['角を集める','洗って乾かす','大きさで選ぶ'],notes:[]},
 {id:'log',raw:1,tab:'木材',name:'木材をそろえる',item:'木材',sec:8,hire:400000,out:2,cost:15000,use:{},steps:['丸太を運ぶ','四角く切る','積んで置く'],notes:[
  [1,'クラリネットの木','昔の楽器にはおもにツゲが使われた。今の主流はグラナディラという重くて硬い木で、大きな音とやわらかい音の両方が出しやすい。','ヤマハ','https://www.yamaha.com/ja/musical_instrument_guide/clarinet/structure/']]},
 {id:'mat',raw:1,tab:'金属',name:'金属をそろえる',item:'金属',sec:8,hire:50000,out:3,cost:10000,use:{},steps:['板を選ぶ','管を選ぶ','寸法に切る'],notes:[
  [1,'真鍮ってなに？','銅と亜鉛を混ぜた金属。曲げたり延ばしたりしやすく、さびにも強めなので、昔から金管楽器に使われてきた。','ヤマハ',Y+'selection/'],
  [15,'スライドは2種類の金属','外管は真鍮、内側の管はニッケルを加えた「洋白」にすることが多い。銀色に見えるのはこのため。','ヤマハ',Y+'manufacturing/']]},
 {id:'tsuno',to:'tn',tab:'角笛',name:'角笛を作る',item:'角笛',sec:8,hire:28000,cost:8000,use:{kaku:1},steps:['先を切り落とす','穴をあける','吹き口を整える'],notes:[
  [1,'ホルンの先祖は動物の角','狩りでとった獣の角を吹いたのが、ホルンの始まりと考えられている。英語の「ホーン」は、今も角という意味。','ヤマハ','https://www.yamaha.com/ja/musical_instrument_guide/horn/structure/'],
  [8,'先だけは中まで詰まっている','角の中は空洞だけれど、先のほうは詰まっている。だから先を切り、空洞に届くまで穴をあける。','My Jewish Learning（英語）','https://www.myjewishlearning.com/article/how-to-make-a-shofar/'],
  [20,'今も同じように作られている','ユダヤ教の角笛「ショファー」は、今も本物の羊の角を温めて形を整え、先に吹き口をあけて作られる。','The Media Line（英語）','https://themedialine.org/?p=143945']]},
 {id:'bell',tab:'ベル',name:'ベルを作る',item:'ベル',sec:10,hire:90000,cost:15000,use:{mat:2},steps:['板を切る','継ぎ目をつなぐ','焼きなます','叩いて形を出す','型に沿わせる'],notes:[
  [1,'1枚の板からベルになる','伝統的な作り方では、1枚の板の端どうしをつなぎ、熱して、木づちで叩いて形にしていく。','ヤマハ（英語）',YE+'manufacturing/manufacturing002.html'],
  [8,'なぜ途中で熱するの？','金属は叩いたり曲げたりすると、硬く、もろくなる。だから加熱してやわらかさを戻し、また叩く。これが「焼きなまし」。','米国音響学会の記事（英語）','https://acoustics.org/pressroom/httpdocs/133rd/2amu4.html'],
  [25,'回しながら押し当てる','ベルを芯になる型と一緒に回し、へらで押しつけて沿わせる。力も技術もいる職人仕事。','ヤマハ・トランペット編（英語）','https://www.yamaha.com/en/musical_instrument_guide/trumpet/manufacturing'],
  [60,'焼きなましは1回じゃない','プロ向けのベルでは、硬くなった金属を戻すために7〜11回も焼きなますことがある。','The Fabricator（英語）','https://www.thefabricator.com/thefabricator/article/shopmanagement/brass-instrument-manufacturing-how-metal-makes-music']]},
 {id:'slide',tab:'スライド',name:'スライドを作る',item:'スライド',sec:9,hire:250000,cost:15000,use:{mat:1},steps:['管を引く','まっすぐか見る','平行か見る','手で直す'],notes:[
  [1,'「管引き」で精密な管に','薄くまっすぐな管を作る作業を管引きという。長さ約70cmに対して、厚みは約0.25mmしかない。','ヤマハ',Y+'manufacturing/'],
  [8,'0.2mmの曲がりも許されない','外管と内側の管のすき間は、半径で約0.1mm。端から端で0.2mm曲がるだけで使えなくなる。','ヤマハ',Y+'manufacturing/'],
  [25,'最後は人の目と手','機械で作った管も、平らな台に当てて職人が確かめる。ゆがみがあれば、手でわずかに力をかけて直す。','ヤマハ',Y+'manufacturing/']]},
 {id:'rot',tab:'ロータリー',name:'ロータリーを作る',item:'ロータリー',sec:9,hire:5000000,cost:20000,use:{mat:1},steps:['筒と弁を削り出す','管をつなぐ','すり合わせる','回り方を整える'],notes:[
  [1,'昔のホルンは手で音を変えた','弁がないころのホルンは、出せるのが自然倍音だけ。18世紀には、ベルに手を入れて音を変える吹き方が使われた。','ヤマハ','https://www.yamaha.com/ja/musical_instrument_guide/horn/structure/'],
  [8,'こすり合わせて作るすき間','弁と筒を、研磨剤をつけて一緒にこすり合わせる。残すすき間は0.005〜0.0075mm。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/horn/manufacturing/manufacturing002.html'],
  [20,'管は凍らせて曲げる','曲げる前に管の中へ水を入れて凍らせる。氷が内側から支えるので、管がつぶれにくい。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/horn/manufacturing']]},
 {id:'pis',tab:'ピストン',name:'ピストンを作る',item:'ピストン',sec:9,hire:6000000,cost:20000,use:{mat:1},steps:['穴をあける','中に管を通す','外側を削る','ケースに合わせる'],notes:[
  [1,'息の通り道は穴でできている','ピストン1本につき、6か所に正確な穴をあける。押すと穴の位置が変わり、息の通る道が切り替わる。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/trumpet/manufacturing/manufacturing003.html'],
  [8,'1本の中に3つの通路','あけた穴に管を通して、熱で接合する。小さな筒の中に、別々の息の道が3つ入っている。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/trumpet/manufacturing/manufacturing003.html'],
  [20,'すき間は髪の毛の約10分の1','ピストンとケースのすき間は約0.01mm。なめらかに動いて、息はもれにくい、ぎりぎりの寸法。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/trumpet/manufacturing/manufacturing002.html']]},
 {id:'wood',tab:'木の管',name:'木の管を作る',item:'木の管',sec:9,hire:1000000,cost:20000,use:{log:1},steps:['木を乾かす','中をくり抜く','油で磨く','音の穴をあける'],notes:[
  [1,'木は何年も乾かす','クラリネットに使うグラナディラは、自然乾燥と窯での乾燥を組み合わせ、数年かけて乾かす。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/clarinet/manufacturing/manufacturing002.html'],
  [8,'油で守る','専用の油で磨いてからふき取る。木の響きと手ざわりを残しながら、水分によるひび割れを防ぐ。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/clarinet/manufacturing/manufacturing002.html'],
  [20,'穴の内側も削る','音の穴は、管の内側の角まで削って形を整える。音色が大きく変わるので、最後は職人が手で合わせる。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/clarinet/manufacturing/manufacturing002.html']]},
 {id:'key',tab:'キー',name:'キーを作る',item:'キー',sec:9,hire:1000000,cost:20000,use:{mat:1},steps:['押しつぶす','形に切る','部品をつなぐ','メッキをかける'],notes:[
  [1,'つぶすと強くなる','強い力で押して形を作る「鍛造」。溶かして型に流す作り方より、丈夫で折れにくい。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/clarinet/manufacturing/manufacturing003.html'],
  [8,'はじめは2つだけだった','18世紀前半のクラリネットのキーはたった2つ。音程を安定させ、半音を吹きやすくするために増えていった。','ヤマハ','https://www.yamaha.com/ja/musical_instrument_guide/clarinet/structure/']]},
 {id:'big',tab:'大きな管',name:'大きな管を作る',item:'大きな管',sec:10,hire:60000000,cost:20000,use:{mat:1},steps:['円すいに丸める','つぶして曲げる','水でふくらませる'],notes:[
  [1,'ずっと太くなり続ける管','テューバの管は、抜き差しする部分をのぞいて、ベルに向かって少しずつ太くなっていく。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/tuba/mechanism/mechanism002.html'],
  [8,'わざとつぶして曲げる','太い管はそのままでは曲げにくい。いったん平たくつぶして、角ができないように曲げる。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/tuba/manufacturing'],
  [20,'水の力で元どおり','曲げた管を金型に入れ、片側をふさいで水を送り込む。水圧で内側からふくらみ、丸い管に戻る。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/tuba/manufacturing']]},
 {id:'hole',tab:'穴あき管',name:'穴あき管を作る',item:'穴あき管',sec:10,hire:80000000,cost:20000,use:{mat:1},steps:['油をぬる','穴のふちを引き出す','柱をはんだ付け'],notes:[
  [1,'金属なのに木管楽器','サックスは真鍮でできているけれど、リードで音を出し、穴を開け閉めして音を変えるので木管の仲間。','ヤマハ','https://www.yamaha.com/ja/musical_instrument_guide/saxophone/structure/'],
  [4,'フルートの穴は16個','フルートの本体にも、大小4種類、全部で16個の穴を引き出す。まっすぐな筒に近いのがフルート、先へ行くほど太くなるのがサックス。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/flute/manufacturing/manufacturing002.html'],
  [8,'ふちは内側から引っぱり出す','管の内側から外へ型を引き抜いて、穴のふちを立ち上げる。このふちに、穴をふさぐパッドがぴったり当たる。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/saxophone/manufacturing/manufacturing005.html'],
  [20,'キーを支える柱','管の上に小さな柱をはんだ付けする。たくさんのキーは、この柱に支えられて動く。','ヤマハ（英語）','https://www.yamaha.com/en/musical_instrument_guide/saxophone/manufacturing/manufacturing005.html']]},
 {id:'shop',tab:'お店',name:'お店',item:'販売',sec:10,hire:0,cost:12000,use:{},steps:['試奏してもらう','ケースに入れる','お渡しする'],notes:[
  [1,'ベルの材質で音の傾向が変わる','イエローブラスは明るく張りのある音、ゴールドブラスは幅のある豊かな音、と説明されることが多い。','ヤマハ',Y+'selection/']]}
];
const YM='https://www.yamaha.com/en/musical_instrument_guide/';
/** 楽器ごとの専門の職人。[hire, 手順3つ, 工程ノート]。asm=組み立て / fin=仕上げ */
const LINE={
 la:{fin:[110000,['やすりでならす','布で磨く','つやを出す'],[]]},
 tb:{asm:[250000,['部品をそろえる','管どうしをつなぐ','動きを確かめる'],[[1,'全部のばすと約2.7m','一般的なテナートロンボーンの管をまっすぐにすると約270cm。スライドを伸ばしきると約380cmになる。','ヤマハ（英語）',YE+'mechanism/mechanism006.html'],[10,'内側の管の先は少し太い','内側の管は全体が同じ太さではなく、先のほうだけ太くなっている。','ヤマハ（英語）',YE+'manufacturing/manufacturing003.html']]],
  fin:[250000,['やすりでならす','バフで磨く','ラッカーを塗る'],[[1,'磨きは2段階','やすりなどで表面をなめらかにしてから、研磨剤をつけた布「バフ」を高速で回して光らせる。','ヤマハ',Y+'selection/'],[10,'塗装は見た目だけじゃない','ラッカーやメッキの主な役目は、さびや汚れから守ること。音色にもわずかに影響するとされる。','ヤマハ',Y+'selection/']]]},
 tf:{asm:[50000000,['部品をそろえる','F管をつなぐ','親指の弁を確かめる'],[[1,'親指で管が長くなる','1839年ごろ、ライプツィヒの職人ザトラーが、親指で動かす弁をトロンボーンに付けた。押すと管が長くなり、低い音まで届く。','Vienna Symphonic Library（英語）','https://www.vsl.co.at/academy/brass/bass-trombone']]],
  fin:[50000000,['やすりでならす','バフで磨く','ラッカーを塗る'],[]]},
 cl:{asm:[800000,['部品をそろえる','キーをねじで留める','すき間を確かめる'],[[1,'すき間ゼロを目指す','キーがぐらつかないように整え、穴をふさぐパッドがぴったり閉じるように調整する。','ヤマハ（英語）',YM+'clarinet/manufacturing/manufacturing004.html']]],
  fin:[800000,['汚れをふく','キーを磨く','管を磨く'],[[1,'最後にもう一度光らせる','音や動きの検査を通ったら、キーと管をつやが出るまで磨いて出荷する。','ヤマハ（英語）',YM+'clarinet/manufacturing/manufacturing004.html']]]},
 fw:{asm:[700000,['分けた管をそろえる','キーを1つ付ける','管をつなぐ'],[[1,'はじめのキーは1つだけ','17世紀の後半、先へ行くほど細くなる管に、キーを1つ付けたフルートが現れた。今は「バロックフルート」と呼ばれる。','ヤマハ（英語）',YM+'flute/structure']]],
  fin:[700000,['汚れをふく','キーを磨く','管を磨く'],[]]},
 fl:{asm:[60000000,['管とキーをそろえる','キーを組み付ける','すき間を確かめる'],[[1,'まず仮に組んでみる','パッドを付けたキーを一度本体に合わせて、なめらかに動くか確かめる。それから頭の管と足の管をつなぐ。','ヤマハ（英語）',YM+'flute/manufacturing/manufacturing004.html']]],
  fin:[60000000,['キーを調整する','音程を合わせる','試し吹きする'],[[1,'部屋で休ませる','組んだフルートは、温度と湿度を一定にした部屋に置く。パッドと穴をなじませてから、細かい調整に入る。','ヤマハ（英語）',YM+'flute/manufacturing/manufacturing004.html']]]},
 hn:{asm:[5000000,['巻いた管をそろえる','やさしくはんだ付け','弁の回りを直す'],[[1,'無理な力は禁物','管が複雑に巻かれたホルンは、よけいな力をかけないように気をつけながら、はんだで組み立てる。','ヤマハ（英語）',YM+'horn/manufacturing']]],
  fin:[5000000,['表面をならす','バフで磨く','洗って塗る'],[[1,'ほこりのない部屋で塗る','磨いた楽器は一度洗い、ちりの入らない部屋で、静電気の力を使って塗装する。','ヤマハ（英語）',YM+'horn/manufacturing']]]},
 tp:{asm:[6000000,['部品をそろえる','はんだでつなぐ','息もれを調べる'],[[1,'部品ははんだで1本に','ベルや弁のケースなどの部品を、職人がはんだ付けでつないでいく。','ヤマハ（英語）',YM+'trumpet/manufacturing/manufacturing005.html']]],
  fin:[6000000,['やすりでならす','バフで磨く','静電気で塗る'],[[1,'静電気でむらなく','電気を帯びた塗料の粒を吹きつけると、楽器に引き寄せられて、均一な膜になる。','ヤマハ（英語）',YM+'trumpet/manufacturing/manufacturing005.html']]]},
 tu:{asm:[50000000,['太い管をそろえる','はんだでつなぐ','弁の動きを見る'],[]],
  fin:[50000000,['大きな面をならす','何度も磨く','塗って仕上げる'],[[1,'大きいほど磨くのは難しい','テューバのような大きな楽器を磨くには、とくに高い技術がいる。ベルは何度も磨き重ねる。','ヤマハ（英語）',YM+'tuba/manufacturing/manufacturing002.html'],[10,'くるみの殻で磨く','弁の部品は、くるみの殻を細かくした粉を入れた機械で磨かれることがある。','ヤマハ（英語）',YM+'tuba/manufacturing/manufacturing002.html']]]},
 sx:{asm:[70000000,['本体とベルを合わせる','キーを組み付ける','息もれを調べる'],[[1,'塗ってから組み立てる','サックスは、本体やベルを先に塗装する。そのあとで、たくさんのキーを組み付けていく。','ヤマハ（英語）',YM+'saxophone/manufacturing/manufacturing007.html']]],
  fin:[70000000,['キーを調整する','音程を合わせる','試し吹きする'],[[1,'最後は音で確かめる','ねじ回しで細かく調整し、チューナーで音程を合わせ、実際に吹いて確かめてから出荷する。','ヤマハ（英語）',YM+'saxophone/manufacturing/manufacturing007.html']]]}};
/** 楽器の種類。parts=必要な部品（先頭が固有の工程） / short=短い名前 / res=解放に必要な研究 / old=この楽器に進化して置きかわる先祖 / price=売値の倍率 / oct・wave=試奏の音の高さと音色 */
const KINDS=[
 {id:'tn',name:'角笛',parts:['tsuno'],price:.4,oct:.75,wave:'triangle'},
 {id:'la',name:'まっすぐなラッパ',short:'ラッパ',parts:['bell'],res:'metal',price:.8,oct:1},
 {id:'tb',name:'トロンボーン',parts:['bell','slide'],res:'slide',price:1.1,oct:1},
 {id:'tf',name:'テナーバストロンボーン',short:'テナーバス',parts:['rot','bell','slide'],res:'fvalve',old:'tb',price:2.2,oct:.75},
 {id:'cl',name:'クラリネット',parts:['wood','key'],res:'clarinet',price:1.2,oct:2,wave:'square'},
 {id:'fw',name:'木のフルート',parts:['wood','key'],res:'flute',price:1.1,oct:2,wave:'triangle'},
 {id:'fl',name:'フルート',parts:['hole','key'],res:'silver',old:'fw',price:1.9,oct:2,wave:'triangle'},
 {id:'hn',name:'ホルン',parts:['rot','bell'],res:'rotary',old:'tn',price:1.5,oct:1,wave:'triangle'},
 {id:'tp',name:'トランペット',parts:['pis','bell'],res:'piston',old:'la',price:1.3,oct:2},
 {id:'tu',name:'テューバ',parts:['big','pis','bell'],res:'tuba',price:2.4,oct:.5},
 {id:'sx',name:'サックス',parts:['hole','key','bell'],res:'sax',price:2,oct:1,wave:'square'}];
const kindOf=id=>KINDS.find(k=>k.id===id);
/** 専門の組み立て・仕上げを工程として加える。base=種類 / kind=楽器 / to=できたら並べる棚 */
for(const k of KINDS){const L=LINE[k.id],s=k.short||k.name;if(!L)continue;const all=Object.fromEntries(k.parts.map(p=>[p,1]));
 if(L.asm)STAGES.push({id:'asm_'+k.id,base:'asm',kind:k.id,tab:s+'の組立',lab:s,name:s+'の組み立て',item:'組み立て',sec:9,hire:L.asm[0],cost:20000,use:all,steps:L.asm[1],notes:L.asm[2]});
 STAGES.push({id:'fin_'+k.id,base:'fin',kind:k.id,to:k.id,tab:s+'の仕上げ',lab:s,name:s+'の仕上げ',item:k.name,sec:9,hire:L.fin[0],cost:20000,use:L.asm?{['asm_'+k.id]:1}:all,steps:L.fin[1],notes:L.fin[2]})}
STAGES.push(STAGES.splice(STAGES.findIndex(g=>g.id==='shop'),1)[0]);
const gOf=id=>STAGES.find(g=>g.id===id);
/** 仲間の楽器：研究すると、同じ職人が3本に1本ずつ作る（1つの楽器に2種類まで）。oct=試奏の高さの倍率。of=もとの楽器 / nick=棚での呼び名 / up=売値の倍率。ここに足すと付加価値が増える */
const KIN=[
 {res:'k_bt',of:['tb','tf'],name:'バストロンボーン',nick:'バス',up:2.5,oct:.75},
 {res:'k_ec',of:['cl'],name:'エスクラリネット',nick:'エス',up:2.2,oct:1.33},
 {res:'k_bc',of:['cl'],name:'バスクラリネット',nick:'バス',up:2.8,oct:.5},
 {res:'k_pc',of:['fl'],name:'ピッコロ',nick:'ピッコロ',up:2.2,oct:2},
 {res:'k_dh',of:['hn'],name:'ダブルホルン',nick:'ダブル',up:2.5},
 {res:'k_co',of:['tp'],name:'コルネット',nick:'コルネット',up:2.5},
 {res:'k_ct',of:['tu'],name:'コントラバステューバ',nick:'コントラ',up:2.5,oct:.75},
 {res:'k_ss',of:['sx'],name:'ソプラノサックス',nick:'ソプラノ',up:2.4,oct:2},
 {res:'k_bs',of:['sx'],name:'バリトンサックス',nick:'バリトン',up:2.8,oct:.5}];
/** 時代。cost=この時代へ進む費用 / max=弟子のレベル上限 / base=弟子が最初からもつレベル / fame=お客さんの倍率（工房の評判） / story=進んだときに読める話 */
const ERAS=[
 {name:'角笛の時代',year:'大昔',max:4,base:1,fame:1,cost:0,story:'楽器の始まりは、身近なものだった。狩りでとった動物の角を吹いて、遠くの仲間に合図を送っていたと考えられている。'},
 {name:'ラッパの時代',year:'古代',max:6,base:2,fame:1.5,cost:45000,story:'古代の人は、木や骨、金属など、いろいろな素材でラッパを作った。ギリシャやローマでは、行進する軍隊の楽器になる。'},
 {name:'スライドの時代',year:'15世紀ごろ',max:9,base:3,fame:2.2,cost:200000,story:'トロンボーンは15世紀の中ごろに生まれたといわれる。管そのものを伸び縮みさせて音を変える、今と同じ仕組み。'},
 {name:'キーの時代',year:'18世紀',max:12,base:5,fame:3.2,cost:1200000,story:'ドイツのニュルンベルクで、デンナーがクラリネットを作ったとされる。管にあけた穴を、指とキーでふさいで音を変える。'},
 {name:'バルブの時代',year:'1814年から',max:16,base:7,fame:4.6,cost:12000000,story:'シュテルツェルがバルブつきのホルンを発表。スライドがなくても、金管楽器がいろいろな音を出せるようになっていく。'},
 {name:'大発明の時代',year:'1835年から',max:20,base:9,fame:6.5,cost:250000000,story:'1835年にバス・テューバ、1846年にサクソフォンが特許になった。大きな低音と、金属でできた木管楽器が加わる。'}];
/** 研究。era=研究できる時代 / way=brass金管・wood木管・both共通 / cost=ひらめき / speed・price・zone・mix=効果 */
const RES=[
 {id:'warm',era:0,way:'both',name:'角を温める研究',cost:15,speed:{tsuno:1.5},fx:'角笛作りが1.5倍速',why:'角は温めるとやわらかくなる。火かげんを覚えて、形を整えやすくする。'},
 {id:'metal',era:1,way:'brass',name:'金属の管の研究',cost:30,fx:'まっすぐなラッパを解放（角笛の2倍の売値）',why:'角の大きさには限りがある。金属の板を丸めれば、好きな長さの管が作れる。'},
 {id:'slide',era:2,way:'brass',name:'スライドの研究',cost:70,fx:'トロンボーンを解放（売値1.1倍の楽器）',why:'ラッパは決まった音しか出せない。管を二重にして伸び縮みさせれば、間の音も出せる。'},
 {id:'anneal',era:1,way:'brass',name:'焼きなましの研究',cost:40,speed:{bell:1.5},fx:'ベル作りが1.5倍速',why:'叩いて硬くなった金属を、いつ、どれだけ熱して戻すか。その見きわめを磨く。'},
 {id:'straight',era:2,way:'brass',name:'まっすぐな管の研究',cost:110,speed:{slide:1.5},fx:'スライド作りが1.5倍速',why:'外管と内側の管を、ぴったり平行に仕上げる方法を探る。'},
 {id:'rhythm',era:0,way:'both',name:'道具の手入れの研究',cost:25,zone:1.4,fx:'会心の光る範囲が1.4倍',why:'よく手入れした道具は手になじみ、ねらった所に力が入る。'},
 {id:'sacred',era:3,way:'brass',name:'教会の響きの研究',cost:220,price:1.2,fx:'売値が1.2倍',why:'18世紀のトロンボーンは、おもに教会で活躍した。人の声に近い音域で、重なると荘厳に響く。'},
 {id:'clarinet',era:3,way:'wood',name:'穴とキーの研究',cost:220,fx:'クラリネットを解放（売値1.2倍の楽器）',why:'管の長さを変える代わりに、穴を開け閉めして音を変える。金管とはまったく違う考え方。'},
 {id:'flute',era:3,way:'wood',name:'横笛の研究',cost:200,fx:'木のフルートを解放（売値1.1倍の楽器）',why:'リードを使わず、穴のふちに息を当てて音を出す。木の管とキーは、クラリネットの職人と分け合える。'},
 {id:'solder',era:3,way:'both',name:'組み立ての研究',cost:300,speed:{asm:1.5},fx:'組み立てが1.5倍速',why:'部品どうしを、すき間なく正確に合わせる手順を身につける。'},
 {id:'rotary',era:4,way:'brass',name:'ロータリーの研究',cost:400,fx:'角笛がホルンに進化（売値1.5倍の楽器）',why:'ベルに手を入れて音を変えていたホルンに、弁がつく。回る弁で、息の通り道を一瞬で切り替える。'},
 {id:'piston',era:4,way:'brass',name:'ピストンの研究',cost:600,fx:'ラッパがトランペットに進化（売値1.3倍の楽器）',why:'それまでのトランペットは自然倍音しか出せなかった。上下に動く弁で、その限界を超える。'},
 {id:'gold',era:4,way:'brass',name:'ゴールドブラスの研究',cost:700,price:1.25,fx:'売値が1.25倍',why:'銅の割合を増やした真鍮。幅のある豊かな音になると説明される。'},
 {id:'dry',era:4,way:'wood',need:'clarinet',name:'木の乾燥の研究',cost:500,speed:{wood:1.5},fx:'木の管作りが1.5倍速',why:'自然の風と窯を使い分けて、ひび割れにくい木に育てる。'},
 {id:'mix',era:4,way:'both',name:'品ぞろえの研究',cost:900,mix:1,fx:'品ぞろえボーナスが2倍',why:'いろいろな楽器を並べて、お客さんが比べられる店にする。'},
 {id:'k_bt',era:2,way:'brass',need:'slide',cost:160,name:'低いトロンボーンの研究',fx:'3本に1本がバストロンボーンに（売値2.5倍）',why:'トロンボーンは早くから、低い音を受けもつ大きな仲間も作られていた。高さの違う何本かで、合唱のように重ねる。'},
 {id:'k_dh',era:5,way:'brass',need:'rotary',cost:2200,name:'二つの管の研究',fx:'3本に1本がダブルホルンに（売値2.5倍）',why:'長さの違う管を1本に組み合わせて、弁で切り替える。19世紀の末に登場する、今のホルンの主流。'},
 {id:'k_co',era:4,way:'brass',need:'piston',cost:900,name:'郵便ラッパの研究',fx:'3本に1本がコルネットに（売値2.5倍）',why:'1820年代のフランスで、郵便馬車のラッパに弁を付けて生まれた。先へ行くほど太くなる管で、トランペットよりやわらかい音。'},
 {id:'k_ec',era:4,way:'wood',need:'clarinet',cost:900,name:'小さなクラリネットの研究',fx:'3本に1本がエスクラリネットに（売値2.2倍）',why:'短い管で、鋭く明るい高音が出る。ベルリオーズは1830年の「幻想交響曲」の終わりの楽章で、目立つ役をまかせた。'},
 {id:'k_bc',era:5,way:'wood',need:'clarinet',cost:2600,name:'低いクラリネットの研究',fx:'3本に1本がバスクラリネットに（売値2.8倍）',why:'1838年にアドルフ・サックスがキーを増やし、まっすぐな管をもつ今に近い形にした。'},
 {id:'k_ct',era:5,way:'brass',need:'tuba',cost:5000,name:'さらに低い管の研究',fx:'3本に1本がコントラバステューバに（売値2.5倍）',why:'BやCの調の大きなテューバ。Bのものは管の長さが約5.5mにもなる。'},
 {id:'k_bs',era:5,way:'wood',need:'sax',cost:6000,name:'大きなサックスの研究',fx:'3本に1本がバリトンサックスに（売値2.8倍）',why:'サックスは、高い音から低い音まで同じ仕組みの家族として作られた。その低音の柱。'},
 {id:'k_ss',era:5,way:'wood',need:'sax',cost:5000,name:'小さなサックスの研究',fx:'3本に1本がソプラノサックスに（売値2.4倍）',why:'高い音を受けもつサックス。今の楽器はBの調で、まっすぐな形のものが多い。'},
 {id:'k_pc',era:5,way:'wood',need:'silver',cost:4000,name:'小さなフルートの研究',fx:'3本に1本がピッコロに（売値2.2倍）',why:'管の長さはフルートのおよそ半分。1オクターブ高い音で、合奏のいちばん上を飛ぶ。'},
 {id:'silver',era:5,way:'wood',need:'flute',cost:2400,name:'金属のフルートの研究',fx:'木のフルートがフルートに進化（売値1.9倍の楽器）',why:'ベームが1847年に、金属の管にたくさんのキーを付けたフルートを発表した。今のフルートのもとになった形。'},
 {id:'fvalve',era:5,way:'brass',need:'rotary',cost:2000,name:'F管の研究',fx:'トロンボーンがテナーバスに進化（売値2.2倍の楽器）',why:'1839年に登場した、親指で動かす弁。押すと管が長くなって4度低い調に変わり、スライドだけでは届かなかった音が出せる。'},
 {id:'tuba',era:5,way:'brass',need:'piston',cost:2500,name:'大きな管の研究',fx:'テューバを解放（売値2.4倍の楽器）',why:'1835年にプロイセンで特許になった、金管の低音の柱。'},
 {id:'sax',era:5,way:'wood',need:'clarinet',cost:3500,name:'金属の木管の研究',fx:'サックスを解放（売値2倍の楽器）',why:'アドルフ・サックスが1840年代に考案。金管のベルと木管のキーが、1本の楽器で出会う。'},
 {id:'boehm',era:5,way:'wood',need:'clarinet',name:'ベーム式の研究',cost:3000,speed:{key:1.5},fx:'キー作りが1.5倍速',why:'ベームの考えをもとに、クローゼが19世紀半ばに完成させたキーの仕組み。今の標準になった。'},
 {id:'hall',era:5,way:'both',name:'大きな舞台の研究',cost:4000,price:1.3,fx:'売値が1.3倍',why:'楽器の仲間が増えた分、合奏で映える音を研究する。'}];
/** 最後の時代に、ひらめきで何度でも進められる研究。n段階目の費用=base×g^n / of=対象の楽器（なければ全楽器） / up=1段階ごとの売値の倍率 / lift=弟子の上限の伸び / max=段階の上限 */
const ADV=[
 {id:'case',name:'ケースの開発',base:6000,g:1.7,up:1.5,why:'がんじょうで、軽くて、運びやすいケースを作る。大事な楽器を守れると、どの楽器も喜ばれる。'},
 {id:'master',name:'匠の技',base:10000,g:2.5,lift:2,max:5,why:'長く働いた職人どうしで、技を教え合う。余ったお金で、弟子をもっと育てられるようになる。'},
 {id:'tf',of:'tf',name:'バランサー',base:4000,g:1.7,up:2,why:'主管の抜差の近くに付ける重り。スライドの重さとつり合って、構えやすくなる。'},
 {id:'tp',of:'tp',name:'ワウワウミュート',base:4000,g:1.7,up:2,why:'ベルの口をコルクでふさぐ金属のミュート。手で開け閉めすると「ワウワウ」と鳴る。ハーマンミュートとも呼ばれる。'},
 {id:'hn',of:'hn',name:'取り外せるベル',base:4000,g:1.7,up:2,why:'ベルをねじで外せるようにする。大きなホルンが、薄いケースに収まる。'},
 {id:'tu',of:'tu',name:'テューバの台',base:4000,g:1.7,up:2,why:'座って吹くとき、楽器の重さを受け止める台。体に合った高さで構えられる。'},
 {id:'cl',of:'cl',name:'リガチャー',base:4000,g:1.7,up:2,why:'リードをマウスピースに留める道具。昔はひもを巻いていた。ミュラーという奏者が金属の輪を考えたとされる。'},
 {id:'fl',of:'fl',name:'金の吹き口',base:4000,g:1.7,up:2,why:'唇を当てる板と管をつなぐ小さな部品を、金で作る。音が生まれる場所なので、小さくても響きが変わるといわれる。'},
 {id:'sx',of:'sx',name:'ネックストラップ',base:4000,g:1.7,up:2,why:'首から楽器を下げるひも。重さを支えて、指を自由に動かせるようにする。'}];
const MIX=.06,RP_SALE=2,RP_CRIT=1;
/* ===== 2. 状態と計算 ===== */
const KEY='trombone-koubou-v1',$=i=>document.getElementById(i);
/** 新しいゲームの状態。s[id]={lv:レベル(0は手作業、1以上で自動),p:進み0〜1,busy:作業中,stock:在庫,made:累計,k:楽器別の在庫,now:作業中の楽器,last:前に作った楽器} / rp=ひらめき / res=済んだ研究 */
const fresh=()=>({ver:5,sold:{},got:{},t:0,marks:{},adv:{},money:0,rp:0,era:0,res:{},at:Date.now(),s:Object.fromEntries(STAGES.map(g=>[g.id,{lv:g.id==='shop'?1:0,p:0,busy:false,stock:0,made:0,k:{},now:null,last:null}]))});
let S=fresh(),tab='kaku',fast=false,drawn='',msg=0,armed=0,tapAt=0;
const done=()=>RES.filter(q=>S.res[q.id]);
const isOpen=k=>!k.res||!!S.res[k.res];
/** くり返し研究：今の段階 / 次の費用 / できるか */
const advLv=id=>S.adv?.[id]||0,advCost=q=>Math.round(q.base*q.g**advLv(q.id)/100)*100;
const advOn=q=>S.era===ERAS.length-1&&(!q.of||active(kindOf(q.of))),canAdv=q=>advOn(q)&&!(advLv(q.id)>=q.max)&&S.rp>=advCost(q);
/** 楽器ごとの売値の倍率（アタッチメントこみ） / 今の弟子の上限 */
const worth=k=>kindOf(k).price*2**advLv(k),topLv=()=>ERAS[S.era].max+2*advLv('master');
/** 今作っている楽器。子孫の楽器が生まれたら、先祖はもう作らない（同じ系統の職人が二重にならないように） */
const active=k=>isOpen(k)&&!KINDS.some(q=>q.old===k.id&&isOpen(q));
/** 先祖の職人が、レベルを保ったまま新しい楽器の職人になる */
const HEIR={fl:{asm_fl:'asm_fw',fin_fl:'fin_fw'},hn:{asm_hn:'kaku',fin_hn:'tsuno'},tp:{fin_tp:'fin_la'},tf:{asm_tf:'asm_tb',fin_tf:'fin_tb'}};
const evolve=k=>{const h=HEIR[k.id];for(const i in h)S.s[i].lv=Math.max(S.s[i].lv,S.s[h[i]].lv)};
/** 今使える工程：材料とお店、解放した楽器に必要な部品、その楽器の専門職人 */
const live=()=>{const o=KINDS.filter(active),a=STAGES.filter(g=>!g.raw&&(g.id==='shop'||(g.kind?active(kindOf(g.kind)):o.some(k=>k.parts.includes(g.id)))));return[...STAGES.filter(g=>g.raw&&a.some(q=>q.use[g.id])),...a]};
/** 1レベルごとの伸び。宣伝は少し大きい */
const grow1=g=>g.id==='shop'?1.27:SPEED;
/** 1秒に進む量。材料や共有の部品は使う工程が増えるほど速く作れ、お店は種類が多いほどお客さんが来る */
const rate=g=>grow1(g)**(S.s[g.id].lv-1)/g.sec*done().reduce((a,q)=>a*(q.speed?.[g.base||g.id]||1),1)*(g.raw?Math.max(1,live().filter(q=>q.use[g.id]).length):!g.kind&&g.id!=='shop'?.5+.5*Math.max(1,live().filter(q=>q.use[g.id]).length):g.id==='shop'?(.7+.3*KINDS.filter(active).length)*ERAS[S.era].fame:1);
const shelf=k=>S.s.shop.k[k]||0;
/** その楽器で作れる仲間（研究済みのもの） / 棚にある仲間の数 */
const kin=k=>KIN.filter(q=>q.of.includes(k)&&S.res[q.res]),kinShelf=(k,r)=>S.s.shop.v?.[k]?.[r]||0;
/** 棚から1本取る：仲間の割合に合わせて選ぶ。ふつうの楽器ならnull */
const draw=k=>{let r=Math.random()*shelf(k);for(const q of KIN)if(q.of.includes(k)&&(r-=kinShelf(k,q.res))<0)return q;return null};
/** 次に売れる楽器：棚にある物から順番に */
const pick=()=>{const at=KINDS.findIndex(k=>k.id===S.s.shop.last);for(let i=1;i<=KINDS.length;i++){const k=KINDS[(at+i)%KINDS.length];if(shelf(k.id)>0)return k.id}return null};
/** 品ぞろえボーナス：棚に並ぶ種類が1つ増えるごとに売値が6%（研究後は12%）上がる */
const variety=()=>1+MIX*(S.res.mix?2:1)*Math.max(0,KINDS.filter(k=>shelf(k.id)>0).length-1);
const upCost=g=>!S.s[g.id].lv?g.hire:Math.round(g.cost*COST**(S.s[g.id].lv-1)/100)*100;
const maxed=g=>S.s[g.id].lv>=topLv();
const cap=g=>10+S.s[g.id].lv*5;
/** どの工程でも5レベルごとに売値が5%上がる */
const price=()=>Math.round(PRICE*1.05**STAGES.reduce((a,g)=>a+Math.floor(S.s[g.id].lv/5),0)*done().reduce((a,q)=>a*(q.price||1),1)*1.5**advLv('case')/100)*100;
const nameOf=id=>STAGES.find(x=>x.id===id).item;
const lack=g=>{if(g.id==='shop')return pick()?[]:['売る楽器'];const l=Object.entries(g.use).filter(([k,n])=>S.s[k].stock<n).map(([k])=>nameOf(k));return l.length>2?['部品']:l};
const full=g=>!g.to&&g.id!=='shop'&&S.s[g.id].stock>=cap(g);
/** できた物が向かう先（部品は使う楽器の数だけある） */
const edges=id=>{const g=gOf(id);return id==='shop'?[]:g.to?['shop']:live().filter(q=>q.use[id]).map(q=>q.id)};
/** 1工程に作業量tを与える（1で1個完成）。完成した楽器はお店の棚に積まれる */
function work(g,t){const x=S.s[g.id],shop=g.id==='shop';
 while(t>1e-9){
  if(!x.busy){if(full(g)||lack(g).length)return;for(const k in g.use)S.s[k].stock-=g.use[k];if(shop){const k=x.now=pick(),v=draw(k);S.pay=Math.round(price()*worth(k)*variety()*(v?.up||1));x.k[k]--;if(v)x.v[k][v.res]--;x.kin=v?.name||''}x.busy=true;x.p=0}
  const need=1-x.p;if(t<need-1e-6){x.p+=t;return}
  t-=need;x.p=0;x.busy=false;const n=g.out||1;x.made+=n;
  if(shop){S.money+=S.pay;const y=x.kin||kindOf(x.now).name;S.got[y]=(S.got[y]||0)+S.pay;S.rp+=RP_SALE;S.sold[x.now]=(S.sold[x.now]||0)+1;x.last=x.now}else if(g.to){const k=S.s.shop.k;k[g.to]=(k[g.to]||0)+n;const q=kin(g.to)[x.made%3];if(q){const v=S.s.shop.v||(S.s.shop.v={}),o=v[g.to]||(v[g.to]={});o[q.res]=(o[q.res]||0)+1}}else x.stock+=n;
 }}
/** 全工程をsec秒進める。作る側を先に動かし、共有の部品は棚に少ない楽器の職人から順に渡す */
function advance(sec){const a=live(),raw=a.filter(g=>g.raw),mk=a.filter(g=>!g.kind&&!g.raw),ln=a.filter(g=>g.kind),n=g=>shelf(g.kind)+(g.base==='asm'?S.s[g.id].stock:0);while(sec>0){const d=Math.min(1,sec);for(const g of[...raw,...mk.sort((p,q)=>S.s[p.id].stock-S.s[q.id].stock),...ln.map(g=>[Math.floor(Math.log2(n(g)+1)),S.s[g.id].made,g]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(z=>z[2])])if(S.s[g.id].lv)work(g,d*rate(g));sec-=d}}
/** 長い留守の分を進める：はじめの20分は細かく計算し、残りは同じ調子が続いたとみなす */
function leap(sec){if(sec<=1200){advance(sec);return}advance(600);const a=JSON.parse(JSON.stringify(S));advance(600);const r=(sec-1200)/600,ex=(o,p,k,top=Infinity)=>{o[k]=Math.max(0,Math.min(top,Math.round(o[k]+(o[k]-(p?.[k]||0))*r)))};
 ex(S,a,'money');ex(S,a,'rp');for(const m of['sold','got'])for(const k in S[m])ex(S[m],a[m],k);
 for(const g of STAGES){const x=S.s[g.id],p=a.s[g.id];ex(x,p,'made');ex(x,p,'stock',Math.max(x.stock,cap(g)))}
 const h=S.s.shop,p=a.s.shop;for(const k in h.k)ex(h.k,p.k,k);for(const k in h.v||{})for(const j in h.v[k])ex(h.v[k],p.v?.[k],j,h.k[k]||0)}
/** 番付用の記録：遊んだ時間と、節目に着いた時間 */
const clock=dt=>{S.t+=dt;if(!S.marks.all&&KINDS.every(isOpen))S.marks.all=S.t};
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0);
/** 閉店セールで残った在庫がひらめきに変わる量 */
const farewell=()=>Math.floor(KINDS.reduce((a,k)=>a+shelf(k.id),0)/10);
/** 時代を進めて工房を建て直す。
 * リセット：お金・在庫・レベル / 引き継ぎ：研究・ひらめき・ノート・弟子（新しい基本レベルで残る） */
function reborn(){const keep=live().map(g=>g.id);S.rp+=farewell();S.era++;S.marks[S.era]=S.t;S.money=0;const b=ERAS[S.era].base;
 for(const g of STAGES)Object.assign(S.s[g.id],{lv:g.id==='shop'?1:keep.includes(g.id)?b:0,stock:0,busy:false,p:0,now:null});S.s.shop.k={};S.s.shop.v={}}
/** 今のお金で何レベル上げられるか */
function bulk(g){const x=S.s[g.id],lv=x.lv;let n=0,sum=0;while(x.lv&&!maxed(g)&&sum+upCost(g)<=S.money){sum+=upCost(g);x.lv++;n++}x.lv=lv;return{n,sum}}
