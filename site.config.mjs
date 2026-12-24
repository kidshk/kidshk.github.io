// =============================================================
//  KidsHK 全站設定（改名、換網域、加 AdSense 都只需改呢個檔案）
//  Single source of truth for brand, URL, author and AdSense.
// =============================================================

export const SITE = {
  // 品牌名稱：改呢度，全站標題、Logo 文字、版權、JSON-LD 都會跟住變
  name: 'KidsHK',
  // 品牌副標題 / 口號
  tagline: '香港親子・升學・育兒實用指南',
  // 首頁及預設 meta description
  description:
    'KidsHK 整理香港家長最常搜嘅親子資訊：K1 幼稚園入學註冊證、小一入學統籌辦法計分、香港兒童免疫接種時間表、新生嬰兒獎勵金 $20,000、康文署免費兒童遊戲室同在職家庭津貼。每篇返查教育局、衞生署、社署、康文署同政府新聞公報，交叉核實後用香港家長睇得明嘅方法講清楚。',
  // 正式網址（無尾斜線）。轉自訂網域時改呢度，並喺 public/ 加 CNAME
  url: 'https://kidshk.github.io',
  locale: 'zh-HK',
  ogLocale: 'zh_HK',
  // 聯絡電郵（聯絡我們、私隱政策會顯示）。
  // ⚠️ 暫用此地址，正式啟用前請改為 KidsHK 專用電郵；留空時聯絡頁只顯示 contactUrl（GitHub Issues）。
  contactEmail: 'vvotzs@gmail.com',
  contactUrl: 'https://github.com/kidshk/kidshk.github.io/issues',
  // 每頁文章數（首頁「最新」、分類、標籤、彙整分頁）
  postsPerPage: 9,
  // 預設分享圖（OG image）
  defaultOgImage: '/images/og-default.png',
  // 網站成立年份（版權用）
  foundedYear: 2026,
};

// =============================================================
//  品牌圖像（BRAND）：換品牌時換晒呢度嘅檔案路徑同 alt 就得，模板唔使改。
// =============================================================
export const BRAND = {
  logo: {
    alt: 'KidsHK 香港親子・升學・育兒實用指南',
    desktop: { webp: '/brand/logo-header.webp', png: '/brand/logo-header.png', width: 230, height: 44 },  // ≥640px
    mobile: { webp: '/brand/logo-header-m.webp', png: '/brand/logo-header-m.png', width: 150, height: 32 }, // <640px（無口號版）
  },
  // 所有品牌檔案放 public/brand/（/favicon.ico 例外：瀏覽器會直接搵根目錄）
  icon: '/brand/icon-512.png',            // JSON-LD publisher / Organization logo、manifest 512
  icon192: '/brand/icon-192.png',         // manifest 192
  favicon32: '/brand/favicon-32.png',
  appleTouchIcon: '/brand/apple-touch-icon.png', // 180×180，實色底
  footerIcon: '/brand/icon-72.png', // 頁尾細 icon（36px 顯示）
  footerBlurb: '獨立編輯嘅香港親子、升學同育兒資訊網站。每篇文章返查教育局、衞生署、社會福利署、勞工及福利局、康樂及文化事務署同政府新聞公報等公開資料，並列明最後核對日期；內容只供一般參考，升學、津貼同疫苗安排一律以官方最新公布為準。',
};

// 頁尾連結（分類一欄自動由 CATEGORIES 生成）
export const FOOTER = {
  about: { title: '關於本站', links: [ ['關於我們', '/about/'], ['聯絡我們', '/contact/'], ['電郵訂閱', '/subscribe/'], ['文章彙整', '/archive/'], ['RSS', '/rss.xml'] ] },
  legal: { title: '法律資訊', links: [ ['私隱政策', '/privacy/'], ['免責聲明', '/disclaimer/'], ['使用條款', '/terms/'] ] }, // 「Cookie 設定」自動加喺最尾
};

// =============================================================
//  首頁（HOME）：所有首頁文案同區塊都由呢度控制，模板係通用內容版面
//  （hero → 最新（頭條＋2）→ 精選指南 → 分類區塊 → 更多文章 → 按範疇瀏覽）。
// =============================================================
export const HOME = {
  hero: {
    eyebrow: '獨立編輯・香港親子升學育兒資訊',
    title: ['香港家長要查嘅，', '一次過查清楚。'], // 每個元素一行（桌面換行）
    sub: 'K1 幼稚園註冊證、小一自行分配學位計分、兒童免疫接種時間表、$20,000 新生嬰兒獎勵金、康文署免費兒童遊戲室、在職家庭津貼——每篇都返查教育局、衞生署、社署、康文署同政府新聞公報，交叉核對後先用香港家長睇得明嘅方式講清楚。',
    note: '本站為獨立親子資訊網站，並非幼稚園、學校、教育行政機關或醫療機構；內容只供一般參考，所有報名、津貼、疫苗及收生安排以官方最新公布為準。如子女有健康問題，請諮詢醫生。',
    primary: { label: '瀏覽全部指南', href: '/archive/' },
    secondary: { label: '關於 KidsHK', href: '/about/' },
  },
  latestTitle: '最新親子指南',
  moreTitle: '更多升學・育兒・津貼指南',
  moreCount: 6,
  // 精選指南（留空陣列 = 唔顯示呢個區塊）。slug = 文章檔名；icon = 24×24 SVG path（stroke 線條）。
  highlightsTitle: '首發重點指南',
  highlights: [],
  // 分類區塊：按 CATEGORIES 次序，喺「最新」以外仲有 ≥ categoryBlockMin 篇嘅分類先出（每個 3 篇）；[] = 自動，填 key 陣列 = 指定。
  categoryBlocks: [],
  categoryBlockMin: 3,
  categoryBlockMax: 3, // 最多幾多個分類區塊
  browseTitle: '按範疇瀏覽',
};

// 作者（誠實編輯身份；可自由修改；slug 會成為 /author/<slug>/ 網址）
export const AUTHORS = {
  'editor': {
    name: 'KidsHK 編輯部',
    slug: 'editor',
    title: 'KidsHK 編輯部',
    bio: 'KidsHK 編輯部，專寫香港家長最常搜嘅升學選校、兒童健康、親子好去處、育兒津貼同日常育兒題目。內容整理自教育局、衞生署家庭健康服務及衞生防護中心、社會福利署、勞工及福利局、康樂及文化事務署同政府新聞公報等公開資料，每篇文章都會標明資料核對日期；遇到未公布或者會變動嘅日期、限額同資格，會清楚寫明「以官方最新公布為準」。編輯部並非學校、教育行政機關、醫生或註冊醫護人員，文章只供一般參考，不能代替官方公布、專業診斷或治療。',
  },
};
export const DEFAULT_AUTHOR = 'editor';

// 分類：key = 網址 slug（/category/<key>/），name = 顯示名稱
export const CATEGORIES = {
  school: {
    name: '升學選校',
    description: '幼稚園 K1 收生、小一入學統籌辦法、自行分配學位計分同統一派位，按教育局最新公布整理申請時間表同中伏位。',
    icon: '<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>',
  },
  vaccine: {
    name: '兒童健康',
    description: '香港兒童免疫接種計劃、疫苗時間表、接種後反應同睇醫生時機，資料按衞生署最新公布核對。',
    icon: '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M12 9v6M9 12h6"/>',
  },
  activity: {
    name: '親子好去處',
    description: '康文署免費兒童遊戲室、室內放電熱點同派籌排隊安排，落雨、放假都啱使。',
    icon: '<path d="M12 3l6 6-6 9-6-9z"/><path d="M12 18v3M9 21h6"/>',
  },
  benefit: {
    name: '育兒津貼',
    description: '新生嬰兒獎勵金、在職家庭津貼、幼兒中心家長津貼同學費減免，申請資格、限額同限期逐一核對。',
    icon: '<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M3 6.5h18V10H3z"/><path d="M12 6.5V20"/><path d="M12 6.5c-2 0-4-1-4-2.5S9 2.5 10.5 3.5 12 6.5 12 6.5zm0 0c2 0 4-1 4-2.5S15 2.5 13.5 3.5 12 6.5 12 6.5z"/>',
  },
  daily: {
    name: '育兒日常',
    description: '家庭津貼申請、育兒開支、時間表同親子生活安排，幫香港家長處理日常育兒大小事。',
    icon: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
  },
};

// =============================================================
//  Google AdSense
//  ⚠️ publisherId 留空 = 全站唔會載入任何廣告程式碼，所有廣告位都唔會輸出，
//     亦唔會產生 ads.txt。AdSense 批核後，填入 "ca-pub-XXXXXXXXXXXXXXXX"。
//  slots：喺 AdSense 建立「廣告單元」後，把各自嘅 data-ad-slot 數字填入；
//         留空嘅位置會用「自動尺寸」單元但無 slot ID（建議逐個填好）。
// =============================================================
// Google Analytics 4 + Consent Mode v2：ga4Id 留空 = 唔載入任何 GA4；填好後只喺 productionHost 上報。
export const ANALYTICS = {
  ga4Id: 'G-TK24QFF4YH', // GA4 衡量 ID（property 571509304 / stream KidsHK）
  productionHost: 'kidshk.github.io',
  // 呢啲地區預設 denied（EEA + 英國 + 瑞士），其他地區預設 granted
  deniedRegions: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
};

export const ADSENSE = {
  publisherId: '', // 例如 'ca-pub-1234567890123456'（現時刻意留空）
  slots: {
    inArticleTop: '', // 文章引言之後
    inArticleMid: '', // 文章中段（約一半 H2 位置）
    afterContent: '', // 文章完結後
    sidebar: '', // 桌面版側欄
  },
};

export const adsEnabled = () => /^ca-pub-\d{10,20}$/.test(ADSENSE.publisherId.trim());

// =============================================================
//  配色主題（THEME）
//  改 THEME 一個字就換晒全站顏色。所有顏色會變成 CSS 變數（--c-primary、--c-accent…），
//  衍生色（淺色底、文字用嘅深色 accent、accent 按鈕上嘅字色）由 src/lib/theme.mjs
//  按 WCAG AA（4.5:1）自動計算，唔使手動調。
//  KidsHK 主題：親子繪本館配色 — 奶霜紙底 + 柔霧紫 + 陶土珊瑚，溫暖而唔冷硬。
//    primary #6B3FA0 = 柔霧紫，白字對比 7.38:1（AA/AAA）；頁頭頂線、H1/H2、連結、表格標題列
//    accent  #D97757 = 陶土珊瑚，只作裝飾／圖示／底線／進度（白底 3.12:1，唔好直接放白字或細字）
//    accentInk #B4532A = 細字用深陶土（白底 4.99:1、奶霜底 4.84:1）
//    bg      #FFFBF7 = 奶霜白紙感底；text #2E233A = 深紫灰墨色（對比 14.4:1）
//    cta     #6B3FA0 = 全站唯一實色白字按鈕（柔霧紫），hover #593284、active #48286A
// =============================================================
export const THEMES = {
  'kidshk-storybook': {
    label: '親子繪本館・柔霧紫',
    primary: '#6B3FA0', accent: '#D97757', bg: '#FFFBF7', alt: '#F7F1FA',
    text: '#2E233A', muted: '#63566F',
    accentInk: '#B4532A', success: '#2E9E7B', successInk: '#6B3FA0',
    cta: '#6B3FA0', ctaHover: '#593284', ctaActive: '#48286A',
    dealBg: '#F3EDFA', dealFg: '#5A3487', dealBorder: '#D9C8EC',
    tagBg: '#FBEAE2', tagFg: '#8A3C24',
  },
};
// 現用主題。build 時可用環境變數 KIDSHK_THEME 臨時覆蓋（只供預覽）。
export const THEME = 'kidshk-storybook';

// =============================================================
//  電郵訂閱（Newsletter）
//  provider 留空 = 全站唔顯示任何訂閱表格（首頁、文章尾、頁尾都唔出），
//  /subscribe/ 頁只顯示「電郵訂閱即將推出」+ RSS，並設 noindex；唔會有壞咗嘅表格。
//  開通方法（揀一個，填好對應欄位）：
//   • buttondown：provider: 'buttondown'，buttondown.username = 你嘅 Buttondown 用戶名
//   • mailerlite：provider: 'mailerlite'，mailerlite.action = MailerLite 嵌入表格 <form action="…"> 完整網址
//   • formspree：provider: 'formspree'，formspree.formId = Formspree 表格 ID
//  ⚠️ 唔好作一個用戶名／ID；未開帳戶就保持留空。
// =============================================================
export const NEWSLETTER = {
  provider: 'mailerlite', // '' | 'buttondown' | 'mailerlite' | 'formspree'
  buttondown: { username: '' },
  mailerlite: { action: 'https://assets.mailerlite.com/jsonp/2884528/forms/207721155140781306/subscribe' },
  formspree: { formId: '' },
  heading: '每星期一個，香港家長實用提醒',
  blurb: '升學報名、津貼申請、疫苗時間表同親子好去處有新更新，第一時間話你知。免費訂閱，隨時一撳取消。',
};

/** 根據 NEWSLETTER 設定，回傳表格設定；未設定好就回傳 null（即唔顯示表格） */
export function newsletterForm() {
  const n = NEWSLETTER;
  const p = (n.provider || '').trim();
  if (p === 'buttondown' && /^[A-Za-z0-9_-]+$/.test(n.buttondown.username.trim()))
    return { provider: p, action: `https://buttondown.com/api/emails/embed-subscribe/${n.buttondown.username.trim()}`, emailName: 'email', hidden: { embed: '1' }, mode: 'no-cors' };
  if (p === 'mailerlite' && /^https:\/\/[^\s"]+$/.test(n.mailerlite.action.trim()))
    return { provider: p, action: n.mailerlite.action.trim(), emailName: 'fields[email]', hidden: { 'ml-submit': '1', anticsrf: 'true' }, mode: 'no-cors' };
  if (p === 'formspree' && /^[A-Za-z0-9]+$/.test(n.formspree.formId.trim()))
    return { provider: p, action: `https://formspree.io/f/${n.formspree.formId.trim()}`, emailName: 'email', hidden: {}, mode: 'cors', honeypotName: '_gotcha' };
  return null;
}
