import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import {
  sha256Hex,
  validateWord,
  isDigest,
  creatureFromDigest,
  renderCreatureArt,
  renderCreatureThumb,
  renderSpecimenCard,
  renderDnaStrip,
  escapeXml,
  MAX_WORD_LENGTH,
  PALETTES,
  BODIES,
  EYES,
  MOUTHS,
  EARS,
  TAILS,
  PATTERNS,
  FEET,
  ACCESSORIES,
  DIETS,
  HABITS,
  HABITATS,
  SOUNDS,
  TALENTS,
} from "../src/hashimal.js";

test("SHA-256 matches known vectors and Node's native implementation", async () => {
  assert.equal(await sha256Hex(""), "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  assert.equal(await sha256Hex("abc"), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  for (const word of ["月光", "薄荷", "echo", "😀 空格与 emoji", "a".repeat(48)]) {
    const expected = createHash("sha256").update(word, "utf8").digest("hex");
    assert.equal(await sha256Hex(word), expected, word);
    assert.equal(await sha256Hex(word), await sha256Hex(word), "hashing must be deterministic");
  }
  assert.equal(isDigest(await sha256Hex("月光")), true);
  assert.equal(isDigest("ABCDEF"), false);
  assert.equal(isDigest("0".repeat(63)), false);
  assert.equal(isDigest("g".repeat(64)), false);
});

test("a word is trimmed; empty and overlong input get a useful error", () => {
  assert.deepEqual(validateWord("  月光  "), { ok: true, word: "月光", error: "" });
  assert.equal(validateWord("   ").ok, false);
  assert.equal(validateWord(null).ok, false);
  assert.match(validateWord("").error, /一个字/);
  assert.equal(validateWord("😀".repeat(MAX_WORD_LENGTH)).ok, true);
  assert.equal(validateWord("😀".repeat(MAX_WORD_LENGTH + 1)).ok, false);
  assert.equal(validateWord("a".repeat(MAX_WORD_LENGTH + 1)).ok, false);
  assert.equal(validateWord("a".repeat(MAX_WORD_LENGTH)).ok, true);
});

test("a digest fully determines the creature, independent of where it was hatched", async () => {
  const digest = await sha256Hex("月光");
  const a = creatureFromDigest(digest, "月光");
  const b = creatureFromDigest(digest, "另一个名字");
  assert.equal(a.name, b.name);
  assert.equal(a.latin, b.latin);
  assert.deepEqual(a.anatomy, b.anatomy);
  assert.deepEqual(a.traits, b.traits);
  assert.deepEqual(a.genotype, b.genotype);
  assert.equal(a.word, "月光");
  assert.equal(b.word, "另一个名字");
  assert.equal(a.code.length, 8);
  assert.throws(() => creatureFromDigest("not-a-digest"));
  assert.throws(() => creatureFromDigest("A".repeat(64)));
});

test("tiny punctuation changes avalanche into a different fingerprint and creature", async () => {
  const before = await sha256Hex("月光");
  const after = await sha256Hex("月光。");
  assert.notEqual(before, after);
  let common = 0;
  for (let i = 0; i < before.length; i++) if (before[i] === after[i]) common++;
  assert.ok(common < 12, `expected an avalanche, but ${common}/64 hex characters stayed equal`);
  const a = creatureFromDigest(before, "月光");
  const b = creatureFromDigest(after, "月光。");
  assert.notDeepEqual([a.name, a.latin, a.anatomy.body.id, a.palette.id], [b.name, b.latin, b.anatomy.body.id, b.palette.id]);
});

test("every byte can contribute: all anatomy/trait options are reachable", async () => {
  const seen = { palettes: new Set(), bodies: new Set(), eyes: new Set(), mouths: new Set(), ears: new Set(), tails: new Set(), patterns: new Set(), feet: new Set(), accessories: new Set(), diets: new Set(), habits: new Set(), habitats: new Set(), sounds: new Set(), talents: new Set() };
  for (let i = 0; i < 360; i++) {
    const digest = createHash("sha256").update(`byte-vote-${i}`).digest("hex");
    const c = creatureFromDigest(digest, `词-${i}`);
    seen.palettes.add(c.palette.id);
    seen.bodies.add(c.anatomy.body.id);
    seen.eyes.add(c.anatomy.eyes.id);
    seen.mouths.add(c.anatomy.mouth.id);
    seen.ears.add(c.anatomy.ears.id);
    seen.tails.add(c.anatomy.tail.id);
    seen.patterns.add(c.anatomy.pattern.id);
    seen.feet.add(c.anatomy.feet.id);
    seen.accessories.add(c.anatomy.accessory.id);
    seen.diets.add(c.traits.diet);
    seen.habits.add(c.traits.habit);
    seen.habitats.add(c.traits.habitat);
    seen.sounds.add(c.traits.sound);
    seen.talents.add(c.traits.talent);
    assert.match(c.name, /^[\u4e00-\u9fff]{3}$/);
    assert.match(c.latin, /^[A-Z][a-z]+ [a-z]+$/);
    for (const [id, list] of [["body", BODIES], ["eyes", EYES], ["mouth", MOUTHS], ["ears", EARS], ["tail", TAILS], ["pattern", PATTERNS], ["feet", FEET], ["accessory", ACCESSORIES]]) {
      assert.ok(list.some((item) => item.id === c.anatomy[id].id), `${id} should be one of the known parts`);
    }
    assert.ok(DIETS.includes(c.traits.diet));
    assert.ok(HABITS.includes(c.traits.habit));
    assert.ok(HABITATS.includes(c.traits.habitat));
    assert.ok(SOUNDS.includes(c.traits.sound));
    assert.ok(TALENTS.includes(c.traits.talent));
  }
  assert.equal(seen.palettes.size, PALETTES.length);
  assert.equal(seen.bodies.size, BODIES.length);
  assert.equal(seen.eyes.size, EYES.length);
  assert.equal(seen.mouths.size, MOUTHS.length);
  assert.equal(seen.ears.size, EARS.length);
  assert.equal(seen.tails.size, TAILS.length);
  assert.equal(seen.patterns.size, PATTERNS.length);
  assert.equal(seen.feet.size, FEET.length);
  assert.equal(seen.accessories.size, ACCESSORIES.length);
  assert.equal(seen.diets.size, DIETS.length);
  assert.equal(seen.habits.size, HABITS.length);
  assert.equal(seen.habitats.size, HABITATS.length);
  assert.equal(seen.sounds.size, SOUNDS.length);
  assert.equal(seen.talents.size, TALENTS.length);
});

test("artwork contains no missing or NaN values for a broad matrix of creatures", () => {
  for (let i = 0; i < 120; i++) {
    const digest = createHash("sha256").update(`svg-check-${i}`).digest("hex");
    const c = creatureFromDigest(digest, `小测 ${i}`);
    const art = renderCreatureArt(c, { idPrefix: `check-${i}` });
    assert.doesNotMatch(art, /undefined|NaN|\[object Object\]/);
    assert.match(art, new RegExp(`id="check-${i}-body-clip"`));
    assert.match(art, new RegExp(`clip-path="url\\(#check-${i}-body-clip\\)"`));
    assert.equal((art.match(/<defs>/g) || []).length, 1);
    const thumb = renderCreatureThumb(c, { idPrefix: `thumb-${i}` });
    assert.match(thumb, /^<svg /);
    assert.doesNotMatch(thumb, /undefined|NaN/);
  }
  assert.throws(() => renderCreatureArt(creatureFromDigest("0".repeat(64)), { idPrefix: "bad prefix" }));
  assert.throws(() => renderSpecimenCard(creatureFromDigest("0".repeat(64)), { idPrefix: "1bad" }));
});

test("specimen cards are complete, self-contained and escape user words", async () => {
  const c = creatureFromDigest(await sha256Hex("月光"), "月光");
  const card = renderSpecimenCard(c, { idPrefix: "card" });
  assert.match(card, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 560 740"/);
  assert.match(card, /HASHIMAL FIELD NOTE/);
  assert.ok(card.includes(`NO. ${c.code}`));
  assert.ok(card.includes(c.name));
  assert.ok(card.includes(c.latin));
  assert.ok(card.includes("月光"));
  assert.match(card, /SHA-256/);
  assert.ok(card.includes('id="card-dots"'));
  assert.ok(card.includes('id="card-art-body-clip"'));
  assert.equal((card.match(/<svg/g) || []).length, 1, "no nested svg elements inside the card");

  const trickyWord = `<script>alert("x")</script> & 'quote'`;
  const tricky = renderSpecimenCard(creatureFromDigest(await sha256Hex(trickyWord), trickyWord), { idPrefix: "tricky" });
  assert.equal(tricky.includes("<script>"), false);
  assert.equal(tricky.includes("</script>"), false);
  assert.ok(tricky.includes("&lt;script&gt;"));
  assert.equal(escapeXml(`<&>"'`), "&lt;&amp;&gt;&quot;&apos;");

  const long = renderSpecimenCard(creatureFromDigest(await sha256Hex("长词"), "这是一句非常非常非常非常长的测试词句用来检查省略"), { idPrefix: "long" });
  assert.ok(long.includes("…"));
});

test("the 256-bit barcode has one mark per hex digit", async () => {
  const digest = await sha256Hex("月光");
  const strip = renderDnaStrip(digest);
  assert.equal((strip.match(/<i /g) || []).length, 64);
  assert.equal((strip.match(/title="/g) || []).length, 64);
  assert.doesNotMatch(strip, /NaN|undefined/);
  assert.throws(() => renderDnaStrip("xyz"));
});
