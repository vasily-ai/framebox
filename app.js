(() => {
  'use strict';

  const STORAGE_PREFIX = 'framebox:';
  const LANG_KEY = `${STORAGE_PREFIX}lang`;
  const FMT_KEY = `${STORAGE_PREFIX}coordFormat`;
  const STANDARD_FPS = [23.976, 24, 25, 29.97, 30, 50, 60];
  const BOX_VISIBLE_BEFORE_SEC = 0.005;
  const BOX_VISIBLE_AFTER_SEC = 2;
  const MARKER_MAGNET_PX = 14;
  const MIN_REGION_PX = 6;

  const I18N = {
    ru: {
      openVideo: 'Открыть видео',
      dropTitle: 'Перетащите видео сюда',
      dropSub: 'MP4, MOV, WebM, M4V — всё работает локально в браузере, ничего никуда не загружается.',
      chooseFile: 'Выбрать файл',
      releaseToOpen: 'Отпустите файл, чтобы открыть',
      drawHint: 'Потяните мышью на кадре, чтобы выделить область',
      close: 'Закрыть',
      play: 'Пуск',
      pause: 'Пауза',
      prevFrame: '−1 кадр',
      nextFrame: '+1 кадр',
      drawBox: 'Выделить область',
      drawingBox: 'Рисуем область...',
      clearBox: 'Сбросить область',
      showBoxes: 'Показывать рамки',
      speed: 'Скорость',
      commentsTitle: 'Замечания',
      previewMd: 'Превью',
      copyMd: 'Копировать .md',
      downloadMd: 'Скачать .md',
      pinFrame: 'Закрепить кадр',
      unpinFrame: 'Открепить кадр',
      useCurrent: 'Взять текущий',
      editing: 'Редактирование',
      remove: 'Убрать',
      commentPlaceholder: 'Например: Тут футаж кропнутый, мерцание сзади... (Shift+Enter — сохранить)',
      attachBox: 'Привязать область',
      cancel: 'Отмена',
      addComment: 'Добавить',
      saveChanges: 'Сохранить',
      clickToJump: 'Клик по заметке перематывает на кадр и показывает рамку.',
      clearAll: 'Очистить всё',
      confirmClearAll: 'Точно удалить?',
      noComments: 'Пока нет замечаний. Поставьте паузу, при желании выделите область и напишите комментарий.',
      mdPreviewTitle: 'Предпросмотр Markdown-отчёта',
      coordFormat: 'Формат координат:',
      fmtAll: '0–1 + % + px',
      fmtNorm: 'Только относительные (0–1)',
      fmtPct: 'Только проценты (%)',
      fmtNormPct: '0–1 и проценты (%)',
      restoredToast: (n) => `Восстановлено замечаний: ${n}`,
      copiedToast: 'Markdown скопирован в буфер',
      copyFailToast: 'Не удалось скопировать автоматически — скопируйте из окна превью',
      downloadedToast: 'Отчёт .md сохранён',
      emptyCommentToast: 'Напишите текст замечания',
      boxReadyToast: 'Область привязана к комментарию',
      boxClearedToast: 'Область сброшена',
      jumpBtn: 'К кадру',
      editBtn: 'Изменить',
      deleteBtn: 'Удалить',
      autoFpsLabel: (fps) => `Авто: ${fps}`,
      autoFpsTitle: 'Определённый FPS потока — нажмите, чтобы применить',
      codecError: (name) =>
        `Браузер не смог декодировать «${name}». Для Mac лучше всего подходят MP4 (H.264/HEVC), MOV и WebM. MKV/AVI может потребоваться переупаковать или открыть в Safari/Chrome.`,
      quickTags: ['Кроп', 'Мерцание', 'Замена футажа', 'Звук', 'Артефакт'],
      md: {
        title: 'Замечания Framebox',
        file: 'Файл',
        resolution: 'Разрешение',
        duration: 'Длительность',
        fps: 'FPS',
        total: 'Всего замечаний',
        exported: 'Экспорт',
        frame: 'кадр',
        comment: 'Комментарий',
        regionNorm: 'Область (относит. 0–1)',
        regionPct: 'Область (%)',
        regionPx: 'Область (px)',
        noComments: '_Замечаний нет._',
        coordNote: 'Относительные координаты заданы от верхнего левого угла самого видеокадра (без чёрных полос).',
      },
    },
    en: {
      openVideo: 'Open video',
      dropTitle: 'Drop a video here',
      dropSub: 'MP4, MOV, WebM, M4V — runs fully offline in your browser with zero uploads.',
      chooseFile: 'Choose file',
      releaseToOpen: 'Release to open video',
      drawHint: 'Drag on the video frame to draw a bounding box',
      close: 'Close',
      play: 'Play',
      pause: 'Pause',
      prevFrame: '−1 frame',
      nextFrame: '+1 frame',
      drawBox: 'Draw box',
      drawingBox: 'Drawing box...',
      clearBox: 'Clear box',
      showBoxes: 'Show boxes',
      speed: 'Speed',
      commentsTitle: 'Comments',
      previewMd: 'Preview',
      copyMd: 'Copy .md',
      downloadMd: 'Download .md',
      pinFrame: 'Pin frame',
      unpinFrame: 'Unpin frame',
      useCurrent: 'Use current',
      editing: 'Editing',
      remove: 'Remove',
      commentPlaceholder: 'e.g. Cropped footage here, background flicker... (Shift+Enter to save)',
      attachBox: 'Attach box',
      cancel: 'Cancel',
      addComment: 'Add comment',
      saveChanges: 'Save changes',
      clickToJump: 'Click any note to seek to that frame and highlight its box.',
      clearAll: 'Clear all',
      confirmClearAll: 'Confirm clear?',
      noComments: 'No comments yet. Pause on a frame, optionally draw a box, and write a note.',
      mdPreviewTitle: 'Markdown report preview',
      coordFormat: 'Coordinate format:',
      fmtAll: '0–1 + % + px',
      fmtNorm: 'Normalized only (0–1)',
      fmtPct: 'Percentages only (%)',
      fmtNormPct: '0–1 and percentages (%)',
      restoredToast: (n) => `Restored ${n} saved note${n === 1 ? '' : 's'}`,
      copiedToast: 'Markdown copied to clipboard',
      copyFailToast: 'Clipboard blocked — copy from the preview modal instead',
      downloadedToast: 'Exported .md report',
      emptyCommentToast: 'Write a comment first',
      boxReadyToast: 'Box attached to comment',
      boxClearedToast: 'Box cleared',
      jumpBtn: 'Jump',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      autoFpsLabel: (fps) => `Auto: ${fps}`,
      autoFpsTitle: 'Estimated stream FPS — click to apply',
      codecError: (name) =>
        `Browser could not decode "${name}". Best supported formats on macOS are MP4 (H.264/HEVC), MOV, and WebM. MKV/AVI files may need remuxing.`,
      quickTags: ['Crop', 'Flicker', 'Replace clip', 'Audio', 'Artifact'],
      md: {
        title: 'Framebox Review',
        file: 'File',
        resolution: 'Resolution',
        duration: 'Duration',
        fps: 'FPS',
        total: 'Comments',
        exported: 'Exported',
        frame: 'frame',
        comment: 'Comment',
        regionNorm: 'Region (normalized 0–1)',
        regionPct: 'Region (%)',
        regionPx: 'Region (px)',
        noComments: '_No comments._',
        coordNote: 'Relative coordinates are normalized to the video frame itself (excluding letterbox bars), originating at the top-left corner.',
      },
    },
  };

  const state = {
    lang: loadLang(),
    coordFormat: loadCoordFormat(),
    file: null,
    objectUrl: null,
    videoLoaded: false,
    fps: 30,
    detectedFps: null,
    storageKey: null,
    comments: [],
    selectedId: null,
    editingId: null,
    draftRegion: null,
    draftAnchorLocked: false,
    drawStartTime: 0,
    anchorTime: 0,
    anchorPinned: false,
    drawMode: false,
    showOverlays: true,
    isScrubbing: false,
    scrubStartX: 0,
    magnetActive: false,
    isDrawing: false,
    drawStart: null,
    drawCurrent: null,
    clearConfirmTimer: null,
    clearArmed: false,
    toastTimer: null,
    fpsSampleCancel: null,
  };

  const el = {
    fileInput: document.getElementById('fileInput'),
    openBtn: document.getElementById('openBtn'),
    openBtnEmpty: document.getElementById('openBtnEmpty'),
    langBtn: document.getElementById('langBtn'),
    fileMeta: document.getElementById('fileMeta'),
    metaName: document.getElementById('metaName'),
    metaRes: document.getElementById('metaRes'),
    metaDur: document.getElementById('metaDur'),
    stage: document.getElementById('stage'),
    video: document.getElementById('video'),
    overlay: document.getElementById('overlay'),
    boxLayer: document.getElementById('boxLayer'),
    emptyState: document.getElementById('emptyState'),
    dropBanner: document.getElementById('dropBanner'),
    drawHint: document.getElementById('drawHint'),
    codecError: document.getElementById('codecError'),
    codecErrorText: document.getElementById('codecErrorText'),
    dismissErrorBtn: document.getElementById('dismissErrorBtn'),
    timeline: document.getElementById('timeline'),
    timelineBuffered: document.getElementById('timelineBuffered'),
    timelineProgress: document.getElementById('timelineProgress'),
    timelineHandle: document.getElementById('timelineHandle'),
    timelineMarkers: document.getElementById('timelineMarkers'),
    timelineTooltip: document.getElementById('timelineTooltip'),
    playBtn: document.getElementById('playBtn'),
    playIcon: document.getElementById('playIcon'),
    pauseIcon: document.getElementById('pauseIcon'),
    playLabel: document.getElementById('playLabel'),
    stepBack10Btn: document.getElementById('stepBack10Btn'),
    stepBack1Btn: document.getElementById('stepBack1Btn'),
    stepFwd1Btn: document.getElementById('stepFwd1Btn'),
    stepFwd10Btn: document.getElementById('stepFwd10Btn'),
    timeCurrent: document.getElementById('timeCurrent'),
    timeTotal: document.getElementById('timeTotal'),
    frameCounter: document.getElementById('frameCounter'),
    fpsSelect: document.getElementById('fpsSelect'),
    autoFpsBtn: document.getElementById('autoFpsBtn'),
    drawBoxBtn: document.getElementById('drawBoxBtn'),
    clearBoxBtn: document.getElementById('clearBoxBtn'),
    toggleOverlaysBtn: document.getElementById('toggleOverlaysBtn'),
    muteBtn: document.getElementById('muteBtn'),
    volOnIcon: document.getElementById('volOnIcon'),
    volOffIcon: document.getElementById('volOffIcon'),
    volumeRange: document.getElementById('volumeRange'),
    volumeValue: document.getElementById('volumeValue'),
    speedPresets: document.getElementById('speedPresets'),
    speedRange: document.getElementById('speedRange'),
    speedValue: document.getElementById('speedValue'),
    commentCount: document.getElementById('commentCount'),
    previewMdBtn: document.getElementById('previewMdBtn'),
    copyMdBtn: document.getElementById('copyMdBtn'),
    downloadMdBtn: document.getElementById('downloadMdBtn'),
    anchorPill: document.getElementById('anchorPill'),
    pinAnchorBtn: document.getElementById('pinAnchorBtn'),
    syncAnchorBtn: document.getElementById('syncAnchorBtn'),
    editingPill: document.getElementById('editingPill'),
    draftRegion: document.getElementById('draftRegion'),
    draftRegionText: document.getElementById('draftRegionText'),
    removeDraftRegionBtn: document.getElementById('removeDraftRegionBtn'),
    quickTags: document.getElementById('quickTags'),
    commentInput: document.getElementById('commentInput'),
    composerDrawBtn: document.getElementById('composerDrawBtn'),
    cancelEditBtn: document.getElementById('cancelEditBtn'),
    saveCommentBtn: document.getElementById('saveCommentBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    commentsList: document.getElementById('commentsList'),
    listEmpty: document.getElementById('listEmpty'),
    mdModal: document.getElementById('mdModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    coordFormatSelect: document.getElementById('coordFormatSelect'),
    mdPreviewText: document.getElementById('mdPreviewText'),
    modalCopyBtn: document.getElementById('modalCopyBtn'),
    modalDownloadBtn: document.getElementById('modalDownloadBtn'),
    toast: document.getElementById('toast'),
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ru' || saved === 'en') return saved;
    } catch (_) { /* ignore */ }
    return (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
  }

  function loadCoordFormat() {
    try {
      const saved = localStorage.getItem(FMT_KEY);
      if (['all', 'norm', 'pct', 'norm_pct'].includes(saved)) return saved;
    } catch (_) { /* ignore */ }
    return 'all';
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function round4(n) {
    return Math.round(n * 10000) / 10000;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00.000';
    const totalMs = Math.round(seconds * 1000);
    const ms = totalMs % 1000;
    const totalSec = Math.floor(totalMs / 1000);
    const s = totalSec % 60;
    const totalMin = Math.floor(totalSec / 60);
    const m = totalMin % 60;
    const h = Math.floor(totalMin / 60);
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    const mmm = String(ms).padStart(3, '0');
    return h > 0 ? `${String(h).padStart(2, '0')}:${mm}:${ss}.${mmm}` : `${mm}:${ss}.${mmm}`;
  }

  function timeToFrame(time) {
    return Math.max(0, Math.floor(time * state.fps + 0.0001));
  }

  function formatRegionNorm(region) {
    return `x=${region.x.toFixed(4)}, y=${region.y.toFixed(4)}, w=${region.w.toFixed(4)}, h=${region.h.toFixed(4)}`;
  }

  function formatRegionPct(region) {
    return `x=${(region.x * 100).toFixed(1)}%, y=${(region.y * 100).toFixed(1)}%, w=${(region.w * 100).toFixed(1)}%, h=${(region.h * 100).toFixed(1)}%`;
  }

  function formatRegionPx(region) {
    const vw = el.video.videoWidth || 0;
    const vh = el.video.videoHeight || 0;
    if (!vw || !vh) return '';
    const x = Math.round(region.x * vw);
    const y = Math.round(region.y * vh);
    const w = Math.round(region.w * vw);
    const h = Math.round(region.h * vh);
    return `x=${x}, y=${y}, w=${w}, h=${h}`;
  }

  function formatRegionShort(region) {
    return `${(region.x * 100).toFixed(1)}%, ${(region.y * 100).toFixed(1)}%, ${(region.w * 100).toFixed(1)}%×${(region.h * 100).toFixed(1)}%`;
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function makeStorageKey(file, duration) {
    const roundedDur = Math.round((duration || 0) * 10);
    return `${STORAGE_PREFIX}notes:${file.name}:${file.size}:${roundedDur}`;
  }

  function saveToStorage() {
    if (!state.storageKey) return;
    try {
      const payload = {
        fps: state.fps,
        comments: state.comments,
        updatedAt: Date.now(),
      };
      localStorage.setItem(state.storageKey, JSON.stringify(payload));
    } catch (_) {
      /* ignore quota / private mode errors */
    }
  }

  function loadFromStorage(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.comments)) return parsed;
    } catch (_) { /* ignore */ }
    return null;
  }

  /* Localization */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    el.langBtn.textContent = state.lang === 'ru' ? 'RU · EN' : 'EN · RU';

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (typeof I18N[state.lang][key] === 'string') {
        node.textContent = I18N[state.lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.getAttribute('data-i18n-placeholder');
      node.placeholder = I18N[state.lang][key];
    });

    el.coordFormatSelect.value = state.coordFormat;
    renderQuickTags();
    updatePlayButton();
    updateDrawModeUI();
    updateAnchorUI();
    if (state.detectedFps) {
      el.autoFpsBtn.textContent = t('autoFpsLabel')(state.detectedFps);
      el.autoFpsBtn.title = t('autoFpsTitle');
    }
    renderComments();
    if (!el.mdModal.hidden) {
      el.mdPreviewText.value = buildMarkdown();
    }
  }

  function renderQuickTags() {
    el.quickTags.innerHTML = '';
    t('quickTags').forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-tag-btn';
      btn.textContent = tag;
      btn.disabled = !state.videoLoaded;
      btn.addEventListener('click', () => {
        const current = el.commentInput.value.trim();
        if (!current) {
          el.commentInput.value = `${tag}: `;
        } else if (!current.toLowerCase().includes(tag.toLowerCase())) {
          el.commentInput.value = `${current} — ${tag}`;
        }
        el.commentInput.focus();
      });
      el.quickTags.appendChild(btn);
    });
  }

  /* Controls enabling */
  function setControlsEnabled(enabled) {
    [
      el.playBtn,
      el.stepBack10Btn,
      el.stepBack1Btn,
      el.stepFwd1Btn,
      el.stepFwd10Btn,
      el.drawBoxBtn,
      el.toggleOverlaysBtn,
      el.muteBtn,
      el.volumeRange,
      el.speedRange,
      el.pinAnchorBtn,
      el.syncAnchorBtn,
      el.commentInput,
      el.composerDrawBtn,
      el.saveCommentBtn,
    ].forEach((control) => {
      control.disabled = !enabled;
    });

    el.speedPresets.querySelectorAll('button').forEach((btn) => {
      btn.disabled = !enabled;
    });

    el.quickTags.querySelectorAll('button').forEach((btn) => {
      btn.disabled = !enabled;
    });

    el.clearBoxBtn.disabled = !enabled || !state.draftRegion;
    updateExportButtons();
  }

  function updateExportButtons() {
    const hasComments = state.comments.length > 0;
    const canExport = state.videoLoaded && hasComments;
    el.previewMdBtn.disabled = !canExport;
    el.copyMdBtn.disabled = !canExport;
    el.downloadMdBtn.disabled = !canExport;
    el.clearAllBtn.disabled = !canExport;
  }

  /* Video loading */
  function openFile(file) {
    if (!file) return;
    stopFpsSampling();
    el.codecError.hidden = true;

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    state.file = file;
    state.videoLoaded = false;
    state.detectedFps = null;
    el.autoFpsBtn.hidden = true;
    state.comments = [];
    state.selectedId = null;
    state.editingId = null;
    state.draftRegion = null;
    state.draftAnchorLocked = false;
    state.drawStartTime = 0;
    state.anchorPinned = false;
    state.drawMode = false;
    state.storageKey = null;
    el.commentInput.value = '';
    el.editingPill.hidden = true;
    el.cancelEditBtn.hidden = true;
    resetClearConfirm();

    const url = URL.createObjectURL(file);
    state.objectUrl = url;
    el.video.src = url;
    el.video.load();
  }

  function onVideoLoadedMetadata() {
    state.videoLoaded = true;
    el.emptyState.hidden = true;
    el.fileMeta.hidden = false;

    el.metaName.textContent = state.file.name;
    el.metaName.title = state.file.name;
    el.metaRes.textContent = `${el.video.videoWidth}×${el.video.videoHeight}`;
    el.metaDur.textContent = formatTime(el.video.duration);
    el.timeTotal.textContent = formatTime(el.video.duration);

    state.storageKey = makeStorageKey(state.file, el.video.duration);
    const saved = loadFromStorage(state.storageKey);
    if (saved) {
      if (saved.fps && STANDARD_FPS.some((f) => Math.abs(f - saved.fps) < 0.01)) {
        state.fps = saved.fps;
        el.fpsSelect.value = String(saved.fps);
      }
      state.comments = saved.comments.map(normalizeStoredComment).filter(Boolean);
      sortComments();
      if (state.comments.length > 0) {
        showToast(t('restoredToast')(state.comments.length));
      }
    }

    applyPlaybackRate(parseFloat(el.speedRange.value) || 1);
    el.video.volume = parseFloat(el.volumeRange.value);
    el.video.muted = false;
    updateVolumeUI();

    state.anchorTime = el.video.currentTime || 0;
    setControlsEnabled(true);
    updatePlayButton();
    updateTimeUI();
    updateAnchorUI();
    updateDraftRegionUI();
    updateDrawModeUI();
    renderComments();
    renderMarkers();
    renderBoxes();
    startFpsSampling();
  }

  function normalizeStoredComment(item) {
    if (!item || typeof item.text !== 'string') return null;
    const region =
      item.region &&
      Number.isFinite(item.region.x) &&
      Number.isFinite(item.region.y) &&
      Number.isFinite(item.region.w) &&
      Number.isFinite(item.region.h)
        ? {
            x: round4(clamp(item.region.x, 0, 1)),
            y: round4(clamp(item.region.y, 0, 1)),
            w: round4(clamp(item.region.w, 0, 1)),
            h: round4(clamp(item.region.h, 0, 1)),
          }
        : null;
    return {
      id: item.id || makeId(),
      time: Number.isFinite(item.time) ? Math.max(0, item.time) : 0,
      text: item.text,
      region,
    };
  }

  function makeId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function onVideoError() {
    if (!state.file) return;
    el.codecErrorText.textContent = t('codecError')(state.file.name);
    el.codecError.hidden = false;
    setControlsEnabled(false);
  }

  /* Optional stream FPS estimator via requestVideoFrameCallback */
  function stopFpsSampling() {
    if (state.fpsSampleCancel) {
      state.fpsSampleCancel();
      state.fpsSampleCancel = null;
    }
  }

  function startFpsSampling() {
    stopFpsSampling();
    if (typeof el.video.requestVideoFrameCallback !== 'function') return;
    let active = true;
    let lastMediaTime = null;
    const deltas = [];
    let handle = null;

    state.fpsSampleCancel = () => {
      active = false;
      if (handle !== null && typeof el.video.cancelVideoFrameCallback === 'function') {
        el.video.cancelVideoFrameCallback(handle);
      }
    };

    const onFrame = (_now, metadata) => {
      if (!active) return;
      if (lastMediaTime !== null) {
        const diff = metadata.mediaTime - lastMediaTime;
        if (diff > 0.008 && diff < 0.08) {
          deltas.push(diff);
        }
      }
      lastMediaTime = metadata.mediaTime;

      if (deltas.length >= 24) {
        const sorted = [...deltas].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        const rawFps = 1 / median;
        const matched = STANDARD_FPS.find((std) => Math.abs(std - rawFps) / std < 0.025);
        if (matched && Math.abs(matched - state.fps) > 0.01) {
          state.detectedFps = matched;
          el.autoFpsBtn.textContent = t('autoFpsLabel')(matched);
          el.autoFpsBtn.title = t('autoFpsTitle');
          el.autoFpsBtn.hidden = false;
        }
        active = false;
        return;
      }

      handle = el.video.requestVideoFrameCallback(onFrame);
    };

    handle = el.video.requestVideoFrameCallback(onFrame);
  }

  /* Playback & stepping */
  function togglePlay() {
    if (!state.videoLoaded) return;
    if (el.video.paused || el.video.ended) {
      el.video.play().catch(() => {});
    } else {
      el.video.pause();
    }
  }

  function updatePlayButton() {
    const playing = state.videoLoaded && !el.video.paused && !el.video.ended;
    el.playIcon.hidden = playing;
    el.pauseIcon.hidden = !playing;
    el.playLabel.textContent = playing ? t('pause') : t('play');
  }

  function seekTo(seconds) {
    if (!state.videoLoaded) return;
    const dur = el.video.duration || 0;
    el.video.currentTime = clamp(seconds, 0, dur);
    updateTimeUI();
    renderBoxes();
  }

  function stepFrames(deltaFrames) {
    if (!state.videoLoaded) return;
    if (!el.video.paused) el.video.pause();
    const dur = el.video.duration || 0;
    const maxFrame = Math.max(0, Math.floor(dur * state.fps + 0.0001));
    const currentFrame = timeToFrame(el.video.currentTime);
    const targetFrame = clamp(currentFrame + deltaFrames, 0, maxFrame);
    const targetTime = Math.min(dur, (targetFrame + 0.001) / state.fps);
    el.video.currentTime = targetFrame === 0 ? 0 : targetTime;
    if (!state.anchorPinned && !state.draftAnchorLocked && !state.editingId) {
      state.anchorTime = el.video.currentTime;
      updateAnchorUI();
    }
    updateTimeUI();
    renderBoxes();
  }

  function applyPlaybackRate(rate) {
    const clamped = clamp(Math.round(rate * 100) / 100, 0.5, 3);
    try {
      el.video.playbackRate = clamped;
    } catch (_) {
      /* some browsers cap extreme playbackRate */
    }
    el.speedRange.value = String(clamped);
    el.speedValue.textContent = `${clamped.toFixed(2)}×`;
    el.speedPresets.querySelectorAll('button').forEach((btn) => {
      const val = parseFloat(btn.dataset.speed);
      btn.classList.toggle('is-active', Math.abs(val - clamped) < 0.01);
    });
  }

  function updateVolumeUI() {
    const effective = el.video.muted ? 0 : el.video.volume;
    el.volumeRange.value = String(el.video.volume);
    el.volumeValue.textContent = `${Math.round(effective * 100)}%`;
    el.volOnIcon.hidden = effective === 0;
    el.volOffIcon.hidden = effective > 0;
  }

  /* Timeline */
  function updateTimeUI() {
    const dur = el.video.duration || 0;
    const cur = el.video.currentTime || 0;
    const pct = dur > 0 ? clamp((cur / dur) * 100, 0, 100) : 0;

    el.timeCurrent.textContent = formatTime(cur);
    el.frameCounter.textContent = `${timeToFrame(cur)} / ${timeToFrame(dur)}`;
    el.timelineProgress.style.width = `${pct}%`;
    el.timelineHandle.style.left = `${pct}%`;
    el.timeline.setAttribute('aria-valuenow', String(Math.round(pct)));

    if (!state.anchorPinned && !state.draftAnchorLocked && !state.editingId && state.videoLoaded) {
      state.anchorTime = cur;
      updateAnchorUI();
    }
  }

  function updateBuffered() {
    const dur = el.video.duration || 0;
    if (!dur || el.video.buffered.length === 0) {
      el.timelineBuffered.style.width = '0%';
      return;
    }
    const end = el.video.buffered.end(el.video.buffered.length - 1);
    el.timelineBuffered.style.width = `${clamp((end / dur) * 100, 0, 100)}%`;
  }

  function findNearestCommentByX(clientX) {
    const dur = el.video.duration || 0;
    if (!dur || state.comments.length === 0) return null;
    const rect = el.timeline.getBoundingClientRect();
    let best = null;
    let bestDist = MARKER_MAGNET_PX;
    state.comments.forEach((comment) => {
      const x = rect.left + clamp(comment.time / dur, 0, 1) * (rect.width || 1);
      const dist = Math.abs(clientX - x);
      if (dist <= bestDist) {
        bestDist = dist;
        best = comment;
      }
    });
    return best;
  }

  function renderMarkers() {
    el.timelineMarkers.innerHTML = '';
    const dur = el.video.duration || 0;
    if (!dur) return;

    state.comments.forEach((comment, idx) => {
      const marker = document.createElement('button');
      marker.type = 'button';
      marker.className = `timeline-marker${comment.region ? ' has-region' : ''}${comment.id === state.selectedId ? ' is-selected' : ''}`;
      const pct = clamp((comment.time / dur) * 100, 0, 100);
      marker.style.left = `${pct}%`;
      marker.title = `#${idx + 1} ${formatTime(comment.time)} — ${comment.text}`;
      marker.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        selectAndJumpToComment(comment.id);
      });
      marker.addEventListener('click', (e) => {
        e.stopPropagation();
      });
      el.timelineMarkers.appendChild(marker);
    });
  }

  function getTimelineTimeFromEvent(e) {
    const rect = el.timeline.getBoundingClientRect();
    const ratio = clamp((e.clientX - rect.left) / (rect.width || 1), 0, 1);
    return {
      ratio,
      time: ratio * (el.video.duration || 0),
    };
  }

  /* Video rendered rect & relative coordinates */
  function getRenderedVideoRect() {
    const stageRect = el.stage.getBoundingClientRect();
    const vw = el.video.videoWidth;
    const vh = el.video.videoHeight;
    if (!vw || !vh || !stageRect.width || !stageRect.height) return null;

    const stageRatio = stageRect.width / stageRect.height;
    const videoRatio = vw / vh;
    let width;
    let height;
    let left;
    let top;

    if (videoRatio > stageRatio) {
      width = stageRect.width;
      height = width / videoRatio;
      left = 0;
      top = (stageRect.height - height) / 2;
    } else {
      height = stageRect.height;
      width = height * videoRatio;
      top = 0;
      left = (stageRect.width - width) / 2;
    }

    return { left, top, width, height, stageRect };
  }

  function pointerToVideoPoint(e, vRect) {
    const x = clamp(e.clientX - vRect.stageRect.left - vRect.left, 0, vRect.width);
    const y = clamp(e.clientY - vRect.stageRect.top - vRect.top, 0, vRect.height);
    return { x, y };
  }

  function pointsToRegion(p1, p2, vRect) {
    const left = Math.min(p1.x, p2.x);
    const top = Math.min(p1.y, p2.y);
    const width = Math.abs(p2.x - p1.x);
    const height = Math.abs(p2.y - p1.y);
    if (width < MIN_REGION_PX || height < MIN_REGION_PX) return null;

    return {
      x: round4(clamp(left / vRect.width, 0, 1)),
      y: round4(clamp(top / vRect.height, 0, 1)),
      w: round4(clamp(width / vRect.width, 0, 1)),
      h: round4(clamp(height / vRect.height, 0, 1)),
    };
  }

  function setDrawMode(on) {
    if (!state.videoLoaded) return;
    state.drawMode = Boolean(on);
    if (state.drawMode && !el.video.paused) {
      el.video.pause();
    }
    updateDrawModeUI();
  }

  function canDrawNow() {
    return state.videoLoaded && (state.drawMode || el.video.paused || el.video.ended);
  }

  function updateDrawModeUI() {
    el.overlay.classList.toggle('is-drawing', state.drawMode);
    el.overlay.classList.toggle('can-draw', canDrawNow());
    el.drawHint.hidden = !state.drawMode;
    el.drawBoxBtn.classList.toggle('is-active', state.drawMode);
    el.composerDrawBtn.classList.toggle('is-active', state.drawMode);
    const label = el.drawBoxBtn.querySelector('span');
    if (label) {
      label.textContent = state.drawMode ? t('drawingBox') : t('drawBox');
    }
    el.clearBoxBtn.disabled = !state.videoLoaded || !state.draftRegion;
  }

  function updateDraftRegionUI() {
    if (!state.draftRegion) {
      el.draftRegion.hidden = true;
      el.clearBoxBtn.disabled = true;
      return;
    }
    el.draftRegion.hidden = false;
    el.draftRegionText.textContent = formatRegionShort(state.draftRegion);
    el.draftRegionText.title = `${formatRegionNorm(state.draftRegion)} | ${formatRegionPct(state.draftRegion)}`;
    el.clearBoxBtn.disabled = !state.videoLoaded;
  }

  function createBoxElement(region, labelText, variantClass, vRect) {
    const box = document.createElement('div');
    box.className = `region-box ${variantClass}`;
    const pxLeft = vRect.left + region.x * vRect.width;
    const pxTop = vRect.top + region.y * vRect.height;
    const pxWidth = region.w * vRect.width;
    const pxHeight = region.h * vRect.height;

    box.style.left = `${pxLeft}px`;
    box.style.top = `${pxTop}px`;
    box.style.width = `${pxWidth}px`;
    box.style.height = `${pxHeight}px`;

    if (pxTop - vRect.top < 24) {
      box.classList.add('label-inside');
    }

    if (labelText) {
      const label = document.createElement('div');
      label.className = 'region-label';
      label.textContent = labelText;
      box.appendChild(label);
    }

    return box;
  }

  function renderBoxes() {
    el.boxLayer.innerHTML = '';
    if (!state.videoLoaded) return;
    const vRect = getRenderedVideoRect();
    if (!vRect) return;

    const cur = el.video.currentTime || 0;

    if (state.showOverlays) {
      state.comments.forEach((comment, idx) => {
        if (!comment.region) return;
        const isSelected = comment.id === state.selectedId;
        const inWindow =
          cur >= comment.time - BOX_VISIBLE_BEFORE_SEC &&
          cur <= comment.time + BOX_VISIBLE_AFTER_SEC;
        if (!inWindow) return;
        if (comment.id === state.editingId && (state.isDrawing || state.draftRegion)) return;

        const label = `#${idx + 1} · ${comment.text.length > 28 ? `${comment.text.slice(0, 28)}…` : comment.text}`;
        el.boxLayer.appendChild(
          createBoxElement(comment.region, label, isSelected ? 'is-active' : 'is-passive', vRect),
        );
      });
    }

    if (state.isDrawing && state.drawStart && state.drawCurrent) {
      const liveRegion = pointsToRegion(state.drawStart, state.drawCurrent, vRect);
      if (liveRegion) {
        el.boxLayer.appendChild(
          createBoxElement(liveRegion, formatRegionShort(liveRegion), 'is-draft', vRect),
        );
      }
      return;
    }

    if (state.draftRegion) {
      el.boxLayer.appendChild(
        createBoxElement(state.draftRegion, formatRegionShort(state.draftRegion), 'is-draft', vRect),
      );
    }
  }

  /* Composer & comments */
  function updateAnchorUI() {
    el.anchorPill.textContent = formatTime(state.anchorTime);
    el.pinAnchorBtn.textContent = state.anchorPinned ? t('unpinFrame') : t('pinFrame');
    el.pinAnchorBtn.classList.toggle('is-pinned', state.anchorPinned);
    el.saveCommentBtn.textContent = state.editingId ? t('saveChanges') : t('addComment');
  }

  function sortComments() {
    state.comments.sort((a, b) => a.time - b.time);
  }

  function saveComment() {
    if (!state.videoLoaded) return;
    const text = el.commentInput.value.trim();
    if (!text) {
      showToast(t('emptyCommentToast'));
      el.commentInput.focus();
      return;
    }

    const regionCopy = state.draftRegion ? { ...state.draftRegion } : null;
    const isNew = !state.editingId;
    const targetTime =
      isNew && !state.anchorPinned && !state.draftAnchorLocked && !regionCopy
        ? (el.video.currentTime || 0)
        : state.anchorTime;

    if (state.editingId) {
      const target = state.comments.find((c) => c.id === state.editingId);
      if (target) {
        target.time = targetTime;
        target.text = text;
        target.region = regionCopy;
        state.selectedId = target.id;
      }
      exitEditMode();
    } else {
      const created = {
        id: makeId(),
        time: targetTime,
        text,
        region: regionCopy,
      };
      state.comments.push(created);
      state.selectedId = created.id;
    }

    sortComments();
    el.commentInput.value = '';
    if (document.activeElement === el.commentInput) {
      el.commentInput.blur();
    }
    state.draftRegion = null;
    state.draftAnchorLocked = false;
    state.anchorPinned = false;
    state.drawMode = false;
    state.anchorTime = el.video.currentTime || 0;

    saveToStorage();
    updateDraftRegionUI();
    updateDrawModeUI();
    updateAnchorUI();
    updateExportButtons();
    renderComments();
    renderMarkers();
    renderBoxes();
    if (isNew) {
      el.commentsList.scrollTop = 0;
    }
  }

  function startEditComment(id) {
    const comment = state.comments.find((c) => c.id === id);
    if (!comment) return;
    state.editingId = id;
    state.selectedId = id;
    state.anchorTime = comment.time;
    state.anchorPinned = true;
    state.draftAnchorLocked = false;
    state.draftRegion = comment.region ? { ...comment.region } : null;
    el.commentInput.value = comment.text;
    el.editingPill.hidden = false;
    el.cancelEditBtn.hidden = false;
    seekTo(comment.time);
    updateAnchorUI();
    updateDraftRegionUI();
    renderBoxes();
    renderComments();
    el.commentInput.focus();
  }

  function exitEditMode() {
    state.editingId = null;
    el.editingPill.hidden = true;
    el.cancelEditBtn.hidden = true;
    el.commentInput.value = '';
    state.draftRegion = null;
    state.draftAnchorLocked = false;
    state.anchorPinned = false;
    state.drawMode = false;
    state.anchorTime = el.video.currentTime || 0;
    updateAnchorUI();
    updateDraftRegionUI();
    updateDrawModeUI();
    renderBoxes();
  }

  function deleteComment(id) {
    state.comments = state.comments.filter((c) => c.id !== id);
    if (state.selectedId === id) state.selectedId = null;
    if (state.editingId === id) exitEditMode();
    saveToStorage();
    updateExportButtons();
    renderComments();
    renderMarkers();
    renderBoxes();
  }

  function selectAndJumpToComment(id) {
    const comment = state.comments.find((c) => c.id === id);
    if (!comment) return;
    if (!el.video.paused) el.video.pause();
    state.selectedId = id;
    seekTo(comment.time);
    renderComments();
    renderMarkers();
    renderBoxes();
  }

  function resetClearConfirm() {
    state.clearArmed = false;
    clearTimeout(state.clearConfirmTimer);
    el.clearAllBtn.textContent = t('clearAll');
    el.clearAllBtn.classList.remove('btn-danger-confirm');
    el.clearAllBtn.classList.add('btn-danger-ghost');
  }

  function renderComments() {
    el.commentCount.textContent = String(state.comments.length);
    el.commentsList.innerHTML = '';

    if (state.comments.length === 0) {
      el.commentsList.appendChild(el.listEmpty);
      el.listEmpty.hidden = false;
      el.listEmpty.textContent = t('noComments');
      return;
    }

    for (let idx = state.comments.length - 1; idx >= 0; idx -= 1) {
      const comment = state.comments[idx];
      const card = document.createElement('article');
      card.className = `comment-card${comment.region ? ' has-region' : ''}${comment.id === state.selectedId ? ' is-selected' : ''}`;
      card.addEventListener('click', () => selectAndJumpToComment(comment.id));

      const head = document.createElement('div');
      head.className = 'comment-card-head';

      const tsGroup = document.createElement('div');
      tsGroup.className = 'comment-ts-group';

      const num = document.createElement('span');
      num.className = 'comment-idx';
      num.textContent = `#${idx + 1}`;

      const ts = document.createElement('span');
      ts.className = 'comment-ts';
      ts.textContent = formatTime(comment.time);

      tsGroup.append(num, ts);
      head.appendChild(tsGroup);

      const body = document.createElement('p');
      body.className = 'comment-body';
      body.textContent = comment.text;

      card.append(head, body);

      if (comment.region) {
        const badge = document.createElement('div');
        badge.className = 'comment-region-badge';
        badge.textContent = `Box: ${formatRegionShort(comment.region)}`;
        badge.title = `${formatRegionNorm(comment.region)} | ${formatRegionPct(comment.region)}`;
        card.appendChild(badge);
      }

      const actions = document.createElement('div');
      actions.className = 'comment-card-actions';

      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'btn btn-ghost btn-xs';
      jumpBtn.textContent = t('jumpBtn');
      jumpBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectAndJumpToComment(comment.id);
      });

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-ghost btn-xs';
      editBtn.textContent = t('editBtn');
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        startEditComment(comment.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-ghost btn-xs btn-danger-ghost';
      delBtn.textContent = t('deleteBtn');
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteComment(comment.id);
      });

      actions.append(jumpBtn, editBtn, delBtn);
      card.appendChild(actions);

      el.commentsList.appendChild(card);
    }
  }

  /* Markdown export */
  function buildMarkdown() {
    const m = t('md');
    const fileName = state.file ? state.file.name : 'video';
    const vw = el.video.videoWidth || 0;
    const vh = el.video.videoHeight || 0;
    const res = vw && vh ? `${vw}x${vh}` : 'unknown';
    const dur = formatTime(el.video.duration || 0);
    const now = new Date();
    const exportedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const lines = [
      `# ${m.title}: ${fileName}`,
      '',
      `- **${m.file}:** \`${fileName}\``,
      `- **${m.resolution}:** \`${res}\``,
      `- **${m.duration}:** \`${dur}\``,
      `- **${m.fps}:** \`${state.fps}\``,
      `- **${m.total}:** \`${state.comments.length}\``,
      `- **${m.exported}:** \`${exportedAt}\``,
      '',
      `> ${m.coordNote}`,
      '',
      '---',
      '',
    ];

    if (state.comments.length === 0) {
      lines.push(m.noComments);
      return lines.join('\n');
    }

    state.comments.forEach((comment, idx) => {
      const ts = formatTime(comment.time);
      lines.push(`## ${idx + 1}. \`[${ts}]\``);
      lines.push(`- **${m.comment}:** ${comment.text.replace(/\n/g, '\n  ')}`);
      if (comment.region) {
        if (state.coordFormat === 'norm' || state.coordFormat === 'norm_pct' || state.coordFormat === 'all') {
          lines.push(`- **${m.regionNorm}:** \`${formatRegionNorm(comment.region)}\``);
        }
        if (state.coordFormat === 'pct' || state.coordFormat === 'norm_pct' || state.coordFormat === 'all') {
          lines.push(`- **${m.regionPct}:** \`${formatRegionPct(comment.region)}\``);
        }
        if (state.coordFormat === 'all' && vw && vh) {
          lines.push(`- **${m.regionPx} (@ ${res}):** \`${formatRegionPx(comment.region)}\``);
        }
      }
      lines.push('');
    });

    return lines.join('\n');
  }

  function downloadMarkdown() {
    if (!state.file || state.comments.length === 0) return;
    const content = buildMarkdown();
    const baseName = state.file.name.replace(/\.[^/.]+$/, '');
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName}.review.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('downloadedToast'));
  }

  async function copyMarkdown() {
    if (!state.file || state.comments.length === 0) return;
    const content = buildMarkdown();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(content);
        showToast(t('copiedToast'));
        return;
      }
    } catch (_) {
      /* fallback below */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = content;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? t('copiedToast') : t('copyFailToast'));
    } catch (_) {
      showToast(t('copyFailToast'));
    }
  }

  function openMdModal() {
    el.mdPreviewText.value = buildMarkdown();
    el.mdModal.hidden = false;
  }

  /* Event bindings */
  function bindEvents() {
    el.openBtn.addEventListener('click', () => el.fileInput.click());
    el.openBtnEmpty.addEventListener('click', () => el.fileInput.click());
    el.fileInput.addEventListener('change', () => {
      const file = el.fileInput.files && el.fileInput.files[0];
      if (file) openFile(file);
      el.fileInput.value = '';
    });

    el.langBtn.addEventListener('click', () => {
      state.lang = state.lang === 'ru' ? 'en' : 'ru';
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) { /* ignore */ }
      applyI18n();
    });

    el.dismissErrorBtn.addEventListener('click', () => {
      el.codecError.hidden = true;
    });

    /* Drag & drop video */
    let dragDepth = 0;
    const isFileDrag = (e) => e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files');
    window.addEventListener('dragenter', (e) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
      dragDepth += 1;
      el.dropBanner.hidden = false;
    });
    window.addEventListener('dragover', (e) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
    });
    window.addEventListener('dragleave', (e) => {
      if (!isFileDrag(e)) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) el.dropBanner.hidden = true;
    });
    window.addEventListener('drop', (e) => {
      if (!isFileDrag(e)) return;
      e.preventDefault();
      dragDepth = 0;
      el.dropBanner.hidden = true;
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) openFile(file);
    });

    /* Video events */
    el.video.addEventListener('loadedmetadata', onVideoLoadedMetadata);
    el.video.addEventListener('error', onVideoError);
    el.video.addEventListener('play', () => {
      updatePlayButton();
      updateDrawModeUI();
    });
    el.video.addEventListener('pause', () => {
      updatePlayButton();
      updateDrawModeUI();
      updateTimeUI();
      renderBoxes();
    });
    el.video.addEventListener('ended', () => {
      updatePlayButton();
      updateDrawModeUI();
      updateTimeUI();
    });
    el.video.addEventListener('timeupdate', () => {
      if (!state.isScrubbing) {
        updateTimeUI();
        renderBoxes();
      }
    });
    el.video.addEventListener('seeked', () => {
      updateTimeUI();
      renderBoxes();
    });
    el.video.addEventListener('progress', updateBuffered);

    /* Transport buttons */
    el.playBtn.addEventListener('click', togglePlay);
    el.stepBack10Btn.addEventListener('click', () => stepFrames(-10));
    el.stepBack1Btn.addEventListener('click', () => stepFrames(-1));
    el.stepFwd1Btn.addEventListener('click', () => stepFrames(1));
    el.stepFwd10Btn.addEventListener('click', () => stepFrames(10));

    /* Timeline scrubbing with magnetic marker snap */
    el.timeline.addEventListener('pointerdown', (e) => {
      if (!state.videoLoaded) return;
      state.isScrubbing = true;
      state.scrubStartX = e.clientX;
      el.timeline.setPointerCapture(e.pointerId);
      const snapped = findNearestCommentByX(e.clientX);
      if (snapped) {
        state.magnetActive = true;
        selectAndJumpToComment(snapped.id);
      } else {
        state.magnetActive = false;
        const { time } = getTimelineTimeFromEvent(e);
        seekTo(time);
      }
    });
    el.timeline.addEventListener('pointermove', (e) => {
      if (!state.videoLoaded) return;
      const snapped = findNearestCommentByX(e.clientX);
      const { ratio, time } = getTimelineTimeFromEvent(e);
      if (snapped && !state.isScrubbing) {
        const dur = el.video.duration || 1;
        el.timelineTooltip.textContent = formatTime(snapped.time);
        el.timelineTooltip.style.left = `${clamp((snapped.time / dur) * 100, 5, 95)}%`;
      } else {
        el.timelineTooltip.textContent = formatTime(time);
        el.timelineTooltip.style.left = `${clamp(ratio * 100, 5, 95)}%`;
      }
      el.timelineTooltip.hidden = false;
      if (state.isScrubbing) {
        if (state.magnetActive && Math.abs(e.clientX - state.scrubStartX) <= 6) {
          return;
        }
        state.magnetActive = false;
        seekTo(time);
      }
    });
    el.timeline.addEventListener('pointerup', (e) => {
      if (state.isScrubbing) {
        state.isScrubbing = false;
        state.magnetActive = false;
        if (el.timeline.hasPointerCapture(e.pointerId)) {
          el.timeline.releasePointerCapture(e.pointerId);
        }
      }
    });
    el.timeline.addEventListener('pointerleave', () => {
      el.timelineTooltip.hidden = true;
    });

    /* FPS selector */
    el.fpsSelect.addEventListener('change', () => {
      state.fps = parseFloat(el.fpsSelect.value) || 30;
      if (state.detectedFps && Math.abs(state.detectedFps - state.fps) < 0.01) {
        el.autoFpsBtn.hidden = true;
      }
      saveToStorage();
      updateTimeUI();
      updateAnchorUI();
      renderComments();
    });
    el.autoFpsBtn.addEventListener('click', () => {
      if (!state.detectedFps) return;
      state.fps = state.detectedFps;
      el.fpsSelect.value = String(state.detectedFps);
      el.autoFpsBtn.hidden = true;
      saveToStorage();
      updateTimeUI();
      updateAnchorUI();
      renderComments();
    });

    /* Volume & Speed */
    el.muteBtn.addEventListener('click', () => {
      if (!state.videoLoaded) return;
      el.video.muted = !el.video.muted;
      updateVolumeUI();
    });
    el.volumeRange.addEventListener('input', () => {
      if (!state.videoLoaded) return;
      const val = parseFloat(el.volumeRange.value);
      el.video.volume = val;
      el.video.muted = val === 0;
      updateVolumeUI();
    });
    el.speedRange.addEventListener('input', () => {
      applyPlaybackRate(parseFloat(el.speedRange.value));
    });
    el.speedPresets.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyPlaybackRate(parseFloat(btn.dataset.speed));
      });
    });

    /* Region drawing */
    el.drawBoxBtn.addEventListener('click', () => setDrawMode(!state.drawMode));
    el.composerDrawBtn.addEventListener('click', () => {
      setDrawMode(true);
    });
    el.clearBoxBtn.addEventListener('click', () => {
      state.draftRegion = null;
      state.draftAnchorLocked = false;
      state.drawMode = false;
      if (!state.anchorPinned && !state.editingId) {
        state.anchorTime = el.video.currentTime || 0;
        updateAnchorUI();
      }
      updateDraftRegionUI();
      updateDrawModeUI();
      renderBoxes();
      showToast(t('boxClearedToast'));
    });
    el.removeDraftRegionBtn.addEventListener('click', () => {
      state.draftRegion = null;
      state.draftAnchorLocked = false;
      if (!state.anchorPinned && !state.editingId) {
        state.anchorTime = el.video.currentTime || 0;
        updateAnchorUI();
      }
      updateDraftRegionUI();
      renderBoxes();
    });
    el.toggleOverlaysBtn.addEventListener('click', () => {
      state.showOverlays = !state.showOverlays;
      el.toggleOverlaysBtn.classList.toggle('is-on', state.showOverlays);
      renderBoxes();
    });

    el.overlay.addEventListener('pointerdown', (e) => {
      if (!canDrawNow() || e.button !== 0) return;
      const vRect = getRenderedVideoRect();
      if (!vRect) return;
      if (!el.video.paused) el.video.pause();
      state.drawStartTime = el.video.currentTime || 0;
      state.isDrawing = true;
      state.drawStart = pointerToVideoPoint(e, vRect);
      state.drawCurrent = state.drawStart;
      el.overlay.setPointerCapture(e.pointerId);
      renderBoxes();
    });

    el.overlay.addEventListener('pointermove', (e) => {
      if (!state.isDrawing) return;
      const vRect = getRenderedVideoRect();
      if (!vRect) return;
      state.drawCurrent = pointerToVideoPoint(e, vRect);
      renderBoxes();
    });

    const finishDrawing = (e) => {
      if (!state.isDrawing) return;
      const vRect = getRenderedVideoRect();
      state.isDrawing = false;
      if (el.overlay.hasPointerCapture(e.pointerId)) {
        el.overlay.releasePointerCapture(e.pointerId);
      }
      if (vRect && state.drawStart && state.drawCurrent) {
        const region = pointsToRegion(state.drawStart, state.drawCurrent, vRect);
        if (region) {
          state.draftRegion = region;
          if (!state.editingId) {
            state.anchorTime = state.drawStartTime;
            state.draftAnchorLocked = true;
            updateAnchorUI();
          }
          state.drawMode = false;
          updateDraftRegionUI();
          updateDrawModeUI();
          showToast(t('boxReadyToast'));
          el.commentInput.focus();
        }
      }
      state.drawStart = null;
      state.drawCurrent = null;
      renderBoxes();
    };

    el.overlay.addEventListener('pointerup', finishDrawing);
    el.overlay.addEventListener('pointercancel', finishDrawing);

    /* Anchor pinning & comment actions */
    el.pinAnchorBtn.addEventListener('click', () => {
      state.anchorPinned = !state.anchorPinned;
      if (!state.anchorPinned && !state.draftAnchorLocked && !state.editingId) {
        state.anchorTime = el.video.currentTime || 0;
      }
      updateAnchorUI();
    });
    el.syncAnchorBtn.addEventListener('click', () => {
      if (!state.videoLoaded) return;
      state.draftAnchorLocked = false;
      state.anchorTime = el.video.currentTime || 0;
      updateAnchorUI();
    });
    el.commentInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.shiftKey || e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        saveComment();
      }
    });
    el.commentInput.addEventListener('focus', () => {
      if (state.videoLoaded && !el.video.paused) {
        el.video.pause();
      }
    });
    el.saveCommentBtn.addEventListener('click', saveComment);
    el.cancelEditBtn.addEventListener('click', exitEditMode);

    el.clearAllBtn.addEventListener('click', () => {
      if (state.comments.length === 0) return;
      if (!state.clearArmed) {
        state.clearArmed = true;
        el.clearAllBtn.textContent = t('confirmClearAll');
        el.clearAllBtn.classList.remove('btn-danger-ghost');
        el.clearAllBtn.classList.add('btn-danger-confirm');
        state.clearConfirmTimer = setTimeout(resetClearConfirm, 3500);
        return;
      }
      state.comments = [];
      state.selectedId = null;
      exitEditMode();
      resetClearConfirm();
      saveToStorage();
      updateExportButtons();
      renderComments();
      renderMarkers();
      renderBoxes();
    });

    /* Export */
    el.previewMdBtn.addEventListener('click', openMdModal);
    el.copyMdBtn.addEventListener('click', copyMarkdown);
    el.downloadMdBtn.addEventListener('click', downloadMarkdown);
    el.modalCopyBtn.addEventListener('click', copyMarkdown);
    el.modalDownloadBtn.addEventListener('click', downloadMarkdown);
    el.closeModalBtn.addEventListener('click', () => {
      el.mdModal.hidden = true;
    });
    el.mdModal.addEventListener('click', (e) => {
      if (e.target === el.mdModal) el.mdModal.hidden = true;
    });
    el.coordFormatSelect.addEventListener('change', () => {
      state.coordFormat = el.coordFormatSelect.value;
      try { localStorage.setItem(FMT_KEY, state.coordFormat); } catch (_) { /* ignore */ }
      el.mdPreviewText.value = buildMarkdown();
    });

    /* Instant Spacebar play/pause anywhere (except text inputs) */
    window.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!state.videoLoaded || !el.mdModal.hidden) return;
      const target = e.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName;
        const isTextInput =
          target.isContentEditable ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          (tag === 'INPUT' && target.type !== 'range' && target.type !== 'button' && target.type !== 'checkbox');
        if (isTextInput) return;
      }
      e.preventDefault();
      togglePlay();
    });

    /* Keep boxes locked to rendered video rect on resize */
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => renderBoxes());
      ro.observe(el.stage);
    }
    window.addEventListener('resize', () => renderBoxes());
  }

  bindEvents();
  applyI18n();
  setControlsEnabled(false);
})();
