# C4T Hub 部署同第三方整合指南（粵語）

呢份文件教你：**① 點用 Cursor + Vercel 部署個站**、**② 點接 Stripe 收款**、**③ Supabase 接咗未同要改乜**。針對呢個 repo（Next.js App Router、`c4t-hub/`）嘅現狀而寫。

---

## ① 點樣用 Cursor 將個網站上線去 Vercel

Cursor 係編輯器，**真正部署係由 Vercel 做**；你可以全程喺 Cursor 入面改 code、用終端機 push Git，然後喺瀏覽器開 Vercel。

### 事前準備

1. 個 project 最好放喺 **GitHub / GitLab / Bitbucket**（Vercel 連 repo 最順）。
2. 確認喺 project 目錄跑過 **`npm run build`**，本地 build 過到先推上去，唔好估。

### 步驟（推薦：網頁連 GitHub）

1. 去 [vercel.com](https://vercel.com) 登入（可用 GitHub 帳號）。
2. **Add New Project** → **Import** 你嘅 repo。
3. **Root Directory**：如果 repo 根目錄唔係 Next app，揀 **`c4t-hub`**（呢個 monorepo 入面個 Next project 個資料夾）。
4. **Framework Preset**：通常自動認到 Next.js。
5. **Build Command**：預設 `npm run build` 就得（喺正確 root 嗰層）。
6. **Output**：Next.js 唔使自己填 `out`（唔係 static export 嘅話）。
7. 撳 **Deploy**。第一次會根據 `package.json` 裝 dependencies 再 build。

### Cursor 入面你可以做乜

- 改 code、喺終端機 **`git add` / `git commit` / `git push`**。
- Push 之後，如果你喺 Vercel 開咗 **自動部署**，每次 push main（或你設定嘅 branch）都會重新 build。
- 環境變數（Secret）唔好 commit 入 repo：喺 **Vercel → Project → Settings → Environment Variables** 加（見下面 Stripe / Supabase）。

### 常見問題

- **Build 失敗**：睇 Vercel 入面 **Logs**，多數係 TypeScript / ESLint / 缺 env。
- **404**：檢查 Root Directory 係咪指到 **`c4t-hub`**。
- **域名**：Vercel → Domains 自己加；DNS 跟 Vercel 提示改。

---

## ② 點樣將個網站接到 Stripe（收款）

### 而家個 project 嘅現狀（重要）

- `package.json` **未有** `stripe` 同 `@stripe/stripe-js` 等 dependency。
- 購物車 **`CartClient.tsx`** 入面 checkout 係 **mock／本地落單**（用 Zustand `orders` store），註解寫明 **Phase 5 先換真 Stripe Checkout**。
- 即係：**未正式接到 Stripe**，網頁上「Secure Stripe Checkout」係 **UI / 品牌文案**，唔代表已經有真交易。

### 正式接 Stripe 要做嘅大事（概念）

1. **Stripe Dashboard** 開帳號，開 **Test mode** 先試。
2. 拎 **Secret key**（伺服器用）同 **Publishable key**（將來若果用 Elements 先一定要；Checkout Session 主流程好多時 server-only）。
3. 喺 Next.js 通常會：
   - 加 **`stripe`（官方 Node SDK）**；
   - 寫 **Route Handler 或 Server Action**：用 Secret key 建立 **Checkout Session**（帶 line items、HKD、success/cancel URL）。
   - 前端「結帳」掣：**call 你嘅 API** → 拿到 `session.url` → **`window.location.href = url`** 跳去 Stripe Hosted Checkout。
4. 加 **Webhook**（可選但強烈建議）：用 Stripe signing secret 驗簽，收到 `checkout.session.completed` 先當 **付款成功**，再喺 Supabase 寫 order / 解鎖課程。

### 環境變數（之後你實作時大致會用到）

喺 **`.env.local`（本地）** 同 **Vercel Environment Variables** 都要 set（名可以跟你自己 code，呢啲係常見命名）：

| 變數（示例） | 說明 |
|-------------|------|
| `STRIPE_SECRET_KEY` | Dashboard → API keys → Secret（唔好 expose 去 browser） |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | 若果用 client-side Stripe.js |
| `STRIPE_WEBHOOK_SECRET` | Webhooks → Signing secret |

### Cursor 點幫你

你可以喺 Cursor 叫助手：**「加 Stripe Checkout Session API route + 將 Cart checkout 掣改做 redirect」**，但一定要 yourself 喺 Stripe Dashboard 拎 key、喺 Vercel 填 env。

---

## ③ Supabase：接咗未？要改乜？

### 結論：**呢個 codebase 入面未接 Supabase**

根據 repo 現狀：

- **無** `@supabase/supabase-js` 或 `@supabase/ssr` dependency。
- **無** `createClient`、**無** Supabase URL／anon key 嘅型別化 env 檔。
- 產品／購物車／訂單多數走 **Zustand + localStorage**（瀏覽器本機），唔係 Postgres。

所以：**未連線**；亦唔使你喺 Supabase 控制台搵「呢個 project 已連接」——根本未有程式去連。

### 之後要改乜（高層次清單）

1. **Supabase 專案**：新建 project → 拎 **Project URL**、**anon public key**、（伺服器用）**service role** 小心保管。
2. **Next.js**：裝 `@supabase/supabase-js`；App Router 建議再睇官方 **`@supabase/ssr`** 教學（Cookie session）。
3. **資料表**：至少要有 `products`、`orders`、`profiles` 等你業務需要嘅表；開 **RLS**（列級保安）唔好誤暴露。
4. **替換本機 store**：逐步將 `products`／`orders` 由 localStorage 改做 Supabase 查詢／寫入。
5. **Auth（選用）**：若果要登入買家／Library，`supabase.auth` + RLS 政策要一齊設計。

### 環境變數（示例）

| 變數（示例） | 說明 |
|-------------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public（前端／SSR 用，配合 RLS） |
| `SUPABASE_SERVICE_ROLE_KEY` | 僅伺服器、唔好塞落 client |

---

## 總結表

| 項目 | 狀態 | 下一步 |
|------|------|--------|
| Vercel 部署 | 用 Git 連接即可 | Root 揀 `c4t-hub`、build 通過、env 喺 Vercel 設 |
| Stripe | **未接線**（mock checkout） | 裝 SDK、寫 Checkout Session、Webhook、換結帳掣 |
| Supabase | **未接線** | 建 project、裝 client、建表 + RLS、逐步取代 localStorage |

---

## 免責說明

支付同個人資料涉及法規同 Stripe／私隱政策；上線前請你自己核對條款同測試 **Test mode**。呢份文件係技術導向說明，唔係法律意見。

---

*最後更新：對應 `c4t-hub` Next.js 16 + 無 `stripe`／`supabase` dependency 嘅 repo 狀態。*
