/**
 * Tactile Motion Asset Library (tactile-motion.js) — 12 Physical UI Mechanisms
 * Zero-dependency vanilla JS controllers + reusable Hooke's-law spring engine.
 *
 * Works in plain HTML/Flask/FastAPI templates or React/Vue wrappers:
 *   TactileMotion.init(document);
 *
 * Widgets (TM-01 ~ TM-12):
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
  };
});
