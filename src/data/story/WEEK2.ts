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
        { type: "PLAY_SE", key: "SE32_HOSP_FRONT" }, 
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
        "　　　　　　　やばいなー。学会の抄録、明日までだったの忘れてた\n" +
        "　　　　　　　病棟の仕事も終わってないし……",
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
        "　　　　　　「中心静脈カテーテルも入れるって言ってたよね？\n" +
        "　　　　　　あ、それと、今日のカンファだけど、症例のプレゼン大丈夫そう？」",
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
        "　　　　　　　「おっけ。じゃあ私が入院指示やるから、処置やってきて。\n" +
        "　　　　　　　その後、カンファの準備一緒にやろ」",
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
      text: "　　　　　「ほらほら、暗い顔しない！\n　　　　　ほら、協力してやっちゃおう」",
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
     "　　　　　あーもう全然仕事うまくいかないな。また先輩に迷惑かけちゃったし。\n　　　　　このままやってて、一人前のドクターになれるのかなぁ",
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
        "　　　　　　　「私はこの国、レギュレア王国の王である。\n" +
        "　　　　　　　勇者よ、我が召喚の儀に応えてくれたこと深く感謝する」",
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
        "　　　　「これ以上モンスターの侵略を許せば、世界の均衡が壊れてしまう。\n" +
        "　　　　おそらく魔王を倒す旅は長く険しい道になるだろう」",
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
        { label: "はい", goto: "w2_throne_022_yes" }, 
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

w2_throne_022_yes: {
      id: "w2_throne_022_yes",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text:
        "「おお！ やってくれるか！」",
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
    "w2_throne_022_yes:GOTO": { id: "w2_throne_022_yes:GOTO", kind: "GOTO", goto: "w2_throne_023_yes" },

    w2_throne_023_yes: {
      id: "w2_throne_023_yes",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text:
        "いや、でも、やりたいのはやまやまだけど、まだ研修医だから……",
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
    "w2_throne_023_yes:GOTO": { id: "w2_throne_023_yes:GOTO", kind: "GOTO", goto: "w1_throne_soldier_enter_001" },

w2_back_to_title_from_yes: {
  id: "w2_back_to_title_from_yes",
  kind: "END",
  endTo: "TITLE",
},






    
  },
};

export default WEEK2;
