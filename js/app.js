(function () {
  "use strict";

  const STORAGE_KEY = "omni-purify-settings-v1";
  const PIN_KEY = "omni-purify-pin-v1";
  const ONBOARD_KEY = "omni-purify-onboard-v1";
  const $ = (id) => document.getElementById(id);

  const el = {
    howDetails: $("howDetails"),
    dropzone: $("dropzone"),
    file: $("file"),
    fileCard: $("fileCard"),
    fileName: $("fileName"),
    fileSize: $("fileSize"),
    fileDims: $("fileDims"),
    detectBadge: $("detectBadge"),
    fileWarning: $("fileWarning"),
    resetBtn: $("resetBtn"),
    batchCard: $("batchCard"),
    batchList: $("batchList"),
    batchStatus: $("batchStatus"),
    batchCounts: $("batchCounts"),
    batchError: $("batchError"),
    batchOverall: $("batchOverall"),
    batchStop: $("batchStop"),
    batchSaveDir: $("batchSaveDir"),
    batchRetryFailed: $("batchRetryFailed"),
    batchDownloadAll: $("batchDownloadAll"),
    batchClear: $("batchClear"),
    batchDlNote: $("batchDlNote"),
    pasteBtn: $("pasteBtn"),
    pasteBtnLabel: $("pasteBtnLabel"),
    pasteHint: $("pasteHint"),
    dzMain: $("dzMain"),
    dzSub: $("dzSub"),
    mobileNote: $("mobileNote"),
    supportCard: $("supportCard"),
    supportTitle: $("supportTitle"),
    supportBody: $("supportBody"),
    supportList: $("supportList"),
    shareBtn: $("shareBtn"),
    batchNote: $("batchNote"),
    previewBtn: $("previewBtn"),
    detectBtn: $("detectBtn"),
    cleanPreviewBtn: $("cleanPreviewBtn"),
    cleanPreview: $("cleanPreview"),
    runBtn: $("runBtn"),
    canvasBox: $("canvasBox"),
    canvas: $("preview"),
    compare: $("compare"),
    compareRange: $("compareRange"),
    compareHint: $("compareHint"),
    afterTag: $("afterTag"),
    zoomBtn: $("zoomBtn"),
    zoomLabel: $("zoomLabel"),
    viewModes: $("viewModes"),
    modeBtns: Array.from(document.querySelectorAll("#viewModes .mode-btn")),
    peekBtn: $("peekBtn"),
    pinPickBtn: $("pinPickBtn"),
    pinPickLabel: $("pinPickLabel"),
    pinLayer: $("pinLayer"),
    pinBox: $("pinBox"),
    pinLabel: $("pinLabel"),
    pinHandle: $("pinHandle"),
    frameTime: $("frameTime"),
    frameTimeVal: $("frameTimeVal"),
    detectStatus: $("detectStatus"),
    detectStatusIcon: $("detectStatusIcon"),
    detectStatusText: $("detectStatusText"),
    scorePanel: $("scorePanel"),
    scorePick: $("scorePick"),
    scoreFillOld: $("scoreFillOld"),
    scoreFillNew: $("scoreFillNew"),
    scoreFillVeo: $("scoreFillVeo"),
    scoreValOld: $("scoreValOld"),
    scoreValNew: $("scoreValNew"),
    scoreValVeo: $("scoreValVeo"),
    scoreConfidence: $("scoreConfidence"),
    progressBox: $("progressBox"),
    stage: $("stage"),
    percent: $("percent"),
    barFill: $("barFill"),
    progressMeta: $("progressMeta"),
    cancelRunBtn: $("cancelRunBtn"),
    engineLog: $("engineLog"),
    result: $("result"),
    resultVideo: $("resultVideo"),
    resultOriginal: $("resultOriginal"),
    resultOriginalWrap: $("resultOriginalWrap"),
    resultCompareBtn: $("resultCompareBtn"),
    resultChips: $("resultChips"),
    download: $("download"),
    resultSize: $("resultSize"),
    againBtn: $("againBtn"),
    topProgress: $("topProgress"),
    dropOverlay: $("dropOverlay"),
    error: $("error"),
    presetButtons: $("presetButtons"),
    tuneBox: $("tuneBox"),
    presetBadge: $("presetBadge"),
    customBadge: $("customBadge"),
    presetHelp: $("presetHelp"),
    unsavedPill: $("unsavedPill"),
    engineMode: $("engineMode"),
    bitrateMult: $("bitrateMult"),
    strength: $("strength"),
    strengthVal: $("strengthVal"),
    edgeMode: $("edgeMode"),
    cleanup: $("cleanup"),
    cleanupVal: $("cleanupVal"),
    pinPosition: $("pinPosition"),
    posDx: $("posDx"),
    posDy: $("posDy"),
    posSize: $("posSize"),
    forceRun: $("forceRun"),
    applyBtn: $("applyBtn"),
    applyStatus: $("applyStatus"),
    resetSettingsBtn: $("resetSettingsBtn"),
    debugLog: $("debugLog"),
    srStatus: $("srStatus"),
    progressBar: $("progressBar"),
    startGuide: $("startGuide"),
    startGuideDismiss: $("startGuideDismiss"),
    shortcutHint: $("shortcutHint"),
    pinMemoryNote: $("pinMemoryNote"),
    forgetPinBtn: $("forgetPinBtn"),
    downloadNote: $("downloadNote"),
    resultNudge: $("resultNudge"),
    loopBtn: $("loopBtn"),
    bumpStrength: $("bumpStrength"),
    bumpCleanup: $("bumpCleanup"),
    adjustPinBtn: $("adjustPinBtn"),
    mobileBar: $("mobileBar"),
    mobileBarText: $("mobileBarText"),
    mobileBarDot: $("mobileBarDot"),
    mobileBarAction: $("mobileBarAction"),
    mobileBarDownload: $("mobileBarDownload"),
  };

  const STAGE_LABELS = {
    detect: "Scanning frames for the watermark…",
    demux: "Reading video…",
    analyze: "Locating the watermark…",
    process: "Erasing watermark, frame by frame…",
    mux: "Packaging the clean video…",
    done: "Done",
  };

  const STATUS_ICONS = {
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v5.5M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  };

  let currentFile = null;
  let currentBuffer = null;
  let resultUrl = null;
  let resultShareFile = null;
  let resultOriginalUrl = null;
  let previewImage = null;
  let previewDims = null;
  let busy = false;
  let previewToken = 0;   // cancels an auto-preview when a new file is loaded
  let detection = null;   // cached __erasioDetect.detect() result for this file
  let batchItems = [];
  let batchRunning = false;
  let batchStopRequested = false;
  let newMaps = null;
  let canProcess = true;
  let lastProgressAt = Date.now();
  let stallNoticeAt = 0;
  let zoomed = false;
  let splitBeforeZoom = 50;
  let viewMode = "split";
  let panX = 0;
  let panY = 0;
  let panDrag = null;
  let lastPanTap = { t: 0, x: 0, y: 0 };
  let isPeeking = false;
  let pinArmed = false;
  let pinDrag = null;
  let pinRefreshTimer = 0;
  let scrubBubbleTimer = 0;
  let clipMeta = null;
  let savedSnapshot = null;
  let runState = null;
  let runTicker = null;
  let activeEngineJob = null;
  let batchDrag = null;
  let batchStallNote = "";
  let lastBatchLiveAt = 0;
  let batchThumbQueue = [];
  let batchThumbBusy = false;
  let batchStartedAt = 0;
  let videoSyncLock = false;
  let supportsDisplayTransition;
  let zoomScale = 1;
  let pinch = null;
  let loopOn = false;
  let loopStart = 0;
  let loopSeekAt = 0;
  let pinMemory = {};
  let pinMemoryDismissed = false;
  let pinMemoryApplied = false;
  let pinMemoryTimer = 0;
  let downloadStarted = false;
  let lastAnnouncedQuarter = -1;
  let resultEngineLabel = "";

  const isTouch = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  const mobileQuery = window.matchMedia ? window.matchMedia("(max-width: 900px)") : { matches: false };
  const caps = { base: false, decoder: null, encoder: null };
  const DRAG_HINT = isTouch
    ? "Swipe the handle to compare before and after."
    : "Drag the handle to compare before and after.";
  const ZOOM_HINT = isTouch
    ? " Pinch the frame to zoom into the corner."
    : " Toggle Zoom 3× to inspect the corner up close.";

  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  // Quality presets. Balanced mirrors the shipped defaults; Fast trades a
  // little detail for a smaller/faster encode; Max Quality raises the bitrate
  // and edge blend. Removal strength stays at Erasio's calibrated 1.00×.
  const PRESETS = {
    fast: {
      label: "Fast",
      bitrateMult: "0.8",
      strength: "1",
      edgeMode: "auto",
      cleanup: "0.5",
      help: "Smaller file and quicker encode — compact 0.8× bitrate.",
    },
    balanced: {
      label: "Balanced",
      bitrateMult: "1",
      strength: "1",
      edgeMode: "auto",
      cleanup: "0.6",
      help: "Balanced uses the default encode calibration.",
    },
    max: {
      label: "Max Quality",
      bitrateMult: "1.35",
      strength: "1",
      edgeMode: "auto",
      cleanup: "0.75",
      help: "Highest detail output — 1.35× bitrate with a stronger edge blend.",
    },
  };
  const DEFAULT_SETTINGS = Object.freeze({
    engineMode: "auto",
    bitrateMult: "1",
    strength: "1",
    edgeMode: "auto",
    cleanup: "0.6",
    forceRun: false,
  });

  // Erasio's shipped video defaults (Object.freeze `Ru` in the side panel).
  const settings = {
    logoVersion: "old",
    opacityMode: "auto",
    opacityCustom: 0.8,
    ceiling: 0.99,
    overlayValue: 255,
    edgeMode: "auto",
    edgeStrength: 0.6,
    edgeRadius: 2,
    edgePasses: 120,
    baseStrength: 1,
    bitrateMult: 1,
    maskScale: 1,
    maskPosition: null,
  };

  const debugLines = [];

  function dbg(line) {
    debugLines.push(line);
    if (debugLines.length > 60) debugLines.shift();
    el.debugLog.textContent = debugLines.join("\n");
  }

  function showError(message) {
    el.error.textContent = message;
    el.error.hidden = false;
  }

  function clearError() {
    el.error.hidden = true;
    el.error.textContent = "";
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(1) + " MB";
  }

  function formatClock(seconds) {
    let sec = Number(seconds);
    if (!isFinite(sec) || sec < 0) sec = 0;
    const total = Math.round(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }

  function formatEta(seconds) {
    if (seconds == null || !isFinite(seconds)) return null;
    return seconds < 1 ? "<1s" : formatClock(seconds);
  }

  // ---------- lightweight MP4 metadata probe ----------
  // Reads only the `moov` box through File.slice so the frame scrubber and ETAs
  // know duration / frame count / fps before anything is decoded or encoded.

  function fourcc(view, off) {
    return String.fromCharCode(
      view.getUint8(off), view.getUint8(off + 1), view.getUint8(off + 2), view.getUint8(off + 3)
    );
  }

  function eachBox(view, start, end, fn) {
    let off = start;
    let guard = 0;
    while (off + 8 <= end && guard++ < 4096) {
      let size = view.getUint32(off);
      const type = fourcc(view, off + 4);
      let header = 8;
      if (size === 1) {
        if (off + 16 > end) break;
        size = view.getUint32(off + 8) * 4294967296 + view.getUint32(off + 12);
        header = 16;
      } else if (size === 0) {
        size = end - off;
      }
      if (size < header || off + size > end) break;
      fn(type, off + header, off + size);
      off += size;
    }
  }

  function readTimeHeader(view, start, end) {
    if (start + 4 > end) return null;
    const version = view.getUint8(start);
    if (version === 1) {
      if (start + 32 > end) return null;
      return {
        timescale: view.getUint32(start + 20),
        duration: view.getUint32(start + 24) * 4294967296 + view.getUint32(start + 28),
      };
    }
    if (start + 20 > end) return null;
    return { timescale: view.getUint32(start + 12), duration: view.getUint32(start + 16) };
  }

  function parseMoov(buffer) {
    const view = new DataView(buffer);
    let movie = null;
    let videoFrames = 0;
    let videoTimescale = 0;
    let videoDuration = 0;
    eachBox(view, 0, view.byteLength, (type, start, end) => {
      if (type === "mvhd") {
        movie = readTimeHeader(view, start, end);
      } else if (type === "trak") {
        let isVideo = false;
        let frames = 0;
        let mdhd = null;
        eachBox(view, start, end, (t2, s2, e2) => {
          if (t2 !== "mdia") return;
          eachBox(view, s2, e2, (t3, s3, e3) => {
            if (t3 === "mdhd") {
              mdhd = readTimeHeader(view, s3, e3);
            } else if (t3 === "hdlr" && s3 + 12 <= e3) {
              if (fourcc(view, s3 + 8) === "vide") isVideo = true;
            } else if (t3 === "minf") {
              eachBox(view, s3, e3, (t4, s4, e4) => {
                if (t4 !== "stbl") return;
                eachBox(view, s4, e4, (t5, s5, e5) => {
                  if (t5 === "stsz" && s5 + 12 <= e5) frames = view.getUint32(s5 + 8);
                });
              });
            }
          });
        });
        if (isVideo) {
          if (frames) videoFrames = frames;
          if (mdhd) {
            videoTimescale = mdhd.timescale;
            videoDuration = mdhd.duration;
          }
        }
      }
    });
    const movieDur = movie && movie.timescale ? movie.duration / movie.timescale : 0;
    const videoDur = videoTimescale ? videoDuration / videoTimescale : 0;
    const duration = movieDur > 0 ? movieDur : videoDur;
    if (!(duration > 0) || !isFinite(duration)) return null;
    const frames = videoFrames || Math.max(1, Math.round(duration * 30));
    let fps = frames / duration;
    if (!isFinite(fps) || fps < 1 || fps > 240) fps = videoDur > 0 ? frames / videoDur : 30;
    if (!isFinite(fps) || fps < 1 || fps > 240) fps = 30;
    return { duration, frames, fps };
  }

  async function readClipMeta(file) {
    if (!file || typeof file.slice !== "function") return null;
    try {
      const size = file.size;
      let offset = 0;
      let guard = 0;
      while (offset + 8 <= size && guard++ < 512) {
        const head = await file.slice(offset, offset + 16).arrayBuffer();
        if (head.byteLength < 8) break;
        const hv = new DataView(head);
        let boxSize = hv.getUint32(0);
        const type = fourcc(hv, 4);
        let header = 8;
        if (boxSize === 1) {
          if (head.byteLength < 16) break;
          boxSize = hv.getUint32(8) * 4294967296 + hv.getUint32(12);
          header = 16;
        } else if (boxSize === 0) {
          boxSize = size - offset;
        }
        if (boxSize < header) break;
        if (type === "moov") {
          const body = await file.slice(offset + header, offset + Math.min(boxSize, size - offset)).arrayBuffer();
          return parseMoov(body);
        }
        offset += boxSize;
      }
    } catch (err) { /* metadata is a nicety, never block the file */ }
    return null;
  }

  // Probe whether display: none transitions actually animate on this engine
  // (Firefox parses transition-behavior: allow-discrete but hides immediately).
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || typeof window.CSS.supports !== "function" ||
        !window.CSS.supports("transition-behavior", "allow-discrete") || !document.body) {
      supportsDisplayTransition = false;
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function showElement(node) {
    if (!node) return;
    node.removeAttribute("data-closing");
    node.hidden = false;
  }

  async function hideElement(node) {
    if (!node || node.hidden) return;
    if (canTransitionDisplay()) {
      node.hidden = true;
      return;
    }
    node.setAttribute("data-closing", "");
    const animations = typeof node.getAnimations === "function" ? node.getAnimations() : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (node.hasAttribute("data-closing")) {
      node.removeAttribute("data-closing");
      node.hidden = true;
    }
  }

  // Turn engine errors into something actionable on a phone.
  function explainError(err) {
    const msg = err && err.message ? err.message : String(err);
    const low = msg.toLowerCase();
    if (low.includes("encoder") || low.includes("webcodecs")) {
      return msg + " — this browser cannot encode H.264. On iPhone use Safari with the latest " +
        "iOS; on Android use Chrome, Edge or Samsung Internet (Firefox Android is unsupported).";
    }
    if (low.includes("out of memory") || low.includes("allocation failed") ||
        low.includes("array buffer allocation") || low.includes("quota")) {
      return "The browser ran out of memory. Close other tabs, try a shorter or 720p clip, " +
        "keep the screen on and run it again. (" + msg + ")";
    }
    return msg;
  }

  function setDims(width, height) {
    if (!width || !height) return;
    el.fileDims.textContent = width + "×" + height;
    el.fileDims.hidden = false;
  }

  function setDetectStatus(kind, text) {
    el.detectStatus.hidden = false;
    el.detectStatus.className = "status " + (kind || "");
    el.detectStatusIcon.innerHTML = STATUS_ICONS[kind] || STATUS_ICONS.info;
    el.detectStatusText.textContent = text;
  }

  function setDetectBadge(d) {
    if (!el.detectBadge) return;
    if (!d) {
      el.detectBadge.hidden = true;
      return;
    }
    if (d.chosen === "veo") {
      el.detectBadge.textContent = "Veo wordmark";
      el.detectBadge.className = "chip accent";
    } else if (d.chosen === "diamond" && d.logo) {
      el.detectBadge.textContent = d.logo.family === "new" ? "2026 sparkle" : "Logo sparkle";
      el.detectBadge.className = "chip accent";
    } else {
      el.detectBadge.textContent = "No mark detected";
      el.detectBadge.className = "chip warn";
    }
    el.detectBadge.hidden = false;
  }

  // Before/after comparator: clip the cleaned layer from the left by `v`%.
  // The split % lives on the knob as a transient label while dragging.
  function setCompare(v, fromUser) {
    const value = Math.max(0, Math.min(100, Number(v) || 0));
    el.compare.style.setProperty("--split", value + "%");
    el.compareRange.value = String(value);
    const knob = el.compare.querySelector(".compare-knob");
    if (knob) knob.dataset.split = Math.round(value) + "%";
    if (fromUser) flashSplitBubble();
  }

  function flashSplitBubble() {
    el.compare.classList.add("is-scrubbing");
    clearTimeout(scrubBubbleTimer);
    scrubBubbleTimer = setTimeout(() => el.compare.classList.remove("is-scrubbing"), 900);
  }

  function updateZoomOrigin(box, width, height) {
    if (!el.compare) return;
    if (!box || !width || !height) {
      el.compare.style.setProperty("--zx", "88%");
      el.compare.style.setProperty("--zy", "88%");
      return;
    }
    const cx = Math.max(10, Math.min(95, ((box.x + box.w / 2) / width) * 100));
    const cy = Math.max(10, Math.min(95, ((box.y + box.h / 2) / height) * 100));
    el.compare.style.setProperty("--zx", cx.toFixed(1) + "%");
    el.compare.style.setProperty("--zy", cy.toFixed(1) + "%");
  }

  // ---------- compare view modes / zoom-pan / peek / pin overlay ----------

  function setViewMode(mode) {
    if (mode !== "before" && mode !== "split" && mode !== "after") mode = "split";
    viewMode = mode;
    if (el.compare) el.compare.dataset.view = mode;
    if (el.modeBtns) {
      el.modeBtns.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.view === mode)));
    }
  }

  function applyPan() {
    if (!el.compare) return;
    el.compare.style.setProperty("--pan-x", panX.toFixed(1) + "px");
    el.compare.style.setProperty("--pan-y", panY.toFixed(1) + "px");
  }

  function resetPan() {
    panX = 0;
    panY = 0;
    applyPan();
  }

  function clampPan() {
    const rect = el.compare.getBoundingClientRect();
    const w = rect.width || 1;
    const h = rect.height || 1;
    const zx = (parseFloat(el.compare.style.getPropertyValue("--zx")) || 88) / 100;
    const zy = (parseFloat(el.compare.style.getPropertyValue("--zy")) || 88) / 100;
    const ox = zx * w;
    const oy = zy * h;
    const s = Math.max(1, zoomScale);
    panX = clamp(panX, -(s - 1) * (w - ox), (s - 1) * ox);
    panY = clamp(panY, -(s - 1) * (h - oy), (s - 1) * oy);
    applyPan();
  }

  function stopPeek(e) {
    if (e && e.pointerId != null) {
      try { el.peekBtn.releasePointerCapture(e.pointerId); } catch (_) { /* not captured */ }
    }
    if (!isPeeking) return;
    isPeeking = false;
    el.compare.classList.remove("is-peeking");
    if (el.peekBtn) {
      el.peekBtn.setAttribute("aria-pressed", "false");
      el.peekBtn.classList.remove("is-active");
    }
  }

  function startPeek(e) {
    if (!el.canvasBox.classList.contains("has-after")) return;
    if (e) {
      e.preventDefault();
      if (e.pointerId != null) {
        try { el.peekBtn.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      }
    }
    if (isPeeking) return;
    isPeeking = true;
    el.compare.classList.add("is-peeking");
    el.peekBtn.setAttribute("aria-pressed", "true");
    el.peekBtn.classList.add("is-active");
  }

  function syncZoomLabel() {
    if (el.zoomLabel) {
      el.zoomLabel.textContent = zoomScale > 1.01 ? "Zoom " + zoomScale.toFixed(1) + "×" : "Zoom 1×";
    }
    if (el.zoomBtn) el.zoomBtn.setAttribute("aria-pressed", String(zoomed));
  }

  function applyZoomScale(scale) {
    zoomScale = clamp(Number(scale) || 1, 1, 5);
    el.compare.style.setProperty("--zoom", zoomScale.toFixed(3));
    syncZoomLabel();
  }

  function enterZoomMode(repositionSplit) {
    if (zoomed) return;
    zoomed = true;
    el.compare.classList.add("is-zoomed");
    stopPeek();
    if (repositionSplit && el.canvasBox.classList.contains("has-after")) {
      splitBeforeZoom = Number(el.compareRange.value) || 50;
      const zx = parseFloat(el.compare.style.getPropertyValue("--zx")) || 88;
      setCompare(zx);
    }
  }

  function setZoom(on, scale) {
    const next = !!on;
    if (next) {
      const wasZoomed = zoomed;
      enterZoomMode(!wasZoomed);
      if (!wasZoomed) {
        panX = 0;
        panY = 0;
        applyPan();
      }
      applyZoomScale(scale == null ? 3 : scale);
      panDrag = null;
      el.compare.classList.remove("is-panning");
      el.compareHint.textContent = isTouch
        ? "Zoomed " + zoomScale.toFixed(1) + "× — drag to pan, pinch to zoom, double-tap to reset."
        : "Zoomed " + zoomScale.toFixed(1) + "× — drag to pan, double-click to reset.";
      return;
    }
    if (!zoomed && zoomScale <= 1.01) return;
    zoomed = false;
    el.compare.classList.remove("is-zoomed", "is-panning");
    pinch = null;
    applyZoomScale(1);
    resetPan();
    if (el.canvasBox.classList.contains("has-after")) setCompare(splitBeforeZoom);
    el.compareHint.textContent = DRAG_HINT + ZOOM_HINT;
  }

  function updatePinPickUI() {
    if (!el.pinPickBtn) return;
    el.pinPickBtn.setAttribute("aria-pressed", String(pinArmed));
    el.compare.classList.toggle("is-pick-armed", pinArmed);
    if (el.pinPickLabel) {
      el.pinPickLabel.textContent = pinArmed ? (isTouch ? "Tap the mark" : "Click the mark") : "Pin mark";
    }
  }

  function setPinArmed(on) {
    const next = !!on && el.canvasBox.classList.contains("has-after");
    if (next && zoomed) setZoom(false);
    pinArmed = next;
    updatePinPickUI();
    if (pinArmed) {
      el.compareHint.textContent = isTouch
        ? "Tap the watermark on the frame to move the white pin there."
        : "Click the watermark on the frame to move the white pin there.";
    }
  }

  function pinSizeLimits(family, width, height) {
    const base = baseMaskSize(family, width, height);
    return {
      base,
      lo: Math.max(8, Math.round(base * 0.5)),
      hi: Math.max(8, Math.round(base * 3)),
    };
  }

  // What the overlay currently draws: the manual pin, or the detected mark.
  function currentPinOverlay() {
    if (!previewImage) return null;
    const width = (previewDims && previewDims.width) || previewImage.width;
    const height = (previewDims && previewDims.height) || previewImage.height;
    if (!width || !height) return null;
    if (el.pinPosition.checked) {
      const family = uiFamily();
      const base = baseMaskSize(family, width, height);
      const b = pinBox(width, height, base);
      return { x: b.x, y: b.y, w: b.size, h: b.size, width, height, manual: true, label: "Pinned · " + b.size + "px" };
    }
    if (detection && detection.chosen === "diamond" && detection.logo) {
      const l = detection.logo;
      return {
        x: l.x, y: l.y, w: l.side, h: l.side, width, height, manual: false,
        label: (l.family === "new" ? "2026" : "Logo") + " · " + l.side + "px",
      };
    }
    if (detection && detection.chosen === "veo" && detection.veo) {
      const v = detection.veo;
      return {
        x: v.x, y: v.y, w: v.width, h: v.height, width, height, manual: false,
        label: "Veo · " + v.width + "px",
      };
    }
    return null;
  }

  function syncPinOverlay() {
    if (!el.pinLayer || !el.pinBox) return;
    const info = currentPinOverlay();
    if (!info) {
      el.pinLayer.hidden = true;
      el.pinBox.hidden = true;
      el.pinLayer.classList.remove("is-manual");
      return;
    }
    el.pinLayer.hidden = false;
    el.pinBox.hidden = false;
    el.pinBox.style.left = ((info.x / info.width) * 100).toFixed(3) + "%";
    el.pinBox.style.top = ((info.y / info.height) * 100).toFixed(3) + "%";
    el.pinBox.style.width = ((info.w / info.width) * 100).toFixed(3) + "%";
    el.pinBox.style.height = ((info.h / info.height) * 100).toFixed(3) + "%";
    if (el.pinLabel) el.pinLabel.textContent = info.label;
    el.pinLayer.classList.toggle("is-manual", !!info.manual);
  }

  // ---------- saved pin per watermark family ----------

  function loadPinMemory() {
    try {
      const raw = localStorage.getItem(PIN_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      for (const family of ["old", "new"]) {
        const rec = saved[family];
        if (rec && isFinite(rec.dx) && isFinite(rec.dy) && isFinite(rec.scale)) {
          pinMemory[family] = {
            dx: clamp(Number(rec.dx), 0, 1),
            dy: clamp(Number(rec.dy), 0, 1),
            scale: clamp(Number(rec.scale), 0.5, 3),
            at: Number(rec.at) || 0,
          };
        }
      }
    } catch (err) { /* storage may be disabled */ }
    updatePinMemoryNote();
  }

  function updatePinMemoryNote() {
    if (!el.pinMemoryNote) return;
    const family = uiFamily();
    el.pinMemoryNote.hidden = !(pinMemory[family] && (family === "old" || family === "new"));
  }

  function savePinMemorySoon() {
    clearTimeout(pinMemoryTimer);
    pinMemoryTimer = setTimeout(savePinMemoryNow, 400);
  }

  function savePinMemoryNow() {
    if (!el.pinPosition.checked) return;
    const width = (previewDims && previewDims.width) || (previewImage && previewImage.width);
    const height = (previewDims && previewDims.height) || (previewImage && previewImage.height);
    if (!width || !height) return;
    const mode = el.engineMode.value;
    const family = mode === "auto" ? (detection && detection.family) : mode;
    if (family !== "old" && family !== "new") return;
    const base = baseMaskSize(family, width, height);
    if (!base) return;
    const box = pinBox(width, height, base);
    pinMemory[family] = {
      dx: Number((box.dx / width).toFixed(5)),
      dy: Number((box.dy / height).toFixed(5)),
      scale: Number((box.size / base).toFixed(4)),
      at: Date.now(),
    };
    try { localStorage.setItem(PIN_KEY, JSON.stringify(pinMemory)); } catch (err) { /* ignore */ }
    updatePinMemoryNote();
    dbg("pin saved for " + (family === "new" ? "2026 sparkle" : "logo") +
      ` (scale ${pinMemory[family].scale.toFixed(2)}×)`);
  }

  // Reuse the last manually placed pin for the same watermark family. The
  // offsets are stored as fractions of the frame, so 1080p clips inherit a
  // 720p pin (and the mask scale is stored relative to the calibrated base).
  function applyRememberedPin(d, force) {
    if (pinMemoryDismissed) return false;
    if (el.pinPosition.checked && !force) return false;
    const mode = el.engineMode.value;
    let family = null;
    if (mode === "old" || mode === "new") family = mode;
    else if (mode === "auto" && d && d.chosen === "diamond") family = d.family || (d.logo && d.logo.family);
    if (family !== "old" && family !== "new") return false;
    const rec = pinMemory[family];
    if (!rec) return false;
    const width = (d && d.width) || (previewDims && previewDims.width) || (previewImage && previewImage.width);
    const height = (d && d.height) || (previewDims && previewDims.height) || (previewImage && previewImage.height);
    if (!width || !height) return false;
    const base = baseMaskSize(family, width, height);
    if (!base) return false;
    const limits = pinSizeLimits(family, width, height);
    const size = clamp(Math.round(base * rec.scale), limits.lo, Math.min(limits.hi, width, height));
    const dx = clamp(Math.round(rec.dx * width), 0, Math.max(0, width - size));
    const dy = clamp(Math.round(rec.dy * height), 0, Math.max(0, height - size));
    el.posSize.value = String(size);
    el.posDx.value = String(dx);
    el.posDy.value = String(dy);
    el.pinPosition.checked = true;
    pinMemoryApplied = true;
    syncPinOverlay();
    updatePinMemoryNote();
    el.compareHint.textContent = "Using your saved pin for this clip — uncheck “Pin position manually” to auto-detect.";
    dbg("pin memory: applied saved " + family + " pin");
    return true;
  }

  function forgetPinMemory() {
    pinMemory = {};
    clearTimeout(pinMemoryTimer);
    try { localStorage.removeItem(PIN_KEY); } catch (err) { /* ignore */ }
    updatePinMemoryNote();
    if (el.applyStatus) el.applyStatus.textContent = "Saved pin forgotten.";
    dbg("pin memory: cleared");
  }

  function ensurePinEnabledFromCurrentBox() {
    if (el.pinPosition.checked) return;
    const info = currentPinOverlay();
    if (!info) return;
    el.posSize.value = String(Math.round(info.w));
    el.posDx.value = String(Math.max(0, Math.round(info.width - info.x - info.w)));
    el.posDy.value = String(Math.max(0, Math.round(info.height - info.y - info.h)));
    el.pinPosition.checked = true;
  }

  function placePinAt(clientX, clientY) {
    if (!previewImage) { setPinArmed(false); return; }
    const width = (previewDims && previewDims.width) || previewImage.width;
    const height = (previewDims && previewDims.height) || previewImage.height;
    const rect = el.compare.getBoundingClientRect();
    if (!width || !height || !rect.width || !rect.height) return;
    const px = clamp((clientX - rect.left) / rect.width, 0, 1) * width;
    const py = clamp((clientY - rect.top) / rect.height, 0, 1) * height;
    const family = uiFamily();
    const limits = pinSizeLimits(family, width, height);
    let size = limits.base;
    if (detection && detection.chosen === "diamond" && detection.logo && detection.logo.side) {
      size = detection.logo.side;
    } else if (el.pinPosition.checked) {
      const cur = Math.round(Number(el.posSize.value) || 0);
      if (cur >= 8) size = cur;
    }
    size = clamp(Math.round(size), limits.lo, limits.hi);
    const bx = clamp(Math.round(px - size / 2), 0, Math.max(0, width - size));
    const by = clamp(Math.round(py - size / 2), 0, Math.max(0, height - size));
    el.posSize.value = String(size);
    el.posDx.value = String(Math.max(0, Math.round(width - (bx + size))));
    el.posDy.value = String(Math.max(0, Math.round(height - (by + size))));
    el.pinPosition.checked = true;
    setPinArmed(false);
    el.compareHint.textContent = DRAG_HINT + " White box pinned — drag it to fine-tune.";
    syncPinOverlay();
    schedulePinPreview(0);
    savePinMemorySoon();
  }

  function beginPinDrag(e, mode) {
    if (zoomed || pinArmed || busy) return;
    if (e.button != null && e.button !== 0 && e.pointerType === "mouse") return;
    const width = (previewDims && previewDims.width) || (previewImage && previewImage.width);
    const height = (previewDims && previewDims.height) || (previewImage && previewImage.height);
    if (!width || !height) return;
    if (!el.pinPosition.checked) ensurePinEnabledFromCurrentBox();
    const rect = el.compare.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const b = currentPinOverlay();
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    const handle = mode === "resize" ? el.pinHandle : el.pinBox;
    try { handle.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    const limits = pinSizeLimits(uiFamily(), width, height);
    pinDrag = {
      id: e.pointerId, mode, handle,
      startX: e.clientX, startY: e.clientY,
      boxX: b.x, boxY: b.y, size: Math.round(b.w),
      width, height,
      scaleX: width / rect.width, scaleY: height / rect.height,
      lo: limits.lo, hi: limits.hi,
    };
    el.pinBox.classList.add("is-dragging");
    syncPinOverlay();
  }

  function movePinDrag(e) {
    if (!pinDrag || e.pointerId !== pinDrag.id) return;
    e.preventDefault();
    const dx = (e.clientX - pinDrag.startX) * pinDrag.scaleX;
    const dy = (e.clientY - pinDrag.startY) * pinDrag.scaleY;
    const W = pinDrag.width;
    const H = pinDrag.height;
    let x = pinDrag.boxX;
    let y = pinDrag.boxY;
    let size = pinDrag.size;
    if (pinDrag.mode === "move") {
      x = clamp(pinDrag.boxX + dx, 0, Math.max(0, W - size));
      y = clamp(pinDrag.boxY + dy, 0, Math.max(0, H - size));
    } else {
      size = clamp(Math.round(pinDrag.size + (dx + dy) / 2), pinDrag.lo, Math.min(pinDrag.hi, W, H));
      x = clamp(pinDrag.boxX, 0, Math.max(0, W - size));
      y = clamp(pinDrag.boxY, 0, Math.max(0, H - size));
    }
    el.posSize.value = String(size);
    el.posDx.value = String(Math.max(0, Math.round(W - (x + size))));
    el.posDy.value = String(Math.max(0, Math.round(H - (y + size))));
    syncPinOverlay();
  }

  function endPinDrag(e, cancelled) {
    if (!pinDrag || (e && e.pointerId !== pinDrag.id)) return;
    const info = pinDrag;
    pinDrag = null;
    try { info.handle.releasePointerCapture(info.id); } catch (_) { /* ignore */ }
    el.pinBox.classList.remove("is-dragging");
    if (!cancelled) {
      el.compareHint.textContent = DRAG_HINT + " Pin moved — drag the box to fine-tune.";
      schedulePinPreview(0);
      savePinMemorySoon();
    }
  }

  function onPinFieldEdit() {
    if (!el.pinPosition.checked) el.pinPosition.checked = true;
    syncPinOverlay();
    schedulePinPreview(180);
    savePinMemorySoon();
  }

  function schedulePinPreview(delay) {
    clearTimeout(pinRefreshTimer);
    pinRefreshTimer = setTimeout(() => { void refreshCleanFromPin(); }, delay);
  }

  async function refreshCleanFromPin() {
    if (!currentBuffer || busy || !previewImage) return;
    const hasAfter = el.canvasBox.classList.contains("has-after");
    if (!hasAfter && !el.pinPosition.checked) return;
    const mode = el.engineMode.value;
    const unpinnedVeo = mode === "veo" || (mode === "auto" && detection && detection.chosen === "veo" && !el.pinPosition.checked);
    if (unpinnedVeo) return;
    const token = previewToken;
    try {
      const candidate = await previewCandidate(previewImage);
      if (!candidate || token !== previewToken) return;
      const split = zoomed ? Number(el.compareRange.value) : (Number(el.compareRange.value) || 50);
      showCleanPreview(candidate, split);
    } catch (err) {
      dbg("pin preview failed: " + (err && err.message ? err.message : String(err)));
    }
  }

  // Zoomed pan: drag anywhere on the frame. A quick double-tap / double-click resets to 1×.
  function onComparePointerDown(e) {
    if (e.button != null && e.button !== 0 && e.pointerType === "mouse") return;
    if (pinArmed) {
      e.preventDefault();
      placePinAt(e.clientX, e.clientY);
      return;
    }
    if (!zoomed) return;
    e.preventDefault();
    panDrag = {
      id: e.pointerId, startX: e.clientX, startY: e.clientY,
      panX, panY, moved: false, startedAt: performance.now(),
    };
    try { el.compare.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    el.compare.classList.add("is-panning");
  }

  function onComparePointerMove(e) {
    if (!panDrag || e.pointerId !== panDrag.id) return;
    const dx = e.clientX - panDrag.startX;
    const dy = e.clientY - panDrag.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) panDrag.moved = true;
    panX = panDrag.panX + dx;
    panY = panDrag.panY + dy;
    clampPan();
  }

  function onComparePointerUp(e) {
    if (!panDrag || e.pointerId !== panDrag.id) return;
    const info = panDrag;
    panDrag = null;
    el.compare.classList.remove("is-panning");
    try { el.compare.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    if (!zoomed) return;
    if (!info.moved && performance.now() - info.startedAt < 350) {
      const now = performance.now();
      const dx = e.clientX - lastPanTap.x;
      const dy = e.clientY - lastPanTap.y;
      if (now - lastPanTap.t < 380 && Math.abs(dx) < 32 && Math.abs(dy) < 32) {
        lastPanTap = { t: 0, x: 0, y: 0 };
        setZoom(false);
        return;
      }
      lastPanTap = { t: now, x: e.clientX, y: e.clientY };
    } else {
      lastPanTap = { t: 0, x: 0, y: 0 };
    }
  }

  function onComparePointerCancel(e) {
    if (!panDrag || e.pointerId !== panDrag.id) return;
    panDrag = null;
    el.compare.classList.remove("is-panning");
  }

  // Two-finger pinch zoom on phones. Touch events are used (not pointer events)
  // because the invisible compare <input type="range"> owns the first finger;
  // preventing the two-finger gesture stops the native slider/page zoom.
  function touchDistance(a, b) {
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
  }

  function touchCenter(a, b) {
    return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
  }

  function beginPinch(e) {
    if (e.touches.length !== 2) return;
    if (!el.canvasBox.classList.contains("has-after") || busy || pinArmed) return;
    const a = e.touches[0];
    const b = e.touches[1];
    const wasZoomed = zoomed;
    if (!wasZoomed) splitBeforeZoom = Number(el.compareRange.value) || 50;
    if (pinDrag) endPinDrag(null, true);
    panDrag = null;
    el.compare.classList.remove("is-panning");
    pinch = {
      dist: touchDistance(a, b),
      center: touchCenter(a, b),
      startScale: wasZoomed ? zoomScale : 1,
      startPanX: wasZoomed ? panX : 0,
      startPanY: wasZoomed ? panY : 0,
      split: splitBeforeZoom,
      wasZoomed,
    };
    enterZoomMode(false);
    if (!wasZoomed) {
      panX = 0;
      panY = 0;
      applyPan();
      setCompare(pinch.split);
    }
    el.compare.classList.add("is-pinching");
    e.preventDefault();
  }

  function movePinch(e) {
    if (!pinch || e.touches.length < 2) return;
    e.preventDefault();
    const a = e.touches[0];
    const b = e.touches[1];
    const ratio = touchDistance(a, b) / pinch.dist;
    applyZoomScale(pinch.startScale * ratio);
    const c = touchCenter(a, b);
    panX = pinch.startPanX + (c.x - pinch.center.x);
    panY = pinch.startPanY + (c.y - pinch.center.y);
    clampPan();
  }

  function endPinch(e) {
    if (!pinch) return;
    if (e && e.touches && e.touches.length >= 2) return;
    const wasZoomed = pinch.wasZoomed;
    pinch = null;
    el.compare.classList.remove("is-pinching");
    if (zoomScale < 1.15) {
      applyZoomScale(1);
      setZoom(false);
      return;
    }
    applyZoomScale(zoomScale);
    clampPan();
    el.compareHint.textContent = wasZoomed
      ? "Zoomed " + zoomScale.toFixed(1) + "× — drag to pan, pinch to zoom, double-tap to reset."
      : "Zoomed " + zoomScale.toFixed(1) + "× — drag or pinch to pan, double-tap to reset.";
  }

  function resetCompareModes() {
    pinArmed = false;
    pinDrag = null;
    panDrag = null;
    updatePinPickUI();
    stopPeek();
    el.compare.classList.remove("is-panning", "is-scrubbing", "is-pick-armed");
    clearTimeout(scrubBubbleTimer);
    resetPan();
    setViewMode("split");
  }

  function currentFrameFraction() {
    if (!el.frameTime) return 0.05;
    const pct = Math.max(5, Math.min(95, Number(el.frameTime.value) || 5));
    return pct / 100;
  }

  function updateFrameReadout() {
    const pct = el.frameTime ? Math.max(5, Math.min(95, Number(el.frameTime.value) || 5)) : 5;
    const meta = clipMeta;
    let text = pct + "%";
    let aria = text;
    if (meta && meta.duration > 0 && meta.frames > 0) {
      const idx = Math.min(meta.frames - 1, Math.max(0, Math.floor((pct / 100) * meta.frames)));
      const t = Math.min(meta.duration, idx / meta.fps);
      text = `${formatClock(t)} / ${formatClock(meta.duration)} · Frame ${idx + 1}`;
      aria = `${formatClock(t)} of ${formatClock(meta.duration)}, frame ${idx + 1}`;
    }
    if (el.frameTimeVal) el.frameTimeVal.textContent = text;
    if (el.frameTime) el.frameTime.setAttribute("aria-valuetext", aria);
  }

  function setResultCompare(on) {
    const next = !!on && !!el.result && !el.result.hidden;
    if (!next && loopOn) {
      loopOn = false;
      if (el.loopBtn) {
        el.loopBtn.setAttribute("aria-pressed", "false");
        el.loopBtn.textContent = "Loop 3s A/B";
      }
    }
    el.result.classList.toggle("is-comparing", next);
    if (el.resultCompareBtn) {
      el.resultCompareBtn.setAttribute("aria-pressed", String(next));
      el.resultCompareBtn.textContent = next ? "Hide original" : "Compare with original";
    }
    if (el.resultOriginalWrap) el.resultOriginalWrap.hidden = !next;
    if (el.resultOriginal) {
      if (next) {
        if (!resultOriginalUrl && currentFile) resultOriginalUrl = URL.createObjectURL(currentFile);
        if (resultOriginalUrl) {
          if (el.resultOriginal.src !== resultOriginalUrl) el.resultOriginal.src = resultOriginalUrl;
          el.resultOriginal.onloadedmetadata = () => {
            if (!el.result || !el.result.classList.contains("is-comparing")) return;
            try { el.resultOriginal.currentTime = (el.resultVideo && el.resultVideo.currentTime) || 0; } catch (_) { /* ignore */ }
          };
          try {
            el.resultOriginal.currentTime = (el.resultVideo && el.resultVideo.currentTime) || 0;
          } catch (_) { /* metadata not ready yet */ }
          if (el.resultVideo && !el.resultVideo.paused) {
            const p = el.resultOriginal.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
        }
      } else {
        el.resultOriginal.pause();
      }
    }
  }

  // Keep the cleaned clip and the "Compare with original" clip in lockstep:
  // play/pause/seek on either one mirrors onto the other while comparing.
  function bindResultVideoSync() {
    if (!el.resultVideo || !el.resultOriginal) return;
    const pair = [[el.resultVideo, el.resultOriginal], [el.resultOriginal, el.resultVideo]];
    const run = (fn) => {
      if (videoSyncLock) return;
      if (!el.result || el.result.hidden || !el.result.classList.contains("is-comparing")) return;
      videoSyncLock = true;
      try { fn(); } finally { videoSyncLock = false; }
    };
    pair.forEach(([a, b]) => {
      a.addEventListener("play", () => run(() => {
        try {
          if (isFinite(a.currentTime) && Math.abs(b.currentTime - a.currentTime) > 0.15) b.currentTime = a.currentTime;
        } catch (_) { /* ignore */ }
        if (b.paused) {
          const p = b.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      }));
      a.addEventListener("pause", () => run(() => {
        if (a.ended) return; // end-of-clip pause is handled by the loop/play sync
        if (!b.paused && !b.ended) b.pause();
      }));
      a.addEventListener("seeking", () => run(() => {
        try {
          if (isFinite(a.currentTime) && Math.abs(b.currentTime - a.currentTime) > 0.08) b.currentTime = a.currentTime;
        } catch (_) { /* ignore */ }
      }));
      a.addEventListener("ended", () => run(() => {
        if (loopOn) return; // the A/B loop owns restarts
        try { b.pause(); } catch (_) { /* ignore */ }
      }));
    });
  }

  // "Still see the mark?" shortcuts: nudge the relevant control, open the tune
  // panel, and let the user run again without hunting through settings.
  function bumpResultSetting(which) {
    const input = which === "strength" ? el.strength : el.cleanup;
    if (!input) return;
    const step = which === "strength" ? 0.05 : 0.1;
    const lo = Number(input.min) || 0;
    const hi = Number(input.max) || 1;
    const next = clamp(Number(input.value) + step, lo, hi);
    input.value = next.toFixed(2);
    syncLabels();
    readSettings();
    syncPresetUI();
    detection = null;
    renderScorePanel(null);
    if (el.tuneBox) el.tuneBox.open = true;
    if (el.applyStatus) {
      el.applyStatus.textContent = (which === "strength" ? "Removal strength" : "Cleanup strength") +
        " raised to " + next.toFixed(2) + " — run again to apply.";
    }
    if (el.tuneBox) el.tuneBox.scrollIntoView({ behavior: isTouch ? "smooth" : "auto", block: "center" });
    schedulePinPreview(200);
    updateMobileBar();
  }

  // 3-second A/B loop: keeps the cleaned clip and the original locked to the
  // same window so the watermark area can be inspected repeatedly.
  function setLoop(on) {
    const next = !!on && !!el.result && !el.result.hidden && !!el.resultVideo && !!el.resultVideo.src;
    loopOn = next;
    if (el.loopBtn) {
      el.loopBtn.setAttribute("aria-pressed", String(next));
      el.loopBtn.textContent = next ? "Stop 3s loop" : "Loop 3s A/B";
    }
    if (!next) return;
    setResultCompare(true);
    const dur = el.resultVideo.duration;
    const now = el.resultVideo.currentTime || 0;
    loopStart = isFinite(dur) && dur > 3.2 ? clamp(now, 0, dur - 3) : 0;
    loopSeekAt = performance.now();
    try {
      el.resultVideo.currentTime = loopStart;
      if (el.resultOriginal && el.result.classList.contains("is-comparing")) {
        el.resultOriginal.currentTime = loopStart;
      }
    } catch (err) { /* metadata not ready */ }
    el.resultVideo.muted = true;
    const p = el.resultVideo.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  function restartLoopPlayback() {
    const comparing = el.result && el.result.classList.contains("is-comparing");
    try {
      el.resultVideo.currentTime = loopStart;
      if (comparing && el.resultOriginal) el.resultOriginal.currentTime = loopStart;
    } catch (err) { /* ignore */ }
    if (el.resultVideo.paused) {
      const p = el.resultVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    if (comparing && el.resultOriginal && el.resultOriginal.paused) {
      const p = el.resultOriginal.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  function bindResultLoop() {
    if (!el.resultVideo) return;
    el.resultVideo.addEventListener("timeupdate", () => {
      if (!loopOn || videoSyncLock) return;
      const nowMs = performance.now();
      if (nowMs - loopSeekAt < 300) return;
      const dur = el.resultVideo.duration;
      const end = isFinite(dur) && dur > 3.2 ? Math.min(dur, loopStart + 3) : (isFinite(dur) ? dur : loopStart + 3);
      if (el.resultVideo.currentTime < end - 0.04) return;
      loopSeekAt = nowMs;
      restartLoopPlayback();
    });
    el.resultVideo.addEventListener("ended", () => {
      if (!loopOn) return;
      loopSeekAt = performance.now();
      restartLoopPlayback();
    });
  }

  function noteDownloadStarted() {
    if (!el.downloadNote) return;
    const name = el.download ? el.download.getAttribute("download") : "";
    el.downloadNote.textContent = "Download started" + (name ? " · " + name : "") +
      " — check your Downloads folder" + (isTouch ? " or share sheet." : ".");
    el.downloadNote.hidden = false;
    if (el.download) el.download.classList.add("is-done");
    downloadStarted = true;
    updateMobileBar();
  }

  function autoplayResult() {
    if (!el.resultVideo || !el.resultVideo.src) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.resultVideo.muted = true;
    try {
      const p = el.resultVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (err) { /* autoplay blocked — controls remain */ }
  }

  function resetResultUI() {
    if (el.result) el.result.classList.remove("is-comparing");
    if (el.resultCompareBtn) {
      el.resultCompareBtn.setAttribute("aria-pressed", "false");
      el.resultCompareBtn.textContent = "Compare with original";
    }
    if (el.resultOriginalWrap) el.resultOriginalWrap.hidden = true;
    if (el.resultOriginal) {
      el.resultOriginal.pause();
      el.resultOriginal.removeAttribute("src");
      try { el.resultOriginal.load(); } catch (_) { /* ignore */ }
    }
    if (resultOriginalUrl) {
      URL.revokeObjectURL(resultOriginalUrl);
      resultOriginalUrl = null;
    }
    if (el.resultChips) {
      el.resultChips.replaceChildren();
      el.resultChips.hidden = true;
    }
    if (el.download) {
      el.download.textContent = "Download clean MP4";
      el.download.classList.remove("is-done");
    }
    loopOn = false;
    loopStart = 0;
    loopSeekAt = 0;
    if (el.loopBtn) {
      el.loopBtn.setAttribute("aria-pressed", "false");
      el.loopBtn.textContent = "Loop 3s A/B";
    }
    if (el.downloadNote) {
      el.downloadNote.hidden = true;
      el.downloadNote.textContent = "";
    }
    downloadStarted = false;
    if (el.resultNudge) el.resultNudge.hidden = true;
    resultEngineLabel = "";
    if (el.mobileBarDownload) {
      el.mobileBarDownload.hidden = true;
      el.mobileBarDownload.removeAttribute("href");
    }
  }

  function scrollResultIntoView() {
    if (!el.result || el.result.hidden) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      el.result.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    } catch (_) {
      el.result.scrollIntoView();
    }
  }

  function resetUI() {
    previewToken++;
    currentFile = null;
    currentBuffer = null;
    previewImage = null;
    previewDims = null;
    detection = null;
    clipMeta = null;
    pinMemoryApplied = false;
    renderScorePanel(null);
    setZoom(false);
    resetCompareModes();
    syncPinOverlay();
    updateZoomOrigin(null);
    if (el.frameTime) el.frameTime.value = "5";
    updateFrameReadout();
    el.file.value = "";
    el.fileCard.hidden = true;
    el.fileDims.hidden = true;
    if (el.detectBadge) el.detectBadge.hidden = true;
    el.fileWarning.hidden = true;
    el.canvasBox.hidden = true;
    el.canvasBox.classList.remove("has-after", "preview-working");
    el.afterTag.textContent = "After";
    el.afterTag.classList.remove("working");
    el.detectStatus.hidden = true;
    el.progressBox.hidden = true;
    if (el.progressMeta) { el.progressMeta.hidden = true; el.progressMeta.textContent = ""; }
    if (el.cancelRunBtn) { el.cancelRunBtn.hidden = true; el.cancelRunBtn.disabled = false; }
    el.result.hidden = true;
    el.shareBtn.hidden = true;
    resetResultUI();
    if (el.topProgress) {
      el.topProgress.style.width = "0%";
      el.topProgress.classList.remove("active");
    }
    if (el.resultVideo) {
      el.resultVideo.pause();
      el.resultVideo.removeAttribute("src");
      el.resultVideo.hidden = true;
    }
    resultShareFile = null;
    clearError();
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      resultUrl = null;
    }
    lastAnnouncedQuarter = -1;
    if (el.progressBar) el.progressBar.setAttribute("aria-valuenow", "0");
    if (el.mobileBar) el.mobileBar.hidden = true;
  }

  // ---------- phone quick-action bar ----------

  function mobileStageShort(stage) {
    return ({ detect: "Detecting", demux: "Reading", analyze: "Locating", process: "Erasing", mux: "Packaging", done: "Done" })[stage] || "Working";
  }

  function updateMobileBar() {
    if (!el.mobileBar) return;
    if (!canProcess) { el.mobileBar.hidden = true; return; }
    let mode = "";
    let batchAction = "";
    let text = "";
    let tone = "";
    let actionText = "";
    let actionDisabled = false;
    let showDownload = false;

    if (!el.batchCard.hidden && batchItems.length) {
      mode = "batch";
      actionText = "Open queue";
      const total = batchItems.length;
      const doneItems = batchItems.filter((i) => i.status === "done");
      const done = doneItems.length;
      const failed = batchItems.filter((i) => i.status === "error").length;
      const working = batchItems.find((i) => i.status === "working");
      const hasQueued = batchItems.some((i) => i.status === "queued");
      const pct = Math.round(((done + failed) / Math.max(1, total)) * 100);
      if (batchRunning && working) {
        tone = "busy";
        text = `Batch ${batchItems.indexOf(working) + 1}/${total} · ${pct}%`;
      } else if (batchRunning) {
        tone = "busy";
        text = `Batch · ${pct}%`;
      } else if (hasQueued) {
        tone = "warn";
        text = `Paused · ${done}/${total} cleaned`;
      } else {
        tone = failed ? "warn" : "ok";
        text = `Batch done · ${done} cleaned${failed ? " · " + failed + " failed" : ""}`;
        const ready = doneItems.filter((i) => i.url);
        if (ready.length > 0) {
          actionText = ready.length === 1 ? "Download" : "Download all";
          batchAction = "download";
        }
      }
    } else if (!el.fileCard.hidden) {
      mode = "single";
      if (busy || runState) {
        tone = "busy";
        const rs = runState;
        const activeStage = rs && rs.stage;
        text = activeStage === "process"
          ? mobileStageShort(activeStage) + " · " + (el.percent ? el.percent.textContent : "")
          : (activeStage ? mobileStageShort(activeStage) + "…" : "Working…");
        actionText = "Working…";
        actionDisabled = true;
      } else if (!el.result.hidden) {
        tone = "ok";
        text = downloadStarted ? "Download started" : "Clean MP4 ready";
        showDownload = !!(el.mobileBarDownload && el.mobileBarDownload.href);
      } else {
        const badge = el.detectBadge && !el.detectBadge.hidden ? el.detectBadge.textContent : "";
        tone = badge === "No mark detected" ? "warn" : (badge ? "ok" : "idle");
        text = badge || "Ready to clean";
        actionText = "Remove watermark";
      }
    }

    if (!mode) {
      el.mobileBar.hidden = true;
      return;
    }

    el.mobileBar.hidden = false;
    el.mobileBar.dataset.mode = mode;
    el.mobileBar.dataset.batchAction = batchAction;
    if (el.mobileBarText && el.mobileBarText.textContent !== text) el.mobileBarText.textContent = text;
    if (el.mobileBarDot) {
      el.mobileBarDot.className = "mobile-bar-dot" +
        (tone === "warn" ? " is-warn" : tone === "busy" ? " is-busy" : tone === "idle" ? " is-idle" : "");
    }
    if (el.mobileBarDownload) {
      el.mobileBarDownload.hidden = !showDownload;
    }
    if (el.mobileBarAction) {
      el.mobileBarAction.hidden = showDownload;
      el.mobileBarAction.disabled = actionDisabled;
      el.mobileBarAction.textContent = actionText || "Open";
    }
  }

  function onMobileBarAction() {
    if (!el.mobileBar) return;
    if (el.mobileBar.dataset.mode === "batch") {
      if (el.mobileBar.dataset.batchAction === "download") {
        downloadAll();
        return;
      }
      el.batchCard.scrollIntoView({ behavior: isTouch ? "smooth" : "auto", block: "start" });
      return;
    }
    if (!busy) void run();
  }

  // ---------- first-run guide ----------

  function initStartGuide() {
    if (!el.startGuide) return;
    let seen = false;
    try { seen = localStorage.getItem(ONBOARD_KEY) === "1"; } catch (err) { /* ignore */ }
    el.startGuide.hidden = seen;
  }

  function dismissStartGuide() {
    if (!el.startGuide || el.startGuide.hidden) return;
    el.startGuide.hidden = true;
    try { localStorage.setItem(ONBOARD_KEY, "1"); } catch (err) { /* ignore */ }
  }

  // ---------- support detection ----------

  function platformName() {
    const ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
    if (/Android/i.test(ua)) return "android";
    if (/Firefox/i.test(ua)) return "firefox";
    return "desktop";
  }

  async function testEncoder() {
    if (typeof VideoEncoder === "undefined") return null;
    const base = { width: 1280, height: 720, bitrate: 3000000, framerate: 30, avc: { format: "avc" } };
    for (const codec of ["avc1.640028", "avc1.4d0028", "avc1.42001f"]) {
      try {
        const r = await VideoEncoder.isConfigSupported(Object.assign({ codec }, base));
        if (r && r.supported) return codec;
      } catch (err) { /* try the next profile */ }
    }
    return null;
  }

  async function testDecoder() {
    if (typeof VideoDecoder === "undefined") return null;
    for (const codec of ["avc1.640028", "avc1.4d0028", "avc1.42001f"]) {
      try {
        const r = await VideoDecoder.isConfigSupported({ codec, codedWidth: 1280, codedHeight: 720 });
        if (r && r.supported) return codec;
      } catch (err) { /* try the next profile */ }
    }
    return null;
  }

  function supportsEncoderMessage() {
    const platform = platformName();
    const tips = [];
    if (platform === "ios") {
      tips.push("<strong>iPhone / iPad:</strong> update to the latest iOS and use Safari. " +
        "Chrome and Firefox on iOS run on Safari's engine, so switching browsers will not help.");
      tips.push("<strong>Older iOS:</strong> WebCodecs video encoding needs iOS 16.4+ and is " +
        "most reliable on iOS 17.4 or newer.");
      tips.push("<strong>Workaround:</strong> process the same clip in Chrome or Edge on a computer — " +
        "the output is identical.");
    } else if (platform === "android") {
      tips.push("<strong>Android:</strong> open this page in Chrome, Edge or Samsung Internet 17+ " +
        "and update Android System WebView from the Play Store.");
      tips.push("<strong>Low-end devices:</strong> some Android builds do not expose a hardware " +
        "H.264 encoder to the browser. Try a different browser or a desktop.");
    } else if (platform === "firefox") {
      tips.push("<strong>Firefox</strong> (desktop and Android) does not expose a WebCodecs video " +
        "encoder yet.");
      tips.push("Open the page in <strong>Chrome or Edge</strong> instead.");
    } else {
      tips.push("Use a recent <strong>Chrome / Edge 94+</strong>, or <strong>Safari 17.4+</strong>.");
      tips.push("Make sure hardware acceleration is enabled for the browser.");
    }
    return {
      title: "This browser cannot re-encode video on this device",
      body: "WebCodecs H.264 encoding is not available here, so the cleaned MP4 cannot be written. " +
        "Everything runs locally in the tab, which is why a real video encoder is required.",
      tips,
    };
  }

  function showSupport(info) {
    el.supportTitle.textContent = info.title;
    el.supportBody.textContent = info.body;
    el.supportList.replaceChildren();
    for (const tip of info.tips || []) {
      const li = document.createElement("li");
      li.innerHTML = tip; // fixed guidance strings only
      el.supportList.appendChild(li);
    }
    el.supportCard.hidden = false;
    if (el.startGuide) el.startGuide.hidden = true;
  }

  function blockProcessing() {
    canProcess = false;
    el.dropzone.classList.add("disabled");
    el.dropzone.setAttribute("aria-disabled", "true");
    el.dropzone.tabIndex = -1;
    el.pasteBtn.disabled = true;
    if (el.mobileBar) el.mobileBar.hidden = true;
  }

  async function checkSupport() {
    const missing = [];
    if (typeof MP4Box === "undefined") missing.push("MP4Box");
    if (typeof Mp4Muxer === "undefined") missing.push("Mp4Muxer");
    if (typeof window.__purifyVideo !== "function") missing.push("video engine");
    if (typeof window.__purifyVeoVideo !== "function") missing.push("Veo engine");
    if (typeof window.__erasioDetect !== "object") missing.push("detector");
    if (typeof OffscreenCanvas === "undefined" || typeof createImageBitmap !== "function") missing.push("OffscreenCanvas");

    if (missing.length) {
      showSupport({
        title: "The page did not load its video engine",
        body: "Missing: " + missing.join(", ") + ".",
        tips: ["Serve this folder over https:// or http:// — opening index.html directly from " +
          "file:// blocks the mask images and scripts.", "Then reload with Ctrl+F5."],
      });
      blockProcessing();
      return false;
    }

    if (typeof VideoDecoder === "undefined" || typeof VideoEncoder === "undefined") {
      showSupport(supportsEncoderMessage());
      blockProcessing();
      return false;
    }

    caps.decoder = await testDecoder();
    caps.encoder = await testEncoder();
    caps.base = true;

    if (!caps.decoder) {
      showSupport({
        title: "This browser cannot decode H.264 video",
        body: "WebCodecs is present, but this device reports no H.264 decoder. The input MP4 " +
          "cannot be read, so nothing can be cleaned.",
        tips: ["Update the browser and the operating system.", "On Android, update Chrome and " +
          "Android System WebView from the Play Store.", "On iOS, update to the latest version."],
      });
      blockProcessing();
      return false;
    }

    if (!caps.encoder) {
      showSupport(supportsEncoderMessage());
      blockProcessing();
      return false;
    }

    dbg("browser: H.264 encoder " + caps.encoder + ", decoder " + caps.decoder);
    return true;
  }

  // ---------- phone layout ----------

  function adaptForTouch() {
    if (!isTouch) return;
    document.documentElement.classList.add("is-touch");
    el.dzMain.textContent = "Tap to choose your MP4s";
    el.dzSub.textContent = "Pick one or several at once. 720p / 1080p only. " +
      "Clipboard paste works only if your browser allows it.";
    el.pasteBtnLabel.textContent = "Paste from clipboard";
    el.pasteHint.textContent = "On a phone, Browse is the reliable way to pick a video.";
    el.batchNote.textContent = "Phones: process one or two clips at a time, download each result, " +
      "then tap Clear queue to free memory. Keep this tab open and the screen on.";
    el.mobileNote.hidden = false;
    if (el.shortcutHint) el.shortcutHint.hidden = true;
    if (el.compareHint && el.canvasBox.hidden) el.compareHint.textContent = DRAG_HINT + ZOOM_HINT;
  }

  // ---------- settings & persistence ----------

  function saveStoredSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        engineMode: el.engineMode.value,
        bitrateMult: el.bitrateMult ? el.bitrateMult.value : "1",
        strength: el.strength.value,
        edgeMode: el.edgeMode.value,
        cleanup: el.cleanup.value,
        forceRun: el.forceRun.checked,
      }));
    } catch (err) { /* ignore storage restrictions */ }
  }

  function loadStoredSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.engineMode && ["auto", "old", "new", "veo"].includes(saved.engineMode)) {
        el.engineMode.value = saved.engineMode;
      }
      if (el.bitrateMult && saved.bitrateMult && ["0.8", "1", "1.35"].includes(String(saved.bitrateMult))) {
        el.bitrateMult.value = String(saved.bitrateMult);
      }
      if (saved.strength != null) el.strength.value = String(saved.strength);
      if (saved.edgeMode && ["auto", "on", "off"].includes(saved.edgeMode)) {
        el.edgeMode.value = saved.edgeMode;
      }
      if (saved.cleanup != null) el.cleanup.value = String(saved.cleanup);
      if (typeof saved.forceRun === "boolean") el.forceRun.checked = saved.forceRun;
    } catch (err) { /* ignore malformed storage */ }
  }

  function settingSnapshot() {
    return JSON.stringify({
      engineMode: el.engineMode.value,
      bitrateMult: el.bitrateMult ? el.bitrateMult.value : "1",
      strength: Number(el.strength.value).toFixed(2),
      edgeMode: el.edgeMode.value,
      cleanup: Number(el.cleanup.value).toFixed(2),
      forceRun: !!el.forceRun.checked,
    });
  }

  function currentPresetKey() {
    const b = el.bitrateMult ? el.bitrateMult.value : "1";
    const st = Number(el.strength.value);
    const ed = el.edgeMode.value;
    const cl = Number(el.cleanup.value);
    for (const key of Object.keys(PRESETS)) {
      const p = PRESETS[key];
      if (b === p.bitrateMult && Math.abs(st - Number(p.strength)) < 0.011 &&
          ed === p.edgeMode && Math.abs(cl - Number(p.cleanup)) < 0.001) return key;
    }
    return null;
  }

  function syncDirty() {
    if (!el.unsavedPill) return;
    const dirty = savedSnapshot != null && settingSnapshot() !== savedSnapshot;
    el.unsavedPill.hidden = !dirty;
    if (dirty && el.applyStatus) el.applyStatus.textContent = "";
  }

  function syncPresetUI() {
    const key = currentPresetKey();
    if (el.presetButtons) {
      el.presetButtons.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.preset === key));
      });
    }
    const label = key ? PRESETS[key].label : "Custom";
    if (el.presetBadge) {
      el.presetBadge.textContent = label;
      el.presetBadge.classList.toggle("is-custom", !key);
    }
    if (el.customBadge) el.customBadge.hidden = !!key;
    if (el.presetHelp) {
      el.presetHelp.textContent = key ? PRESETS[key].help
        : "Custom settings — not one of the three presets. Save settings to keep them.";
    }
    syncDirty();
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    if (el.bitrateMult) el.bitrateMult.value = p.bitrateMult;
    el.strength.value = p.strength;
    el.edgeMode.value = p.edgeMode;
    el.cleanup.value = p.cleanup;
    syncLabels();
    syncPresetUI();
    readSettings();
    el.applyStatus.textContent = "";
    dbg("preset: " + p.label);
  }

  async function publishConfig() {
    if (!newMaps) newMaps = await window.__erasioDetect.loadNewMaps();
    const config = {
      image: { logoVersion: "old" },
      video: { ...settings },
      newMaps,
    };
    window.postMessage({ channel: "AIP_CONFIG", config }, "*");
  }

  // Surface the engines' own diagnostics in the UI.
  function captureConsole() {
    const original = console.log.bind(console);
    console.log = function (...args) {
      const text = args.map((a) => (typeof a === "string" ? a : String(a))).join(" ");
      if (text.includes("[Erasio Video]") || text.includes("[Erasio Veo]")) {
        dbg(text.replace(/^.*\[Erasio (?:Video|Veo)\]\s*/, ""));
        const m = /Source:\s*(\d+)x(\d+),\s*(\d+)\s+frames,\s*~(\d+)fps/i.exec(text);
        if (m) {
          const frames = Number(m[3]);
          const fps = Number(m[4]);
          if (frames > 0) {
            if (runState) {
              runState.totalFrames = frames;
              if (fps > 0) runState.fps = fps;
            }
            if (clipMeta) {
              if (!clipMeta.frames) clipMeta.frames = frames;
              if (fps > 0 && !clipMeta.fps) clipMeta.fps = fps;
            }
            const active = batchItems.find((i) => i.status === "working");
            if (active) {
              active.engineFrames = frames;
              active.engineFps = fps;
            }
          }
        }
      }
      original(...args);
    };
    const originalError = console.error.bind(console);
    console.error = function (...args) {
      // The cooperative cancel unwinds the engine by throwing inside its frame
      // callback, which the engine logs as "frame patch error". Swallow that one
      // expected line while our cancellation is unwinding.
      const hasAbort = args.some((a) => a && a.code === "OMNI_ABORT");
      if (hasAbort) return;
      originalError(...args);
    };
  }

  function syncLabels() {
    el.strengthVal.textContent = Number(el.strength.value).toFixed(2) + "×";
    el.cleanupVal.textContent = Number(el.cleanup.value).toFixed(2);
    el.cleanup.disabled = el.edgeMode.value === "off";
  }

  function resetSettings() {
    el.engineMode.value = "auto";
    if (el.bitrateMult) el.bitrateMult.value = "1";
    el.strength.value = "1";
    el.edgeMode.value = "auto";
    el.cleanup.value = "0.6";
    el.pinPosition.checked = false;
    el.posDx.value = "96";
    el.posDy.value = "96";
    el.posSize.value = "48";
    el.forceRun.checked = false;
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    pinMemory = {};
    pinMemoryDismissed = false;
    pinMemoryApplied = false;
    try { localStorage.removeItem(PIN_KEY); } catch (err) { /* ignore */ }
    updatePinMemoryNote();
    savedSnapshot = settingSnapshot();
    syncLabels();
    syncPresetUI();
    readSettings();
    detection = null;
    renderScorePanel(null);
    syncPinOverlay();
    el.applyStatus.textContent = "Reset to default settings.";
    publishConfig().catch(() => {});
  }

  function uiFamily() {
    const mode = el.engineMode.value;
    if (mode === "new" || mode === "old") return mode;
    if (mode === "auto" && detection && detection.family) return detection.family;
    return "old"; // Erasio's default
  }

  // Our pin UI is "gap between the frame edge and the mark". The engine stores
  // the mask's top-left as `width - dx`, so convert on the way in.
  function pinBox(width, height, maskSize) {
    const base = maskSize || 48;
    // The engine clamps maskScale to 0.5×–3× the calibrated base, so the
    // preview overlay must clamp to the same range to stay pixel-accurate.
    const lo = Math.max(8, Math.round(base * 0.5));
    const hi = Math.max(lo, Math.round(base * 3));
    const raw = Math.round(Number(el.posSize.value) || base || 48);
    const size = Math.min(Math.max(raw, lo), hi, Math.max(8, Math.min(width, height)));
    const dx = Math.max(0, Math.round(Number(el.posDx.value)));
    const dy = Math.max(0, Math.round(Number(el.posDy.value)));
    return {
      size,
      dx,
      dy,
      x: Math.max(0, Math.min(width - size, width - dx - size)),
      y: Math.max(0, Math.min(height - size, height - dy - size)),
    };
  }

  function baseMaskSize(family, width, height) {
    const is1080 = (width === 1920 && height === 1080) || (width === 1080 && height === 1920);
    return window.__erasioDetect.maskSpec(family, is1080, 1).base;
  }

  /**
   * Fill the engine tuning from the UI for one clip size.
   * Returns the mask size the pin resolved to (for the preview box).
   */
  function applyEngineSettings(width, height) {
    const family = uiFamily();
    settings.logoVersion = family;
    settings.baseStrength = Number(el.strength.value);
    settings.bitrateMult = el.bitrateMult ? Number(el.bitrateMult.value) || 1 : 1;
    settings.edgeMode = el.edgeMode.value;
    settings.edgeStrength = Number(el.cleanup.value);
    settings.maskScale = 1;
    settings.maskPosition = null;

    if (el.pinPosition.checked) {
      const base = baseMaskSize(family, width, height);
      const box = pinBox(width, height, base);
      settings.maskScale = Math.min(3, Math.max(0.5, box.size / base));
      const is1080 = (width === 1920 && height === 1080) || (width === 1080 && height === 1920);
      const mapSize = window.__erasioDetect.maskSpec(family, is1080, settings.maskScale).size;
      settings.maskPosition = { mode: "pinned", dx: width - box.x, dy: height - box.y };
      // Resolve exactly like the engine does, so the preview box is the treated one.
      const x = Math.max(0, Math.min(width - mapSize, width - settings.maskPosition.dx));
      const y = Math.max(0, Math.min(height - mapSize, height - settings.maskPosition.dy));
      return { family, pinned: true, box: { x, y, w: mapSize, h: mapSize } };
    }

    // A mark that scored clearly better off the inset table: pin the engine to
    // the position the detector measured instead of the fixed offsets.
    if (detection && detection.logo && detection.logo.drifted) {
      settings.maskPosition = {
        mode: "pinned",
        dx: width - detection.logo.x,
        dy: height - detection.logo.y,
      };
      return {
        family,
        pinned: true,
        box: { x: detection.logo.x, y: detection.logo.y, w: detection.logo.side, h: detection.logo.side },
      };
    }

    return {
      family,
      pinned: false,
      box: detection && detection.logo
        ? { x: detection.logo.x, y: detection.logo.y, w: detection.logo.side, h: detection.logo.side }
        : null,
    };
  }

  async function applySettings() {
    readSettings();
    saveStoredSettings();
    savedSnapshot = settingSnapshot();
    syncPresetUI();
    detection = null; // pin/size may have changed
    renderScorePanel(null);
    syncPinOverlay();
    try {
      await publishConfig();
      el.applyStatus.textContent = "Saved settings.";
    } catch (err) {
      el.applyStatus.textContent = "Saved for this browser — engine config is still loading.";
    }
  }

  function readSettings() {
    settings.opacityMode = "auto";
    settings.baseStrength = Number(el.strength.value);
    settings.bitrateMult = el.bitrateMult ? Number(el.bitrateMult.value) || 1 : 1;
    settings.edgeMode = el.edgeMode.value;
    settings.edgeStrength = Number(el.cleanup.value);
  }

  async function acceptFile(file) {
    if (!file) return;
    if (!canProcess) {
      el.supportCard.hidden = false;
      el.supportCard.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!/\.mp4$/i.test(file.name) && file.type !== "video/mp4") {
      showError("Please choose an MP4 file.");
      return;
    }
    clearError();
    const token = ++previewToken;
    currentFile = file;
    detection = null;
    previewImage = null;
    previewDims = null;
    clipMeta = null;
    if (pinMemoryApplied) el.pinPosition.checked = false;
    pinMemoryDismissed = false;
    pinMemoryApplied = false;
    renderScorePanel(null);
    setZoom(false);
    resetCompareModes();
    syncPinOverlay();
    updateZoomOrigin(null);
    if (el.frameTime) el.frameTime.value = "5";
    updateFrameReadout();
    resetResultUI();
    if (el.resultCompareBtn) el.resultCompareBtn.hidden = true;
    if (el.progressMeta) { el.progressMeta.hidden = true; el.progressMeta.textContent = ""; }
    if (el.cancelRunBtn) { el.cancelRunBtn.hidden = true; el.cancelRunBtn.disabled = false; }
    // The frame readout and ETAs use clip length/fps once the moov probe lands.
    void readClipMeta(file).then((meta) => {
      if (token !== previewToken || !meta) return;
      clipMeta = meta;
      updateFrameReadout();
      if (runState && !runState.totalFrames) {
        runState.totalFrames = meta.frames;
        runState.fps = meta.fps;
      }
      updateProgressMeta();
    });
    currentBuffer = await file.arrayBuffer();
    if (token !== previewToken) return; // a newer file was selected meanwhile
    el.fileName.textContent = file.name;
    el.fileSize.textContent = formatBytes(file.size);
    el.fileDims.hidden = true;
    setDetectBadge(null);
    el.fileCard.hidden = false;
    el.fileWarning.hidden = true;
    updateMobileBar();
    if (isTouch) {
      const mb = file.size / 1048576;
      if (mb >= 180) {
        el.fileWarning.textContent = "This clip is " + mb.toFixed(0) +
          " MB. Phones can run out of memory — try a shorter clip or the 720p version if it fails.";
        el.fileWarning.hidden = false;
      }
      el.fileCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    el.canvasBox.hidden = true;
    el.canvasBox.classList.remove("has-after", "preview-working");
    el.afterTag.textContent = "After";
    el.afterTag.classList.remove("working");
    el.detectStatus.hidden = true;
    el.progressBox.hidden = true;
    el.result.hidden = true;
    // Show the before frame immediately, then reveal the cleaned side once
    // detection has located the mark — no button press needed.
    void autoPreview(token);
  }

  // ---------- preview ----------

  function paintBefore(imageData, box) {
    el.canvas.width = imageData.width;
    el.canvas.height = imageData.height;
    const ctx = el.canvas.getContext("2d");
    ctx.putImageData(imageData, 0, 0);
    previewDims = { width: imageData.width, height: imageData.height };
    updateZoomOrigin(box, imageData.width, imageData.height);
    el.canvasBox.classList.remove("has-after");
    syncPinOverlay();
    el.compareHint.textContent = box
      ? "White box marks the watermark being reversed. Drag it to reposition; use Zoom 3× to inspect."
      : "Run “Preview cleaned” to compare before and after.";
    el.canvasBox.hidden = false;
  }

  function candidateBox(candidate) {
    return candidate
      ? { x: candidate.x, y: candidate.y, w: candidate.alphaMap.width, h: candidate.alphaMap.height }
      : null;
  }

  async function previewFrame() {
    if (!currentBuffer || busy) return;
    clearError();
    el.previewBtn.disabled = true;
    try {
      const frame = await window.__decodeVideoFrame(currentBuffer, currentFrameFraction());
      previewImage = frame.imageData;
      setDims(frame.width, frame.height);
      const box = detection && detection.logo
        ? { x: detection.logo.x, y: detection.logo.y, w: detection.logo.side, h: detection.logo.side }
        : detection && detection.veo
          ? { x: detection.veo.x, y: detection.veo.y, w: detection.veo.width, h: detection.veo.height }
          : null;
      paintBefore(previewImage, box);
      dbg(`preview: ${frame.width}x${frame.height} @ ${Math.round(currentFrameFraction() * 100)}%` +
        (detection ? "" : " (run Detect for a box)"));
    } catch (err) {
      showError("Preview failed: " + (err && err.message ? err.message : String(err)));
    } finally {
      el.previewBtn.disabled = false;
    }
  }

  async function scrubFrame() {
    if (!currentBuffer || busy) return;
    const pct = Math.max(5, Math.min(95, Number(el.frameTime.value) || 5));
    updateFrameReadout();
    const token = previewToken;
    try {
      const frame = await window.__decodeVideoFrame(currentBuffer, pct / 100);
      if (token !== previewToken) return;
      previewImage = frame.imageData;
      setDims(frame.width, frame.height);
      const hasAfter = el.canvasBox.classList.contains("has-after");
      if (hasAfter) {
        const candidate = await previewCandidate(previewImage);
        if (token !== previewToken) return;
        if (candidate) {
          const prevSplit = Number(el.compareRange.value) || 50;
          showCleanPreview(candidate, prevSplit);
          return;
        }
      }
      const box = detection && detection.logo
        ? { x: detection.logo.x, y: detection.logo.y, w: detection.logo.side, h: detection.logo.side }
        : detection && detection.veo
          ? { x: detection.veo.x, y: detection.veo.y, w: detection.veo.width, h: detection.veo.height }
          : null;
      paintBefore(previewImage, box);
    } catch (err) {
      showError("Frame scrub failed: " + (err && err.message ? err.message : String(err)));
    }
  }

  // ---------- detection ----------

  // Compact score panel: three engine bars, the picked engine highlighted, and
  // one plain-language confidence line.
  function renderScorePanel(d) {
    if (!el.scorePanel) return;
    if (!d) {
      el.scorePanel.hidden = true;
      if (el.scorePick) el.scorePick.hidden = true;
      return;
    }
    const oldScore = d.scores && d.scores.old != null && isFinite(d.scores.old) ? Number(d.scores.old) : null;
    const newScore = d.scores && d.scores.new != null && isFinite(d.scores.new) ? Number(d.scores.new) : null;
    const veoScore = d.veo && d.veo.ncc != null && isFinite(d.veo.ncc) ? Number(d.veo.ncc) : null;
    const rows = {
      old: [oldScore, el.scoreFillOld, el.scoreValOld],
      new: [newScore, el.scoreFillNew, el.scoreValNew],
      veo: [veoScore, el.scoreFillVeo, el.scoreValVeo],
    };
    let picked = null;
    if (d.chosen === "veo") picked = "veo";
    else if (d.chosen === "diamond") picked = d.family === "new" ? "new" : "old";

    for (const key of Object.keys(rows)) {
      const val = rows[key][0];
      const fill = rows[key][1];
      const valEl = rows[key][2];
      if (!fill || !valEl) continue;
      const row = fill.closest(".score-row");
      const width = val == null ? 0 : Math.round(clamp(val, 0, 1) * 100);
      fill.style.width = width + "%";
      valEl.textContent = val == null ? "—" : val.toFixed(2);
      if (row) {
        row.classList.toggle("is-picked", picked === key);
        row.setAttribute("aria-current", picked === key ? "true" : "false");
      }
    }

    if (el.scorePick) {
      el.scorePick.hidden = !picked;
      el.scorePick.textContent = picked === "veo" ? "Selected · Veo wordmark"
        : picked === "new" ? "Selected · 2026 sparkle"
          : picked === "old" ? "Selected · Logo sparkle" : "";
    }

    let conf = "";
    if (el.scoreConfidence) el.scoreConfidence.classList.remove("is-none");
    if (picked === "veo" && veoScore != null) {
      conf = `${veoScore >= 0.8 ? "Strong match" : "Match"} — Veo wordmark (NCC ${veoScore.toFixed(2)})`;
    } else if (picked === "new" || picked === "old") {
      const sc = picked === "new" ? newScore : oldScore;
      const other = picked === "new" ? oldScore : newScore;
      const otherName = picked === "new" ? "logo" : "2026";
      const label = picked === "new" ? "2026 sparkle" : "Logo sparkle";
      if (sc != null) {
        conf = `${sc >= 0.55 ? "Strong match" : "Match"} — ${label} ` +
          `(${sc.toFixed(2)} vs ${otherName} ${other != null ? other.toFixed(2) : "not scored"})`;
      }
    }
    if (!conf) {
      const best = Math.max(oldScore != null ? oldScore : -1, newScore != null ? newScore : -1);
      const gate = (window.__erasioDetect && window.__erasioDetect.GATE_PEARSON) || 0.24;
      const veoGate = (window.__erasioDetect && window.__erasioDetect.MIN_VEO_NCC) || 0.60;
      if (veoScore != null && veoScore >= Math.max(0.4, veoGate * 0.55)) {
        conf = `No confident match — best Veo NCC ${veoScore.toFixed(2)} is below the ${veoGate.toFixed(2)} gate.`;
      } else if (best >= 0) {
        conf = `No confident match — best sparkle score ${best.toFixed(2)} is below the ${gate.toFixed(2)} gate.`;
      } else {
        conf = "No confident match — neither the sparkle nor Veo score cleared its gate.";
      }
      if (el.scoreConfidence) el.scoreConfidence.classList.add("is-none");
    }
    if (el.scoreConfidence) el.scoreConfidence.textContent = conf;
    el.scorePanel.hidden = false;
  }

  function describeDetection(d) {
    const bits = [];
    if (d.logo) {
      bits.push(`${d.logo.family === "new" ? "2026 sparkle" : "logo"} r=${d.logo.score.toFixed(2)} ` +
        `at ${d.logo.x},${d.logo.y} (${d.logo.side}px, opacity ${d.logo.opacity.toFixed(2)}` +
        (d.logo.drifted ? ", moved" : "") + ")");
    }
    if (d.veo) bits.push(`Veo NCC ${d.veo.ncc.toFixed(2)} at ${d.veo.x},${d.veo.y} (${d.veo.templateId})`);
    return bits.join(" · ");
  }

  async function detectWatermark(quiet, token) {
    if (!currentBuffer) return null;
    clearError();
    if (!quiet) {
      el.detectBtn.disabled = true;
      setDetectStatus("", "Scanning frames…");
    }
    try {
      const d = await window.__erasioDetect.detect(currentBuffer, {
        family: el.engineMode.value === "veo" ? "auto" : el.engineMode.value,
        settings: {
          maskScale: 1,
          baseStrength: Number(el.strength.value),
          edgeMode: el.edgeMode.value,
          edgeStrength: Number(el.cleanup.value),
        },
        onProgress: (r) => {
          if (!quiet) el.detectStatusText.textContent = `Scanning frames… ${Math.round(r * 100)}%`;
        },
      });
      if (token && token !== previewToken) return null; // a newer file was dropped
      detection = d;
      setDims(d.width, d.height);
      setDetectBadge(d);
      renderScorePanel(d);
      for (const note of d.notes || []) dbg("detect · " + note);
      dbg(`detect: ${d.width}x${d.height} — ${d.reason}`);

      let text = describeDetection(d) || "no template matched";
      if (d.chosen === "veo") text = "Veo wordmark found — " + text;
      else if (d.chosen === "diamond") text = "Watermark found — " + text;
      else text = "Nothing found — " + text;

      setDetectStatus(d.chosen ? "ok" : "warn", text);
      updateMobileBar();

      if (d.logo && !el.pinPosition.checked) {
        el.posSize.value = d.logo.side;
        el.posDx.value = d.width - (d.logo.x + d.logo.side);
        el.posDy.value = d.height - (d.logo.y + d.logo.side);
      }
      applyRememberedPin(d);
      updatePinMemoryNote();
      if (!quiet && previewImage) {
        const box = d.chosen === "diamond" && d.logo
          ? { x: d.logo.x, y: d.logo.y, w: d.logo.side, h: d.logo.side }
          : d.chosen === "veo" && d.veo
            ? { x: d.veo.x, y: d.veo.y, w: d.veo.width, h: d.veo.height }
            : null;
        paintBefore(previewImage, box);
      }
      return d;
    } catch (err) {
      showError("Detection failed: " + (err && err.message ? err.message : String(err)));
      return null;
    } finally {
      if (!quiet) el.detectBtn.disabled = false;
    }
  }

  // A candidate for the clean preview: the detector's calibrated one, or one
  // built at the pinned position.
  async function previewCandidate(imageData) {
    const width = imageData.width, height = imageData.height;
    if (el.pinPosition.checked) {
      const family = uiFamily();
      const info = applyEngineSettings(width, height);
      return window.__erasioDetect.buildCandidate(width, height, {
        x: info.box.x, y: info.box.y,
        family,
        frame: imageData,
        settings: {
          baseStrength: Number(el.strength.value),
          edgeMode: el.edgeMode.value,
          edgeStrength: Number(el.cleanup.value),
        },
      });
    }
    if (!detection || !detection.candidate) return null;
    return detection.candidate;
  }

  // ---------- clean preview ----------

  function endWorking() {
    el.canvasBox.classList.remove("preview-working");
    el.afterTag.textContent = "After";
    el.afterTag.classList.remove("working");
  }

  // Paint the cleaned frame and turn the single frame into a before/after slider.
  function showCleanPreview(candidate, splitPct) {
    const clone = new ImageData(new Uint8ClampedArray(previewImage.data), previewImage.width, previewImage.height);
    const out = window.__erasioInpaintFrame(clone, candidate);

    const box = candidateBox(candidate);
    paintBefore(previewImage, box);
    el.cleanPreview.width = out.width;
    el.cleanPreview.height = out.height;
    el.cleanPreview.getContext("2d").putImageData(out, 0, 0);

    el.canvasBox.classList.add("has-after");
    endWorking();
    el.canvasBox.hidden = false;
    setCompare(splitPct != null ? splitPct : 50);
    el.compareHint.textContent = pinMemoryApplied
      ? "Saved pin applied — drag the white box to fine-tune, or uncheck “Pin position manually” to auto-detect."
      : DRAG_HINT + ZOOM_HINT;
    dbg(`preview clean: pos=(${candidate.x},${candidate.y}) box=${candidate.alphaMap.width}px ` +
      `strength=${candidate.baseStrength.toFixed(2)} opacity=${candidate.opacity} ` +
      `cleanup=${candidate.edgeCleanup ? candidate.edgeCleanup.strength : "off"}`);
    return out;
  }

  // Runs automatically as soon as a file is dropped: show the original frame
  // straight away, locate the mark, then reveal the cleaned half of the slider.
  async function autoPreview(token) {
    if (!currentBuffer) return;
    try {
      const frame = await window.__decodeVideoFrame(currentBuffer, currentFrameFraction());
      if (token !== previewToken) return;
      previewImage = frame.imageData;
      setDims(frame.width, frame.height);
      applyRememberedPin(null);
      paintBefore(previewImage, null);

      el.canvasBox.classList.add("preview-working");
      el.afterTag.textContent = "Detecting…";
      el.afterTag.classList.add("working");
      el.compareHint.textContent = "Reading the video and locating the watermark…";

      // Non-quiet so the user sees the scan progress and the result pill.
      const d = await detectWatermark(false, token);
      if (token !== previewToken) return;

      if (!d && !el.pinPosition.checked) {
        endWorking();
        el.compareHint.textContent = "No watermark found — showing the original frame only.";
        return;
      }
      if (d && d.chosen === "veo") {
        endWorking();
        el.compareHint.textContent = "Veo wordmark found — before/after preview is not available; run “Remove watermark”.";
        return;
      }

      const candidate = await previewCandidate(previewImage);
      if (token !== previewToken) return;
      if (!candidate) {
        endWorking();
        el.compareHint.textContent = "Could not build the cleaned preview — run “Remove watermark” to check this clip.";
        return;
      }
      showCleanPreview(candidate, 50);
    } catch (err) {
      if (token !== previewToken) return;
      endWorking();
      showError("Preview failed: " + (err && err.message ? err.message : String(err)));
    }
  }

  async function cleanPreview() {
    if (!currentBuffer || busy) return;
    clearError();
    el.cleanPreviewBtn.disabled = true;
    el.canvasBox.classList.remove("has-after");
    try {
      if (!previewImage) {
        const frame = await window.__decodeVideoFrame(currentBuffer, currentFrameFraction());
        previewImage = frame.imageData;
        setDims(frame.width, frame.height);
      }
      if (!detection) await detectWatermark(true);
      const mode = el.engineMode.value;
      if (mode === "veo" || (mode === "auto" && detection && detection.chosen === "veo")) {
        showError("The Veo wordmark preview is not available yet — run the removal to check it.");
        return;
      }
      const candidate = await previewCandidate(previewImage);
      if (!candidate) {
        showError("No watermark position to preview. Run Detect first, or pin the position manually.");
        return;
      }
      showCleanPreview(candidate, Number(el.compareRange.value) || 50);
    } catch (err) {
      showError("Clean preview failed: " + (err && err.message ? err.message : String(err)));
    } finally {
      el.cleanPreviewBtn.disabled = false;
    }
  }

  // ---------- run ----------

  // ---------- progress telemetry & cooperative cancel ----------

  function makeAbortError() {
    const err = new Error("Cancelled by user");
    err.code = "OMNI_ABORT";
    return err;
  }

  function isAbortError(err) {
    return !!(err && err.code === "OMNI_ABORT");
  }

  function showCancelButton(show) {
    if (!el.cancelRunBtn) return;
    el.cancelRunBtn.hidden = !show;
    el.cancelRunBtn.disabled = false;
    el.cancelRunBtn.textContent = "Cancel";
  }

  function requestCancelRun() {
    if (!runState || runState.cancelRequested || !busy) return;
    runState.cancelRequested = true;
    if (el.cancelRunBtn) {
      el.cancelRunBtn.disabled = true;
      el.cancelRunBtn.textContent = "Cancelling…";
    }
    el.stage.textContent = "Cancelling — stopping the encoder…";
    if (el.topProgress) el.topProgress.classList.remove("active");
    dbg("cancel requested by user");
  }

  function updateProgressMeta() {
    if (!el.progressMeta) return;
    const rs = runState;
    if (!rs || el.progressBox.hidden) {
      el.progressMeta.hidden = true;
      return;
    }
    const now = Date.now();
    const elapsed = Math.max(0, (now - rs.startedAt) / 1000);
    const parts = [];
    const total = rs.totalFrames || (clipMeta && clipMeta.frames) || 0;
    const fps = rs.fps || (clipMeta && clipMeta.fps) || 0;
    if (rs.cancelled) {
      if (total) parts.push(rs.processed ? `Stopped at frame ${rs.processed} / ${total}` : `Stopped before frame 1 of ${total}`);
      else parts.push("Stopped early");
      parts.push("Elapsed " + formatClock(elapsed));
      el.progressMeta.textContent = parts.join(" · ");
      el.progressMeta.hidden = false;
      return;
    }
    if (total) {
      if (rs.stage === "process" || rs.stage === "mux" || rs.stage === "done") parts.push(`Frame ${rs.processed || 0} / ${total}`);
      else parts.push(`0 / ${total} frames`);
    } else {
      parts.push("Frames —");
    }
    parts.push(fps ? Math.round(fps) + " fps" : "fps —");
    let etaText;
    if (rs.stage === "done") etaText = "ETA 0:00";
    else if (rs.stage === "process" && rs.ratio >= 1) etaText = "ETA 0:00";
    else if (rs.stage === "process" && rs.etaSec != null) etaText = "ETA " + formatEta(rs.etaSec);
    else etaText = "ETA estimating…";
    parts.push(etaText);
    parts.push("Elapsed " + formatClock(elapsed));
    el.progressMeta.textContent = parts.join(" · ");
    el.progressMeta.hidden = false;
  }

  // Screen readers hear a milestone, not every 1% update.
  function announceProgress(pct, stage) {
    if (!el.srStatus) return;
    if (stage === "done") {
      lastAnnouncedQuarter = -1;
      el.srStatus.textContent = "Cleaned video ready.";
      return;
    }
    if (stage !== "process") return;
    const q = Math.min(75, Math.floor(pct / 25) * 25);
    if (q > 0 && q !== lastAnnouncedQuarter) {
      lastAnnouncedQuarter = q;
      el.srStatus.textContent = "Watermark removal " + q + " percent complete.";
    }
  }

  function setProgress(stage, ratio) {
    const now = Date.now();
    lastProgressAt = now;
    stallNoticeAt = 0;
    el.stage.textContent = STAGE_LABELS[stage] || stage || "Working…";
    const pct = Math.round((ratio || 0) * 100);
    el.percent.textContent = pct + "%";
    el.barFill.style.width = pct + "%";
    if (el.progressBar) el.progressBar.setAttribute("aria-valuenow", String(pct));
    announceProgress(pct, stage);
    if (el.topProgress) {
      el.topProgress.style.width = pct + "%";
      el.topProgress.classList.toggle("active", !!stage && stage !== "done" && !(runState && runState.cancelRequested));
    }
    if (stage) el.engineLog.textContent = "engine stage: " + stage;
    if (runState) {
      const rs = runState;
      const r = Math.max(0, Math.min(1, Number(ratio) || 0));
      if (stage !== rs.stage) {
        if (stage === "process") {
          rs.processStartAt = now;
          rs.processStartRatio = r;
          rs.etaSec = null;
        }
        rs.stage = stage;
      }
      rs.ratio = r;
      if (rs.totalFrames) {
        rs.processed = stage === "process" ? Math.min(rs.totalFrames, Math.round(r * rs.totalFrames)) : rs.processed;
      }
      if (stage === "process" && rs.processStartAt) {
        const elapsedProc = (now - rs.processStartAt) / 1000;
        const doneFrac = r - rs.processStartRatio;
        if (r >= 1) {
          rs.etaSec = 0;
        } else if (doneFrac > 0.012 && elapsedProc > 0.25) {
          const rate = doneFrac / elapsedProc;
          if (rate > 0) {
            const inst = (1 - r) / rate;
            rs.etaSec = rs.etaSec == null ? inst : rs.etaSec * 0.6 + inst * 0.4;
          }
        }
      } else if (stage === "mux" || stage === "done") {
        rs.etaSec = 0;
      }
      updateProgressMeta();
    }
    updateMobileBar();
  }

  function selectEngine(d) {
    const mode = el.engineMode.value;
    const chosen = d ? d.chosen : null;
    const useVeo = mode === "veo" || (mode === "auto" && chosen === "veo");
    const sparkleRequested = mode === "old" || mode === "new" ||
      (mode === "auto" && chosen === "diamond");
    return {
      useVeo,
      useSparkle: !useVeo && (sparkleRequested || el.pinPosition.checked || el.forceRun.checked),
    };
  }

  function qualityLabelNow() {
    const key = currentPresetKey();
    const b = el.bitrateMult ? el.bitrateMult.value : "1";
    return (key ? PRESETS[key].label : "Custom") + " · " + b + "×";
  }

  function renderResultChips(engineLabel, width, height, elapsedSec, qualityLabel) {
    if (!el.resultChips) return;
    el.resultChips.replaceChildren();
    const chips = [
      "Engine: " + engineLabel,
      width && height ? `${width}×${height}` : null,
      "Quality: " + (qualityLabel || qualityLabelNow()),
      "Time: " + Number(elapsedSec).toFixed(1) + "s",
    ].filter(Boolean);
    for (const text of chips) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = text;
      el.resultChips.appendChild(chip);
    }
    el.resultChips.hidden = false;
  }

  async function run() {
    if (!currentBuffer || busy || batchRunning) return;
    busy = true;
    const startedAt = performance.now();
    const runQuality = qualityLabelNow();
    lastProgressAt = Date.now();
    stallNoticeAt = 0;
    lastAnnouncedQuarter = -1;
    clearError();
    el.result.hidden = true;
    if (el.resultCompareBtn) el.resultCompareBtn.hidden = true;
    el.progressBox.hidden = false;
    el.runBtn.disabled = true;
    el.previewBtn.disabled = true;
    el.detectBtn.disabled = true;
    runState = {
      startedAt: Date.now(),
      stage: "detect",
      ratio: 0,
      totalFrames: (clipMeta && clipMeta.frames) || 0,
      fps: (clipMeta && clipMeta.fps) || 0,
      processed: 0,
      processStartAt: 0,
      processStartRatio: 0,
      etaSec: null,
      cancelRequested: false,
      cancelled: false,
    };
    showCancelButton(true);
    setProgress("detect", 0);

    // Erasio's engine has no AbortSignal. Throwing from inside onProgress while
    // it is processing frames sets its decodeError, which the engine rethrows
    // out of the decode loop — unwinding the encode without touching vendor/.
    // Once cancel is requested we stop relaying progress to the UI: the
    // engine's already-queued decoder callbacks keep firing while it unwinds,
    // and without this guard the bar would race to 100% ("Stopped at frame
    // 60 / 60") even though those frames were discarded.
    const engineProgress = ({ stage, ratio }) => {
      if (runState && runState.cancelRequested) {
        if (stage === "process" || stage === "mux" || stage === "done") throw makeAbortError();
        return;
      }
      setProgress(stage, ratio);
    };
    const checkCancelled = () => {
      if (runState && runState.cancelRequested) throw makeAbortError();
    };

    try {
      readSettings();

      if (!detection) {
        const d = await detectWatermark(true);
        checkCancelled();
        if (!d && !el.pinPosition.checked && !el.forceRun.checked) {
          throw new Error("no watermark detected — nothing was re-encoded. " +
            "Use Preview cleaned to check the box, pin the position manually, or tick " +
            "\"Run even if nothing is detected\".");
        }
      }

      const { useVeo, useSparkle } = selectEngine(detection);

      if (!useVeo && !useSparkle) {
        throw new Error("no watermark detected — nothing was re-encoded. Use Preview " +
          "cleaned to check the box, pin the position manually, or tick " +
          "\"Run even if nothing is detected\".");
      }

      // Detection carries the clip size; when it failed, take it from a frame.
      let width = detection && detection.width;
      let height = detection && detection.height;
      if (!width || !height) {
        const frame = await window.__decodeVideoFrame(currentBuffer, 0.05);
        checkCancelled();
        width = frame.width;
        height = frame.height;
      }

      let blob;
      let runFamily = uiFamily();
      if (useVeo) {
        dbg("engine: Veo wordmark");
        checkCancelled();
        try {
          blob = await window.__purifyVeoVideo(currentBuffer, { onProgress: engineProgress });
        } catch (err) {
          if (err && err.code === "ERASIO_NO_WATERMARK") {
            throw new Error("the Veo wordmark was not found in this clip — pick " +
              "\"Logo only\" if it is a Gemini/Omni sparkle video.");
          }
          throw err;
        }
      } else {
        // The engine runs Erasio's own calibration (fixed inset table, Pearson
        // score, two-level opacity, edge rule). We only hand it the family and
        // an optional pinned position.
        const info = applyEngineSettings(width, height);
        runFamily = info.family;
        checkCancelled();
        await publishConfig();
        checkCancelled();
        dbg(`engine: sparkle family=${info.family}` +
          (settings.maskPosition
            ? ` pinned dx=${settings.maskPosition.dx} dy=${settings.maskPosition.dy}`
            : " offsets") +
          ` strength=${settings.baseStrength.toFixed(2)} bitrate=${settings.bitrateMult}x edge=${settings.edgeMode}`);
        blob = await window.__purifyVideo(currentBuffer, { onProgress: engineProgress });
        if (info.box) dbg(`box: ${info.box.w}px at ${info.box.x},${info.box.y}`);
      }
      checkCancelled(); // discard a late result if Cancel landed after the last callback

      const elapsedSec = (performance.now() - startedAt) / 1000;
      const engineLabel = useVeo ? "Veo wordmark" : (runFamily === "new" ? "2026 sparkle" : "Logo sparkle");
      resetResultUI();
      resultEngineLabel = engineLabel;
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      resultUrl = URL.createObjectURL(blob);
      el.download.href = resultUrl;
      const base = (currentFile ? currentFile.name : "video").replace(/\.[^.]+$/, "");
      el.download.download = base + "-nowatermark.mp4";
      el.download.textContent = "Download clean MP4 · " + formatBytes(blob.size);
      el.resultSize.textContent = currentFile
        ? `Source ${formatBytes(currentFile.size)} → output ${formatBytes(blob.size)}`
        : `Output ${formatBytes(blob.size)}`;
      renderResultChips(engineLabel, width, height, elapsedSec, runQuality);
      if (el.resultCompareBtn) {
        el.resultCompareBtn.hidden = false;
        el.resultCompareBtn.setAttribute("aria-pressed", "false");
        el.resultCompareBtn.textContent = "Compare with original";
      }
      if (el.resultVideo) {
        el.resultVideo.src = resultUrl;
        el.resultVideo.hidden = false;
      }
      if (el.resultNudge) {
        el.resultNudge.hidden = false;
        if (el.adjustPinBtn) el.adjustPinBtn.hidden = useVeo;
      }
      if (el.mobileBarDownload) {
        el.mobileBarDownload.href = resultUrl;
        el.mobileBarDownload.download = el.download.download;
        el.mobileBarDownload.textContent = "Download · " + formatBytes(blob.size);
        el.mobileBarDownload.hidden = false;
      }
      el.shareBtn.hidden = true;
      resultShareFile = null;
      if (isTouch && navigator.canShare) {
        try {
          const file = new File([blob], base + "-nowatermark.mp4", { type: "video/mp4" });
          if (navigator.canShare({ files: [file] })) {
            resultShareFile = file;
            el.shareBtn.hidden = false;
          }
        } catch (err) { /* share is a bonus, never block the download */ }
      }
      setProgress("done", 1);
      showCancelButton(false);
      if (runState) {
        runState.stage = "done";
        runState.etaSec = 0;
        if (runState.totalFrames) runState.processed = runState.totalFrames;
        updateProgressMeta();
      }
      el.result.hidden = false;
      dismissStartGuide();
      autoplayResult();
      updateMobileBar();
      scrollResultIntoView();
    } catch (err) {
      if (isAbortError(err)) {
        if (runState) {
          runState.cancelled = true;
          runState.etaSec = null;
        }
        el.stage.textContent = "Cancelled";
        el.engineLog.textContent = "Run cancelled — nothing was downloaded. You can adjust settings and run again.";
        if (el.topProgress) {
          el.topProgress.style.width = "0%";
          el.topProgress.classList.remove("active");
        }
        updateProgressMeta();
        showCancelButton(false);
        dbg("run cancelled");
      } else {
        const msg = explainError(err);
        showError("Processing failed: " + msg +
          (msg.includes("Unsupported dimensions")
            ? " — this engine is calibrated for 720p / 1080p (16:9 or 9:16) only."
            : ""));
        showCancelButton(false);
      }
    } finally {
      busy = false;
      runState = null;
      el.runBtn.disabled = false;
      el.previewBtn.disabled = false;
      el.detectBtn.disabled = false;
      updateMobileBar();
    }
  }

  // ---------- bulk processing ----------

  function showBatchError(message) {
    el.batchError.textContent = message || "";
    el.batchError.hidden = !message;
  }

  function outputName(item) {
    return item.name.replace(/\.[^.]+$/, "") + "-nowatermark.mp4";
  }

  // ---------- batch thumbnails, metadata chips, inline ETA ----------

  function batchChipText(item) {
    const bits = [];
    if (item.width && item.height) bits.push(item.width + "×" + item.height);
    if (item.durationSec != null && isFinite(item.durationSec) && item.durationSec > 0) {
      bits.push(formatClock(item.durationSec));
    }
    return bits.join(" · ");
  }

  function updateBatchChip(item) {
    item.chipText = batchChipText(item) || null;
    if (!item.chipEl) return;
    item.chipEl.textContent = item.chipText || "";
    item.chipEl.hidden = !item.chipText;
  }

  function applyBatchThumb(item) {
    if (!item.thumb || !item.thumbEl) return;
    if (item.thumbEl.tagName === "IMG") {
      if (item.thumbEl.src !== item.thumb) item.thumbEl.src = item.thumb;
      return;
    }
    const img = document.createElement("img");
    img.className = "batch-thumb";
    img.alt = "";
    img.decoding = "async";
    img.src = item.thumb;
    item.thumbEl.replaceWith(img);
    item.thumbEl = img;
  }

  function enqueueBatchThumb(item) {
    if (!item || item.thumb || item.thumbQueued) return;
    item.thumbQueued = true;
    batchThumbQueue.push(item);
    pumpBatchThumbs();
  }

  function pumpBatchThumbs() {
    if (batchThumbBusy) return;
    let next = null;
    while (batchThumbQueue.length) {
      const candidate = batchThumbQueue.shift();
      if (batchItems.includes(candidate)) { next = candidate; break; }
    }
    if (!next) return;
    batchThumbBusy = true;
    loadBatchThumb(next, () => {
      batchThumbBusy = false;
      pumpBatchThumbs();
    });
  }

  // Detached <video> probe: reads width/height/duration and grabs the first
  // frame for the queue row. One at a time so phones don't open many decoders.
  function loadBatchThumb(item, done) {
    let finished = false;
    let url = null;
    let video = null;
    let timer = 0;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (video) {
        video.onloadedmetadata = null;
        video.onloadeddata = null;
        video.oncanplay = null;
        video.onerror = null;
        video.removeAttribute("src");
      }
      if (url) URL.revokeObjectURL(url);
      done();
    };
    try {
      url = URL.createObjectURL(item.file);
      video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("playsinline", "");
      video.setAttribute("muted", "");
      timer = setTimeout(finish, 9000);

      const captureMeta = () => {
        const w = video.videoWidth || 0;
        const h = video.videoHeight || 0;
        const dur = isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        let changed = false;
        if (w && h && (item.width !== w || item.height !== h)) {
          item.width = w; item.height = h; changed = true;
        }
        if (dur && item.durationSec !== dur) { item.durationSec = dur; changed = true; }
        if (changed) updateBatchChip(item);
      };
      const drawThumb = () => {
        if (finished || item.thumb) return;
        const w = video.videoWidth || 0;
        const h = video.videoHeight || 0;
        if (!w || !h) return;
        captureMeta();
        try {
          const scale = Math.min(1, 144 / w);
          const cw = Math.max(2, Math.round(w * scale));
          const ch = Math.max(2, Math.round(h * scale));
          const canvas = document.createElement("canvas");
          canvas.width = cw;
          canvas.height = ch;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(video, 0, 0, cw, ch);
          item.thumb = canvas.toDataURL("image/jpeg", 0.72);
          applyBatchThumb(item);
          if (item.durationSec > 0) finish();
        } catch (err) { /* keep the MP4 placeholder */ }
      };
      video.onloadedmetadata = captureMeta;
      video.onloadeddata = () => { captureMeta(); drawThumb(); };
      video.oncanplay = () => { captureMeta(); drawThumb(); };
      video.onerror = () => finish();
      video.src = url;
    } catch (err) {
      finish();
    }
  }

  function batchSpeedFactor() {
    let sumT = 0, sumD = 0;
    for (const it of batchItems) {
      if (it.status === "done" && it.elapsedSec != null && it.durationSec > 0) {
        sumT += it.elapsedSec;
        sumD += it.durationSec;
      }
    }
    if (sumD > 0) return sumT / sumD;
    const active = batchItems.find((i) => i.status === "working");
    if (active && active.durationSec > 0 && active.startedAt &&
        active.stage === "process" && active.etaSec != null && isFinite(active.etaSec)) {
      const elapsed = (Date.now() - active.startedAt) / 1000;
      const estTotal = elapsed + Math.max(0, active.etaSec);
      if (estTotal > 0) return estTotal / active.durationSec;
    }
    return null;
  }

  function estimateBatchEta() {
    if (!batchRunning) return null;
    const now = Date.now();
    const factor = batchSpeedFactor();
    const active = batchItems.find((i) => i.status === "working");
    let total = 0;
    if (active) {
      let remain = null;
      if (active.stage === "process" && active.etaSec != null && isFinite(active.etaSec)) {
        remain = Math.max(0, active.etaSec) + 0.6; // small mux allowance
      } else if (factor != null && active.durationSec > 0 && active.startedAt) {
        const elapsed = (now - active.startedAt) / 1000;
        remain = Math.max(0, active.durationSec * factor - elapsed);
      }
      if (remain == null) return null;
      total += remain;
    }
    let sumKnown = 0, countKnown = 0;
    for (const it of batchItems) {
      if (it.durationSec > 0) { sumKnown += it.durationSec; countKnown++; }
    }
    const avgDur = countKnown ? sumKnown / countKnown : 0;
    for (const it of batchItems) {
      if (it.status !== "queued") continue;
      if (factor == null) return null;
      const dur = it.durationSec > 0 ? it.durationSec : avgDur;
      if (!(dur > 0)) return null;
      total += dur * factor;
    }
    return total;
  }

  function updateBatchItemMeta(item) {
    if (!item || !item.metaEl) return;
    if (item.status !== "working") { item.metaEl.hidden = true; return; }
    const bits = [];
    const frames = item.engineFrames || item.frames || 0;
    if (frames && item.stage === "process") {
      const done = Math.min(frames, Math.max(0, Math.round((item.engineRatio || 0) * frames)));
      bits.push(`Frame ${done} / ${frames}`);
    }
    if (item.stage === "process") {
      bits.push(item.etaSec != null ? "ETA ~" + formatEta(item.etaSec) : "ETA estimating…");
    } else if (item.stage === "mux") {
      bits.push("ETA ~<1s");
    }
    if (item.startedAt) bits.push("Elapsed " + formatClock((Date.now() - item.startedAt) / 1000));
    if (!bits.length) { item.metaEl.hidden = true; return; }
    item.metaEl.textContent = bits.join(" · ");
    item.metaEl.hidden = false;
  }

  function renderBatchCounts(done, failed, working, queued) {
    if (!el.batchCounts) return;
    el.batchCounts.replaceChildren();
    const add = (cls, text) => {
      if (el.batchCounts.childNodes.length) el.batchCounts.appendChild(document.createTextNode(" · "));
      const span = document.createElement("span");
      span.className = cls;
      span.textContent = text;
      el.batchCounts.appendChild(span);
    };
    add("count-done", done + " done");
    if (failed) add("count-failed", failed + " failed");
    if (working) add("count-working", working + " working");
    if (queued) add("count-queued", queued + " queued");
    el.batchCounts.hidden = false;
  }

  function acceptFiles(files) {
    if (!canProcess) {
      if (files && files.length) {
        el.supportCard.hidden = false;
        el.supportCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    const list = Array.from(files || []);
    if (!list.length) return;
    const videos = list.filter((f) => /\.mp4$/i.test(f.name) || f.type === "video/mp4");
    showBatchError(videos.length === list.length ? "" :
      "Skipped " + (list.length - videos.length) + " non-MP4 file(s) — bulk mode accepts MP4 only.");
    if (!videos.length) return;
    if (videos.length === 1 && !batchItems.length && !batchRunning) {
      void acceptFile(videos[0]); // normal single-file flow
      return;
    }
    addBatchFiles(videos);
  }

  function makeBatchItem(file) {
    return {
      file, name: file.name, size: file.size,
      status: "queued", statusText: null, blob: null, url: null, error: null,
      durationSec: null, width: null, height: null, frames: 0, fps: 0,
      thumb: null, thumbQueued: false, chipText: null, chipEl: null, thumbEl: null, metaEl: null,
      startedAt: 0, elapsedSec: null, ratio: 0, overallRatio: 0, stage: null,
      etaSec: null, engineStartedAt: 0, engineStartRatio: 0, engineRatio: 0,
      engineFrames: 0, engineFps: 0,
    };
  }

  function addBatchFiles(files) {
    for (const file of files) {
      const item = makeBatchItem(file);
      batchItems.push(item);
      enqueueBatchThumb(item);
      // Read duration/frame count from the moov box early so the overall ETA
      // does not have to wait for the sequential thumbnail pass.
      void readClipMeta(file).then((meta) => {
        if (!meta || !batchItems.includes(item)) return;
        if (!(item.durationSec > 0) && meta.duration > 0) item.durationSec = meta.duration;
        if (!item.frames && meta.frames) item.frames = meta.frames;
        if (!item.fps && meta.fps) item.fps = meta.fps;
        updateBatchChip(item);
      });
    }
    batchStopRequested = false;
    batchStallNote = "";
    resetUI(); // hide the single-file editor and its stale preview
    el.batchCard.hidden = false;
    if (isTouch) el.batchCard.scrollIntoView({ behavior: "smooth", block: "start" });
    showBatchError("");
    renderBatch();
    updateBatchSummary(true);
    if (!batchRunning) void runBatch();
  }

  function removeBatchItem(item) {
    if (item.status === "working") return;
    if (item.url) URL.revokeObjectURL(item.url);
    batchItems = batchItems.filter((i) => i !== item);
    if (!batchItems.length && !batchRunning) {
      clearBatch();
      return;
    }
    renderBatch();
    updateBatchSummary(true);
  }

  function resetBatchItemForRetry(item) {
    if (item.url) { URL.revokeObjectURL(item.url); item.url = null; }
    item.blob = null;
    item.status = "queued";
    item.statusText = null;
    item.error = null;
    item.startedAt = 0;
    item.elapsedSec = null;
    item.ratio = 0;
    item.overallRatio = 0;
    item.stage = null;
    item.etaSec = null;
    item.engineStartedAt = 0;
    item.engineStartRatio = 0;
    item.engineRatio = 0;
    item.engineFrames = 0;
    item.engineFps = 0;
  }

  function retryBatchItem(item) {
    if (item.status !== "error") return;
    resetBatchItemForRetry(item);
    batchStopRequested = false;
    batchStallNote = "";
    renderBatch();
    updateBatchSummary(true);
    if (!batchRunning) void runBatch();
  }

  function retryFailedBatch() {
    if (batchRunning) return;
    let any = false;
    for (const it of batchItems) {
      if (it.status !== "error") continue;
      resetBatchItemForRetry(it);
      any = true;
    }
    if (!any) return;
    batchStopRequested = false;
    batchStallNote = "";
    renderBatch();
    updateBatchSummary(true);
    void runBatch();
  }

  // Pointer-driven reorder via the row's grip handle. Rows shuffle live as the
  // pointer crosses their midpoints; the DOM order is committed on release.
  function beginBatchDrag(e, item, handle, row) {
    if (batchRunning || item.status === "working" || batchItems.length < 2) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    try { handle.setPointerCapture(e.pointerId); } catch (err) { /* not captured */ }
    batchDrag = { id: e.pointerId, item, handle, row, startY: e.clientY, moved: false };
    row.classList.add("is-dragging");
    window.addEventListener("pointermove", moveBatchDrag, { passive: false });
    window.addEventListener("pointerup", onBatchDragUp);
    window.addEventListener("pointercancel", onBatchDragCancel);
  }

  function moveBatchDrag(e) {
    if (!batchDrag || e.pointerId !== batchDrag.id) return;
    e.preventDefault();
    const row = batchDrag.row;
    if (Math.abs(e.clientY - batchDrag.startY) > 3) batchDrag.moved = true;
    const others = Array.from(el.batchList.children).filter((r) => r !== row);
    let beforeEl = null;
    for (const r of others) {
      const rect = r.getBoundingClientRect();
      if (e.clientY < rect.top + rect.height / 2) { beforeEl = r; break; }
    }
    if (beforeEl) {
      if (row.nextElementSibling !== beforeEl) el.batchList.insertBefore(row, beforeEl);
    } else if (el.batchList.lastElementChild !== row) {
      el.batchList.appendChild(row);
    }
  }

  function onBatchDragUp(e) { endBatchDrag(e, false); }
  function onBatchDragCancel(e) { endBatchDrag(e, true); }

  function endBatchDrag(e, cancelled) {
    if (!batchDrag) return;
    if (e && e.pointerId != null && e.pointerId !== batchDrag.id) return;
    const info = batchDrag;
    batchDrag = null;
    window.removeEventListener("pointermove", moveBatchDrag);
    window.removeEventListener("pointerup", onBatchDragUp);
    window.removeEventListener("pointercancel", onBatchDragCancel);
    info.row.classList.remove("is-dragging");
    try { info.handle.releasePointerCapture(info.id); } catch (err) { /* ignore */ }
    if (!cancelled) {
      const ordered = [];
      Array.from(el.batchList.children).forEach((r) => {
        const it = batchItems.find((candidate) => candidate.rowEl === r);
        if (it) ordered.push(it);
      });
      if (ordered.length === batchItems.length) batchItems = ordered;
      if (info.moved) dbg("batch reordered");
    }
    renderBatch();
    updateBatchSummary(true);
  }

  function renderBatch() {
    el.batchList.replaceChildren();
    batchItems.forEach((item) => {
      const row = document.createElement("li");
      row.className = "batch-row " + item.status;

      const drag = document.createElement("button");
      drag.type = "button";
      drag.className = "batch-drag";
      drag.title = "Drag to reorder";
      drag.setAttribute("aria-label", `Drag to reorder ${item.name}`);
      const dragLocked = batchRunning || item.status === "working" || batchItems.length < 2;
      drag.disabled = dragLocked;
      if (dragLocked) drag.classList.add("is-disabled");
      drag.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>';
      drag.addEventListener("pointerdown", (e) => beginBatchDrag(e, item, drag, row));

      let thumbEl;
      if (item.thumb) {
        thumbEl = document.createElement("img");
        thumbEl.className = "batch-thumb";
        thumbEl.alt = "";
        thumbEl.decoding = "async";
        thumbEl.src = item.thumb;
      } else {
        thumbEl = document.createElement("span");
        thumbEl.className = "batch-thumb";
        thumbEl.textContent = "MP4";
        thumbEl.setAttribute("aria-hidden", "true");
      }
      item.thumbEl = thumbEl;

      const info = document.createElement("div");
      info.className = "batch-info";
      const name = document.createElement("strong");
      name.textContent = item.name;
      name.title = item.name;
      const sub = document.createElement("span");
      sub.className = "batch-sub";
      const status = document.createElement("span");
      status.className = "batch-status " + item.status;
      status.textContent = statusLabel(item);
      const size = document.createElement("span");
      size.textContent = formatBytes(item.size);
      const chip = document.createElement("span");
      chip.className = "batch-meta-chip";
      const chipText = batchChipText(item);
      chip.textContent = chipText;
      chip.hidden = !chipText;
      item.chipEl = chip;
      sub.append(status, document.createTextNode("·"), size, chip);
      const barBox = document.createElement("div");
      barBox.className = "batch-bar";
      barBox.hidden = item.status !== "working";
      const barFill = document.createElement("div");
      barFill.style.width = Math.round((item.overallRatio || 0) * 100) + "%";
      barBox.appendChild(barFill);
      const meta = document.createElement("span");
      meta.className = "batch-item-meta";
      meta.hidden = true;
      item.metaEl = meta;
      info.append(name, sub, barBox, meta);

      const rowActions = document.createElement("div");
      rowActions.className = "batch-row-actions";

      const link = document.createElement("a");
      link.className = "btn sm batch-dl";
      link.textContent = "Download";
      link.download = outputName(item);
      link.hidden = item.status !== "done" || !item.url;
      if (item.url) link.href = item.url;
      rowActions.appendChild(link);

      if (item.status === "error") {
        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "btn sm";
        retryBtn.textContent = "Retry";
        retryBtn.addEventListener("click", () => retryBatchItem(item));
        rowActions.appendChild(retryBtn);
      }

      item.removeEl = null;
      if (item.status !== "working") {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn sm ghost";
        removeBtn.textContent = "Remove";
        removeBtn.setAttribute("aria-label", `Remove ${item.name}`);
        removeBtn.addEventListener("click", () => removeBatchItem(item));
        rowActions.appendChild(removeBtn);
        item.removeEl = removeBtn;
      }

      row.append(drag, thumbEl, info, rowActions);
      el.batchList.appendChild(row);
      item.rowEl = row;
      item.statusEl = status;
      item.barBox = barBox;
      item.barFill = barFill;
      item.linkEl = link;
      if (item.status === "working") updateBatchItemMeta(item);
    });
  }

  function setRowStatus(item, status, text) {
    const prev = item.status;
    item.status = status;
    item.statusText = text || null;
    if (status === "done" || status === "error") {
      renderBatch();
      updateBatchSummary(true);
      return;
    }
    if (item.rowEl) {
      item.rowEl.className = "batch-row " + status;
      item.statusEl.className = "batch-status " + status;
      item.statusEl.textContent = statusLabel(item);
      if (status === "working") {
        item.barBox.hidden = false;
        // Rows start life as queued (with a Remove button); hide it while the
        // engine is working on this file — removeBatchItem() ignores working rows.
        if (item.removeEl) item.removeEl.hidden = true;
        updateBatchItemMeta(item);
      } else if (item.metaEl) {
        item.metaEl.hidden = true;
      }
    }
    updateBatchSummary(prev !== status);
  }

  function statusLabel(item) {
    return item.statusText ||
      ({ queued: "Queued", working: "Working", done: "Done", error: "Failed" })[item.status];
  }

  function setRowProgress(item, ratio) {
    const r = Math.max(0, Math.min(1, Number(ratio) || 0));
    item.overallRatio = r;
    lastProgressAt = Date.now();
    stallNoticeAt = 0;
    if (batchStallNote) batchStallNote = "";
    if (!item.barBox) return;
    item.barBox.hidden = false;
    item.barFill.style.width = Math.round(r * 100) + "%";
  }

  function updateBatchSummary(force) {
    if (batchRunning && !force) {
      const now = Date.now();
      if (now - lastBatchLiveAt < 250) return;
    }
    lastBatchLiveAt = Date.now();
    if (!batchItems.length) {
      el.batchStatus.textContent = "No files queued.";
      el.batchOverall.style.width = "0%";
      el.batchDownloadAll.disabled = true;
      if (el.batchCounts) { el.batchCounts.replaceChildren(); el.batchCounts.hidden = true; }
      if (el.batchRetryFailed) { el.batchRetryFailed.hidden = true; el.batchRetryFailed.disabled = false; }
      if (el.batchSaveDir) el.batchSaveDir.hidden = true;
      if (el.batchStop) el.batchStop.hidden = true;
      el.batchClear.disabled = false;
      updateMobileBar();
      return;
    }
    const total = batchItems.length;
    const done = batchItems.filter((i) => i.status === "done").length;
    const failed = batchItems.filter((i) => i.status === "error").length;
    const working = batchItems.filter((i) => i.status === "working").length;
    const queued = batchItems.filter((i) => i.status === "queued").length;
    const active = batchItems.find((i) => i.status === "working");
    el.batchOverall.style.width = Math.round(((done + failed) / total) * 100) + "%";
    el.batchDownloadAll.disabled = done === 0;
    el.batchClear.disabled = batchRunning;
    renderBatchCounts(done, failed, working, queued);
    if (el.batchRetryFailed) {
      el.batchRetryFailed.hidden = failed === 0;
      el.batchRetryFailed.disabled = batchRunning;
    }
    if (el.batchDlNote) el.batchDlNote.hidden = false;

    if (el.batchSaveDir) {
      el.batchSaveDir.hidden = !(typeof window.showDirectoryPicker === "function" && done > 0);
    }
    if (el.batchStop) {
      if (batchRunning) {
        el.batchStop.hidden = false;
        el.batchStop.disabled = batchStopRequested;
        el.batchStop.textContent = batchStopRequested ? "Stopping…" : "Stop queue";
      } else if (queued > 0) {
        el.batchStop.hidden = false;
        el.batchStop.disabled = false;
        el.batchStop.textContent = "Resume queue";
      } else {
        el.batchStop.hidden = true;
      }
    }

    let statusText;
    if (batchStallNote) {
      statusText = batchStallNote;
    } else if (active) {
      statusText = `Processing ${batchItems.indexOf(active) + 1} of ${total}: ${active.name}`;
    } else if (batchRunning) {
      statusText = `Starting next file… (${done + failed}/${total} finished)`;
    } else if (queued > 0) {
      statusText = `Paused — ${done} cleaned, ${queued} queued out of ${total}.`;
    } else {
      statusText = `Finished — ${done} cleaned, ${failed} failed out of ${total}.`;
    }
    if (batchRunning && !batchStallNote) {
      const eta = estimateBatchEta();
      statusText += eta == null ? " · Overall ETA estimating…" : ` · Overall ETA ~${formatEta(eta)}`;
      if (batchStartedAt) statusText += ` · Elapsed ${formatClock((Date.now() - batchStartedAt) / 1000)}`;
    }
    if (el.batchStatus.textContent !== statusText) el.batchStatus.textContent = statusText;
    updateMobileBar();
  }

  async function processBatchItem(item) {
    const startedAt = Date.now();
    item.startedAt = startedAt;
    item.elapsedSec = null;
    item.ratio = 0;
    item.overallRatio = 0;
    item.stage = null;
    item.etaSec = null;
    item.engineStartedAt = 0;
    item.engineStartRatio = 0;
    item.engineRatio = 0;
    item.engineFrames = 0;
    item.engineFps = 0;
    lastProgressAt = startedAt;
    stallNoticeAt = 0;
    batchStallNote = "";
    setRowStatus(item, "working", "Reading…");
    setRowProgress(item, 0);
    try {
      readSettings();
      const buffer = await item.file.arrayBuffer();
      const frame = await window.__decodeVideoFrame(buffer, 0.05);
      const width = frame.width, height = frame.height;
      if (item.width !== width || item.height !== height) {
        item.width = width;
        item.height = height;
        updateBatchChip(item);
      }

      setRowStatus(item, "working", "Detecting…");
      setRowProgress(item, 0.08);
      const d = await window.__erasioDetect.detect(buffer, {
        family: el.engineMode.value === "veo" ? "auto" : el.engineMode.value,
        settings: {
          maskScale: 1,
          baseStrength: Number(el.strength.value),
          edgeMode: el.edgeMode.value,
          edgeStrength: Number(el.cleanup.value),
        },
        onProgress: (r) => {
          setRowProgress(item, 0.08 + (r || 0) * 0.22);
          setRowStatus(item, "working", `Detecting… ${Math.round((r || 0) * 100)}%`);
        },
      });
      item.detection = d;
      detection = d; // applyEngineSettings() uses the cached detection for drifted marks
      applyRememberedPin(d, pinMemoryApplied);

      const { useVeo, useSparkle } = selectEngine(d);
      if (!useVeo && !useSparkle) throw new Error("no watermark detected — nothing was re-encoded");

      const onEngineProgress = ({ stage, ratio }) => {
        const now = Date.now();
        const r = Math.max(0, Math.min(1, Number(ratio) || 0));
        if (stage !== item.stage) {
          if (stage === "process") {
            item.engineStartedAt = now;
            item.engineStartRatio = r;
            item.etaSec = null;
          }
          item.stage = stage;
        }
        item.engineRatio = r;
        if (stage === "process" && item.engineStartedAt) {
          const elapsedProc = (now - item.engineStartedAt) / 1000;
          const doneFrac = r - item.engineStartRatio;
          if (r >= 1) {
            item.etaSec = 0;
          } else if (doneFrac > 0.012 && elapsedProc > 0.25) {
            const rate = doneFrac / elapsedProc;
            if (rate > 0) {
              const inst = (1 - r) / rate;
              item.etaSec = item.etaSec == null ? inst : item.etaSec * 0.6 + inst * 0.4;
            }
          }
        } else if (stage === "mux" || stage === "done") {
          item.etaSec = 0;
        }
        setRowProgress(item, 0.3 + r * 0.7);
        setRowStatus(item, "working", (STAGE_LABELS[stage] || stage || "Processing").replace("…", ""));
      };

      let blob;
      if (useVeo) {
        try {
          blob = await window.__purifyVeoVideo(buffer, { onProgress: onEngineProgress });
        } catch (err) {
          if (err && err.code === "ERASIO_NO_WATERMARK") throw new Error("Veo wordmark not found in this clip");
          throw err;
        }
      } else {
        const info = applyEngineSettings(width, height);
        await publishConfig();
        dbg(`batch ${item.name}: family=${info.family}` +
          (info.box ? ` box=${info.box.w}px at ${info.box.x},${info.box.y}` : " offsets"));
        blob = await window.__purifyVideo(buffer, { onProgress: onEngineProgress });
      }

      item.blob = blob;
      item.url = URL.createObjectURL(blob);
      item.elapsedSec = (Date.now() - startedAt) / 1000;
      item.etaSec = 0;
      item.stage = "done";
      setRowProgress(item, 1);
      setRowStatus(item, "done", "Done · " + formatBytes(blob.size));
    } catch (err) {
      const msg = explainError(err);
      item.error = msg;
      item.elapsedSec = (Date.now() - startedAt) / 1000;
      item.etaSec = null;
      setRowStatus(item, "error", msg.length > 90 ? msg.slice(0, 90) + "…" : msg);
      dbg(`batch ${item.name} FAILED: ${msg}`);
    }
  }

  async function runBatch() {
    if (batchRunning) return;
    batchRunning = true;
    if (!batchStartedAt) batchStartedAt = Date.now();
    batchStallNote = "";
    lastProgressAt = Date.now();
    stallNoticeAt = 0;
    renderBatch();
    updateBatchSummary(true);
    try {
      while (!batchStopRequested) {
        const item = batchItems.find((i) => i.status === "queued");
        if (!item) break;
        await processBatchItem(item);
        updateBatchSummary(true);
      }
    } finally {
      batchRunning = false;
      batchStopRequested = false;
      batchStartedAt = 0;
      batchStallNote = "";
      renderBatch();
      updateBatchSummary(true);
    }
  }

  function toggleBatchStopOrResume() {
    if (batchRunning) {
      batchStopRequested = true;
      updateBatchSummary(true);
      return;
    }
    const hasQueued = batchItems.some((i) => i.status === "queued");
    if (hasQueued) {
      batchStopRequested = false;
      void runBatch();
    }
  }

  async function saveBatchToFolder() {
    const items = batchItems.filter((i) => i.status === "done" && i.blob);
    if (!items.length || typeof window.showDirectoryPicker !== "function") return;
    try {
      const dir = await window.showDirectoryPicker({ mode: "readwrite" });
      const used = new Set();
      let saved = 0;
      for (const item of items) {
        let name = outputName(item);
        if (used.has(name)) {
          const base = name.replace(/\.mp4$/i, "");
          let n = 2;
          while (used.has(name)) name = base + "-" + n++ + ".mp4";
        }
        used.add(name);
        const fh = await dir.getFileHandle(name, { create: true });
        const writable = await fh.createWritable();
        await writable.write(item.blob);
        await writable.close();
        saved++;
      }
      el.batchStatus.textContent = `Saved ${saved} clean MP4(s) to "${dir.name}".`;
    } catch (err) {
      if (err && err.name !== "AbortError") {
        showBatchError("Could not save to folder: " + (err.message || String(err)));
      }
    }
  }

  function clearBatch() {
    if (batchRunning) return;
    for (const item of batchItems) if (item.url) URL.revokeObjectURL(item.url);
    batchItems = [];
    batchThumbQueue = [];
    batchStopRequested = false;
    batchStallNote = "";
    batchStartedAt = 0;
    el.batchList.replaceChildren();
    el.batchCard.hidden = true;
    el.batchOverall.style.width = "0%";
    el.batchDownloadAll.disabled = true;
    if (el.batchCounts) { el.batchCounts.replaceChildren(); el.batchCounts.hidden = true; }
    if (el.batchRetryFailed) { el.batchRetryFailed.hidden = true; el.batchRetryFailed.disabled = false; }
    if (el.batchStop) el.batchStop.hidden = true;
    if (el.batchSaveDir) el.batchSaveDir.hidden = true;
    showBatchError("");
    resetUI();
  }

  function downloadAll() {
    const items = batchItems.filter((i) => i.status === "done" && i.url);
    if (!items.length) return;
    const used = new Set();
    for (const item of items) {
      let name = outputName(item);
      if (used.has(name)) {
        const base = name.replace(/\.mp4$/i, "");
        let n = 2;
        while (used.has(name)) name = base + "-" + n++ + ".mp4";
      }
      used.add(name);
      const a = document.createElement("a");
      a.href = item.url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    el.batchStatus.textContent = items.length === 1
      ? `Started download · ${Array.from(used)[0]}`
      : `Started ${items.length} separate downloads — allow multiple downloads if Chrome asks.`;
  }

  // ---------- paste ----------

  function onPaste(event) {
    const files = event.clipboardData && event.clipboardData.files;
    if (!files || !files.length) return;
    const videos = Array.from(files).filter((f) => /^video\//i.test(f.type) || /\.mp4$/i.test(f.name));
    if (!videos.length) return;
    event.preventDefault();
    el.pasteHint.textContent = "Pasted " + videos.length + " video file(s).";
    acceptFiles(videos);
  }

  async function pasteFromClipboard() {
    if (navigator.clipboard && typeof navigator.clipboard.read === "function") {
      el.pasteBtn.disabled = true;
      el.pasteBtn.classList.add("busy");
      el.pasteHint.textContent = "Reading clipboard…";
      try {
        const items = await navigator.clipboard.read();
        const files = [];
        for (const item of items) {
          const types = item.types.filter((t) => /^video\//i.test(t) || t === "application/octet-stream");
          if (!types.length) continue;
          const blob = await item.getType(types[0]);
          const ext = (blob.type && blob.type.split("/")[1]) || "mp4";
          files.push(new File([blob], "pasted-video-" + (files.length + 1) + "." + ext.replace(/[^a-z0-9]/gi, ""), {
            type: blob.type || types[0],
          }));
        }
        if (files.length) {
          el.pasteHint.textContent = "Pasted " + files.length + " video(s) from the clipboard.";
          acceptFiles(files);
          return;
        }
      } catch (err) {
        // Permission denied or unsupported — show the guidance below.
      } finally {
        el.pasteBtn.disabled = false;
        el.pasteBtn.classList.remove("busy");
      }
    }
    el.pasteHint.textContent = isTouch
      ? "No video on the clipboard. On a phone, tap Browse to pick the MP4."
      : "No MP4 on the clipboard. Browsers only expose images/text from a copied file — drop the MP4 or use Browse instead.";
  }

  async function shareResult() {
    if (!resultShareFile) return;
    try {
      await navigator.share({ files: [resultShareFile], title: "Clean video" });
    } catch (err) {
      if (err && err.name !== "AbortError") {
        showError("Sharing failed: " + (err.message || String(err)) +
          " — use Download clean MP4 instead.");
      }
    }
  }

  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || target.isContentEditable;
  }

  function nudgePin(dx, dy, step) {
    const width = (previewDims && previewDims.width) || (previewImage && previewImage.width);
    const height = (previewDims && previewDims.height) || (previewImage && previewImage.height);
    if (!width || !height) return;
    if (!el.pinPosition.checked) ensurePinEnabledFromCurrentBox();
    const right = clamp((Number(el.posDx.value) || 0) - dx * step, 0, width);
    const bottom = clamp((Number(el.posDy.value) || 0) - dy * step, 0, height);
    el.posDx.value = String(Math.round(right));
    el.posDy.value = String(Math.round(bottom));
    el.pinPosition.checked = true;
    syncPinOverlay();
    schedulePinPreview(150);
    savePinMemorySoon();
    el.compareHint.textContent = "Pin nudged — arrow keys move it, Shift + arrow moves 10 px.";
  }

  function onGlobalKeydown(e) {
    if (e.defaultPrevented) return;
    if (e.key === "Escape") {
      const openTips = document.querySelectorAll(".tip-btn.is-open");
      if (openTips.length) {
        openTips.forEach((b) => b.classList.remove("is-open"));
        return;
      }
      if (zoomed) { setZoom(false); return; }
      if (el.result && !el.result.hidden && el.result.classList.contains("is-comparing")) {
        setResultCompare(false);
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isEditableTarget(e.target)) return;
    const onControl = e.target && e.target.closest &&
      e.target.closest("button, a, summary, video, [role='button']");
    if (e.key === " " || e.code === "Space") {
      if (onControl || el.fileCard.hidden || busy || batchRunning) return;
      e.preventDefault();
      void run();
      return;
    }
    if ((e.key === "z" || e.key === "Z") && !e.shiftKey) {
      if (el.canvasBox.hidden || busy) return;
      e.preventDefault();
      setZoom(!zoomed);
      return;
    }
    if (e.key.startsWith("Arrow") && !el.canvasBox.hidden && !busy) {
      if (!el.canvasBox.classList.contains("has-after")) return;
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      if (e.key === "ArrowLeft") nudgePin(-1, 0, step);
      else if (e.key === "ArrowRight") nudgePin(1, 0, step);
      else if (e.key === "ArrowUp") nudgePin(0, -1, step);
      else if (e.key === "ArrowDown") nudgePin(0, 1, step);
    }
  }

  function bindEvents() {
    document.addEventListener("paste", onPaste);
    el.pasteBtn.addEventListener("click", pasteFromClipboard);
    el.shareBtn.addEventListener("click", shareResult);
    el.againBtn.addEventListener("click", () => {
      resetUI();
      el.dropzone.scrollIntoView({ behavior: "smooth", block: "center" });
      if (!isTouch) el.file.click();
    });
    el.resetSettingsBtn.addEventListener("click", resetSettings);
    el.dropzone.addEventListener("click", () => {
      if (!canProcess) {
        el.supportCard.hidden = false;
        el.supportCard.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      el.file.click();
    });
    el.dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && canProcess) {
        e.preventDefault();
        el.file.click();
      } else if (e.key === " ") {
        e.preventDefault(); // prevent scroll; trigger on keyup per native button
      }
    });
    el.dropzone.addEventListener("keyup", (e) => {
      if (e.key === " " && canProcess) {
        el.file.click();
      }
    });
    ["dragenter", "dragover"].forEach((type) =>
      el.dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        el.dropzone.classList.add("drag");
      })
    );
    ["dragleave", "drop"].forEach((type) =>
      el.dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        el.dropzone.classList.remove("drag");
      })
    );
    el.dropzone.addEventListener("drop", (e) => {
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) acceptFiles(files);
    });

    // Page-wide drop target: dropping anywhere outside the dropzone works too.
    let dragDepth = 0;
    const hasFiles = (e) =>
      !!(e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files"));
    window.addEventListener("dragenter", (e) => {
      if (!hasFiles(e) || !canProcess) return;
      e.preventDefault();
      dragDepth++;
      showElement(el.dropOverlay);
    });
    window.addEventListener("dragover", (e) => {
      if (!hasFiles(e) || !canProcess) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    });
    window.addEventListener("dragleave", (e) => {
      if (!hasFiles(e)) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (!dragDepth) void hideElement(el.dropOverlay);
    });
    window.addEventListener("drop", (e) => {
      dragDepth = 0;
      void hideElement(el.dropOverlay);
      if (e.defaultPrevented) return; // the dropzone already handled it
      if (!hasFiles(e) || !canProcess) return;
      e.preventDefault();
      const files = e.dataTransfer.files;
      if (files && files.length) acceptFiles(files);
    });

    el.file.addEventListener("change", (e) => {
      acceptFiles(e.target.files);
      e.target.value = ""; // allow picking the same file(s) again
    });

    if (el.batchStop) el.batchStop.addEventListener("click", toggleBatchStopOrResume);
    if (el.batchSaveDir) el.batchSaveDir.addEventListener("click", saveBatchToFolder);
    if (el.batchRetryFailed) el.batchRetryFailed.addEventListener("click", retryFailedBatch);
    el.batchDownloadAll.addEventListener("click", downloadAll);
    el.batchClear.addEventListener("click", clearBatch);
    el.resetBtn.addEventListener("click", resetUI);
    el.previewBtn.addEventListener("click", previewFrame);
    el.detectBtn.addEventListener("click", () => detectWatermark(false));
    el.cleanPreviewBtn.addEventListener("click", cleanPreview);
    el.runBtn.addEventListener("click", run);
    el.applyBtn.addEventListener("click", applySettings);
    if (el.cancelRunBtn) el.cancelRunBtn.addEventListener("click", requestCancelRun);
    if (el.resultCompareBtn) {
      el.resultCompareBtn.addEventListener("click", () => {
        setResultCompare(!el.result.classList.contains("is-comparing"));
      });
    }
    if (el.loopBtn) {
      el.loopBtn.addEventListener("click", () => setLoop(!loopOn));
    }
    if (el.download) el.download.addEventListener("click", noteDownloadStarted);
    if (el.mobileBarDownload) el.mobileBarDownload.addEventListener("click", noteDownloadStarted);
    if (el.mobileBarAction) el.mobileBarAction.addEventListener("click", onMobileBarAction);
    if (el.forgetPinBtn) el.forgetPinBtn.addEventListener("click", forgetPinMemory);
    if (el.startGuideDismiss) el.startGuideDismiss.addEventListener("click", dismissStartGuide);
    if (el.bumpStrength) {
      el.bumpStrength.addEventListener("click", () => bumpResultSetting("strength"));
    }
    if (el.bumpCleanup) {
      el.bumpCleanup.addEventListener("click", () => bumpResultSetting("cleanup"));
    }
    if (el.adjustPinBtn) {
      el.adjustPinBtn.addEventListener("click", () => {
        el.canvasBox.scrollIntoView({ behavior: isTouch ? "smooth" : "auto", block: "center" });
        if (el.canvasBox.classList.contains("has-after")) setPinArmed(true);
      });
    }
    el.compareRange.addEventListener("input", () => setCompare(el.compareRange.value, true));
    el.compare.addEventListener("touchstart", beginPinch, { passive: false });
    el.compare.addEventListener("touchmove", movePinch, { passive: false });
    el.compare.addEventListener("touchend", endPinch);
    el.compare.addEventListener("touchcancel", endPinch);

    if (el.zoomBtn) {
      el.zoomBtn.addEventListener("click", () => setZoom(!zoomed));
    }
    if (el.viewModes) {
      el.viewModes.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest ? e.target.closest(".mode-btn") : null;
        if (btn && el.viewModes.contains(btn)) setViewMode(btn.dataset.view);
      });
    }
    if (el.peekBtn) {
      el.peekBtn.addEventListener("pointerdown", startPeek);
      el.peekBtn.addEventListener("pointerup", stopPeek);
      el.peekBtn.addEventListener("pointercancel", stopPeek);
      el.peekBtn.addEventListener("lostpointercapture", stopPeek);
      el.peekBtn.addEventListener("contextmenu", (e) => e.preventDefault());
      el.peekBtn.addEventListener("keydown", (e) => {
        if (e.key === " " || e.key === "Enter") {
          if (!e.repeat) {
            e.preventDefault();
            startPeek();
          }
        }
      });
      el.peekBtn.addEventListener("keyup", (e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          stopPeek();
        }
      });
      el.peekBtn.addEventListener("blur", () => stopPeek());
    }
    if (el.pinPickBtn) el.pinPickBtn.addEventListener("click", () => setPinArmed(!pinArmed));
    if (el.pinBox) el.pinBox.addEventListener("pointerdown", (e) => beginPinDrag(e, "move"));
    if (el.pinHandle) {
      el.pinHandle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        beginPinDrag(e, "resize");
      });
    }
    el.compare.addEventListener("pointerdown", onComparePointerDown);
    window.addEventListener("pointermove", (e) => {
      if (pinDrag) movePinDrag(e);
      if (panDrag) onComparePointerMove(e);
    }, { passive: false });
    window.addEventListener("pointerup", (e) => {
      if (pinDrag) endPinDrag(e, false);
      if (panDrag) onComparePointerUp(e);
    });
    window.addEventListener("pointercancel", (e) => {
      if (pinDrag) endPinDrag(e, true);
      if (panDrag) onComparePointerCancel(e);
    });

    if (el.frameTime) {
      el.frameTime.addEventListener("input", updateFrameReadout);
      el.frameTime.addEventListener("change", scrubFrame);
    }

    if (el.presetButtons) {
      el.presetButtons.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest ? e.target.closest(".preset-btn") : null;
        if (btn) applyPreset(btn.dataset.preset);
      });
    }
    [el.strength, el.cleanup].forEach((input) =>
      input.addEventListener("input", () => {
        syncLabels();
        syncPresetUI();
        readSettings();
      })
    );
    [el.edgeMode, el.bitrateMult, el.forceRun].forEach((ctrl) => {
      if (!ctrl) return;
      ctrl.addEventListener("change", () => {
        syncLabels();
        readSettings();
        syncPresetUI();
      });
    });
    el.engineMode.addEventListener("change", () => {
      detection = null;
      el.applyStatus.textContent = "";
      readSettings();
      syncPresetUI();
    });
    [el.posDx, el.posDy, el.posSize].forEach((input) => {
      if (input) input.addEventListener("input", onPinFieldEdit);
    });
    el.pinPosition.addEventListener("change", () => {
      if (!el.pinPosition.checked) pinMemoryDismissed = true;
      else savePinMemorySoon();
      syncPinOverlay();
      schedulePinPreview(120);
      updatePinMemoryNote();
    });

    // "?" help tooltips: hover/focus on desktop, tap to open on touch.
    document.addEventListener("click", (e) => {
      const tip = e.target && e.target.closest ? e.target.closest(".tip-btn") : null;
      document.querySelectorAll(".tip-btn.is-open").forEach((b) => {
        if (b !== tip) b.classList.remove("is-open");
      });
      if (tip) tip.classList.toggle("is-open");
    });
    document.addEventListener("keydown", onGlobalKeydown);
  }

  function watchForStall() {
    if (!busy && !batchRunning) return;
    if (Date.now() - lastProgressAt < 120000) return;
    if (stallNoticeAt && Date.now() - stallNoticeAt < 120000) return;
    stallNoticeAt = Date.now();
    const note = "No progress for 2 minutes — this device's encoder may be stuck. Keep " +
      "waiting, or reload the page and try a shorter 720p clip.";
    if (batchRunning) {
      batchStallNote = note;
      updateBatchSummary(true);
    } else {
      el.engineLog.textContent = note;
    }
    dbg("stall warning: no engine progress for 2 minutes");
  }

  // 500 ms heartbeat: keeps elapsed timers and live ETAs ticking between
  // engine callbacks (single-file progress meta + batch per-row/overall meta).
  function tickLive() {
    if (runState && busy) updateProgressMeta();
    if (batchRunning) {
      const active = batchItems.find((i) => i.status === "working");
      if (active) updateBatchItemMeta(active);
      updateBatchSummary();
    }
    updateMobileBar();
  }

  function syncHowDetails() {
    if (!el.howDetails) return;
    el.howDetails.open = !mobileQuery.matches;
  }

  (async function init() {
    captureConsole();
    loadStoredSettings();
    loadPinMemory();
    syncLabels();
    readSettings();
    savedSnapshot = settingSnapshot();
    syncPresetUI();
    setCompare(50, false);
    setViewMode("split");
    syncHowDetails();
    initStartGuide();
    if (!isTouch && el.shortcutHint) el.shortcutHint.hidden = false;
    if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", syncHowDetails);
    else if (mobileQuery.addListener) mobileQuery.addListener(syncHowDetails);
    adaptForTouch();
    bindEvents();
    bindResultVideoSync();
    bindResultLoop();
    setInterval(watchForStall, 10000);
    setInterval(tickLive, 500);
    // Relay the engine tuning right away instead of waiting for the capability
    // probe: on some machines the first VideoEncoder.isConfigSupported() call
    // takes many seconds, and the engine warns if tuning arrives after 3 s.
    let configError = null;
    const configPromise = (typeof window.__erasioDetect === "object" &&
      window.__erasioDetect && typeof window.__erasioDetect.loadNewMaps === "function")
      ? publishConfig().catch((err) => { configError = err; })
      : null;
    const ok = await checkSupport();
    if (!ok) return;
    if (!configPromise) return;
    await configPromise;
    if (configError) {
      const err = configError;
      showError("Could not initialise watermark maps: " + (err && err.message ? err.message : String(err)));
    }
  })();
})();
