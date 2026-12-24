# AGENTS.md — KidsHK 網站操作手冊（俾之後接手嘅 agent / 編輯）

香港親子・升學・育兒實用指南網站。Astro 5 靜態網站，GitHub Actions 自動部署到 GitHub Pages（https://kidshk.github.io）。

## 一句講晒
- 加文章 = 喺 `src/content/posts/` 新增一個 `.md`，push 上 `main`，Actions 會自動 build + deploy。
- 改品牌名／網址／作者／AdSense／配色（THEME）／電郵訂閱（NEWSLETTER）／聯絡電郵 = 只改 `site.config.mjs`。
- push 前必跑：`npm run check:content && npm run build`（兩個都要 exit 0）。

## 目錄
```
site.config.mjs            全站設定（品牌、網址、聯絡電郵、作者、分類、AdSense、THEME 配色、NEWSLETTER 電郵訂閱）
src/content/posts/*.md     文章（檔名 = 網址 slug：/<slug>/）
src/content.config.ts      文章 frontmatter schema（Zod 驗證，錯咗 build 會失敗）
src/pages/                 頁面：首頁、[slug] 文章、category / tag / archive 分頁、author、search、法律頁、rss.xml、sitemap.xml、robots.txt、404
src/components/            Header（含手機抽屜選單）/ Footer / PostCard / Pagination / Breadcrumbs / AdSlot / CookieConsent /
                           KeyTakeaways（30秒重點）/ Newsletter（訂閱表格）/ ContactEmail（防爬電郵）/ CategoryIcon（分類線條圖示）
src/lib/theme.mjs          由 THEME 計 CSS 顏色變數（含 WCAG AA 對比度保證）
src/lib/posts.ts           文章查詢、閱讀時間、相關文章、分頁、JSON-LD 工具
src/lib/rehype-plugins.mjs 表格包 .table-wrap（手機左右捲）、文章內廣告位插入
public/images/covers/      封面圖（1200×675 WebP，純寫實攝影風，零文字零 logo）
public/brand/              品牌 Logo／圖示
scripts/check-content.mjs  文章質素檢查
.github/workflows/deploy.yml  CI：npm ci → check:content → build → deploy-pages
```

## 新增文章流程
1. 揀 slug：細楷英文 + 數字 + `-`，例如 `hk-k1-admission-2027`。唔可以用 about/contact/privacy/disclaimer/terms/search/archive/category/tag/author/subscribe。
2. 封面：AI 生成純寫實攝影風 1200×675 WebP（< 150KB），**零文字、零 logo、零水印**，左上角留乾淨空間承托分類浮標（深天藍底白字）。**唔好用其他網站嘅圖。**
3. 建立 `src/content/posts/<slug>.md`：
   ```yaml
   ---
   title: "主題＋年份＋問題鈎（12月更新）"
   description: "80–160 字，包含關鍵數字"
   date: 2026-12-24          # 發佈日期
   updated: 2026-12-24       # 最後核對日期 → 文首「最後核對」徽章
   category: school          # school | vaccine | activity | benefit | daily
   tags: ["K1", "幼稚園"]
   cover: "/images/covers/<slug>.webp"
   coverAlt: "描述圖片內容"
   author: editor            # 對應 site.config.mjs AUTHORS 嘅 key（可省略）
   takeaways:                # 「30秒重點」fact sheet：3–4 點，每點一句，用 **粗體** 標決定性數字（必填）
     - "**重點數字**一句。"
   changelog:                # 「更新紀錄」：每次改內容喺最頂加一行（必填）
     - date: 2026-12-24
       note: "首次發佈。"
   faq:                      # 文末 FAQ，並輸出 FAQPage JSON-LD（必填）
     - q: "問題？"
       a: "答案。"
   ---
   ```
4. 正文格式：
   - **引言（hook）**：一段 2–4 句，自然香港書面廣東話，由讀者處境入題，即刻講出 1–2 個**粗體關鍵數字**，最後一句講下面會拆咩。每篇開頭都要唔同，唔好用共用模板句；唔使寫「資料核對自…」（核對日期由 `updated` 徽章顯示，來源放文末）。
   - 文首自動顯示「最後核對」徽章＋「30秒重點」——唔好喺正文重複寫一次。
   - 每個 `##` H2 回答一個搜尋問題；標題用香港人真會搜嘅問句。
   - 中伏位一節用 `## 最易中伏嘅幾個位`；
   - 用 Markdown 表格、粗體開頭嘅 bullet、`### 實戰計數` 例子、`>` 引用＝提示框；
   - 結尾用 `## 一句講晒` 一段可執行重點（唔好叫「總結」）；
   - 最尾 `**資料來源**：` 列官方連結，收尾一句「數字如有修訂，一律以官方最新公布為準。」（唔好寫「資料核對日期：…」）。
   - 唔好寫 `## 常見問題`，FAQ 放 frontmatter；「更新紀錄」放 frontmatter `changelog`。
5. 內容規則：政策、日期、津貼、疫苗數字只可以來自官方／一手來源（教育局 edb.gov.hk、衞生署 fhs.gov.hk / chp.gov.hk、社署 swd.gov.hk、勞工及福利局、在職家庭及學生資助事務處 wfsfaa.gov.hk、康文署 lcsd.gov.hk、政府新聞公報 info.gov.hk / news.gov.hk、GovHK 等），關鍵數字／門檻／日期至少用 **兩個獨立官方來源**交叉核實；唔肯定就寫「以官方最新公布為準」；**不得抄寫或改寫其他網站文章**；**繁體中文，零簡體字**；正文＋FAQ 漢字 ≥ 3,000（`check:content` 會驗）。健康內容必須寫明只供一般參考、不構成診斷／治療／用藥建議，唔好編造醫生、教師或升學顧問資歷。
6. `npm run check:content && npm run build`，兩個都過先 commit + push。

## AdSense
- `site.config.mjs` → `ADSENSE.publisherId` **留空時：無任何廣告 script、無廣告位 HTML、無 ads.txt**。
- 批核後填 `ca-pub-XXXXXXXXXXXXXXXX`，再按需要填 `slots.*`。
- 唔好自己作一個 publisher ID。

## 配色主題（THEME）
- 現用 `THEME = 'kidshk-storybook'`（親子繪本館・柔霧紫）：奶霜白底 `#FFFBF7` + 柔霧紫 `#6B3FA0`（白字 7.38:1）＋陶土珊瑚 `#D97757`（只作裝飾）＋深紫灰墨色 `#2E233A`；全站唯一實色白字按鈕用柔霧紫。
- 首頁 Hero 用奶霜紙感淺底＋細線分隔 Editorial 排版（非實心深色），手機先壓縮高度，確保 390px 第一篇文章在摺疊線以上。
- 改 `site.config.mjs` 嘅 `THEMES` 或者 `THEME` 就換晒全站顏色；`src/lib/theme.mjs` 會自動調深到 WCAG AA（4.5:1）。用 `node -e "import('./src/lib/theme.mjs').then(m=>console.table(m.themeReport()))"` 核對全部 token ≥4.5。
- 預覽可以 `KIDSHK_THEME=<key> npm run build`。
- 字體：系統字（PingFang HK／Noto Sans HK…）；標題用裝置本地宋體／Noto Serif，零下載。

## 版面規範
- 首頁：hero → 最新（頭條＋2）→ 精選指南（`HOME.highlights`，現時留空避免與「更多」重複）→ 分類區塊 → 更多文章 → 按範疇瀏覽。模板入面唔好寫死任何題材或分類。
- 文章：≥1080 正文欄 720px＋目錄側欄；640–959 單欄置中。
- 搜尋：頁頭放大鏡開浮動搜尋（Pagefind）。
- 廣告：publisherId 空白時無任何廣告 HTML。

## 品牌圖像
- 所有品牌檔放 `public/brand/`：`logo-header`（≥640，44px 高，含口號）／`logo-header-m`（<640，32px 高，無口號）、`icon-192/512.png`、`favicon-32.png`、`apple-touch-icon.png`、`icon-72.png`；`/favicon.ico` 留喺 `public/` 根目錄；`public/images/og-default.png`（1200×630）。

## 電郵訂閱（NEWSLETTER）
- 現時 `provider: ''`：全站唔顯示任何訂閱表格，`/subscribe/` 只顯示「即將推出」＋ RSS，並設 `noindex`。
- 開通時才填 Buttondown／MailerLite／Formspree（唔好代用戶開帳戶、唔好作 ID）。

## 聯絡電郵
- `SITE.contactEmail` 現暫用 `vvotzs@gmail.com`（待改為 KidsHK 專用地址）。
- 輕度防爬：HTML 只有倒轉咗嘅字串，由 JS 砌返 `mailto:`。

## 合規字眼（唔好刪）
- 頁尾「重要提示」、關於我們、免責聲明都寫明：本站係獨立資訊網站，**並非幼稚園、學校、教育行政機關、政府部門或醫療機構**，編輯部亦唔係教師、醫生或註冊醫護人員；內容只供一般參考，不構成個別升學、派位、醫療診斷、治療或用藥建議；報名、津貼、疫苗安排以官方最新公布為準；緊急情況請致電 999。唔好加虛構資歷、牌照號碼或地址。

## 統計與驗證
- GSC：`public/googleb403ab28aa8c2b3e.html`＋`BaseLayout.astro` meta。
- Bing：`public/BingSiteAuth.xml`＋`BaseLayout.astro` meta。
- GA4：`site.config.mjs → ANALYTICS.ga4Id`（現留空）。

## 部署
- push `main` → `.github/workflows/deploy.yml`。Pages source 必須係「GitHub Actions」。
- 部署後檢查：首頁、5 個分類頁、6 篇文章、/archive/、/about/、/contact/、/privacy/、/disclaimer/、/terms/、/sitemap.xml、/robots.txt、/rss.xml、404；390px 同 1440px 唔可以有橫向捲動。
- 冷啟動嘅 Pages 第一次可能 ERR_EMPTY_RESPONSE，reload 就得。

## 本地開發
```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # 輸出 dist/，包含 pagefind 搜尋索引
npm run preview
```
