// Your Game Character's One-Line Yelp Review of How You Play — make.fun entry.
// Writes one Yelp-style review, stars first, by an original, generic video
// game character rating the player who controls it, to /output/entry.txt
// (gate: 1 to 199 characters, one line). Judge order: a character's review of
// its player; a joke about one concrete, recognisable habit; the character's
// own petty voice; the star rating does part of the joking; no wasted words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199; // the gate

// Pass 1: eight habits, one generic role each (no existing game or brand).
// Pass 2 (after re-reading the brief: "puts the star rating to work"): the
// pick's hoarding habit now reaches the rating itself: one star given, the
// other four "saved for an emergency" in his own words, thrown back at him.
const DRAFTS: string[] = [
  // RPG hero, hoarding consumables; the rating is hoarded too
  "★☆☆☆☆ I died to the final boss while carrying 99 health potions he was \"saving for an emergency.\" I was on fire at 1 HP. One star. Saving the other four for an emergency.",
  // character creator, then a helmet
  "★★☆☆☆ He spent three hours sculpting my cheekbones, then put me in a full helmet for the next 90. Nobody has seen my face. Not even me.",
  // stealth guard NPC, reloading
  "★☆☆☆☆ Guard #4. He crouched behind me for 40 minutes, then sprinted into my torchlight for a chest with 3 copper in it. Reloaded. Did it again. Eleven times.",
  // farming-sim hero, AFK
  "★★☆☆☆ Farming-sim hero. He left me standing in the barn overnight with the game running. The crops died. The cow stopped loving me. He said he was getting a snack.",
  // story hero, skipped cutscene
  "★☆☆☆☆ My father died in my arms and gave me his last words. He skipped it to spend 20 minutes picking a hat. The hat is fine.",
  // platformer hero, same death
  "★☆☆☆☆ Died to the same lava jump 41 times. He blames the controller. The controller has never been in the lava. I have.",
  // shopkeeper NPC, sell and rebuy
  "★★☆☆☆ Shopkeeper. He sells me the same rusty sword every visit for 2 gold and buys it back for 40. Never asks my name. He has 1.2 million gold and no armor.",
  // companion NPC, rage quit
  "★☆☆☆☆ Companion here. He lost one card game in the tavern and quit without saving. I've now relived the same 40 minutes of walking to that tavern nine times.",
];
const PICK = 0;

const review = DRAFTS[PICK];
const chars = [...review].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`review is ${chars} chars; gate allows 1 to ${MAX_CHARS}`);
if (/[\r\n]/.test(review)) throw new Error("review must be one line");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
