# 十二款實體機構微互動素材庫與「舉一反三」造新零件公式

開啟[實體機構微互動預覽](../assets/motion-gallery.html)直接實測全部 12 款實體元件，並即時切換 12 種機殼風格查看適配效果。

本素材庫以**零外部依賴的原生 CSS 與 Vanilla JS**（[tactile-motion.css](../assets/motion/tactile-motion.css) ＋ [tactile-motion.js](../assets/motion/tactile-motion.js)）封裝 12 個涵蓋常見企業／工程互動場景的實體機構零件，並匯出底層物理引擎 `TactileMotion.createSpring`，讓 Agent **既可直接取用現成元件，也能依下方「舉一反三合成公式」組裝出新元件**。

所有動畫嚴格操作 GPU 合成屬性（`transform`、`opacity`、`clip-path`、`grid-template-rows`），並內建 `prefers-reduced-motion` 與 `@media (hover: hover)` 保護。

---

## 一、核心原則：依功能需求挑必要的放，不是 12 款全都要用

**請把本素材庫當作「五金零件櫃」，而不是「每做一個平台都要全上的套餐」。**

實體工藝之所以耐看，是因為每個機構都在對應的位置發揮實際功能。如果把滾輪、翻牌、旋鈕、掀蓋、告警條全塞進同一個畫面，反而會製造新的視覺噪音與操作負擔。規劃平台時請遵守以下克制邊界：

- **單頁預算 0～2 款為常態**：一般頁面靠所選風格（`presets.css`）內建的 CSS 按鍵行程與讀數窗反應就已經足夠；只在真正需要特定物理隱喻的互動點，才引入對應的 JS 動態零件。
- **依實際功能需求對號入座（該用才用、不該用就不加）**：

| 平台功能場景 | 建議選用零件 | 什麼情況「不要用」 |
| --- | --- | --- |
| 即時變動數據、監控負載、狀態看板 | `TM-01` 滾輪、`TM-02` 翻牌、`TM-03` 指針錶（擇 1–2 款） | 靜態歷史帳表、不會即時跳動的純文字欄位，用等寬數字即可，**不要硬加翻牌或滾輪** |
| 高風險／不可逆操作（送電、刪除、緊急切離） | `TM-06` 長按充能或 `TM-07` 掀蓋撥桿 | 日常高頻的「儲存」「查詢」「換頁」按鈕**禁止**加長按或掀蓋，避免拖慢工作節奏 |
| 連續工程參數、倍率、上下限區間設定 | `TM-05` 拖曳尺規、`TM-08` 旋鈕、`TM-09` 雙推桿（依型態擇一） | 需要直接鍵盤精確輸入多位數金額或編碼的欄位，保留標準輸入框優先 |
| 模式切換、摺疊歷程、系統告警、巡檢核銷 | `TM-04` 多段撥桿、`TM-10` 抽屜、`TM-11` 紙條、`TM-12` 打孔清單 | 只有 2 項靜態連結或不需要摺疊的簡短內容，直接清楚攤平排版，不必強套零件 |
| 高頻 CRUD 表單、長資料表格、一般導覽 | **0 款 JS 零件**（直接吃該風格的 CSS `:hover`／`:active` 手感） | 不要替每列資料進場加延遲淡入或裝飾性彈跳 |

---

## 二、十二大實體動態元件速查（TM-01 ～ TM-12）

| 編號 | 元件 | 類別與初始化屬性 | 適用業務場景與物理機構 |
| --- | --- | --- | --- |
| **TM-01** | **機械進位滾輪計數器** | `.tm-odometer` / `data-tm-odometer` | 電表、產量、金額即時跳動：每位數獨立 `0–9` 字輪與滾筒曲率遮罩 |
| **TM-02** | **雙葉機械翻頁字牌** | `.tm-splitflap` / `data-tm-splitflap` | 棟別狀態碼、排程節點、站點看板：獨立字片經中繼字元做 3D 中縫翻轉 |
| **TM-03** | **彈簧阻尼指針與游標錶** | `.tm-gauge` / `data-tm-gauge` | 設備負載率、壓差、容量比例：二階虎克定律彈簧（保留打斷慣性）同步驅動指針與游標 |
| **TM-04** | **無閃爍多段卡位撥桿** | `.tm-detent` / `data-tm-detent` | 運轉模式、檢視切換：雙層重疊＋`clip-path: inset()` 滑移，文字與底色零色差反白 |
| **TM-05** | **游標拖曳微調數值器** | `.tm-scrubber` / `data-tm-scrubber` | 工程參數與閾值：`setPointerCapture` 左右拖尺規調值，`Shift` 切換 1/4 精密微調 |
| **TM-06** | **防誤觸長按充能簽認鍵** | `.tm-hold-guard` / `data-tm-hold` | 送電放行、刪除、批次簽認：按住線性 `clip-path` 充能取代 Confirm 彈窗，鬆手即彈回 |
| **TM-07** | **兩段式防誤觸掀蓋撥桿** | `.tm-toggle-guard` / `data-tm-toggle-guard` | 緊急切離、高危開關：先點開 3D 紅色透明保護蓋，再撥動內部金屬撥桿並點亮狀態 LED |
| **TM-08** | **12 檔棘輪刻度旋鈕** | `.tm-knob` / `data-tm-knob` | 頻率、倍率、權重：上下拖曳／滑鼠滾輪／方向鍵旋轉，帶 12 檔卡點吸附與外環弧線 |
| **TM-09** | **雙推桿上下限區間滑軌** | `.tm-fader` / `data-tm-fader` | 溫度／壓力正常上下限區間：混音台內凹導軌＋雙顆帶防滑紋金屬推桿，防交錯碰撞 |
| **TM-10** | **活頁檔案抽屜手風琴** | `.tm-drawer-stack` / `data-tm-drawer-stack` | 工單歷程、簽核步驟、FAQ：CSS Grid `0fr → 1fr` 零跳動展開＋實體金屬拉把位移 |
| **TM-11** | **堆疊告警紙條通知盤** | `.tm-toast-stack` / `data-tm-toast-stack` | 系統告警與操作回報：新紙條推入、舊紙條自動微縮疊後方，Hover 或點擊扇形展開 |
| **TM-12** | **機械打孔點檢核銷清單** | `.tm-punch-list` / `data-tm-punch-list` | 巡檢表、驗收與上線檢核：點擊落印金屬圓孔印記＋左至右劃銷線，觸發 `tm:punch` 事件 |

---

## 三、舉一反三：造新實體元件的「3 層合成公式」

當專案出現上面 12 款未涵蓋的新互動（例如「對比拖曳捲簾」「機械日期轉輪」「液位柱狀槽」「實體簽核蓋章」）時，**不要退回寫死板 div 或亂寫 `@keyframes`**，改用本庫的 **3 層合成公式** 組合：

```text
新實體元件 = [1. 雙層材質結構] ＋ [2. 四選一物理驅動] ＋ [3. 觸覺回饋與降級]
```

1. **第 1 層｜雙層材質結構（外殼＋內凹槽）**
   - 外殼使用 `var(--ui-surface)`＋頂緣 `inset 0 1px 0 rgba(255,255,255,0.25)`＋底緣厚度 `0 3px 0`；
   - 活動機構或讀數區放在內凹槽（`var(--ui-lcd-bg)` 或 `var(--ui-surface-subtle)`＋`inset 0 2px 4px rgba(0,0,0,0.4)`）。
2. **第 2 層｜四選一物理驅動原語（直接複用 `tactile-motion.js`）**
   - **連續物理慣性**：直接呼叫 `TactileMotion.createSpring({ initial, stiffness: 170, damping: 19, onUpdate })` 驅動 `transform: rotate(...)` / `translateX(...)`（中途打斷會自動保留速度）。
   - **精密拖曳調值**：綁定 `pointerdown` → `el.setPointerCapture(e.pointerId)` → `pointermove` 算位移差（`Shift` 降倍率），並設 `touch-action: none`。
   - **零閃爍遮罩顯露**：用雙層重疊元素＋`clip-path: inset(...)` 做色彩反白滑塊、長按充能條、或雙圖對比拖曳捲簾。
   - **3D 轉軸翻折**：設父層 `perspective: 240px`，子層設 `transform-origin: top center`（掀蓋）或 `center center`（翻牌），以 `rotateX(...)` 驅動。
3. **第 3 層｜觸覺回饋與降級**
   - 所有可點致動器必備 `:active` 下壓行程、`:focus-visible` 鍵盤框、ARIA 語意角色（`slider` / `radiogroup` / `checkbox`），以及 `prefers-reduced-motion: reduce` 瞬切降級。

### 舉一反三快速範例：呼叫 `createSpring` 做新元件（例如「液位柱狀槽」）

```js
const levelEl = document.querySelector(".my-liquid-column");
const spring = TactileMotion.createSpring({
  initial: 40,
  stiffness: 150,
  damping: 16,
  onUpdate: (pct) => {
    levelEl.style.transform = `scaleY(${(pct / 100).toFixed(3)})`;
  },
});
// 隨時更新目標值，即使連續觸發也會平滑保留慣性
spring.set(82);
```
