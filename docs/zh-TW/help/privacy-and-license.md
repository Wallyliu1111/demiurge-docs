---
title: "隱私與授權"
summary: "Demiurge 會送出什麼、從不收什麼，以及你的 Demiurge 授權條款。"
read_when:
  - 你想知道哪些資料會離開你的 Mac
  - 你想關掉使用資料分享，或要求刪除你的資料
  - 你想知道授權條款
x-i18n:
  source_path: help/privacy-and-license.md
  source_headings:
    - "## Signing in for your license"
    - "## What is always sent"
    - "## What is sent only when sharing is on"
    - "## What the server does not keep"
    - "## Why it is used"
    - "## How long data is kept"
    - "## Sending, renewal and offline use"
    - "## What stays on your Mac"
    - "## Seeing and deleting your data"
    - "## License terms"
  source_hash: f403e932e4a96fc6484e6c0487a9a9c6caf71382412b92a68ca0cfb32e4e337b
---

代理做的事都留在你的 Mac 上。Demiurge 不收你的對話、提示詞、程式碼、專案名稱、檔案名稱或檔案內容，也不收任何模型帳號、登入資訊、API 金鑰或額度。

這一頁是[隱私權政策](https://taiwansi.org/demiurge/privacy)和[使用條款](https://taiwansi.org/demiurge/terms)的摘要。如果這裡寫的和它們不同，以它們為準。

## 登入取得授權

第一次打開 Demiurge 時，你要用 Google 帳號登入，取得 Demiurge 授權。沒有授權就不能使用 Demiurge。這個登入只用於 Demiurge 授權。它不是模型帳號：每個代理 CLI 還是照舊用你自己的帳號登入，模型費用由你自己的訂閱支付。

登入是在你的瀏覽器裡、在 Google 自己的頁面上完成。為了授權，Demiurge 只向 Google 要 openid 和 email 這兩個 scope，所以它只會拿到你 Google 帳號固定不變的編號和你的 email。Demiurge 從來看不到你的 Google 密碼，也無法存取任何其他 Google 資料。Google 回傳的 token 一用來處理完你的授權，Demiurge 就會丟掉。

## 一定會送出的資料

你使用 Demiurge 時，它會送出：

- 你的 Google 帳號編號和 email，在你登入取得授權時送出；
- 一個隨機的安裝編號，在你第一次打開 Demiurge 時產生（不是從你的 Mac 讀出來的）；
- 你打開 Demiurge 的日期（用你 Mac 的本地日期，每天一筆紀錄）；
- Demiurge 的版本。

授權伺服器也會記下：你帳號的隨機編號、你的方案（目前一律是 Early access）、你的帳號和每個安裝第一次和最後一次連到伺服器的時間，以及每一筆每日紀錄有沒有包含使用資料。

## 只有打開分享時才會送出的資料

**與開發者分享使用資料**打開時（預設打開），每一筆每日紀錄還會包含：

- Demiurge 那天跑了幾分鐘；
- 你啟動了幾個代理；
- 每個 CLI 各啟動了幾次（Claude Code、Codex、Antigravity、pi 和 Hermes）；
- Demiurge 的 11 個頁面各打開了幾次：流程、工作台總覽、成員、任務板、收件匣、組織、工作園區、名詞解釋、帳本、新對話和設定。

這些都只是次數。不含那些頁面裡的任何內容。

要關掉分享，到**設定 → 授權與隱私**。關掉不會改變 Demiurge 能做的事。Demiurge 會停止計數，並刪掉還沒送出的使用資料。

## 伺服器不保存的資料

授權伺服器不儲存、也不記錄你的 IP 位址、你的瀏覽器或裝置資訊，或原始請求。它跑在 Cloudflare 上；Cloudflare 會處理 IP 位址等連線資料，才能把請求送到伺服器。

代理工作時，各家 CLI 會照各自服務商的條款，把提示詞和需要的檔案內容送到它自己的服務商。這些都不會經過 Demiurge 的伺服器。

手機推播預設關閉。

## 資料的用途

這些資料用來核發你的 Demiurge 授權、在你連上網路時替它續期，以及計算有多少人在用 Demiurge、多常使用。如果你分享使用資料，它還能看出 Demiurge 被用得多頻繁、用了哪些功能，以便改善 Demiurge。[隱私權政策](https://taiwansi.org/demiurge/privacy)列出了所有用途。

## 資料保存多久

- **每日紀錄**：12 個月，之後自動刪除。
- **帳號紀錄和安裝紀錄**：保存到你要求刪除為止。

## 送出、續期與離線使用

Demiurge 每次啟動時，以及之後每 24 小時，會送出還沒送出的每日紀錄。送出失敗的話，一小時後再試。

每個授權有效 30 天，Demiurge 連到授權伺服器時會自動續期。你離線時，還沒送出的每日紀錄最多在你的 Mac 上等 30 天；更舊的會被丟掉。

## 留在你 Mac 上的資料

Demiurge 會在你的 Mac 上保存：

- 授權（含隨機的帳號編號、你的 email、你的方案、安裝編號，以及核發時間和到期時間）；
- 安裝編號；
- 你對**與開發者分享使用資料**的選擇；
- 還沒送出的每日紀錄，和最近一次送出的每日紀錄。

**設定 → 授權與隱私 → 看送出了什麼**會照送到伺服器的原樣，顯示這些每日紀錄。**登出**會從這台 Mac 移除授權，以及還沒送出和最近送出的紀錄。

## 查看和刪除你的資料

寄信到 [wallyliu0108@gmail.com](mailto:wallyliu0108@gmail.com)，並附上你登入 Demiurge 授權時用的 Google 帳號 email。目前這類要求是人工處理。

你的資料刪除後，你的帳號紀錄、安裝紀錄和每日紀錄都會從伺服器移除，你的授權也不會再續期。已經在你 Mac 上的授權，最多 30 天內到期。

## 授權條款

Demiurge 不是開源軟體。使用授權以 Google 帳號為單位：你登入後取得 Demiurge 授權。

- Early access 期間，你可以免費下載、安裝和使用 Demiurge，個人或工作用途都可以。之後的價格可能改變。
- 模型費用由你自己的訂閱支付。Demiurge 會呼叫你自己安裝的第三方 CLI 和服務；它們適用各自的條款，任何費用都是你和這些服務之間的事。
- 使用條款列出了你不可以對 Demiurge 做的事，例如重新散布、修改或逆向工程，法律明文允許的情況除外。
- Demiurge 依「現狀」提供，不附任何形式的保證。

閱讀完整的[使用條款](https://taiwansi.org/demiurge/terms)。
