# 自製圖示庫

開啟[圖示預覽](../assets/icon-gallery.html)挑選素材。五類共 30 枚新圖示，各自為可直接引用的 48×48 SVG。每枚包含業務名稱，可取用單一圖檔。

| 分類 | SVG |
| --- | --- |
| 建廠施工 | [棟別剖面](../assets/icons/construction/building-section.svg)、[樓層交付](../assets/icons/construction/floor-handover.svg)、[工程里程碑](../assets/icons/construction/milestone.svg)、[現場工班](../assets/icons/construction/site-crew.svg)、[施工日報](../assets/icons/construction/daily-report.svg)、[缺失清單](../assets/icons/construction/punch-list.svg) |
| 廠務系統 | [主配電](../assets/icons/facilities/power-feed.svg)、[冰水供回](../assets/icons/facilities/chilled-water.svg)、[空壓設備](../assets/icons/facilities/compressed-air.svg)、[抽氣風管](../assets/icons/facilities/exhaust-duct.svg)、[消防環路](../assets/icons/facilities/fire-loop.svg)、[潔淨室氣流](../assets/icons/facilities/cleanroom-air.svg) |
| 能源與用電 | [電表](../assets/icons/energy/electric-meter.svg)、[尖峰需量](../assets/icons/energy/peak-demand.svg)、[供電容量缺口](../assets/icons/energy/capacity-gap.svg)、[負載曲線](../assets/icons/energy/load-curve.svg)、[水表](../assets/icons/energy/water-meter.svg)、[電表父子關係](../assets/icons/energy/meter-lineage.svg) |
| 採購與合約 | [請購單](../assets/icons/procurement/requisition.svg)、[簽核路徑](../assets/icons/procurement/approval-route.svg)、[採購訂單](../assets/icons/procurement/purchase-order.svg)、[比價](../assets/icons/procurement/bid-compare.svg)、[交貨驗收](../assets/icons/procurement/delivery.svg)、[合約變更](../assets/icons/procurement/contract-change.svg) |
| 風險與運維 | [異常分流](../assets/icons/operations/alert-triage.svg)、[佐證資料](../assets/icons/operations/evidence.svg)、[風險處置](../assets/icons/operations/mitigation.svg)、[逾期升級](../assets/icons/operations/escalation.svg)、[資料同步](../assets/icons/operations/sync-job.svg)、[稽核歷程](../assets/icons/operations/audit-trail.svg) |

使用整個檔案時，以 `img` 加上具意義的替代文字。圖示旁已經有相同的文字時，以空的 `alt` 處理。若要跟隨產品或狀態色，內嵌 SVG 並設定 `--icon-ink` 與 `--icon-accent`。小型工具按鈕仍應有清楚的可及名稱，並在實際尺寸檢查辨識度。

原版 Platform Hub 的 16 枚四層徽章收錄於 [bespoke-emblems.js](../assets/bespoke-emblems.js)，保留 `BESPOKE_SVGS` 查找方式，適合需要完整陶瓷釉色的畫面。新圖示可搭配任一模板。
