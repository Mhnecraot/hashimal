/**
 * Hashimal / 哈希兽 — word → SHA-256 → a deterministic field-guide creature.
 * Pure data + string rendering; no DOM or network access.
 */

export const MAX_WORD_LENGTH = 48;

export const PALETTES = Object.freeze([
  { id: "moss-soda", name: "苔藓汽水", paper: "#e5edc4", body: "#a7c955", accent: "#ff8a5b", ink: "#1b2a21", patch: "#f6f1d6" },
  { id: "peach-fizz", name: "蜜桃气泡", paper: "#ffe1cb", body: "#ffa27b", accent: "#e95062", ink: "#34211f", patch: "#fff2de" },
  { id: "sea-salt", name: "海盐苏打", paper: "#d6ede8", body: "#6bc6c0", accent: "#ffc552", ink: "#18343a", patch: "#eefaf3" },
  { id: "grape-night", name: "葡萄夜航", paper: "#e6dcf5", body: "#a692df", accent: "#f5cd64", ink: "#29213e", patch: "#f5efff" },
  { id: "lemon-radio", name: "柠檬电台", paper: "#fff0b4", body: "#ffd053", accent: "#5684f4", ink: "#2a2b24", patch: "#fffbdc" },
  { id: "tomato-basil", name: "番茄罗勒", paper: "#f7dacd", body: "#e96c50", accent: "#368b66", ink: "#2b1f1a", patch: "#fff0d8" },
  { id: "cream-mushroom", name: "奶油蘑菇", paper: "#eee4d1", body: "#c7a887", accent: "#e14d40", ink: "#2c251e", patch: "#fcf4e4" },
  { id: "blueberry-mail", name: "蓝莓电报", paper: "#d8e6ff", body: "#5c7de0", accent: "#ffd067", ink: "#18213e", patch: "#eef6ff" },
  { id: "sakura-circuit", name: "樱花电路", paper: "#ffe0eb", body: "#f19abb", accent: "#8065ee", ink: "#352137", patch: "#fff0f7" },
  { id: "ink-lime", name: "玄墨青柠", paper: "#dcead0", body: "#455e54", accent: "#d9f36b", ink: "#19251f", patch: "#edf4df" },
]);

export const BODIES = Object.freeze([
  {
    id: "mochi", label: "糯米团",
    path: "M280 191 C366 188 433 279 438 373 C443 460 375 511 280 513 C185 511 117 460 122 373 C127 279 194 188 280 191 Z",
    top: [280, 190], bottom: 512, left: 122, right: 438, eyeY: 342, eyeDx: 52, mouthY: 387,
    earL: [218, 218], earR: [342, 218],
  },
  {
    id: "pear", label: "雪梨",
    path: "M280 162 C323 161 345 231 369 293 C411 342 440 414 418 465 C392 515 328 524 280 524 C232 524 168 515 142 465 C120 414 149 342 191 293 C215 231 237 161 280 162 Z",
    top: [280, 162], bottom: 523, left: 138, right: 424, eyeY: 350, eyeDx: 43, mouthY: 393,
    earL: [239, 207], earR: [321, 207],
  },
  {
    id: "bean", label: "豆沙",
    path: "M280 247 C360 237 455 276 458 351 C461 435 386 494 287 491 C193 494 105 447 108 360 C111 282 197 236 280 247 Z",
    top: [280, 246], bottom: 490, left: 108, right: 458, eyeY: 358, eyeDx: 57, mouthY: 400,
    earL: [205, 284], earR: [355, 284],
  },
  {
    id: "egg", label: "云蛋",
    path: "M280 151 C352 151 402 264 423 352 C447 449 380 522 280 522 C180 522 113 449 137 352 C158 264 208 151 280 151 Z",
    top: [280, 151], bottom: 521, left: 134, right: 426, eyeY: 330, eyeDx: 45, mouthY: 371,
    earL: [230, 208], earR: [330, 208],
  },
  {
    id: "cloud", label: "云朵",
    path: "M280 237 C318 233 332 256 355 267 C393 255 429 285 426 321 C461 338 472 382 442 408 C450 447 409 477 373 463 C349 493 310 500 280 480 C250 500 211 493 187 463 C151 477 110 447 118 408 C88 382 99 338 134 321 C131 285 167 255 205 267 C228 256 242 233 280 237 Z",
    top: [280, 237], bottom: 478, left: 101, right: 456, eyeY: 347, eyeDx: 48, mouthY: 389,
    earL: [203, 292], earR: [357, 292],
  },
]);

export const EYES = [
  { id: "round", label: "圆豆眼" },
  { id: "sleepy", label: "瞌睡眼" },
  { id: "sparkle", label: "星星眼" },
  { id: "button", label: "纽扣眼" },
  { id: "triple", label: "三只眼" },
  { id: "cyclops", label: "独眼龙" },
  { id: "happy", label: "弯弯笑眼" },
];
export const MOUTHS = [
  { id: "smile", label: "月牙笑" },
  { id: "cat", label: "猫猫嘴" },
  { id: "o", label: "惊讶小 O" },
  { id: "fang", label: "小虎牙" },
  { id: "dot", label: "豆豆嘴" },
  { id: "none", label: "没有嘴（靠心灵感应）" },
];
export const EARS = [
  { id: "sprout", label: "信号芽" },
  { id: "bunny", label: "兔耳天线" },
  { id: "antennae", label: "电波触角" },
  { id: "horns", label: "小弯角" },
  { id: "roundEars", label: "小熊圆耳" },
];
export const TAILS = [
  { id: "curl", label: "卷卷尾" },
  { id: "puff", label: "蒲公英尾" },
  { id: "leaf", label: "叶芽尾" },
  { id: "none", label: "无尾派" },
];
export const PATTERNS = [
  { id: "belly", label: "奶白肚皮" },
  { id: "spots", label: "波点" },
  { id: "stripes", label: "海魂条纹" },
  { id: "zigzag", label: "闪电纹" },
  { id: "freckles", label: "小雀斑" },
  { id: "plain", label: "纯色皮毛" },
];
export const FEET = [
  { id: "paws", label: "圆脚掌" },
  { id: "boots", label: "小短靴" },
  { id: "nubs", label: "三颗豆" },
  { id: "float", label: "飘着走" },
];
export const ACCESSORIES = [
  { id: "leaf", label: "叶子发夹" },
  { id: "flower", label: "太阳花" },
  { id: "crown", label: "歪歪皇冠" },
  { id: "raincloud", label: "随身小雨云" },
  { id: "none", label: "清清爽爽" },
];

export const DIETS = [
  "未发送的草稿", "标点符号的边角料", "凌晨三点的月光", "薄荷味的回车键",
  "人类的小声嘀咕", "蓝莓色噪声", "旧书页的空白处", "第七个标签页",
  "云朵掉下来的渣", "刚出炉的句号", "过期的早安", "糖纸里的亮片",
];
export const HABITS = [
  "怕生，但会偷偷蹭你的字", "只在雨天出声", "喜欢收集瓶盖和顿号",
  "对镜子里自己的名字很自恋", "半夜起来帮人改错别字", "热情，但靠近三秒后开始社恐",
  "一被夸就原地融化", "喜欢把句尾的句号藏起来", "靠听键盘声辨认主人心情",
  "明明很困，却坚持等你打完这行字", "会把你的秘密折成纸船", "打喷嚏时会掉出几个感叹号",
];
export const HABITATS = [
  "浏览器书签栏的缝隙", "旧字典第 404 页", "输入法候选框的第三行", "咖啡杯沿的蒸汽里",
  "月光的背面", "被折叠十次的便签纸", "周一早晨的闹钟里", "网线水晶头第 8 根针旁边",
  "外婆家的糖罐底", "未读消息的红色圆点背后", "一把没人坐的靠窗椅子", "冬天的第一口热汤",
];
export const SOUNDS = [
  "咕噜噜", "噗叽——", "啾？", "啵啵啵", "mlem mlem", "唔哩唔哩",
  "噗噜噗噜", "哼唧", "z-z-zip", "噜啦噜啦", "嘶——噗", "嘎嘣脆",
];
export const TALENTS = [
  "把错别字变成蝴蝶", "让一句话在风里多停三秒", "吃掉句尾的句号", "记住每个路过的词",
  "用打嗝预报明天天气", "在草稿纸上种出蘑菇", "给坏心情扎一个蝴蝶结", "用尾巴写一首只有你懂的短诗",
  "把没说完的话养成星星", "在句子的缝隙里打盹", "把问号拉直成感叹号", "从耳朵里抖出彩虹糖",
];

export const NAME_HEADS = ["月", "雾", "露", "咕", "噗", "麻", "绒", "云", "糖", "星", "眠", "海", "蘑", "橘", "豆", "桃"];
export const NAME_MIDDLES = ["光", "汐", "糯", "叽", "噜", "团", "芽", "酥", "栗", "螺", "泡", "苔", "莓", "糊"];
export const NAME_TAILS = ["兽", "灵", "团", "啾", "宝", "怪", "仔", "球"];
export const LATIN_ADJECTIVES = [
  "Noctiluna", "Mollissima", "Brumalis", "Sucrosa", "Vaporosa", "Lunaria", "Pilosa",
  "Nebulosa", "Mellita", "Virens", "Somnians", "Corallina", "Tangerina", "Crystallina",
];
export const LATIN_NOUNS = [
  "mirabilis", "tenebrosa", "minima", "vorax", "quieta", "ficta", "lucida",
  "bibax", "pigra", "curiosa", "rotunda", "ludens",
];

/** SHA-256 of the UTF-8 encoding of `text`, returned as lowercase hex. */
export async function sha256Hex(text) {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error("Web Crypto is not available in this browser context.");
  }
  const bytes = new TextEncoder().encode(String(text));
  const buffer = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Returns `{ ok, word, error }`; surrounding whitespace is ignored. */
export function validateWord(raw) {
  const word = String(raw ?? "").trim();
  if (word.length === 0) {
    return { ok: false, word, error: "先给它一个字吧，哪怕只是一个标点。" };
  }
  if (Array.from(word).length > MAX_WORD_LENGTH) {
    return { ok: false, word, error: `这个词太长了，最多 ${MAX_WORD_LENGTH} 个字符。` };
  }
  return { ok: true, word, error: "" };
}

export function isDigest(value) {
  return typeof value === "string" && /^[0-9a-f]{64}$/.test(value);
}

/**
 * Turn the 32 digest bytes into a creature. Every byte gets a say:
 * looks, colours, six field-guide traits, a Chinese name and a Latin-ish binomial.
 */
export function creatureFromDigest(digest, word = "") {
  if (!isDigest(digest)) throw new Error("creatureFromDigest expects a 64-character lowercase SHA-256 hex digest.");
  const bytes = [];
  for (let i = 0; i < 32; i++) bytes.push(Number.parseInt(digest.slice(i * 2, i * 2 + 2), 16));
  const pick = (list, byte) => list[byte % list.length];

  const palette = pick(PALETTES, bytes[0]);
  const body = pick(BODIES, bytes[1]);
  const eyes = pick(EYES, bytes[2]);
  const mouth = pick(MOUTHS, bytes[3]);
  const ears = pick(EARS, bytes[4]);
  const tail = pick(TAILS, bytes[5]);
  const pattern = pick(PATTERNS, bytes[6]);
  const feet = pick(FEET, bytes[7]);
  const accessory = pick(ACCESSORIES, bytes[8]);
  const diet = pick(DIETS, bytes[9]);
  const habit = pick(HABITS, bytes[10]);
  const habitat = pick(HABITATS, bytes[11]);
  const sound = pick(SOUNDS, bytes[12]);
  const talent = pick(TALENTS, bytes[13]);
  const name = pick(NAME_HEADS, bytes[14]) + pick(NAME_MIDDLES, bytes[15]) + pick(NAME_TAILS, bytes[16]);
  const latin = `${pick(LATIN_ADJECTIVES, bytes[17])} ${pick(LATIN_NOUNS, bytes[18])}`;

  return {
    digest,
    word,
    code: digest.slice(0, 8).toUpperCase(),
    name,
    latin,
    palette,
    anatomy: { body, eyes, mouth, ears, tail, pattern, feet, accessory },
    traits: { diet, habit, habitat, sound, talent },
    genotype: Object.fromEntries([
      ["palette", palette.name], ["body", body.label], ["eyes", eyes.label], ["mouth", mouth.label],
      ["ears", ears.label], ["tail", tail.label], ["pattern", pattern.label], ["feet", feet.label],
      ["accessory", accessory.label],
    ]),
  };
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function n(value) {
  return Number(value.toFixed(1));
}

function earsMarkup(creature) {
  const { ears } = creature.anatomy;
  const { ink, body, accent } = creature.palette;
  const spec = creature.anatomy.body;
  const [cx, topY] = spec.top;
  const [lx, ly] = spec.earL;
  const [rx, ry] = spec.earR;
  const outline = `stroke="${ink}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;

  if (ears.id === "sprout") {
    const leafL = `M ${cx + 1} ${topY - 49} C ${cx - 39} ${topY - 70} ${cx - 55} ${topY - 39} ${cx - 42} ${topY - 24} C ${cx - 23} ${topY - 17} ${cx - 6} ${topY - 28} ${cx + 1} ${topY - 49} Z`;
    const leafR = `M ${cx + 2} ${topY - 51} C ${cx + 24} ${topY - 93} ${cx + 61} ${topY - 69} ${cx + 55} ${topY - 46} C ${cx + 37} ${topY - 28} ${cx + 14} ${topY - 33} ${cx + 2} ${topY - 51} Z`;
    return `
      <path d="M ${cx} ${topY + 26} C ${cx - 8} ${topY - 8} ${cx + 7} ${topY - 22} ${cx + 2} ${topY - 51}" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M ${cx} ${topY + 20} C ${cx - 6} ${topY - 8} ${cx + 5} ${topY - 20} ${cx + 2} ${topY - 43}" fill="none" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="${leafL}" fill="${accent}" ${outline}/>
      <path d="${leafR}" fill="${accent}" ${outline}/>
      <path d="M ${cx - 33} ${topY - 35} Q ${cx - 18} ${topY - 41} ${cx - 8} ${topY - 45}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".38"/>
      <path d="M ${cx + 16} ${topY - 48} Q ${cx + 32} ${topY - 66} ${cx + 44} ${topY - 53}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".38"/>`;
  }

  if (ears.id === "bunny") {
    const left = `M ${lx - 21} ${ly + 28} C ${lx - 48} ${ly - 22} ${lx - 59} ${ly - 108} ${lx - 24} ${ly - 124} C ${lx + 11} ${ly - 124} ${lx + 22} ${ly - 43} ${lx + 16} ${ly + 24} Z`;
    const right = `M ${rx + 21} ${ry + 28} C ${rx + 48} ${ry - 22} ${rx + 59} ${ry - 108} ${rx + 24} ${ry - 124} C ${rx - 11} ${ry - 124} ${rx - 22} ${ry - 43} ${rx - 16} ${ry + 24} Z`;
    const innerL = `M ${lx - 8} ${ly + 14} C ${lx - 27} ${ly - 27} ${lx - 35} ${ly - 85} ${lx - 20} ${ly - 99} C ${lx - 3} ${ly - 91} ${lx + 4} ${ly - 35} ${lx + 3} ${ly + 10} Z`;
    const innerR = `M ${rx + 8} ${ry + 14} C ${rx + 27} ${ry - 27} ${rx + 35} ${ry - 85} ${rx + 20} ${ry - 99} C ${rx + 3} ${ry - 91} ${rx - 4} ${ry - 35} ${rx - 3} ${ry + 10} Z`;
    return `
      <path d="${left}" fill="${body}" ${outline}/>
      <path d="${right}" fill="${body}" ${outline}/>
      <path d="${innerL}" fill="${accent}" opacity=".88"/>
      <path d="${innerR}" fill="${accent}" opacity=".88"/>`;
  }

  if (ears.id === "antennae") {
    const tipL = [lx - 21, ly - 97];
    const tipR = [rx + 21, ry - 97];
    return `
      <g fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round">
        <path d="M ${lx} ${ly + 22} C ${lx - 21} ${ly - 9} ${lx - 35} ${ly - 55} ${tipL[0]} ${tipL[1]}"/>
        <path d="M ${rx} ${ry + 22} C ${rx + 21} ${ry - 9} ${rx + 35} ${ry - 55} ${tipR[0]} ${tipR[1]}"/>
      </g>
      <circle cx="${tipL[0]}" cy="${tipL[1]}" r="13" fill="${accent}" ${outline}/>
      <circle cx="${tipR[0]}" cy="${tipR[1]}" r="13" fill="${accent}" ${outline}/>
      <circle cx="${tipL[0] - 4}" cy="${tipL[1] - 4}" r="3.5" fill="#fff8e8" opacity=".8"/>
      <circle cx="${tipR[0] - 4}" cy="${tipR[1] - 4}" r="3.5" fill="#fff8e8" opacity=".8"/>`;
  }

  if (ears.id === "horns") {
    const left = `M ${lx - 29} ${ly + 26} C ${lx - 55} ${ly - 6} ${lx - 54} ${ly - 46} ${lx - 30} ${ly - 68} C ${lx - 36} ${ly - 39} ${lx - 18} ${ly - 18} ${lx + 3} ${ly + 5} Z`;
    const right = `M ${rx + 29} ${ry + 26} C ${rx + 55} ${ry - 6} ${rx + 54} ${ry - 46} ${rx + 30} ${ry - 68} C ${rx + 36} ${ry - 39} ${rx + 18} ${ry - 18} ${rx - 3} ${ry + 5} Z`;
    return `
      <path d="${left}" fill="${accent}" ${outline}/>
      <path d="${right}" fill="${accent}" ${outline}/>`;
  }

  // Round bear ears sit half-hidden behind the body.
  return `
    <circle cx="${lx - 12}" cy="${ly - 9}" r="38" fill="${body}" ${outline}/>
    <circle cx="${rx + 12}" cy="${ry - 9}" r="38" fill="${body}" ${outline}/>
    <circle cx="${lx - 12}" cy="${ly - 9}" r="20" fill="${accent}"/>
    <circle cx="${rx + 12}" cy="${ry - 9}" r="20" fill="${accent}"/>`;
}

function tailMarkup(creature) {
  const { tail } = creature.anatomy;
  if (tail.id === "none") return "";
  const { ink, accent } = creature.palette;
  const spec = creature.anatomy.body;
  // Keep enough room for the tail on the right edge of the 560px canvas.
  const tx = Math.min(spec.right - 8, 436);
  const ty = spec.bottom - 105;
  const outline = `stroke="${ink}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;

  if (tail.id === "curl") {
    const d = `M ${tx - 8} ${ty} C ${tx + 52} ${ty - 8} ${tx + 82} ${ty - 55} ${tx + 55} ${ty - 74} C ${tx + 31} ${ty - 88} ${tx + 15} ${ty - 55} ${tx + 36} ${ty - 44}`;
    return `
      <path d="${d}" fill="none" stroke="${ink}" stroke-width="19" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${accent}" stroke-width="9" stroke-linecap="round"/>`;
  }
  if (tail.id === "puff") {
    return `
      <circle cx="${tx + 22}" cy="${ty + 2}" r="25" fill="${accent}" ${outline}/>
      <circle cx="${tx + 41}" cy="${ty - 28}" r="32" fill="${accent}" ${outline}/>
      <circle cx="${tx + 60}" cy="${ty + 8}" r="22" fill="${accent}" ${outline}/>
      <circle cx="${tx + 38}" cy="${ty - 10}" r="18" fill="#fff9e9" opacity=".18"/>`;
  }
  // leaf tail
  const leaf = `M ${tx + 64} ${ty - 30} C ${tx + 86} ${ty - 30} ${tx + 96} ${ty - 59} ${tx + 84} ${ty - 78} C ${tx + 61} ${ty - 73} ${tx + 51} ${ty - 48} ${tx + 64} ${ty - 30} Z`;
  return `
    <path d="M ${tx - 8} ${ty + 4} C ${tx + 22} ${ty + 12} ${tx + 44} ${ty - 2} ${tx + 60} ${ty - 27}" fill="none" stroke="${ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M ${tx - 4} ${ty + 4} C ${tx + 24} ${ty + 9} ${tx + 44} ${ty - 4} ${tx + 58} ${ty - 26}" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
    <path d="${leaf}" fill="${accent}" ${outline}/>
    <path d="M ${tx + 67} ${ty - 37} Q ${tx + 75} ${ty - 54} ${tx + 83} ${ty - 65}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".4"/>`;
}

function feetMarkup(creature) {
  const { feet } = creature.anatomy;
  const { ink, accent } = creature.palette;
  const spec = creature.anatomy.body;
  const cx = 280;
  const b = spec.bottom;
  if (feet.id === "paws") {
    return `
      <ellipse cx="${cx - 57}" cy="${b + 1}" rx="31" ry="20" fill="${accent}" stroke="${ink}" stroke-width="9"/>
      <ellipse cx="${cx + 57}" cy="${b + 1}" rx="31" ry="20" fill="${accent}" stroke="${ink}" stroke-width="9"/>`;
  }
  if (feet.id === "boots") {
    return `
      <rect x="${cx - 88}" y="${b - 8}" width="59" height="37" rx="16" fill="${accent}" stroke="${ink}" stroke-width="9"/>
      <rect x="${cx + 29}" y="${b - 8}" width="59" height="37" rx="16" fill="${accent}" stroke="${ink}" stroke-width="9"/>`;
  }
  if (feet.id === "nubs") {
    return `
      <circle cx="${cx - 37}" cy="${b + 5}" r="15" fill="${accent}" stroke="${ink}" stroke-width="8"/>
      <circle cx="${cx}" cy="${b + 9}" r="15" fill="${accent}" stroke="${ink}" stroke-width="8"/>
      <circle cx="${cx + 37}" cy="${b + 5}" r="15" fill="${accent}" stroke="${ink}" stroke-width="8"/>`;
  }
  // floating wisps
  return `
    <g fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" opacity=".85">
      <path d="M ${cx - 82} ${b + 10} q 11 13 22 0 t 22 0"/>
      <path d="M ${cx + 42} ${b + 14} q 11 13 22 0 t 22 0"/>
      <path d="M ${cx - 18} ${b + 27} q 8 9 16 0 t 16 0"/>
    </g>`;
}

function patternMarkup(creature, prefix) {
  const { pattern, body: spec } = creature.anatomy;
  const { accent } = creature.palette;
  const cx = 280;
  const w = spec.right - spec.left;
  const top = spec.top[1];
  const h = spec.bottom - top;
  const rng = mulberry32(Number.parseInt(creature.digest.slice(38, 46), 16) ^ 0x9e3779b9);

  if (pattern.id === "belly") {
    return `<ellipse cx="${cx}" cy="${spec.bottom - h * 0.22}" rx="${n(Math.min(92, w * 0.25))}" ry="${n(h * 0.24)}" fill="${creature.palette.patch}" opacity=".92"/>`;
  }
  if (pattern.id === "spots") {
    let out = "";
    for (let i = 0; i < 7; i++) {
      const x = cx + (rng() * 2 - 1) * w * 0.39;
      const y = top + h * (0.25 + rng() * 0.65);
      const r = 8 + rng() * 16;
      out += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${accent}" opacity="${n(0.3 + rng() * 0.22)}"/>`;
    }
    return out;
  }
  if (pattern.id === "stripes") {
    let out = "";
    for (let i = 0; i < 3; i++) {
      const y = top + h * (0.56 + i * 0.145);
      out += `<path d="M ${spec.left - 30} ${n(y + 9)} Q ${cx} ${n(y - 22)} ${spec.right + 30} ${n(y + 4)}" fill="none" stroke="${accent}" stroke-width="17" stroke-linecap="round" opacity=".38"/>`;
    }
    return out;
  }
  if (pattern.id === "zigzag") {
    const y = top + h * 0.74;
    const span = w * 0.3;
    let d = `M ${cx - span} ${y}`;
    for (let i = 1; i < 8; i++) {
      const x = cx - span + (2 * span * i) / 8;
      d += ` L ${n(x)} ${i % 2 === 1 ? y - 15 : y + 11}`;
    }
    d += ` L ${cx + span} ${y}`;
    return `<path d="${d}" fill="none" stroke="${accent}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" opacity=".66"/>`;
  }
  if (pattern.id === "freckles") {
    let out = "";
    for (let i = 0; i < 16; i++) {
      const x = cx + (rng() * 2 - 1) * w * 0.37;
      const y = top + h * (0.3 + rng() * 0.62);
      out += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(2.7 + rng() * 3.8)}" fill="${accent}" opacity="${n(0.4 + rng() * 0.24)}"/>`;
    }
    return out;
  }
  return "";
}

function eyesMarkup(creature) {
  const { eyes } = creature.anatomy;
  const spec = creature.anatomy.body;
  const { ink, accent } = creature.palette;
  const cx = 280;
  const y = spec.eyeY;
  const dx = spec.eyeDx;
  const inkStroke = `stroke="${ink}" stroke-width="6.5" stroke-linecap="round"`;

  const normalEye = (x, ey = y, scale = 1, tint = "#fffaf0") => `
    <ellipse cx="${n(x)}" cy="${n(ey)}" rx="${n(16 * scale)}" ry="${n(19 * scale)}" fill="${tint}" ${inkStroke}/>
    <circle cx="${n(x + 2.4 * scale)}" cy="${n(ey + 3 * scale)}" r="${n(7.2 * scale)}" fill="${ink}"/>
    <circle cx="${n(x - 3.2 * scale)}" cy="${n(ey - 4 * scale)}" r="${n(2.4 * scale)}" fill="#ffffff"/>`;

  if (eyes.id === "round") {
    return normalEye(cx - dx) + normalEye(cx + dx);
  }
  if (eyes.id === "sleepy") {
    return [cx - dx, cx + dx].map((x) => `<path d="M ${x - 19} ${y - 2} Q ${x} ${y + 14} ${x + 19} ${y - 2}" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`).join("");
  }
  if (eyes.id === "sparkle") {
    return [cx - dx, cx + dx].map((x) => `
      <ellipse cx="${x}" cy="${y}" rx="18" ry="22" fill="${ink}"/>
      <path d="M ${x} ${y - 14} L ${x + 4.5} ${y - 4.5} L ${x + 14} ${y} L ${x + 4.5} ${y + 4.5} L ${x} ${y + 14} L ${x - 4.5} ${y + 4.5} L ${x - 14} ${y} L ${x - 4.5} ${y - 4.5} Z" fill="#fff7dc"/>`).join("");
  }
  if (eyes.id === "button") {
    return [cx - dx, cx + dx].map((x) => `
      <circle cx="${x}" cy="${y}" r="15" fill="${ink}"/>
      <circle cx="${x - 5}" cy="${y - 5}" r="2.6" fill="#fff9ea"/>
      <circle cx="${x + 5}" cy="${y - 5}" r="2.6" fill="#fff9ea"/>
      <circle cx="${x - 5}" cy="${y + 5}" r="2.6" fill="#fff9ea"/>
      <circle cx="${x + 5}" cy="${y + 5}" r="2.6" fill="#fff9ea"/>
      <path d="M ${x - 5} ${y - 5} L ${x + 5} ${y + 5} M ${x + 5} ${y - 5} L ${x - 5} ${y + 5}" stroke="${ink}" stroke-width="1.7"/>`).join("");
  }
  if (eyes.id === "triple") {
    const topEye = [cx, y - 51];
    return normalEye(cx - dx, y + 1, 0.88) + normalEye(cx + dx, y + 1, 0.88) + `
      <ellipse cx="${topEye[0]}" cy="${topEye[1]}" rx="14" ry="17" fill="#fffaf0" stroke="${ink}" stroke-width="6"/>
      <circle cx="${cx + 2}" cy="${topEye[1] + 2}" r="6" fill="${accent}" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="${cx + 1}" cy="${topEye[1]}" r="2" fill="#fffaf0"/>`;
  }
  if (eyes.id === "cyclops") {
    return `
      <ellipse cx="${cx}" cy="${y}" rx="34" ry="35" fill="#fffaf0" stroke="${ink}" stroke-width="8"/>
      <circle cx="${cx + 3}" cy="${y + 3}" r="18" fill="${accent}" stroke="${ink}" stroke-width="5"/>
      <circle cx="${cx + 6}" cy="${y + 5}" r="9" fill="${ink}"/>
      <circle cx="${cx - 1}" cy="${y - 4}" r="3.6" fill="#ffffff"/>`;
  }
  // happy closed arcs
  return [cx - dx, cx + dx].map((x) => `<path d="M ${x - 19} ${y + 6} Q ${x} ${y - 15} ${x + 19} ${y + 6}" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`).join("");
}

function mouthMarkup(creature) {
  const { mouth } = creature.anatomy;
  const spec = creature.anatomy.body;
  const { ink, accent } = creature.palette;
  const cx = 280;
  const y = spec.mouthY;
  if (mouth.id === "none") return "";
  if (mouth.id === "smile") {
    return `<path d="M ${cx - 24} ${y} Q ${cx} ${y + 23} ${cx + 24} ${y}" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`;
  }
  if (mouth.id === "cat") {
    return `<path d="M ${cx - 30} ${y} Q ${cx - 15} ${y + 20} ${cx} ${y + 2} Q ${cx + 15} ${y + 20} ${cx + 30} ${y}" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (mouth.id === "o") {
    return `<ellipse cx="${cx}" cy="${y + 5}" rx="11" ry="14" fill="${ink}"/><ellipse cx="${cx + 1}" cy="${y + 10}" rx="5.5" ry="4.5" fill="${accent}"/>`;
  }
  if (mouth.id === "fang") {
    return `
      <path d="M ${cx - 26} ${y} Q ${cx} ${y + 20} ${cx + 26} ${y}" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M ${cx - 17} ${y + 8} L ${cx - 11} ${y + 22} L ${cx - 4} ${y + 12} Z" fill="#fffaf0" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M ${cx + 5} ${y + 12} L ${cx + 12} ${y + 22} L ${cx + 18} ${y + 7} Z" fill="#fffaf0" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  }
  return `<ellipse cx="${cx}" cy="${y + 4}" rx="7" ry="6" fill="${ink}"/>`;
}

function accessoryMarkup(creature) {
  const { accessory } = creature.anatomy;
  const spec = creature.anatomy.body;
  const { ink, accent, body, patch } = creature.palette;
  const cx = 280;
  if (accessory.id === "none") return "";
  if (accessory.id === "crown") {
    const t = spec.top[1];
    const d = `M ${cx - 42} ${t + 19} L ${cx - 48} ${t - 24} L ${cx - 22} ${t - 1} L ${cx} ${t - 40} L ${cx + 22} ${t - 1} L ${cx + 48} ${t - 24} L ${cx + 42} ${t + 19} Z`;
    return `
      <path d="${d}" fill="${accent}" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>
      <circle cx="${cx - 48}" cy="${t - 26}" r="5" fill="${patch}" stroke="${ink}" stroke-width="5"/>
      <circle cx="${cx}" cy="${t - 42}" r="6" fill="${patch}" stroke="${ink}" stroke-width="5"/>
      <circle cx="${cx + 48}" cy="${t - 26}" r="5" fill="${patch}" stroke="${ink}" stroke-width="5"/>`;
  }
  if (accessory.id === "leaf") {
    const fx = cx + 78;
    const fy = spec.eyeY - 78;
    return `
      <g transform="rotate(-24 ${fx} ${fy})">
        <path d="M ${fx - 2} ${fy + 24} C ${fx - 30} ${fy - 2} ${fx - 26} ${fy - 28} ${fx - 8} ${fy - 30} C ${fx + 13} ${fy - 23} ${fx + 11} ${fy + 4} ${fx - 2} ${fy + 24} Z" fill="${accent}" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
        <path d="M ${fx + 3} ${fy + 20} C ${fx + 14} ${fy - 1} ${fx + 29} ${fy - 19} ${fx + 8} ${fy - 29} C ${fx - 10} ${fy - 16} ${fx - 5} ${fy + 5} ${fx + 3} ${fy + 20} Z" fill="${body}" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
        <path d="M ${fx - 10} ${fy + 7} Q ${fx - 14} ${fy - 9} ${fx - 10} ${fy - 19}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".38"/>
      </g>`;
  }
  if (accessory.id === "flower") {
    const fx = cx + 85;
    const fy = spec.eyeY - 68;
    let petals = "";
    for (let i = 0; i < 5; i++) {
      const angle = (-90 + i * 72) * (Math.PI / 180);
      petals += `<circle cx="${n(fx + Math.cos(angle) * 20)}" cy="${n(fy + Math.sin(angle) * 20)}" r="13.5" fill="${accent}" stroke="${ink}" stroke-width="6.5"/>`;
    }
    return `${petals}<circle cx="${fx}" cy="${fy}" r="13" fill="${patch}" stroke="${ink}" stroke-width="7"/><circle cx="${fx - 3}" cy="${fy - 3}" r="3" fill="${accent}"/>`;
  }
  // little rain cloud
  const fx = Math.min(cx + 92, 404);
  const fy = spec.top[1] + 8;
  const cloud = `M ${fx - 31} ${fy + 8} C ${fx - 55} ${fy + 8} ${fx - 55} ${fy - 18} ${fx - 31} ${fy - 20} C ${fx - 28} ${fy - 43} ${fx + 13} ${fy - 47} ${fx + 21} ${fy - 22} C ${fx + 48} ${fy - 25} ${fx + 54} ${fy + 8} ${fx + 29} ${fy + 14} C ${fx + 8} ${fy + 22} ${fx - 13} ${fy + 17} ${fx - 31} ${fy + 8} Z`;
  return `
    <path d="${cloud}" fill="${patch}" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
    <g fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round">
      <path d="M ${fx - 20} ${fy + 27} l -5 10"/><path d="M ${fx + 1} ${fy + 32} l -5 10"/><path d="M ${fx + 24} ${fy + 26} l -5 10"/>
    </g>`;
}

/**
 * Creature artwork only, designed for `<svg viewBox="0 0 560 560">`.
 * Returns `<defs>` + `<g>`; prefix must be unique per rendered SVG on a page.
 */
export function renderCreatureArt(creature, { idPrefix = "hm" } = {}) {
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(idPrefix)) throw new Error("idPrefix must be a safe SVG id prefix.");
  const prefix = idPrefix;
  const spec = creature.anatomy.body;
  const { ink, accent } = creature.palette;
  const clipId = `${prefix}-body-clip`;
  const shadowCy = spec.bottom + 21;
  return `
    <defs>
      <clipPath id="${clipId}"><path d="${spec.path}"/></clipPath>
    </defs>
    <g class="creature-bob">
      <ellipse cx="280" cy="${shadowCy}" rx="155" ry="19" fill="${ink}" opacity=".12"/>
      ${tailMarkup(creature)}
      ${feetMarkup(creature)}
      ${earsMarkup(creature)}
      <path d="${spec.path}" fill="${creature.palette.body}"/>
      <g clip-path="url(#${clipId})">${patternMarkup(creature, prefix)}</g>
      <path d="${spec.path}" fill="none" stroke="${ink}" stroke-width="10" stroke-linejoin="round"/>
      <ellipse cx="${280 - spec.eyeDx - 31}" cy="${spec.eyeY + 26}" rx="15" ry="8.5" fill="${accent}" opacity=".52"/>
      <ellipse cx="${280 + spec.eyeDx + 31}" cy="${spec.eyeY + 26}" rx="15" ry="8.5" fill="${accent}" opacity=".52"/>
      ${eyesMarkup(creature)}
      ${mouthMarkup(creature)}
      ${accessoryMarkup(creature)}
    </g>`;
}

function starMarkup(x, y, r, fill, opacity = 1) {
  return `<path d="M ${x} ${y - r} Q ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z" fill="${fill}" opacity="${opacity}"/>`;
}

/**
 * A complete, self-contained specimen card. Used both on the page and as the
 * source for the downloadable PNG. 560 × 740 viewBox.
 */
export function renderSpecimenCard(creature, { idPrefix = "specimen" } = {}) {
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(idPrefix)) throw new Error("idPrefix must be a safe SVG id prefix.");
  const { palette, name, latin, code, word } = creature;
  const clipWord = Array.from(word).length > 17 ? `${Array.from(word).slice(0, 16).join("")}…` : word;
  const tagline = word ? `孵化自「${escapeXml(clipWord)}」` : "一只等待被命名的兽";
  const prefix = idPrefix;
  const bgId = `${prefix}-dots`;
  // Art is shifted down 58px so tall ears have air below the card header.
  const safeName = escapeXml(name);
  const safeLatin = escapeXml(latin);
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 740" width="560" height="740" class="specimen-svg" role="img" aria-label="${escapeXml(name)}，一只孵化自「${escapeXml(clipWord)}」的哈希兽。${escapeXml(latin)}">
  <defs>
    <pattern id="${bgId}" width="13" height="13" patternUnits="userSpaceOnUse">
      <circle cx="2.4" cy="2.4" r="1.35" fill="${palette.ink}" opacity=".17"/>
    </pattern>
  </defs>
  <rect x="3" y="3" width="554" height="734" rx="33" fill="${palette.paper}" stroke="${palette.ink}" stroke-width="6"/>
  <rect x="27" y="25" width="506" height="694" rx="24" fill="none" stroke="${palette.ink}" stroke-width="1.8" stroke-dasharray="2 9" stroke-linecap="round" opacity=".42"/>
  <circle cx="280" cy="340" r="216" fill="${palette.patch}" opacity=".62"/>
  <circle cx="280" cy="340" r="227" fill="url(#${bgId})" opacity=".44"/>
  <circle cx="280" cy="340" r="216" fill="none" stroke="${palette.ink}" stroke-width="1.2" stroke-dasharray="2 11" stroke-linecap="round" opacity=".3"/>
  <text x="48" y="63" fill="${palette.ink}" font-family="'Cascadia Code','Courier New',monospace" font-size="10.5" font-weight="700" letter-spacing="1.7">HASHIMAL FIELD NOTE</text>
  <text x="512" y="63" text-anchor="end" fill="${palette.ink}" font-family="'Cascadia Code','Courier New',monospace" font-size="10.5" font-weight="700" letter-spacing="1.2">NO. ${code}</text>
  ${starMarkup(57, 113, 11, palette.accent, 0.9)}
  ${starMarkup(501, 190, 8, palette.ink, 0.55)}
  ${starMarkup(455, 134, 12, palette.accent, 0.72)}
  ${starMarkup(108, 236, 6, palette.ink, 0.45)}
  ${starMarkup(508, 536, 7, palette.accent, 0.82)}
  <g transform="translate(0,48)">${renderCreatureArt(creature, { idPrefix: `${prefix}-art` })}</g>
  <line x1="67" y1="620" x2="493" y2="620" stroke="${palette.ink}" stroke-width="1.6" opacity=".34"/>
  <text x="280" y="660" text-anchor="middle" fill="${palette.ink}" font-family="'Songti SC','Noto Serif SC','STSong','SimSun',Georgia,serif" font-size="38" font-weight="700" letter-spacing="2">${safeName}</text>
  <text x="280" y="685" text-anchor="middle" fill="${palette.ink}" font-family="Georgia,'Times New Roman',serif" font-size="16" font-style="italic" opacity=".8">${safeLatin}</text>
  <text x="280" y="707" text-anchor="middle" fill="${palette.ink}" font-family="'Segoe UI','Microsoft YaHei',sans-serif" font-size="10.5" letter-spacing=".4" opacity=".72">${tagline} · SHA-256 ${code}…</text>
</svg>`.trim();
}

/** Small SVG for the memory gallery. */
export function renderCreatureThumb(creature, { idPrefix = "thumb" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="44 48 492 514" aria-hidden="true" focusable="false">${renderCreatureArt(creature, { idPrefix })}</svg>`;
}

/** A tiny colour barcode made from every nibble of the digest. */
export function renderDnaStrip(digest) {
  if (!isDigest(digest)) throw new Error("renderDnaStrip needs a 64-character hex digest.");
  const palette = [0, 1, 2, 3].map((index) => ["a", "c", "g", "t"][index]);
  return Array.from(digest, (char, i) => {
    const bit = Number.parseInt(char, 16);
    return `<i style="--h:${8 + (bit % 6) * 2}px;--a:${(0.22 + (i % 5) * 0.17).toFixed(2)}" title="${palette[bit % 4]} · ${char}"></i>`;
  }).join("");
}
