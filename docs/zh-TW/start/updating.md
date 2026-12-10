---
title: "更新與移除"
summary: "換掉 app 就能更新 Demiurge；找到資料放在哪裡、選擇關閉時代理怎麼處理，以及移除 Demiurge。"
read_when:
  - Demiurge 出了新版本
  - 你想知道 Demiurge 把你的資料放在哪裡
  - 你想從 Mac 移除 Demiurge
x-i18n:
  source_path: start/updating.md
  source_headings:
    - "## Update"
    - "## When you quit"
    - "## Where your data is"
    - "## Uninstall"
  source_hash: db04242a7a0e888fc1df26fb07f08c20318fc078652054b0c33d4f262d636ca9
---

## 更新

從 [GitHub Releases](https://github.com/Wallyliu1111/Demiurge/releases) 下載新版本，取代「應用程式」裡的 `Demiurge.app`。你的代理和資料都會留著。

每個版本改了什麼，見[版本說明](/zh-TW/releases/v0.1.18)。

## 關閉時

關掉 Demiurge 後，代理可以在背景繼續跑；再打開時會重新接上。

這在**設定 → 啟動與關閉**的**關閉 app 時**選擇：

- **讓代理繼續在背景跑**（預設）
- **一併停止所有代理**

**關閉 app 前先詢問**打開時（預設打開），每次在代理還在跑的時候關閉 Demiurge，都會問你：**讓代理繼續跑並結束**、**全部停止並結束**或**取消**。勾選**之後不再詢問**就不會再問。如果有些代理沒辦法留在背景，Demiurge 關閉前還是會問一次。

## 你的資料在哪裡

- app 的資料庫和設定在 `~/Library/Application Support/Demiurge/`。
- 代理的身分、技能和 clone 下來的專案在 `~/Demiurge/`。

## 移除

把 `Demiurge.app` 移到垃圾桶。如果也要移除資料，刪掉上面那兩個資料夾。

<Warning>
這兩個資料夾存著你所有代理的紀錄，刪掉就無法復原。
</Warning>

移除 app 不會移除授權伺服器保存的帳號資料。要查看或刪除這些資料，請照[隱私權政策](https://taiwansi.org/demiurge/privacy)的說明做。
