# 實體機構微互動素材庫（Tactile Motion Library）

開啟[實體機構微互動預覽](../assets/motion-gallery.html)直接實測並切換 12 種機殼風格查看適配效果。

本素材庫以**零外部依賴的原生 CSS 與 Vanilla JS**（[tactile-motion.css](../assets/motion/tactile-motion.css) ＋ [tactile-motion.js](../assets/motion/tactile-motion.js)）封裝 6 個具真實物理阻尼與機械手感的介面零件，可直接複製進 Flask／FastAPI 模板、React、Vue 或靜態專案。

所有動畫僅操作 GPU 合成屬性（`transform`、`opacity`、`clip-path`），不觸發版面重排（Reflow），並內建 `@media (prefers-reduced-motion: reduce)` 與 `@media (hover: hover)` 保護。

---

## 六大實體動態元件速查

| 編號 | 元件 | HTML 屬性／類別 | 適用業務場景與機構原理 |
| --- | --- | --- | --- |
| **TM-01** | **機械進位滾輪計數器** | `.tm-odometer` + `data-tm-odometer` | 電表／產量／金額讀數更新：每位數獨立 `0–9` 垂直字輪與滾筒曲率遮罩，僅變動位數滾動（`el._tmOdometer.set("04,842")`） |
| **TM-02** | **雙葉機械翻頁字牌** | `.tm-splitflap` + `data-tm-splitflap` | 棟別狀態碼、排程節點、站點看板：獨立字元葉片經中繼字片做 3D 水平中縫翻轉（`el._tmSplitFlap.set("K8-DONE")`） |
| **TM-03** | **物理彈簧阻尼指針與游標錶** | `.tm-gauge` + `data-tm-gauge` | 設備負載率、壓差、容量比例：內建二階虎克定律彈簧（保留中途打斷時的慣性速度），同步驅動指針角度與游標尺（`el._tmGauge.set(94)`） |
| **TM-04** | **多段卡位撥桿（無閃爍裁切）** | `.tm-detent` + `data-tm-detent` | 運轉模式／檢視切換：以雙層重疊＋`clip-path: inset()` 讓滑塊跨越文字時底色與反白字零色差同步切換，支援 `role="radiogroup"` 與左右方向鍵 |
| **TM-05** | **游標拖曳微調數值器** | `.tm-scrubber` + `data-tm-scrubber` | 工程參數／閾值設定：`setPointerCapture` 左右拖曳尺規連續調值（按住 `Shift` 自動切換 1/4 精密微調倍率），亦支援鍵盤方向鍵 |
| **TM-06** | **防誤觸長按充能簽認鍵** | `.tm-hold-guard` + `data-tm-hold` | 送電放行、刪除、批次簽認等高風險動作：取代干擾視線的二次確認彈窗，按住指定毫秒以線性 `clip-path` 充能完成才觸發 `tm:confirm`，中途鬆手即安全彈回 |

---

## 快速接入方式

```html
<link rel="stylesheet" href="styles/presets.css">
<link rel="stylesheet" href="motion/tactile-motion.css">

<div data-ui-style="cassette-console">
  <!-- 1. 滾輪數字 -->
  <div class="tm-odometer" data-tm-odometer data-tm-value="04,825"></div>

  <!-- 2. 多段卡位撥桿 -->
  <div class="tm-detent" data-tm-detent data-tm-index="1">
    <button type="button" class="tm-detent-btn" data-value="OFF">OFF</button>
    <button type="button" class="tm-detent-btn" data-value="AUTO">AUTO</button>
    <button type="button" class="tm-detent-btn" data-value="MAN">MAN</button>
  </div>

  <!-- 3. 防誤觸長按簽認 -->
  <button type="button" class="tm-hold-guard" data-tm-hold data-tm-hold-ms="950">
    按住 1 秒放行
  </button>
</div>

<script src="motion/tactile-motion.js"></script>
<script>
  TactileMotion.init(document);
</script>
```

與 `presets.css` 搭配時，六個元件會自動繼承當前 `data-ui-style` 的 `--ui-action`、`--ui-lcd-bg`、`--ui-surface` 與 `--ui-mono` 等語意變數；未載入 `presets.css` 時亦有獨立預設色票可單獨運作。
