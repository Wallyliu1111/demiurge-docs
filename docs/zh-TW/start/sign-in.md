---
title: "登入與授權"
summary: "用 Google 登入，啟用免費的 Demiurge early access 授權。這個授權不是模型帳號。"
read_when:
  - 你第一次打開 Demiurge，看到授權登入頁
  - 你的 Demiurge 授權過期了
  - 你想知道授權會送出什麼，以及怎麼登出
x-i18n:
  source_path: start/sign-in.md
  source_headings:
    - "## Activate your license with Google"
    - "## If sign-in fails"
    - "## How the license stays active"
    - "## Settings → License & privacy"
    - "## Free during early access"
  source_component_anchors: [["stepOpen","open-demiurge"],["stepOpen","click-sign-in-with-google"],["stepOpen","finish-in-your-browser"],["stepOpen","choose-whether-to-share-usage-data"]]
  source_hash: 81465be66e8477a777d40c039d7dcb04053fe103226cd40e3d0d7ca68fbc3760
---

Demiurge 要有授權才能使用。用 Google 帳號登入，就能啟用授權。這個授權只用於 Demiurge：模型費用照舊由你在各家服務商的方案支付。

<Note>
這個授權不是模型帳號。你照舊用自己的帳號登入代理 CLI，模型費用由你自己的訂閱支付。Demiurge 不經手你的模型帳號或金鑰。
</Note>

## 用 Google 啟用授權

<Steps>
  <Step title="打開 Demiurge">
    Demiurge 第一次打開時，會顯示登入頁：**用 Google 帳號登入，啟用免費的 early access 授權。**
  </Step>
  <Step title="按「用 Google 登入」">
    瀏覽器會打開 Google 本身的登入頁，用來啟用你的 Demiurge 授權。Demiurge 會顯示 **請在瀏覽器完成登入。** 和**取消**按鈕。
  </Step>
  <Step title="在瀏覽器完成">
    登入完成後，瀏覽器頁面會說你可以關掉這個分頁，回到 Demiurge。
  </Step>
  <Step title="選擇要不要分享使用資料">
    Demiurge 會問要不要**與開發者分享使用資料**。預設是打開的。按**繼續**。之後可以隨時在**設定 → 授權與隱私**改。
  </Step>
</Steps>

登入後，同一個視窗就能直接使用，不用重新啟動。如果你還沒有主代理，Demiurge 接著會請你設定一個；見[你的第一個專案](/zh-TW/start/first-project)。

為了發給你授權，Demiurge 只向 Google 要求 `openid` 和 `email` 兩個權限範圍，所以只會拿到你 Google 帳號的固定編號和你的 email。它看不到你的 Google 密碼，Google 回傳的 token 一用完就丟掉。

## 登入失敗時

登入頁會顯示原因和**再試一次**按鈕。例如：

- **登入已取消。**
- **5 分鐘內沒有完成登入。**
- **連不上授權伺服器，請確認網路後再試。**

## 授權怎麼保持有效

- 每個授權效期 30 天，每天連上網路時會自動續期。
- 授權過期的話，Demiurge 會顯示**授權已過期，請連上網路後重新登入。**
- 沒有授權時，Demiurge 不會啟動代理，也不會替代理做任何事。之前留下、還在背景跑的終端機代理會繼續跑，但在你登入之前，Demiurge 不會替它們做任何事。

為了讓授權保持有效，Demiurge 一定會送出你的 Google 帳號、安裝編號、哪幾天有開 Demiurge，以及 app 版本。

## 設定 → 授權與隱私

這個設定頁會顯示你的授權，以及 Demiurge 送出哪些資料：

- **Google 帳號**：你的 Demiurge 授權發給的帳號。
- **方案**：Early access（免費）。
- **授權到期日**：授權到期的日期。每天連上網路時會自動續期。
- **與開發者分享使用資料**：預設打開。打開時，每天的回報還會帶上那天 Demiurge 開了多久、你啟動了幾個代理、各家 CLI 用了幾次，以及你打開了哪些頁面。絕不包含對話、專案名稱、檔案內容或任何模型帳號。關掉後就停止計算，並刪除還沒送出的使用資料。
- **看送出了什麼**：列出還沒送出和最近送出的每日紀錄，內容和送到伺服器的完全一樣。
- **登出**：從這台 Mac 移除 Demiurge 授權和還沒送出的紀錄。要重新用 Google 登入才能再使用 Demiurge。你的專案和代理不受影響。

## Early access 期間免費

Demiurge 不是開源軟體；使用授權以 Google 帳號為單位。Early access 期間免費，之後的價格可能改變。模型費用由你自己的 Claude、OpenAI 或 Google 訂閱支付。

保存哪些資料、留多久、怎麼要求刪除，見[隱私與授權](/zh-TW/help/privacy-and-license)、[隱私權政策](https://taiwansi.org/demiurge/privacy)和[使用條款](https://taiwansi.org/demiurge/terms)。
