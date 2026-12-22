import {
  sha256Hex,
  validateWord,
  isDigest,
  creatureFromDigest,
  renderDnaStrip,
  renderSpecimenCard,
  renderCreatureThumb,
  MAX_WORD_LENGTH,
} from "./hashimal.js";

const $ = (selector) => document.querySelector(selector);
const RECENT_KEY = "hashimal:recent:v1";
const LIKED_KEY = "hashimal:liked:v1";
const DEFAULT_WORD = "月光";
const EXAMPLES = ["薄荷", "失眠", "404", "echo", "汽水"];
const PRESET_WORDS = ["薄荷", "失眠", "echo", "404", "汽水"];
const LUCKY_WORDS = [
  "星期三的雨", "凌晨三点的泡面", "已读不回", "电子木鱼", "Ctrl+Z", "蓝色的哈欠",
  "猫踩键盘", "明天再说", "宇宙尽头", "一杯温水", "量子小猫", "橘子汽水",
  "半糖去冰", "月光", "薄荷", "失眠", "打工人", "不想上班", "没有意义", "红烧肉",
];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const dom = {
  form: $("#hatchForm"),
  input: $("#wordInput"),
  hatchBtn: $("#hatchBtn"),
  hatchLabel: $("#hatchLabel"),
  charCount: $("#charCount"),
  error: $("#formError"),
  exampleChips: $("#exampleChips"),
  digestShort: $("#digestShort"),
  dnaStrip: $("#dnaStrip"),
  dnaCard: $("#dnaCard"),
  specimenColumn: $(".specimen-column"),
  specimenMount: $("#specimenMount"),
  boopBubble: $("#boopBubble"),
  likeBtn: $("#likeBtn"),
  likeIcon: $("#likeIcon"),
  likeLabel: $("#likeLabel"),
  downloadBtn: $("#downloadBtn"),
  downloadLabel: $("#downloadLabel"),
  shareBtn: $("#shareBtn"),
  randomBtn: $("#randomBtn"),
  traitTitle: $("#traitTitle"),
  traitDiet: $("#traitDiet"),
  traitHabit: $("#traitHabit"),
  traitHabitat: $("#traitHabitat"),
  traitSound: $("#traitSound"),
  traitTalent: $("#traitTalent"),
  traitColor: $("#traitColor"),
  memoryGrid: $("#memoryGrid"),
  clearRecent: $("#clearRecent"),
  toast: $("#toast"),
  liveRegion: $("#liveRegion"),
};

let current = null;
let presets = [];
let recent = loadEntries(RECENT_KEY);
let liked = loadEntries(LIKED_KEY);
let requestId = 0;
let toastTimer = 0;
let boopTimer = 0;
let galleryTiles = 0;

function readStorage(key) {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Local history is a nice-to-have; the specimen still works without it. */
  }
}

function loadEntries(key) {
  return readStorage(key)
    .filter((entry) => {
      if (!entry || typeof entry !== "object") return false;
      if (typeof entry.word !== "string" || entry.word.length === 0 || entry.word.length > MAX_WORD_LENGTH) return false;
      return isDigest(entry.digest);
    })
    .slice(0, 4)
    .map((entry) => ({ word: entry.word, digest: entry.digest }));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isLiked(digest) {
  return liked.some((entry) => entry.digest === digest);
}

function showToast(message, duration = 2600) {
  dom.toast.textContent = message;
  dom.toast.classList.add("is-visible");
  dom.liveRegion.textContent = message;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => dom.toast.classList.remove("is-visible"), duration);
}

function setFormError(message) {
  dom.error.textContent = message;
  dom.form.classList.toggle("has-error", Boolean(message));
  dom.input.setAttribute("aria-invalid", message ? "true" : "false");
}

function updateCount() {
  const length = Array.from(dom.input.value).length;
  dom.charCount.textContent = `${length} / ${MAX_WORD_LENGTH}`;
  dom.charCount.classList.toggle("is-near-limit", length >= MAX_WORD_LENGTH - 4);
}

function updateUrl(word) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("word", word);
    window.history.replaceState(null, "", url);
  } catch {
    /* file:// or sandboxed preview: sharing still works through the address bar. */
  }
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

function updateLikeUi() {
  if (!current) return;
  const active = isLiked(current.digest);
  dom.likeBtn.classList.toggle("is-liked", active);
  dom.likeBtn.setAttribute("aria-pressed", active ? "true" : "false");
  dom.likeBtn.setAttribute("aria-label", active ? `取消喜欢${current.name}` : `喜欢${current.name}`);
  dom.likeIcon.textContent = active ? "♥" : "♡";
  dom.likeLabel.textContent = active ? "已经喜欢" : "喜欢它";
}

function renderGallery() {
  const entries = recent.slice(0, 4);
  for (const preset of presets) {
    if (entries.length >= 4) break;
    if (!entries.some((entry) => entry.digest === preset.digest)) entries.push(preset);
  }
  galleryTiles = entries.length;
  dom.memoryGrid.innerHTML = entries
    .map((entry, index) => {
      const creature = creatureFromDigest(entry.digest, entry.word);
      const heart = isLiked(entry.digest) ? '<span class="memory-liked" aria-label="已喜欢">♥</span>' : "";
      const isCurrent = current && current.digest === entry.digest;
      return `
        <button
          class="memory-card${isCurrent ? " is-current" : ""}"
          type="button"
          data-word="${escapeHtml(entry.word)}"
          style="--m-paper:${creature.palette.paper};--m-body:${creature.palette.body};--m-accent:${creature.palette.accent};--m-ink:${creature.palette.ink}"
          aria-label="再见一面：${escapeHtml(creature.name)}，词是${escapeHtml(entry.word)}"
        >
          <span class="memory-top">
            <span>NO. ${creature.code.slice(0, 6)}</span>
            ${heart}
          </span>
          <span class="memory-art">${renderCreatureThumb(creature, { idPrefix: `memory-${galleryTiles}-${index}` })}</span>
          <span class="memory-text">
            <strong>${escapeHtml(creature.name)}</strong>
            <small>“${escapeHtml(entry.word)}”</small>
          </span>
          <span class="memory-go" aria-hidden="true">再孵一次 <span>↗</span></span>
        </button>`;
    })
    .join("");
  dom.clearRecent.disabled = recent.length === 0;
}

function remember(word, digest) {
  recent = [{ word, digest }, ...recent.filter((entry) => entry.digest !== digest)].slice(0, 4);
  saveStorage(RECENT_KEY, recent);
  renderGallery();
}

function renderCreature(creature, { animate = true } = {}) {
  dom.specimenColumn.style.setProperty("--stage-body", creature.palette.body);
  dom.specimenColumn.style.setProperty("--stage-accent", creature.palette.accent);
  dom.specimenColumn.style.setProperty("--stage-paper", creature.palette.paper);
  dom.specimenMount.innerHTML = renderSpecimenCard(creature, { idPrefix: "specimen" });
  dom.specimenMount.setAttribute(
    "aria-label",
    `标本卡：${creature.name}，${creature.latin}。孵化自「${creature.word}」。点击听它叫一声。`,
  );
  if (animate) {
    dom.specimenMount.classList.remove("is-born");
    void dom.specimenMount.offsetWidth;
    dom.specimenMount.classList.add("is-born");
  }

  dom.digestShort.textContent = `${creature.digest.slice(0, 12).toUpperCase()} · ${creature.digest.slice(-8).toUpperCase()}`;
  dom.dnaStrip.innerHTML = renderDnaStrip(creature.digest);
  dom.dnaCard.style.setProperty("--dna-accent", creature.palette.accent);
  dom.traitTitle.textContent = `${creature.name}的六件小事`;
  dom.traitDiet.textContent = creature.traits.diet;
  dom.traitHabit.textContent = creature.traits.habit;
  dom.traitHabitat.textContent = creature.traits.habitat;
  dom.traitSound.textContent = `“${creature.traits.sound}”`;
  dom.traitTalent.textContent = creature.traits.talent;
  dom.traitColor.textContent = `${creature.palette.name} · ${creature.anatomy.body.label}`;
  dom.traitColor.closest(".trait")?.style.setProperty("--chip", creature.palette.body);
  updateLikeUi();
  renderGallery();
}

async function hatch(raw, { record = true, animate = true } = {}) {
  const checked = validateWord(raw);
  if (!checked.ok) {
    setFormError(checked.error);
    dom.form.classList.remove("is-shaken");
    void dom.form.offsetWidth;
    dom.form.classList.add("is-shaken");
    dom.input.focus();
    return false;
  }
  setFormError("");
  const token = ++requestId;
  dom.hatchBtn.disabled = true;
  dom.form.classList.add("is-loading");
  dom.hatchLabel.textContent = animate ? "孵化中" : "孵化它";
  dom.specimenMount.classList.add("is-hatching");
  dom.specimenMount.setAttribute("aria-busy", "true");

  const startedAt = performance.now();
  try {
    const digest = await sha256Hex(checked.word);
    if (animate && !reduceMotion.matches) {
      const remaining = 300 - (performance.now() - startedAt);
      if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining));
    }
    if (token !== requestId) return false;
    current = creatureFromDigest(digest, checked.word);
    dom.input.value = checked.word;
    updateCount();
    renderCreature(current, { animate });
    if (record) {
      recent = [{ word: current.word, digest }, ...recent.filter((entry) => entry.digest !== digest)].slice(0, 4);
      saveStorage(RECENT_KEY, recent);
      renderGallery();
    }
    updateUrl(checked.word);
    showToast(
      animate
        ? `「${checked.word}」里钻出了 ${current.name}。`
        : `标本已就位：${current.name}，来自「${checked.word}」。`,
      animate ? 2400 : 1500,
    );
    return true;
  } catch (error) {
    if (token === requestId) {
      console.error(error);
      setFormError("本地的加密模块没有启动成功。请通过 https 或 localhost 打开这个页面。");
    }
    return false;
  } finally {
    if (token === requestId) {
      dom.hatchBtn.disabled = false;
      dom.form.classList.remove("is-loading");
      dom.hatchLabel.textContent = "孵化它";
      dom.specimenMount.classList.remove("is-hatching");
      dom.specimenMount.removeAttribute("aria-busy");
    }
  }
}

function boop() {
  if (!current) return;
  dom.specimenMount.classList.remove("is-booped");
  void dom.specimenMount.offsetWidth;
  dom.specimenMount.classList.add("is-booped");
  dom.boopBubble.textContent = current.traits.sound;
  dom.boopBubble.classList.remove("is-visible");
  void dom.boopBubble.offsetWidth;
  dom.boopBubble.classList.add("is-visible");
  window.clearTimeout(boopTimer);
  boopTimer = window.setTimeout(() => dom.boopBubble.classList.remove("is-visible"), 1350);
  dom.liveRegion.textContent = `${current.name}叫了一声：${current.traits.sound}`;
}

function toggleLike() {
  if (!current) return;
  if (isLiked(current.digest)) {
    liked = liked.filter((entry) => entry.digest !== current.digest);
    showToast(`把 ${current.name} 从心尖上放下来了。`);
  } else {
    liked = [{ word: current.word, digest: current.digest }, ...liked].slice(0, 24);
    showToast(`${current.name} 被你标记成了“喜欢”。`);
  }
  saveStorage(LIKED_KEY, liked);
  updateLikeUi();
  renderGallery();
}

async function downloadPng() {
  if (!current || dom.downloadBtn.disabled) return;
  const creature = current;
  dom.downloadBtn.disabled = true;
  const originalLabel = dom.downloadLabel.textContent;
  dom.downloadLabel.textContent = "正在画…";
  let svgUrl = "";
  try {
    const source = renderSpecimenCard(creature, { idPrefix: "exportcard" });
    const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    svgUrl = URL.createObjectURL(svgBlob);
    const image = new Image();
    image.decoding = "async";
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("The specimen SVG could not be rasterised."));
      image.src = svgUrl;
    });
    const canvas = document.createElement("canvas");
    canvas.width = 1120;
    canvas.height = 1480;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas 2D context is unavailable.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const png = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("PNG encoding returned no data.");
    const pngUrl = URL.createObjectURL(png);
    const anchor = document.createElement("a");
    anchor.href = pngUrl;
    anchor.download = `${creature.name}-hashimal-${creature.code}.png`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(pngUrl), 1400);
    showToast(`标本卡已画好：${creature.name}，1120 × 1480 像素。`);
  } catch (error) {
    console.error(error);
    showToast("标本卡这次没画成，请稍后再试一次。", 2800);
  } finally {
    if (svgUrl) URL.revokeObjectURL(svgUrl);
    dom.downloadBtn.disabled = false;
    dom.downloadLabel.textContent = originalLabel;
  }
}

async function shareCreature() {
  if (!current) return;
  const url = new URL(window.location.href);
  url.searchParams.set("word", current.word);
  const ok = await copyText(url.toString());
  showToast(
    ok
      ? `链接已复制。它会带着「${current.word}」去找朋友。`
      : "复制没成功，可以直接复制地址栏里的链接。",
    2700,
  );
}

function randomWord() {
  const pool = LUCKY_WORDS.filter((word) => !current || word !== current.word);
  const random = new Uint32Array(1);
  if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(random);
  else random[0] = Math.floor(Math.random() * 1e9);
  return pool[random[0] % pool.length];
}

function bindEvents() {
  dom.form.addEventListener("submit", (event) => {
    event.preventDefault();
    hatch(dom.input.value);
  });
  dom.input.addEventListener("input", () => {
    updateCount();
    if (dom.error.textContent) setFormError("");
  });
  dom.exampleChips.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-word]");
    if (!button) return;
    dom.input.value = button.dataset.word;
    updateCount();
    hatch(button.dataset.word);
  });
  dom.randomBtn.addEventListener("click", () => {
    const word = randomWord();
    dom.input.value = word;
    updateCount();
    hatch(word);
  });
  dom.specimenMount.addEventListener("click", boop);
  dom.specimenMount.addEventListener("animationend", (event) => {
    if (event.animationName === "specimen-born") dom.specimenMount.classList.remove("is-born");
    if (event.animationName === "specimen-booped") dom.specimenMount.classList.remove("is-booped");
  });
  dom.likeBtn.addEventListener("click", toggleLike);
  dom.downloadBtn.addEventListener("click", downloadPng);
  dom.shareBtn.addEventListener("click", shareCreature);
  dom.memoryGrid.addEventListener("click", async (event) => {
    const card = event.target.closest("button[data-word]");
    if (!card) return;
    dom.input.value = card.dataset.word;
    updateCount();
    const ok = await hatch(card.dataset.word);
    if (ok) {
      dom.specimenColumn.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
    }
  });
  dom.clearRecent.addEventListener("click", () => {
    recent = [];
    saveStorage(RECENT_KEY, recent);
    renderGallery();
    showToast("访客簿翻到了新的一页。");
  });
}

async function boot() {
  bindEvents();
  for (const word of EXAMPLES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "example-chip";
    chip.dataset.word = word;
    chip.textContent = word;
    dom.exampleChips.append(chip);
  }
  presets = await Promise.all(
    PRESET_WORDS.map(async (word) => {
      const digest = await sha256Hex(word);
      return { word, digest };
    }),
  );
  renderGallery();

  let shared = null;
  try {
    shared = new URLSearchParams(window.location.search).get("word");
  } catch {
    shared = null;
  }
  const checked = shared !== null ? validateWord(shared) : { ok: false };
  if (checked.ok) {
    dom.input.value = checked.word;
    updateCount();
    await hatch(checked.word, { record: false, animate: false });
  } else {
    dom.input.value = DEFAULT_WORD;
    updateCount();
    await hatch(DEFAULT_WORD, { record: true, animate: false });
    if (shared !== null) showToast("链接里的词没能读出来，先送你一只「月光」。");
  }
}

boot();
