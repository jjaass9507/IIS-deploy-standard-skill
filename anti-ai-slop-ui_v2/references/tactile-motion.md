# 一百一十四款實體與工藝微互動素材庫與「舉一反三」造新零件公式

開啟[實體機構微互動預覽](../assets/motion-gallery.html)直接實測全部 **114 款**（19 大功能領域 × 6 款）元件，並即時切換 24 種實體機殼風格查看適配效果。

本素材庫以**零外部依賴的原生 CSS 與 Vanilla JS**（[tactile-motion.css](../assets/motion/tactile-motion.css) ＋ [tactile-motion.js](../assets/motion/tactile-motion.js)）封裝 114 個涵蓋企業、廠務、監控追蹤、儀表接線、閱讀檢索、表單審批與空間展演等常見互動場景的零件（參考 Vercel Design Engineering / Rauno Freiberg `Devouring Details`、Emil Kowalski、Motion Primitives、Magic UI、Cult UI、Evil Charts、Kibo UI、Fancy Components、Kokonut UI、Raycast、Teenage Engineering OP-1、SmoothUI、React Bits、Animate UI、Origin UI，以及最新擴大吸收的 **Tremor、Web Awesome / Shoelace、Zag.js / Ark UI、Mantine、Skiper UI、Eldora UI、Hover.dev、3D Slicer / BIM、航空 ATC 雷達、臨床監護儀、機械計時碼錶、Eurorack 接線盤與暗房底片燈箱**等跨領域工藝並轉譯為非 AI Slop 的器物語言），並匯出底層物理引擎 `TactileMotion.createSpring`，讓 Agent **既可直接按需取用現成元件，也能依「舉一反三合成公式」組裝出新元件**。

所有動畫嚴格操作 GPU 合成屬性（`transform`、`opacity`、`clip-path`、`grid-template-rows`），並內建 `prefers-reduced-motion` 與 `@media (hover: hover)` 保護。

---

## 一、核心原則：依功能需求挑必要的放，不是 114 款全都要用

**請把本素材庫當作「五金零件櫃」，而不是「每做一個平台都要全上的套餐」。**

實體工藝之所以耐看，是因為每個機構都在對應的位置發揮實際功能。如果把滾輪、翻牌、旋鈕、掀蓋、捲簾、圖表、終端、雷達、碼錶、百葉全塞進同一個畫面，反而會製造新的視覺噪音與操作負擔。規劃平台時請遵守以下克制邊界：

- **單頁預算 0～2 款為常態**：一般頁面靠所選風格（`presets.css`）內建的 CSS 按鍵行程與讀數窗反應就已經足夠；只在真正需要特定物理隱喻的互動點，才引入對應的 JS 動態零件。
- **依實際功能需求對號入座（該用才用、不該用就不加）**：

| 平台功能場景 | 建議選用零件（擇 1–2 款） | 什麼情況「不要用」 |
| --- | --- | --- |
| 即時變動數據、監控負載、趨勢與警報 | `TM-01` 滾輪、`TM-02` 翻牌、`TM-03` 指針錶、`TM-13` 電平錶、`TM-25` 趨勢紙帶、`TM-26` 燈箱警報盤 | 靜態歷史帳表、不會即時跳動的純文字欄位，用等寬數字即可，**不要硬加翻牌或滾輪** |
| 高風險／不可逆操作與正式簽核 | `TM-06` 長按充能、`TM-07` 掀蓋撥桿、`TM-14` 核准鋼印、`TM-15` 滑軌插銷、`TM-27` PIN 鍵盤、`TM-28` 雙鑰匙互鎖 | 日常高頻的「儲存」「查詢」「換頁」按鈕**禁止**加長按、掀蓋、插銷或密碼鎖，避免拖慢效率 |
| 連續參數、數量步進、排程與 2D 校正 | `TM-05` 拖曳尺規、`TM-08` 旋鈕、`TM-09` 雙推桿、`TM-16` 指撥輪、`TM-29` 班別轉輪、`TM-30` XY 靶盤 | 需要直接鍵盤精確輸入多位數金額或長編碼的欄位，保留標準輸入框優先 |
| 運轉開關、流程進度、快捷指令與導覽 | `TM-04` 多段撥桿、`TM-17` 3D 翹板、`TM-18` 軌道步驟條、`TM-19` 滑軌頁籤、`TM-31` 快捷指令列、`TM-32` 路徑耳標 | 僅 2 個靜態跳頁連結或無狀態分頁，直接用簡潔文字按鈕即可 |
| 前後比對、詳情檢視、分欄與收件投遞 | `TM-10` 檔案抽屜、`TM-20` 對比捲簾、`TM-21` 側邊滑板、`TM-22` 翻轉銘牌、`TM-33` 雙欄隔板、`TM-34` 進紙投遞槽 | 內容本來就很短或必須一眼同時看全的表格，直接攤平顯示、不必強迫摺疊或翻面 |
| 通知、點檢核銷、剪貼、液位、進度與篩選 | `TM-11` 堆疊紙條、`TM-12` 打孔清單、`TM-23` 鍵帽複製鍵、`TM-24` 玻璃液位槽、`TM-35` 分段進度帶、`TM-36` 篩選銘牌槽 | 高頻 CRUD 長列表維持乾淨零進場延遲，不要替每列資料硬加淡入或彈跳 |
| 空間手勢、快捷列、重排與憑證卡 | `TM-37` 感應工具列、`TM-38` 磁吸主鍵、`TM-39` 變形狀態島、`TM-40` FLIP 佇列、`TM-41` 3D 傾斜銘牌、`TM-42` 圓盤快選 | 磁吸與 3D 傾斜一頁最多只放 **1 處**焦點元素，絕不套用在整排卡片或普通表單鍵上 |
| 文字解碼、排序表格、排程與設備樹 | `TM-43` 電傳解碼、`TM-44` SVG 形變鍵、`TM-45` 漸隱捲動帶、`TM-46` FLIP 排序表、`TM-47` 可調時程條、`TM-48` 導線設備樹 | 靜態文章標題不要亂套文字解碼；一般表格無須每列淡入，只在切換排序時用 FLIP 幫助眼睛追蹤 |
| 資料流拓樸、熱力圖、版本差異與點位圖 | `TM-49` 拓樸流向圖、`TM-50` 雙環 KPI、`TM-51` 熱力矩陣、`TM-52` 互動柱狀圖、`TM-53` 版本 Diff、`TM-54` 平面圖點位盤 | 單一數字直接用文字或讀數窗，不要為了好看硬畫圓環或柱狀圖 |
| 系統檢核終端、原地編輯、驗證碼與倒數 | `TM-55` 檢核終端機、`TM-56` 原地編輯格、`TM-57` 六格碼槽、`TM-58` SLA 倒數、`TM-59` 撤銷條、`TM-60` 狀態跑馬帶 | 一般靜態公告頁不要放跑馬帶分散注意力；長表單不要全改成原地編輯格 |
| 工單翻疊、圖面細檢、SQL 審查與泳道排程 | `TM-61` 檔案疊翻卡、`TM-62` 光學放大鏡、`TM-63` 行號設定盒、`TM-64` 三欄泳道板、`TM-65` 機械月曆盤、`TM-66` 鍵帽快捷列 | 一般單日輸入欄位用原生日期即可；小於 3 筆工單無須硬上泳道看板 |
| 主行動字體、導覽底線、釉色、頻譜與撥補 | `TM-67` 逐字翻滾鍵、`TM-68` 方向底線、`TM-69` 釉色票盤、`TM-70` 16 軌頻譜、`TM-71` 雙向撥補卡、`TM-72` 協作銘牌疊 | 逐字翻滾僅限 1 處主要按鈕，絕不套用於整排表單；非振動／音頻場景不放頻譜條 |
| 附件夾預覽、釘選清單、EV 校正與彈性滑桿 | `TM-73` 3D 檔案夾、`TM-74` 釘選清單、`TM-75` EV 刻度尺、`TM-76` 流體導覽列、`TM-77` 時長快選、`TM-78` 彈性滑桿 | 只有 1 個附件的列直接放下載連結，不必套 3D 檔案夾；精準小數輸入保留輸入框 |
| 配額容量、設備展卡、執行態、掃描燈與撕聯 | `TM-79` 四段容量尺、`TM-80` 橫向展卡、`TM-81` 三態進度鈕、`TM-82` 3×3 掃描燈、`TM-83` 增量徽章、`TM-84` 撕票簽收聯 | 超過 6 台設備請改用表格而非橫向展卡；無簽收動作的一般明細不要硬畫撕票虛線 |
| 服務妥善率、目標達標、漏斗、雷達與脈搏 | `TM-85` 30日追蹤條、`TM-86` 子彈目標圖、`TM-87` 轉化漏斗、`TM-88` 雷達狀態盤、`TM-89` 心跳示波帶、`TM-90` 雙向漲跌條 | 非即時／無方位或無目標基準線的數據，用單行帳本數字即可，不要硬放雷達或 ECG 波形 |
| 計時碼錶、訊號路由、羅盤、指撥與檢片 | `TM-91` 機械碼錶、`TM-92` 4×4 接線盤、`TM-93` 羅盤盤、`TM-94` 8位元DIP排、`TM-95` 5段等化器、`TM-96` 35mm檢片燈箱 | 僅在真實計時、路由矩陣、方位設定、位元旗標或挑片審查場景使用；一般單選表單勿硬套 |
| 長文縮圖導覽、目錄軌、關鍵字檢索與遮罩 | `TM-97` 縮圖導覽條、`TM-98` 進度目錄軌、`TM-99` 關鍵字檢索、`TM-100` 規範腳註卡、`TM-101` 機密遮罩條、`TM-102` 快捷鍵錄製 | 短於一頁的簡短說明不需縮圖導覽條與目錄軌；非敏感資訊不要亂加機密遮罩 |
| 金鑰檢核、三態授權、嚴重度、標籤與手寫簽名 | `TM-103` 4階強度條、`TM-104` 三態核取組、`TM-105` 5階嚴重度、`TM-106` 標籤輸入列、`TM-107` 複合分割鍵、`TM-108` 手寫簽名板 | 單一動作按鈕不必硬拆分割鍵；無法律或完工驗收需求的一般送出不要強制手寫簽名 |
| 聚光檢視、銘牌帶、樓層剖面、稽核回放與百葉 | `TM-109` 聚光檢視卡、`TM-110` 雙向銘牌帶、`TM-111` 樓層剖面器、`TM-112` 稽核回放器、`TM-113` 斷點實測框、`TM-114` 百葉顯露板 | 聚光卡與百葉窗一頁最多 1 處；非設計工具／非多樓層場景不放斷點拉桿或剖面器 |

---

## 二、一百一十四大實體與工藝動態元件速查（19 大功能分類 × 6 款）

### A. 數據與即時遙測（Telemetry & Readouts）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-01** | **機械進位滾輪計數器** | `.tm-odometer` / `data-tm-odometer` | 電表、產量、金額即時跳動：每位數獨立 `0–9` 字輪與滾筒曲率遮罩 |
| **TM-02** | **雙葉機械翻頁字牌** | `.tm-splitflap` / `data-tm-splitflap` | 棟別狀態碼、排程節點、站點看板：獨立字片經中繼字元做 3D 中縫翻轉 |
| **TM-03** | **彈簧阻尼指針與游標錶** | `.tm-gauge` / `data-tm-gauge` | 設備負載率、壓差、容量比例：二階虎克定律彈簧（保留打斷慣性）同步驅動指針與游標 |
| **TM-13** | **12 段 LED 電平錶（峰值保持）** | `.tm-vu-bar` / `data-tm-vu-bar` | 電流、CPU、即時流量監控：綠→琥珀→紅 12 段分區燈塊＋慢速回落 Peak-Hold 峰值點 |
| **TM-25** | **紙帶紀錄儀即時趨勢條** | `.tm-spark-tape` / `data-tm-spark-tape` | 繞組溫度、壓差、回應延遲近期走勢：格線內凹紙帶＋SVG 曲線＋紅點紀錄筆頭與漲跌差 |
| **TM-26** | **工業燈箱警報矩陣盤** | `.tm-annunciator` / `data-tm-annunciator` | 多機台／多區域健康總覽：正常安靜低調、異常點亮警報紅，點擊執行消音確認（ACK） |

### B. 安全放行與權限閘門（Safety & Approval Gates）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-06** | **防誤觸長按充能簽認鍵** | `.tm-hold-guard` / `data-tm-hold` | 送電放行、刪除、批次簽認：按住線性 `clip-path` 充能取代 Confirm 彈窗，鬆手即彈回 |
| **TM-07** | **兩段式防誤觸掀蓋撥桿** | `.tm-toggle-guard` / `data-tm-toggle-guard` | 緊急切離、高危開關：先點開 3D 紅色透明保護蓋，再撥動內部金屬撥桿並點亮狀態 LED |
| **TM-14** | **實體核准鋼印／油墨簽核章** | `.tm-stamp` / `data-tm-stamp` | 審批通過、覆核簽認、驗收蓋章：紅色實心章自懸空重壓落印並帶底紙回震 |
| **TM-15** | **滑軌插銷解鎖條** | `.tm-slide-lock` / `data-tm-slide-lock` | 正式版發佈、DB Migration、鎖帳：將金屬插銷拖至終點卡槽放行，中途鬆手由彈簧彈回 |
| **TM-27** | **機械四碼覆核 PIN 鍵盤** | `.tm-pin-keypad` / `data-tm-pin-keypad` | 交接班確認、特權解鎖、工號後四碼驗證：實體鍵帽＋4 格 LED 槽，錯誤時水平回震清空 |
| **TM-28** | **雙人覆核互鎖鑰匙槽** | `.tm-dual-key` / `data-tm-dual-key` | 撥款、正式機權限核發（四眼原則）：左右兩顆鎖芯同時轉至 90° 才解鎖執行放行鍵 |

### C. 精密數值與參數輸入（Precision Parameter Inputs）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-05** | **游標拖曳微調數值器** | `.tm-scrubber` / `data-tm-scrubber` | 工程參數與閾值：`setPointerCapture` 左右拖尺規調值，`Shift` 切換 1/4 精密微調 |
| **TM-08** | **12 檔棘輪刻度旋鈕** | `.tm-knob` / `data-tm-knob` | 頻率、倍率、權重：上下拖曳／滑鼠滾輪／方向鍵旋轉，帶 12 檔卡點吸附與外環弧線 |
| **TM-09** | **雙推桿上下限區間滑軌** | `.tm-fader` / `data-tm-fader` | 溫度／壓力正常上下限區間：混音台內凹導軌＋雙顆帶防滑紋金屬推桿，防交錯碰撞 |
| **TM-16** | **機械指撥輪步進計數器** | `.tm-thumbwheel` / `data-tm-thumbwheel` | 設備台數、批次數量、工位數：滾花壓鍵＋滑鼠滾輪上下棘輪跳格讀數窗 |
| **TM-29** | **機械轉輪班別／時段選擇器** | `.tm-drum-picker` / `data-tm-drum-picker` | 棟別、早中夜班、排程時段：多軸內凹滾筒窗支援按鈕與滑鼠滾輪循環轉選 |
| **TM-30** | **2D 座標微調十字靶盤** | `.tm-matrix-pad` / `data-tm-matrix-pad` | 感測器 X/Y 零點校正、風險矩陣定位：十字準線格盤拖曳實體紅點游標或鍵盤四向微調 |

### D. 模式切換與流程推進（Navigation & Workflow State）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-04** | **無閃爍多段卡位撥桿** | `.tm-detent` / `data-tm-detent` | 運轉模式、檢視切換：雙層重疊＋`clip-path: inset()` 滑移，文字與底色零色差反白 |
| **TM-17** | **3D 實體翹板開關** | `.tm-rocker` / `data-tm-rocker` | 設備啟停、自動同步開關：3D `rotateY` 翹板傾斜與 `I / O` 刻印，取代扁平膠囊 Toggle |
| **TM-18** | **軌道滑標里程碑步驟條** | `.tm-rail-stepper` / `data-tm-rail-stepper` | 表單精靈、工單簽核階段：底部導軌上的實體滑標由彈簧驅動平滑定位至目標站點 |
| **TM-19** | **滑軌指針頁籤列** | `.tm-tab-bar` / `data-tm-tab-bar` | 頁內切換規格／異常／稽核：純 GPU `translateX + scaleX` 滑移指示條，自動適應字寬 |
| **TM-31** | **機械快捷指令跳轉列** | `.tm-command-bar` / `data-tm-command-bar` | 大型平台快速檢索功能與工單：即時過濾＋鍵盤 `↑`/`↓` 側邊游標滑移＋`Enter` 執行 |
| **TM-32** | **活頁索引層級路徑條** | `.tm-crumb-trail` / `data-tm-crumb-trail` | 多層級廠務設備樹／組織導覽：索引耳標按壓切換，點回上層即時標示收捲子層 |

### E. 比對檢視與容器收納（Inspect, Compare & Containers）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-10** | **活頁檔案抽屜手風琴** | `.tm-drawer-stack` / `data-tm-drawer-stack` | 工單歷程、簽核步驟、FAQ：CSS Grid `0fr → 1fr` 零跳動展開＋實體金屬拉把位移 |
| **TM-20** | **雙層圖面／數據對比捲簾** | `.tm-curtain` / `data-tm-curtain` | 改善前後數據、圖面修訂版次、熱像比對：`clip-path: inset()` 零重排捲簾＋滾花拉把 |
| **TM-21** | **側邊抽屜工作滑板** | `.tm-slide-panel` / `data-tm-slide-panel` | 清單頁右側拉出詳情／審批抽屜：保留主列表脈絡，支援遮罩與 `Esc` 快速收合 |
| **TM-22** | **雙面設備銘牌檢視卡** | `.tm-flip-card` / `data-tm-flip-card` | 設備摘要卡正面保持低噪音，3D `rotateY(180deg)` 翻看背面資產編號、型號與校驗日 |
| **TM-33** | **可拖曳雙欄工作隔板** | `.tm-split-pane` / `data-tm-split-pane` | 左清單右詳情、左 SQL 右結果：中央滾花隔板條無段拖曳配比（附最小寬度保護） |
| **TM-34** | **實體進紙槽檔案投遞口** | `.tm-file-drop` / `data-tm-file-drop` | 上傳 Excel／CSV／照片：掃描儀進紙槽造型＋拖入亮框收緊＋印出收件銘牌回執 |

### F. 回饋、檢核與剪貼操作（Feedback, Audit & Utility）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-11** | **堆疊告警紙條通知盤** | `.tm-toast-stack` / `data-tm-toast-stack` | 系統告警與操作回報：新紙條推入、舊紙條自動微縮疊後方，Hover 或點擊扇形展開 |
| **TM-12** | **機械打孔點檢核銷清單** | `.tm-punch-list` / `data-tm-punch-list` | 巡檢表、驗收與上線檢核：點擊落印金屬圓孔印記＋左至右劃銷線，觸發 `tm:punch` 事件 |
| **TM-23** | **鍵帽彈壓複製按鈕** | `.tm-copy-key` / `data-tm-copy-key` | 複製工單號、SQL、連線字串：下壓點亮綠色確認 LED 並切換「✓ 已複製」，1.5 秒自動復位 |
| **TM-24** | **刻度玻璃液位／配額槽** | `.tm-liquid-bar` / `data-tm-liquid-bar` | 儲槽液位、磁碟配額、預算消耗：`createSpring` 驅動 `scaleY` 液面慣性與高水位警戒態 |
| **TM-35** | **機械分段批次進度帶** | `.tm-progress-strip` / `data-tm-progress-strip` | 批次匯入、報表產出、部署打包：10 格獨立刻度艙標示已完成／執行中／待處理階段 |
| **TM-36** | **實體銘牌篩選插槽列** | `.tm-tag-rack` / `data-tm-tag-rack` | 表格多條件篩選：點擊銘牌插進卡槽（下沉＋亮點），再點退出，並支援一鍵全部退卡 |

### G. 空間動效與直接操作手勢（Spatial, Dock & Direct Manipulation）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-37** | **物理距離感應工具列** | `.tm-dock` / `data-tm-dock` | 工作台底部捷徑列：依游標距離計算餘弦放大與浮起曲線＋上方精準提示牌 |
| **TM-38** | **磁吸游標致動鍵** | `.tm-magnetic` / `data-tm-magnetic` | 首屏唯一主行動鍵：游標進入時由 `createSpring` 微微磁吸牽引（±9px），移開彈簧回正 |
| **TM-39** | **動態變形狀態膠囊條** | `.tm-morph-bar` / `data-tm-morph-bar` | 背景任務／連線迷你狀態條：平常緊湊單行，點擊流暢展開雙行任務進度面 |
| **TM-40** | **FLIP 物理重排優先佇列** | `.tm-reorder-list` / `data-tm-reorder-list` | 排程優先度、簽核關卡與巡檢順序：點擊上下移位以 FLIP 位移平滑交換並重算序號 |
| **TM-41** | **3D 金屬光澤傾斜銘牌** | `.tm-tilt-plate` / `data-tm-tilt-plate` | 資產識別證、憑證卡：克制 ±7° 3D 傾斜＋低調金屬拉絲反光掃描線（零彩虹霓虹） |
| **TM-42** | **圓盤快選動作菜單** | `.tm-radial-dial` / `data-tm-radial-dial` | 畫布與設備拓樸節點快選：點擊樞紐由中心沿極座標半徑彈射展開 5 顆衛星動作鍵 |

### H. 文本顯露、資料表格與時間軸工藝（Typography, Data & Timeline Craft）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-43** | **機械電傳解碼文字** | `.tm-scramble` / `data-tm-scramble` | 系統版號、機密碼、狀態切換：由左至右短暫等寬字元滾動解碼定格（≤ 350ms） |
| **TM-44** | **雙態 SVG 線段形變按鈕** | `.tm-icon-morph` / `data-tm-icon-morph` | 面板開合、串流暫停／續跑：同一組 SVG 線段經 `rotate / translate` 平滑形變（☰ ⇄ ✕） |
| **TM-45** | **漸隱邊緣橫向捲動帶** | `.tm-scroll-fade` / `data-tm-scroll-fade` | 窄螢幕寬欄或長章節列：動態切換 `mask-image` 邊緣漸隱與左右快速跳頁箭頭 |
| **TM-46** | **FLIP 物理重排資料表** | `.tm-sort-table` / `data-tm-sort-table` | 工單清單、設備健康排行：點表頭排序時各列以 FLIP 平滑滑移到新名次，眼睛好追蹤 |
| **TM-47** | **可拖移調整區間時程條** | `.tm-gantt-scrub` / `data-tm-gantt-scrub` | 歲修窗口、機台保養排程：拖曳整條工期平移或拉動左右端點伸縮起訖天數 |
| **TM-48** | **伸縮導線層級設備樹** | `.tm-tree-view` / `data-tm-tree-view` | 廠區 → 系統 → 設備階層瀏覽：清晰垂直導線＋`0fr → 1fr` 零跳動展開與箭頭旋轉 |

### I. 圖表、拓樸與視覺化微互動（Charts, Topology & Visual Analytics）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-49** | **拓樸管路脈衝流向圖** | `.tm-flow-beam` / `data-tm-flow-beam` | 資料管線（Kepware→ETL→DB）或水電拓樸：SVG 路徑訊號脈衝流動，點節點模擬斷流告警 |
| **TM-50** | **雙環彈簧達成率儀表** | `.tm-ring-gauge` / `data-tm-ring-gauge` | SLA 達成率、月度保養完成率：`createSpring` 驅動圓環 `stroke-dashoffset`，低標自動轉紅 |
| **TM-51** | **時段異常熱力矩陣** | `.tm-heatmap` / `data-tm-heatmap` | 近 28 日告警密度分布：5 階色塊，移入即時顯示當日件數、點擊鎖定篩選 |
| **TM-52** | **焦點降噪互動柱狀圖** | `.tm-bar-chart` / `data-tm-bar-chart` | 各棟別能耗／異常比較：移入聚焦單柱並降噪其餘柱體，純 GPU `scaleY` 平滑切換視角 |
| **TM-53** | **權限／設定版本差異比對器** | `.tm-diff-ledger` / `data-tm-diff-ledger` | 人員權限異動稽核與設定版次對照：綠增紅刪標記，一鍵切換「僅看異動行」 |
| **TM-54** | **廠區平面圖點位標註盤** | `.tm-pin-map` / `data-tm-pin-map` | 樓層平面圖或機櫃配置上的設備座標針：點擊針頭放大對焦並於底端銘牌顯示即時讀值 |

### J. 現場作業、終端日誌與表單精細回饋（Live Ops, Terminal & Inline Form Craft）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-55** | **逐行印字檢核終端機** | `.tm-terminal` / `data-tm-terminal` | `selfcheck` 與部署乾跑日誌：逐行平滑列印 `[OK]`／`[WARN]` 狀態碼，可隨時重跑 |
| **TM-56** | **表格原地點擊編輯格** | `.tm-inline-edit` / `data-tm-inline-edit` | 快速改備註、交期而不必開大彈窗：點擊原地編輯，`Enter` 儲存閃綠框、`Esc` 取消還原 |
| **TM-57** | **六格自動跳格工號／驗證碼槽** | `.tm-otp-cells` / `data-tm-otp-cells` | 工號快輸、驗證碼與序號核對：自動跳格、支援 `Backspace` 回退與整串貼上自動填滿 |
| **TM-58** | **SLA 剩餘回應倒數計時器** | `.tm-countdown` / `data-tm-countdown` | P1 告警回應期限或維護停機窗口：`MM:SS` 等寬讀數＋線性消耗條，低於 25% 轉紅警戒 |
| **TM-59** | **可復原刪除撤銷條** | `.tm-undo-bar` / `data-tm-undo-bar` | 取代二次確認彈窗：先樂觀封存並推進 4 秒消耗條，期間點「復原」立即撤銷 |
| **TM-60** | **可暫停設備狀態跑馬帶** | `.tm-ticker-strip` / `data-tm-ticker-strip` | 戰情室頁頂即時遙測摘要帶：滑鼠移入自動暫停方便抄錄，支援手動暫停與降動態靜止 |

### K. 卡片堆疊、光學檢視與程式碼工作台（Card Deck, Optics & Code Workbench）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-61** | **實體工單檔案疊翻卡** | `.tm-card-deck` / `data-tm-card-deck` | 待辦工單與簽核佇列逐張檢視：三層深度疊放，點擊最前卡撥出至牌底，後方卡平滑遞補 |
| **TM-62** | **精密光學放大鏡檢視窗** | `.tm-loupe-zoom` / `data-tm-loupe-zoom` | 管路藍圖、設備銘牌與熱像圖細節檢視：2.4× 圓形十字準線放大鏡跟隨游標，點擊鎖定對焦 |
| **TM-63** | **帶行號與一鍵複製設定盒** | `.tm-code-block` / `data-tm-code-block` | DBA 建置 SQL、環境設定與 Migration 審查：點擊任一行高亮標記焦點，右上鍵帽複製點亮綠 LED |
| **TM-64** | **精簡三欄狀態泳道移轉板** | `.tm-kanban-mini` / `data-tm-kanban-mini` | 精簡工單三階段流轉（待處理／處理中／已結案）：點 `← / →` 以 FLIP 位移跨欄並同步更新欄計數 |
| **TM-65** | **機械月曆日期區間選擇盤** | `.tm-mini-cal` / `data-tm-mini-cal` | 雙週歲修窗口、排班區間設定：依序點擊起始日與結束日，反白整段區間並回報總天數 |
| **TM-66** | **實體鍵帽快捷鍵提示列** | `.tm-kbd-hud` / `data-tm-kbd-hud` | 鍵盤重度工作台操作輔助：實際敲擊鍵盤按鍵或點擊 3D 鍵帽皆同步下壓並回報對應動作 |

### L. 字體動態、釉色票與訊號微互動工藝（Kinetic Type, Glaze Swatch & Signal Craft）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-67** | **逐字機械翻滾按鈕** | `.tm-letter-swap` / `data-tm-letter-swap` | 首屏唯一主行動鍵：滑入、聚焦或點擊時每字元以 22ms 錯峰做雙層垂直機械滾輪切換 |
| **TM-68** | **方向感知滑入底線連結** | `.tm-underline-sweep` / `data-tm-underline-sweep` | 刊頭章節導覽與索引列：移入由左側繪入細線、移出往右側收回，純 GPU `scaleX` 零重排 |
| **TM-69** | **精密工業釉色票選擇盤** | `.tm-swatch-bar` / `data-tm-swatch-bar` | 標籤分類、圖表圖例與品牌強調色挑選：8 款通過 WCAG AA 對比之工業釉色（零 AI 藍紫） |
| **TM-70** | **16 軌振動／音頻頻譜檢視條** | `.tm-waveform` / `data-tm-waveform` | 馬達軸承振動、壓縮機異常頻譜即時監測：16 軌 GPU `scaleY` 動態條，支援凍結取樣與共振告警態 |
| **TM-71** | **庫存／配額雙向撥補移轉卡** | `.tm-currency-flow` / `data-tm-currency-flow` | 備品倉→現場線撥補或配額調撥：觸發時導管閃過單向脈衝並即時重算兩端餘量，支援一鍵對調 |
| **TM-72** | **協作人員銘牌疊** | `.tm-avatar-pile` / `data-tm-avatar-pile` | 值班小組與審核會簽名單：無卡通頭像的等寬工號銘牌疊，移入扇開、點擊展開全名與職責 |

### M. 實體檔案夾、物理滑尺與定時排程（Tactile Folders, Rulers & Spring Sliders）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-73** | **3D 實體檔案夾扇開檢視** | `.tm-folder-peek` / `data-tm-folder-peek` | 工單多附件預覽封套：移入或點擊時檔案夾封面做 3D 傾角掀開並扇出內部三份文件 |
| **TM-74** | **釘選置頂 FLIP 物理清單** | `.tm-pin-list` / `data-tm-pin-list` | 異常與重點待辦清單：點擊釘選按鈕以 FLIP 物理滑移升至頂端，取消釘選平滑歸位 |
| **TM-75** | **相機 EV 曝光補償刻度滑尺** | `.tm-exposure-ruler` / `data-tm-exposure-ruler` | 感測器零點補償、門檻微調：中央紅準線固定，左右拖曳內凹刻度尺本體校正偏差值 |
| **TM-76** | **流體游標跟隨高亮導覽列** | `.tm-hover-rail` / `data-tm-hover-rail` | 頁內視角切換列：共用單一 GPU 滑塊跟隨游標與鍵盤焦點滑移，移開後自動停回當前選中項 |
| **TM-77** | **機械定時器時長快選列** | `.tm-duration-dial` / `data-tm-duration-dial` | 告警維護靜音窗口與短停機排程：`5m/15m/30m/1h/4h` 機械阻尼快選並即時換算復歸時間 |
| **TM-78** | **彈性過拉阻尼物理滑桿** | `.tm-elastic-slider` / `data-tm-elastic-slider` | 閥門開度與出力比例控制：拖曳超過左右極限時軌道隨 `createSpring` 微幅彈性拉伸並鬆手回彈 |

### N. 容量配額、展卡與簽收單工藝（Capacity Meters, Expand Strips & Receipt Stubs）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-79** | **四段分色容量／配額尺** | `.tm-context-meter` / `data-tm-context-meter` | 儲存空間、Token 與系統配額分布：4 段實心色塊比例條，移入聚焦單段並降噪其餘區段 |
| **TM-80** | **橫向摺頁伸縮設備銘牌卡** | `.tm-accordion-strip` / `data-tm-accordion-strip` | 4 台關鍵主機並排速覽：點擊任一設備銘牌平滑展寬顯示詳細讀值，其餘自動收窄節省空間 |
| **TM-81** | **三態執行進度形變鈕** | `.tm-status-btn` / `data-tm-status-btn` | 單鍵完成 `待命 → 脈動寫入中 → 綠底勾選完成` 三態閉環回饋，取代額外提示彈窗 |
| **TM-82** | **3×3 工業點陣掃描狀態燈** | `.tm-matrix-pulse` / `data-tm-matrix-pulse` | 後端輪詢與 PLC 連線狀態：以 3×3 LED 矩陣斜向掃描取代俗氣旋轉圈，區分輪詢／待命／鎖定 |
| **TM-83** | **垂直滾動增量計數徽章** | `.tm-count-badge` / `data-tm-count-badge` | 未結異常數與待審計數：增減時依方向做垂直槽滾動過渡，達警戒門檻自動轉為朱砂紅槽 |
| **TM-84** | **齒孔撕票簽收單聯** | `.tm-ticket-stub` / `data-tm-ticket-stub` | 領料單與外包驗收簽收：點擊右側聯單沿虛線齒孔位移分離並轉綠存查，再點可復原 |

### O. 系統監控、追蹤條與微視覺化（Monitoring, Trackers & Micro-Visualizations）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-85** | **30 日服務健康度追蹤條** | `.tm-uptime-track` / `data-tm-uptime-track` | SLA 妥善率與維護窗口日曆：30 格分色追蹤條，移入檢視明細、點擊切換狀態即時重算妥善率 |
| **TM-86** | **Tufte 子彈目標達成圖** | `.tm-bullet-chart` / `data-tm-bullet-chart` | 節能達標率與月績效比對：三階灰底品質帶＋實績橫條＋朱砂紅目標基準線，高密度取代圓形儀表 |
| **TM-87** | **流程轉化漏斗階梯條** | `.tm-funnel-steps` / `data-tm-funnel-steps` | 工單立案→派工→複測→結案漏斗：比例橫條＋點擊聚焦降噪其餘列，一眼找出瓶頸環節 |
| **TM-88** | **雷達掃描方位狀態盤** | `.tm-radar-sweep` / `data-tm-radar-sweep` | 廠區／戶外感測點方位監控：ATC 旋轉掃描光束＋可點擊光點追蹤目標，支援暫停與降動態靜止 |
| **TM-89** | **即時心跳／脈搏示波帶** | `.tm-ecg-trace` / `data-tm-ecg-trace` | 服務心跳與生命徵象監測：暗底格線＋SVG 脈搏描繪，依正常／偏高／尖峰異常自動加速並變色 |
| **TM-90** | **雙向漲跌對比指標組** | `.tm-delta-pill` / `data-tm-delta-pill` | 同期能耗或成本正負變動：中央零軸向右深綠、向左朱砂紅延展，同步顯示百分比徽章 |

### P. 儀表刻度、接線盤與精密硬體（Horology, Patchbay & Precision Hardware）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-91** | **機械計時碼錶與分段計圈器** | `.tm-chrono-watch` / `data-tm-chrono-watch` | 現場測試與停機耗時量測：指針秒盤同步百分之一秒等寬讀數，支援多次分段（Lap）紀錄與歸零 |
| **TM-92** | **4×4 訊號路由接線矩陣盤** | `.tm-patch-matrix` / `data-tm-patch-matrix` | 感測訊號分流、告警轉發規則矩陣：4×4 交叉插孔點擊插入亮銅跳線針，即時彙總接通路徑 |
| **TM-93** | **方位角羅盤指針調整盤** | `.tm-compass-dial` / `data-tm-compass-dial` | 戶外氣象風向、天線或設備方位設定：圓盤指標直接拖曳定角或 ±15° 步進，同步回報象限 |
| **TM-94** | **8 位元工業 DIP 指撥開關排** | `.tm-dip-bank` / `data-tm-dip-bank` | Modbus 站號與二進位權限旗標設定：8 顆紅色封裝白色指撥片，即時輸出 BIN／HEX／十進位遮罩 |
| **TM-95** | **5 段圖形等化器垂直推桿組** | `.tm-eq-bank` / `data-tm-eq-bank` | 多頻段濾波增益與多維權重調整：5 支獨立上下拖曳金屬推桿（−12～+12 dB）並支援預設曲線 |
| **TM-96** | **35mm 暗房底片檢片燈箱** | `.tm-contact-sheet` / `data-tm-contact-sheet` | 熱像儀／現場巡檢照片批次挑片：帶齒孔 35mm 底片條，點擊格位以橘紅圈選標記並檢視曝光資訊 |

### Q. 文件閱讀、捲動導覽與檢索（Document Reading, Scroll Navigation & Search）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-97** | **長文件縮圖捲動導覽條** | `.tm-minimap` / `data-tm-minimap` | 長篇 SOP 與部署規範檢視：右側微縮頁尺視窗框與左側內文雙向同步捲動，點擊即瞬移 |
| **TM-98** | **帶進度導線的章節目錄軌** | `.tm-toc-rail` / `data-tm-toc-rail` | 技術文件側欄章節導覽：左側朱砂紅細導線以純 GPU 位移跟隨選中章節，零跳動無重排 |
| **TM-99** | **即時關鍵字標記與跳轉檢索盒** | `.tm-search-hl` / `data-tm-search-hl` | 日誌與規範全文即時檢索：自動標亮所有命中詞、紅底標記當前焦點，支援 `↑ / ↓` 循環跳轉 |
| **TM-100** | **學術腳註與規範出處浮動卡** | `.tm-footnote-pop` / `data-tm-footnote-pop` | 制度與合規條文引用：內文上標編號點擊即於下方展開規範出處（如 `DB-08`、`PATH-01`），不開彈窗 |
| **TM-101** | **機密遮罩點擊顯露條** | `.tm-redaction` / `data-tm-redaction` | 憑證指紋、服務帳號與敏感個資檢視：預設黑底遮罩，點擊單段或按鈕才掀起紅底顯露 |
| **TM-102** | **複合快捷鍵連擊錄製鍵盤** | `.tm-hotkey-seq` / `data-tm-hotkey-seq` | 進階工作台快捷鍵自訂：點擊進入錄製態直接捕獲 `Ctrl/Alt/Shift + Key` 並以 3D 鍵帽呈現 |

### R. 表單驗證、篩選與審批流（Form Validation, Filters & Sign-Off Workflows）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-103** | **4 階密碼／金鑰強度檢核條** | `.tm-strength-bar` / `data-tm-strength-bar` | 服務金鑰與帳密設定：即時驗證長度、大寫、數字與符號四項合規條件並連動四格分色強度條 |
| **TM-104** | **父子三態全選核取方塊組** | `.tm-tri-check` / `data-tm-tri-check` | 廠區／模組階層權限勾選：支援原生 `indeterminate` 半選態並即時統計已勾選子項數量 |
| **TM-105** | **5 階事件嚴重度／評等量表** | `.tm-rate-scale` / `data-tm-rate-scale` | 異常通報分級（S1～S5）：實體階梯鍵取代五顆星，S4 自動轉琥珀警戒、S5 轉朱砂紅停線態 |
| **TM-106** | **Enter 建標籤／回退刪標籤輸入列** | `.tm-chip-input` / `data-tm-chip-input` | 多設備代號與收件人批次輸入：`Enter`／逗號立即鑄成銘牌標籤，空欄按 `Backspace` 退最後一枚 |
| **TM-107** | **主動作＋下拉切換複合分割鍵** | `.tm-split-btn` / `data-tm-split-btn` | 部署／匯出多模式動作整合：左鍵直接執行預設主動作，右箭頭切換乾跑／自檢／打包模式 |
| **TM-108** | **現場手寫簽名驗收板** | `.tm-sig-pad` / `data-tm-sig-pad` | 外包完工與點檢現場簽收：原生 Canvas 支援滑鼠與觸控手寫筆跡、筆畫計數、清除與封存確認 |

### S. 空間轉場、檢視器與工作流（Spatial Stage, Viewers & Workflow Replay）
| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-109** | **游標跟隨微光聚焦檢視卡** | `.tm-spotlight-card` / `data-tm-spotlight-card` | 關鍵配電盤或單張焦點摘要卡：克制暖白霧面檢查燈光錐隨游標照射深色刻度底板，零彩虹霓虹 |
| **TM-110** | **雙向交錯設備銘牌滾動帶** | `.tm-marquee-3d` / `data-tm-marquee-3d` | 戰情室全廠關鍵機台即時銘牌帶：微傾角雙排反向循環，Hover 自動暫停且遵守降動態靜止 |
| **TM-111** | **多層剖面／樓層切面瀏覽器** | `.tm-slice-scrubber` / `data-tm-slice-scrubber` | 多樓層廠務（RF／2F／1F／B1）巡檢總覽：點擊或拖曳滑桿抽出指定樓層平面並顯示該層異常摘要 |
| **TM-112** | **狀態變遷時間軸步進回放器** | `.tm-audit-trail` / `data-tm-audit-trail` | 故障根因復盤與工單簽核稽核：支援單步推進與自動時序回放，清楚標示已完成與當前狀態節點 |
| **TM-113** | **響應式斷點寬度實測框** | `.tm-resizer-box` / `data-tm-resizer-box` | 預覽工作台與報表排版驗證：拖曳右緣滾花拉把或點預設斷點，即時測試單／雙／三欄自適應重排 |
| **TM-114** | **百葉窗格分段顯露面板** | `.tm-glass-shutter` / `data-tm-glass-shutter` | 機密主機設定與覆核碼保護窗：6 片金屬百葉以 34ms 錯峰收折，點擊展開檢視底層資訊 |

---

## 三、舉一反三：造新實體元件的「3 層合成公式」

當專案出現上面 114 款未涵蓋的新互動（例如「多軸搖桿」「實體標籤打字機」「雙向拉桿平衡器」）時，**不要退回寫死板 div 或亂寫 `@keyframes`**，改用本庫的 **3 層合成公式** 組合：

```text
新實體元件 = [1. 雙層材質結構] ＋ [2. 四選一物理驅動] ＋ [3. 觸覺回饋與降級]
```

1. **第 1 層｜雙層材質結構（外殼＋內凹槽）**
   - 外殼使用 `var(--ui-surface)`＋頂緣 `inset 0 1px 0 rgba(255,255,255,0.25)`＋底緣厚度 `0 3px 0`；
   - 活動機構或讀數區放在內凹槽（`var(--ui-lcd-bg)` 或 `var(--ui-surface-subtle)`＋`inset 0 2px 4px rgba(0,0,0,0.4)`）。
2. **第 2 層｜四選一物理驅動原語（直接複用 `tactile-motion.js`）**
   - **連續物理慣性**：直接呼叫 `TactileMotion.createSpring({ initial, stiffness: 170, damping: 19, onUpdate })` 驅動 `transform: rotate(...)` / `translateX(...)` / `scaleY(...)`（中途打斷會自動保留速度）。
   - **精密拖曳調值**：綁定 `pointerdown` → `el.setPointerCapture(e.pointerId)` → `pointermove` 算位移差（`Shift` 降倍率），並設 `touch-action: none`。
   - **零閃爍遮罩顯露**：用雙層重疊元素＋`clip-path: inset(...)` 做色彩反白滑塊、長按充能條、或雙層對比捲簾。
   - **3D 轉軸翻折**：設父層 `perspective: 240px–720px`，以 `rotateX(...)` 或 `rotateY(...)` 驅動。
3. **第 3 層｜觸覺回饋與降級**
   - 所有可點致動器必備 `:active` 下壓行程、`:focus-visible` 鍵盤框、ARIA 語意角色（`slider` / `radiogroup` / `switch` / `checkbox` / `separator`），以及 `prefers-reduced-motion: reduce` 瞬切降級。

### 舉一反三快速範例：呼叫 `createSpring` 驅動自訂機構

```js
const pointerEl = document.querySelector(".my-needle");
const spring = TactileMotion.createSpring({
  initial: 0,
  stiffness: 165,
  damping: 18,
  onUpdate: (deg) => {
    pointerEl.style.transform = `rotate(${deg.toFixed(2)}deg)`;
  },
});
// 連續更新目標值也會保留慣性速度、平滑過渡
spring.set(42);
```

---

## 四、收錄新元件（TM-115+）回本素材庫的標準檢查清單

若在專案中用 3 層公式造出值得跨專案複用的新互動零件，要正式收錄進本 Skill 時請逐項完成：

1. **命名規範**：CSS 根類別採 `.tm-<slug>`，HTML 初始化屬性採 `data-tm-<slug>`，所有色票優先吃 `var(--ui-*)` 並附獨立 fallback。
2. **純 GPU 與降級**：只對 `transform` / `opacity` / `clip-path` / `grid-template-rows` 做動畫，並將過渡選擇器加入 `tactile-motion.css` 尾端的 `@media (prefers-reduced-motion: reduce)` 清單。
3. **掛載與展示**：在 `tactile-motion.js` 的 `init()` 與匯出物件註冊 `create<Name>`，並於 `assets/motion-gallery.html` 新增可互動實測卡與分類標籤。
4. **自動化驗收**：將新類別與屬性補進 `assets/tests/test_assets.py` 的 `test_tactile_motion_library_coverage`，執行全部單元測試與 `--strict` 去 Slop 掃描確認零命中。
