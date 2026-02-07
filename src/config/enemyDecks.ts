// src/config/enemyDecks.ts
export type EnemyDeckDef = {
  name: string;
  ids: string[]; // 必ず40枚（重要）
};

export const ENEMY_DECKS: Record<string, EnemyDeckDef> = {
  // チュートリアル用（例：適当に調整してOK）
  TUTORIAL_SCARECROW: {
    name: "Scarecrow Tutorial",
    ids: [
      "SPN","SPN","SPN",
      "HINF","HINF","HINF",
      "SAUR","SAUR","SAUR",
      "ECOLI","ECOLI","ECOLI",
      "CPERF","CPERF","CPERF",
      "STREP","STREP","STREP",
      "PAE","PAE","PAE",
      "CAND","CAND","CAND",
      "AMP","CTRX",
      "SEV_ABSCESS","SEV_ABSCESS","SEV_ABSCESS",
      "immunodeficiency",
      "SEV_BACTEREMIA_SIMPLE",
      "STATE_MIX","STATE_MIX","STATE_MIX",
      "ASSIST_HAND_WASHING","ASSIST_HAND_WASHING","ASSIST_HAND_WASHING",
      "ASSIST_NEEDLE_STICK","ASSIST_NEEDLE_STICK","ASSIST_NEEDLE_STICK",
    ],
  },
  FORMER_SOLDIER_1: {
    name: "FORMER_SOLDIER_1",
    ids: [
      "SPN","SPN","SPN",
      "HINF","HINF","HINF",
      "SAUR","SAUR","SAUR",
      "ECOLI","ECOLI","ECOLI",
      "KLEB","KLEB","KLEB",
      "STREP","STREP","STREP",
      "CAND","CAND","CAND",
      "ENTERO","ENTERO","ENTERO",
      "SERR","SERR","SERR",
      "PROT","PROT","PROT",
      "AMP","CTRX","LVFX",
      "SEV_ABSCESS","SEV_ABSCESS","SEV_PROSTATITIS",
      "SEV_BACTEREMIA_SIMPLE",
      "STATE_MIX",
      "ASSIST_NEEDLE_STICK","ASSIST_PROLONGED_HOSP",
    ],
  },
    FORMER_SOLDIER_2: {
    name: "ORMER_SOLDIER_2",
    ids: [
      "BFRAG","BFRAG","BFRAG",
      "SAUR","SAUR","SAUR",
      "ECOLI","ECOLI","ECOLI",
      "KLEB","KLEB","KLEB",
      "MYCO","MYCO","MYCO",
      "CAND","CAND","CAND",
      "ENTERO","ENTERO","ENTERO",
      "SERR","SERR","SERR",
      "PROT","PROT","PROT",
      "FLU","LIST","LIST","LIST",
      "AMP","CTRX","LVFX",
      "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
      "SEV_BACTEREMIA_SIMPLE",
      "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    ],
    },
    FORMER_MERCENARY_1: {
    name: "FORMER_MERCENARY_1",
    ids: [
      "BFRAG","BFRAG","BFRAG",
      "SAUR","SAUR","SAUR",
      "ECOLI","ECOLI","ECOLI",
      "KLEB","KLEB","KLEB",
      "MYCO","MYCO","MYCO",
      "CAND","CAND","CAND",
      "ENTERO","ENTERO","ENTERO",
      "SERR","SERR","SERR",
      "PROT","PROT","PROT",
      "FLU","LIST","LIST","LIST",
      "AMP","CTRX","LVFX",
      "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
      "SEV_BACTEREMIA_SIMPLE",
      "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    ],
    },
    FORMER_SOLDIER_3: {
    name: "ORMER_SOLDIER_3",// 削除
    ids: [
      "BFRAG","BFRAG","BFRAG",
      "SAUR","SAUR","SAUR",
      "ECOLI","ECOLI","ECOLI",
      "KLEB","KLEB","KLEB",
      "MYCO","MYCO","MYCO",
      "CAND","CAND","CAND",
      "ENTERO","ENTERO","ENTERO",
      "SERR","SERR","SERR",
      "PROT","PROT","PROT",
      "FLU","LIST","LIST","LIST",
      "AMP","CTRX","LVFX",
      "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
      "SEV_BACTEREMIA_SIMPLE",
      "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    ],
  },
  FORMER_PRIEST: {
  name: "FORMER_PRIEST",
  ids: [
    // 既存の FORMER_SOLDIER_3 を流用して 40枚に（まず動かす）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_BANDIT: {
  name: "FORMER_BANDIT",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_WARRIOR: {
  name: "FORMER_WARRIOR",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_SOLDIER_4: {
  name: "FORMER_SOLDIER_4",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_MAGE: {
  name: "FORMER_MAGE",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
BRIDGE_MONSTER: {
  name: "BRIDGE_MONSTER",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
WORM: {
  name: "WORM",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_DESERT_BOUNTY_HUNTER: {
  name: "FORMER_DESERT_BOUNTY_HUNTER",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_DESERT_TRIBESMAN: {
  name: "FORMER_DESERT_TRIBESMAN",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_PIRATE: {
  name: "FORMER_PIRATE",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_DESERT_ADVENTURER: {
  name: "FORMER_DESERT_ADVENTURER",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_MONK_1: {
  name: "FORMER_MONK_1",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_MONK_2: {
  name: "FORMER_MONK_2",// 削除
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
ROSHI: {
  name: "ROSHI",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_TROPICAL_SOLDIER: {
  name: "FORMER_TROPICAL_SOLDIER",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_TROPICAL_BANDIT_1: {
  name: "FORMER_TROPICAL_BANDIT_1",// 削除
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_TROPICAL_BANDIT_2: {
  name: "FORMER_TROPICAL_BANDIT_2",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_ADVENTURER_3: {
  name: "FORMER_ADVENTURER_3",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_ADVENTURER_4: {
  name: "FORMER_ADVENTURER_4",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_HERO: {
  name: "FORMER_HERO",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_BUTLER: {
  name: "FORMER_BUTLER",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_MAID: {
  name: "FORMER_MAID",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_KING: {
  name: "FORMER_KING",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
MAOU: {
  name: "MAOU",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
soldierB: {
  name: "soldierB",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
soldierC: {
  name: "soldierC",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
BRIDGE: {
  name: "BRIDGE",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
BANDIT: {
  name: "BANDIT",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
HERO: {
  name: "HERO",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
BOUNTY_HUNTERS: {
  name: "BOUNTY_HUNTERS",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
EX_ADVENTURER_2: {
  name: "EX_ADVENTURER_2",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
EX_ADVENTURER_1: {
  name: "EX_ADVENTURER_1",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
FORMER_KING2: {
  name: "FORMER_KING2",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
CARD_SPIRIT: {
  name: "CARD_SPIRIT",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},
tebeneko: {
  name: "tebeneko",
  ids: [
    // これも一旦流用（後で差別化）
    "BFRAG","BFRAG","BFRAG",
    "SAUR","SAUR","SAUR",
    "ECOLI","ECOLI","ECOLI",
    "KLEB","KLEB","KLEB",
    "MYCO","MYCO","MYCO",
    "CAND","CAND","CAND",
    "ENTERO","ENTERO","ENTERO",
    "SERR","SERR","SERR",
    "PROT","PROT","PROT",
    "FLU","LIST","LIST","LIST",
    "AMP","CTRX",
    "SEV_ABSCESS","SEV_ABSCESS","SEV_ESBL",
    "SEV_BACTEREMIA_SIMPLE",
    "VACCINE_SPN","ASSIST_PROLONGED_HOSP",
    "ASSIST_HAND_WASHING", // ← 40枚目
  ],
},

};

// 取得関数：無ければ null
export function getEnemyDeck(enemyId: string | undefined | null): EnemyDeckDef | null {
  if (!enemyId) return null;
  return ENEMY_DECKS[enemyId] ?? null;
}
