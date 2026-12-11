/**
 * Tactile Motion Asset Library (tactile-motion.js) — 114 Physical & Craft UI Mechanisms
 * Zero-dependency vanilla JS controllers + reusable Hooke's-law spring engine.
 *
 * Works in plain HTML/Flask/FastAPI templates or React/Vue wrappers:
 *   TactileMotion.init(document);
 *
 * Widgets (TM-01 ~ TM-114, organized across 19 functional domains x 6):
 *   - [data-tm-odometer]      : TM-01 Per-digit mechanical carry-drum counter
 *   - [data-tm-splitflap]     : TM-02 3D mechanical split-flap character cells
 *   - [data-tm-gauge]         : TM-03 Spring-damped analog needle & vernier gauge
 *   - [data-tm-detent]        : TM-04 Multi-position detent switch (clip-path overlay)
 *   - [data-tm-scrubber]      : TM-05 Pointer-captured vernier ruler numeric scrubber
 *   - [data-tm-hold]          : TM-06 Hold-to-confirm guarded safety actuator
 *   - [data-tm-toggle-guard]  : TM-07 Two-stage flip-cover guarded toggle switch
 *   - [data-tm-knob]          : TM-08 12-detent rotary precision encoder knob
 *   - [data-tm-fader]         : TM-09 Dual-thumb mixing console range fader
 *   - [data-tm-drawer-stack]  : TM-10 Mechanical index-file accordion drawer
 *   - [data-tm-toast-stack]   : TM-11 Stacked thermal-slip notifications
 *   - [data-tm-punch-list]    : TM-12 Mechanical hole-punch inspection checklist
 *   - [data-tm-vu-bar]        : TM-13 12-segment LED VU meter with decaying peak-hold
 *   - [data-tm-stamp]         : TM-14 Physical ink approval stamp press
 *   - [data-tm-slide-lock]    : TM-15 Spring-return sliding bolt unlock track
 *   - [data-tm-thumbwheel]    : TM-16 Knurled mechanical thumbwheel stepper
 *   - [data-tm-rocker]        : TM-17 3D mechanical I/O rocker switch
 *   - [data-tm-rail-stepper]  : TM-18 Spring-driven milestone rail stepper
 *   - [data-tm-tab-bar]       : TM-19 GPU-composited sliding indicator tab bar
 *   - [data-tm-curtain]       : TM-20 Zero-reflow before/after comparison curtain
 *   - [data-tm-slide-panel]   : TM-21 Slide-out side inspector sheet
 *   - [data-tm-flip-card]     : TM-22 3D equipment nameplate flip card
 *   - [data-tm-copy-key]      : TM-23 Tactile keycap copy button with LED confirmation
 *   - [data-tm-liquid-bar]    : TM-24 Spring-damped graduated glass tank column
 *   - [data-tm-spark-tape]    : TM-25 Chart-recorder live sparkline tape
 *   - [data-tm-annunciator]   : TM-26 Control-room annunciator tile matrix
 *   - [data-tm-pin-keypad]    : TM-27 Mechanical 4-digit PIN pad
 *   - [data-tm-dual-key]      : TM-28 Dual-custody two-key interlock
 *   - [data-tm-drum-picker]   : TM-29 Multi-wheel mechanical shift/time drum picker
 *   - [data-tm-matrix-pad]    : TM-30 2D XY crosshair precision calibration pad
 *   - [data-tm-command-bar]   : TM-31 Mechanical quick-jump command palette
 *   - [data-tm-crumb-trail]   : TM-32 Mechanical index-tab breadcrumb trail
 *   - [data-tm-split-pane]    : TM-33 Draggable knurled-divider workbench split pane
 *   - [data-tm-file-drop]     : TM-34 Physical paper-feed slot file dropzone
 *   - [data-tm-progress-strip]: TM-35 10-cell segmented batch progress strip
 *   - [data-tm-tag-rack]      : TM-36 Slotted nameplate filter chip rack
 *   - [data-tm-dock]          : TM-37 Distance-magnified fisheye tool dock
 *   - [data-tm-magnetic]      : TM-38 Spring-damped pointer-attracted magnetic actuator
 *   - [data-tm-morph-bar]     : TM-39 Dynamic expanding status island bar
 *   - [data-tm-reorder-list]  : TM-40 FLIP-animated reorderable priority queue
 *   - [data-tm-tilt-plate]    : TM-41 3D metallic specular tilt nameplate card
 *   - [data-tm-radial-dial]   : TM-42 Polar-coordinate radial pie quick-action menu
 *   - [data-tm-scramble]      : TM-43 Teleprinter monospace decode text scramble
 *   - [data-tm-icon-morph]    : TM-44 Dual-state SVG line-morph action button
 *   - [data-tm-scroll-fade]   : TM-45 Smart edge-mask horizontal scroll strip
 *   - [data-tm-sort-table]    : TM-46 FLIP-animated sortable data ledger table
 *   - [data-tm-gantt-scrub]   : TM-47 Draggable & edge-resizable interactive schedule bar
 *   - [data-tm-tree-view]     : TM-48 Guided-line collapsible equipment hierarchy tree
 *   - [data-tm-flow-beam]     : TM-49 Animated SVG topology signal-flow diagram
 *   - [data-tm-ring-gauge]    : TM-50 Dual-ring spring-damped circular KPI gauge
 *   - [data-tm-heatmap]       : TM-51 28-cell interactive shift/calendar anomaly heatmap
 *   - [data-tm-bar-chart]     : TM-52 Focus-dimming interactive GPU scaleY bar chart
 *   - [data-tm-diff-ledger]   : TM-53 Version/permission diff viewer
 *   - [data-tm-pin-map]       : TM-54 Interactive floorplan coordinate pin board
 *   - [data-tm-terminal]      : TM-55 Line-by-line selfcheck diagnostic terminal
 *   - [data-tm-inline-edit]   : TM-56 Click-to-edit inline table/note cell
 *   - [data-tm-otp-cells]     : TM-57 6-cell auto-advance segmented code input
 *   - [data-tm-countdown]     : TM-58 Precision SLA countdown timer
 *   - [data-tm-undo-bar]      : TM-59 Optimistic delete undo bar with timer rail
 *   - [data-tm-ticker-strip]  : TM-60 Pause-on-hover control-room telemetry marquee
 *   - [data-tm-card-deck]     : TM-61 Stacked physical work-order card deck
 *   - [data-tm-loupe-zoom]    : TM-62 Precision 2.4x optical loupe magnifier viewport
 *   - [data-tm-code-block]    : TM-63 Line-numbered SQL/config box with line pin & copy
 *   - [data-tm-kanban-mini]   : TM-64 Compact 3-lane FLIP-animated workflow board
 *   - [data-tm-mini-cal]      : TM-65 Mechanical 14-day range picker calendar grid
 *   - [data-tm-kbd-hud]       : TM-66 Live 3D mechanical keycap shortcut HUD
 *   - [data-tm-letter-swap]   : TM-67 Staggered per-character vertical slot-roll button
 *   - [data-tm-underline-sweep]: TM-68 Direction-aware comes-in-goes-out hairline link bar
 *   - [data-tm-swatch-bar]    : TM-69 8-glaze WCAG-safe industrial color swatch selector
 *   - [data-tm-waveform]      : TM-70 16-band GPU scaleY vibration/audio spectrum monitor
 *   - [data-tm-currency-flow] : TM-71 Dual-bin inventory/quota transfer card
 *   - [data-tm-avatar-pile]   : TM-72 Fan-out overlapping monospace operator nameplate stack
 *   - [data-tm-folder-peek]   : TM-73 3D tilt-open archive folder fanning 3 sheets
 *   - [data-tm-pin-list]      : TM-74 FLIP-animated pin-to-top priority list
 *   - [data-tm-exposure-ruler]: TM-75 Camera EV compensation sliding vernier ruler
 *   - [data-tm-hover-rail]    : TM-76 Shared GPU fluid hover-highlight navigation rail
 *   - [data-tm-duration-dial] : TM-77 Mechanical maintenance duration preset selector
 *   - [data-tm-elastic-slider]: TM-78 Spring-damped over-drag elastic range slider
 *   - [data-tm-context-meter] : TM-79 4-segment quota/storage allocation capacity meter
 *   - [data-tm-accordion-strip]: TM-80 Horizontal expandable equipment blade cards
 *   - [data-tm-status-btn]    : TM-81 Tri-state Idle/Running/Done morphing action key
 *   - [data-tm-matrix-pulse]  : TM-82 3x3 industrial LED scan-matrix activity indicator
 *   - [data-tm-count-badge]   : TM-83 Directional vertical-rolling delta counter badge
 *   - [data-tm-ticket-stub]   : TM-84 Perforated tear-off receipt confirmation stub
 *   - [data-tm-uptime-track]  : TM-85 30-day service health status tracker strip
 *   - [data-tm-bullet-chart]  : TM-86 Tufte bullet target-vs-actual attainment bar
 *   - [data-tm-funnel-steps]  : TM-87 Stepped conversion/throughput funnel bar list
 *   - [data-tm-radar-sweep]   : TM-88 ATC radial radar sweep bearing & blip scope
 *   - [data-tm-ecg-trace]     : TM-89 Live clinical vital-monitor ECG waveform strip
 *   - [data-tm-delta-pill]    : TM-90 Bi-directional positive/negative delta comparison bar
 *   - [data-tm-chrono-watch]  : TM-91 Mechanical chronograph stopwatch & lap splitter
 *   - [data-tm-patch-matrix]  : TM-92 4x4 Eurorack crosspoint signal routing matrix
 *   - [data-tm-compass-dial]  : TM-93 Survey/marine azimuth bearing compass dial
 *   - [data-tm-dip-bank]      : TM-94 8-bit industrial DIP switch bank with binary/hex mask
 *   - [data-tm-eq-bank]       : TM-95 5-band analog graphic equalizer fader bank
 *   - [data-tm-contact-sheet] : TM-96 35mm darkroom film contact sheet inspection strip
 *   - [data-tm-minimap]       : TM-97 Scroll-linked technical document minimap ruler
 *   - [data-tm-toc-rail]      : TM-98 Editorial table-of-contents rail with progress wire
 *   - [data-tm-search-hl]     : TM-99 Live keyword highlight & prev/next match navigator
 *   - [data-tm-footnote-pop]  : TM-100 Tufte inline citation & floating reference card
 *   - [data-tm-redaction]     : TM-101 Audit redaction mask strip with click-to-reveal
 *   - [data-tm-hotkey-seq]    : TM-102 Multi-key chord shortcut recorder & validator
 *   - [data-tm-strength-bar]  : TM-103 4-tier credential strength meter & criteria checks
 *   - [data-tm-tri-check]     : TM-104 Parent-child indeterminate tri-state checkbox group
 *   - [data-tm-rate-scale]    : TM-105 5-level incident severity/priority stepped scale
 *   - [data-tm-chip-input]    : TM-106 Enter-to-tag & Backspace-to-pop nameplate input bar
 *   - [data-tm-split-btn]     : TM-107 Primary action + mode-switch dropdown split button
 *   - [data-tm-sig-pad]       : TM-108 Field sign-off canvas handwritten signature pad
 *   - [data-tm-spotlight-card]: TM-109 Cursor-following matte optical spotlight card
 *   - [data-tm-marquee-3d]    : TM-110 Dual-row opposing tilted nameplate marquee
 *   - [data-tm-slice-scrubber]: TM-111 Multi-layer BIM/floor cross-section stack viewer
 *   - [data-tm-audit-trail]   : TM-112 State-transition timeline stepper & replay player
 *   - [data-tm-resizer-box]   : TM-113 Draggable responsive breakpoint width tester
 *   - [data-tm-glass-shutter] : TM-114 Slatted louver shutter reveal panel
 *
 * Reusable Engine Primitives (for synthesizing new custom physical widgets):
 *   - TactileMotion.createSpring({ initial, stiffness, damping, onUpdate })
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.TactileMotion = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  /* ------------------------------------------------------------------------
     Reusable Core Primitive: Velocity-Preserving Hooke's Law Spring Engine
     ------------------------------------------------------------------------ */
  function createSpring(opts) {
    const stiffness = Number((opts && opts.stiffness) || 170);
    const damping = Number((opts && opts.damping) || 19);
    const precision = Number((opts && opts.precision) || 0.04);
    const onUpdate = (opts && opts.onUpdate) || function () {};

    let current = Number((opts && opts.initial) || 0);
    let target = current;
    let velocity = 0;
    let rafId = null;
    let lastTs = 0;

    function step(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.032, (ts - lastTs) / 1000);
      lastTs = ts;
      const force = -stiffness * (current - target) - damping * velocity;
      velocity += force * dt;
      current += velocity * dt;
      onUpdate(current);

      if (Math.abs(target - current) > precision || Math.abs(velocity) > precision * 2) {
        rafId = requestAnimationFrame(step);
      } else {
        current = target;
        velocity = 0;
        onUpdate(current);
        rafId = null;
        lastTs = 0;
      }
    }

    return {
      set(nextTarget) {
        target = Number(nextTarget);
        if (prefersReducedMotion()) {
          current = target;
          velocity = 0;
          onUpdate(current);
          return;
        }
        if (!rafId) {
          lastTs = 0;
          rafId = requestAnimationFrame(step);
        }
      },
      jump(val) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        current = target = Number(val);
        velocity = 0;
        onUpdate(current);
      },
      get() {
        return current;
      },
    };
  }

  /* ------------------------------------------------------------------------
     TM-01: Mechanical Carry-Drum Odometer
     ------------------------------------------------------------------------ */
  function createOdometer(el) {
    function render(valueStr) {
      const chars = String(valueStr).split("");
      const existing = Array.from(el.children);
      const sameShape =
        existing.length === chars.length &&
        chars.every((ch, idx) =>
          existing[idx].classList.contains(/\d/.test(ch) ? "tm-odo-col" : "tm-odo-sep")
        );

      if (!sameShape) {
        el.textContent = "";
        chars.forEach((ch) => {
          if (/\d/.test(ch)) {
            const col = document.createElement("span");
            col.className = "tm-odo-col";
            const ribbon = document.createElement("span");
            ribbon.className = "tm-odo-ribbon";
            for (let d = 0; d <= 9; d += 1) {
              const cell = document.createElement("span");
              cell.className = "tm-odo-digit";
              cell.textContent = String(d);
              ribbon.appendChild(cell);
            }
            col.appendChild(ribbon);
            el.appendChild(col);
          } else {
            const sep = document.createElement("span");
            sep.className = "tm-odo-sep";
            sep.textContent = ch;
            el.appendChild(sep);
          }
        });
      }

      Array.from(el.children).forEach((node, idx) => {
        const ch = chars[idx];
        if (/\d/.test(ch)) {
          node.querySelector(".tm-odo-ribbon").style.transform =
            "translateY(-" + Number(ch) * 10 + "%)";
        } else {
          node.textContent = ch;
        }
      });
      el.dataset.tmValue = String(valueStr);
      el.setAttribute("aria-label", String(valueStr));
    }

    render(el.dataset.tmValue || el.textContent.trim() || "0");
    el._tmOdometer = { set: render };
    return el._tmOdometer;
  }

  /* ------------------------------------------------------------------------
     TM-02: 3D Mechanical Split-Flap Display
     ------------------------------------------------------------------------ */
  const FLAP_ALPHABET = " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-./:%";

  function createSplitFlap(el) {
    const length = Number(
      el.dataset.tmLength || (el.dataset.tmValue || el.textContent.trim()).length || 6
    );
    el.textContent = "";
    const cells = [];

    for (let i = 0; i < length; i += 1) {
      const cell = document.createElement("span");
      cell.className = "tm-flap-cell";
      const ch = document.createElement("span");
      ch.className = "tm-flap-char";
      ch.textContent = " ";
      cell.appendChild(ch);
      el.appendChild(cell);
      cells.push({ cell, ch, timer: null });
    }

    function setImmediate(targetStr) {
      const padded = String(targetStr).toUpperCase().padEnd(length, " ").slice(0, length);
      cells.forEach((item, i) => {
        if (item.timer) clearInterval(item.timer);
        item.cell.classList.remove("is-flipping");
        item.ch.textContent = padded[i];
      });
      el.dataset.tmValue = padded.trim();
    }

    function flipTo(targetStr) {
      if (prefersReducedMotion()) {
        setImmediate(targetStr);
        return;
      }
      const padded = String(targetStr).toUpperCase().padEnd(length, " ").slice(0, length);
      cells.forEach((item, idx) => {
        if (item.timer) clearInterval(item.timer);
        const targetChar = padded[idx];
        if (item.ch.textContent === targetChar) return;
        let steps = 0;
        const maxSteps = 3 + (idx % 3);
        item.timer = setInterval(() => {
          steps += 1;
          item.cell.classList.add("is-flipping");
          setTimeout(() => {
            if (steps >= maxSteps) {
              item.ch.textContent = targetChar;
              item.cell.classList.remove("is-flipping");
              clearInterval(item.timer);
              item.timer = null;
            } else {
              const cur = FLAP_ALPHABET.indexOf(item.ch.textContent);
              item.ch.textContent = FLAP_ALPHABET[(cur + 3 + idx) % FLAP_ALPHABET.length];
              item.cell.classList.remove("is-flipping");
            }
          }, 55);
        }, 95);
      });
      el.dataset.tmValue = padded.trim();
      el.setAttribute("aria-label", padded.trim());
    }

    setImmediate(el.dataset.tmValue || "K8-2F");
    el._tmSplitFlap = { set: flipTo, setImmediate };
    return el._tmSplitFlap;
  }

  /* ------------------------------------------------------------------------
     TM-03: Spring-Damped Analog Needle & Vernier Gauge
     ------------------------------------------------------------------------ */
  function createGauge(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 100);
    const unit = el.dataset.tmUnit || "%";
    const needle = el.querySelector(".tm-gauge-needle");
    const cursor = el.querySelector(".tm-vernier-cursor");
    const rail = el.querySelector(".tm-vernier-rail");
    const valNode = el.querySelector(".tm-gauge-value");

    function applyVisual(val) {
      const clamped = Math.max(min, Math.min(max, val));
      const ratio = (clamped - min) / (max - min || 1);
      if (needle) needle.style.transform = "rotate(" + (-75 + ratio * 150).toFixed(2) + "deg)";
      if (cursor && rail) {
        cursor.style.transform = "translateX(" + (ratio * (rail.clientWidth || 200)).toFixed(1) + "px)";
      }
      if (valNode) valNode.textContent = clamped.toFixed(1) + unit;
    }

    const spring = createSpring({
      initial: Number(el.dataset.tmValue || 65),
      stiffness: Number(el.dataset.tmStiffness || 170),
      damping: Number(el.dataset.tmDamping || 19),
      onUpdate: applyVisual,
    });
    applyVisual(spring.get());

    el._tmGauge = {
      set(nextVal) {
        const clamped = Math.max(min, Math.min(max, Number(nextVal)));
        el.dataset.tmValue = String(clamped);
        spring.set(clamped);
      },
    };
    return el._tmGauge;
  }

  /* ------------------------------------------------------------------------
     TM-04: Multi-Position Detent Selector with Clip-Path Overlay
     ------------------------------------------------------------------------ */
  function createDetent(el) {
    const buttons = Array.from(el.querySelectorAll(".tm-detent-btn"));
    if (!buttons.length) return null;

    let overlay = el.querySelector(".tm-detent-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "tm-detent-overlay";
      overlay.setAttribute("aria-hidden", "true");
      buttons.forEach((btn) => {
        const span = document.createElement("span");
        span.textContent = btn.textContent;
        overlay.appendChild(span);
      });
      el.appendChild(overlay);
    }

    el.setAttribute("role", "radiogroup");

    function selectIndex(idx, moveFocus) {
      const count = buttons.length;
      const safeIdx = Math.max(0, Math.min(count - 1, idx));
      const leftPct = (safeIdx / count) * 100;
      const rightPct = ((count - 1 - safeIdx) / count) * 100;
      overlay.style.clipPath =
        "inset(0 " + rightPct.toFixed(2) + "% 0 " + leftPct.toFixed(2) + "% round 3px)";

      buttons.forEach((btn, i) => {
        const active = i === safeIdx;
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(active));
        btn.tabIndex = active ? 0 : -1;
        if (active && moveFocus) btn.focus();
      });

      el.dataset.tmIndex = String(safeIdx);
      el.dispatchEvent(
        new CustomEvent("tm:change", {
          bubbles: true,
          detail: { index: safeIdx, value: buttons[safeIdx].dataset.value || buttons[safeIdx].textContent },
        })
      );
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectIndex(idx, false));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          selectIndex((idx + 1) % buttons.length, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          selectIndex((idx - 1 + buttons.length) % buttons.length, true);
        }
      });
    });

    selectIndex(Number(el.dataset.tmIndex || 0), false);
    el._tmDetent = { select: selectIndex };
    return el._tmDetent;
  }

  /* ------------------------------------------------------------------------
     TM-05: Scrubbable Vernier Ruler Numeric Input
     ------------------------------------------------------------------------ */
  function createScrubber(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 100);
    const stepSize = Number(el.dataset.tmStep || 0.5);
    const unit = el.dataset.tmUnit || " Pa";
    const decimals = (String(stepSize).split(".")[1] || "").length;
    const valNode = el.querySelector(".tm-scrubber-val");
    const tape = el.querySelector(".tm-scrubber-tape");

    let value = Number(el.dataset.tmValue || 42.5);
    let activePointer = null;
    let startX = 0;
    let startVal = value;

    el.tabIndex = 0;
    el.setAttribute("role", "slider");
    el.setAttribute("aria-valuemin", String(min));
    el.setAttribute("aria-valuemax", String(max));

    function update(next, deltaPx) {
      const clamped = Math.max(min, Math.min(max, next));
      value = Number((Math.round(clamped / stepSize) * stepSize).toFixed(decimals));
      if (valNode) valNode.textContent = value.toFixed(decimals) + unit;
      if (tape) {
        const offset = ((deltaPx !== undefined ? deltaPx : (value - min) * 4) % 30);
        tape.style.transform = "translateX(" + (-offset).toFixed(1) + "px)";
      }
      el.dataset.tmValue = String(value);
      el.setAttribute("aria-valuenow", String(value));
      el.dispatchEvent(new CustomEvent("tm:scrub", { bubbles: true, detail: { value } }));
    }

    el.addEventListener("pointerdown", (e) => {
      if (activePointer !== null) return;
      activePointer = e.pointerId;
      startX = e.clientX;
      startVal = value;
      el.classList.add("is-scrubbing");
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== activePointer) return;
      const dx = e.clientX - startX;
      update(startVal + dx * (e.shiftKey ? 0.08 : 0.32) * stepSize, dx * 0.65);
    });

    const release = (e) => {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      el.classList.remove("is-scrubbing");
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);

    el.addEventListener("keydown", (e) => {
      const mult = e.shiftKey ? 10 : 1;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        update(value + stepSize * mult);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        update(value - stepSize * mult);
      }
    });

    update(value);
    el._tmScrubber = { set: update };
    return el._tmScrubber;
  }

  /* ------------------------------------------------------------------------
     TM-06: Hold-to-Confirm Guarded Safety Actuator
     ------------------------------------------------------------------------ */
  function createHoldGuard(el) {
    const holdMs = Number(el.dataset.tmHoldMs || 950);
    const defaultLabel = el.dataset.tmLabel || el.textContent.trim();
    const confirmLabel = el.dataset.tmConfirmedLabel || "已簽認放行 (點擊重置)";

    el.style.setProperty("--tm-hold-ms", holdMs + "ms");
    el.textContent = "";

    const baseText = document.createElement("span");
    baseText.className = "tm-hold-base";
    baseText.textContent = defaultLabel;

    const fill = document.createElement("span");
    fill.className = "tm-hold-fill";
    fill.setAttribute("aria-hidden", "true");
    fill.textContent = defaultLabel;

    el.append(baseText, fill);
    let timer = null;
    let confirmed = false;

    function reset() {
      confirmed = false;
      el.classList.remove("is-confirmed", "is-holding");
      baseText.textContent = fill.textContent = defaultLabel;
    }

    function startHold(e) {
      if (confirmed) {
        reset();
        el.dispatchEvent(new CustomEvent("tm:reset", { bubbles: true }));
        return;
      }
      if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return;
      if (timer) return;
      el.classList.add("is-holding");
      timer = setTimeout(() => {
        timer = null;
        confirmed = true;
        el.classList.remove("is-holding");
        el.classList.add("is-confirmed");
        baseText.textContent = fill.textContent = confirmLabel;
        el.dispatchEvent(new CustomEvent("tm:confirm", { bubbles: true }));
      }, prefersReducedMotion() ? 180 : holdMs);
    }

    function cancelHold() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      el.classList.remove("is-holding");
    }

    el.addEventListener("pointerdown", startHold);
    el.addEventListener("pointerup", cancelHold);
    el.addEventListener("pointerleave", cancelHold);
    el.addEventListener("pointercancel", cancelHold);
    el.addEventListener("keydown", startHold);
    el.addEventListener("keyup", cancelHold);

    el._tmHoldGuard = { reset };
    return el._tmHoldGuard;
  }

  /* ------------------------------------------------------------------------
     TM-07: Two-Stage Flip-Cover Guarded Toggle Switch
     ------------------------------------------------------------------------ */
  function createToggleGuard(el) {
    const cover = el.querySelector(".tm-tg-cover");
    const bat = el.querySelector(".tm-tg-bat");
    const stateText = el.querySelector(".tm-tg-state-text");
    let isOpen = false;
    let isArmed = false;

    function sync() {
      el.classList.toggle("is-open", isOpen);
      el.classList.toggle("is-armed", isArmed);
      if (bat) bat.setAttribute("aria-pressed", String(isArmed));
      if (cover) cover.setAttribute("aria-expanded", String(isOpen));
      if (stateText) {
        stateText.textContent = !isOpen ? "SAFE · 護蓋鎖定" : isArmed ? "ARMED · 已切至 ON" : "READY · 撥桿待命";
      }
      el.dispatchEvent(
        new CustomEvent("tm:toggle-guard", { bubbles: true, detail: { open: isOpen, armed: isArmed } })
      );
    }

    if (cover) {
      cover.addEventListener("click", () => {
        isOpen = true;
        sync();
      });
    }
    if (bat) {
      bat.addEventListener("click", () => {
        if (!isOpen) {
          isOpen = true;
        } else if (!isArmed) {
          isArmed = true;
        } else {
          isArmed = false;
          isOpen = false;
        }
        sync();
      });
    }

    sync();
    el._tmToggleGuard = {
      reset() {
        isOpen = false;
        isArmed = false;
        sync();
      },
    };
    return el._tmToggleGuard;
  }

  /* ------------------------------------------------------------------------
     TM-08: 12-Detent Rotary Precision Encoder Knob
     ------------------------------------------------------------------------ */
  function createKnob(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 120);
    const steps = Number(el.dataset.tmSteps || 12);
    const unit = el.dataset.tmUnit || " Hz";
    const cap = el.querySelector(".tm-knob-cap");
    const arc = el.querySelector(".tm-knob-arc");
    const valNode = el.querySelector(".tm-knob-val");
    const arcLen = 148;

    let stepIdx = Math.round(((Number(el.dataset.tmValue || 60) - min) / (max - min || 1)) * steps);
    let activePointer = null;
    let startY = 0;
    let startStep = stepIdx;

    el.tabIndex = 0;
    el.setAttribute("role", "slider");
    el.setAttribute("aria-valuemin", String(min));
    el.setAttribute("aria-valuemax", String(max));

    function render(nextStep) {
      stepIdx = Math.max(0, Math.min(steps, Math.round(nextStep)));
      const ratio = stepIdx / steps;
      const value = min + ratio * (max - min);
      const deg = -135 + ratio * 270;
      if (cap) cap.style.transform = "rotate(" + deg.toFixed(1) + "deg)";
      if (arc) {
        arc.style.strokeDasharray = String(arcLen);
        arc.style.strokeDashoffset = (arcLen * (1 - ratio)).toFixed(1);
      }
      if (valNode) valNode.textContent = Math.round(value) + unit;
      el.dataset.tmValue = String(Math.round(value));
      el.setAttribute("aria-valuenow", String(Math.round(value)));
      el.dispatchEvent(new CustomEvent("tm:knob", { bubbles: true, detail: { value: Math.round(value), step: stepIdx } }));
    }

    el.addEventListener("pointerdown", (e) => {
      if (activePointer !== null) return;
      activePointer = e.pointerId;
      startY = e.clientY;
      startStep = stepIdx;
      el.classList.add("is-turning");
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== activePointer) return;
      const dy = startY - e.clientY;
      render(startStep + dy / 14);
    });
    const endTurn = (e) => {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      el.classList.remove("is-turning");
    };
    el.addEventListener("pointerup", endTurn);
    el.addEventListener("pointercancel", endTurn);
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      render(stepIdx + (e.deltaY < 0 ? 1 : -1));
    }, { passive: false });
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowRight") {
        e.preventDefault();
        render(stepIdx + 1);
      } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
        e.preventDefault();
        render(stepIdx - 1);
      }
    });

    render(stepIdx);
    el._tmKnob = { setStep: render };
    return el._tmKnob;
  }

  /* ------------------------------------------------------------------------
     TM-09: Dual-Thumb Mixing Console Range Fader
     ------------------------------------------------------------------------ */
  function createFader(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 100);
    const unit = el.dataset.tmUnit || "°C";
    const groove = el.querySelector(".tm-fader-groove");
    const band = el.querySelector(".tm-fader-band");
    const loThumb = el.querySelector('[data-thumb="lo"]');
    const hiThumb = el.querySelector('[data-thumb="hi"]');
    const readout = el.querySelector(".tm-fader-readout");

    let lo = Number(el.dataset.tmLo || 20);
    let hi = Number(el.dataset.tmHi || 72);
    let grabbing = null;

    function sync() {
      const loPct = ((lo - min) / (max - min)) * 100;
      const hiPct = ((hi - min) / (max - min)) * 100;
      if (loThumb) {
        loThumb.style.left = loPct.toFixed(1) + "%";
        loThumb.setAttribute("aria-valuenow", String(Math.round(lo)));
      }
      if (hiThumb) {
        hiThumb.style.left = hiPct.toFixed(1) + "%";
        hiThumb.setAttribute("aria-valuenow", String(Math.round(hi)));
      }
      if (band) {
        band.style.left = loPct.toFixed(1) + "%";
        band.style.width = Math.max(0, hiPct - loPct).toFixed(1) + "%";
      }
      if (readout) readout.textContent = Math.round(lo) + unit + " – " + Math.round(hi) + unit;
      el.dispatchEvent(new CustomEvent("tm:fader", { bubbles: true, detail: { lo: Math.round(lo), hi: Math.round(hi) } }));
    }

    function bindThumb(thumb, which) {
      if (!thumb) return;
      thumb.setAttribute("role", "slider");
      thumb.setAttribute("aria-valuemin", String(min));
      thumb.setAttribute("aria-valuemax", String(max));

      thumb.addEventListener("pointerdown", (e) => {
        grabbing = { which, id: e.pointerId, thumb };
        thumb.classList.add("is-grabbed");
        if (thumb.setPointerCapture) thumb.setPointerCapture(e.pointerId);
      });
      thumb.addEventListener("pointermove", (e) => {
        if (!grabbing || grabbing.id !== e.pointerId || !groove) return;
        const rect = groove.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
        const val = min + ratio * (max - min);
        if (which === "lo") lo = Math.min(val, hi - 5);
        else hi = Math.max(val, lo + 5);
        sync();
      });
      const done = (e) => {
        if (!grabbing || grabbing.id !== e.pointerId) return;
        thumb.classList.remove("is-grabbed");
        grabbing = null;
      };
      thumb.addEventListener("pointerup", done);
      thumb.addEventListener("pointercancel", done);
      thumb.addEventListener("keydown", (e) => {
        const delta = e.key === "ArrowRight" || e.key === "ArrowUp" ? 2 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -2 : 0;
        if (!delta) return;
        e.preventDefault();
        if (which === "lo") lo = Math.max(min, Math.min(hi - 5, lo + delta));
        else hi = Math.min(max, Math.max(lo + 5, hi + delta));
        sync();
      });
    }

    bindThumb(loThumb, "lo");
    bindThumb(hiThumb, "hi");
    sync();
    el._tmFader = {
      set(nextLo, nextHi) {
        lo = Math.max(min, Math.min(max - 5, Number(nextLo)));
        hi = Math.min(max, Math.max(lo + 5, Number(nextHi)));
        sync();
      },
    };
    return el._tmFader;
  }

  /* ------------------------------------------------------------------------
     TM-10: Mechanical Index-File Accordion Drawer
     ------------------------------------------------------------------------ */
  function createDrawerStack(el) {
    const items = Array.from(el.querySelectorAll(".tm-drawer-item"));
    items.forEach((item) => {
      const btn = item.querySelector(".tm-drawer-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const ob = other.querySelector(".tm-drawer-trigger");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     TM-11: Stacked Thermal-Slip Toast Tray
     ------------------------------------------------------------------------ */
  function createToastStack(el) {
    function reindex() {
      const slips = Array.from(el.querySelectorAll(".tm-toast-slip"));
      slips.forEach((slip, idx) => {
        slip.dataset.depth = String(Math.min(idx, 2));
        slip.hidden = idx > 2;
      });
    }

    function push(message) {
      const slip = document.createElement("div");
      slip.className = "tm-toast-slip";
      const text = document.createElement("span");
      text.textContent = message;
      const close = document.createElement("button");
      close.type = "button";
      close.className = "tm-toast-close";
      close.textContent = "收起";
      close.addEventListener("click", () => {
        slip.remove();
        reindex();
      });
      slip.append(text, close);
      el.prepend(slip);
      reindex();
    }

    el.addEventListener("click", (e) => {
      if (e.target.classList.contains("tm-toast-close")) return;
      el.classList.toggle("is-fanned");
    });

    reindex();
    el._tmToastStack = { push, toggleFan: () => el.classList.toggle("is-fanned") };
    return el._tmToastStack;
  }

  /* ------------------------------------------------------------------------
     TM-12: Mechanical Hole-Punch Inspection Checklist
     ------------------------------------------------------------------------ */
  function createPunchList(el) {
    const rows = Array.from(el.querySelectorAll(".tm-punch-row"));
    function emit() {
      const done = rows.filter((r) => r.getAttribute("aria-checked") === "true").length;
      el.dispatchEvent(new CustomEvent("tm:punch", { bubbles: true, detail: { done, total: rows.length } }));
    }
    rows.forEach((row) => {
      row.setAttribute("role", "checkbox");
      if (!row.hasAttribute("aria-checked")) row.setAttribute("aria-checked", "false");
      row.addEventListener("click", () => {
        const next = row.getAttribute("aria-checked") !== "true";
        row.setAttribute("aria-checked", String(next));
        emit();
      });
    });
    emit();
  }

  /* ------------------------------------------------------------------------
     TM-13: 12-Segment LED VU Meter with Decaying Peak-Hold
     ------------------------------------------------------------------------ */
  function createVuBar(el) {
    const cellsHost = el.querySelector(".tm-vu-cells");
    const valNode = el.querySelector(".tm-vu-val");
    const peakNode = el.querySelector(".tm-vu-peak-label");
    const unit = el.dataset.tmUnit || "%";
    const segments = 12;
    const cells = [];

    if (cellsHost) {
      cellsHost.textContent = "";
      for (let i = 0; i < segments; i += 1) {
        const cell = document.createElement("span");
        cell.className = "tm-vu-cell";
        cell.dataset.zone = i >= 10 ? "hot" : i >= 7 ? "warn" : "ok";
        cellsHost.appendChild(cell);
        cells.push(cell);
      }
    }

    let peakIdx = -1;
    let peakTimer = null;

    function paint(level) {
      const clamped = Math.max(0, Math.min(100, Number(level)));
      const litCount = Math.round((clamped / 100) * segments);
      if (litCount - 1 >= peakIdx) {
        peakIdx = litCount - 1;
        if (peakTimer) clearTimeout(peakTimer);
        peakTimer = setTimeout(() => {
          peakIdx = Math.max(litCount - 1, peakIdx - 1);
          paintCells(litCount);
        }, 1200);
      }
      paintCells(litCount);
      if (valNode) valNode.textContent = clamped.toFixed(0) + unit;
      if (peakNode) {
        const peakPct = peakIdx >= 0 ? Math.round(((peakIdx + 1) / segments) * 100) : 0;
        peakNode.textContent = "PEAK " + peakPct + unit;
      }
      el.dataset.tmValue = String(clamped);
    }

    function paintCells(litCount) {
      cells.forEach((cell, idx) => {
        cell.classList.toggle("is-lit", idx < litCount);
        cell.classList.toggle("is-peak", idx === peakIdx && peakIdx >= litCount);
      });
    }

    paint(Number(el.dataset.tmValue || 68));
    el._tmVuBar = { set: paint };
    return el._tmVuBar;
  }

  /* ------------------------------------------------------------------------
     TM-14: Physical Ink Approval Stamp
     ------------------------------------------------------------------------ */
  function createStamp(el) {
    const btn = el.querySelector(".tm-stamp-btn");
    const mark = el.querySelector(".tm-stamp-mark");
    const idleLabel = el.dataset.tmIdleLabel || "落印核准章";
    const stampedLabel = el.dataset.tmStampedLabel || "撤銷重蓋";
    let stamped = el.classList.contains("is-stamped");

    function sync(withImpact) {
      el.classList.toggle("is-stamped", stamped);
      if (btn) {
        btn.textContent = stamped ? stampedLabel : idleLabel;
        btn.setAttribute("aria-pressed", String(stamped));
      }
      if (withImpact && stamped && !prefersReducedMotion()) {
        el.classList.add("is-impact");
        setTimeout(() => el.classList.remove("is-impact"), 130);
      }
      if (mark && stamped && el.dataset.tmStampText) {
        mark.textContent = el.dataset.tmStampText;
      }
      el.dispatchEvent(new CustomEvent("tm:stamp", { bubbles: true, detail: { stamped } }));
    }

    if (btn) {
      btn.addEventListener("click", () => {
        stamped = !stamped;
        sync(true);
      });
    }
    sync(false);
    el._tmStamp = {
      set(next) {
        stamped = Boolean(next);
        sync(true);
      },
    };
    return el._tmStamp;
  }

  /* ------------------------------------------------------------------------
     TM-15: Spring-Return Sliding Bolt Unlock Track
     ------------------------------------------------------------------------ */
  function createSlideLock(el) {
    const bolt = el.querySelector(".tm-slide-bolt");
    const fill = el.querySelector(".tm-slide-fill");
    const caption = el.querySelector(".tm-slide-caption");
    const lockedText = el.dataset.tmLockedText || "向右拉動插銷執行發佈 →";
    const unlockedText = el.dataset.tmUnlockedText || "已解鎖放行 (點擊重置)";

    let unlocked = false;
    let pointerId = null;
    let startX = 0;
    let startRatio = 0;

    function maxTravel() {
      const boltWidth = bolt ? bolt.offsetWidth : 50;
      return Math.max(40, el.clientWidth - boltWidth - 6);
    }

    function applyRatio(r) {
      const clamped = Math.max(0, Math.min(1, r));
      if (bolt) bolt.style.transform = "translateX(" + (clamped * maxTravel()).toFixed(1) + "px)";
      if (fill) fill.style.transform = "scaleX(" + clamped.toFixed(3) + ")";
    }

    const spring = createSpring({ initial: 0, stiffness: 220, damping: 22, precision: 0.005, onUpdate: applyRatio });

    function setUnlocked(next) {
      unlocked = Boolean(next);
      el.classList.toggle("is-unlocked", unlocked);
      if (caption) caption.textContent = unlocked ? unlockedText : lockedText;
      if (bolt) bolt.textContent = unlocked ? "✓" : "→";
      spring.set(unlocked ? 1 : 0);
      el.dispatchEvent(new CustomEvent("tm:slide-lock", { bubbles: true, detail: { unlocked } }));
    }

    if (bolt) {
      bolt.addEventListener("pointerdown", (e) => {
        if (unlocked) {
          setUnlocked(false);
          return;
        }
        pointerId = e.pointerId;
        startX = e.clientX;
        startRatio = spring.get();
        if (bolt.setPointerCapture) bolt.setPointerCapture(e.pointerId);
      });
      bolt.addEventListener("pointermove", (e) => {
        if (e.pointerId !== pointerId) return;
        const r = Math.max(0, Math.min(1, startRatio + (e.clientX - startX) / maxTravel()));
        spring.jump(r);
      });
      const finish = (e) => {
        if (e.pointerId !== pointerId) return;
        pointerId = null;
        if (spring.get() >= 0.86) setUnlocked(true);
        else spring.set(0);
      };
      bolt.addEventListener("pointerup", finish);
      bolt.addEventListener("pointercancel", finish);
      bolt.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setUnlocked(!unlocked);
        }
      });
    }

    setUnlocked(false);
    el._tmSlideLock = { reset: () => setUnlocked(false), unlock: () => setUnlocked(true) };
    return el._tmSlideLock;
  }

  /* ------------------------------------------------------------------------
     TM-16: Knurled Mechanical Thumbwheel Stepper
     ------------------------------------------------------------------------ */
  function createThumbwheel(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 99);
    const step = Number(el.dataset.tmStep || 1);
    const numNode = el.querySelector(".tm-tw-num");
    const decBtn = el.querySelector('[data-dir="-1"]');
    const incBtn = el.querySelector('[data-dir="1"]');
    let val = Number(el.dataset.tmValue || 12);

    function apply(next, dir) {
      const clamped = Math.max(min, Math.min(max, next));
      if (clamped === val && dir) return;
      val = clamped;
      if (numNode) {
        if (dir && !prefersReducedMotion()) {
          numNode.classList.remove("is-up", "is-down");
          numNode.classList.add(dir > 0 ? "is-up" : "is-down");
          setTimeout(() => {
            numNode.textContent = String(val);
            numNode.classList.remove("is-up", "is-down");
          }, 60);
        } else {
          numNode.textContent = String(val);
        }
      }
      el.dataset.tmValue = String(val);
      el.dispatchEvent(new CustomEvent("tm:thumbwheel", { bubbles: true, detail: { value: val } }));
    }

    if (decBtn) decBtn.addEventListener("click", () => apply(val - step, -1));
    if (incBtn) incBtn.addEventListener("click", () => apply(val + step, 1));
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      apply(val + (e.deltaY < 0 ? step : -step), e.deltaY < 0 ? 1 : -1);
    }, { passive: false });

    apply(val, 0);
    el._tmThumbwheel = { set: (v) => apply(Number(v), 0) };
    return el._tmThumbwheel;
  }

  /* ------------------------------------------------------------------------
     TM-17: 3D Mechanical I/O Rocker Switch
     ------------------------------------------------------------------------ */
  function createRocker(el) {
    const btn = el.querySelector(".tm-rocker-btn");
    const stateNode = el.querySelector(".tm-rocker-state");
    const onText = el.dataset.tmOnText || "ON · 運轉中";
    const offText = el.dataset.tmOffText || "OFF · 已待機";
    let isOn = el.dataset.tmChecked === "true";

    function sync() {
      el.classList.toggle("is-on", isOn);
      if (btn) btn.setAttribute("aria-checked", String(isOn));
      if (stateNode) stateNode.textContent = isOn ? onText : offText;
      el.dispatchEvent(new CustomEvent("tm:rocker", { bubbles: true, detail: { on: isOn } }));
    }

    if (btn) {
      btn.setAttribute("role", "switch");
      btn.addEventListener("click", () => {
        isOn = !isOn;
        sync();
      });
    }
    sync();
    el._tmRocker = { set: (next) => { isOn = Boolean(next); sync(); } };
    return el._tmRocker;
  }

  /* ------------------------------------------------------------------------
     TM-18: Spring-Driven Milestone Rail Stepper
     ------------------------------------------------------------------------ */
  function createRailStepper(el) {
    const stops = Array.from(el.querySelectorAll(".tm-rail-stop"));
    const track = el.querySelector(".tm-rail-track");
    const fill = el.querySelector(".tm-rail-fill");
    const carriage = el.querySelector(".tm-rail-carriage");
    if (!stops.length) return null;

    let currentIdx = Math.max(0, Math.min(stops.length - 1, Number(el.dataset.tmIndex || 0)));

    function renderRatio(ratio) {
      const clamped = Math.max(0, Math.min(1, ratio));
      if (fill) fill.style.transform = "scaleX(" + clamped.toFixed(3) + ")";
      if (carriage && track) {
        carriage.style.transform = "translateX(" + (clamped * (track.clientWidth || 240)).toFixed(1) + "px)";
      }
    }

    const spring = createSpring({
      initial: stops.length > 1 ? currentIdx / (stops.length - 1) : 0,
      stiffness: 190,
      damping: 20,
      precision: 0.004,
      onUpdate: renderRatio,
    });

    function goTo(idx) {
      currentIdx = Math.max(0, Math.min(stops.length - 1, idx));
      stops.forEach((btn, i) => {
        if (i === currentIdx) btn.setAttribute("aria-current", "step");
        else btn.removeAttribute("aria-current");
      });
      spring.set(stops.length > 1 ? currentIdx / (stops.length - 1) : 0);
      el.dataset.tmIndex = String(currentIdx);
      el.dispatchEvent(
        new CustomEvent("tm:step", { bubbles: true, detail: { index: currentIdx, label: stops[currentIdx].textContent } })
      );
    }

    stops.forEach((btn, idx) => btn.addEventListener("click", () => goTo(idx)));
    renderRatio(spring.get());
    goTo(currentIdx);
    el._tmRailStepper = { goTo, next: () => goTo((currentIdx + 1) % stops.length) };
    return el._tmRailStepper;
  }

  /* ------------------------------------------------------------------------
     TM-19: GPU-Composited Sliding Indicator Tab Bar
     ------------------------------------------------------------------------ */
  function createTabBar(el) {
    const tabs = Array.from(el.querySelectorAll(".tm-tab-btn"));
    const panels = Array.from(el.querySelectorAll(".tm-tab-panel"));
    const indicator = el.querySelector(".tm-tab-indicator");
    if (!tabs.length) return null;

    function select(idx, moveFocus) {
      const safe = Math.max(0, Math.min(tabs.length - 1, idx));
      tabs.forEach((btn, i) => {
        const active = i === safe;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(active));
        btn.tabIndex = active ? 0 : -1;
        if (active && moveFocus) btn.focus();
      });
      panels.forEach((panel, i) => { panel.hidden = i !== safe; });
      if (indicator) {
        const target = tabs[safe];
        const x = target.offsetLeft;
        const scale = (target.offsetWidth || 80) / 100;
        indicator.style.transform = "translateX(" + x + "px) scaleX(" + scale.toFixed(3) + ")";
      }
      el.dataset.tmIndex = String(safe);
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => select(idx, false));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); select((idx + 1) % tabs.length, true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); select((idx - 1 + tabs.length) % tabs.length, true); }
      });
    });

    select(Number(el.dataset.tmIndex || 0), false);
    el._tmTabBar = { select };
    return el._tmTabBar;
  }

  /* ------------------------------------------------------------------------
     TM-20: Zero-Reflow Before/After Comparison Curtain
     ------------------------------------------------------------------------ */
  function createCurtain(el) {
    const before = el.querySelector(".tm-curtain-before");
    const divider = el.querySelector(".tm-curtain-divider");
    const handle = el.querySelector(".tm-curtain-handle");
    let pct = Number(el.dataset.tmSplit || 50);
    let dragging = null;

    function apply(nextPct) {
      pct = Math.max(8, Math.min(92, nextPct));
      if (before) before.style.clipPath = "inset(0 " + (100 - pct).toFixed(1) + "% 0 0)";
      if (divider) divider.style.left = pct.toFixed(1) + "%";
      if (handle) {
        handle.style.left = pct.toFixed(1) + "%";
        handle.setAttribute("aria-valuenow", String(Math.round(pct)));
      }
    }

    function updateFromClientX(clientX) {
      const rect = el.getBoundingClientRect();
      const ratio = ((clientX - rect.left) / (rect.width || 1)) * 100;
      apply(ratio);
    }

    el.addEventListener("pointerdown", (e) => {
      dragging = e.pointerId;
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== dragging) return;
      updateFromClientX(e.clientX);
    });
    const end = (e) => { if (e.pointerId === dragging) dragging = null; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);

    if (handle) {
      handle.setAttribute("role", "slider");
      handle.setAttribute("aria-valuemin", "8");
      handle.setAttribute("aria-valuemax", "92");
      handle.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); apply(pct - 5); }
        else if (e.key === "ArrowRight") { e.preventDefault(); apply(pct + 5); }
      });
    }

    apply(pct);
    el._tmCurtain = { set: apply };
    return el._tmCurtain;
  }

  /* ------------------------------------------------------------------------
     TM-21: Slide-Out Side Inspector Sheet
     ------------------------------------------------------------------------ */
  function createSlidePanel(el) {
    const backdrop = el.querySelector(".tm-slide-backdrop");
    const openBtns = el.querySelectorAll("[data-tm-panel-open]");
    const closeBtns = el.querySelectorAll("[data-tm-panel-close]");

    function setOpen(open) {
      el.classList.toggle("is-open", Boolean(open));
      el.dispatchEvent(new CustomEvent("tm:panel", { bubbles: true, detail: { open: Boolean(open) } }));
    }

    openBtns.forEach((b) => b.addEventListener("click", () => setOpen(true)));
    closeBtns.forEach((b) => b.addEventListener("click", () => setOpen(false)));
    if (backdrop) backdrop.addEventListener("click", () => setOpen(false));
    el.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

    el._tmSlidePanel = { open: () => setOpen(true), close: () => setOpen(false), toggle: () => setOpen(!el.classList.contains("is-open")) };
    return el._tmSlidePanel;
  }

  /* ------------------------------------------------------------------------
     TM-22: 3D Equipment Nameplate Flip Card
     ------------------------------------------------------------------------ */
  function createFlipCard(el) {
    const triggers = el.querySelectorAll("[data-tm-flip-trigger]");
    function toggle() {
      const flipped = el.classList.toggle("is-flipped");
      el.dispatchEvent(new CustomEvent("tm:flip", { bubbles: true, detail: { flipped } }));
    }
    triggers.forEach((btn) => btn.addEventListener("click", toggle));
    el._tmFlipCard = { toggle };
    return el._tmFlipCard;
  }

  /* ------------------------------------------------------------------------
     TM-23: Tactile Keycap Copy Button
     ------------------------------------------------------------------------ */
  function createCopyKey(el) {
    const textNode = el.querySelector(".tm-copy-text");
    const defaultLabel = (textNode && textNode.textContent) || el.textContent.trim();
    const copyPayload = el.dataset.tmCopyText || defaultLabel;
    let timer = null;

    el.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyPayload).catch(() => {});
      }
      el.classList.add("is-copied");
      if (textNode) textNode.textContent = "✓ 已複製 " + copyPayload;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        el.classList.remove("is-copied");
        if (textNode) textNode.textContent = defaultLabel;
      }, 1500);
      el.dispatchEvent(new CustomEvent("tm:copy", { bubbles: true, detail: { text: copyPayload } }));
    });
  }

  /* ------------------------------------------------------------------------
     TM-24: Spring-Damped Graduated Glass Tank / Quota Column
     ------------------------------------------------------------------------ */
  function createLiquidBar(el) {
    const fill = el.querySelector(".tm-liquid-fill");
    const valNode = el.querySelector(".tm-liquid-val");
    const warnAt = Number(el.dataset.tmWarn || 85);
    const unit = el.dataset.tmUnit || "%";

    function apply(pct) {
      const clamped = Math.max(0, Math.min(100, pct));
      if (fill) fill.style.transform = "scaleY(" + (clamped / 100).toFixed(3) + ")";
      if (valNode) valNode.textContent = clamped.toFixed(0) + unit;
      el.classList.toggle("is-warn", clamped >= warnAt);
    }

    const spring = createSpring({
      initial: Number(el.dataset.tmValue || 62),
      stiffness: 145,
      damping: 15,
      onUpdate: apply,
    });
    apply(spring.get());

    el._tmLiquidBar = {
      set(next) {
        const clamped = Math.max(0, Math.min(100, Number(next)));
        el.dataset.tmValue = String(clamped);
        spring.set(clamped);
      },
    };
    return el._tmLiquidBar;
  }

  /* ------------------------------------------------------------------------
     TM-25: Chart-Recorder Live Sparkline Tape
     ------------------------------------------------------------------------ */
  function createSparkTape(el) {
    const pathEl = el.querySelector(".tm-spark-path");
    const stylus = el.querySelector(".tm-spark-stylus");
    const valNode = el.querySelector(".tm-spark-val");
    const deltaNode = el.querySelector(".tm-spark-delta");
    const unit = el.dataset.tmUnit || "°C";
    const series = (el.dataset.tmSeries || "42,43,41,44,46,45,48,47,49,46,48,50")
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => !Number.isNaN(n));

    function render() {
      if (!series.length) return;
      const min = Math.min.apply(null, series) - 2;
      const max = Math.max.apply(null, series) + 2;
      const span = max - min || 1;
      const w = 240;
      const h = 52;
      const pts = series.map((v, i) => {
        const x = series.length === 1 ? w / 2 : 6 + (i / (series.length - 1)) * (w - 14);
        const y = h - 6 - ((v - min) / span) * (h - 12);
        return [x, y];
      });
      if (pathEl) {
        pathEl.setAttribute("d", pts.map((p, i) => (i === 0 ? "M " : "L ") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" "));
      }
      const lastPt = pts[pts.length - 1];
      if (stylus && lastPt) {
        stylus.setAttribute("cx", lastPt[0].toFixed(1));
        stylus.setAttribute("cy", lastPt[1].toFixed(1));
      }
      const cur = series[series.length - 1];
      const prev = series.length > 1 ? series[series.length - 2] : cur;
      const diff = cur - prev;
      if (valNode) valNode.textContent = cur.toFixed(1) + unit;
      if (deltaNode) deltaNode.textContent = (diff >= 0 ? "+" : "") + diff.toFixed(1) + unit;
    }

    function push(val) {
      series.push(Number(val));
      if (series.length > 14) series.shift();
      render();
    }

    render();
    el._tmSparkTape = { push };
    return el._tmSparkTape;
  }

  /* ------------------------------------------------------------------------
     TM-26: Control-Room Annunciator Tile Matrix
     ------------------------------------------------------------------------ */
  function createAnnunciator(el) {
    const tiles = Array.from(el.querySelectorAll(".tm-ann-tile"));
    const order = ["normal", "warn", "alarm", "ack"];

    function setTile(tile, state) {
      tile.dataset.state = state;
      const tag = tile.querySelector(".tm-ann-tag");
      const labels = { normal: "NORMAL", warn: "WARN", alarm: "ALARM · 點擊消音", ack: "ACK · 已確認" };
      if (tag) tag.textContent = labels[state] || state.toUpperCase();
      el.dispatchEvent(new CustomEvent("tm:annunciator", { bubbles: true, detail: { id: tile.dataset.id, state } }));
    }

    tiles.forEach((tile) => {
      setTile(tile, tile.dataset.state || "normal");
      tile.addEventListener("click", () => {
        const cur = tile.dataset.state || "normal";
        const next = cur === "alarm" ? "ack" : cur === "ack" ? "normal" : order[(order.indexOf(cur) + 1) % 3];
        setTile(tile, next);
      });
    });

    el._tmAnnunciator = {
      triggerAlarm(idx) { if (tiles[idx]) setTile(tiles[idx], "alarm"); },
      ackAll() { tiles.forEach((t) => { if (t.dataset.state === "alarm") setTile(t, "ack"); }); },
      resetAll() { tiles.forEach((t) => setTile(t, "normal")); },
    };
    return el._tmAnnunciator;
  }

  /* ------------------------------------------------------------------------
     TM-27: Mechanical 4-Digit PIN Pad
     ------------------------------------------------------------------------ */
  function createPinKeypad(el) {
    const code = el.dataset.tmPin || "2480";
    const slots = Array.from(el.querySelectorAll(".tm-pin-slot"));
    const keys = Array.from(el.querySelectorAll(".tm-pin-key"));
    let buf = "";

    function sync() {
      slots.forEach((slot, i) => {
        slot.textContent = buf[i] ? "•" : "–";
        slot.classList.toggle("is-filled", Boolean(buf[i]));
      });
    }

    function flashError() {
      el.classList.add("is-error");
      setTimeout(() => { el.classList.remove("is-error"); el.classList.add("is-error-r"); }, 70);
      setTimeout(() => { el.classList.remove("is-error-r"); buf = ""; sync(); }, 180);
      el.dispatchEvent(new CustomEvent("tm:pin", { bubbles: true, detail: { ok: false } }));
    }

    keys.forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.key;
        el.classList.remove("is-ok");
        if (k === "C") { buf = ""; sync(); return; }
        if (k === "B") { buf = buf.slice(0, -1); sync(); return; }
        if (buf.length >= 4) return;
        buf += k;
        sync();
        if (buf.length === 4) {
          if (buf === code) {
            el.classList.add("is-ok");
            el.dispatchEvent(new CustomEvent("tm:pin", { bubbles: true, detail: { ok: true, code: buf } }));
          } else {
            flashError();
          }
        }
      });
    });

    sync();
    el._tmPinKeypad = { clear() { buf = ""; el.classList.remove("is-ok"); sync(); } };
    return el._tmPinKeypad;
  }

  /* ------------------------------------------------------------------------
     TM-28: Dual-Custody Two-Key Interlock
     ------------------------------------------------------------------------ */
  function createDualKey(el) {
    const keyBtns = Array.from(el.querySelectorAll(".tm-key-cyl"));
    const fireBtn = el.querySelector(".tm-dual-fire");

    function sync() {
      const bothArmed = keyBtns.length >= 2 && keyBtns.every((b) => b.getAttribute("aria-pressed") === "true");
      el.classList.toggle("is-ready", bothArmed);
      if (fireBtn) fireBtn.disabled = !bothArmed;
    }

    keyBtns.forEach((btn) => {
      if (!btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("aria-pressed") !== "true";
        btn.setAttribute("aria-pressed", String(next));
        sync();
      });
    });

    if (fireBtn) {
      fireBtn.addEventListener("click", () => {
        if (fireBtn.disabled) return;
        el.dispatchEvent(new CustomEvent("tm:dual-fire", { bubbles: true }));
        keyBtns.forEach((b) => b.setAttribute("aria-pressed", "false"));
        sync();
      });
    }

    sync();
  }

  /* ------------------------------------------------------------------------
     TM-29: Mechanical Shift/Time Drum Picker
     ------------------------------------------------------------------------ */
  function createDrumPicker(el) {
    const cols = Array.from(el.querySelectorAll(".tm-drum-col"));

    function emit() {
      const values = cols.map((col) => col.dataset.current || "");
      el.dispatchEvent(new CustomEvent("tm:drum", { bubbles: true, detail: { values } }));
    }

    cols.forEach((col) => {
      const options = (col.dataset.tmOptions || "早班,中班,夜班").split(",").map((s) => s.trim());
      let idx = Math.max(0, Number(col.dataset.tmIndex || 0) % options.length);
      const valNode = col.querySelector(".tm-drum-val");
      const upBtn = col.querySelector('[data-dir="-1"]');
      const downBtn = col.querySelector('[data-dir="1"]');

      function setIdx(nextIdx, animate) {
        idx = (nextIdx + options.length) % options.length;
        col.dataset.current = options[idx];
        if (valNode) {
          if (animate && !prefersReducedMotion()) {
            valNode.classList.add("is-shift");
            setTimeout(() => { valNode.textContent = options[idx]; valNode.classList.remove("is-shift"); }, 55);
          } else {
            valNode.textContent = options[idx];
          }
        }
        emit();
      }

      if (upBtn) upBtn.addEventListener("click", () => setIdx(idx - 1, true));
      if (downBtn) downBtn.addEventListener("click", () => setIdx(idx + 1, true));
      col.addEventListener("wheel", (e) => { e.preventDefault(); setIdx(idx + (e.deltaY > 0 ? 1 : -1), true); }, { passive: false });
      setIdx(idx, false);
    });
  }

  /* ------------------------------------------------------------------------
     TM-30: 2D XY Crosshair Precision Calibration Pad
     ------------------------------------------------------------------------ */
  function createMatrixPad(el) {
    const field = el.querySelector(".tm-matrix-field");
    const puck = el.querySelector(".tm-matrix-puck");
    const outX = el.querySelector(".tm-matrix-x");
    const outY = el.querySelector(".tm-matrix-y");
    let x = Number(el.dataset.tmX || 50);
    let y = Number(el.dataset.tmY || 50);
    let dragging = null;

    function apply(nx, ny) {
      x = Math.max(0, Math.min(100, nx));
      y = Math.max(0, Math.min(100, ny));
      if (puck) {
        puck.style.left = x.toFixed(1) + "%";
        puck.style.top = (100 - y).toFixed(1) + "%";
      }
      if (outX) outX.textContent = "X: " + (x - 50).toFixed(0);
      if (outY) outY.textContent = "Y: " + (y - 50).toFixed(0);
      el.dispatchEvent(new CustomEvent("tm:matrix", { bubbles: true, detail: { x: Math.round(x - 50), y: Math.round(y - 50) } }));
    }

    function fromPointer(e) {
      if (!field) return;
      const rect = field.getBoundingClientRect();
      apply(((e.clientX - rect.left) / (rect.width || 1)) * 100, (1 - (e.clientY - rect.top) / (rect.height || 1)) * 100);
    }

    if (field) {
      field.addEventListener("pointerdown", (e) => {
        dragging = e.pointerId;
        if (field.setPointerCapture) field.setPointerCapture(e.pointerId);
        fromPointer(e);
      });
      field.addEventListener("pointermove", (e) => { if (e.pointerId === dragging) fromPointer(e); });
      const stop = (e) => { if (e.pointerId === dragging) dragging = null; };
      field.addEventListener("pointerup", stop);
      field.addEventListener("pointercancel", stop);
    }

    if (puck) {
      puck.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); apply(x - 4, y); }
        else if (e.key === "ArrowRight") { e.preventDefault(); apply(x + 4, y); }
        else if (e.key === "ArrowUp") { e.preventDefault(); apply(x, y + 4); }
        else if (e.key === "ArrowDown") { e.preventDefault(); apply(x, y - 4); }
      });
    }

    apply(x, y);
  }

  /* ------------------------------------------------------------------------
     TM-31: Mechanical Quick-Jump Command Bar
     ------------------------------------------------------------------------ */
  function createCommandBar(el) {
    const input = el.querySelector(".tm-cmd-input");
    const items = Array.from(el.querySelectorAll(".tm-cmd-item"));
    let activeIdx = 0;

    function visibleItems() { return items.filter((item) => !item.hidden); }

    function highlight(idx) {
      const vis = visibleItems();
      items.forEach((item) => item.classList.remove("is-active"));
      if (!vis.length) return;
      activeIdx = (idx + vis.length) % vis.length;
      vis[activeIdx].classList.add("is-active");
    }

    function execute(item) {
      if (!item) return;
      el.dispatchEvent(new CustomEvent("tm:command", { bubbles: true, detail: { cmd: item.dataset.cmd || item.textContent.trim() } }));
    }

    if (input) {
      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        items.forEach((item) => {
          item.hidden = Boolean(q) && !item.textContent.toLowerCase().includes(q);
        });
        highlight(0);
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); highlight(activeIdx + 1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); highlight(activeIdx - 1); }
        else if (e.key === "Enter") { e.preventDefault(); execute(visibleItems()[activeIdx]); }
      });
    }

    items.forEach((item) => item.addEventListener("click", () => {
      const vis = visibleItems();
      highlight(vis.indexOf(item));
      execute(item);
    }));
    highlight(0);
  }

  /* ------------------------------------------------------------------------
     TM-32: Mechanical Index-Tab Breadcrumb Trail
     ------------------------------------------------------------------------ */
  function createCrumbTrail(el) {
    const crumbs = Array.from(el.querySelectorAll(".tm-crumb-btn"));
    function select(idx) {
      crumbs.forEach((btn, i) => {
        btn.classList.toggle("is-trimmed", i > idx);
        if (i === idx) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      });
      el.dispatchEvent(new CustomEvent("tm:crumb", { bubbles: true, detail: { index: idx, label: crumbs[idx].textContent } }));
    }
    crumbs.forEach((btn, idx) => btn.addEventListener("click", () => select(idx)));
    if (crumbs.length) select(crumbs.length - 1);
  }

  /* ------------------------------------------------------------------------
     TM-33: Draggable Knurled-Divider Workbench Split Pane
     ------------------------------------------------------------------------ */
  function createSplitPane(el) {
    const left = el.querySelector(".tm-split-left");
    const rail = el.querySelector(".tm-split-rail");
    const out = el.querySelector(".tm-split-ratio");
    let pct = Number(el.dataset.tmRatio || 46);
    let dragging = null;

    function apply(nextPct) {
      pct = Math.max(24, Math.min(76, nextPct));
      if (left) left.style.flexBasis = pct.toFixed(1) + "%";
      if (out) out.textContent = Math.round(pct) + "% / " + (100 - Math.round(pct)) + "%";
      if (rail) rail.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    if (rail) {
      rail.setAttribute("role", "separator");
      rail.setAttribute("aria-valuemin", "24");
      rail.setAttribute("aria-valuemax", "76");
      rail.addEventListener("pointerdown", (e) => {
        dragging = e.pointerId;
        if (rail.setPointerCapture) rail.setPointerCapture(e.pointerId);
      });
      rail.addEventListener("pointermove", (e) => {
        if (e.pointerId !== dragging) return;
        const rect = el.getBoundingClientRect();
        apply(((e.clientX - rect.left) / (rect.width || 1)) * 100);
      });
      const stop = (e) => { if (e.pointerId === dragging) dragging = null; };
      rail.addEventListener("pointerup", stop);
      rail.addEventListener("pointercancel", stop);
      rail.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); apply(pct - 4); }
        else if (e.key === "ArrowRight") { e.preventDefault(); apply(pct + 4); }
      });
    }
    apply(pct);
  }

  /* ------------------------------------------------------------------------
     TM-34: Physical Paper-Feed Slot File Dropzone
     ------------------------------------------------------------------------ */
  function createFileDrop(el) {
    const receipt = el.querySelector(".tm-file-receipt");
    const input = el.querySelector('input[type="file"]');

    function feed(filename) {
      if (receipt) {
        receipt.classList.add("is-feeding");
        receipt.textContent = "已進紙收件：" + filename;
        setTimeout(() => receipt.classList.remove("is-feeding"), 90);
      }
      el.dispatchEvent(new CustomEvent("tm:file-feed", { bubbles: true, detail: { filename } }));
    }

    el.addEventListener("dragover", (e) => { e.preventDefault(); el.classList.add("is-dragover"); });
    el.addEventListener("dragleave", () => el.classList.remove("is-dragover"));
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      el.classList.remove("is-dragover");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) feed(file.name);
    });
    if (input) {
      input.addEventListener("change", () => {
        if (input.files && input.files[0]) feed(input.files[0].name);
      });
    }
    el._tmFileDrop = { feed };
    return el._tmFileDrop;
  }

  /* ------------------------------------------------------------------------
     TM-35: 10-Cell Segmented Batch Progress Strip
     ------------------------------------------------------------------------ */
  function createProgressStrip(el) {
    const cellsHost = el.querySelector(".tm-prog-cells");
    const label = el.querySelector(".tm-prog-label");
    const total = Number(el.dataset.tmTotal || 10);
    const cells = [];

    if (cellsHost) {
      cellsHost.textContent = "";
      for (let i = 0; i < total; i += 1) {
        const cell = document.createElement("span");
        cell.className = "tm-prog-cell";
        cellsHost.appendChild(cell);
        cells.push(cell);
      }
    }

    let step = Number(el.dataset.tmStep || 4);

    function setStep(next) {
      step = Math.max(0, Math.min(total, Number(next)));
      cells.forEach((cell, idx) => {
        cell.classList.toggle("is-done", idx < step - 1 || (step === total && idx < total));
        cell.classList.toggle("is-current", idx === step - 1 && step < total);
      });
      if (label) label.textContent = step + " / " + total + " 步 (" + Math.round((step / total) * 100) + "%)";
      el.dataset.tmStep = String(step);
    }

    setStep(step);
    el._tmProgressStrip = { setStep, advance: () => setStep(step >= total ? 1 : step + 1) };
    return el._tmProgressStrip;
  }

  /* ------------------------------------------------------------------------
     TM-36: Slotted Nameplate Filter Chip Rack
     ------------------------------------------------------------------------ */
  function createTagRack(el) {
    const chips = Array.from(el.querySelectorAll(".tm-tag-chip"));
    function emit() {
      const selected = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.tag || c.textContent.trim());
      el.dispatchEvent(new CustomEvent("tm:tags", { bubbles: true, detail: { selected } }));
    }
    chips.forEach((chip) => {
      if (!chip.hasAttribute("aria-pressed")) chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", () => {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
        emit();
      });
    });
    emit();
    el._tmTagRack = {
      clear() {
        chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
        emit();
      },
    };
    return el._tmTagRack;
  }

  /* ------------------------------------------------------------------------
     TM-37: Distance-Magnified Fisheye Tool Dock
     ------------------------------------------------------------------------ */
  function createDock(el) {
    const items = Array.from(el.querySelectorAll(".tm-dock-item"));
    const radius = 110;

    function reset() {
      items.forEach((btn) => { btn.style.transform = "scale(1) translateY(0px)"; });
    }

    el.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      items.forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const dist = Math.abs(e.clientX - cx);
        const factor = Math.max(0, 1 - dist / radius);
        const scale = 1 + 0.36 * Math.cos(((1 - factor) * Math.PI) / 2);
        const lift = -7 * factor;
        btn.style.transform = "scale(" + scale.toFixed(3) + ") translateY(" + lift.toFixed(1) + "px)";
      });
    });
    el.addEventListener("pointerleave", reset);

    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        items.forEach((b) => b.removeAttribute("aria-current"));
        btn.setAttribute("aria-current", "true");
        el.dispatchEvent(new CustomEvent("tm:dock", { bubbles: true, detail: { tool: btn.dataset.tool || btn.textContent.trim() } }));
      });
    });
  }

  /* ------------------------------------------------------------------------
     TM-38: Spring-Damped Pointer-Attracted Magnetic Actuator
     ------------------------------------------------------------------------ */
  function createMagnetic(el) {
    const maxPull = Number(el.dataset.tmPull || 9);
    let curX = 0;
    let curY = 0;
    const sx = createSpring({ initial: 0, stiffness: 210, damping: 18, precision: 0.05, onUpdate: (v) => { curX = v; paint(); } });
    const sy = createSpring({ initial: 0, stiffness: 210, damping: 18, precision: 0.05, onUpdate: (v) => { curY = v; paint(); } });

    function paint() {
      el.style.transform = "translate3d(" + curX.toFixed(2) + "px, " + curY.toFixed(2) + "px, 0)";
    }

    el.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2 || 1)) * maxPull;
      const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2 || 1)) * maxPull;
      sx.set(dx);
      sy.set(dy);
    });
    el.addEventListener("pointerleave", () => { sx.set(0); sy.set(0); });
  }

  /* ------------------------------------------------------------------------
     TM-39: Dynamic Expanding Status Island
     ------------------------------------------------------------------------ */
  function createMorphBar(el) {
    const head = el.querySelector(".tm-morph-head");
    function setExpanded(next) {
      el.classList.toggle("is-expanded", Boolean(next));
      if (head) head.setAttribute("aria-expanded", String(Boolean(next)));
      el.dispatchEvent(new CustomEvent("tm:morph", { bubbles: true, detail: { expanded: Boolean(next) } }));
    }
    if (head) {
      head.addEventListener("click", () => setExpanded(!el.classList.contains("is-expanded")));
    }
    el._tmMorphBar = { toggle: () => setExpanded(!el.classList.contains("is-expanded")), setExpanded };
    return el._tmMorphBar;
  }

  /* ------------------------------------------------------------------------
     TM-40: FLIP-Animated Reorderable Priority Queue
     ------------------------------------------------------------------------ */
  function flipChildren(container, mutateFn) {
    const kids = Array.from(container.children);
    const first = new Map(kids.map((node) => [node, node.getBoundingClientRect().top]));
    mutateFn();
    if (prefersReducedMotion()) return;
    Array.from(container.children).forEach((node) => {
      const prevTop = first.get(node);
      if (prevTop === undefined) return;
      const dy = prevTop - node.getBoundingClientRect().top;
      if (Math.abs(dy) < 0.5) return;
      node.style.transition = "none";
      node.style.transform = "translateY(" + dy.toFixed(1) + "px)";
      requestAnimationFrame(() => {
        node.style.transition = "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)";
        node.style.transform = "translateY(0px)";
      });
    });
  }

  function createReorderList(el) {
    function syncRanks() {
      Array.from(el.querySelectorAll(".tm-reorder-row")).forEach((row, idx) => {
        const rank = row.querySelector(".tm-reorder-rank");
        if (rank) rank.textContent = String(idx + 1);
      });
    }

    el.addEventListener("click", (e) => {
      const btn = e.target.closest(".tm-reorder-move");
      if (!btn) return;
      const row = btn.closest(".tm-reorder-row");
      const dir = Number(btn.dataset.dir || 0);
      if (!row || !dir) return;
      const sibling = dir < 0 ? row.previousElementSibling : row.nextElementSibling;
      if (!sibling) return;
      flipChildren(el, () => {
        if (dir < 0) el.insertBefore(row, sibling);
        else el.insertBefore(sibling, row);
      });
      syncRanks();
      const order = Array.from(el.querySelectorAll(".tm-reorder-row")).map((r) => r.dataset.id || r.textContent.trim());
      el.dispatchEvent(new CustomEvent("tm:reorder", { bubbles: true, detail: { order } }));
    });
    syncRanks();
  }

  /* ------------------------------------------------------------------------
     TM-41: 3D Metallic Specular Tilt Nameplate
     ------------------------------------------------------------------------ */
  function createTiltPlate(el) {
    const sheen = el.querySelector(".tm-tilt-sheen");
    const maxDeg = Number(el.dataset.tmMaxDeg || 7);

    el.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / (r.width || 1) - 0.5;
      const py = (e.clientY - r.top) / (r.height || 1) - 0.5;
      el.classList.add("is-tilting");
      el.style.transform =
        "perspective(640px) rotateX(" + (-py * maxDeg * 2).toFixed(2) + "deg) rotateY(" + (px * maxDeg * 2).toFixed(2) + "deg)";
      if (sheen) sheen.style.transform = "translate3d(" + (px * 45).toFixed(1) + "%, " + (py * 30).toFixed(1) + "%, 0)";
    });

    el.addEventListener("pointerleave", () => {
      el.classList.remove("is-tilting");
      el.style.transform = "perspective(640px) rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ------------------------------------------------------------------------
     TM-42: Polar-Coordinate Radial Pie Quick-Action Menu
     ------------------------------------------------------------------------ */
  function createRadialDial(el) {
    const hub = el.querySelector(".tm-radial-hub");
    const opts = Array.from(el.querySelectorAll(".tm-radial-opt"));
    const radius = Number(el.dataset.tmRadius || 62);

    opts.forEach((btn, idx) => {
      const angle = (-90 + (idx * 360) / opts.length) * (Math.PI / 180);
      btn.style.setProperty("--tm-rx", (Math.cos(angle) * radius).toFixed(1) + "px");
      btn.style.setProperty("--tm-ry", (Math.sin(angle) * radius).toFixed(1) + "px");
      btn.addEventListener("click", () => {
        el.classList.remove("is-open");
        if (hub) hub.setAttribute("aria-expanded", "false");
        el.dispatchEvent(new CustomEvent("tm:radial", { bubbles: true, detail: { action: btn.dataset.action || btn.textContent.trim() } }));
      });
    });

    if (hub) {
      hub.setAttribute("aria-expanded", "false");
      hub.addEventListener("click", () => {
        const open = el.classList.toggle("is-open");
        hub.setAttribute("aria-expanded", String(open));
      });
    }
  }

  /* ------------------------------------------------------------------------
     TM-43: Teleprinter Monospace Decode Text Scramble
     ------------------------------------------------------------------------ */
  const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-#/";

  function createScramble(el) {
    let rafTimer = null;
    function setText(target) {
      const finalStr = String(target);
      if (prefersReducedMotion()) {
        el.textContent = finalStr;
        return;
      }
      if (rafTimer) clearInterval(rafTimer);
      let frame = 0;
      const totalFrames = Math.max(8, finalStr.length + 4);
      rafTimer = setInterval(() => {
        frame += 1;
        const locked = Math.floor((frame / totalFrames) * finalStr.length);
        let out = "";
        for (let i = 0; i < finalStr.length; i += 1) {
          if (i < locked || finalStr[i] === " ") out += finalStr[i];
          else out += SCRAMBLE_GLYPHS[(i * 7 + frame * 3) % SCRAMBLE_GLYPHS.length];
        }
        el.textContent = out;
        if (frame >= totalFrames) {
          clearInterval(rafTimer);
          rafTimer = null;
          el.textContent = finalStr;
        }
      }, 28);
    }
    el._tmScramble = { set: setText };
    return el._tmScramble;
  }

  /* ------------------------------------------------------------------------
     TM-44: Dual-State SVG Line-Morph Action Button
     ------------------------------------------------------------------------ */
  function createIconMorph(el) {
    const label = el.querySelector(".tm-morph-label");
    const offLabel = el.dataset.tmOffLabel || "展開操作面板";
    const onLabel = el.dataset.tmOnLabel || "收合操作面板";

    function sync() {
      const pressed = el.getAttribute("aria-pressed") === "true";
      if (label) label.textContent = pressed ? onLabel : offLabel;
    }

    if (!el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", "false");
    el.addEventListener("click", () => {
      el.setAttribute("aria-pressed", String(el.getAttribute("aria-pressed") !== "true"));
      sync();
      el.dispatchEvent(new CustomEvent("tm:icon-morph", { bubbles: true, detail: { active: el.getAttribute("aria-pressed") === "true" } }));
    });
    sync();
  }

  /* ------------------------------------------------------------------------
     TM-45: Smart Edge-Mask Horizontal Scroll Strip
     ------------------------------------------------------------------------ */
  function createScrollFade(el) {
    const rail = el.querySelector(".tm-scroll-rail");
    const prevBtn = el.querySelector('[data-scroll="-1"]');
    const nextBtn = el.querySelector('[data-scroll="1"]');
    if (!rail) return null;

    function sync() {
      const hasLeft = rail.scrollLeft > 4;
      const hasRight = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4;
      el.classList.toggle("has-left", hasLeft);
      el.classList.toggle("has-right", hasRight);
      if (prevBtn) prevBtn.disabled = !hasLeft;
      if (nextBtn) nextBtn.disabled = !hasRight;
    }

    rail.addEventListener("scroll", sync, { passive: true });
    if (prevBtn) prevBtn.addEventListener("click", () => rail.scrollBy({ left: -140, behavior: prefersReducedMotion() ? "auto" : "smooth" }));
    if (nextBtn) nextBtn.addEventListener("click", () => rail.scrollBy({ left: 140, behavior: prefersReducedMotion() ? "auto" : "smooth" }));
    sync();
    setTimeout(sync, 60);
  }

  /* ------------------------------------------------------------------------
     TM-46: FLIP-Animated Sortable Data Ledger Table
     ------------------------------------------------------------------------ */
  function createSortTable(el) {
    const tbody = el.querySelector("tbody");
    const buttons = Array.from(el.querySelectorAll(".tm-sort-btn"));
    if (!tbody) return null;

    buttons.forEach((btn) => {
      let asc = true;
      btn.addEventListener("click", () => {
        const colIdx = Number(btn.dataset.col || 0);
        const numeric = btn.dataset.type === "num";
        const rows = Array.from(tbody.querySelectorAll("tr"));
        flipChildren(tbody, () => {
          rows.sort((a, b) => {
            const va = (a.children[colIdx] && a.children[colIdx].textContent.trim()) || "";
            const vb = (b.children[colIdx] && b.children[colIdx].textContent.trim()) || "";
            if (numeric) return (parseFloat(va) - parseFloat(vb)) * (asc ? 1 : -1);
            return va.localeCompare(vb, "zh-Hant") * (asc ? 1 : -1);
          });
          rows.forEach((r) => tbody.appendChild(r));
        });
        asc = !asc;
        btn.dataset.dir = asc ? "asc" : "desc";
      });
    });
  }

  /* ------------------------------------------------------------------------
     TM-47: Draggable & Edge-Resizable Schedule Bar
     ------------------------------------------------------------------------ */
  function createGanttScrub(el) {
    const track = el.querySelector(".tm-gantt-track");
    const bar = el.querySelector(".tm-gantt-bar");
    const label = el.querySelector(".tm-gantt-bar-label");
    const readout = el.querySelector(".tm-gantt-readout");
    const totalDays = Number(el.dataset.tmDays || 10);
    let start = Number(el.dataset.tmStart || 2);
    let end = Number(el.dataset.tmEnd || 6);
    let drag = null;

    function sync() {
      const leftPct = ((start - 1) / totalDays) * 100;
      const widthPct = ((end - start + 1) / totalDays) * 100;
      if (bar) {
        bar.style.left = leftPct.toFixed(2) + "%";
        bar.style.width = widthPct.toFixed(2) + "%";
      }
      const span = end - start + 1;
      if (label) label.textContent = "D" + start + "–D" + end + " (" + span + "天)";
      if (readout) readout.textContent = "第 " + start + " 天 ～ 第 " + end + " 天（共 " + span + " 天）";
      el.dispatchEvent(new CustomEvent("tm:schedule", { bubbles: true, detail: { start, end, days: span } }));
    }

    if (bar && track) {
      bar.addEventListener("pointerdown", (e) => {
        const edge = e.target.dataset && e.target.dataset.edge;
        drag = { mode: edge || "move", id: e.pointerId, x0: e.clientX, s0: start, e0: end };
        if (bar.setPointerCapture) bar.setPointerCapture(e.pointerId);
      });
      bar.addEventListener("pointermove", (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const dayPx = (track.clientWidth || 240) / totalDays;
        const delta = Math.round((e.clientX - drag.x0) / dayPx);
        if (drag.mode === "move") {
          const span = drag.e0 - drag.s0;
          const ns = Math.max(1, Math.min(totalDays - span, drag.s0 + delta));
          start = ns;
          end = ns + span;
        } else if (drag.mode === "left") {
          start = Math.max(1, Math.min(drag.e0, drag.s0 + delta));
        } else if (drag.mode === "right") {
          end = Math.min(totalDays, Math.max(drag.s0, drag.e0 + delta));
        }
        sync();
      });
      const finish = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
      bar.addEventListener("pointerup", finish);
      bar.addEventListener("pointercancel", finish);
    }
    sync();
  }

  /* ------------------------------------------------------------------------
     TM-48: Guided-Line Collapsible Equipment Tree
     ------------------------------------------------------------------------ */
  function createTreeView(el) {
    const nodes = Array.from(el.querySelectorAll(".tm-tree-node"));
    nodes.forEach((node) => {
      const btn = node.querySelector(":scope > .tm-tree-btn");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const open = node.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* ------------------------------------------------------------------------
     TM-49: Animated SVG Topology Signal-Flow Diagram
     ------------------------------------------------------------------------ */
  function createFlowBeam(el) {
    const nodes = Array.from(el.querySelectorAll(".tm-flow-node"));
    function sync() {
      const fault = nodes.some((n) => n.classList.contains("is-fault"));
      el.classList.toggle("is-halted", fault);
      el.dispatchEvent(new CustomEvent("tm:flow", { bubbles: true, detail: { halted: fault } }));
    }
    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        node.classList.toggle("is-fault");
        sync();
      });
    });
    sync();
    el._tmFlowBeam = {
      reset() { nodes.forEach((n) => n.classList.remove("is-fault")); sync(); },
    };
    return el._tmFlowBeam;
  }

  /* ------------------------------------------------------------------------
     TM-50: Dual-Ring Spring-Damped Circular KPI Gauge
     ------------------------------------------------------------------------ */
  function createRingGauge(el) {
    const fg = el.querySelector(".tm-ring-fg");
    const num = el.querySelector(".tm-ring-num");
    const lowAt = Number(el.dataset.tmLow || 60);
    const circ = 2 * Math.PI * 26;

    function apply(pct) {
      const clamped = Math.max(0, Math.min(100, pct));
      if (fg) {
        fg.style.strokeDasharray = circ.toFixed(1);
        fg.style.strokeDashoffset = (circ * (1 - clamped / 100)).toFixed(1);
      }
      if (num) num.textContent = Math.round(clamped) + "%";
      el.classList.toggle("is-low", clamped < lowAt);
    }

    const spring = createSpring({
      initial: Number(el.dataset.tmValue || 86),
      stiffness: 155,
      damping: 17,
      onUpdate: apply,
    });
    apply(spring.get());
    el._tmRingGauge = { set: (v) => spring.set(Math.max(0, Math.min(100, Number(v)))) };
    return el._tmRingGauge;
  }

  /* ------------------------------------------------------------------------
     TM-51: 28-Cell Interactive Shift/Calendar Anomaly Heatmap
     ------------------------------------------------------------------------ */
  function createHeatmap(el) {
    const grid = el.querySelector(".tm-hm-grid");
    const out = el.querySelector(".tm-hm-readout");
    const raw = (el.dataset.tmData || "0,1,0,2,1,0,0,1,3,2,1,0,0,1,0,2,4,2,1,0,0,1,1,2,3,1,0,0")
      .split(",")
      .map((s) => Number(s.trim()) || 0);

    if (grid) {
      grid.textContent = "";
      raw.forEach((lvl, idx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "tm-hm-cell";
        cell.dataset.lvl = String(Math.max(0, Math.min(4, lvl)));
        cell.setAttribute("aria-label", "第 " + (idx + 1) + " 天 異常 " + lvl + " 件");
        const report = () => {
          if (out) out.textContent = "D-" + String(idx + 1).padStart(2, "0") + " · 異常 " + lvl + " 件";
        };
        cell.addEventListener("mouseenter", report);
        cell.addEventListener("focus", report);
        cell.addEventListener("click", () => {
          grid.querySelectorAll(".tm-hm-cell").forEach((c) => c.classList.remove("is-selected"));
          cell.classList.add("is-selected");
          report();
          el.dispatchEvent(new CustomEvent("tm:heatmap", { bubbles: true, detail: { day: idx + 1, count: lvl } }));
        });
        grid.appendChild(cell);
      });
    }
  }

  /* ------------------------------------------------------------------------
     TM-52: Focus-Dimming Interactive GPU ScaleY Bar Chart
     ------------------------------------------------------------------------ */
  function createBarChart(el) {
    const barsHost = el.querySelector(".tm-bars");
    const out = el.querySelector(".tm-bar-readout");
    const cols = Array.from(el.querySelectorAll(".tm-bar-col"));

    function setValues(vals) {
      const maxVal = Math.max.apply(null, vals.concat([1]));
      cols.forEach((col, i) => {
        const v = Number(vals[i] !== undefined ? vals[i] : col.dataset.val || 50);
        col.dataset.val = String(v);
        const stick = col.querySelector(".tm-bar-stick");
        if (stick) stick.style.transform = "scaleY(" + Math.max(0.08, v / maxVal).toFixed(3) + ")";
      });
    }

    cols.forEach((col) => {
      const focus = () => {
        if (barsHost) barsHost.classList.add("has-focus");
        cols.forEach((c) => c.classList.toggle("is-focused", c === col));
        if (out) out.textContent = (col.dataset.label || "") + "：" + (col.dataset.val || 0) + (el.dataset.tmUnit || " kWh");
      };
      col.addEventListener("mouseenter", focus);
      col.addEventListener("click", focus);
    });
    if (barsHost) {
      barsHost.addEventListener("mouseleave", () => {
        barsHost.classList.remove("has-focus");
        cols.forEach((c) => c.classList.remove("is-focused"));
      });
    }

    setValues(cols.map((c) => Number(c.dataset.val || 50)));
    el._tmBarChart = { setValues };
    return el._tmBarChart;
  }

  /* ------------------------------------------------------------------------
     TM-53: Version/Permission Diff Ledger
     ------------------------------------------------------------------------ */
  function createDiffLedger(el) {
    el._tmDiffLedger = {
      setOnlyChanged(only) { el.classList.toggle("only-changed", Boolean(only)); },
      toggleOnlyChanged() { return el.classList.toggle("only-changed"); },
    };
    return el._tmDiffLedger;
  }

  /* ------------------------------------------------------------------------
     TM-54: Interactive Floorplan Coordinate Pin Board
     ------------------------------------------------------------------------ */
  function createPinMap(el) {
    const pins = Array.from(el.querySelectorAll(".tm-map-pin"));
    const titleOut = el.querySelector(".tm-map-title");
    const metaOut = el.querySelector(".tm-map-meta");

    function selectPin(pin) {
      pins.forEach((p) => p.classList.toggle("is-active", p === pin));
      if (titleOut) titleOut.textContent = pin.dataset.label || "";
      if (metaOut) metaOut.textContent = pin.dataset.meta || "";
      el.dispatchEvent(new CustomEvent("tm:pin-select", { bubbles: true, detail: { label: pin.dataset.label, meta: pin.dataset.meta } }));
    }

    pins.forEach((pin) => pin.addEventListener("click", () => selectPin(pin)));
    if (pins.length) selectPin(pins[0]);
  }

  /* ------------------------------------------------------------------------
     TM-55: Line-by-Line Selfcheck Diagnostic Terminal
     ------------------------------------------------------------------------ */
  function createTerminal(el) {
    const lines = Array.from(el.querySelectorAll(".tm-term-line"));
    let timers = [];

    function run() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
      lines.forEach((line) => line.classList.remove("is-shown"));
      lines.forEach((line, idx) => {
        if (prefersReducedMotion()) {
          line.classList.add("is-shown");
        } else {
          timers.push(setTimeout(() => line.classList.add("is-shown"), 110 + idx * 170));
        }
      });
    }

    run();
    el._tmTerminal = { run };
    return el._tmTerminal;
  }

  /* ------------------------------------------------------------------------
     TM-56: Click-to-Edit Inline Table/Note Cell
     ------------------------------------------------------------------------ */
  function createInlineEdit(el) {
    const input = el.querySelector(".tm-inline-input");
    if (!input) return null;
    let savedVal = input.value;
    let flashTimer = null;

    function commit() {
      savedVal = input.value.trim() || savedVal;
      input.value = savedVal;
      el.classList.add("is-saved");
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => el.classList.remove("is-saved"), 1100);
      el.dispatchEvent(new CustomEvent("tm:inline-save", { bubbles: true, detail: { value: savedVal } }));
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); input.blur(); commit(); }
      else if (e.key === "Escape") { input.value = savedVal; input.blur(); }
    });
    input.addEventListener("blur", () => { if (input.value.trim() !== savedVal) commit(); });
  }

  /* ------------------------------------------------------------------------
     TM-57: 6-Cell Auto-Advance Segmented Code Input
     ------------------------------------------------------------------------ */
  function createOtpCells(el) {
    const boxes = Array.from(el.querySelectorAll(".tm-otp-box"));

    function checkComplete() {
      const code = boxes.map((b) => b.value).join("");
      const done = code.length === boxes.length;
      el.classList.toggle("is-complete", done);
      el.dispatchEvent(new CustomEvent("tm:otp", { bubbles: true, detail: { code, complete: done } }));
    }

    boxes.forEach((box, idx) => {
      box.addEventListener("input", () => {
        box.value = box.value.replace(/[^0-9A-Za-z]/g, "").slice(-1).toUpperCase();
        if (box.value && boxes[idx + 1]) boxes[idx + 1].focus();
        checkComplete();
      });
      box.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !box.value && boxes[idx - 1]) boxes[idx - 1].focus();
      });
      box.addEventListener("paste", (e) => {
        const text = (e.clipboardData && e.clipboardData.getData("text") || "").replace(/[^0-9A-Za-z]/g, "").toUpperCase();
        if (!text) return;
        e.preventDefault();
        boxes.forEach((b, i) => { b.value = text[i] || ""; });
        checkComplete();
      });
    });

    el._tmOtp = { clear() { boxes.forEach((b) => { b.value = ""; }); checkComplete(); if (boxes[0]) boxes[0].focus(); } };
    return el._tmOtp;
  }

  /* ------------------------------------------------------------------------
     TM-58: Precision SLA Countdown Timer
     ------------------------------------------------------------------------ */
  function createCountdown(el) {
    const totalSec = Number(el.dataset.tmSeconds || 90);
    const timeNode = el.querySelector(".tm-cd-time");
    const fill = el.querySelector(".tm-cd-fill");
    let remain = totalSec;
    let timer = null;

    function paint() {
      const mm = String(Math.floor(remain / 60)).padStart(2, "0");
      const ss = String(remain % 60).padStart(2, "0");
      if (timeNode) timeNode.textContent = mm + ":" + ss;
      if (fill) fill.style.transform = "scaleX(" + Math.max(0, remain / (totalSec || 1)).toFixed(3) + ")";
      el.classList.toggle("is-urgent", remain <= totalSec * 0.25);
    }

    function start() {
      if (timer) return;
      timer = setInterval(() => {
        if (remain > 0) { remain -= 1; paint(); }
        else stop();
      }, 1000);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function reset() { stop(); remain = totalSec; paint(); }

    paint();
    el._tmCountdown = { start, stop, reset, toggle: () => (timer ? stop() : start()) };
    return el._tmCountdown;
  }

  /* ------------------------------------------------------------------------
     TM-59: Optimistic Delete Undo Bar with Timer Rail
     ------------------------------------------------------------------------ */
  function createUndoBar(el) {
    const duration = Number(el.dataset.tmUndoMs || 4000);
    const msgNode = el.querySelector(".tm-undo-msg");
    const undoBtn = el.querySelector(".tm-undo-btn");
    el.style.setProperty("--tm-undo-ms", duration + "ms");
    let timer = null;

    function trigger(label) {
      clearTimeout(timer);
      el.classList.remove("is-active", "is-idle");
      if (msgNode) msgNode.textContent = label || "已封存 1 筆工單（4 秒內可復原）";
      void el.offsetWidth;
      el.classList.add("is-active");
      timer = setTimeout(() => {
        el.classList.remove("is-active");
        el.classList.add("is-idle");
        if (msgNode) msgNode.textContent = "已確認寫入封存";
        el.dispatchEvent(new CustomEvent("tm:undo-commit", { bubbles: true }));
      }, duration);
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        clearTimeout(timer);
        el.classList.remove("is-active");
        el.classList.add("is-idle");
        if (msgNode) msgNode.textContent = "✓ 已復原先前操作";
        el.dispatchEvent(new CustomEvent("tm:undo-revert", { bubbles: true }));
      });
    }

    el._tmUndoBar = { trigger };
    return el._tmUndoBar;
  }

  /* ------------------------------------------------------------------------
     TM-60: Pause-on-Hover Control-Room Telemetry Marquee
     ------------------------------------------------------------------------ */
  function createTickerStrip(el) {
    el._tmTickerStrip = {
      toggle() { return el.classList.toggle("is-paused"); },
    };
    return el._tmTickerStrip;
  }

  /* ------------------------------------------------------------------------
     TM-61: Stacked Physical Work-Order Card Deck
     ------------------------------------------------------------------------ */
  function createCardDeck(el) {
    if (el._tmCardDeck) return el._tmCardDeck;
    const cards = Array.from(el.querySelectorAll(".tm-deck-card"));
    if (!cards.length) return null;
    let order = cards.map((_, i) => i);
    let busy = false;

    function layout() {
      order.forEach((cardIdx, pos) => {
        const card = cards[cardIdx];
        card.setAttribute("data-pos", String(Math.min(pos, 2)));
        card.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
      });
    }

    function next() {
      if (busy || cards.length < 2) return;
      const front = cards[order[0]];
      if (prefersReducedMotion()) {
        order.push(order.shift());
        layout();
      } else {
        busy = true;
        front.classList.add("is-flicking");
        setTimeout(() => {
          front.classList.remove("is-flicking");
          order.push(order.shift());
          layout();
          busy = false;
        }, 175);
      }
      const nextCard = cards[order[1] !== undefined ? order[1] : order[0]];
      el.dispatchEvent(new CustomEvent("tm:deck", {
        bubbles: true,
        detail: { index: order[0], title: (nextCard.querySelector(".tm-deck-title") || nextCard).textContent.trim() },
      }));
    }

    function prev() {
      if (busy || cards.length < 2) return;
      order.unshift(order.pop());
      layout();
      const topCard = cards[order[0]];
      el.dispatchEvent(new CustomEvent("tm:deck", {
        bubbles: true,
        detail: { index: order[0], title: (topCard.querySelector(".tm-deck-title") || topCard).textContent.trim() },
      }));
    }

    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.addEventListener("click", next);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    });

    layout();
    el._tmCardDeck = { next, prev };
    return el._tmCardDeck;
  }

  /* ------------------------------------------------------------------------
     TM-62: Precision 2.4x Optical Loupe Magnifier Viewport
     ------------------------------------------------------------------------ */
  function createLoupeZoom(el) {
    if (el._tmLoupeZoom) return el._tmLoupeZoom;
    const zoom = Number(el.dataset.tmZoom || 2.4);
    const base = el.querySelector(".tm-loupe-base");
    if (!base) return null;

    let lens = el.querySelector(".tm-loupe-lens");
    if (!lens) {
      lens = document.createElement("div");
      lens.className = "tm-loupe-lens";
      lens.setAttribute("aria-hidden", "true");
      const clone = base.cloneNode(true);
      clone.classList.remove("tm-loupe-base");
      clone.classList.add("tm-loupe-magnified");
      const cross = document.createElement("div");
      cross.className = "tm-loupe-crosshair";
      lens.appendChild(clone);
      lens.appendChild(cross);
      el.appendChild(lens);
    }
    const mag = lens.querySelector(".tm-loupe-magnified");
    const hud = el.querySelector(".tm-loupe-hud");
    let locked = false;
    const presets = [[0.24, 0.42], [0.54, 0.56], [0.78, 0.34]];
    let presetIdx = 0;

    function place(rx, ry) {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = Math.max(0, Math.min(1, rx));
      const cy = Math.max(0, Math.min(1, ry));
      const px = cx * rect.width;
      const py = cy * rect.height;
      lens.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(1)`;
      if (mag) {
        mag.style.width = `${rect.width}px`;
        mag.style.height = `${rect.height}px`;
        const lensHalf = lens.offsetWidth / 2 || 39;
        const tx = lensHalf - px * zoom;
        const ty = lensHalf - py * zoom;
        mag.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${zoom})`;
      }
      if (hud) {
        hud.textContent = `${zoom.toFixed(1)}x · X:${Math.round(cx * 100)} Y:${Math.round(cy * 100)}${locked ? " [LOCK]" : ""}`;
      }
      el.dispatchEvent(new CustomEvent("tm:loupe", {
        bubbles: true,
        detail: { x: Math.round(cx * 100), y: Math.round(cy * 100), locked },
      }));
    }

    el.setAttribute("tabindex", "0");
    el.addEventListener("pointerenter", (e) => {
      if (locked) return;
      el.classList.add("is-active");
      const rect = el.getBoundingClientRect();
      place((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    });
    el.addEventListener("pointermove", (e) => {
      if (locked) return;
      el.classList.add("is-active");
      const rect = el.getBoundingClientRect();
      place((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    });
    el.addEventListener("pointerleave", () => {
      if (!locked) el.classList.remove("is-active");
    });
    el.addEventListener("click", (e) => {
      locked = !locked;
      const rect = el.getBoundingClientRect();
      if (locked) {
        el.classList.add("is-active");
        place((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
      } else {
        el.classList.remove("is-active");
        if (hud) hud.textContent = `${zoom.toFixed(1)}x · 移入檢視`;
      }
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        locked = true;
        el.classList.add("is-active");
        const pt = presets[presetIdx % presets.length];
        presetIdx += 1;
        place(pt[0], pt[1]);
      } else if (e.key === "Escape") {
        locked = false;
        el.classList.remove("is-active");
      }
    });

    el._tmLoupeZoom = {
      focus(xPct, yPct) {
        locked = true;
        el.classList.add("is-active");
        place(xPct / 100, yPct / 100);
      },
    };
    return el._tmLoupeZoom;
  }

  /* ------------------------------------------------------------------------
     TM-63: Line-Numbered SQL / Config Box with Line Pin & LED Copy
     ------------------------------------------------------------------------ */
  function createCodeBlock(el) {
    if (el._tmCodeBlock) return el._tmCodeBlock;
    const copyBtn = el.querySelector(".tm-code-copy");
    const lines = Array.from(el.querySelectorAll(".tm-code-line"));
    let copyTimer = null;

    function pinLine(idx) {
      lines.forEach((line, i) => {
        const active = i === idx ? !line.classList.contains("is-pinned") : false;
        line.classList.toggle("is-pinned", active);
        line.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    lines.forEach((line, idx) => {
      line.setAttribute("aria-pressed", line.classList.contains("is-pinned") ? "true" : "false");
      line.addEventListener("click", () => pinLine(idx));
    });

    function copy() {
      const code = lines.map((l) => (l.querySelector(".tm-code-txt") || l).textContent).join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      if (copyBtn) {
        const lbl = copyBtn.querySelector(".tm-code-copy-lbl");
        copyBtn.classList.add("is-copied");
        if (lbl) lbl.textContent = "已複製";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (lbl) lbl.textContent = "複製";
        }, 1500);
      }
      el.dispatchEvent(new CustomEvent("tm:code-copy", { bubbles: true, detail: { length: code.length } }));
    }

    if (copyBtn) copyBtn.addEventListener("click", copy);
    el._tmCodeBlock = { copy, pinLine };
    return el._tmCodeBlock;
  }

  /* ------------------------------------------------------------------------
     TM-64: Compact 3-Lane FLIP-Animated Workflow Transfer Board
     ------------------------------------------------------------------------ */
  function createKanbanMini(el) {
    if (el._tmKanbanMini) return el._tmKanbanMini;
    const cols = Array.from(el.querySelectorAll(".tm-kb-col"));

    function syncCounts() {
      cols.forEach((col, colIdx) => {
        const list = col.querySelector(".tm-kb-list");
        const cards = list ? Array.from(list.querySelectorAll(".tm-kb-card")) : [];
        const badge = col.querySelector(".tm-kb-count");
        if (badge) badge.textContent = String(cards.length);
        cards.forEach((card) => {
          const left = card.querySelector("[data-dir='-1']");
          const right = card.querySelector("[data-dir='1']");
          if (left) left.disabled = colIdx === 0;
          if (right) right.disabled = colIdx === cols.length - 1;
        });
      });
    }

    function move(card, dir) {
      const curCol = card.closest(".tm-kb-col");
      const curIdx = cols.indexOf(curCol);
      const nextIdx = curIdx + dir;
      if (nextIdx < 0 || nextIdx >= cols.length) return;
      const targetList = cols[nextIdx].querySelector(".tm-kb-list");
      if (!targetList) return;

      const before = card.getBoundingClientRect();
      targetList.appendChild(card);
      syncCounts();

      if (!prefersReducedMotion()) {
        const after = card.getBoundingClientRect();
        const dx = before.left - after.left;
        const dy = before.top - after.top;
        card.style.transition = "none";
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        card.getBoundingClientRect();
        card.style.transition = "transform 240ms cubic-bezier(0.23, 1, 0.32, 1)";
        card.style.transform = "translate3d(0, 0, 0)";
        setTimeout(() => { card.style.transition = ""; card.style.transform = ""; }, 260);
      }
      el.dispatchEvent(new CustomEvent("tm:kanban", {
        bubbles: true,
        detail: { id: card.dataset.cardId || card.textContent.trim(), lane: cols[nextIdx].dataset.lane || String(nextIdx) },
      }));
    }

    el.addEventListener("click", (e) => {
      const btn = e.target.closest(".tm-kb-move");
      if (!btn) return;
      const card = btn.closest(".tm-kb-card");
      if (card) move(card, Number(btn.dataset.dir || 0));
    });

    syncCounts();
    el._tmKanbanMini = { move };
    return el._tmKanbanMini;
  }

  /* ------------------------------------------------------------------------
     TM-65: Mechanical 14-Day Range Picker Calendar Grid
     ------------------------------------------------------------------------ */
  function createMiniCal(el) {
    if (el._tmMiniCal) return el._tmMiniCal;
    const days = Array.from(el.querySelectorAll(".tm-cal-day"));
    const readout = el.querySelector(".tm-cal-readout");
    let start = Number(el.dataset.tmStart || 3);
    let end = Number(el.dataset.tmEnd || 7);
    let pickingEnd = false;

    function render() {
      const lo = Math.min(start, end);
      const hi = Math.max(start, end);
      days.forEach((btn, i) => {
        const d = Number(btn.dataset.day || i + 1);
        const isEdge = d === lo || d === hi;
        const inRange = d >= lo && d <= hi;
        btn.classList.toggle("is-edge", isEdge);
        btn.classList.toggle("is-in-range", inRange && !isEdge);
        btn.setAttribute("aria-pressed", inRange ? "true" : "false");
      });
      const count = hi - lo + 1;
      if (readout) {
        const prefix = el.dataset.tmMonth || "12/";
        readout.textContent = `${prefix}${String(lo).padStart(2, "0")}–${prefix}${String(hi).padStart(2, "0")} (${count}天)`;
      }
      el.dispatchEvent(new CustomEvent("tm:cal-range", {
        bubbles: true,
        detail: { start: lo, end: hi, days: count },
      }));
    }

    days.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        const d = Number(btn.dataset.day || i + 1);
        if (!pickingEnd) {
          start = d;
          end = d;
          pickingEnd = true;
        } else {
          end = d;
          pickingEnd = false;
        }
        render();
      });
    });

    render();
    el._tmMiniCal = {
      setRange(a, b) { start = a; end = b; pickingEnd = false; render(); },
    };
    return el._tmMiniCal;
  }

  /* ------------------------------------------------------------------------
     TM-66: Live 3D Mechanical Keycap Shortcut HUD
     ------------------------------------------------------------------------ */
  function createKbdHud(el) {
    if (el._tmKbdHud) return el._tmKbdHud;
    const caps = Array.from(el.querySelectorAll(".tm-kbd-cap"));
    const readout = el.querySelector(".tm-kbd-readout");
    const timers = new Map();

    function trigger(key) {
      const norm = String(key || "").toUpperCase();
      const cap = caps.find((c) => String(c.dataset.key || "").toUpperCase() === norm);
      if (!cap) return false;
      cap.classList.add("is-pressed");
      clearTimeout(timers.get(cap));
      timers.set(cap, setTimeout(() => cap.classList.remove("is-pressed"), 220));
      const action = cap.dataset.action || norm;
      if (readout) readout.textContent = `[${norm}] ${action}`;
      el.dispatchEvent(new CustomEvent("tm:kbd", { bubbles: true, detail: { key: norm, action } }));
      return true;
    }

    caps.forEach((cap) => {
      cap.addEventListener("click", () => trigger(cap.dataset.key));
    });

    if (el.dataset.tmGlobal !== "false") {
      document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const k = e.key === "Escape" ? "ESC" : e.key.toUpperCase();
        trigger(k);
      });
    }

    el._tmKbdHud = { trigger };
    return el._tmKbdHud;
  }

  /* ------------------------------------------------------------------------
     TM-67: Staggered Per-Character Vertical Slot-Roll Button
     ------------------------------------------------------------------------ */
  function createLetterSwap(el) {
    if (el._tmLetterSwap) return el._tmLetterSwap;
    const raw = (el.dataset.tmLabel || el.textContent || "").trim();
    const track = document.createElement("span");
    track.className = "tm-ls-track";
    track.setAttribute("aria-hidden", "true");
    Array.from(raw).forEach((ch, idx) => {
      const cell = document.createElement("span");
      cell.className = "tm-ls-char";
      cell.style.setProperty("--tm-d", `${idx * 22}ms`);
      const top = document.createElement("span");
      top.className = "tm-ls-top";
      top.textContent = ch === " " ? "\u00A0" : ch;
      const bot = document.createElement("span");
      bot.className = "tm-ls-bot";
      bot.textContent = ch === " " ? "\u00A0" : ch;
      cell.appendChild(top);
      cell.appendChild(bot);
      track.appendChild(cell);
    });
    el.setAttribute("aria-label", raw);
    el.textContent = "";
    el.appendChild(track);

    let timer = null;
    function pulse() {
      el.classList.add("is-swapped");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("is-swapped"), 420);
    }

    el.addEventListener("click", pulse);
    el._tmLetterSwap = { pulse };
    return el._tmLetterSwap;
  }

  /* ------------------------------------------------------------------------
     TM-68: Direction-Aware Comes-In-Goes-Out Hairline Link Bar
     ------------------------------------------------------------------------ */
  function createUnderlineSweep(el) {
    if (el._tmUnderlineSweep) return el._tmUnderlineSweep;
    const links = Array.from(el.querySelectorAll(".tm-ul-link"));

    function setActive(idx) {
      links.forEach((link, i) => {
        link.setAttribute("aria-current", i === idx ? "true" : "false");
      });
      if (links[idx]) {
        el.dispatchEvent(new CustomEvent("tm:link", {
          bubbles: true,
          detail: { index: idx, label: links[idx].textContent.trim() },
        }));
      }
    }

    links.forEach((link, idx) => {
      link.addEventListener("click", () => setActive(idx));
    });

    el._tmUnderlineSweep = { setActive };
    return el._tmUnderlineSweep;
  }

  /* ------------------------------------------------------------------------
     TM-69: 8-Glaze WCAG-Safe Industrial Color Swatch Selector
     ------------------------------------------------------------------------ */
  function createSwatchBar(el) {
    if (el._tmSwatchBar) return el._tmSwatchBar;
    const btns = Array.from(el.querySelectorAll(".tm-swatch-btn"));
    const readout = el.querySelector(".tm-swatch-label");
    const chip = el.querySelector(".tm-swatch-chip");

    function select(hex) {
      const target = btns.find((b) => (b.dataset.hex || "").toLowerCase() === String(hex || "").toLowerCase()) || btns[0];
      if (!target) return;
      btns.forEach((b) => b.setAttribute("aria-pressed", b === target ? "true" : "false"));
      const code = target.dataset.hex || "#1b4d89";
      const name = target.dataset.name || code;
      if (chip) chip.style.backgroundColor = code;
      if (readout) readout.textContent = `${name} · ${code.toUpperCase()}`;
      el.dispatchEvent(new CustomEvent("tm:swatch", { bubbles: true, detail: { hex: code, name } }));
    }

    btns.forEach((btn) => {
      if (btn.dataset.hex) btn.style.backgroundColor = btn.dataset.hex;
      btn.addEventListener("click", () => select(btn.dataset.hex));
    });

    const initial = btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[0];
    if (initial) select(initial.dataset.hex);
    el._tmSwatchBar = { select };
    return el._tmSwatchBar;
  }

  /* ------------------------------------------------------------------------
     TM-70: 16-Band GPU ScaleY Vibration / Audio Spectrum Monitor
     ------------------------------------------------------------------------ */
  function createWaveform(el) {
    if (el._tmWaveform) return el._tmWaveform;
    const screen = el.querySelector(".tm-wf-screen");
    const peakNode = el.querySelector(".tm-wf-peak");
    if (!screen) return null;
    const count = 16;
    if (!screen.children.length) {
      for (let i = 0; i < count; i += 1) {
        const bar = document.createElement("span");
        bar.className = "tm-wf-bar";
        screen.appendChild(bar);
      }
    }
    const bars = Array.from(screen.querySelectorAll(".tm-wf-bar"));
    let running = !prefersReducedMotion();
    let alertMode = false;
    let phase = 0;
    let rafId = null;

    function drawFrame(t) {
      let maxVal = 0;
      bars.forEach((bar, i) => {
        const base = alertMode ? 0.42 : 0.24;
        const amp = alertMode ? 0.54 : 0.42;
        const wave = Math.abs(Math.sin(t * (alertMode ? 0.0065 : 0.0032) + i * 0.55) * Math.cos(t * 0.0019 - i * 0.31));
        const v = Math.max(0.1, Math.min(0.98, base + wave * amp));
        if (v > maxVal) maxVal = v;
        bar.style.transform = `scaleY(${v.toFixed(3)})`;
      });
      if (peakNode) {
        const rms = (maxVal * (alertMode ? 9.4 : 4.2)).toFixed(1);
        peakNode.textContent = `${rms} mm/s · ${running ? (alertMode ? "共振告警" : "監測中") : "已凍結"}`;
      }
    }

    function loop(ts) {
      if (!running) return;
      phase = ts;
      drawFrame(phase);
      rafId = requestAnimationFrame(loop);
    }

    function toggle() {
      running = !running;
      if (running && !prefersReducedMotion()) {
        rafId = requestAnimationFrame(loop);
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        drawFrame(phase || 1200);
      }
      el.dispatchEvent(new CustomEvent("tm:waveform", { bubbles: true, detail: { running, alert: alertMode } }));
      return running;
    }

    function setAlert(flag) {
      alertMode = Boolean(flag);
      el.classList.toggle("is-alert", alertMode);
      drawFrame(phase || 1200);
    }

    drawFrame(1200);
    if (running) rafId = requestAnimationFrame(loop);
    el._tmWaveform = { toggle, setAlert };
    return el._tmWaveform;
  }

  /* ------------------------------------------------------------------------
     TM-71: Dual-Bin Inventory / Quota Transfer Card
     ------------------------------------------------------------------------ */
  function createCurrencyFlow(el) {
    if (el._tmCurrencyFlow) return el._tmCurrencyFlow;
    const fromValEl = el.querySelector("[data-cf-from]");
    const toValEl = el.querySelector("[data-cf-to]");
    const amtEl = el.querySelector("[data-cf-amt]");
    const unit = el.dataset.tmUnit || " 組";
    let fromVal = Number(el.dataset.tmFrom || 120);
    let toVal = Number(el.dataset.tmTo || 35);
    let step = Number(el.dataset.tmStep || 15);
    let sendingTimer = null;

    function sync() {
      if (fromValEl) fromValEl.textContent = `${fromVal}${unit}`;
      if (toValEl) toValEl.textContent = `${toVal}${unit}`;
      if (amtEl) amtEl.textContent = `撥補量：${step}${unit}`;
    }

    function transfer() {
      if (fromVal < step) return false;
      fromVal -= step;
      toVal += step;
      el.classList.remove("is-sending");
      void el.offsetWidth;
      el.classList.add("is-sending");
      clearTimeout(sendingTimer);
      sendingTimer = setTimeout(() => el.classList.remove("is-sending"), 380);
      sync();
      el.dispatchEvent(new CustomEvent("tm:transfer", {
        bubbles: true,
        detail: { from: fromVal, to: toVal, amount: step },
      }));
      return true;
    }

    function swap() {
      const tmp = fromVal;
      fromVal = toVal;
      toVal = tmp;
      sync();
      el.dispatchEvent(new CustomEvent("tm:transfer", {
        bubbles: true,
        detail: { from: fromVal, to: toVal, amount: 0, swapped: true },
      }));
    }

    sync();
    el._tmCurrencyFlow = { transfer, swap };
    return el._tmCurrencyFlow;
  }

  /* ------------------------------------------------------------------------
     TM-72: Fan-Out Overlapping Monospace Operator Nameplate Stack
     ------------------------------------------------------------------------ */
  function createAvatarPile(el) {
    if (el._tmAvatarPile) return el._tmAvatarPile;
    const badges = Array.from(el.querySelectorAll(".tm-ap-badge"));
    const readout = el.querySelector(".tm-ap-readout");

    function select(idx) {
      const target = badges[idx];
      if (!target) return;
      badges.forEach((b, i) => b.setAttribute("aria-pressed", i === idx ? "true" : "false"));
      el.classList.add("is-fanned");
      const code = target.textContent.trim();
      const name = target.dataset.name || code;
      const role = target.dataset.role || "";
      if (readout) readout.textContent = `${code} · ${name}${role ? " — " + role : ""}`;
      el.dispatchEvent(new CustomEvent("tm:operator", {
        bubbles: true,
        detail: { code, name, role },
      }));
    }

    badges.forEach((badge, idx) => {
      badge.addEventListener("click", () => select(idx));
    });

    if (badges.length) select(0);
    el._tmAvatarPile = { select };
    return el._tmAvatarPile;
  }

  /* ------------------------------------------------------------------------
     TM-73: 3D Tilt-Open Archive Folder
     ------------------------------------------------------------------------ */
  function createFolderPeek(el) {
    if (el._tmFolderPeek) return el._tmFolderPeek;
    let open = el.classList.contains("is-open");

    function setOpen(next) {
      open = Boolean(next);
      el.classList.toggle("is-open", open);
      el.setAttribute("aria-expanded", open ? "true" : "false");
      el.dispatchEvent(new CustomEvent("tm:folder", { bubbles: true, detail: { open } }));
    }

    el.setAttribute("aria-expanded", open ? "true" : "false");
    el.addEventListener("click", () => setOpen(!open));
    el._tmFolderPeek = { setOpen, toggle: () => setOpen(!open) };
    return el._tmFolderPeek;
  }

  /* ------------------------------------------------------------------------
     TM-74: FLIP-Animated Pin-to-Top Priority List
     ------------------------------------------------------------------------ */
  function createPinList(el) {
    if (el._tmPinList) return el._tmPinList;

    function togglePin(item) {
      const items = Array.from(el.querySelectorAll(".tm-pl-item"));
      const before = new Map(items.map((node) => [node, node.getBoundingClientRect().top]));
      const pinned = !item.classList.contains("is-pinned");
      item.classList.toggle("is-pinned", pinned);
      const btn = item.querySelector(".tm-pl-btn");
      if (btn) {
        btn.setAttribute("aria-pressed", pinned ? "true" : "false");
        btn.textContent = pinned ? "已釘選" : "釘選";
      }
      const pinnedNodes = items.filter((n) => n.classList.contains("is-pinned"));
      const unpinnedNodes = items.filter((n) => !n.classList.contains("is-pinned"));
      pinnedNodes.concat(unpinnedNodes).forEach((node) => el.appendChild(node));

      if (!prefersReducedMotion()) {
        items.forEach((node) => {
          const dy = before.get(node) - node.getBoundingClientRect().top;
          if (!dy) return;
          node.style.transition = "none";
          node.style.transform = `translateY(${dy}px)`;
          node.getBoundingClientRect();
          node.style.transition = "transform 240ms cubic-bezier(0.23, 1, 0.32, 1)";
          node.style.transform = "translateY(0)";
          setTimeout(() => { node.style.transition = ""; node.style.transform = ""; }, 260);
        });
      }
      el.dispatchEvent(new CustomEvent("tm:pin-list", {
        bubbles: true,
        detail: { label: item.dataset.label || item.textContent.trim(), pinned },
      }));
    }

    el.addEventListener("click", (e) => {
      const btn = e.target.closest(".tm-pl-btn");
      if (!btn) return;
      const item = btn.closest(".tm-pl-item");
      if (item) togglePin(item);
    });

    el._tmPinList = { togglePin };
    return el._tmPinList;
  }

  /* ------------------------------------------------------------------------
     TM-75: Camera EV Compensation Sliding Vernier Ruler
     ------------------------------------------------------------------------ */
  function createExposureRuler(el) {
    if (el._tmExposureRuler) return el._tmExposureRuler;
    const win = el.querySelector(".tm-ev-window");
    const scale = el.querySelector(".tm-ev-scale");
    const valEl = el.querySelector(".tm-ev-val");
    if (!win || !scale) return null;

    const min = Number(el.dataset.tmMin || -2);
    const max = Number(el.dataset.tmMax || 2);
    const step = Number(el.dataset.tmStep || 0.2);
    const unit = el.dataset.tmUnit || " EV";
    let val = Number(el.dataset.tmValue || 0);

    if (!scale.children.length) {
      for (let i = 0; i <= 20; i += 1) {
        const tick = document.createElement("span");
        tick.className = i % 5 === 0 ? "tm-ev-tick is-major" : "tm-ev-tick";
        scale.appendChild(tick);
      }
    }

    function render() {
      const clamped = Math.max(min, Math.min(max, Math.round(val / step) * step));
      val = Number(clamped.toFixed(2));
      const ratio = (val - (min + max) / 2) / ((max - min) / 2 || 1);
      const offsetPx = -ratio * 96;
      scale.style.transform = `translateX(calc(-50% + ${offsetPx.toFixed(1)}px))`;
      if (valEl) {
        valEl.textContent = `${val > 0 ? "+" : ""}${val.toFixed(1)}${unit}`;
      }
      el.dispatchEvent(new CustomEvent("tm:ev", { bubbles: true, detail: { value: val } }));
    }

    let dragging = false;
    let startX = 0;
    let startVal = 0;

    win.setAttribute("tabindex", "0");
    win.setAttribute("role", "slider");
    win.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startVal = val;
      win.setPointerCapture(e.pointerId);
    });
    win.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      val = startVal - (dx / 48);
      render();
    });
    win.addEventListener("pointerup", () => { dragging = false; });
    win.addEventListener("pointercancel", () => { dragging = false; });
    win.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); val += step; render(); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); val -= step; render(); }
      else if (e.key === "0") { val = 0; render(); }
    });

    render();
    el._tmExposureRuler = { set(v) { val = Number(v); render(); } };
    return el._tmExposureRuler;
  }

  /* ------------------------------------------------------------------------
     TM-76: Shared GPU Fluid Hover-Highlight Navigation Rail
     ------------------------------------------------------------------------ */
  function createHoverRail(el) {
    if (el._tmHoverRail) return el._tmHoverRail;
    const items = Array.from(el.querySelectorAll(".tm-hr-item"));
    let pill = el.querySelector(".tm-hr-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "tm-hr-pill";
      pill.setAttribute("aria-hidden", "true");
      el.insertBefore(pill, el.firstChild);
    }

    let active = items.find((i) => i.getAttribute("aria-current") === "true") || items[0];

    function moveTo(target) {
      if (!target) return;
      const left = target.offsetLeft;
      const width = target.offsetWidth;
      pill.style.width = `${width}px`;
      pill.style.transform = `translateX(${left}px)`;
    }

    items.forEach((item) => {
      item.addEventListener("pointerenter", () => moveTo(item));
      item.addEventListener("focus", () => moveTo(item));
      item.addEventListener("click", () => {
        active = item;
        items.forEach((n) => n.setAttribute("aria-current", n === item ? "true" : "false"));
        moveTo(active);
        el.dispatchEvent(new CustomEvent("tm:hover-rail", {
          bubbles: true,
          detail: { label: item.textContent.trim() },
        }));
      });
    });

    el.addEventListener("pointerleave", () => moveTo(active));
    requestAnimationFrame(() => moveTo(active));
    el._tmHoverRail = { select(idx) { if (items[idx]) items[idx].click(); } };
    return el._tmHoverRail;
  }

  /* ------------------------------------------------------------------------
     TM-77: Mechanical Maintenance Duration Preset Selector
     ------------------------------------------------------------------------ */
  function createDurationDial(el) {
    if (el._tmDurationDial) return el._tmDurationDial;
    const btns = Array.from(el.querySelectorAll(".tm-dur-btn"));
    const readout = el.querySelector(".tm-dur-val");
    const endEl = el.querySelector(".tm-dur-end");

    function select(mins) {
      const target = btns.find((b) => Number(b.dataset.min) === Number(mins)) || btns[0];
      if (!target) return;
      const m = Number(target.dataset.min || 15);
      btns.forEach((b) => b.setAttribute("aria-pressed", b === target ? "true" : "false"));
      if (readout) readout.textContent = `時長：${target.textContent.trim()}`;
      if (endEl) {
        const base = new Date();
        base.setMinutes(base.getMinutes() + m);
        const hh = String(base.getHours()).padStart(2, "0");
        const mm = String(base.getMinutes()).padStart(2, "0");
        endEl.textContent = `預計復歸 ${hh}:${mm}`;
      }
      el.dispatchEvent(new CustomEvent("tm:duration", { bubbles: true, detail: { minutes: m } }));
    }

    btns.forEach((btn) => btn.addEventListener("click", () => select(btn.dataset.min)));
    const initBtn = btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[1] || btns[0];
    if (initBtn) select(initBtn.dataset.min);

    el._tmDurationDial = { select };
    return el._tmDurationDial;
  }

  /* ------------------------------------------------------------------------
     TM-78: Spring-Damped Over-Drag Elastic Range Slider
     ------------------------------------------------------------------------ */
  function createElasticSlider(el) {
    if (el._tmElasticSlider) return el._tmElasticSlider;
    const track = el.querySelector(".tm-es-track");
    const fill = el.querySelector(".tm-es-fill");
    const thumb = el.querySelector(".tm-es-thumb");
    const valNode = el.querySelector(".tm-es-val");
    if (!track) return null;

    const unit = el.dataset.tmUnit || "%";
    let pct = Number(el.dataset.tmValue || 62);
    let dragging = false;

    const stretchSpring = createSpring({
      initial: 0,
      stiffness: 240,
      damping: 16,
      onUpdate: (ox) => {
        const sx = 1 + Math.min(0.08, Math.abs(ox) * 0.0025);
        track.style.transform = `translateX(${(ox * 0.16).toFixed(1)}px) scaleX(${sx.toFixed(4)})`;
      },
    });

    function paint() {
      const clamped = Math.max(0, Math.min(100, Math.round(pct)));
      pct = clamped;
      if (fill) fill.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
      if (thumb) thumb.style.left = `${pct}%`;
      if (valNode) valNode.textContent = `${pct}${unit}`;
      el.dispatchEvent(new CustomEvent("tm:elastic", { bubbles: true, detail: { value: pct } }));
    }

    function updateFromClientX(clientX) {
      const rect = track.getBoundingClientRect();
      if (!rect.width) return;
      const raw = (clientX - rect.left) / rect.width;
      if (raw < 0) {
        pct = 0;
        stretchSpring.set(Math.max(-32, raw * rect.width * 0.35));
      } else if (raw > 1) {
        pct = 100;
        stretchSpring.set(Math.min(32, (raw - 1) * rect.width * 0.35));
      } else {
        pct = raw * 100;
        stretchSpring.set(0);
      }
      paint();
    }

    track.setAttribute("tabindex", "0");
    track.setAttribute("role", "slider");
    track.addEventListener("pointerdown", (e) => {
      dragging = true;
      track.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    track.addEventListener("pointermove", (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    track.addEventListener("pointerup", () => { dragging = false; stretchSpring.set(0); });
    track.addEventListener("pointercancel", () => { dragging = false; stretchSpring.set(0); });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); pct += 5; paint(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); pct -= 5; paint(); }
    });

    paint();
    el._tmElasticSlider = { set(v) { pct = Number(v); paint(); } };
    return el._tmElasticSlider;
  }

  /* ------------------------------------------------------------------------
     TM-79: 4-Segment Quota / Storage Allocation Capacity Meter
     ------------------------------------------------------------------------ */
  function createContextMeter(el) {
    if (el._tmContextMeter) return el._tmContextMeter;
    const segs = Array.from(el.querySelectorAll(".tm-cm-seg"));
    const labelEl = el.querySelector(".tm-cm-label");
    const totalEl = el.querySelector(".tm-cm-total");
    const sum = segs.reduce((acc, s) => acc + Number(s.dataset.pct || 0), 0);

    segs.forEach((seg) => {
      seg.style.width = `${Number(seg.dataset.pct || 0)}%`;
      if (seg.dataset.color) seg.style.backgroundColor = seg.dataset.color;
      const show = () => {
        if (labelEl) labelEl.textContent = `${seg.dataset.name || "區段"}：${seg.dataset.pct || 0}%`;
      };
      seg.addEventListener("pointerenter", show);
      seg.addEventListener("focus", show);
      seg.addEventListener("click", show);
    });

    if (totalEl) totalEl.textContent = `已用 ${sum}% / 100%`;
    el._tmContextMeter = { total: sum };
    return el._tmContextMeter;
  }

  /* ------------------------------------------------------------------------
     TM-80: Horizontal Expandable Equipment Blade Cards
     ------------------------------------------------------------------------ */
  function createAccordionStrip(el) {
    if (el._tmAccordionStrip) return el._tmAccordionStrip;
    const blades = Array.from(el.querySelectorAll(".tm-as-blade"));

    function select(idx) {
      blades.forEach((b, i) => b.setAttribute("aria-expanded", i === idx ? "true" : "false"));
      if (blades[idx]) {
        el.dispatchEvent(new CustomEvent("tm:blade", {
          bubbles: true,
          detail: { index: idx, code: (blades[idx].querySelector(".tm-as-code") || blades[idx]).textContent.trim() },
        }));
      }
    }

    blades.forEach((b, i) => b.addEventListener("click", () => select(i)));
    const initIdx = Math.max(0, blades.findIndex((b) => b.getAttribute("aria-expanded") === "true"));
    if (blades.length) select(initIdx);

    el._tmAccordionStrip = { select };
    return el._tmAccordionStrip;
  }

  /* ------------------------------------------------------------------------
     TM-81: Tri-State Idle / Running / Done Morphing Action Key
     ------------------------------------------------------------------------ */
  function createStatusBtn(el) {
    if (el._tmStatusBtn) return el._tmStatusBtn;
    const textEl = el.querySelector(".tm-sb-text");
    const idleTxt = el.dataset.tmIdle || (textEl ? textEl.textContent.trim() : "執行同步");
    const runTxt = el.dataset.tmRunning || "同步寫入中...";
    const doneTxt = el.dataset.tmDone || "✓ 同步完成";
    let timer1 = null;
    let timer2 = null;

    function run() {
      if (el.dataset.state === "running") return;
      clearTimeout(timer1);
      clearTimeout(timer2);
      el.dataset.state = "running";
      if (textEl) textEl.textContent = runTxt;
      timer1 = setTimeout(() => {
        el.dataset.state = "done";
        if (textEl) textEl.textContent = doneTxt;
        el.dispatchEvent(new CustomEvent("tm:status-done", { bubbles: true }));
        timer2 = setTimeout(() => {
          el.dataset.state = "idle";
          if (textEl) textEl.textContent = idleTxt;
        }, 1800);
      }, 900);
    }

    el.dataset.state = el.dataset.state || "idle";
    el.addEventListener("click", run);
    el._tmStatusBtn = { run };
    return el._tmStatusBtn;
  }

  /* ------------------------------------------------------------------------
     TM-82: 3x3 Industrial LED Scan-Matrix Activity Indicator
     ------------------------------------------------------------------------ */
  function createMatrixPulse(el) {
    if (el._tmMatrixPulse) return el._tmMatrixPulse;
    const grid = el.querySelector(".tm-mp-grid");
    const label = el.querySelector(".tm-mp-label");
    if (grid && !grid.children.length) {
      const delays = [0, 110, 220, 110, 220, 330, 220, 330, 440];
      delays.forEach((d) => {
        const cell = document.createElement("span");
        cell.className = "tm-mp-cell";
        cell.style.setProperty("--tm-mp-d", `${d}ms`);
        grid.appendChild(cell);
      });
    }

    function setMode(mode) {
      el.dataset.mode = mode;
      if (label) {
        if (mode === "paused") label.textContent = "PAUSED · 掃描待命";
        else if (mode === "done") label.textContent = "LOCKED · 全部在線";
        else label.textContent = "SCANNING · 輪詢 PLC 節點";
      }
    }

    setMode(el.dataset.mode || "running");
    el._tmMatrixPulse = { setMode };
    return el._tmMatrixPulse;
  }

  /* ------------------------------------------------------------------------
     TM-83: Directional Vertical-Rolling Delta Counter Badge
     ------------------------------------------------------------------------ */
  function createCountBadge(el) {
    if (el._tmCountBadge) return el._tmCountBadge;
    const numEl = el.querySelector(".tm-cb-num");
    const highAt = Number(el.dataset.tmHigh || 5);
    let value = Number(el.dataset.tmValue || 3);

    function set(next) {
      const target = Math.max(0, Number(next));
      const dir = target >= value ? "is-up" : "is-down";
      value = target;
      el.classList.toggle("is-high", value >= highAt);
      if (!numEl) return;
      if (prefersReducedMotion()) {
        numEl.textContent = String(value);
      } else {
        numEl.classList.add(dir);
        setTimeout(() => {
          numEl.textContent = String(value);
          numEl.classList.remove("is-up", "is-down");
        }, 120);
      }
      el.dispatchEvent(new CustomEvent("tm:count", { bubbles: true, detail: { value } }));
    }

    el.classList.toggle("is-high", value >= highAt);
    if (numEl) numEl.textContent = String(value);
    el._tmCountBadge = { set, step: (d) => set(value + d) };
    return el._tmCountBadge;
  }

  /* ------------------------------------------------------------------------
     TM-84: Perforated Tear-Off Receipt Confirmation Stub
     ------------------------------------------------------------------------ */
  function createTicketStub(el) {
    if (el._tmTicketStub) return el._tmTicketStub;
    const tearBtn = el.querySelector(".tm-ts-tear");
    const labelEl = el.querySelector(".tm-ts-btn-lbl");
    let torn = el.classList.contains("is-torn");

    function toggle() {
      torn = !torn;
      el.classList.toggle("is-torn", torn);
      if (tearBtn) tearBtn.setAttribute("aria-pressed", torn ? "true" : "false");
      if (labelEl) labelEl.textContent = torn ? "✓ 已撕聯" : "簽收撕聯";
      el.dispatchEvent(new CustomEvent("tm:ticket-tear", { bubbles: true, detail: { torn } }));
    }

    if (tearBtn) tearBtn.addEventListener("click", toggle);
    el._tmTicketStub = { toggle };
    return el._tmTicketStub;
  }

  /* ------------------------------------------------------------------------
     TM-85: 30-Day Service Health Uptime Tracker
     ------------------------------------------------------------------------ */
  function createUptimeTrack(el) {
    if (el._tmUptimeTrack) return el._tmUptimeTrack;
    const barsWrap = el.querySelector(".tm-ut-bars");
    const detailEl = el.querySelector(".tm-ut-detail");
    const pctEl = el.querySelector(".tm-ut-pct");
    if (!barsWrap) return null;

    const states = (el.dataset.tmSeries || "ok,ok,ok,ok,ok,ok,warn,ok,ok,ok,ok,ok,ok,ok,maint,ok,ok,ok,ok,ok,ok,down,ok,ok,ok,ok,ok,warn,ok,ok").split(",");
    const labels = { ok: "正常 100%", warn: "延遲尖峰 98.4%", down: "連線中斷 4 分", maint: "排程維護窗口" };
    if (!barsWrap.children.length) {
      states.slice(0, 30).forEach((st, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tm-ut-bar";
        b.dataset.state = st.trim() || "ok";
        b.dataset.day = String(idx + 1);
        b.setAttribute("aria-label", `第 ${idx + 1} 日：${labels[b.dataset.state] || "正常"}`);
        barsWrap.appendChild(b);
      });
    }
    const bars = Array.from(barsWrap.querySelectorAll(".tm-ut-bar"));

    function calcPct() {
      const okCount = bars.filter((b) => b.dataset.state === "ok" || b.dataset.state === "maint").length;
      if (pctEl) pctEl.textContent = `${((okCount / Math.max(1, bars.length)) * 100).toFixed(2)}%`;
    }

    function focusBar(bar) {
      bars.forEach((b) => b.classList.toggle("is-selected", b === bar));
      const d = Number(bar.dataset.day || 1);
      const st = bar.dataset.state || "ok";
      if (detailEl) detailEl.textContent = `D-${30 - d} · ${labels[st] || st}`;
      el.dispatchEvent(new CustomEvent("tm:uptime", { bubbles: true, detail: { day: d, state: st } }));
    }

    bars.forEach((bar) => {
      bar.addEventListener("pointerenter", () => focusBar(bar));
      bar.addEventListener("click", () => {
        const order = ["ok", "warn", "down", "maint"];
        const next = order[(order.indexOf(bar.dataset.state) + 1) % order.length];
        bar.dataset.state = next;
        calcPct();
        focusBar(bar);
      });
    });

    calcPct();
    el._tmUptimeTrack = { focus: (i) => bars[i] && focusBar(bars[i]) };
    return el._tmUptimeTrack;
  }

  /* ------------------------------------------------------------------------
     TM-86: Tufte Bullet Target Attainment Chart
     ------------------------------------------------------------------------ */
  function createBulletChart(el) {
    if (el._tmBulletChart) return el._tmBulletChart;
    const fill = el.querySelector(".tm-bc-fill");
    const targetMark = el.querySelector(".tm-bc-target");
    const valEl = el.querySelector(".tm-bc-val");
    const max = Number(el.dataset.tmMax || 100);
    const target = Number(el.dataset.tmTarget || 85);
    const unit = el.dataset.tmUnit || "%";
    let value = Number(el.dataset.tmValue || 76);

    function set(v) {
      value = Math.max(0, Math.min(max, Number(v)));
      if (fill) fill.style.transform = `scaleX(${(value / max).toFixed(4)})`;
      if (targetMark) targetMark.style.left = `${((target / max) * 100).toFixed(1)}%`;
      if (valEl) {
        const diff = value - target;
        valEl.textContent = `${value}${unit} / 目標 ${target}${unit} (${diff >= 0 ? "+" : ""}${diff})`;
      }
      el.dispatchEvent(new CustomEvent("tm:bullet", { bubbles: true, detail: { value, target } }));
    }

    set(value);
    el._tmBulletChart = { set };
    return el._tmBulletChart;
  }

  /* ------------------------------------------------------------------------
     TM-87: Stepped Throughput Funnel Bar List
     ------------------------------------------------------------------------ */
  function createFunnelSteps(el) {
    if (el._tmFunnelSteps) return el._tmFunnelSteps;
    const rows = Array.from(el.querySelectorAll(".tm-fn-row"));
    const maxVal = Math.max(1, ...rows.map((r) => Number(r.dataset.val || 0)));

    rows.forEach((row) => {
      const ratio = Math.max(0.05, Math.min(1, Number(row.dataset.val || 0) / maxVal));
      const bar = row.querySelector(".tm-fn-bar");
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(3)})`;
      row.addEventListener("click", () => {
        const already = row.classList.contains("is-active");
        rows.forEach((r) => r.classList.remove("is-active"));
        if (!already) {
          row.classList.add("is-active");
          el.classList.add("has-focus");
        } else {
          el.classList.remove("has-focus");
        }
        el.dispatchEvent(new CustomEvent("tm:funnel", {
          bubbles: true,
          detail: { label: row.dataset.label || "", value: Number(row.dataset.val || 0), active: !already },
        }));
      });
    });

    el._tmFunnelSteps = {
      clear() {
        rows.forEach((r) => r.classList.remove("is-active"));
        el.classList.remove("has-focus");
      },
    };
    return el._tmFunnelSteps;
  }

  /* ------------------------------------------------------------------------
     TM-88: ATC Radial Radar Sweep Scope
     ------------------------------------------------------------------------ */
  function createRadarSweep(el) {
    if (el._tmRadarSweep) return el._tmRadarSweep;
    const blips = Array.from(el.querySelectorAll(".tm-rd-blip"));
    const titleEl = el.querySelector(".tm-rd-title");
    const metaEl = el.querySelector(".tm-rd-meta");
    let paused = prefersReducedMotion();
    if (paused) el.classList.add("is-paused");

    function select(idx) {
      const target = blips[idx];
      if (!target) return;
      blips.forEach((b, i) => b.setAttribute("aria-pressed", i === idx ? "true" : "false"));
      if (titleEl) titleEl.textContent = target.dataset.code || "TGT";
      if (metaEl) metaEl.textContent = target.dataset.meta || "";
      el.dispatchEvent(new CustomEvent("tm:radar", {
        bubbles: true,
        detail: { code: target.dataset.code || "", meta: target.dataset.meta || "" },
      }));
    }

    blips.forEach((b, i) => b.addEventListener("click", () => select(i)));
    if (blips.length) select(0);

    function toggle() {
      paused = !paused;
      el.classList.toggle("is-paused", paused);
      return !paused;
    }

    el._tmRadarSweep = { select, toggle };
    return el._tmRadarSweep;
  }

  /* ------------------------------------------------------------------------
     TM-89: Live Clinical Vital-Monitor ECG Strip
     ------------------------------------------------------------------------ */
  function createEcgTrace(el) {
    if (el._tmEcgTrace) return el._tmEcgTrace;
    const bpmEl = el.querySelector(".tm-ecg-bpm");
    const stateEl = el.querySelector(".tm-ecg-state");
    const modes = {
      normal: { bpm: "72 BPM", text: "正常竇性節律 · 穩定" },
      warn: { bpm: "108 BPM", text: "負載偏高 · 持續追蹤" },
      alert: { bpm: "146 BPM", text: "尖峰異常 · 立即檢核" },
    };

    function setMode(mode) {
      const key = modes[mode] ? mode : "normal";
      el.classList.remove("is-warn", "is-alert");
      if (key === "warn") el.classList.add("is-warn");
      if (key === "alert") el.classList.add("is-alert");
      if (bpmEl) bpmEl.textContent = modes[key].bpm;
      if (stateEl) stateEl.textContent = modes[key].text;
      el.dispatchEvent(new CustomEvent("tm:ecg", { bubbles: true, detail: { mode: key } }));
    }

    function togglePause() {
      const p = el.classList.toggle("is-paused");
      return !p;
    }

    setMode(el.dataset.tmMode || "normal");
    el._tmEcgTrace = { setMode, togglePause };
    return el._tmEcgTrace;
  }

  /* ------------------------------------------------------------------------
     TM-90: Bi-Directional Delta Comparison Bar
     ------------------------------------------------------------------------ */
  function createDeltaPill(el) {
    if (el._tmDeltaPill) return el._tmDeltaPill;
    const bar = el.querySelector(".tm-dp-bar");
    const badge = el.querySelector(".tm-dp-badge");
    const maxAbs = Number(el.dataset.tmMax || 50);
    let val = Number(el.dataset.tmValue || 18.4);

    function set(v) {
      val = Math.max(-maxAbs, Math.min(maxAbs, Number(v)));
      el.classList.toggle("is-neg", val < 0);
      const ratio = Math.min(1, Math.abs(val) / maxAbs);
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(3)})`;
      if (badge) badge.textContent = `${val > 0 ? "+" : ""}${val.toFixed(1)}%`;
      el.dispatchEvent(new CustomEvent("tm:delta", { bubbles: true, detail: { value: val } }));
    }

    set(val);
    el._tmDeltaPill = { set };
    return el._tmDeltaPill;
  }

  /* ------------------------------------------------------------------------
     TM-91: Mechanical Chronograph Stopwatch & Lap Splitter
     ------------------------------------------------------------------------ */
  function createChronoWatch(el) {
    if (el._tmChronoWatch) return el._tmChronoWatch;
    const timeEl = el.querySelector(".tm-ch-time");
    const handEl = el.querySelector(".tm-ch-hand");
    const lapsEl = el.querySelector(".tm-ch-laps");
    const toggleBtn = el.querySelector("[data-ch='toggle']");
    const lapBtn = el.querySelector("[data-ch='lap']");
    const resetBtn = el.querySelector("[data-ch='reset']");
    let elapsed = 0;
    let running = false;
    let startTs = 0;
    let rafId = null;
    let laps = [];

    function fmt(ms) {
      const mins = Math.floor(ms / 60000);
      const secs = Math.floor((ms % 60000) / 1000);
      const cs = Math.floor((ms % 1000) / 10);
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
    }

    function render(ms) {
      if (timeEl) timeEl.textContent = fmt(ms);
      if (handEl) handEl.style.transform = `rotate(${((ms % 60000) / 60000) * 360}deg)`;
    }

    function tick(now) {
      if (!running) return;
      render(elapsed + (now - startTs));
      rafId = requestAnimationFrame(tick);
    }

    function toggle() {
      if (!running) {
        running = true;
        startTs = performance.now();
        if (toggleBtn) { toggleBtn.textContent = "暫停"; toggleBtn.classList.add("is-running"); }
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
        elapsed += performance.now() - startTs;
        if (rafId) cancelAnimationFrame(rafId);
        if (toggleBtn) { toggleBtn.textContent = "開始"; toggleBtn.classList.remove("is-running"); }
        render(elapsed);
      }
    }

    function lap() {
      const cur = running ? elapsed + (performance.now() - startTs) : elapsed;
      if (cur <= 0) return;
      laps.unshift(fmt(cur));
      laps = laps.slice(0, 3);
      if (lapsEl) {
        lapsEl.innerHTML = "";
        laps.forEach((t, i) => {
          const span = document.createElement("span");
          span.className = "tm-ch-lap";
          span.textContent = `L${laps.length - i} ${t}`;
          lapsEl.appendChild(span);
        });
      }
      el.dispatchEvent(new CustomEvent("tm:chrono-lap", { bubbles: true, detail: { lap: fmt(cur) } }));
    }

    function reset() {
      running = false;
      elapsed = 0;
      laps = [];
      if (rafId) cancelAnimationFrame(rafId);
      if (toggleBtn) { toggleBtn.textContent = "開始"; toggleBtn.classList.remove("is-running"); }
      if (lapsEl) lapsEl.innerHTML = "<span class='tm-ch-lap'>尚無分段紀錄</span>";
      render(0);
    }

    if (toggleBtn) toggleBtn.addEventListener("click", toggle);
    if (lapBtn) lapBtn.addEventListener("click", lap);
    if (resetBtn) resetBtn.addEventListener("click", reset);
    render(0);
    el._tmChronoWatch = { toggle, lap, reset };
    return el._tmChronoWatch;
  }

  /* ------------------------------------------------------------------------
     TM-92: 4x4 Eurorack Crosspoint Signal Routing Matrix
     ------------------------------------------------------------------------ */
  function createPatchMatrix(el) {
    if (el._tmPatchMatrix) return el._tmPatchMatrix;
    const jacks = Array.from(el.querySelectorAll(".tm-pm-jack"));
    const summaryEl = el.querySelector(".tm-pm-summary");

    function sync() {
      const active = jacks.filter((j) => j.getAttribute("aria-pressed") === "true").map((j) => j.dataset.route || "");
      if (summaryEl) summaryEl.textContent = active.length ? `已接通 (${active.length})：${active.join(" · ")}` : "尚無訊號跳線";
      el.dispatchEvent(new CustomEvent("tm:patch", { bubbles: true, detail: { routes: active } }));
    }

    jacks.forEach((j) => {
      j.addEventListener("click", () => {
        const next = j.getAttribute("aria-pressed") !== "true";
        j.setAttribute("aria-pressed", next ? "true" : "false");
        sync();
      });
    });

    sync();
    el._tmPatchMatrix = {
      clear() {
        jacks.forEach((j) => j.setAttribute("aria-pressed", "false"));
        sync();
      },
    };
    return el._tmPatchMatrix;
  }

  /* ------------------------------------------------------------------------
     TM-93: Survey / Marine Azimuth Compass Dial
     ------------------------------------------------------------------------ */
  function createCompassDial(el) {
    if (el._tmCompassDial) return el._tmCompassDial;
    const ring = el.querySelector(".tm-cp-ring");
    const needle = el.querySelector(".tm-cp-needle");
    const degEl = el.querySelector(".tm-cp-deg");
    const dirEl = el.querySelector(".tm-cp-dir");
    let deg = Number(el.dataset.tmDeg || 45);
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

    function setDeg(d) {
      deg = ((Math.round(d) % 360) + 360) % 360;
      if (needle) needle.style.transform = `rotate(${deg}deg)`;
      const sector = dirs[Math.round(deg / 45) % 8];
      if (degEl) degEl.textContent = `${String(deg).padStart(3, "0")}° ${sector}`;
      if (dirEl) dirEl.textContent = `方位角 Azimuth · 象限 ${sector}`;
      el.dispatchEvent(new CustomEvent("tm:compass", { bubbles: true, detail: { deg, sector } }));
    }

    let dragging = false;
    function updateFromPointer(e) {
      const rect = ring.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rad = Math.atan2(e.clientY - cy, e.clientX - cx);
      setDeg(rad * (180 / Math.PI) + 90);
    }

    if (ring) {
      ring.addEventListener("pointerdown", (e) => {
        dragging = true;
        ring.setPointerCapture(e.pointerId);
        updateFromPointer(e);
      });
      ring.addEventListener("pointermove", (e) => { if (dragging) updateFromPointer(e); });
      ring.addEventListener("pointerup", () => { dragging = false; });
      ring.addEventListener("pointercancel", () => { dragging = false; });
    }

    el.querySelectorAll(".tm-cp-step").forEach((btn) => {
      btn.addEventListener("click", () => setDeg(deg + Number(btn.dataset.step || 15)));
    });

    setDeg(deg);
    el._tmCompassDial = { setDeg };
    return el._tmCompassDial;
  }

  /* ------------------------------------------------------------------------
     TM-94: 8-Bit Industrial DIP Switch Bank
     ------------------------------------------------------------------------ */
  function createDipBank(el) {
    if (el._tmDipBank) return el._tmDipBank;
    const switches = Array.from(el.querySelectorAll(".tm-dip-sw"));
    const readEl = el.querySelector(".tm-dip-readout");

    function sync() {
      let mask = 0;
      let bin = "";
      switches.forEach((sw, i) => {
        const on = sw.getAttribute("aria-checked") === "true";
        bin += on ? "1" : "0";
        if (on) mask |= (1 << (switches.length - 1 - i));
      });
      const hex = `0x${mask.toString(16).toUpperCase().padStart(2, "0")}`;
      if (readEl) readEl.textContent = `BIN ${bin} · HEX ${hex} (${mask})`;
      el.dispatchEvent(new CustomEvent("tm:dip", { bubbles: true, detail: { mask, hex, bin } }));
    }

    switches.forEach((sw) => {
      sw.addEventListener("click", () => {
        const next = sw.getAttribute("aria-checked") !== "true";
        sw.setAttribute("aria-checked", next ? "true" : "false");
        sync();
      });
    });

    sync();
    el._tmDipBank = { sync };
    return el._tmDipBank;
  }

  /* ------------------------------------------------------------------------
     TM-95: 5-Band Analog Graphic Equalizer Bank
     ------------------------------------------------------------------------ */
  function createEqBank(el) {
    if (el._tmEqBank) return el._tmEqBank;
    const cols = Array.from(el.querySelectorAll(".tm-eq-col"));
    const state = cols.map((c) => Number(c.dataset.db || 0));

    function renderCol(idx) {
      const col = cols[idx];
      const db = Math.max(-12, Math.min(12, Math.round(state[idx])));
      state[idx] = db;
      const pct = ((12 - db) / 24) * 84 + 8;
      const thumb = col.querySelector(".tm-eq-thumb");
      const valEl = col.querySelector(".tm-eq-val");
      if (thumb) thumb.style.top = `${pct.toFixed(1)}%`;
      if (valEl) valEl.textContent = `${db > 0 ? "+" : ""}${db}`;
    }

    cols.forEach((col, idx) => {
      const track = col.querySelector(".tm-eq-track");
      if (!track) return;
      let dragging = false;
      function update(e) {
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        state[idx] = Math.round(12 - ratio * 24);
        renderCol(idx);
        el.dispatchEvent(new CustomEvent("tm:eq", { bubbles: true, detail: { bands: state.slice() } }));
      }
      track.addEventListener("pointerdown", (e) => {
        dragging = true;
        track.setPointerCapture(e.pointerId);
        update(e);
      });
      track.addEventListener("pointermove", (e) => { if (dragging) update(e); });
      track.addEventListener("pointerup", () => { dragging = false; });
      track.addEventListener("pointercancel", () => { dragging = false; });
      renderCol(idx);
    });

    el._tmEqBank = {
      setBands(arr) {
        arr.forEach((v, i) => { if (i < state.length) { state[i] = v; renderCol(i); } });
      },
    };
    return el._tmEqBank;
  }

  /* ------------------------------------------------------------------------
     TM-96: 35mm Darkroom Film Contact Sheet
     ------------------------------------------------------------------------ */
  function createContactSheet(el) {
    if (el._tmContactSheet) return el._tmContactSheet;
    const frames = Array.from(el.querySelectorAll(".tm-cs-frame"));
    const metaEl = el.querySelector(".tm-cs-info");
    const countEl = el.querySelector(".tm-cs-count");

    function sync(lastFrame) {
      const picked = frames.filter((f) => f.getAttribute("aria-pressed") === "true");
      if (countEl) countEl.textContent = `已圈選 ${picked.length} / ${frames.length} 格`;
      if (metaEl && lastFrame) metaEl.textContent = `${lastFrame.dataset.frame || ""} · ${lastFrame.dataset.exp || ""}`;
      el.dispatchEvent(new CustomEvent("tm:contact-sheet", {
        bubbles: true,
        detail: { selected: picked.map((f) => f.dataset.frame) },
      }));
    }

    frames.forEach((f) => {
      f.addEventListener("click", () => {
        const next = f.getAttribute("aria-pressed") !== "true";
        f.setAttribute("aria-pressed", next ? "true" : "false");
        sync(f);
      });
    });

    sync(frames.find((f) => f.getAttribute("aria-pressed") === "true") || frames[0]);
    el._tmContactSheet = { sync };
    return el._tmContactSheet;
  }

  /* ------------------------------------------------------------------------
     TM-97: Scroll-Linked Technical Document Minimap
     ------------------------------------------------------------------------ */
  function createMinimap(el) {
    if (el._tmMinimap) return el._tmMinimap;
    const doc = el.querySelector(".tm-mm-doc");
    const rail = el.querySelector(".tm-mm-rail");
    const lens = el.querySelector(".tm-mm-lens");
    if (!doc || !rail || !lens) return null;

    function sync() {
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const ratio = doc.scrollTop / maxScroll;
      const lensH = Math.max(22, (doc.clientHeight / Math.max(1, doc.scrollHeight)) * 100);
      lens.style.height = `${lensH.toFixed(1)}%`;
      const travel = Math.max(0, rail.clientHeight - lens.offsetHeight);
      lens.style.transform = `translateY(${(ratio * travel).toFixed(1)}px)`;
    }

    doc.addEventListener("scroll", sync, { passive: true });
    rail.addEventListener("click", (e) => {
      const rect = rail.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      doc.scrollTop = ratio * (doc.scrollHeight - doc.clientHeight);
      sync();
    });

    requestAnimationFrame(sync);
    el._tmMinimap = { sync };
    return el._tmMinimap;
  }

  /* ------------------------------------------------------------------------
     TM-98: Editorial TOC Rail with Progress Wire
     ------------------------------------------------------------------------ */
  function createTocRail(el) {
    if (el._tmTocRail) return el._tmTocRail;
    const links = Array.from(el.querySelectorAll(".tm-toc-link"));
    const wire = el.querySelector(".tm-toc-wire");

    function select(idx) {
      const target = links[idx];
      if (!target) return;
      links.forEach((l, i) => l.setAttribute("aria-current", i === idx ? "true" : "false"));
      if (wire) {
        wire.style.height = `${target.offsetHeight}px`;
        wire.style.transform = `translateY(${target.offsetTop}px)`;
      }
      el.dispatchEvent(new CustomEvent("tm:toc", { bubbles: true, detail: { index: idx, label: target.textContent.trim() } }));
    }

    links.forEach((l, i) => l.addEventListener("click", () => select(i)));
    requestAnimationFrame(() => select(Math.max(0, links.findIndex((l) => l.getAttribute("aria-current") === "true"))));
    el._tmTocRail = { select };
    return el._tmTocRail;
  }

  /* ------------------------------------------------------------------------
     TM-99: Live Keyword Highlight & Jump Navigator
     ------------------------------------------------------------------------ */
  function createSearchHl(el) {
    if (el._tmSearchHl) return el._tmSearchHl;
    const input = el.querySelector(".tm-sh-input");
    const body = el.querySelector(".tm-sh-body");
    const countEl = el.querySelector(".tm-sh-count");
    const prevBtn = el.querySelector("[data-sh='prev']");
    const nextBtn = el.querySelector("[data-sh='next']");
    if (!input || !body) return null;

    const rawText = body.dataset.raw || body.textContent;
    body.dataset.raw = rawText;
    let marks = [];
    let cur = 0;

    function focusMark(idx) {
      if (!marks.length) {
        if (countEl) countEl.textContent = "0 / 0";
        return;
      }
      cur = ((idx % marks.length) + marks.length) % marks.length;
      marks.forEach((m, i) => m.classList.toggle("is-current", i === cur));
      if (countEl) countEl.textContent = `${cur + 1} / ${marks.length}`;
    }

    function run() {
      const q = input.value.trim();
      body.textContent = "";
      marks = [];
      if (!q) {
        body.textContent = rawText;
        focusMark(0);
        return;
      }
      const lower = rawText.toLowerCase();
      const qLow = q.toLowerCase();
      let pos = 0;
      let hit = lower.indexOf(qLow, pos);
      while (hit !== -1) {
        if (hit > pos) body.appendChild(document.createTextNode(rawText.slice(pos, hit)));
        const m = document.createElement("mark");
        m.textContent = rawText.slice(hit, hit + q.length);
        body.appendChild(m);
        marks.push(m);
        pos = hit + q.length;
        hit = lower.indexOf(qLow, pos);
      }
      if (pos < rawText.length) body.appendChild(document.createTextNode(rawText.slice(pos)));
      focusMark(0);
    }

    input.addEventListener("input", run);
    if (prevBtn) prevBtn.addEventListener("click", () => focusMark(cur - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => focusMark(cur + 1));
    run();
    el._tmSearchHl = { run, next: () => focusMark(cur + 1), prev: () => focusMark(cur - 1) };
    return el._tmSearchHl;
  }

  /* ------------------------------------------------------------------------
     TM-100: Tufte Inline Citation & Sidenote Card
     ------------------------------------------------------------------------ */
  function createFootnotePop(el) {
    if (el._tmFootnotePop) return el._tmFootnotePop;
    const refs = Array.from(el.querySelectorAll(".tm-fn-ref"));
    const card = el.querySelector(".tm-fn-card");

    function show(ref) {
      refs.forEach((r) => r.setAttribute("aria-expanded", r === ref ? "true" : "false"));
      if (card) card.textContent = `[${ref.textContent.trim()}] ${ref.dataset.note || ""}`;
      el.dispatchEvent(new CustomEvent("tm:footnote", { bubbles: true, detail: { id: ref.textContent.trim() } }));
    }

    refs.forEach((r) => r.addEventListener("click", () => show(r)));
    if (refs.length) show(refs[0]);
    el._tmFootnotePop = { show };
    return el._tmFootnotePop;
  }

  /* ------------------------------------------------------------------------
     TM-101: Audit Redaction Mask Strip
     ------------------------------------------------------------------------ */
  function createRedaction(el) {
    if (el._tmRedaction) return el._tmRedaction;
    const masks = Array.from(el.querySelectorAll(".tm-rdx-mask"));

    function setAll(reveal) {
      masks.forEach((m) => {
        m.classList.toggle("is-revealed", reveal);
        m.setAttribute("aria-pressed", reveal ? "true" : "false");
      });
    }

    masks.forEach((m) => {
      m.addEventListener("click", () => {
        const next = !m.classList.contains("is-revealed");
        m.classList.toggle("is-revealed", next);
        m.setAttribute("aria-pressed", next ? "true" : "false");
        el.dispatchEvent(new CustomEvent("tm:redaction", { bubbles: true, detail: { revealed: next } }));
      });
    });

    el._tmRedaction = { setAll };
    return el._tmRedaction;
  }

  /* ------------------------------------------------------------------------
     TM-102: Multi-Key Chord Shortcut Recorder
     ------------------------------------------------------------------------ */
  function createHotkeySeq(el) {
    if (el._tmHotkeySeq) return el._tmHotkeySeq;
    const stage = el.querySelector(".tm-hk-stage");
    const keysWrap = el.querySelector(".tm-hk-keys");
    const statusEl = el.querySelector(".tm-hk-status");
    let recording = false;

    function renderKeys(list) {
      if (!keysWrap) return;
      keysWrap.innerHTML = "";
      list.forEach((k) => {
        const cap = document.createElement("kbd");
        cap.className = "tm-hk-cap";
        cap.textContent = k;
        keysWrap.appendChild(cap);
      });
    }

    function setChord(list) {
      recording = false;
      el.classList.remove("is-recording");
      renderKeys(list);
      if (statusEl) statusEl.textContent = `已綁定：${list.join(" + ")}`;
      el.dispatchEvent(new CustomEvent("tm:hotkey", { bubbles: true, detail: { chord: list } }));
    }

    if (stage) {
      stage.setAttribute("tabindex", "0");
      stage.addEventListener("click", () => {
        recording = true;
        el.classList.add("is-recording");
        if (statusEl) statusEl.textContent = "請按下組合鍵（例 Ctrl+Shift+K）...";
        stage.focus();
      });
      stage.addEventListener("keydown", (e) => {
        if (!recording) return;
        e.preventDefault();
        const parts = [];
        if (e.ctrlKey) parts.push("CTRL");
        if (e.metaKey) parts.push("CMD");
        if (e.altKey) parts.push("ALT");
        if (e.shiftKey) parts.push("SHIFT");
        const k = e.key.toUpperCase();
        if (!["CONTROL", "META", "ALT", "SHIFT"].includes(k)) {
          parts.push(k === " " ? "SPACE" : k);
          setChord(parts);
        }
      });
    }

    el._tmHotkeySeq = { setChord };
    return el._tmHotkeySeq;
  }

  /* ------------------------------------------------------------------------
     TM-103: 4-Tier Credential Strength Meter
     ------------------------------------------------------------------------ */
  function createStrengthBar(el) {
    if (el._tmStrengthBar) return el._tmStrengthBar;
    const input = el.querySelector(".tm-sb-input");
    const cells = Array.from(el.querySelectorAll(".tm-sb-cell"));
    const rules = Array.from(el.querySelectorAll("[data-rule]"));
    const labelEl = el.querySelector(".tm-sb-label");
    if (!input) return null;

    const tiers = ["尚未輸入", "弱 (1/4)", "普通 (2/4)", "強 (3/4)", "合規高強度 (4/4)"];

    function evaluate() {
      const v = input.value || "";
      const checks = {
        len: v.length >= 10,
        upper: /[A-Z]/.test(v),
        num: /\d/.test(v),
        sym: /[^A-Za-z0-9]/.test(v),
      };
      const score = Object.values(checks).filter(Boolean).length;
      rules.forEach((r) => r.classList.toggle("is-ok", Boolean(checks[r.dataset.rule])));
      cells.forEach((c, i) => {
        c.className = "tm-sb-cell";
        if (i < score) c.classList.add(`is-l${score}`);
      });
      if (labelEl) labelEl.textContent = tiers[score];
      el.dispatchEvent(new CustomEvent("tm:strength", { bubbles: true, detail: { score } }));
    }

    input.addEventListener("input", evaluate);
    evaluate();
    el._tmStrengthBar = { evaluate };
    return el._tmStrengthBar;
  }

  /* ------------------------------------------------------------------------
     TM-104: Parent-Child Indeterminate Tri-State Checkbox Group
     ------------------------------------------------------------------------ */
  function createTriCheck(el) {
    if (el._tmTriCheck) return el._tmTriCheck;
    const master = el.querySelector("[data-tc-master]");
    const items = Array.from(el.querySelectorAll("[data-tc-item]"));
    const badge = el.querySelector(".tm-tc-badge");
    if (!master) return null;

    function syncFromChildren() {
      const checkedCount = items.filter((i) => i.checked).length;
      master.checked = checkedCount === items.length;
      master.indeterminate = checkedCount > 0 && checkedCount < items.length;
      if (badge) badge.textContent = `${checkedCount} / ${items.length} 已勾選`;
      el.dispatchEvent(new CustomEvent("tm:tri-check", {
        bubbles: true,
        detail: { checked: checkedCount, total: items.length, indeterminate: master.indeterminate },
      }));
    }

    master.addEventListener("change", () => {
      items.forEach((i) => { i.checked = master.checked; });
      syncFromChildren();
    });
    items.forEach((i) => i.addEventListener("change", syncFromChildren));
    syncFromChildren();
    el._tmTriCheck = { sync: syncFromChildren };
    return el._tmTriCheck;
  }

  /* ------------------------------------------------------------------------
     TM-105: 5-Level Incident Severity Scale
     ------------------------------------------------------------------------ */
  function createRateScale(el) {
    if (el._tmRateScale) return el._tmRateScale;
    const steps = Array.from(el.querySelectorAll(".tm-rs-step"));
    const outEl = el.querySelector(".tm-rs-out");
    const desc = [
      "",
      "S1 低微 · 記錄留存即可",
      "S2 輕度 · 納入例行檢修",
      "S3 中度 · 24h 內完成處置",
      "S4 嚴重 · 立即派工並通報課長",
      "S5 緊急停線 · 啟動廠區應變會議",
    ];
    let level = Number(el.dataset.tmLevel || 3);

    function set(lv) {
      level = Math.max(1, Math.min(steps.length, Number(lv)));
      el.dataset.level = String(level);
      steps.forEach((s, i) => {
        s.classList.toggle("is-filled", i < level);
        s.setAttribute("aria-pressed", i + 1 === level ? "true" : "false");
      });
      if (outEl) outEl.textContent = desc[level] || `等級 ${level}`;
      el.dispatchEvent(new CustomEvent("tm:rate", { bubbles: true, detail: { level } }));
    }

    steps.forEach((s, i) => s.addEventListener("click", () => set(i + 1)));
    set(level);
    el._tmRateScale = { set };
    return el._tmRateScale;
  }

  /* ------------------------------------------------------------------------
     TM-106: Enter-to-Tag Nameplate Input Bar
     ------------------------------------------------------------------------ */
  function createChipInput(el) {
    if (el._tmChipInput) return el._tmChipInput;
    const field = el.querySelector(".tm-ci-field");
    if (!field) return null;

    function getTags() {
      return Array.from(el.querySelectorAll(".tm-ci-tag")).map((t) => t.dataset.val || "");
    }

    function emit() {
      el.dispatchEvent(new CustomEvent("tm:chips", { bubbles: true, detail: { tags: getTags() } }));
    }

    function addTag(text) {
      const clean = String(text || "").trim();
      if (!clean || getTags().includes(clean)) return;
      const chip = document.createElement("span");
      chip.className = "tm-ci-tag";
      chip.dataset.val = clean;
      chip.textContent = clean;
      const x = document.createElement("button");
      x.type = "button";
      x.className = "tm-ci-x";
      x.setAttribute("aria-label", `移除 ${clean}`);
      x.textContent = "×";
      x.addEventListener("click", () => { chip.remove(); emit(); });
      chip.appendChild(x);
      el.insertBefore(chip, field);
      emit();
    }

    el.querySelectorAll(".tm-ci-x").forEach((x) => {
      x.addEventListener("click", () => { x.closest(".tm-ci-tag").remove(); emit(); });
    });

    field.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addTag(field.value);
        field.value = "";
      } else if (e.key === "Backspace" && !field.value) {
        const tags = el.querySelectorAll(".tm-ci-tag");
        if (tags.length) { tags[tags.length - 1].remove(); emit(); }
      }
    });

    el._tmChipInput = { addTag, getTags };
    return el._tmChipInput;
  }

  /* ------------------------------------------------------------------------
     TM-107: Primary Action + Dropdown Split Button
     ------------------------------------------------------------------------ */
  function createSplitBtn(el) {
    if (el._tmSplitBtn) return el._tmSplitBtn;
    const mainBtn = el.querySelector(".tm-sp-main");
    const caretBtn = el.querySelector(".tm-sp-caret");
    const opts = Array.from(el.querySelectorAll(".tm-sp-opt"));
    let current = opts[0] ? opts[0].dataset.action || opts[0].textContent.trim() : "";

    function setOpen(flag) {
      el.classList.toggle("is-open", flag);
      if (caretBtn) caretBtn.setAttribute("aria-expanded", flag ? "true" : "false");
    }

    if (caretBtn) {
      caretBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setOpen(!el.classList.contains("is-open"));
      });
    }

    opts.forEach((opt) => {
      opt.addEventListener("click", () => {
        opts.forEach((o) => o.setAttribute("aria-selected", o === opt ? "true" : "false"));
        current = opt.dataset.action || opt.textContent.trim();
        if (mainBtn) mainBtn.textContent = opt.textContent.trim();
        setOpen(false);
        el.dispatchEvent(new CustomEvent("tm:split-mode", { bubbles: true, detail: { action: current } }));
      });
    });

    if (mainBtn) {
      mainBtn.addEventListener("click", () => {
        setOpen(false);
        el.dispatchEvent(new CustomEvent("tm:split-exec", { bubbles: true, detail: { action: current } }));
      });
    }

    document.addEventListener("click", (e) => { if (!el.contains(e.target)) setOpen(false); });
    el._tmSplitBtn = { setOpen };
    return el._tmSplitBtn;
  }

  /* ------------------------------------------------------------------------
     TM-108: Field Sign-Off Canvas Signature Pad
     ------------------------------------------------------------------------ */
  function createSigPad(el) {
    if (el._tmSigPad) return el._tmSigPad;
    const canvas = el.querySelector(".tm-sig-canvas");
    const statusEl = el.querySelector(".tm-sig-status");
    const clearBtn = el.querySelector("[data-sig='clear']");
    const confirmBtn = el.querySelector("[data-sig='confirm']");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    let drawing = false;
    let strokes = 0;

    function pos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height,
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#182330";
      strokes += 1;
      el.classList.remove("is-signed");
      if (statusEl) statusEl.textContent = `已繪製 ${strokes} 筆畫`;
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    canvas.addEventListener("pointerup", () => { drawing = false; });
    canvas.addEventListener("pointercancel", () => { drawing = false; });

    function clear() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokes = 0;
      el.classList.remove("is-signed");
      if (statusEl) statusEl.textContent = "待現場簽名驗收";
    }

    function confirm() {
      if (strokes === 0) {
        if (statusEl) statusEl.textContent = "請先於框內簽名";
        return false;
      }
      el.classList.add("is-signed");
      if (statusEl) statusEl.textContent = `✓ 已封存簽名 (${strokes} 筆)`;
      el.dispatchEvent(new CustomEvent("tm:signed", { bubbles: true, detail: { strokes } }));
      return true;
    }

    if (clearBtn) clearBtn.addEventListener("click", clear);
    if (confirmBtn) confirmBtn.addEventListener("click", confirm);
    el._tmSigPad = { clear, confirm };
    return el._tmSigPad;
  }

  /* ------------------------------------------------------------------------
     TM-109: Cursor-Following Matte Optical Spotlight Card
     ------------------------------------------------------------------------ */
  function createSpotlightCard(el) {
    if (el._tmSpotlightCard) return el._tmSpotlightCard;
    const coordEl = el.querySelector(".tm-sl-coord");

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
      const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
      el.style.setProperty("--tm-sx", `${x}%`);
      el.style.setProperty("--tm-sy", `${y}%`);
      if (coordEl) coordEl.textContent = `FOCUS ${x}% , ${y}%`;
    });

    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--tm-sx", "50%");
      el.style.setProperty("--tm-sy", "50%");
    });

    el._tmSpotlightCard = { reset() { el.style.setProperty("--tm-sx", "50%"); el.style.setProperty("--tm-sy", "50%"); } };
    return el._tmSpotlightCard;
  }

  /* ------------------------------------------------------------------------
     TM-110: Dual-Row Opposing Tilted Nameplate Marquee
     ------------------------------------------------------------------------ */
  function createMarquee3d(el) {
    if (el._tmMarquee3d) return el._tmMarquee3d;
    el.querySelectorAll(".tm-m3d-row").forEach((row) => {
      if (!row.dataset.duped) {
        row.innerHTML += row.innerHTML;
        row.dataset.duped = "1";
      }
    });
    if (prefersReducedMotion()) el.classList.add("is-paused");

    function toggle() {
      const paused = el.classList.toggle("is-paused");
      return !paused;
    }

    el._tmMarquee3d = { toggle };
    return el._tmMarquee3d;
  }

  /* ------------------------------------------------------------------------
     TM-111: Multi-Layer BIM / Floor Cross-Section Stack Viewer
     ------------------------------------------------------------------------ */
  function createSliceScrubber(el) {
    if (el._tmSliceScrubber) return el._tmSliceScrubber;
    const layers = Array.from(el.querySelectorAll(".tm-sc-layer"));
    const range = el.querySelector(".tm-sc-range");
    const outEl = el.querySelector(".tm-sc-out");

    function select(idx) {
      const clamped = Math.max(0, Math.min(layers.length - 1, Number(idx)));
      layers.forEach((l, i) => l.classList.toggle("is-active", i === clamped));
      if (range) range.value = String(clamped);
      if (outEl && layers[clamped]) outEl.textContent = layers[clamped].dataset.info || layers[clamped].textContent.trim();
      el.dispatchEvent(new CustomEvent("tm:slice", { bubbles: true, detail: { index: clamped } }));
    }

    layers.forEach((l, i) => l.addEventListener("click", () => select(i)));
    if (range) {
      range.max = String(Math.max(0, layers.length - 1));
      range.addEventListener("input", () => select(Number(range.value)));
    }

    select(Number(el.dataset.tmIndex || 1));
    el._tmSliceScrubber = { select };
    return el._tmSliceScrubber;
  }

  /* ------------------------------------------------------------------------
     TM-112: State-Transition Audit Timeline Replay
     ------------------------------------------------------------------------ */
  function createAuditTrail(el) {
    if (el._tmAuditTrail) return el._tmAuditTrail;
    const steps = Array.from(el.querySelectorAll(".tm-at-step"));
    const playBtn = el.querySelector("[data-at='play']");
    const stepBtn = el.querySelector("[data-at='step']");
    const statusEl = el.querySelector(".tm-at-status");
    let cur = 0;
    let timer = null;

    function render() {
      steps.forEach((s, i) => {
        s.classList.toggle("is-done", i < cur);
        s.classList.toggle("is-current", i === cur);
      });
      if (statusEl) statusEl.textContent = `步驟 ${cur + 1} / ${steps.length}`;
      el.dispatchEvent(new CustomEvent("tm:audit-step", { bubbles: true, detail: { index: cur } }));
    }

    function next() {
      cur = (cur + 1) % Math.max(1, steps.length);
      render();
    }

    function togglePlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
        if (playBtn) playBtn.textContent = "▶ 回放";
      } else {
        if (playBtn) playBtn.textContent = "❚❚ 暫停";
        timer = setInterval(next, 950);
      }
    }

    if (stepBtn) stepBtn.addEventListener("click", next);
    if (playBtn) playBtn.addEventListener("click", togglePlay);
    render();
    el._tmAuditTrail = { next, togglePlay };
    return el._tmAuditTrail;
  }

  /* ------------------------------------------------------------------------
     TM-113: Draggable Responsive Breakpoint Resizer Box
     ------------------------------------------------------------------------ */
  function createResizerBox(el) {
    if (el._tmResizerBox) return el._tmResizerBox;
    const stage = el.querySelector(".tm-rz-stage");
    const frame = el.querySelector(".tm-rz-frame");
    const handle = el.querySelector(".tm-rz-handle");
    const readEl = el.querySelector(".tm-rz-read");
    if (!stage || !frame) return null;

    function setPct(pct) {
      const clamped = Math.max(38, Math.min(96, Math.round(pct)));
      frame.style.width = `${clamped}%`;
      const bp = clamped < 55 ? "SM 單欄" : clamped < 78 ? "MD 雙欄" : "LG 三欄";
      if (readEl) readEl.textContent = `${clamped}% · ${bp}`;
      el.dispatchEvent(new CustomEvent("tm:resize-box", { bubbles: true, detail: { pct: clamped, bp } }));
    }

    let dragging = false;
    if (handle) {
      handle.addEventListener("pointerdown", (e) => {
        dragging = true;
        handle.setPointerCapture(e.pointerId);
      });
      handle.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const rect = stage.getBoundingClientRect();
        setPct(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
      });
      handle.addEventListener("pointerup", () => { dragging = false; });
      handle.addEventListener("pointercancel", () => { dragging = false; });
    }

    el.querySelectorAll(".tm-rz-btn").forEach((b) => {
      b.addEventListener("click", () => setPct(Number(b.dataset.pct || 78)));
    });

    setPct(78);
    el._tmResizerBox = { setPct };
    return el._tmResizerBox;
  }

  /* ------------------------------------------------------------------------
     TM-114: Slatted Louver Shutter Reveal Panel
     ------------------------------------------------------------------------ */
  function createGlassShutter(el) {
    if (el._tmGlassShutter) return el._tmGlassShutter;
    const slatsWrap = el.querySelector(".tm-gs-slats");
    const tagEl = el.querySelector(".tm-gs-tag");
    if (slatsWrap && !slatsWrap.children.length) {
      for (let i = 0; i < 6; i += 1) {
        const s = document.createElement("span");
        s.className = "tm-gs-slat";
        s.style.setProperty("--tm-sd", `${i * 34}ms`);
        slatsWrap.appendChild(s);
      }
    }

    function setOpen(open) {
      el.classList.toggle("is-open", open);
      el.setAttribute("aria-expanded", open ? "true" : "false");
      if (tagEl) tagEl.textContent = open ? "收合百葉" : "展開檢視";
      el.dispatchEvent(new CustomEvent("tm:shutter", { bubbles: true, detail: { open } }));
    }

    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.addEventListener("click", () => setOpen(!el.classList.contains("is-open")));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(!el.classList.contains("is-open"));
      }
    });

    setOpen(el.classList.contains("is-open"));
    el._tmGlassShutter = { setOpen, toggle: () => setOpen(!el.classList.contains("is-open")) };
    return el._tmGlassShutter;
  }

  function init(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-tm-odometer]").forEach(createOdometer);
    scope.querySelectorAll("[data-tm-splitflap]").forEach(createSplitFlap);
    scope.querySelectorAll("[data-tm-gauge]").forEach(createGauge);
    scope.querySelectorAll("[data-tm-detent]").forEach(createDetent);
    scope.querySelectorAll("[data-tm-scrubber]").forEach(createScrubber);
    scope.querySelectorAll("[data-tm-hold]").forEach(createHoldGuard);
    scope.querySelectorAll("[data-tm-toggle-guard]").forEach(createToggleGuard);
    scope.querySelectorAll("[data-tm-knob]").forEach(createKnob);
    scope.querySelectorAll("[data-tm-fader]").forEach(createFader);
    scope.querySelectorAll("[data-tm-drawer-stack]").forEach(createDrawerStack);
    scope.querySelectorAll("[data-tm-toast-stack]").forEach(createToastStack);
    scope.querySelectorAll("[data-tm-punch-list]").forEach(createPunchList);
    scope.querySelectorAll("[data-tm-vu-bar]").forEach(createVuBar);
    scope.querySelectorAll("[data-tm-stamp]").forEach(createStamp);
    scope.querySelectorAll("[data-tm-slide-lock]").forEach(createSlideLock);
    scope.querySelectorAll("[data-tm-thumbwheel]").forEach(createThumbwheel);
    scope.querySelectorAll("[data-tm-rocker]").forEach(createRocker);
    scope.querySelectorAll("[data-tm-rail-stepper]").forEach(createRailStepper);
    scope.querySelectorAll("[data-tm-tab-bar]").forEach(createTabBar);
    scope.querySelectorAll("[data-tm-curtain]").forEach(createCurtain);
    scope.querySelectorAll("[data-tm-slide-panel]").forEach(createSlidePanel);
    scope.querySelectorAll("[data-tm-flip-card]").forEach(createFlipCard);
    scope.querySelectorAll("[data-tm-copy-key]").forEach(createCopyKey);
    scope.querySelectorAll("[data-tm-liquid-bar]").forEach(createLiquidBar);
    scope.querySelectorAll("[data-tm-spark-tape]").forEach(createSparkTape);
    scope.querySelectorAll("[data-tm-annunciator]").forEach(createAnnunciator);
    scope.querySelectorAll("[data-tm-pin-keypad]").forEach(createPinKeypad);
    scope.querySelectorAll("[data-tm-dual-key]").forEach(createDualKey);
    scope.querySelectorAll("[data-tm-drum-picker]").forEach(createDrumPicker);
    scope.querySelectorAll("[data-tm-matrix-pad]").forEach(createMatrixPad);
    scope.querySelectorAll("[data-tm-command-bar]").forEach(createCommandBar);
    scope.querySelectorAll("[data-tm-crumb-trail]").forEach(createCrumbTrail);
    scope.querySelectorAll("[data-tm-split-pane]").forEach(createSplitPane);
    scope.querySelectorAll("[data-tm-file-drop]").forEach(createFileDrop);
    scope.querySelectorAll("[data-tm-progress-strip]").forEach(createProgressStrip);
    scope.querySelectorAll("[data-tm-tag-rack]").forEach(createTagRack);
    scope.querySelectorAll("[data-tm-dock]").forEach(createDock);
    scope.querySelectorAll("[data-tm-magnetic]").forEach(createMagnetic);
    scope.querySelectorAll("[data-tm-morph-bar]").forEach(createMorphBar);
    scope.querySelectorAll("[data-tm-reorder-list]").forEach(createReorderList);
    scope.querySelectorAll("[data-tm-tilt-plate]").forEach(createTiltPlate);
    scope.querySelectorAll("[data-tm-radial-dial]").forEach(createRadialDial);
    scope.querySelectorAll("[data-tm-scramble]").forEach(createScramble);
    scope.querySelectorAll("[data-tm-icon-morph]").forEach(createIconMorph);
    scope.querySelectorAll("[data-tm-scroll-fade]").forEach(createScrollFade);
    scope.querySelectorAll("[data-tm-sort-table]").forEach(createSortTable);
    scope.querySelectorAll("[data-tm-gantt-scrub]").forEach(createGanttScrub);
    scope.querySelectorAll("[data-tm-tree-view]").forEach(createTreeView);
    scope.querySelectorAll("[data-tm-flow-beam]").forEach(createFlowBeam);
    scope.querySelectorAll("[data-tm-ring-gauge]").forEach(createRingGauge);
    scope.querySelectorAll("[data-tm-heatmap]").forEach(createHeatmap);
    scope.querySelectorAll("[data-tm-bar-chart]").forEach(createBarChart);
    scope.querySelectorAll("[data-tm-diff-ledger]").forEach(createDiffLedger);
    scope.querySelectorAll("[data-tm-pin-map]").forEach(createPinMap);
    scope.querySelectorAll("[data-tm-terminal]").forEach(createTerminal);
    scope.querySelectorAll("[data-tm-inline-edit]").forEach(createInlineEdit);
    scope.querySelectorAll("[data-tm-otp-cells]").forEach(createOtpCells);
    scope.querySelectorAll("[data-tm-countdown]").forEach(createCountdown);
    scope.querySelectorAll("[data-tm-undo-bar]").forEach(createUndoBar);
    scope.querySelectorAll("[data-tm-ticker-strip]").forEach(createTickerStrip);
    scope.querySelectorAll("[data-tm-card-deck]").forEach(createCardDeck);
    scope.querySelectorAll("[data-tm-loupe-zoom]").forEach(createLoupeZoom);
    scope.querySelectorAll("[data-tm-code-block]").forEach(createCodeBlock);
    scope.querySelectorAll("[data-tm-kanban-mini]").forEach(createKanbanMini);
    scope.querySelectorAll("[data-tm-mini-cal]").forEach(createMiniCal);
    scope.querySelectorAll("[data-tm-kbd-hud]").forEach(createKbdHud);
    scope.querySelectorAll("[data-tm-letter-swap]").forEach(createLetterSwap);
    scope.querySelectorAll("[data-tm-underline-sweep]").forEach(createUnderlineSweep);
    scope.querySelectorAll("[data-tm-swatch-bar]").forEach(createSwatchBar);
    scope.querySelectorAll("[data-tm-waveform]").forEach(createWaveform);
    scope.querySelectorAll("[data-tm-currency-flow]").forEach(createCurrencyFlow);
    scope.querySelectorAll("[data-tm-avatar-pile]").forEach(createAvatarPile);
    scope.querySelectorAll("[data-tm-folder-peek]").forEach(createFolderPeek);
    scope.querySelectorAll("[data-tm-pin-list]").forEach(createPinList);
    scope.querySelectorAll("[data-tm-exposure-ruler]").forEach(createExposureRuler);
    scope.querySelectorAll("[data-tm-hover-rail]").forEach(createHoverRail);
    scope.querySelectorAll("[data-tm-duration-dial]").forEach(createDurationDial);
    scope.querySelectorAll("[data-tm-elastic-slider]").forEach(createElasticSlider);
    scope.querySelectorAll("[data-tm-context-meter]").forEach(createContextMeter);
    scope.querySelectorAll("[data-tm-accordion-strip]").forEach(createAccordionStrip);
    scope.querySelectorAll("[data-tm-status-btn]").forEach(createStatusBtn);
    scope.querySelectorAll("[data-tm-matrix-pulse]").forEach(createMatrixPulse);
    scope.querySelectorAll("[data-tm-count-badge]").forEach(createCountBadge);
    scope.querySelectorAll("[data-tm-ticket-stub]").forEach(createTicketStub);
    scope.querySelectorAll("[data-tm-uptime-track]").forEach(createUptimeTrack);
    scope.querySelectorAll("[data-tm-bullet-chart]").forEach(createBulletChart);
    scope.querySelectorAll("[data-tm-funnel-steps]").forEach(createFunnelSteps);
    scope.querySelectorAll("[data-tm-radar-sweep]").forEach(createRadarSweep);
    scope.querySelectorAll("[data-tm-ecg-trace]").forEach(createEcgTrace);
    scope.querySelectorAll("[data-tm-delta-pill]").forEach(createDeltaPill);
    scope.querySelectorAll("[data-tm-chrono-watch]").forEach(createChronoWatch);
    scope.querySelectorAll("[data-tm-patch-matrix]").forEach(createPatchMatrix);
    scope.querySelectorAll("[data-tm-compass-dial]").forEach(createCompassDial);
    scope.querySelectorAll("[data-tm-dip-bank]").forEach(createDipBank);
    scope.querySelectorAll("[data-tm-eq-bank]").forEach(createEqBank);
    scope.querySelectorAll("[data-tm-contact-sheet]").forEach(createContactSheet);
    scope.querySelectorAll("[data-tm-minimap]").forEach(createMinimap);
    scope.querySelectorAll("[data-tm-toc-rail]").forEach(createTocRail);
    scope.querySelectorAll("[data-tm-search-hl]").forEach(createSearchHl);
    scope.querySelectorAll("[data-tm-footnote-pop]").forEach(createFootnotePop);
    scope.querySelectorAll("[data-tm-redaction]").forEach(createRedaction);
    scope.querySelectorAll("[data-tm-hotkey-seq]").forEach(createHotkeySeq);
    scope.querySelectorAll("[data-tm-strength-bar]").forEach(createStrengthBar);
    scope.querySelectorAll("[data-tm-tri-check]").forEach(createTriCheck);
    scope.querySelectorAll("[data-tm-rate-scale]").forEach(createRateScale);
    scope.querySelectorAll("[data-tm-chip-input]").forEach(createChipInput);
    scope.querySelectorAll("[data-tm-split-btn]").forEach(createSplitBtn);
    scope.querySelectorAll("[data-tm-sig-pad]").forEach(createSigPad);
    scope.querySelectorAll("[data-tm-spotlight-card]").forEach(createSpotlightCard);
    scope.querySelectorAll("[data-tm-marquee-3d]").forEach(createMarquee3d);
    scope.querySelectorAll("[data-tm-slice-scrubber]").forEach(createSliceScrubber);
    scope.querySelectorAll("[data-tm-audit-trail]").forEach(createAuditTrail);
    scope.querySelectorAll("[data-tm-resizer-box]").forEach(createResizerBox);
    scope.querySelectorAll("[data-tm-glass-shutter]").forEach(createGlassShutter);
  }

  return {
    init,
    createSpring,
    createOdometer,
    createSplitFlap,
    createGauge,
    createDetent,
    createScrubber,
    createHoldGuard,
    createToggleGuard,
    createKnob,
    createFader,
    createDrawerStack,
    createToastStack,
    createPunchList,
    createVuBar,
    createStamp,
    createSlideLock,
    createThumbwheel,
    createRocker,
    createRailStepper,
    createTabBar,
    createCurtain,
    createSlidePanel,
    createFlipCard,
    createCopyKey,
    createLiquidBar,
    createSparkTape,
    createAnnunciator,
    createPinKeypad,
    createDualKey,
    createDrumPicker,
    createMatrixPad,
    createCommandBar,
    createCrumbTrail,
    createSplitPane,
    createFileDrop,
    createProgressStrip,
    createTagRack,
    createDock,
    createMagnetic,
    createMorphBar,
    createReorderList,
    createTiltPlate,
    createRadialDial,
    createScramble,
    createIconMorph,
    createScrollFade,
    createSortTable,
    createGanttScrub,
    createTreeView,
    createFlowBeam,
    createRingGauge,
    createHeatmap,
    createBarChart,
    createDiffLedger,
    createPinMap,
    createTerminal,
    createInlineEdit,
    createOtpCells,
    createCountdown,
    createUndoBar,
    createTickerStrip,
    createCardDeck,
    createLoupeZoom,
    createCodeBlock,
    createKanbanMini,
    createMiniCal,
    createKbdHud,
    createLetterSwap,
    createUnderlineSweep,
    createSwatchBar,
    createWaveform,
    createCurrencyFlow,
    createAvatarPile,
    createFolderPeek,
    createPinList,
    createExposureRuler,
    createHoverRail,
    createDurationDial,
    createElasticSlider,
    createContextMeter,
    createAccordionStrip,
    createStatusBtn,
    createMatrixPulse,
    createCountBadge,
    createTicketStub,
    createUptimeTrack,
    createBulletChart,
    createFunnelSteps,
    createRadarSweep,
    createEcgTrace,
    createDeltaPill,
    createChronoWatch,
    createPatchMatrix,
    createCompassDial,
    createDipBank,
    createEqBank,
    createContactSheet,
    createMinimap,
    createTocRail,
    createSearchHl,
    createFootnotePop,
    createRedaction,
    createHotkeySeq,
    createStrengthBar,
    createTriCheck,
    createRateScale,
    createChipInput,
    createSplitBtn,
    createSigPad,
    createSpotlightCard,
    createMarquee3d,
    createSliceScrubber,
    createAuditTrail,
    createResizerBox,
    createGlassShutter,
  };
});
