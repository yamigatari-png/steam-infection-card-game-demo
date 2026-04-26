// src/ui/story/storyCast.ts
import type { Speaker } from "../../logic/story/storyTypes";
import { withBase } from "../assets";

type Lang = "ja" | "en";

export const SPEAKER_LABEL_JA: Partial<Record<Speaker, string>> = {
  "ナレーション": "",
  "てべ猫": "てべ猫",
  "王": "王",
  "王1": "王",
  "先輩": "先輩",
  "兵士A": "兵士A",
  "元兵士１": "元兵士１",
  "元兵士２": "元兵士２",
  "元傭兵１": "元傭兵１",
  "女A": "女A",
  "元兵士３": "元兵士３",
  "元僧侶":"元僧侶",
  "元盗賊":"元盗賊",
  "子供":"子供",
  "鍛冶師":"鍛冶師",
  "橋のモンスター":"橋のモンスター",
  "ワーム":"ワーム",
  "商人":"商人",
  "元砂漠の賞金稼ぎ":"元砂漠の賞金稼ぎ",
  "元砂漠の民":"元砂漠の民",
  "水夫":"水夫",
  "元海賊":"元海賊",
  "元砂漠の冒険者":"元砂漠の冒険者",
  "元修行僧1":"元修行僧1",
  "元修行僧2":"元修行僧2",
  "老師":"老師",
  "元熱帯兵":"元熱帯兵",
  "怪鳥+山賊":"怪鳥+山賊",
  "怪鳥":"怪鳥",
  "元熱帯山賊2":"元熱帯山賊2",
  "冒険者A":"冒険者A",
  "冒険者A右":"冒険者A",
  "冒険者B":"冒険者B",
  "元冒険者３":"元冒険者３",
  "元冒険者４":"元冒険者４",
  "元勇者":"元勇者",
  "執事のモンスター":"執事のモンスター",
  "メイドのモンスター":"メイドのモンスター",
  "魔王":"魔王",
  "元王":"王",
  "王2":"王",
  "てべ猫右":"てべ猫",
  "兵士B":"兵士B",
  "兵士C":"兵士C",
  "盗賊":"盗賊",
  "勇者":"勇者",
  "3匹のモンスター":"3匹のモンスター",
  "賞金稼ぎA":"賞金稼ぎA",
  "賞金稼ぎB":"賞金稼ぎB",
  "海賊":"海賊",
  "海賊手下":"海賊手下",
  "冒険者C":"冒険者C",
  "冒険者D":"冒険者D",
  "モンスター（元冒険者１）":"モンスター（元冒険者１）",
  "モンスター（元冒険者２）":"モンスター（元冒険者２）",
  "執事":"執事",
  "メイド":"メイド",
  "精霊":"精霊",
  "イッチ":"イッチ",
  "？？？":"？？？",
  "先輩1":"先輩",
  "子供花":"子供",
  "女A左":"女A",
  "てべ猫喜び":"てべ猫",
  "てべ猫呆れ2":"てべ猫",
  "てべ猫喜び2":"てべ猫",
  "てべ猫嫌味":"てべ猫",
  "てべ猫驚き":"てべ猫",
  "てべ猫泣き":"てべ猫",
  "てべ猫残念":"てべ猫",
  "てべ猫怒り":"てべ猫",
  "てべ猫慌て":"てべ猫",
  "てべ猫遠い目":"てべ猫",
  "てべ猫呆れ":"てべ猫",
  "てべ猫呆れ3":"てべ猫",
  "水夫右":"水夫",
  "てべ猫泣き2":"てべ猫",
  "勇者＋モンスター３匹":"勇者＋モンスター３匹",
  "てべ猫1":""
};

const SPEAKER_LABEL_EN: Partial<Record<Speaker, string>> = {
  "ナレーション": "",
  "てべ猫": "Tebeneko",
  "てべ猫右": "Tebeneko",
  "てべ猫喜び": "Tebeneko",
  "てべ猫呆れ2": "Tebeneko",
  "てべ猫喜び2": "Tebeneko",
  "てべ猫嫌味": "Tebeneko",
  "てべ猫驚き": "Tebeneko",
  "てべ猫泣き": "Tebeneko",
  "てべ猫残念": "Tebeneko",
  "てべ猫怒り": "Tebeneko",
  "てべ猫慌て": "Tebeneko",
  "てべ猫遠い目": "Tebeneko",
  "てべ猫呆れ": "Tebeneko",
  "てべ猫呆れ3": "Tebeneko",
  "てべ猫泣き2": "Tebeneko",
  "てべ猫1": "",

  "王": "King",
  "王1": "King",
  "王2": "King",
  "元王": "King",

  "先輩": "Senpai",
  "先輩1": "Senpai",

  "兵士A": "Soldier A",
  "兵士B": "Soldier B",
  "兵士C": "Soldier C",

  "元兵士１": "Former Soldier 1",
  "元兵士２": "Former Soldier 2",
  "元兵士３": "Former Soldier 3",

  "元傭兵１": "Former Mercenary 1",
  "元僧侶": "Former Priest",
  "元盗賊": "Former Thief",

  "子供": "Kid",
  "子供花": "Kid",

  "鍛冶師": "Blacksmith",
  "橋のモンスター": "Bridge Monster",
  "ワーム": "Worm",
  "商人": "Merchant",

  "元砂漠の賞金稼ぎ": "Former Desert Bounty Hunter",
  "元砂漠の民": "Former Desert Tribesman",
  "元砂漠の冒険者": "Former Desert Adventurer",

  "水夫": "Sailor",
  "水夫右": "Sailor",
  "元海賊": "Former Pirate",
  "海賊": "Pirate",
  "海賊手下": "Pirate Henchman",

  "元修行僧1": "Former Monk 1",
  "元修行僧2": "Former Monk 2",
  "老師": "Master",

  "元熱帯兵": "Former Tropical Soldier",
  "元熱帯山賊2": "Former Tropical Bandit 2",

  "怪鳥": "kind of giant bird",
  "怪鳥+山賊": "kind of giant bird + Bandit",

  "冒険者A": "Adventurer A",
  "冒険者A右": "Adventurer A",
  "冒険者B": "Adventurer B",
  "冒険者C": "Adventurer C",
  "冒険者D": "Adventurer D",

  "元冒険者３": "Former Adventurer 3",
  "元冒険者４": "Former Adventurer 4",
  "元勇者": "Former Hero",

  "執事": "Butler",
  "メイド": "Maid",
  "執事のモンスター": "Butler Monster",
  "メイドのモンスター": "Maid Monster",

  "魔王": "Demon Lord",
  "勇者": "Hero",
  "3匹のモンスター": "Three Monsters",
  "勇者＋モンスター３匹": "Hero + Three Monsters",

  "賞金稼ぎA": "Bounty Hunter A",
  "賞金稼ぎB": "Bounty Hunter B",

  "モンスター（元冒険者１）": "Monster (Former Adventurer 1)",
  "モンスター（元冒険者２）": "Monster (Former Adventurer 2)",

  "精霊": "Card Spirit",
  "イッチ": "OP",
  "？？？": "???",
  "女A": "Woman A",
  "女A左": "Woman A",
};

// public/ 配下は /assets/... で参照できる
export const SPEAKER_PORTRAIT: Partial<Record<Speaker, string>> = {
  "てべ猫": "/assets/storyavatars/tebeneko_fix.webp",
  "てべ猫1": "/assets/storyavatars/tebeneko_fix.webp",
  "王": "/assets/storyavatars/king.webp",
  "王1": "/assets/storyavatars/king1.webp",
  "王2": "/assets/storyavatars/king2.webp",
  "先輩": "/assets/storyavatars/senpai.webp",
  "兵士A": "/assets/storyavatars/soldierA.webp",
  "元兵士１": "/assets/storyavatars/ex-soldier1_fix.webp",
  "元兵士２": "/assets/storyavatars/ex-soldier2.webp",
  "元傭兵１": "/assets/storyavatars/FORMER_MERCENARY_1.webp",
  "女A": "/assets/storyavatars/女A.webp",
  "元兵士３": "/assets/storyavatars/FORMER_SOLDIER_3.png",
  "元僧侶": "/assets/storyavatars/FORMER_PRIEST_fix.webp",
  "元盗賊": "/assets/storyavatars/FORMER_BANDIT.webp",
  "子供": "/assets/storyavatars/子供.webp",
  "鍛冶師": "/assets/storyavatars/鍛冶師.webp",
  "橋のモンスター": "/assets/storyavatars/BRIDGE_MONSTER.webp",
  "ワーム": "/assets/storyavatars/WORM.webp",
  "商人": "/assets/storyavatars/商人.webp",
  "元砂漠の賞金稼ぎ": "/assets/storyavatars/FORMER_DESERT_BOUNTY_HUNTER.webp",
  "元砂漠の民": "/assets/storyavatars/FORMER_DESERT_TRIBESMAN.webp",
  "水夫": "/assets/storyavatars/水夫.webp",
  "元海賊": "/assets/storyavatars/FORMER_PIRATE.webp",
  "元砂漠の冒険者": "/assets/storyavatars/FORMER_DESERT_ADVENTURER.webp",
  "元修行僧1": "/assets/storyavatars/FORMER_MONK_1.webp",
  "元修行僧2": "/assets/storyavatars/FORMER_MONK_2.png",
  "老師": "/assets/storyavatars/ROSHI.webp",
  "元熱帯兵": "/assets/storyavatars/FORMER_TROPICAL_SOLDIER.webp",
  "怪鳥+山賊": "/assets/storyavatars/怪鳥+山賊.png",
  "怪鳥": "/assets/storyavatars/怪鳥.webp",
  "元熱帯山賊2": "/assets/storyavatars/FORMER_TROPICAL_BANDIT_2.webp",
  "冒険者A": "/assets/storyavatars/冒険者A.webp",
  "冒険者A右": "/assets/storyavatars/冒険者A右.webp",
  "冒険者B": "/assets/storyavatars/冒険者B.webp",
  "元冒険者３": "/assets/storyavatars/FORMER_ADVENTURER_3.webp",
  "元冒険者４": "/assets/storyavatars/FORMER_ADVENTURER_4.webp",
  "元勇者": "/assets/storyavatars/FORMER_HERO.webp",
  "執事のモンスター": "/assets/storyavatars/FORMER_BUTLER.webp",
  "メイドのモンスター": "/assets/storyavatars/FORMER_MAID.webp",
  "魔王": "/assets/storyavatars/MAOU.webp",
  "元王": "/assets/storyavatars/FORMER_KING.webp",
  "てべ猫右": "/assets/storyavatars/tebenekoRt.webp",
  "兵士B": "/assets/storyavatars/soldierB.webp",
  "兵士C": "/assets/storyavatars/soldierC.webp",
  "盗賊": "/assets/storyavatars/BANDIT.webp",
  "勇者": "/assets/storyavatars/HERO.webp",
  "3匹のモンスター": "/assets/storyavatars/3匹のモンスター.webp",
  "賞金稼ぎA": "/assets/storyavatars/賞金稼ぎA.webp",
  "海賊": "/assets/storyavatars/PIRATE.webp",
  "冒険者C": "/assets/storyavatars/冒険者C.webp",
  "冒険者D": "/assets/storyavatars/冒険者D.webp",
  "モンスター（元冒険者１）": "/assets/storyavatars/EX_ADVENTURER_2.webp",
  "モンスター（元冒険者２）": "/assets/storyavatars/EX_ADVENTURER_1.webp",
  "執事": "/assets/storyavatars/執事.webp",
  "メイド": "/assets/storyavatars/メイド.webp",
  "精霊": "/assets/storyavatars/CARD_SPIRIT.webp",
  "イッチ": "/assets/storyavatars/me_doctor.webp",
  "先輩1": "/assets/storyavatars/図1.webp",
  "子供花": "/assets/storyavatars/子供花.webp",
  "女A左": "/assets/storyavatars/女A左.webp",
  "てべ猫喜び": "/assets/storyavatars/てべ猫喜び.webp",
  "てべ猫呆れ2": "/assets/storyavatars/てべ猫呆れ2.webp",
  "てべ猫喜び2": "/assets/storyavatars/てべ猫喜び2.webp",
  "てべ猫嫌味": "/assets/storyavatars/てべ猫嫌味.webp",
  "てべ猫驚き": "/assets/storyavatars/てべ猫驚き.webp",
  "てべ猫泣き": "/assets/storyavatars/てべ猫泣き.webp",
  "てべ猫残念": "/assets/storyavatars/てべ猫残念.webp",
  "てべ猫怒り": "/assets/storyavatars/てべ猫怒り.webp",
  "てべ猫慌て": "/assets/storyavatars/てべ猫慌て.webp",
  "てべ猫遠い目": "/assets/storyavatars/てべ猫遠い目.webp",
  "てべ猫呆れ": "/assets/storyavatars/てべ猫呆れ.webp",
  "てべ猫呆れ3": "/assets/storyavatars/てべ猫呆れ3.webp",
  "てべ猫泣き2": "/assets/storyavatars/てべ猫泣き2.webp",
  "水夫右": "/assets/storyavatars/水夫右.webp",
  "勇者＋モンスター３匹": "/assets/storyavatars/勇者＋モンスター３匹.webp",
};

export const SPEAKER_LABEL = SPEAKER_LABEL_JA;

export function getSpeakerLabel(s?: Speaker, lang: Lang = "ja"): string {
  if (!s) return "";
  const table = lang === "en" ? SPEAKER_LABEL_EN : SPEAKER_LABEL_JA;
  return table[s] ?? String(s);
}

// ★追加：候補を複数返す（webp優先、png保険）
export function getPortraitCandidates(s?: Speaker): string[] {
  if (!s) return [];
  const raw = SPEAKER_PORTRAIT[s];
  if (!raw) return [];

  // withBase は「/があってもなくてもOK」前提（あなたのassets.ts準拠）
  const base = withBase(raw);

  const out: string[] = [];

  // まず raw のまま
  out.push(base);

  // 拡張子入れ替え候補
  if (/\.png(\?.*)?$/i.test(base)) {
    out.unshift(base.replace(/\.png(\?.*)?$/i, ".webp$1")); // webp優先で先頭
  } else if (/\.webp(\?.*)?$/i.test(base)) {
    out.push(base.replace(/\.webp(\?.*)?$/i, ".png$1")); // png保険
  } else {
    // 拡張子なし等の事故に備えて保険（任意）
    out.push(base + ".webp");
    out.push(base + ".png");
  }

  // 重複除去
  return Array.from(new Set(out));
}

// 既存互換：最初の候補を返す
export function getPortrait(s?: Speaker): string | null {
  const arr = getPortraitCandidates(s);
  return arr[0] ?? null;
}