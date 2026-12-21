/**
 * kazumuse Webスイート 共通 計測（GA4）＆広告（AdSense / PR）設定
 * ここ1ファイルを編集するだけで全9ページに一括反映されます。
 *
 * 【ステップ1：今すぐ使える無料アクセス計測（GA4）】
 *   1. Google Analytics 4 で測定ID（例："G-XXXXXXXXXX"）を発行
 *   2. 下の GA4_MEASUREMENT_ID に貼り付けて push するだけで全9ページ計測ON！
 *      （※空文字 "" の間は外部通信を一切行いません）
 *
 * 【ステップ2：今は0円運用（github.io のまま）】
 *   ADSENSE_ENABLED: false のままでOK！
 *   各ツール・コラム下部のスロットには、操作の邪魔にならない
 *   「kazumuse BOOTH教材・おすすめ枠（PR表記つき）」が表示されます。
 *
 * 【ステップ3：月3,000PV目安 → 独自ドメイン接続＆Google AdSense 運用】
 *   1. ADSENSE_ENABLED を true に変更
 *   2. ADSENSE_CLIENT に発行された "ca-pub-XXXXXXXXXXXXXXXX" を入力
 *   3. SLOTS の各スロットID（例："1234567890"）を入力
 *   4. ads.txt.template を元にルートへ ads.txt を配置して公開！
 */
window.KAZUMUSE_MONETIZE = {
  // ▼ GA4 測定ID（発行したら "G-XXXXXXXXXX" を入力。空文字なら無効）
  GA4_MEASUREMENT_ID: "G-7KJD85GNWF",

  // ▼ Google AdSense 設定（独自ドメイン取得＆審査通過後に true へ）
  ADSENSE_ENABLED: false,
  ADSENSE_CLIENT: "ca-pub-XXXXXXXXXXXXXXXX",
  SLOTS: {
    portal_bottom: "0000000001",
    hamori_bottom: "0000000002",
    trainer_bottom: "0000000003",
    article_bottom: "0000000004"
  },

  // ▼ 0円運用中（AdSense無効時）に表示するおすすめ・PR枠
  FALLBACK_CARDS: [
    {
      badge: "BOOTH",
      title: "図と音でわかる『トロンボーン音響学』ビジュアル図鑑",
      desc: "検証済み一次ソース17本準拠。全10Pカラー図解＋聴き比べ無圧縮WAV 5本つき。",
      url: "https://kazumuse.booth.pm/"
    },
    {
      badge: "BOOTH",
      title: "『純正律＆スライドトレーナー』広告なしオフライン保存版",
      desc: "通信不要・スマホやPCに保存して部室でずっと使える配布版ZIP。",
      url: "https://kazumuse.booth.pm/"
    }
  ]
};

(function initKazumuseSuite() {
  const cfg = window.KAZUMUSE_MONETIZE;

  function loadGA4() {
    const id = (cfg.GA4_MEASUREMENT_ID || "").trim();
    if (!id || id.includes("XXXX")) return;
    if (document.querySelector('script[data-kazumuse-ga4="1"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    s.dataset.kazumuseGa4 = "1";
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  function loadAdSenseScript() {
    if (!cfg.ADSENSE_ENABLED || !cfg.ADSENSE_CLIENT || cfg.ADSENSE_CLIENT.includes("XXXX")) return;
    if (document.querySelector('script[data-kazumuse-adsense="1"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cfg.ADSENSE_CLIENT)}`;
    s.crossOrigin = "anonymous";
    s.dataset.kazumuseAdsense = "1";
    document.head.appendChild(s);
  }

  function renderSlots() {
    const containers = document.querySelectorAll("[data-ad-slot]");
    if (!containers.length) return;

    if (cfg.ADSENSE_ENABLED && cfg.ADSENSE_CLIENT && !cfg.ADSENSE_CLIENT.includes("XXXX")) {
      loadAdSenseScript();
      containers.forEach(el => {
        const key = el.getAttribute("data-ad-slot");
        const slotId = cfg.SLOTS[key] || "";
        el.innerHTML = `
          <div class="km-ad-label">スポンサーリンク</div>
          <ins class="adsbygoogle"
               style="display:block;min-height:100px;"
               data-ad-client="${cfg.ADSENSE_CLIENT}"
               data-ad-slot="${slotId}"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        `;
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
      });
    } else {
      containers.forEach(el => {
        const cardsHtml = cfg.FALLBACK_CARDS.map(c => `
          <a class="km-promo-item" href="${c.url}" target="_blank" rel="noopener noreferrer">
            <span class="km-promo-badge">${c.badge}</span>
            <span class="km-promo-body">
              <strong>${c.title}</strong>
              <small>${c.desc}</small>
            </span>
          </a>
        `).join("");
        el.innerHTML = `
          <div class="km-ad-label">PR・おすすめ教材（kazumuse）</div>
          <div class="km-promo-grid">${cardsHtml}</div>
        `;
      });
    }
  }

  loadGA4();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSlots);
  } else {
    renderSlots();
  }
})();
