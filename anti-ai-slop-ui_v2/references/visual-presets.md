# 六種結構級差異的非 AI Slop 預設風格與共創指南

[開啟六種風格結構預覽](../assets/style-preview.html)，以完全同一份 HTML 資料直接比較。**真正的風格差異不只是換色票**——切開預覽頁的「灰階結構檢視」即可看到：即使抽掉全部顏色，這六套系統從**版面拓樸、外框物理、表面材質、進度條工藝到按鈕力學**都截然不同。

所有風格皆避開第一代（藍紫漸層／Tailwind 藍／滿版膠囊）與第二代（奶油米色＋襯線大標＋鼠尾草綠）AI 預設陷阱，且全部文字與背景組合（含機台內凹液晶窗）均通過 WCAG AA（≥ 4.5:1，實測最低 5.55:1）對比檢查。

---

## 一、六套結構級設計語彙（Design Grammars）

| 風格 | `data-ui-style` | 明暗 | 結構與物理特徵（灰階亦一眼可辨） | 字體與適合場景 |
| --- | --- | --- | --- | --- |
| **報紙跨頁** | `editorial-broadsheet` | 淺色 | **完全取消外框卡片盒**；`4px` 粗頂線＋`3px double` 雙線刊頭；直列分欄數據、70% 垂直基準刻度針；次要動作改為 `底線文字 ↗` | `Newsreader` / `Noto Serif TC` ＋ `Plus Jakarta Sans`；適合入口網、政策／知識目錄、高管戰情簡報 |
| **實體機台** | `cassette-console` | 淺色 | 珠擊鋁合金立體機殼（含底緣厚度與內高光）；**內凹深色橄欖黑 LCD 液晶數據窗**；12 格分段式 LED 進度燈條；**3D 立體按壓機械鍵帽** | `DM Sans` ＋ `IBM Plex Mono`；適合工控設定、排程調度、測試機台、設備巡檢面板 |
| **活版印票** | `risograph-stamp` | 淺色 | 半色調網點紙底；`2px` 粗黑墨線框＋**`6px×6px` 零模糊硬塊錯位陰影**；底部**半圓撕票齒孔＋虛線裁切線**；微傾 `-2.5°` 蓋章式異常印記；45° 斜線網版進度條 | `Plus Jakarta Sans` ＋ `IBM Plex Mono`；適合現場工單、驗收簽認單、物料領用、問題追蹤票卡 |
| **切角重工** | `chamfer-rig` | 淺色 | **`clip-path` 45° 八角削角裝甲板与削角按鈕**（零圓角弧線）；頂部 45° 黑黃斜紋工程警戒樑；主卡左側 `6px` H 型鋼結構翼板 | `Barlow Condensed` 窄體工業字標 ＋ `JetBrains Mono`；適合半導體廠務、無塵室機台、建廠工務與安環稽核 |
| **向量雷達** | `phosphor-vector` | 深色 | 深空 `16px` 座標點陣畫布；**四角 L 型準星靶框**取代封閉實線卡片；刻度尺進度軌；`[ 檢視 ]` 與 `▸ 執行` 終端括號觸發器 | 全等寬 `IBM Plex Mono` / `JetBrains Mono`；適合電力／網路拓樸、24/7 異常雷達、資料庫與批次監控 |
| **烏木金繼** | `kiln-lacquer` | 深色 | **CSS Grid 轉置為「左欄直立書脊刊頭＋右欄畫廊內容」**（窄螢幕自動收折回頂列）；`1px` 鍛造金銅鑲線；`◆` 菱形金印引導與 `3px` 金絲進度軌 | `Noto Serif TC` ＋ `DM Sans` ＋ `JetBrains Mono`；適合高密度專案總覽、資產台帳、主管決策室、精品級內部平台 |

### 套用方式

1. 引入 [presets.css](../assets/styles/presets.css)，在根容器設定 `data-ui-style="<代碼>"`（例如 `<html data-ui-style="cassette-console">`）。
2. **同時獲得語意變數與結構元件**：
   - 語意變數：`--ui-canvas`、`--ui-surface`、`--ui-ink`、`--ui-muted`、`--ui-line`、`--ui-action`、`--ui-warn-*`、`--ui-alert-*`、`--ui-font`、`--ui-display`、`--ui-mono`。
   - 結構元件（可選用或參考改寫）：`.ui-sheet`、`.ui-head`、`.ui-telemetry`、`.ui-record-primary`、`.ui-badge-warn`、`.ui-badge-alert`、`.ui-progress`、`.ui-foot`、`.ui-btn-primary`、`.ui-btn-ghost`。
3. 風格與六種任務版型完全解耦，可任意搭配；同一產品內維持同一套設計語彙。需要 Platform Hub 原版七色陶瓷釉與章節跨頁時，另讀 [Platform Hub Style Seed](platform-hub-styleseed.md)。

---

## 二、使用者自訂風格共創指南（拒絕「只換顏色」的平庸改法）

當使用者不想直接套上面六款，而有自己的設計想像、品牌規範或參考作品時，進入**共創討論模式**。討論時請引導使用者一起決定**「結構物理」而不只是「主色票」**：

1. **物理材質與外框語法（Box Physics）**：要「無外框純分隔線（報紙／帳冊）」、「實體立體倒角機殼」、「硬邊錯位印刷陰影」、「幾何削角板」還是「極簡細線座標窗」？
2. **刊頭與版面拓樸（Header Topology）**：頂部橫向深色樑、無底色雙線報頭、還是左側直立書脊／側標？
3. **控制項與數據表現（Controls & Telemetry）**：按鈕是 3D 鍵帽、硬影印章、底線文字連結還是括號指令？進度與比例尺是細線基準針、分段燈格還是斜紋網版？
4. **字體性格與數字紀律（Typography）**：標題與內文是否有明確反差（襯線×無襯線、工業窄體×等寬、或全等寬工程字），並全面開啟 `font-variant-numeric: tabular-nums`。
5. **色彩分工與無障礙（Color & Contrast）**：確認畫布、表面、主次文字、唯一主動作色與異常色對比度 ≥ 4.5:1。若使用者的想法接近 AI Slop 陷阱（藍紫漸層、奶油紙＋襯線套版、滿版 `999px` 膠囊），先說明同質化風險並提出保留原意但結構更鮮明的替代方案供使用者拍板；屬企業既定品牌則加 `unslop-ignore: <理由>` 保留。
