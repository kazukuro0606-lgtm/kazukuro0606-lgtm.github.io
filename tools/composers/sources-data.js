/**
 * @file sources-data.js
 * @description 作曲家24名の確認済み一次ソース（公式サイト・公式記念館・大学/国立アーカイブ・公式出版社）
 *
 * ポリシー:
 * - Web 検索で実在を確認できた公式機関・公式サイトのみを記載。
 * - 書簡・自筆譜の個別ページ番号や演奏論文献の詳細裏取りが必要な項目は
 *   Notion の Claude 精査タスクで管理し、確認でき次第ここへ追記する。
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ComposerSources = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** @type {Record<string, Array<{label: string, url: string, note: string}>>} */
  const COMPOSER_SOURCES = {
    bach: [
      { label: 'Bach-Archiv Leipzig（ライプツィヒ・バッハ資料館 公式）', url: 'https://www.bach-leipzig.de/', note: 'バッハの生涯・作品・自筆譜研究の一次アーカイブ' }
    ],
    handel: [
      { label: 'Stiftung Händel-Haus Halle（ハレ・ヘンデル生家博物館 公式）', url: 'https://haendelhaus.de/', note: 'ヘンデルの生涯・作品資料を収蔵する公式博物館' }
    ],
    haydn: [
      { label: 'Haydn-Haus Eisenstadt（アイゼンシュタット・ハイドンハウス 公式）', url: 'https://haydnhaus.at/', note: 'エステルハージ家時代の資料を展示する公式記念館' }
    ],
    mozart: [
      { label: 'Internationale Stiftung Mozarteum（国際モーツァルテウム財団 公式）', url: 'https://mozarteum.at/', note: '新モーツァルト全集・書簡・自筆譜の一次研究機関' }
    ],
    beethoven: [
      { label: 'Beethoven-Haus Bonn（ボン・ベートーヴェンハウス 公式）', url: 'https://www.beethoven.de/', note: '自筆譜・書簡・会話帳のデジタルアーカイブを公開' }
    ],
    mendelssohn: [
      { label: 'Felix-Mendelssohn-Bartholdy-Stiftung（ライプツィヒ・メンデルスゾーンハウス 公式）', url: 'https://www.mendelssohn-stiftung.de/', note: 'メンデルスゾーンの生涯・作品研究の公式財団' }
    ],
    wagner: [
      { label: 'Richard Wagner Museum Bayreuth（バイロイト・ワーグナー博物館 公式）', url: 'https://www.wagnermuseum.de/', note: 'ヴァーンフリート荘・ワーグナー国立アーカイブ公式' }
    ],
    verdi: [
      { label: 'Museo Nazionale Giuseppe Verdi（イタリア文化省の案内ページ）', url: 'https://cultura.gov.it/luogo/museo-nazionale-giuseppe-verdi', note: 'ヴェルディ国立博物館の公式案内（※詳細文献は精査予定）' }
    ],
    brahms: [
      { label: 'Brahms-Institut an der Musikhochschule Lübeck（リューベック・ブラームス研究所 公式）', url: 'https://www.brahms-institut.de/', note: '自筆譜・初版譜・書簡コレクションの公式研究機関' }
    ],
    tchaikovsky: [
      { label: 'Tchaikovsky Research（チャイコフスキー研究アーカイブ）', url: 'https://en.tchaikovsky-research.net/wiki/Main_Page', note: '作品カタログ・書簡・日記の一次資料データベース' }
    ],
    dvorak: [
      { label: 'Antonín Dvořák Museum — National Museum Prague（プラハ国立博物館 公式）', url: 'https://www.nm.cz/en/visit-us/buildings/antonin-dvorak-museum', note: 'ドヴォルザークの自筆譜・遺品を収蔵する国立博物館' }
    ],
    elgar: [
      { label: 'The Elgar Society（エルガー協会 公式）', url: 'https://www.elgar.org/', note: 'エルガーの生涯・作品・研究資料の公式協会' }
    ],
    mahler: [
      { label: 'Internationale Gustav Mahler Gesellschaft（国際グスタフ・マーラー協会 公式）', url: 'https://www.gustav-mahler.org/', note: '全集校訂・マーラー研究の公式学会' }
    ],
    debussy: [
      { label: 'フランス国立図書館の書誌（Debussy, Correspondance 1872–1918）', url: 'https://catalogue.bnf.fr/ark:/12148/cb40029124b', note: 'ドビュッシーの書簡全集（Gallimard、2005年）の書誌情報' }
    ],
    strauss: [
      { label: 'Richard-Strauss-Institut Garmisch-Partenkirchen（R.シュトラウス研究所 公式）', url: 'https://www.richard-strauss-institut.de/', note: 'ガルミッシュ＝パルテンキルヒェンの公式研究機関・博物館' }
    ],
    ravel: [
      { label: 'Montfort-l\'Amaury 公式（ラヴェル記念館 Le Belvédère）', url: 'https://www.montfortlamaury.fr/', note: 'ラヴェル晩年の邸宅記念館の公式案内' }
    ],
    shostakovich: [
      { label: 'DSCH Publishers（ショスタコーヴィチ新全集 公式出版社）', url: 'https://shostakovich.ru/', note: '自筆譜に基づく全150巻の新全集を刊行する公式出版社' },
      { label: 'Centre Chostakovitch de Paris（パリ・ショスタコーヴィチセンター）', url: 'https://chostakovitch.org/', note: '資料・カタログ研究アーカイブ' }
    ],
    sousa: [
      { label: 'United States Marine Band — John Philip Sousa Archive（アメリカ海兵隊バンド 公式）', url: 'https://www.marineband.marines.mil/', note: 'スーザの全行進曲アーカイブ・公式歴史資料' }
    ],
    holst: [
      { label: 'The Holst Foundation（ホルスト財団 公式）', url: 'https://holstfoundation.org/', note: 'ホルストの遺産・作品管理を行う公式財団' },
      { label: 'The Gustav Holst Website', url: 'https://gustavholst.org/', note: '作品・生涯の専門アーカイブ' }
    ],
    grainger: [
      { label: 'Grainger Museum — The University of Melbourne（メルボルン大学 グレインジャー博物館 公式）', url: 'https://grainger.unimelb.edu.au/', note: 'グレインジャー本人が設立した一次資料博物館' }
    ],
    reed: [
      { label: 'C.L. Barnhouse Company「Alfred Reed」', url: 'https://barnhouse.com/composer/alfred-reed/', note: '楽譜出版社による経歴と作品の一覧' },
      { label: 'University of Miami Libraries「Alfred Reed papers」', url: 'https://atom.library.miami.edu/asm0436', note: '教えていたマイアミ大学の図書館にある、楽譜資料の目録' }
    ],
    sparke: [
      { label: 'Philip Sparke Official Website（フィリップ・スパーク公式サイト）', url: 'https://philipsparke.com/biography', note: '本人公式サイトのプロフィール・作品一覧' }
    ],
    barnes: [
      { label: 'University of Kansas（カンザス大学 公式）', url: 'https://music.ku.edu/people/james-barnes', note: 'ジェームズ・バーンズ名誉教授の所属大学' }
    ],
    hoshina: [
      { label: '保科洋 オフィシャルウェブサイト（公式プロフィール）', url: 'https://hoshina-music.com/profile', note: '本人公式サイトのプロフィール・作品・音楽表現論案内' }
    ]
  };

  return COMPOSER_SOURCES;
});
