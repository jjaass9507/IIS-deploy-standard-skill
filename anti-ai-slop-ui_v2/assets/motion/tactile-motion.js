/**
 * Tactile Motion Asset Library (tactile-motion.js)
 * Zero-dependency vanilla JS controllers for physical & mechanical UI widgets.
 *
 * Works in plain HTML/Flask/FastAPI templates or React/Vue wrappers:
 *   TactileMotion.init(document);
 *
 * Widgets initialized via data-tm-* attributes:
 *   - [data-tm-odometer]   : Per-digit mechanical carry-drum counter
 *   - [data-tm-splitflap]  : 3D mechanical split-flap character cells
 *   - [data-tm-gauge]      : Hooke's-law spring-damped dial needle & vernier cursor
 *   - [data-tm-detent]     : Multi-position detent switch with clip-path overlay
 *   - [data-tm-scrubber]   : Pointer-captured vernier ruler numeric scrubber
 *   - [data-tm-hold]       : Hold-to-confirm guarded safety actuator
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
     1. Mechanical Carry-Drum Odometer
     ------------------------------------------------------------------------ */
  function createOdometer(el) {
    function render(valueStr) {
      const chars = String(valueStr).split("");
      const existing = Array.from(el.children);
      const sameShape =
        existing.length === chars.length &&
        chars.every((ch, idx) => {
          const isDigit = /\d/.test(ch);
          return existing[idx].classList.contains(isDigit ? "tm-odo-col" : "tm-odo-sep");
        });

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
          const ribbon = node.querySelector(".tm-odo-ribbon");
          const digit = Number(ch);
          ribbon.style.transform = "translateY(-" + digit * 10 + "%)";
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
     2. 3D Mechanical Split-Flap Display
     ------------------------------------------------------------------------ */
  const FLAP_ALPHABET = " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-./:%";

  function createSplitFlap(el) {
    const length = Number(el.dataset.tmLength || (el.dataset.tmValue || el.textContent.trim()).length || 6);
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
              const next = FLAP_ALPHABET[(cur + 3 + idx) % FLAP_ALPHABET.length];
              item.ch.textContent = next;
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
     3. Velocity-Preserving Spring-Damped Analog Needle & Vernier Gauge
     ------------------------------------------------------------------------ */
  function createGauge(el) {
    const min = Number(el.dataset.tmMin || 0);
    const max = Number(el.dataset.tmMax || 100);
    const unit = el.dataset.tmUnit || "%";
    const stiffness = Number(el.dataset.tmStiffness || 170);
    const damping = Number(el.dataset.tmDamping || 19);

    const needle = el.querySelector(".tm-gauge-needle");
    const cursor = el.querySelector(".tm-vernier-cursor");
    const rail = el.querySelector(".tm-vernier-rail");
    const valNode = el.querySelector(".tm-gauge-value");

    let current = Number(el.dataset.tmValue || 65);
    let target = current;
    let velocity = 0;
    let rafId = null;
    let lastTs = 0;

    function applyVisual(val) {
      const clamped = Math.max(min, Math.min(max, val));
      const ratio = (clamped - min) / (max - min || 1);
      const deg = -75 + ratio * 150;
      if (needle) {
        needle.style.transform = "rotate(" + deg.toFixed(2) + "deg)";
      }
      if (cursor && rail) {
        const railWidth = rail.clientWidth || 200;
        cursor.style.transform = "translateX(" + (ratio * railWidth).toFixed(1) + "px)";
      }
      if (valNode) {
        valNode.textContent = clamped.toFixed(1) + unit;
      }
    }

    function step(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.032, (ts - lastTs) / 1000);
      lastTs = ts;

      const force = -stiffness * (current - target) - damping * velocity;
      velocity += force * dt;
      current += velocity * dt;
      applyVisual(current);

      if (Math.abs(target - current) > 0.04 || Math.abs(velocity) > 0.08) {
        rafId = requestAnimationFrame(step);
      } else {
        current = target;
        velocity = 0;
        applyVisual(current);
        rafId = null;
        lastTs = 0;
      }
    }

    function setTarget(nextVal) {
      target = Math.max(min, Math.min(max, Number(nextVal)));
      el.dataset.tmValue = String(target);
      if (prefersReducedMotion()) {
        current = target;
        velocity = 0;
        applyVisual(current);
        return;
      }
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(step);
      }
    }

    applyVisual(current);
    el._tmGauge = { set: setTarget };
    return el._tmGauge;
  }

  /* ------------------------------------------------------------------------
     4. Multi-Position Detent Selector with Clip-Path Overlay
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
     5. Scrubbable Vernier Ruler Numeric Input (Pointer Capture + Friction)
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
    let tapeOffset = 0;

    el.tabIndex = 0;
    el.setAttribute("role", "slider");
    el.setAttribute("aria-valuemin", String(min));
    el.setAttribute("aria-valuemax", String(max));

    function update(next, deltaPx) {
      /* Boundary damping friction rather than hard jarring stop */
      let clamped = next;
      if (next > max) clamped = max;
      if (next < min) clamped = min;
      const snapped = Math.round(clamped / stepSize) * stepSize;
      value = Number(snapped.toFixed(decimals));

      if (valNode) valNode.textContent = value.toFixed(decimals) + unit;
      if (tape) {
        tapeOffset = ((deltaPx || (value - min) * 4) % 30);
        tape.style.transform = "translateX(" + (-tapeOffset).toFixed(1) + "px)";
      }
      el.dataset.tmValue = String(value);
      el.setAttribute("aria-valuenow", String(value));
      el.dispatchEvent(new CustomEvent("tm:scrub", { bubbles: true, detail: { value } }));
    }

    el.addEventListener("pointerdown", (e) => {
      if (activePointer !== null) return; /* Multi-touch protection */
      activePointer = e.pointerId;
      startX = e.clientX;
      startVal = value;
      el.classList.add("is-scrubbing");
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== activePointer) return;
      const dx = e.clientX - startX;
      const sensitivity = e.shiftKey ? 0.08 : 0.32;
      update(startVal + dx * sensitivity * stepSize, dx * 0.65);
    });

    function release(e) {
      if (e.pointerId !== activePointer) return;
      activePointer = null;
      el.classList.remove("is-scrubbing");
    }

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
     6. Hold-to-Confirm Guarded Safety Actuator (clip-path sweep)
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

    el.appendChild(baseText);
    el.appendChild(fill);

    let timer = null;
    let confirmed = false;

    function reset() {
      confirmed = false;
      el.classList.remove("is-confirmed", "is-holding");
      baseText.textContent = defaultLabel;
      fill.textContent = defaultLabel;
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
        baseText.textContent = confirmLabel;
        fill.textContent = confirmLabel;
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

  function init(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-tm-odometer]").forEach(createOdometer);
    scope.querySelectorAll("[data-tm-splitflap]").forEach(createSplitFlap);
    scope.querySelectorAll("[data-tm-gauge]").forEach(createGauge);
    scope.querySelectorAll("[data-tm-detent]").forEach(createDetent);
    scope.querySelectorAll("[data-tm-scrubber]").forEach(createScrubber);
    scope.querySelectorAll("[data-tm-hold]").forEach(createHoldGuard);
  }

  return {
    init,
    createOdometer,
    createSplitFlap,
    createGauge,
    createDetent,
    createScrubber,
    createHoldGuard,
  };
});
