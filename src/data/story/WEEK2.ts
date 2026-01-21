// src/data/story/WEEK2.ts
import type { StoryGraph } from "../../logic/story/storyTypes";

const WEEK2: StoryGraph = {
  id: "WEEK2",
  start: "w2_quote_001",
  nodes: {
    // =========================
    // 黒画面・引用（文字のみ）
    // =========================
    w2_quote_001: {
      id: "w2_quote_001",
      kind: "LINE",
      convo: "quote",
      speaker: "ナレーション",
      text:
        "『Fighting infectious diseases is a never-ending struggle between humanity and microbes.』\n" +
        "　　　　　感染症は人類と微生物の終わりなき闘争である\n" +
        "　　　　　　　　　　　　　　　　　　　　　　　　　　パウル・エールリッヒ",
      ui: { bg: "BLACK" },
      effects: [
        { type: "STOP_BGM" },
        { type: "PLAY_SE", key: "SE36_WIND" }, // 風
        { type: "FADE_IN", ms: 1000 },
        // 3秒後フェードアウト＆次へ：UI側で自動NEXTしてもOK
      ],
    },
    "w2_quote_001:GOTO": { id: "w2_quote_001:GOTO", kind: "GOTO", goto: "w2_quote_fadeout_001" },

    w2_quote_fadeout_001: {
      id: "w2_quote_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 1000 }],
      goto: "w2_hosp_ext_001",
    },

    // =========================
    // 病院外観
    // =========================
    w2_hosp_ext_001: {
      id: "w2_hosp_ext_001",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "―とある総合病院―",
      ui: { bg: "HOSP_EXT" },
      effects: [
        { type: "PLAY_BGM", key: "BGM01" },
        { type: "FADE_IN", ms: 1000 },
      ],
    },
    "w2_hosp_ext_001:GOTO": { id: "w2_hosp_ext_001:GOTO", kind: "GOTO", goto: "w2_hosp_ext_fadeout_001" },

    w2_hosp_ext_fadeout_001: {
      id: "w2_hosp_ext_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 2000 }],
      goto: "w2_nurse_001",
    },

    // =========================
    // ナースステーション
    // =========================
    w2_nurse_001: {
      id: "w2_nurse_001",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text:
        "やばいなー。学会の抄録、明日までだったの忘れてた\n" +
        "病棟の仕事も終わってないし……",
      ui: { bg: "NURSE" },
      effects: [{ type: "FADE_IN", ms: 1000 }],
    },
    "w2_nurse_001:GOTO": { id: "w2_nurse_001:GOTO", kind: "GOTO", goto: "w2_nurse_0015" },

    w2_nurse_0015: {
  id: "w2_nurse_0015",
  kind: "LINE",
  convo: "glitch",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "PROGRAMMING_SCREEN", glitch: true } as any,
  effects: [{ type: "STOP_BGM" }, { type: "PLAY_SE", key: "SE37_MACHINE" }],
},
"w2_nurse_0015:GOTO": { id: "w2_nurse_0015:GOTO", kind: "GOTO", goto: "w2_nurse_002" },

    w2_nurse_002: {
      id: "w2_nurse_002",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "(なんだ、今の……？)",
      ui: { bg: "NURSE"},
      effects: [
        { type: "PLAY_BGM", key: "BGM01" },
        { type: "PLAY_SE", key: "SE32_HOSP_FRONT" }, 
        { type: "FADE_IN", ms: 500 },
      ],
    },
    "w2_nurse_002:GOTO": { id: "w2_nurse_002:GOTO", kind: "GOTO", goto: "w2_nurse_0025" },

    w2_nurse_0025: {
      id: "w2_nurse_0025",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「{playerName}先生」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
      effects: [{ type: "PLAY_SE", key: "SE24_RUSTLE" }], // あなたのSE㉔
    },
    "w2_nurse_0025:GOTO": { id: "w2_nurse_0025:GOTO", kind: "GOTO", goto: "w2_nurse_003" },

    w2_nurse_003: {
      id: "w2_nurse_003",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "あ、お疲れ様です",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_003:GOTO": { id: "w2_nurse_003:GOTO", kind: "GOTO", goto: "w2_nurse_004" },

    w2_nurse_004: {
      id: "w2_nurse_004",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「入院入ったんでしょ。もう指示って入れた？」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_004:GOTO": { id: "w2_nurse_004:GOTO", kind: "GOTO", goto: "w2_nurse_005" },

    w2_nurse_005: {
      id: "w2_nurse_005",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "えーと、すいません、まだです",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_005:GOTO": { id: "w2_nurse_005:GOTO", kind: "GOTO", goto: "w2_nurse_011" },

    w2_nurse_011: {
      id: "w2_nurse_011",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text:
        "「中心静脈カテーテルも入れるって言ってたよね？\n" +
        "あ、それと、今日のカンファだけど、症例のプレゼン大丈夫そう？」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_011:GOTO": { id: "w2_nurse_011:GOTO", kind: "GOTO", goto: "w2_nurse_012" },

    w2_nurse_012: {
      id: "w2_nurse_012",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません……これからです",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_012:GOTO": { id: "w2_nurse_012:GOTO", kind: "GOTO", goto: "w2_nurse_013" },

    w2_nurse_013: {
      id: "w2_nurse_013",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text:
        "「おっけ。じゃあ私が入院指示やるから、処置やってきて。\n" +
        "その後、カンファの準備一緒にやろ」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_013:GOTO": { id: "w2_nurse_013:GOTO", kind: "GOTO", goto: "w2_nurse_014" },

    w2_nurse_014: {
      id: "w2_nurse_014",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_014:GOTO": { id: "w2_nurse_014:GOTO", kind: "GOTO", goto: "w2_nurse_015" },

    w2_nurse_015: {
      id: "w2_nurse_015",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「ほらほら、暗い顔しない！\nほら、協力してやっちゃおう」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_015:GOTO": { id: "w2_nurse_015:GOTO", kind: "GOTO", goto: "w2_nurse_018" },

    w2_nurse_018: {
      id: "w2_nurse_018",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 },
    },
    "w2_nurse_018:GOTO": { id: "w2_nurse_018:GOTO", kind: "GOTO", goto: "w2_nurse_fadeout_001" },

    w2_nurse_fadeout_001: {
      id: "w2_nurse_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 2000 }],
      goto: "w2_corridor_001",
    },

    // =========================
    // 廊下（独白→てべ猫出現→追いかける）
    // =========================
    w2_corridor_001: {
      id: "w2_corridor_001",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "",
      ui: { bg: "CORRIDOR" },
      effects: [
        { type: "FADE_IN", ms: 800 },
        { type: "PLAY_SE", key: "SE01_FOOTSTEP" },
      ],
    },
    "w2_corridor_001:GOTO": { id: "w2_corridor_001:GOTO", kind: "GOTO", goto: "w2_corridor_002" },

    w2_corridor_002: {
      id: "w2_corridor_002",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "やっとカンファ終わった。カルテ庫で学会の準備しなきゃ",
      ui: { bg: "CORRIDOR" },
    },
    "w2_corridor_002:GOTO": { id: "w2_corridor_002:GOTO", kind: "GOTO", goto: "w2_corridor_003" },

    w2_corridor_003: {
      id: "w2_corridor_003",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text:
     "あーもう全然仕事うまくいかないな。また先輩に迷惑かけちゃったし。\nこのままやってて、一人前のドクターになれるのかなぁ",
      ui: { bg: "CORRIDOR" },
    },
    "w2_corridor_003:GOTO": { id: "w2_corridor_003:GOTO", kind: "GOTO", goto: "w2_corridor_004" },

    w2_corridor_004: {
      id: "w2_corridor_004",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "もういっそ別の世界に行けたらなぁ……なんてね",
      ui: { bg: "CORRIDOR" },
    },
    "w2_corridor_004:GOTO": { id: "w2_corridor_004:GOTO", kind: "GOTO", goto: "w2_corridor_005" },

    w2_corridor_005: {
      id: "w2_corridor_005",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "",
      ui: { bg: "CORRIDOR" },
    },
    "w2_corridor_005:GOTO": { id: "w2_corridor_005:GOTO", kind: "GOTO", goto: "w2_corridor_006" },

    w2_corridor_006: {
      id: "w2_corridor_006",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "あれ？ カルテ庫ってどこだっけ？",
      ui: { bg: "CORRIDOR" },
    },
    "w2_corridor_006:GOTO": { id: "w2_corridor_006:GOTO", kind: "GOTO", goto: "w2_corridor_007" },

    w2_corridor_007: {
      id: "w2_corridor_007",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: {
        bg: "CORRIDOR",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
      },
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }], // あなたのSE㊱
    },
    "w2_corridor_007:GOTO": { id: "w2_corridor_007:GOTO", kind: "GOTO", goto: "w2_corridor_008" },

    w2_corridor_008: {
      id: "w2_corridor_008",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "ネコ？どっから入ってきたんだ？",
      ui: {
        bg: "CORRIDOR",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
      },
    },
    "w2_corridor_008:GOTO": { id: "w2_corridor_008:GOTO", kind: "GOTO", goto: "w2_corridor_0085" },

    w2_corridor_0085: {
      id: "w2_corridor_0085",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（あれ？ 前にも同じようなことがあったような……）",
      ui: {
        bg: "CORRIDOR",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
      },
    },
    "w2_corridor_0085:GOTO": { id: "w2_corridor_0085:GOTO", kind: "GOTO", goto: "w2_corridor_010" },

    w2_corridor_010: {
      id: "w2_corridor_010",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: { bg: "CORRIDOR" },
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }],
    },
    "w2_corridor_010:GOTO": { id: "w2_corridor_010:GOTO", kind: "GOTO", goto: "w2_corridor_011" },

    w2_corridor_011: {
      id: "w2_corridor_011",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "あ、ちょっと待って！",
      ui: { bg: "CORRIDOR" },
      effects: [{ type: "PLAY_SE", key: "SE01_FOOTSTEP" }],
    },
    "w2_corridor_011:GOTO": { id: "w2_corridor_011:GOTO", kind: "GOTO", goto: "w2_ritual_001" },

    // =========================
    // 儀式の間
    // =========================
    w2_ritual_001: {
      id: "w2_ritual_001",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "おーい、ネコ。どこ行った？",
      ui: { bg: "RITUAL" },
      effects: [
        { type: "PLAY_BGM", key: "BGM02" },
        { type: "PLAY_SE", key: "SE02_DOOR" },
        { type: "FADE_IN", ms: 200 },
      ],
    },
    "w2_ritual_001:GOTO": { id: "w2_ritual_001:GOTO", kind: "GOTO", goto: "w2_ritual_002" },

    w2_ritual_002: {
      id: "w2_ritual_002",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "あれ、なんだ、ここ？ 変なとこ来ちゃったな",
      ui: { bg: "RITUAL" },
    },
    "w2_ritual_002:GOTO": { id: "w2_ritual_002:GOTO", kind: "GOTO", goto: "w2_ritual_003" },

    w2_ritual_003: {
      id: "w2_ritual_003",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "うちの病院にこんな部屋あったか……？",
      ui: { bg: "RITUAL" },
    },
    "w2_ritual_003:GOTO": { id: "w2_ritual_003:GOTO", kind: "GOTO", goto: "w2_ritual_004" },

    w2_ritual_004: {
      id: "w2_ritual_004",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: {
        bg: "RITUAL",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
      },
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }],
    },
    "w2_ritual_004:GOTO": { id: "w2_ritual_004:GOTO", kind: "GOTO", goto: "w2_ritual_005" },

    w2_ritual_005: {
      id: "w2_ritual_005",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "いたいた。院内に入ってきたらダメだぞ",
      ui: {
        bg: "RITUAL",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
      },
    },
    "w2_ritual_005:GOTO": { id: "w2_ritual_005:GOTO", kind: "GOTO", goto: "w2_ritual_flash_001" },

    w2_ritual_flash_001: {
      id: "w2_ritual_flash_001",
      kind: "EFFECT",
      ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
      effects: [
        { type: "PLAY_SE", key: "SE03_SUCTION" },
        { type: "FADE_IN", ms: 80 },
        { type: "WAIT", ms: 200 },
      ],
      goto: "w2_ritual_006",
    },

    w2_ritual_006: {
      id: "w2_ritual_006",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
      text: "え？ なんだ！？ うわっ！！ 吸い込まれる！",
    },
    "w2_ritual_006:GOTO": { id: "w2_ritual_006:GOTO", kind: "GOTO", goto: "w2_ritual_glitch_001" },

    w2_ritual_glitch_001: {
      kind: "EFFECT",
      id: "w2_ritual_glitch_001",
      ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
      effects: [
        { type: "TWIST", ms: 2000 },
        { type: "GLITCH", ms: 2000 },
        { type: "PLAY_SE", key: "SE40_HAND" },
        { type: "WAIT", ms: 2000 },
        { type: "FADE_OUT", ms: 800 },
        { type: "STOP_SE" },
      ],
      goto: "w2_opening_001",
    },

    // =========================
    // オープニング
    // =========================
    w2_opening_001: {
      id: "w2_opening_001",
      kind: "EFFECT",
      ui: { bg: "OPENING" },
      effects: [
        { type: "PLAY_BGM", key: "BGMOP" },
        { type: "FADE_IN", ms: 1500 }, // ★背景フェードイン
        { type: "WAIT", ms: 1500 },
      ],
      goto: "w2_opening_title",
    },

    w2_opening_title: {
      id: "w2_opening_title",
      kind: "LINE",
      convo: "opening_title", // ★これが目印
      speaker: "ナレーション",
      text: "", // ★本文は空でOK（タイトルはUIで出す）
      ui: {
        bg: "OPENING",
        // ★ タイトル画像（貼り付け用）
        titleImage: "/assets/ui/title/opening_title.png",
        // ★ 表示調整（任意）
        titleWidthPct: 78, // 画面幅に対する割合
        titleY: -20, // 上下オフセット(px)
        titleFadeInMs: 3000, // フェードイン
        titleTapFadeOutMs: 1000, // タップ時フェードアウト
      },
    },
    "w2_opening_title:GOTO": { id: "w2_opening_title:GOTO", kind: "GOTO", goto: "w2_to_throne_001" },

    // =========================
    // 王の間へ遷移（BGM切替含む）
    // =========================
    w2_to_throne_001: {
      id: "w2_to_throne_001",
      kind: "EFFECT",
      effects: [
        { type: "PLAY_BGM", key: "BGM03" },
        { type: "FADE_IN", ms: 2000 },
      ],
      goto: "w2_throne_001",
    },

    // =========================
    // 王の間
    // 左：てべ猫／右：王（あなたの指定通り）
    // =========================
    w2_throne_001: {
      id: "w2_throne_001",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「おお！ やったぞ、てべ猫！ 成功だ！」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_001:GOTO": { id: "w2_throne_001:GOTO", kind: "GOTO", goto: "w2_throne_002" },

    w2_throne_002: {
      id: "w2_throne_002",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "え……！？",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_002:GOTO": { id: "w2_throne_002:GOTO", kind: "GOTO", goto: "w2_throne_003" },

    w2_throne_003: {
      id: "w2_throne_003",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "何？ どこだ、ここ？",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_003:GOTO": { id: "w2_throne_003:GOTO", kind: "GOTO", goto: "w2_throne_005" },

    w2_throne_005: {
      id: "w2_throne_005",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「よかったよかった。ここまでは上手くいってるね」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_005:GOTO": { id: "w2_throne_005:GOTO", kind: "GOTO", goto: "w2_throne_006" },

    w2_throne_006: {
      id: "w2_throne_006",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "ネコがしゃべってる！？",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_006:GOTO": { id: "w2_throne_006:GOTO", kind: "GOTO", goto: "w2_throne_007" },

    w2_throne_007: {
      id: "w2_throne_007",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「ボクはてべ猫だよ。そして、ここはレギュレア王国」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_007:GOTO": { id: "w2_throne_007:GOTO", kind: "GOTO", goto: "w2_throne_008" },

    w2_throne_008: {
      id: "w2_throne_008",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「君は、魔王を倒す勇者として召喚されたんだ」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_008:GOTO": { id: "w2_throne_008:GOTO", kind: "GOTO", goto: "w2_throne_009" },

    w2_throne_009: {
      id: "w2_throne_009",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "召喚？ 別世界ってこと？",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_009:GOTO": { id: "w2_throne_009:GOTO", kind: "GOTO", goto: "w2_throne_010" },

    w2_throne_010: {
      id: "w2_throne_010",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「そうだよ、勇者イッチ。異世界転生ってやつだね」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_010:GOTO": { id: "w2_throne_010:GOTO", kind: "GOTO", goto: "w2_throne_014" },

    w2_throne_014: {
      id: "w2_throne_014",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text:
        "「私はこの国、レギュレア王国の王である。\n" +
        "勇者よ、我が召喚の儀に応えてくれたこと深く感謝する」",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_014:GOTO": { id: "w2_throne_014:GOTO", kind: "GOTO", goto: "w2_throne_015" },

    w2_throne_015: {
      id: "w2_throne_015",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "別に応えてないけど……",
      ui: {
        bg: "THRONE",
        left: "てべ猫",
        centerLeft: 0.1,
        leftScale: 1.05,
        leftY: -250,
        leftWidthPct: 40,
        right: "王",
        centerRight: 0,
        rightScale: 1,
        rightY: -60,
        rightWidthPct: 45,
      },
    },
    "w2_throne_015:GOTO": { id: "w2_throne_015:GOTO", kind: "GOTO", goto: "w2_throne_016" },

    w2_throne_016: {
      id: "w2_throne_016",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「今この国は魔王の侵略により滅びの道をたどっている。近年、急激にモンスターが増えており、我々だけの力では防ぎきれんとこまで来てしまった」",
      ui: { bg: "THRONE", right: "王1", centerRight: 1 },
    },
    "w2_throne_016:GOTO": { id: "w2_throne_016:GOTO", kind: "GOTO", goto: "w2_throne_017" },

    w2_throne_017: {
      id: "w2_throne_017",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「これ以上モンスターの侵略を許せば、世界の均衡が壊れてしまう。\n" +
        "おそらく魔王を倒す旅は長く険しい道になるだろう」",
      ui: { bg: "THRONE", right: "王1", centerRight: 1 },
    },
    "w2_throne_017:GOTO": { id: "w2_throne_017:GOTO", kind: "GOTO", goto: "w2_throne_018" },

    w2_throne_018: {
      id: "w2_throne_018",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「よろしく頼むぞ、イッチ」",
      ui: { bg: "THRONE", right: "王1", centerRight: 1 },
    },
    "w2_throne_018:GOTO": { id: "w2_throne_018:GOTO", kind: "GOTO", goto: "w2_throne_021_choice" },

    w2_throne_021_choice: {
      id: "w2_throne_021_choice",
      kind: "CHOICE",
      convo: "throne",
      prompt: "――どうする？",
      options: [
        { label: "はい", goto: "w1_after_b1_0060", gotoStoryId: "WEEK1"  }, 
        { label: "いいえ", goto: "w2_throne_022" },           // ★本流
      ],
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},

// =========================
// WEEK2：玉座の間（分岐の続き）
// =========================

w2_throne_022: {
  id: "w2_throne_022",
  kind: "LINE",
  convo: "throne",
  speaker: "てべ猫",
  text: "「え？ イッチ？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_022:GOTO": { id: "w2_throne_022:GOTO", kind: "GOTO", goto: "w2_throne_023" },

w2_throne_023: {
  id: "w2_throne_023",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text:
    "「なに？ 聞き違いか。まさか勇者が行きたくないと言う訳が……」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_023:GOTO": { id: "w2_throne_023:GOTO", kind: "GOTO", goto: "w2_throne_0235" },

w2_throne_0235: {
  id: "w2_throne_0235",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text:
    "「もう一度聞くぞ。勇者として魔王討伐へ旅立つな？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_0235:GOTO": { id: "w2_throne_0235:GOTO", kind: "GOTO", goto: "w2_throne_024" },

w2_throne_024: {
  id: "w2_throne_024",
  kind: "LINE",
  convo: "throne",
  speaker: "ナレーション",
  text: "いや、モンスターとか普通に無理",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_024:GOTO": { id: "w2_throne_024:GOTO", kind: "GOTO", goto: "w2_throne_025" },

w2_throne_025: {
  id: "w2_throne_025",
  kind: "LINE",
  convo: "throne",
  speaker: "てべ猫",
  text: "「え？ え？ これ、どうなってんの！？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_025:GOTO": { id: "w2_throne_025:GOTO", kind: "GOTO", goto: "w2_throne_026" },

w2_throne_026: {
  id: "w2_throne_026",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text:
    "「貴様……！ もしや、勇者の偽物だな！？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_026:GOTO": { id: "w2_throne_026:GOTO", kind: "GOTO", goto: "w2_throne_0265" },

w2_throne_0265: {
  id: "w2_throne_0265",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text:
    "「おい、てべ猫。もう一度儀式だ！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_0265:GOTO": { id: "w2_throne_0265:GOTO", kind: "GOTO", goto: "w2_throne_027" },

w2_throne_027: {
  id: "w2_throne_027",
  kind: "LINE",
  convo: "throne",
  speaker: "てべ猫",
  text:
    "「勇者がいるのに、次の儀式なんてできないよ？\n勇者が二人いたら世界がバグっちゃうって！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_027:GOTO": { id: "w2_throne_027:GOTO", kind: "GOTO", goto: "w2_throne_028" },

w2_throne_028: {
  id: "w2_throne_028",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text: "「なに？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_028:GOTO": { id: "w2_throne_028:GOTO", kind: "GOTO", goto: "w2_throne_0285" },

w2_throne_0285: {
  id: "w2_throne_0285",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text: "「ぐぅ……では、偽物の勇者を倒せば良いのだな？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_0285:GOTO": { id: "w2_throne_0285:GOTO", kind: "GOTO", goto: "w2_throne_029" },

w2_throne_029: {
  id: "w2_throne_029",
  kind: "LINE",
  convo: "throne",
  speaker: "ナレーション",
  text: "ちょっと、そんな一方的に！",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_029:GOTO": { id: "w2_throne_029:GOTO", kind: "GOTO", goto: "w2_throne_030" },

w2_throne_030: {
  id: "w2_throne_030",
  kind: "LINE",
  convo: "throne",
  speaker: "てべ猫",
  text: "「ちょ、ちょっと待ってよ。こんなこと初めてで分からないよ！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_030:GOTO": { id: "w2_throne_030:GOTO", kind: "GOTO", goto: "w2_throne_031" },

w2_throne_031: {
  id: "w2_throne_031",
  kind: "LINE",
  convo: "throne",
  speaker: "王",
  text: "「仕方あるまい。この世界には勇者が必要なのだ！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_throne_031:GOTO": { id: "w2_throne_031:GOTO", kind: "GOTO", goto: "w2_prebattle_001" },

// -------------------------
// 戦闘前：SE⑫（戦闘前）
// ※あなたのテンプレ通り STOP_BGM + SE12
// -------------------------
w2_prebattle_001: {
  id: "w2_prebattle_001",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w2_deckbuild_001",
},

// -------------------------
// デッキ構築
// -------------------------
w2_deckbuild_001: {
  id: "w2_deckbuild_001",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [
    { type: "OPEN_DECK_BUILD" },
  ],
},
"w2_deckbuild_001:GOTO": { id: "w2_deckbuild_001:GOTO", kind: "GOTO", goto: "w2_battle_001" },

// -------------------------
// バトル１（王）
// -------------------------
w2_battle_001: {
  id: "w2_battle_001",
  kind: "BATTLE",
  stageId: 30,
  enemyId: "king", 
  winGoto: "w2_after_b1_001",
  loseGoto: "w2_defeat_001",
  reward: { cards: 3 },
},

// =========================
// 敗北（WEEK2）
// =========================
w2_defeat_001: {
  id: "w2_defeat_001",
  kind: "LINE",
  convo: "defeat_w2_b1",
  speaker: "ナレーション",
  text: "あなたは意識が遠のいた……",
  ui: { bg: "BLACK" },
},
"w2_defeat_001:GOTO": { id: "w2_defeat_001:GOTO", kind: "GOTO", goto: "w2_end_title_001" },
w2_end_title_001: { id: "w2_end_title_001", kind: "END", endTo: "TITLE" },


// -------------------------
// 勝利後：BGM④（指定に合わせる）
// -------------------------
w2_after_b1_001: {
  id: "w2_after_b1_001",
  kind: "EFFECT",
  effects: [{ type: "FADE_IN", ms: 900 }],
  goto: "w2_after_b1_002",
},

w2_after_b1_002: {
  id: "w2_after_b1_002",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "てべ猫",
  text: "「ええーーー！ イッチ！？ 王様！？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王2",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
  effects: [
    { type: "PLAY_BGM", key: "BGM04" }, 
  ],
},
"w2_after_b1_002:GOTO": { id: "w2_after_b1_002:GOTO", kind: "GOTO", goto: "w2_after_b1_003" },

w2_after_b1_003: {
  id: "w2_after_b1_003",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "ナレーション",
  text: "いや、急に襲ってくるから！",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "王2",
    centerRight: 0,
    rightScale: 1,
    rightY: -60,
    rightWidthPct: 45,
  },
},
"w2_after_b1_003:GOTO": { id: "w2_after_b1_003:GOTO", kind: "GOTO", goto: "w2_after_b1_004" },

w2_after_b1_004: {
  id: "w2_after_b1_004",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "兵士A",
  text: "「なんだ、何の音だ！？」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士A",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -90,
    rightWidthPct: 52,
  },
  effects: [
    { type: "PLAY_SE", key: "SE07_DOOR" },
  ],
},
"w2_after_b1_004:GOTO": { id: "w2_after_b1_004:GOTO", kind: "GOTO", goto: "w2_after_b1_005" },

w2_after_b1_005: {
  id: "w2_after_b1_005",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "兵士A",
  text: "「王！！ ……なんてことだ……」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士A",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -90,
    rightWidthPct: 52,
  },
},
"w2_after_b1_005:GOTO": { id: "w2_after_b1_005:GOTO", kind: "GOTO", goto: "w2_after_b1_0055" },

w2_after_b1_0055: {
  id: "w2_after_b1_0055",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "兵士A",
  text: "「貴様ー！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士A",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -90,
    rightWidthPct: 52,
  },
},
"w2_after_b1_0055:GOTO": { id: "w2_after_b1_0055:GOTO", kind: "GOTO", goto: "w2_after_b1_006" },

w2_after_b1_006: {
  id: "w2_after_b1_006",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "ナレーション",
  text: "やっば！",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士A",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -90,
    rightWidthPct: 52,
  },
},
"w2_after_b1_006:GOTO": { id: "w2_after_b1_006:GOTO", kind: "GOTO", goto: "w2_after_b1_007" },

w2_after_b1_007: {
  id: "w2_after_b1_007",
  kind: "LINE",
  convo: "throne_after_b1",
  speaker: "てべ猫",
  text: "「あ、待ってよ、イッチ！」",
  ui: {
    bg: "THRONE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士A",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -90,
    rightWidthPct: 52,
  },
},
"w2_after_b1_007:GOTO": { id: "w2_after_b1_007:GOTO", kind: "GOTO", goto: "w2_after_b1_escape_fx" },

// SE⑩（去る）→ 城下町へ
w2_after_b1_escape_fx: {
  id: "w2_after_b1_escape_fx",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE10_LEAVE" }, 
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_town_001",
},

// =========================
// 城下町：走るSE＋追跡戦（兵士A）
// =========================
w2_town_001: {
  id: "w2_town_001",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE04_RUN" }, // ★走る
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_town_002",
},

w2_town_002: {
  id: "w2_town_002",
  kind: "LINE",
  convo: "town",
  speaker: "兵士B",
  text: "「偽勇者め！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士B",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_town_002:GOTO": { id: "w2_town_002:GOTO", kind: "GOTO", goto: "w2_town_003" },

w2_town_003: {
  id: "w2_town_003",
  kind: "LINE",
  convo: "town",
  speaker: "てべ猫",
  text: "「イッチ、危ない！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士B",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_town_003:GOTO": { id: "w2_town_003:GOTO", kind: "GOTO", goto: "w2_prebattle_002" },

w2_prebattle_002: {
  id: "w2_prebattle_002",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w2_deckbuild_002",
},

w2_deckbuild_002: {
  id: "w2_deckbuild_002",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w2_deckbuild_002:GOTO": { id: "w2_deckbuild_002:GOTO", kind: "GOTO", goto: "w2_battle_002" },

w2_battle_002: {
  id: "w2_battle_002",
  kind: "BATTLE",
  stageId: 31,
  enemyId: "soldierB", 
  winGoto: "w2_after_b2_001",
  loseGoto: "w2_defeat_001",
  reward: { cards: 3 },
},

w2_after_b2_001: {
  id: "w2_after_b2_001",
  kind: "EFFECT",
  effects: [{ type: "PLAY_BGM", key: "BGM04"},{ type: "FADE_IN", ms: 700 }],
  goto: "w2_after_b2_002",
},

w2_after_b2_002: {
  id: "w2_after_b2_002",
  kind: "LINE",
  convo: "after_b2",
  speaker: "てべ猫",
  text: "「もうなんでこうなっちゃうんだよー！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_after_b2_002:GOTO": { id: "w2_after_b2_002:GOTO", kind: "GOTO", goto: "w2_after_b2_003" },

w2_after_b2_003: {
  id: "w2_after_b2_003",
  kind: "LINE",
  convo: "after_b2",
  speaker: "ナレーション",
  text: "「俺も分かんないって！ 魔王討伐行かないって言っただけなのに！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_after_b2_003:GOTO": { id: "w2_after_b2_003:GOTO", kind: "GOTO", goto: "w2_after_b2_004" },

w2_after_b2_004: {
  id: "w2_after_b2_004",
  kind: "LINE",
  convo: "after_b2",
  speaker: "てべ猫",
  text: "「それがダメなんだよ、イッチ！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_after_b2_004:GOTO": { id: "w2_after_b2_004:GOTO", kind: "GOTO", goto: "w2_after_b2_005" },

w2_after_b2_005: {
  id: "w2_after_b2_005",
  kind: "LINE",
  convo: "after_b2",
  speaker: "ナレーション",
  text: "「とりあえず脱出するぞ！」",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [
    { type: "PLAY_SE", key: "SE10_LEAVE" },
  ],
},
"w2_after_b2_005:GOTO": { id: "w2_after_b2_005:GOTO", kind: "GOTO", goto: "w2_after_b2_escape_fx" },

w2_after_b2_escape_fx: {
  id: "w2_after_b2_escape_fx",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w2_outside_001",
},

// =========================
// 城の外（兵士B）→ バトル３
// =========================
w2_outside_001: {
  id: "w2_outside_001",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE04_RUN" },
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_outside_002",
},

w2_outside_002: {
  id: "w2_outside_002",
  kind: "LINE",
  convo: "outside",
  speaker: "てべ猫",
  text: "てべ猫「イッチ、城の外まで追いかけてきてる！」",
  ui: {
    bg: "CASTLE_OUT", // ★あなたのBGキーに合わせて（無ければBLACKでも可）
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM04" }],
},
"w2_outside_002:GOTO": { id: "w2_outside_002:GOTO", kind: "GOTO", goto: "w2_outside_003" },

w2_outside_003: {
  id: "w2_outside_003",
  kind: "LINE",
  convo: "outside",
  speaker: "兵士C",
  text: "「逃がさん！」",
  ui: {
    bg: "CASTLE_OUT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "兵士C",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_outside_003:GOTO": { id: "w2_outside_003:GOTO", kind: "GOTO", goto: "w2_prebattle_003" },

w2_prebattle_003: {
  id: "w2_prebattle_003",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w2_deckbuild_003",
},
w2_deckbuild_003: {
  id: "w2_deckbuild_003",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w2_deckbuild_003:GOTO": { id: "w2_deckbuild_003:GOTO", kind: "GOTO", goto: "w2_battle_003" },

w2_battle_003: {
  id: "w2_battle_003",
  kind: "BATTLE",
  stageId: 32,
  enemyId: "SOLDIER_C", 
  winGoto: "w2_after_b3_001",
  loseGoto: "w2_defeat_001",
  reward: { cards: 3 },
},

w2_after_b3_001: {
  id: "w2_after_b3_001",
  kind: "EFFECT",
  effects: [{ type: "FADE_IN", ms: 650 }],
  goto: "w2_bridge_before_001",
},

// =========================
// 橋（壊れる前）→ バトル４
// =========================
w2_bridge_before_001: {
  id: "w2_bridge_before_001",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫",
  text: "「あの橋を渡って森に逃げ込もう！」",
  ui: {
    bg: "BRIDGE_FIXED", 
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM04" }],
},
"w2_bridge_before_001:GOTO": { id: "w2_bridge_before_001:GOTO", kind: "GOTO", goto: "w2_bridge_before_002" },

w2_bridge_before_002: {
  id: "w2_bridge_before_002",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "まだ来てるな……なんとか足止めできればいいんだけど……",
  ui: {
    bg: "BRIDGE_FIXED",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE38_MANY_STEPS" }], 
},
"w2_bridge_before_002:GOTO": { id: "w2_bridge_before_002:GOTO", kind: "GOTO", goto: "w2_bridge_before_003" },

w2_bridge_before_003: {
  id: "w2_bridge_before_003",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫",
  text: "「え、イッチ？」",
  ui: {
    bg: "BRIDGE_FIXED",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_bridge_before_003:GOTO": { id: "w2_bridge_before_003:GOTO", kind: "GOTO", goto: "w2_prebattle_004" },

w2_prebattle_004: {
  id: "w2_prebattle_004",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w2_deckbuild_004",
},
w2_deckbuild_004: {
  id: "w2_deckbuild_004",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w2_deckbuild_004:GOTO": { id: "w2_deckbuild_004:GOTO", kind: "GOTO", goto: "w2_battle_004" },

w2_battle_004: {
  id: "w2_battle_004",
  kind: "BATTLE",
  stageId: 33,
  enemyId: "BRIDGE",
  winGoto: "w2_bridge_after_001",
  loseGoto: "w2_defeat_001",
  reward: { cards: 3 },
},

// =========================
// 橋（壊れた後）→ 森へ
// =========================
w2_bridge_after_001: {
  id: "w2_bridge_after_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_IN", ms: 600 },
    { type: "PLAY_BGM", key: "BGM04" },
    { type: "PLAY_SE", key: "SE23_COLLAPSE" }, 
    { type: "WAIT", ms: 250 },
  ],
  goto: "w2_bridge_after_002",
},

w2_bridge_after_002: {
  id: "w2_bridge_after_002",
  kind: "LINE",
  convo: "bridge_after",
  speaker: "てべ猫",
  text: "「橋、壊しちゃったーーー！」",
  ui: {
    bg: "BRIDGE_BROKEN", 
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_bridge_after_002:GOTO": { id: "w2_bridge_after_002:GOTO", kind: "GOTO", goto: "w2_bridge_after_003" },

w2_bridge_after_003: {
  id: "w2_bridge_after_003",
  kind: "LINE",
  convo: "bridge_after",
  speaker: "ナレーション",
  text: "これで追ってこれないだろ",
  ui: {
    bg: "BRIDGE_BROKEN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_bridge_after_003:GOTO": { id: "w2_bridge_after_003:GOTO", kind: "GOTO", goto: "w2_bridge_after_004" },

w2_bridge_after_004: {
  id: "w2_bridge_after_004",
  kind: "LINE",
  convo: "bridge_after",
  speaker: "てべ猫",
  text: "「そうだけど……」",
  ui: {
    bg: "BRIDGE_BROKEN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_bridge_after_004:GOTO": { id: "w2_bridge_after_004:GOTO", kind: "GOTO", goto: "w2_bridge_leave_fx" },

w2_bridge_leave_fx: {
  id: "w2_bridge_leave_fx",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE10_LEAVE" },
    { type: "FADE_OUT", ms: 700 },
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_forest_001",
},

// =========================
// 森（洞穴）→ 盗賊（バトル５）
// ※森はBGM①に切り替え
// =========================
w2_forest_001: {
  id: "w2_forest_001",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_BGM", key: "BGM05" }, 
    { type: "PLAY_SE", key: "SE04_RUN" },
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_forest_002",
},

w2_forest_002: {
  id: "w2_forest_002",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "はぁ……はぁ……",
  ui: {
    bg: "FOREST_CAVE", 
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_002:GOTO": { id: "w2_forest_002:GOTO", kind: "GOTO", goto: "w2_forest_0025" },

w2_forest_0025: {
  id: "w2_forest_0025",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "ここまで来れば大丈夫だろ",
  ui: {
    bg: "FOREST_CAVE", 
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_0025:GOTO": { id: "w2_forest_0025:GOTO", kind: "GOTO", goto: "w2_forest_003" },

w2_forest_003: {
  id: "w2_forest_003",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫",
  text: "「もうめちゃくちゃだよ……\nイッチに魔王を倒させるシナリオが、どうしてくれんのさ！」",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_003:GOTO": { id: "w2_forest_003:GOTO", kind: "GOTO", goto: "w2_forest_004" },

w2_forest_004: {
  id: "w2_forest_004",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "倒させるって、お前……。人を使ってなにさせるつもりだよ……",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_004:GOTO": { id: "w2_forest_004:GOTO", kind: "GOTO", goto: "w2_forest_0045" },

w2_forest_0045: {
  id: "w2_forest_0045",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "あれ？ ちょっと待って。ここって……",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_0045:GOTO": { id: "w2_forest_0045:GOTO", kind: "GOTO", goto: "w2_forest_005" },

w2_forest_005: {
  id: "w2_forest_005",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫",
  text: "「どうしたの、イッチ？」",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_005:GOTO": { id: "w2_forest_005:GOTO", kind: "GOTO", goto: "w2_forest_006" },

w2_forest_006: {
  id: "w2_forest_006",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "盗賊のアジトだったって聞いた気がするんだけど……",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_006:GOTO": { id: "w2_forest_006:GOTO", kind: "GOTO", goto: "w2_forest_007" },

w2_forest_007: {
  id: "w2_forest_007",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫",
  text: "「そうだよ。よく知ってるね。\nこんなとこにいたら盗賊に襲われちゃうよ」",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_forest_007:GOTO": { id: "w2_forest_007:GOTO", kind: "GOTO", goto: "w2_forest_bandit_enter_fx" },

w2_forest_bandit_enter_fx: {
  id: "w2_forest_bandit_enter_fx",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE21_THUD" }, 
    { type: "WAIT", ms: 200 },
  ],
  goto: "w2_forest_008",
},

w2_forest_008: {
  id: "w2_forest_008",
  kind: "LINE",
  convo: "forest",
  speaker: "盗賊",
  text: "「おい、お前ら！ 何者だ！？」",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "盗賊",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -110,
    rightWidthPct: 52,
  },
},
"w2_forest_008:GOTO": { id: "w2_forest_008:GOTO", kind: "GOTO", goto: "w2_forest_009" },

w2_forest_009: {
  id: "w2_forest_009",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫",
  text: "「出たーーー！」",
  ui: {
    bg: "FOREST_CAVE",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "盗賊",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -110,
    rightWidthPct: 52,
  },
},
"w2_forest_009:GOTO": { id: "w2_forest_009:GOTO", kind: "GOTO", goto: "w2_prebattle_005" },

w2_prebattle_005: {
  id: "w2_prebattle_005",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w2_deckbuild_005",
},
w2_deckbuild_005: {
  id: "w2_deckbuild_005",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w2_deckbuild_005:GOTO": { id: "w2_deckbuild_005:GOTO", kind: "GOTO", goto: "w2_battle_005" },

w2_battle_005: {
  id: "w2_battle_005",
  kind: "BATTLE",
  stageId: 34,
  enemyId: "BANDIT", 
  winGoto: "w2_after_b5_001",
  loseGoto: "w2_defeat_001",
  reward: { cards: 3 },
},

w2_after_b5_001: {
  id: "w2_after_b5_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_IN", ms: 700 },
    { type: "PLAY_BGM", key: "BGM01" },
  ],
  goto: "w2_after_b5_002",
},


// -------------------------
// 盗賊後の会話（BGM① / 右側にてべ猫）
// -------------------------
w2_after_b5_002: {
  id: "w2_after_b5_002",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "なぁ、盗賊ってモンスターに襲われたんじゃなかったっけ？",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_002:GOTO": { id: "w2_after_b5_002:GOTO", kind: "GOTO", goto: "w2_after_b5_003" },

w2_after_b5_003: {
  id: "w2_after_b5_003",
  kind: "LINE",
  convo: "after_b5",
  speaker: "てべ猫",
  text: "「え、そうなの？ 初耳だけど」",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_003:GOTO": { id: "w2_after_b5_003:GOTO", kind: "GOTO", goto: "w2_after_b5_004" },

w2_after_b5_004: {
  id: "w2_after_b5_004",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_004:GOTO": { id: "w2_after_b5_004:GOTO", kind: "GOTO", goto: "w2_after_b5_005" },

w2_after_b5_005: {
  id: "w2_after_b5_005",
  kind: "LINE",
  convo: "after_b5",
  speaker: "てべ猫",
  text: "「イッチ、これからどうするの？」",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_005:GOTO": { id: "w2_after_b5_005:GOTO", kind: "GOTO", goto: "w2_after_b5_006" },

w2_after_b5_006: {
  id: "w2_after_b5_006",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "んーどうするかな。とりあえず魔王城に行ってみるか",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_006:GOTO": { id: "w2_after_b5_006:GOTO", kind: "GOTO", goto: "w2_after_b5_007" },

w2_after_b5_007: {
  id: "w2_after_b5_007",
  kind: "LINE",
  convo: "after_b5",
  speaker: "てべ猫",
  text: "「結局行くんじゃん」",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_007:GOTO": { id: "w2_after_b5_007:GOTO", kind: "GOTO", goto: "w2_after_b5_008" },

w2_after_b5_008: {
  id: "w2_after_b5_008",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "別に魔王を倒しに行くわけじゃないよ。とりあえず会ってみる",
  ui: {
    bg: "FOREST_CAVE",
    right: "てべ猫",
    centerRight: 0.05,
    rightScale: 1.05,
    rightY: -250,
    rightWidthPct: 40,
  },
},
"w2_after_b5_008:GOTO": { id: "w2_after_b5_008:GOTO", kind: "GOTO", goto: "w2_to_wasteland_fx" },

w2_to_wasteland_fx: {
  id: "w2_to_wasteland_fx",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 700 },
    { type: "WAIT", ms: 200 },
    { type: "FADE_IN", ms: 800 },
  ],
  goto: "w2_wasteland_001",
},

// =========================
// 荒野
// =========================
w2_wasteland_001: {
  id: "w2_wasteland_001",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「やっぱ砂漠地帯は暑いなー」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM07" }],
},
"w2_wasteland_001:GOTO": { id: "w2_wasteland_001:GOTO", kind: "GOTO", goto: "w2_wasteland_002" },

w2_wasteland_002: {
  id: "w2_wasteland_002",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "なんかこんな感じの景色、みたことある気がするなぁ",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_wasteland_002:GOTO": { id: "w2_wasteland_002:GOTO", kind: "GOTO", goto: "w2_wasteland_003" },

w2_wasteland_003: {
  id: "w2_wasteland_003",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「デジャブだね」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w2_wasteland_003:GOTO": { id: "w2_wasteland_003:GOTO", kind: "GOTO", goto: "w2_wasteland_004" },

w2_wasteland_004: {
  id: "w2_wasteland_004",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "あれ？ あそこ、誰かいるぞ",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_004:GOTO": { id: "w2_wasteland_004:GOTO", kind: "GOTO", goto: "w2_wasteland_0045" },

w2_wasteland_0045: {
  id: "w2_wasteland_0045",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "すごいな、モンスター３匹捕まえてる",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "3匹のモンスター",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_0045:GOTO": { id: "w2_wasteland_0045:GOTO", kind: "GOTO", goto: "w2_wasteland_005" },

w2_wasteland_005: {
  id: "w2_wasteland_005",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「あれ？ もしかして……勇者じゃない？」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_005:GOTO": { id: "w2_wasteland_005:GOTO", kind: "GOTO", goto: "w2_wasteland_006" },

w2_wasteland_006: {
  id: "w2_wasteland_006",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "え、勇者？ 俺以外の？",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_006:GOTO": { id: "w2_wasteland_006:GOTO", kind: "GOTO", goto: "w2_wasteland_007" },

w2_wasteland_007: {
  id: "w2_wasteland_007",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「そう、１つ前の。行方不明になって心配してたんだ」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_007:GOTO": { id: "w2_wasteland_007:GOTO", kind: "GOTO", goto: "w2_wasteland_0075" },

w2_wasteland_0075: {
  id: "w2_wasteland_0075",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "マジか……生きてたんだ！",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_0075:GOTO": { id: "w2_wasteland_0075GOTO", kind: "GOTO", goto: "w2_wasteland_008" },

w2_wasteland_008: {
  id: "w2_wasteland_008",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「おーい！ こんなとこで何やってるの？」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_008:GOTO": { id: "w2_wasteland_008:GOTO", kind: "GOTO", goto: "w2_wasteland_009" },

w2_wasteland_009: {
  id: "w2_wasteland_009",
  kind: "LINE",
  convo: "wasteland",
  speaker: "勇者",
  text: "「て、てべ猫……！」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_009:GOTO": { id: "w2_wasteland_009:GOTO", kind: "GOTO", goto: "w2_wasteland_010" },

w2_wasteland_010: {
  id: "w2_wasteland_010",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "「あの、それ、モンスターですよね？ 3匹もいっぺんに捕獲したんですか」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "3匹のモンスター",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_010:GOTO": { id: "w2_wasteland_010:GOTO", kind: "GOTO", goto: "w2_wasteland_monster_fx" },

w2_wasteland_monster_fx: {
  id: "w2_wasteland_monster_fx",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" }, { type: "WAIT", ms: 200 }],
  goto: "w2_wasteland_011",
},

w2_wasteland_011: {
  id: "w2_wasteland_011",
  kind: "LINE",
  convo: "wasteland",
  speaker: "勇者",
  text: "「くそっ！ お前ら、逃げろ！」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_011:GOTO": { id: "w2_wasteland_011:GOTO", kind: "GOTO", goto: "w2_wasteland_012" },

w2_wasteland_012: {
  id: "w2_wasteland_012",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "3匹のモンスター",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "PLAY_SE", key: "SE10_LEAVE" }],
},
"w2_wasteland_012:GOTO": { id: "w2_wasteland_012:GOTO", kind: "GOTO", goto: "w2_wasteland_0135" },

w2_wasteland_0135: {
  id: "w2_wasteland_0135",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE10_LEAVE" },
    { type: "FADE_OUT", ms: 700 },
    { type: "WAIT", ms: 200 },
    { type: "FADE_IN", ms: 800 },
  ],
  goto: "w2_wasteland_013",
},

w2_wasteland_013: {
  id: "w2_wasteland_013",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「ねぇ、勇者。どうしてモンスターを逃がしちゃうの？」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_013:GOTO": { id: "w2_wasteland_013:GOTO", kind: "GOTO", goto: "w2_wasteland_014" },

w2_wasteland_014: {
  id: "w2_wasteland_014",
  kind: "LINE",
  convo: "wasteland",
  speaker: "勇者",
  text: "「もう俺に……関わるな……」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_014:GOTO": { id: "w2_wasteland_014:GOTO", kind: "GOTO", goto: "w2_wasteland_0143" },

w2_wasteland_0143: {
  id: "w2_wasteland_0143",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "え？",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
},
"w2_wasteland_0143:GOTO": { id: "w2_wasteland_0143:GOTO", kind: "GOTO", goto: "w2_wasteland_0145" },

w2_wasteland_0145: {
  id: "w2_wasteland_0145",
  kind: "LINE",
  convo: "wasteland",
  speaker: "勇者",
  text: "「もう俺達に関わるんじゃねー！！」",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "勇者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -120,
    rightWidthPct: 52,
  },
  effects: [{ type: "PLAY_SE", key: "SE28_SWORD_DRAW" }],
},
"w2_wasteland_0145:GOTO": { id: "w2_wasteland_0145:GOTO", kind: "GOTO", goto: "w2_prebattle_006" },


w2_end_002: {
  id: "w2_end_002",
  kind: "END",
  endTo: "TITLE",
},
    
  },
};

export default WEEK2;
