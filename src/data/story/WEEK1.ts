import type { StoryGraph } from "../../logic/story/storyTypes";

const WEEK1: StoryGraph = {
  id: "WEEK1",
  start: "w1_quote_001",
  nodes: {

    // 黒画面
    w1_quote_001: {
      id: "w1_quote_001",
      kind: "LINE",
      convo: "quote",
      speaker: "ナレーション",
      text:
        "『Humanity has but three enemies: fever, famine and war; of these by far the greatest is fever.』\n" +
        "　人類には三つの敵がある：飢饉、戦争、そして感染症である\n" +
        "　　　　　　　　　　　　　　　　　　ウィリアム・オスラー",
      ui: { bg: "BLACK" },
      effects: [
        { type: "STOP_BGM" },
        { type: "PLAY_SE", key: "SE36_WIND" }, 
        { type: "FADE_IN", ms: 1000 },
      ],
    },
    "w1_quote_001:GOTO": { id: "w1_quote_001:GOTO", kind: "GOTO", goto: "w1_quote_fadeout_001" },

    w1_quote_fadeout_001: {
      id: "w1_quote_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 700}],
      goto: "w1_hosp_ext_001",
    },

    // 病院外観
    w1_hosp_ext_001: {
      id: "w1_hosp_ext_001",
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
    "w1_hosp_ext_001:GOTO": { id: "w1_hosp_ext_001:GOTO", kind: "GOTO", goto: "w1_hosp_ext_fadeout_001" },

    w1_hosp_ext_fadeout_001: {
      id: "w1_hosp_ext_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 1000 }],
      goto: "w1_nurse_001",
    },

    // ナースステーション
    w1_nurse_001: {
      id: "w1_nurse_001",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "やばいなー。学会の抄録、明日までだったの忘れてた！\n"
      +"病棟の仕事も終わってないし……",
      ui: { bg: "NURSE" },
      effects: [{ type: "FADE_IN", ms: 500 }],
    },
    "w1_nurse_001:GOTO": { id: "w1_nurse_001:GOTO", kind: "GOTO", goto: "w1_nurse_002" },

    w1_nurse_002: {
      id: "w1_nurse_002",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「{playerName}先生」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1 , rightWidthPct: 50},
      effects: [{ type: "PLAY_SE", key: "SE24_RUSTLE" }], 
    },
    "w1_nurse_002:GOTO": { id: "w1_nurse_002:GOTO", kind: "GOTO", goto: "w1_nurse_003" },

    w1_nurse_003: {
      id: "w1_nurse_003",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "あ、お疲れ様です。",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_003:GOTO": { id: "w1_nurse_003:GOTO", kind: "GOTO", goto: "w1_nurse_004" },

    w1_nurse_004: {
      id: "w1_nurse_004",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「入院入ったんでしょ。もう指示って入れた？」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_004:GOTO": { id: "w1_nurse_004:GOTO", kind: "GOTO", goto: "w1_nurse_005" },

    w1_nurse_005: {
      id: "w1_nurse_005",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "えーと、すいません、まだです。",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_005:GOTO": { id: "w1_nurse_005:GOTO", kind: "GOTO", goto: "w1_nurse_006" },

    w1_nurse_006: {
      id: "w1_nurse_006",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「確か肺炎の症例だったよね。なんの抗菌薬を投与するか決めてる？」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_006:GOTO": { id: "w1_nurse_006:GOTO", kind: "GOTO", goto: "w1_nurse_007" },

    w1_nurse_007: {
      id: "w1_nurse_007",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "えーと……なにがいいですかね？",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_007:GOTO": { id: "w1_nurse_007:GOTO", kind: "GOTO", goto: "w1_nurse_008" },

    w1_nurse_008: {
      id: "w1_nurse_008",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「いつも言ってるでしょ。どこの臓器の、なんていう菌に対して\n治療を行うかを考えるの」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_008:GOTO": { id: "w1_nurse_008:GOTO", kind: "GOTO", goto: "w1_nurse_009" },

    w1_nurse_009: {
      id: "w1_nurse_009",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「患者さんの病態からどんな菌が感染を起こすかを想定して、\n抗菌薬を選べばいいよ」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_009:GOTO": { id: "w1_nurse_009:GOTO", kind: "GOTO", goto: "w1_nurse_010" },

    w1_nurse_010: {
      id: "w1_nurse_010",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "…………わかりました。",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_010:GOTO": { id: "w1_nurse_010:GOTO", kind: "GOTO", goto: "w1_nurse_011" },

    w1_nurse_011: {
      id: "w1_nurse_011",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「中心静脈カテーテルも入れるんだっけ\n今日カンファだし、プレゼンの準備もやらなきゃね」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_011:GOTO": { id: "w1_nurse_011:GOTO", kind: "GOTO", goto: "w1_nurse_012" },

    w1_nurse_012: {
      id: "w1_nurse_012",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "はい……",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_012:GOTO": { id: "w1_nurse_012:GOTO", kind: "GOTO", goto: "w1_nurse_013" },

    w1_nurse_013: {
      id: "w1_nurse_013",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「おっけ。じゃあ私が入院指示やるから、処置やってきて。\nその後、カンファの準備一緒にやろ」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_013:GOTO": { id: "w1_nurse_013:GOTO", kind: "GOTO", goto: "w1_nurse_014" },

    w1_nurse_014: {
      id: "w1_nurse_014",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません。",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_014:GOTO": { id: "w1_nurse_014:GOTO", kind: "GOTO", goto: "w1_nurse_015" },

    w1_nurse_015: {
      id: "w1_nurse_015",
       kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「{playerName}先生、\n最近、疲れた顔してるけど大丈夫？」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_015:GOTO": { id: "w1_nurse_015:GOTO", kind: "GOTO", goto: "w1_nurse_016" },

    w1_nurse_016: {
      id: "w1_nurse_016",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "いや、その、感染症って覚えること多すぎて、\n自分に向いてるのかなって思っちゃって……",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_016:GOTO": { id: "w1_nurse_016:GOTO", kind: "GOTO", goto: "w1_nurse_017" },

    w1_nurse_017: {
      id: "w1_nurse_017",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「まだ研修医なんだから当然だよ。これからできるようになるって。\nほら、協力してやっちゃおう」",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_017:GOTO": { id: "w1_nurse_017:GOTO", kind: "GOTO", goto: "w1_nurse_018" },

    w1_nurse_018: {
      id: "w1_nurse_018",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません……",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_018:GOTO": { id: "w1_nurse_018:GOTO", kind: "GOTO", goto: "w1_nurse_fadeout_001" },

    w1_nurse_fadeout_001: {
      id: "w1_nurse_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 1000 }],
      goto: "w1_corridor_001",
    },

    // 廊下
    w1_corridor_001: {
      id: "w1_corridor_001",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text:
        "やっとカンファ終わった。カルテ庫で学会の準備しなきゃ……",
      ui: { bg: "CORRIDOR" },
      effects: [{ type: "FADE_IN", ms: 800 },{ type: "PLAY_SE", key: "SE01_FOOTSTEP" }],
    },
    "w1_corridor_001:GOTO": { id: "w1_corridor_001:GOTO", kind: "GOTO", goto: "w1_corridor_003" },

   w1_corridor_003: {
      id: "w1_corridor_003",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text:
        "あーもう全然仕事うまくいかないな。また先輩に迷惑かけちゃったし。\nこのままやってて、一人前のドクターになれるのかなぁ……",
      ui: { bg: "CORRIDOR" },
    },
    "w1_corridor_003:GOTO": { id: "w1_corridor_003:GOTO", kind: "GOTO", goto: "w1_corridor_004" },

    w1_corridor_004: {
      id: "w1_corridor_004",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text:
        "もういっそ別の世界に行けたらなぁ……なんてね。",
      ui: { bg: "CORRIDOR" },
    },
    "w1_corridor_004:GOTO": { id: "w1_corridor_004:GOTO", kind: "GOTO", goto: "w1_corridor_005" },

    w1_corridor_005: {
  id: "w1_corridor_005",
  kind: "EFFECT",
  ui: {  bg: "CORRIDOR"},
  effects: [{ type: "WAIT", ms: 1500 }],
  goto: "w1_corridor_006",
},

    w1_corridor_006: {
      id: "w1_corridor_006",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text:
        "あれ？ カルテ庫ってどこだっけ？",
      ui: { bg: "CORRIDOR" },
    },
    "w1_corridor_006:GOTO": { id: "w1_corridor_006:GOTO", kind: "GOTO", goto: "w1_corridor_007" },

    w1_corridor_007: {
      id: "w1_corridor_007",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: { bg: "CORRIDOR", left: "てべ猫",
        centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,},
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }],
    },
    "w1_corridor_007:GOTO": { id: "w1_corridor_007:GOTO", kind: "GOTO", goto: "w1_corridor_008" },

    w1_corridor_008: {
      id: "w1_corridor_008",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "ネコ？ どっから入ってきたんだ？",
      ui: { bg: "CORRIDOR", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,},
    },
    "w1_corridor_008:GOTO": { id: "w1_corridor_008:GOTO", kind: "GOTO", goto: "w1_corridor_009" },

    w1_corridor_009: {
      id: "w1_corridor_009",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "コラコラ、ダメだぞー。",
      ui: { bg: "CORRIDOR", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,},
    },
    "w1_corridor_009:GOTO": { id: "w1_corridor_009:GOTO", kind: "GOTO", goto: "w1_corridor_010" },

    w1_corridor_010: {
      id: "w1_corridor_010",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: { bg: "CORRIDOR" },
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }],
    },
    "w1_corridor_010:GOTO": { id: "w1_corridor_010:GOTO", kind: "GOTO", goto: "w1_corridor_011" },

    w1_corridor_011: {
      id: "w1_corridor_011",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "あ、ちょっと待って！",
      ui: { bg: "CORRIDOR" },
      effects: [{ type: "PLAY_SE", key: "SE01_FOOTSTEP" }],
    },
    "w1_corridor_011:GOTO": { id: "w1_corridor_011:GOTO", kind: "GOTO", goto: "w1_ritual_001" },

    // 儀式の間
    w1_ritual_001: {
      id: "w1_ritual_001",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text:
        "おーい、ネコ。どこ行った？",
      ui: { bg: "RITUAL" },
      effects: [
        { type: "PLAY_BGM", key: "BGM02" },
        { type: "PLAY_SE", key: "SE02_DOOR" }, 
        { type: "FADE_IN", ms: 200 },
      ],
    },
    "w1_ritual_001:GOTO": { id: "w1_ritual_001:GOTO", kind: "GOTO", goto: "w1_ritual_002" },

    w1_ritual_002: {
      id: "w1_ritual_002",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "あれ、なんだ、ここ？ 変なとこ来ちゃったな……",
      ui: { bg: "RITUAL"}, 
    },
    "w1_ritual_002:GOTO": { id: "w1_ritual_002:GOTO", kind: "GOTO", goto: "w1_ritual_003" },

    w1_ritual_003: {
      id: "w1_ritual_003",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "うちの病院にこんな部屋あったか？",
      ui: { bg: "RITUAL"},
    },
    "w1_ritual_003:GOTO": { id: "w1_ritual_003:GOTO", kind: "GOTO", goto: "w1_ritual_004" },

    w1_ritual_004: {
      id: "w1_ritual_004",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "（ニャー…）",
      ui: { bg: "RITUAL", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, },
      effects: [{ type: "PLAY_SE", key: "SE36_MEOW" }],
    },
    "w1_ritual_004:GOTO": { id: "w1_ritual_004:GOTO", kind: "GOTO", goto: "w1_ritual_005" },

    w1_ritual_005: {
      id: "w1_ritual_005",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "いたいた。院内に入ってきたらダメだぞー。",
      ui: { bg: "RITUAL", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,  },
    },
    "w1_ritual_005:GOTO": { id: "w1_ritual_005:GOTO", kind: "GOTO", goto: "w1_ritual_flash_001" },

    w1_ritual_flash_001: {
  id: "w1_ritual_flash_001",
  kind: "EFFECT",
  ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
  effects: [
    { type: "PLAY_SE", key: "SE03_SUCTION" },
    { type: "FADE_IN", ms: 80 },
    { type: "WAIT", ms: 200 }, 
  ],
  goto: "w1_ritual_006",
},

w1_ritual_006: {
  id: "w1_ritual_006",
  kind: "LINE",
  convo: "ritual",
  speaker: "ナレーション",
  ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
  text: "え？ なんだ！？ うわっ！！ 吸い込まれる！",
},
"w1_ritual_006:GOTO": { id: "w1_ritual_006:GOTO", kind: "GOTO", goto: "w1_ritual_glitch_001" },

w1_ritual_glitch_001: {
  kind: "EFFECT",
  id: "w1_ritual_glitch_001",
  ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
  effects: [
    { type: "TWIST", ms: 2000 },
    { type: "GLITCH", ms: 2000 },
    { type: "PLAY_SE", key: "SE40_HAND" },
    { type: "WAIT", ms: 2000 },
    { type: "FADE_OUT", ms: 2000 },
  ],
  goto: "w1_ritual_glitch_002",
},

w1_ritual_glitch_002: {
  kind: "EFFECT",
  id: "w1_ritual_glitch_002",
  ui: { bg: "RITUAL", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0 },
  effects: [
    { type: "STOP_SE" },
  ],
  goto: "w1_opening_001",
},
    // オープニング
w1_opening_001: {
  id: "w1_opening_001",
  kind: "EFFECT",
  ui: { bg: "OPENING" }, 
  effects: [
    { type: "PLAY_BGM", key: "BGMOP" },
    { type: "FADE_IN", ms: 1500 }, 
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_opening_title",
},

w1_opening_title: {
  id: "w1_opening_title",
  kind: "LINE",
  convo: "opening_title",   
  speaker: "ナレーション",
  text: "",  
  ui: {
    bg: "OPENING",
    titleImage: "/assets/ui/title_logo.webp",
    titleWidthPct: 78,  
    titleY: -20,     
    titleFadeInMs: 3000, 
    titleTapFadeOutMs: 1000, 
  },
},
"w1_opening_title:GOTO": { id: "w1_opening_title:GOTO", kind: "GOTO", goto: "w1_to_throne_001" },

    // 王の間へ遷移
    w1_to_throne_001: {
      id: "w1_to_throne_001",
      kind: "EFFECT",
      effects: [
        { type: "FADE_IN", ms: 2000 },
        { type: "PLAY_BGM", key: "BGM03" },
      ],
      goto: "w1_throne_001",
    },

    // 王の間
    w1_throne_001: {
      id: "w1_throne_001",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「おお！ やったぞ、てべ猫！ 成功だ！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
    },
    "w1_throne_001:GOTO": { id: "w1_throne_001:GOTO", kind: "GOTO", goto: "w1_throne_002" },

    w1_throne_002: {
      id: "w1_throne_002",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "え……！？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_002:GOTO": { id: "w1_throne_002:GOTO", kind: "GOTO", goto: "w1_throne_003" },

     w1_throne_003: {
      id: "w1_throne_003",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "何？ どこだ、ここ？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_003:GOTO": { id: "w1_throne_003:GOTO", kind: "GOTO", goto: "w1_throne_004" },

    w1_throne_004: {
      id: "w1_throne_004",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "あ、さっきのネコ……？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_004:GOTO": { id: "w1_throne_004:GOTO", kind: "GOTO", goto: "w1_throne_005" },

    w1_throne_005: {
      id: "w1_throne_005",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫喜び2",
      text: "「よかったよかった。ここまでは上手くいってるね」",
      ui: { bg: "THRONE", left: "てべ猫喜び2",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_005:GOTO": { id: "w1_throne_005:GOTO", kind: "GOTO", goto: "w1_throne_006" },

    w1_throne_006: {
      id: "w1_throne_006",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "ネコがしゃべってる！？",
      ui: { bg: "THRONE", left: "てべ猫喜び2",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_006:GOTO": { id: "w1_throne_006:GOTO", kind: "GOTO", goto: "w1_throne_007" },

    w1_throne_007: {
      id: "w1_throne_007",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「ボクはてべ猫だよ。そして、ここはレギュレア王国」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_007:GOTO": { id: "w1_throne_007:GOTO", kind: "GOTO", goto: "w1_throne_008" },

    w1_throne_008: {
      id: "w1_throne_008",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「君は、魔王を倒す勇者として召喚されたんだ」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_008:GOTO": { id: "w1_throne_008:GOTO", kind: "GOTO", goto: "w1_throne_009" },

    w1_throne_009: {
      id: "w1_throne_009",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "召喚？ 別世界ってこと？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_009:GOTO": { id: "w1_throne_009:GOTO", kind: "GOTO", goto: "w1_throne_010" },

    w1_throne_010: {
      id: "w1_throne_010",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「そうだよ、勇者イッチ。異世界転生ってやつだね」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_010:GOTO": { id: "w1_throne_010:GOTO", kind: "GOTO", goto: "w1_throne_011" },

    w1_throne_011: {
      id: "w1_throne_011",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "イッチ？ 誰？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_011:GOTO": { id: "w1_throne_011:GOTO", kind: "GOTO", goto: "w1_throne_012" },

    w1_throne_012: {
      id: "w1_throne_012",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「君のことだよ、イッチ」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_012:GOTO": { id: "w1_throne_012:GOTO", kind: "GOTO", goto: "w1_throne_013" },

    w1_throne_013: {
      id: "w1_throne_013",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "いや、俺の名前は……",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_013:GOTO": { id: "w1_throne_013:GOTO", kind: "GOTO", goto: "w1_throne_014" },

    w1_throne_014: {
      id: "w1_throne_014",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「私はこの国、レギュレア王国の王である。\n勇者よ、我が召喚の儀に応えてくれたこと深く感謝する」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_014:GOTO": { id: "w1_throne_014:GOTO", kind: "GOTO", goto: "w1_throne_015" },

    w1_throne_015: {
      id: "w1_throne_015",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "別に応えてないけど……",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_015:GOTO": { id: "w1_throne_015:GOTO", kind: "GOTO", goto: "w1_throne_016" },

    w1_throne_016: {
      id: "w1_throne_016",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「今この国は魔王の侵略により滅びの道をたどっている。近年、急激にモンスターが増えており、我々だけの力では防ぎきれんとこまで来てしまった」",
      ui: { bg: "THRONE", right: "王1", centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30},
    },
    "w1_throne_016:GOTO": { id: "w1_throne_016:GOTO", kind: "GOTO", goto: "w1_throne_017" },

     w1_throne_017: {
      id: "w1_throne_017",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「これ以上モンスターの侵略を許せば、世界の均衡が壊れてしまう。\nおそらく魔王を倒す旅は長く険しい道になるだろう」",
      ui: { bg: "THRONE", right: "王1", centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30},
    },
    "w1_throne_017:GOTO": { id: "w1_throne_017:GOTO", kind: "GOTO", goto: "w1_throne_0175" },

    w1_throne_0175: {
      id: "w1_throne_0175",
      kind: "LINE",
      convo: "throne",
      speaker: "王1",
      text:
        "「よろしく頼むぞ、イッチ」",
      ui: { bg: "THRONE", right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30 },
    },
    "w1_throne_0175:GOTO": { id: "w1_throne_0175:GOTO", kind: "GOTO", goto: "w1_throne_018" },

    w1_throne_018: {
      id: "w1_throne_018",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "いや、わかんないって！ ドッキリ？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_018:GOTO": { id: "w1_throne_018:GOTO", kind: "GOTO", goto: "w1_throne_019" },

    w1_throne_019: {
      id: "w1_throne_019",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「イッチ、そういうのいいから」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_019:GOTO": { id: "w1_throne_019:GOTO", kind: "GOTO", goto: "w1_throne_020" },

    w1_throne_020: {
      id: "w1_throne_020",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "このくだり飽きた、みたいなのやめろよ\n俺にとっては初めてなんだよ！",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_020:GOTO": { id: "w1_throne_020:GOTO", kind: "GOTO", goto: "w1_throne_0205" },

    w1_throne_0205: {
      id: "w1_throne_0205",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "それに俺、イッチじゃないし……\n早く帰らないと学会の準備が間に合わなくなる……",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_0205:GOTO": { id: "w1_throne_0205:GOTO", kind: "GOTO", goto: "w1_throne_021" },

    w1_throne_021: {
      id: "w1_throne_021",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「残念ながら元の世界に帰るには魔王を倒すしかない。\nさぁ行け、勇者よ！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_021:GOTO": { id: "w1_throne_021:GOTO", kind: "GOTO", goto: "w1_throne_022" },

    w1_throne_022: {
      id: "w1_throne_022",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "行け、じゃないよ！ マジで意味わかんない！",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_022:GOTO": { id: "w1_throne_022:GOTO", kind: "GOTO", goto: "w1_throne_023" },

    w1_throne_023: {
      id: "w1_throne_023",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫呆れ2",
      text: "「もう、異世界転生モノとかよくあるじゃん。\nコスられた設定なんだから、スッと理解してよね」",
      ui: { bg: "THRONE", left: "てべ猫呆れ2",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_023:GOTO": { id: "w1_throne_023:GOTO", kind: "GOTO", goto: "w1_throne_024" },

    w1_throne_024: {
      id: "w1_throne_024",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "お前、こっちの理解度ガン無視じゃん！",
      ui: { bg: "THRONE", left: "てべ猫呆れ2",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_024:GOTO": { id: "w1_throne_024:GOTO", kind: "GOTO", goto: "w1_throne_025" },

    w1_throne_025: {
      id: "w1_throne_025",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "異世界って、あれか？ チート能力あるとか？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_025:GOTO": { id: "w1_throne_025:GOTO", kind: "GOTO", goto: "w1_throne_026" },

    w1_throne_026: {
      id: "w1_throne_026",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「それは、ない」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_026:GOTO": { id: "w1_throne_026:GOTO", kind: "GOTO", goto: "w1_throne_027" },

    w1_throne_027: {
      id: "w1_throne_027",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "ないんかい！",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_027:GOTO": { id: "w1_throne_027:GOTO", kind: "GOTO", goto: "w1_throne_0275" },

    w1_throne_0275: {
      id: "w1_throne_0275",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "じゃあ、なんで俺が呼ばれたの？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_0275:GOTO": { id: "w1_throne_0275:GOTO", kind: "GOTO", goto: "w1_throne_028" },

    w1_throne_028: {
      id: "w1_throne_028",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「この世界での戦闘は感染症カードを使うんだ。感染症のドクターである君は\nきっと、カードの特性を100%引き出せるはずだよ」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_028:GOTO": { id: "w1_throne_028:GOTO", kind: "GOTO", goto: "w1_throne_029" },

    w1_throne_029: {
      id: "w1_throne_029",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "感染症カード？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_029:GOTO": { id: "w1_throne_029:GOTO", kind: "GOTO", goto: "w1_throne_030" },

    w1_throne_030: {
      id: "w1_throne_030",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「そう。相手にカードを感染させて倒すんだ」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_030:GOTO": { id: "w1_throne_030:GOTO", kind: "GOTO", goto: "w1_throne_031" },

    w1_throne_031: {
      id: "w1_throne_031",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "なんかピンと来ないけど……",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_031:GOTO": { id: "w1_throne_031:GOTO", kind: "GOTO", goto: "w1_throne_032" },

    w1_throne_032: {
      id: "w1_throne_032",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「じゃあ、実際にやってみよう！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_032:GOTO": { id: "w1_throne_032:GOTO", kind: "GOTO", goto: "w1_throne_prebattle_001" },

    w1_throne_prebattle_001: {
      id: "w1_throne_prebattle_001",
      kind: "EFFECT",
      effects: [{ type: "STOP_BGM" }],
      goto: "w1_tutorial_001",
    },

    // チュートリアル
    w1_tutorial_001: {
      id: "w1_tutorial_001",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "\n敵プレイヤーにカードを感染させて戦うカードバトルです",
      ui: { bg: "TUTORIAL1" },
      effects: [
        { type: "PLAY_BGM", key: "battle" },
        { type: "FADE_IN", ms: 1000 },
      ],
    },
    "w1_tutorial_001:GOTO": { id: "w1_tutorial_001:GOTO", kind: "GOTO", goto: "w1_tutorial_002" },

    w1_tutorial_002: {
      id: "w1_tutorial_002",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "互いに１枚づつ感染カード（ランダム）を感染させてからゲーム開始します\nターン開始時に２枚の手札とコスト３を付与（コスト持ち越しは不可）\n手札は最大８枚で、余ったカードはメディカルペールに捨てられます",
      ui: {bg: "BLACK",
  video: {
    src: "/help/tutorial2.mp4",
    opacity: 0.85,
    fit: "cover",
    loop: true,
    muted: true,
    playbackRate: 1.0,
  },
}
    },
    "w1_tutorial_002:GOTO": { id: "w1_tutorial_002:GOTO", kind: "GOTO", goto: "w1_tutorial_003" },

    w1_tutorial_003: {
      id: "w1_tutorial_003",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "勝利条件は、①相手のIS（ｲﾝﾌｪｸｼｮﾝｽｺｱ）15以上\n　　　　　　②自分に感染したカードを全て除去する\n　　　　　　③相手の山札を0にする　　　のいずれかを達成",
      ui: { bg: "TUTORIAL3" },
    },
    "w1_tutorial_003:GOTO": { id: "w1_tutorial_003:GOTO", kind: "GOTO", goto: "w1_tutorial_004" },

    w1_tutorial_004: {
      id: "w1_tutorial_004",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "感染カードを相手に感染させてISを蓄積させましょう\n中枢神経、心臓への感染、4臓器以上の感染時にそれぞれIS+1します",
      ui: {bg: "BLACK",
  video: {
    src: "/help/tutorial4.mp4",
    opacity: 0.85,
    fit: "cover",
    loop: true,
    muted: true,
    playbackRate: 1.0,
  },
}
    },
    "w1_tutorial_004:GOTO": { id: "w1_tutorial_004:GOTO", kind: "GOTO", goto: "w1_tutorial_0045" },

    w1_tutorial_0045: {
      id: "w1_tutorial_0045",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "感染可能な臓器は基本的に1臓器につき1菌種（肝胆道は無制限）\n同じ菌であれば重ねて感染可能\n中枢神経と心臓は血流感染が必要（例外あり）",
      ui: { bg: "TUTORIAL4" },
    },
    "w1_tutorial_0045:GOTO": { id: "w1_tutorial_0045:GOTO", kind: "GOTO", goto: "w1_tutorial_005" },

    w1_tutorial_005: {
      id: "w1_tutorial_005",
      kind: "LINE",
      convo: "tutorial5",
      speaker: "ナレーション",
      text: "抗菌薬は伏せカードとして使用し、自分のタイミングで発動できます\n全臓器の感受性がある菌を１枚づつ除去します\nカードを伏せる時にはコスト１、発動時にもカード毎のコストが必要です",
      ui: {bg: "BLACK",
  video: {
    src: "/help/tutorial5.mp4",
    opacity: 0.85,
    fit: "cover",
    loop: true,
    muted: true,
    playbackRate: 1.0,
  },
}
    },
    "w1_tutorial_005:GOTO": { id: "w1_tutorial_005:GOTO", kind: "GOTO", goto: "w1_tutorial_008" },

    w1_tutorial_008: {
      id: "w1_tutorial_008",
      kind: "LINE",
      convo: "tutorial8",
      speaker: "ナレーション",
      text: "発動ボタンを押すと、コストを払って抗菌薬を発動できます\nただし、発動した抗菌薬の効果は次の相手ターン終了時に発揮されるため、\nその間に感染させたり、耐性化させると抗菌薬の効果に影響を及ぼします",
      ui: {bg: "BLACK",
  video: {
    src: "/help/tutorial8.mp4",
    opacity: 0.85,
    fit: "cover",
    loop: true,
    muted: true,
    playbackRate: 1.0,
  },
}
    },
    "w1_tutorial_008:GOTO": { id: "w1_tutorial_008:GOTO", kind: "GOTO", goto: "w1_tutorial_009" },

    w1_tutorial_009: {
      id: "w1_tutorial_009",
      kind: "LINE",
      convo: "tutorial9",
      speaker: "ナレーション",
      text: "【注意】感染可能臓器は、特に問題となりやすい臓器を中心に設定\n　　　　抗菌薬の感受性(効果の有無)は、各菌に対する推奨薬を基準に\n　　　　「効果あり」としている（実際の感受性とは異なる場合がある）",
      ui: { bg: "TUTORIAL10" },
    },
    "w1_tutorial_009:GOTO": { id: "w1_tutorial_009:GOTO", kind: "GOTO", goto: "w1_tutorial_010" },

    w1_tutorial_010: {
      id: "w1_tutorial_010",
      kind: "LINE",
      convo: "tutorial10",
      speaker: "ナレーション",
      text: "\n他にも重症化カード、アシストカード、アレルギーカードがあります",
      ui: { bg: "TUTORIAL11" },
    },
    "w1_tutorial_010:GOTO": { id: "w1_tutorial_010:GOTO", kind: "GOTO", goto: "w1_tutorial_011" },

    w1_tutorial_011: {
      id: "w1_tutorial_011",
      kind: "LINE",
      convo: "tutorial11",
      speaker: "ナレーション",
      text: "行動が終わったらターン終了を押し、相手ターンになります",
      ui: { bg: "TUTORIAL12" },
    },
    "w1_tutorial_011:GOTO": { id: "w1_tutorial_011:GOTO", kind: "GOTO", goto: "w1_tutorial_012" },

    w1_tutorial_012: {
      id: "w1_tutorial_012",
      kind: "LINE",
      convo: "tutorial12",
      speaker: "ナレーション",
      text: "ここまできたら、後はバトルあるのみ！\n実際にやってみよう",
      ui: {bg: "BLACK",
  video: {
    src: "/help/tutorial12.mp4",
    opacity: 0.85,
    fit: "cover",
    loop: true,
    muted: true,
    playbackRate: 1.0,
  },
}
    },
    "w1_tutorial_012:GOTO": { id: "w1_tutorial_012:GOTO", kind: "GOTO", goto: "w1_tutorial_battle_001" },

    // チュートリアル（バトル１）
    w1_tutorial_battle_001: {
      id: "w1_tutorial_battle_001",
      kind: "BATTLE",
      stageId: 0,
      enemyId: "TUTORIAL_SCARECROW",
      winGoto: "w1_after_b1_001",
      loseGoto: "w1_defeat_001",
      reward: { cards: 3 }, 
    },

// 敗北（バトル１）
w1_defeat_001: {
  id: "w1_defeat_001",
  kind: "LINE",
  convo: "defeat_b1",
  speaker: "ナレーション",
  text: "あなたは意識が遠のいた……",
  ui: { bg: "BLACK" }, 
},
"w1_defeat_001:GOTO": { id: "w1_defeat_001:GOTO", kind: "GOTO", goto: "w1_end_title_001" },

w1_end_title_001: {
  id: "w1_end_title_001",
  kind: "END",
  endTo: "TITLE",
},

    // 王の間
    w1_after_b1_001: {
      id: "w1_after_b1_001",
      kind: "EFFECT",
      effects: [
        { type: "PLAY_BGM", key: "BGM03" },{ type: "FADE_IN", ms: 1000 },
      ],
      goto: "w1_after_b1_0015",
    },

    w1_after_b1_0015: {
      id: "w1_after_b1_0015",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「素晴らしい。これぞ勇者の力！\nすでに感染症カードを使いこなしておる」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_0015:GOTO": { id: "w1_after_b1_0015:GOTO", kind: "GOTO", goto: "w1_after_b1_002" },

    w1_after_b1_002: {
      id: "w1_after_b1_002",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫喜び",
      text: "「戦いの記録は全て“カルテ庫”に保存されてるよ。\nもし詰まったら、そこで何度でも戦ってみて」",
      ui: { bg: "THRONE", left: "てべ猫喜び",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_002:GOTO": { id: "w1_after_b1_002:GOTO", kind: "GOTO", goto: "w1_after_b1_0025" },

w1_after_b1_0025: {
      id: "w1_after_b1_0025",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "バトルの基本ルールおさらい",
      ui: { bg: "THRONE1"},
    },
    "w1_after_b1_0025:GOTO": { id: "w1_after_b1_0025:GOTO", kind: "GOTO", goto: "w1_after_b1_003" },

    w1_after_b1_003: {
      id: "w1_after_b1_003",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「では、魔王討伐へゆくのだ。頼んだぞ、勇者どの！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_003:GOTO": { id: "w1_after_b1_003:GOTO", kind: "GOTO", goto: "w1_after_b1_004" },

    w1_after_b1_004: {
      id: "w1_after_b1_004",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "待て待て待てって！",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_004:GOTO": { id: "w1_after_b1_004:GOTO", kind: "GOTO", goto: "w1_after_b1_005" },

    w1_after_b1_005: {
      id: "w1_after_b1_005",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "魔王討伐とか無理だよ！",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_005:GOTO": { id: "w1_after_b1_005:GOTO", kind: "GOTO", goto: "w1_after_b1_006" },

    w1_after_b1_006: {
      id: "w1_after_b1_006",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫嫌味",
      text: "「ええ～まだ言ってんの？ 魔王を倒さなきゃ帰れないのに」",
      ui: { bg: "THRONE", left: "てべ猫嫌味",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_006:GOTO": { id: "w1_after_b1_006:GOTO", kind: "GOTO", goto: "w1_throne_soldier_enter_001" },

 //WEEK2からの分岐
    w1_after_b1_0060: {
      id: "w1_after_b1_0060",
      kind: "LINE",
      convo: "THRONE",
      speaker: "王",
      text:
        "「おお！ やってくれるか！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
      effects: [{ type: "PLAY_BGM", key: "BGM03" },],
    },
    "w1_after_b1_0060:GOTO": { id: "w1_after_b1_0060:GOTO", kind: "GOTO", goto: "w1_after_b1_0065" },

    w1_after_b1_0065: {
      id: "w1_after_b1_0065",
      kind: "LINE",
      convo: "THRONE",
      speaker: "ナレーション",
      text:
        "いや、待って！ やっぱ無理！\n学会の準備しなきゃだから……",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_0065:GOTO": { id: "w1_after_b1_0065:GOTO", kind: "GOTO", goto: "w1_throne_soldier_enter_001"},

    // 兵士A登場
    w1_throne_soldier_enter_001: {
      id: "w1_throne_soldier_enter_001",
      kind: "EFFECT",
      ui: {
        bg: "THRONE",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "兵士A", centerRight: 0.25, rightScale: 1.0, rightY: -10, rightWidthPct: 40,
      },
      effects: [
        { type: "PLAY_BGM", key: "BGM04" },
        { type: "PLAY_SE", key: "SE04_RUN" },
        { type: "WAIT", ms: 200 },
      ],
      goto: "w1_after_b1_007",
    },

    w1_after_b1_007: {
      id: "w1_after_b1_007",
      kind: "LINE",
      convo: "throne",
      speaker: "兵士A",
      text: "「王、大変です！」",
      ui: {
        bg: "THRONE",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "兵士A", centerRight: 0.25, rightScale: 1.0, rightY: -10, rightWidthPct: 40,
      },
    },
    "w1_after_b1_007:GOTO": { id: "w1_after_b1_007:GOTO", kind: "GOTO", goto: "w1_after_b1_008" },

    w1_after_b1_008: {
      id: "w1_after_b1_008",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「なにごとか？」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_008:GOTO": { id: "w1_after_b1_008:GOTO", kind: "GOTO", goto: "w1_after_b1_009" },

    w1_after_b1_009: {
      id: "w1_after_b1_009",
      kind: "LINE",
      convo: "throne",
      speaker: "兵士A",
      text: "「城下町にモンスターが出現し、暴れているとの報告が！」",
      ui: {
        bg: "THRONE",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "兵士A", centerRight: 0.25, rightScale: 1.0, rightY: -10, rightWidthPct: 40,
      },
    },
    "w1_after_b1_009:GOTO": { id: "w1_after_b1_009:GOTO", kind: "GOTO", goto: "w1_after_b1_010" },

    w1_after_b1_010: {
      id: "w1_after_b1_010",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "モンスターだって！？",
      ui: {
        bg: "THRONE",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "兵士A", centerRight: 0.25, rightScale: 1.0, rightY: -10, rightWidthPct: 40,
      },
    },
    "w1_after_b1_010:GOTO": { id: "w1_after_b1_010:GOTO", kind: "GOTO", goto: "w1_after_b1_011" },

    w1_after_b1_011: {
      id: "w1_after_b1_011",
      kind: "LINE",
      convo: "throne",
      speaker: "王",
      text: "「城下町にだと！？ どこから入り込んだ！？」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_011:GOTO": { id: "w1_after_b1_011:GOTO", kind: "GOTO", goto: "w1_after_b1_012" },

    w1_after_b1_012: {
      id: "w1_after_b1_012",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「イッチ、一緒に来てよ！」",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_012:GOTO": { id: "w1_after_b1_012:GOTO", kind: "GOTO", goto: "w1_after_b1_013" },

    w1_after_b1_013: {
      id: "w1_after_b1_013",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "え、ちょっ、急に！？",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_after_b1_013:GOTO": { id: "w1_after_b1_013:GOTO", kind: "GOTO", goto: "w1_to_town_fadeout_001" },

    w1_to_town_fadeout_001: {
      id: "w1_to_town_fadeout_001",
      kind: "EFFECT",
      effects: [{ type: "FADE_OUT", ms: 1000 }],
      goto: "w1_town_001",
    },

    // 城下町
    w1_town_001: {
      id: "ww1_town_001",
      kind: "EFFECT",
      ui: { bg: "TOWN" , right: "元兵士１", centerRight: 1.0, rightScale: 2.5, rightY: -3, rightWidthPct: 17,},
      effects: [{ type: "FADE_IN", ms: 800 }, { type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 2000 }],
      goto: "w1_town_002",
    },
    
    w1_town_002: {
      id: "w1_town_002",
      kind: "LINE",
      convo: "town",
      speaker: "ナレーション",
      text: "あ、あそこだ！ モンスターが暴れてる",
      ui: {
        bg: "TOWN",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "元兵士１", centerRight: 0.1, rightScale: 1.0, rightY: -3, rightWidthPct: 40,
      },
    },
    "w1_town_002:GOTO": { id: "w1_town_002:GOTO", kind: "GOTO", goto: "w1_town_003" },

    w1_town_003: {
      id: "w1_town_003",
      kind: "LINE",
      convo: "town",
      speaker: "てべ猫",
      text: "「じゃあ、イッチ。ちゃっちゃとやっつけちゃって」",
      ui: {
        bg: "TOWN",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "元兵士１", centerRight: 0.1, rightScale: 1.0, rightY: -3, rightWidthPct: 40,
      },
    },
    "w1_town_003:GOTO": { id: "w1_town_003:GOTO", kind: "GOTO", goto: "w1_town_004" },

    w1_town_004: {
      id: "w1_town_004",
      kind: "LINE",
      convo: "town",
      speaker: "ナレーション",
      text: "いやだから無理だって！ 俺、ただの研修医だから！",
      ui: {
        bg: "TOWN",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "元兵士１", centerRight: 0.1, rightScale: 1.0, rightY: -3, rightWidthPct: 40,
      },
    },
    "w1_town_004:GOTO": { id: "w1_town_004:GOTO", kind: "GOTO", goto: "w1_town_005" },

    w1_town_005: {
      id: "w1_town_005",
      kind: "LINE",
      convo: "town",
      speaker: "てべ猫",
      text: "「大丈夫。イッチならできるよ」",
      ui: {
        bg: "TOWN",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "元兵士１", centerRight: 0.1, rightScale: 1.0, rightY: -3, rightWidthPct: 40,
      },
    },
    "w1_town_005:GOTO": { id: "w1_town_005:GOTO", kind: "GOTO", goto: "w1_town_006" },

    w1_town_006: {
      id: "w1_town_006",
      kind: "LINE",
      convo: "town",
      speaker: "ナレーション",
      text: "適当なことを！\nわ、モンスターこっち来た！",
      ui: {
        bg: "TOWN",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
        right: "元兵士１", centerRight: 0.1, rightScale: 1.0, rightY: -3, rightWidthPct: 40,
      },
    },
    "w1_town_006:GOTO": { id: "w1_town_006:GOTO", kind: "GOTO", goto: "w1_prebattle_002" },

    w1_prebattle_002: {
      id: "w1_prebattle_002",
      kind: "EFFECT",
      effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
      goto: "w1_town_007",
    },

    w1_town_007: {
      id: "w1_town_007",
      kind: "LINE",
      convo: "town",
      speaker: "てべ猫",
      text: "バトルへ行く前にデッキ構築を行うよ。１つのデッキは４０枚で構成され、\n１種類につき３枚まで。特別な枚数制限があるカードもあるよ。",
      ui: {
        bg: "DECK",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -300, leftWidthPct: 20,
      },
    },
    "w1_town_007:GOTO": { id: "w1_town_007:GOTO", kind: "GOTO", goto: "w1_town_008" },

    w1_town_008: {
      id: "w1_town_008",
      kind: "LINE",
      convo: "town",
      speaker: "てべ猫",
      text: "作ったデッキはここで名前を付けて、保存することができるよ。\n※そのまま保存をすると上書きになります。\n　新たにデッキを作る場合は【新規】→デッキ名入力→【保存】",
      ui: {
        bg: "DECK2",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -300, leftWidthPct: 20,
      },
    },
    "w1_town_008:GOTO": { id: "w1_town_008:GOTO", kind: "GOTO", goto: "w1_town_009" },

    w1_town_009: {
      id: "w1_town_009",
      kind: "LINE",
      convo: "town",
      speaker: "てべ猫",
      text: "保存したデッキはここから呼び出せます。\n色々と組み合わせて最強デッキを作ろう！",
      ui: {
        bg: "DECK3",
        left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -300, leftWidthPct: 20,
      },
    },
    "w1_town_009:GOTO": { id: "w1_town_009:GOTO", kind: "GOTO", goto: "w1_town_010" },

     w1_town_010: {
      id: "w1_town_010",
      kind: "EFFECT",
      effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
      goto: "w1_deckbuild_001",
    },

    w1_deckbuild_001: {
      id: "w1_deckbuild_001",
      kind: "LINE",
      convo: "deckbuild",
      speaker: "ナレーション",
      text: "",
      ui: { bg: "BLACK" },
      effects: [
        { type: "OPEN_DECK_BUILD" },
      ],
    },
    "w1_deckbuild_001:GOTO": { id: "w1_deckbuild_001:GOTO", kind: "GOTO", goto: "w1_battle_001" },

    // バトル（元兵士１）
    w1_battle_001: {
      id: "w1_battle_001",
      kind: "BATTLE",
      stageId: 1,
      enemyId: "FORMER_SOLDIER_1",
      winGoto: "w1_after_b2_001",
      loseGoto: "w1_defeat_001",
      reward: { cards: 3 },
    },

// 城下町
    w1_after_b2_001: {
      id: "w1_after_b2_001",
      kind: "EFFECT",
      effects: [
        { type: "FADE_IN", ms: 1000 },
      ],
      goto: "w1_after_b2_0015",
    },

  w1_after_b2_0015: {
  id: "w1_after_b2_0015",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "なんとか勝てた……",
  ui: {
    bg: "TOWN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [
        { type: "PLAY_BGM", key: "BGM01" },
      ],
},
"w1_after_b2_0015:GOTO": { id: "w1_after_b2_0015:GOTO", kind: "GOTO", goto: "w1_after_b2_002" },

w1_after_b2_002: {
  id: "w1_after_b2_002",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「イッチ、さすがだね」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_002:GOTO": { id: "w1_after_b2_002:GOTO", kind: "GOTO", goto: "w1_after_b2_003" },

w1_after_b2_003: {
  id: "w1_after_b2_003",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "てゆーか凄いな、この感染症カードって。\nモンスターもカード使って攻撃してくるし、どういう仕組みだよ。",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_003:GOTO": { id: "w1_after_b2_003:GOTO", kind: "GOTO", goto: "w1_after_b2_004" },

w1_after_b2_004: {
  id: "w1_after_b2_004",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「感染症カードには精霊が宿ってるんだ」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_004:GOTO": { id: "w1_after_b2_004:GOTO", kind: "GOTO", goto: "w1_after_b2_005" },

w1_after_b2_005: {
  id: "w1_after_b2_005",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "精霊？",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_005:GOTO": { id: "w1_after_b2_005:GOTO", kind: "GOTO", goto: "w1_after_b2_006" },

w1_after_b2_006: {
  id: "w1_after_b2_006",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「精霊はね、この世界のエネルギーである”マナ”を操って、\nモンスターの中にある“歪んだ力”を破壊する存在なんだ」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_006:GOTO": { id: "w1_after_b2_006:GOTO", kind: "GOTO", goto: "w1_after_b2_007" },

w1_after_b2_007: {
  id: "w1_after_b2_007",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "歪んだ力……？",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_007:GOTO": { id: "w1_after_b2_007:GOTO", kind: "GOTO", goto: "w1_after_b2_008" },

w1_after_b2_008: {
  id: "w1_after_b2_008",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「その”歪んだ力”のことを、ボクらは”魔素”って呼んでるよ」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_008:GOTO": { id: "w1_after_b2_008:GOTO", kind: "GOTO", goto: "w1_after_b2_009" },

w1_after_b2_009: {
  id: "w1_after_b2_009",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "え、待って。マナ？ 魔素？\n急に専門用語が出てくるじゃん。",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_009:GOTO": { id: "w1_after_b2_009:GOTO", kind: "GOTO", goto: "w1_after_b2_010" },

w1_after_b2_010: {
  id: "w1_after_b2_010",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「この世界はマナでできているんだ。それが穢されると魔素になる」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_010:GOTO": { id: "w1_after_b2_010:GOTO", kind: "GOTO", goto: "w1_after_b2_011" },

w1_after_b2_011: {
  id: "w1_after_b2_011",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "その魔素を破壊するとモンスターを倒せる、と。\nなんか情報量多いな……",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_011:GOTO": { id: "w1_after_b2_011:GOTO", kind: "GOTO", goto: "w1_after_b2_012" },

w1_after_b2_012: {
  id: "w1_after_b2_012",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「そう。破壊された魔素はマナに戻り、生命の源になるんだ。\nつまり浄化だね」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_012:GOTO": { id: "w1_after_b2_012:GOTO", kind: "GOTO", goto: "w1_after_b2_013" },

w1_after_b2_013: {
  id: "w1_after_b2_013",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "へぇ、やっぱ異世界なんだなぁ……",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_013:GOTO": { id: "w1_after_b2_013:GOTO", kind: "GOTO", goto: "w1_after_b2_014" },

w1_after_b2_014: {
  id: "w1_after_b2_014",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫喜び2",
  text: "「イッチ、なかなか筋がいいよ！\nこの調子で世界を救っちゃおう！」",
  ui: { bg: "TOWN", left: "てべ猫喜び2", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_014:GOTO": { id: "w1_after_b2_014:GOTO", kind: "GOTO", goto: "w1_after_b2_015" },

w1_after_b2_015: {
  id: "w1_after_b2_015",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "てべ猫だっけ？ 調子いいなぁ、お前。\n悪いけど、俺は魔王なんて倒しに行かないからな。",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_015:GOTO": { id: "w1_after_b2_015:GOTO", kind: "GOTO", goto: "w1_after_b2_016" },

w1_after_b2_016: {
  id: "w1_after_b2_016",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫驚き",
  text: "「えーー！」",
  ui: { bg: "TOWN", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_016:GOTO": { id: "w1_after_b2_016:GOTO", kind: "GOTO", goto: "w1_after_b2_017" },

w1_after_b2_017: {
  id: "w1_after_b2_017",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "そもそも、なんで俺がやんなきゃいけないんだよ。\n関係ないじゃん。",
  ui: { bg: "TOWN", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_017:GOTO": { id: "w1_after_b2_017:GOTO", kind: "GOTO", goto: "w1_after_b2_018" },

w1_after_b2_018: {
  id: "w1_after_b2_018",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「でもイッチは勇者でしょ？ この世界の困っている人を救ってくれないと」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_018:GOTO": { id: "w1_after_b2_018:GOTO", kind: "GOTO", goto: "w1_after_b2_019" },

w1_after_b2_019: {
  id: "w1_after_b2_019",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "ナレーション",
  text: "それ、勝手にお前らが言ってるだけだから。",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_019:GOTO": { id: "w1_after_b2_019:GOTO", kind: "GOTO", goto: "w1_after_b2_022" },

w1_after_b2_022: {
  id: "w1_after_b2_022",
  kind: "LINE",
  convo: "town_after_b2",
  speaker: "てべ猫",
  text: "「あ、イッチ。どこ行くの！？」",
  ui: { bg: "TOWN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b2_022:GOTO": { id: "w1_after_b2_022:GOTO", kind: "GOTO", goto: "w1_after_b2_fadeout_001" },

w1_after_b2_fadeout_001: {
  id: "w1_after_b2_fadeout_001",
  kind: "EFFECT",
  effects: [{ type: "FADE_OUT", ms: 900 }],
  goto: "w1_castle_out_001",
},

// 城の外
w1_castle_out_001: {
  id: "w1_castle_out_001",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「ねぇ、待ってよ？ 町から出てきちゃったじゃん」",
  ui: {
    bg: "CASTLE_OUT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "FADE_IN", ms: 700 }],
},
"w1_castle_out_001:GOTO": { id: "w1_castle_out_001:GOTO", kind: "GOTO", goto: "w1_castle_out_0015" },

w1_castle_out_0015: {
  id: "w1_castle_out_0015",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「あ、魔王城ならね、あっちだよ」",
  ui: {
    bg: "CASTLE_OUT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castle_out_0015:GOTO": { id: "w1_castle_out_0015:GOTO", kind: "GOTO", goto: "w1_castle_out_002" },

w1_castle_out_002: {
  id: "w1_castle_out_002",
  kind: "LINE",
  convo: "castle_out",
  speaker: "ナレーション",
  text: "行かないって。",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_002:GOTO": { id: "w1_castle_out_002:GOTO", kind: "GOTO", goto: "w1_castle_out_003" },

w1_castle_out_003: {
  id: "w1_castle_out_003",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「でも、元の世界に戻れないよ？」",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_003:GOTO": { id: "w1_castle_out_003:GOTO", kind: "GOTO", goto: "w1_castle_out_004" },

w1_castle_out_004: {
  id: "w1_castle_out_004",
  kind: "LINE",
  convo: "castle_out",
  speaker: "ナレーション",
  text: "…………",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_004:GOTO": { id: "w1_castle_out_004:GOTO", kind: "GOTO", goto: "w1_castle_out_005" },

w1_castle_out_005: {
  id: "w1_castle_out_005",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「ねぇ、どこ行くのさ？」",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_005:GOTO": { id: "w1_castle_out_005:GOTO", kind: "GOTO", goto: "w1_castle_out_006" },

w1_castle_out_006: {
  id: "w1_castle_out_006",
  kind: "LINE",
  convo: "castle_out",
  speaker: "ナレーション",
  text: "……俺もわかんないよ！",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_006:GOTO": { id: "w1_castle_out_006:GOTO", kind: "GOTO", goto: "w1_castle_out_007" },

w1_castle_out_007: {
  id: "w1_castle_out_007",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「でも……」",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_007:GOTO": { id: "w1_castle_out_007:GOTO", kind: "GOTO", goto: "w1_castle_out_008" },

w1_castle_out_008: {
  id: "w1_castle_out_008",
  kind: "LINE",
  convo: "castle_out",
  speaker: "ナレーション",
  text: "なんだよ？",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_008:GOTO": { id: "w1_castle_out_008:GOTO", kind: "GOTO", goto: "w1_castle_out_009" },

w1_castle_out_009: {
  id: "w1_castle_out_009",
  kind: "LINE",
  convo: "castle_out",
  speaker: "てべ猫",
  text: "「町の外は危ないよ？」",
  ui: { bg: "CASTLE_OUT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out_009:GOTO": { id: "w1_castle_out_009:GOTO", kind: "GOTO", goto: "w1_castle_out_monster_001" },

w1_castle_out_monster_001: {
      id: "w1_castle_out_monster_001",
      kind: "EFFECT",
      ui: {
    bg: "CASTLE_OUT",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "元兵士２", centerRight: 0.1, rightScale: 1.0, rightY: -15, rightWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1500 }], 
      goto: "w1_castle_out_monster_002",
    },

w1_castle_out_monster_002: {
  id: "w1_castle_out_monster_002",
  kind: "LINE",
  convo: "castle_out",
  speaker: "ナレーション",
  text: "ぎゃーーー！！",
  ui: {
    bg: "CASTLE_OUT",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "元兵士２", centerRight: 0.1, rightScale: 1.0, rightY: -15, rightWidthPct: 40,
  },
},
"w1_castle_out_monster_002:GOTO": { id: "w1_castle_out_monster_002:GOTO", kind: "GOTO", goto: "w1_prebattle_003" },

w1_prebattle_003: {
  id: "w1_prebattle_003",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_002",
},

w1_deckbuild_002: {
  id: "w1_deckbuild_002",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_002:GOTO": { id: "w1_deckbuild_002:GOTO", kind: "GOTO", goto: "w1_battle_002" },

// バトル３（元兵士２）
w1_battle_002: {
  id: "w1_battle_002",
  kind: "BATTLE",
  stageId: 2,
  enemyId: "FORMER_SOLDIER_2",
  winGoto: "w1_maou_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// ■ 魔王イラスト
w1_maou_001: {
  id: "w1_maou_001",
  kind: "LINE",
  convo: "maou",
  speaker: "てべ猫",
  text:
    "魔王はね、すごい悪いヤツなんだよ。\n100年前に突然現れて、大量のモンスターを解き放ったんだ。",
  ui: { bg: "MAOU" },
  effects: [
    { type: "PLAY_BGM", key: "BGM04" },
    { type: "FADE_IN", ms: 800 },
  ],
},
"w1_maou_001:GOTO": { id: "w1_maou_001:GOTO", kind: "GOTO", goto: "w1_maou_003" },

w1_maou_003: {
  id: "w1_maou_003",
  kind: "LINE",
  convo: "maou",
  speaker: "てべ猫",
  text:
    "モンスターはヒトを襲って、マナを穢して行く。\nそして穢されたマナでは、人も、動物も、作物も育たなくなってしまうんだ。",
  ui: { bg: "MAOU" },
},
"w1_maou_003:GOTO": { id: "w1_maou_003:GOTO", kind: "GOTO", goto: "w1_maou_0035" },

w1_maou_0035: {
  id: "w1_maou_0035",
  kind: "LINE",
  convo: "maou",
  speaker: "てべ猫",
  text:
    "そうやってモンスターに攻め込まれた人類は、\n世界の半分を奪われてしまった……",
  ui: { bg: "MAOU" },
},
"w1_maou_0035:GOTO": { id: "w1_maou_0035:GOTO", kind: "GOTO", goto: "w1_maou_whiteout_001" },

w1_maou_whiteout_001: {
  id: "w1_maou_whiteout_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_castle_out2_001",
},

// ■ 城の外
w1_castle_out2_001: {
  id: "w1_castle_out2_001",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text: "「この世界を救うには、モンスターを生み出す魔王を\n倒すしかないのである！」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [
    { type: "PLAY_BGM", key: "BGM01" },
  ],
},
"w1_castle_out2_001:GOTO": { id: "w1_castle_out2_001:GOTO", kind: "GOTO", goto: "w1_castle_out2_004" },

w1_castle_out2_004: {
  id: "w1_castle_out2_004",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "（はぁ、なんでこんなことに……）",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_004:GOTO": { id: "w1_castle_out2_004:GOTO", kind: "GOTO", goto: "w1_castle_out2_0045" },

w1_castle_out2_0045: {
  id: "w1_castle_out2_0045",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "なぁ、魔王の目的って世界征服なのか？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_0045:GOTO": { id: "w1_castle_out2_0045:GOTO", kind: "GOTO", goto: "w1_castle_out2_005" },

w1_castle_out2_005: {
  id: "w1_castle_out2_005",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text: "「そりゃそうでしょ！ 魔王だよ？\nそれ以外考えられないよ！」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_005:GOTO": { id: "w1_castle_out2_005:GOTO", kind: "GOTO", goto: "w1_castle_out2_0055" },

w1_castle_out2_0055: {
  id: "w1_castle_out2_0055",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text: "「侵略なんて絶対に許せないよね。だからボクらは、\nモンスターに対抗するために勇者召喚を行ったんだ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_0055:GOTO": { id: "w1_castle_out2_0055:GOTO", kind: "GOTO", goto: "w1_castle_out2_006" },

w1_castle_out2_006: {
  id: "w1_castle_out2_006",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "それで呼ばれたのが、俺か……",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_006:GOTO": { id: "w1_castle_out2_006:GOTO", kind: "GOTO", goto: "w1_castle_out2_0065" },

w1_castle_out2_0065: {
  id: "w1_castle_out2_0065",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "なぁ、他の国にも勇者っているのか？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_0065:GOTO": { id: "w1_castle_out2_0065:GOTO", kind: "GOTO", goto: "w1_castle_out2_007" },

w1_castle_out2_007: {
  id: "w1_castle_out2_007",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text: "「他って？」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_007:GOTO": { id: "w1_castle_out2_007:GOTO", kind: "GOTO", goto: "w1_castle_out2_008" },

w1_castle_out2_008: {
  id: "w1_castle_out2_008",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "え？ 他にも国があるだろ？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_008:GOTO": { id: "w1_castle_out2_008:GOTO", kind: "GOTO", goto: "w1_castle_out2_009" },

w1_castle_out2_009: {
  id: "w1_castle_out2_009",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text: "「イッチは変なことを言うね。国といえば\nこのレギュレア王国じゃないか。他なんかないよ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_009:GOTO": { id: "w1_castle_out2_009:GOTO", kind: "GOTO", goto: "w1_castle_out2_010" },

w1_castle_out2_010: {
  id: "w1_castle_out2_010",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "他がない？ この国以外に人はいないのか？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_010:GOTO": { id: "w1_castle_out2_010:GOTO", kind: "GOTO", goto: "w1_castle_out2_011" },

w1_castle_out2_011: {
  id: "w1_castle_out2_011",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text:
    "「もちろん、人が住む町はあるよ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_011:GOTO": { id: "w1_castle_out2_011:GOTO", kind: "GOTO", goto: "w1_castle_out2_0115" },

w1_castle_out2_0115: {
  id: "w1_castle_out2_0115",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "てべ猫",
  text:
    " 「この世界には２つの大陸があって、１つがレギュレア王国、もう１つが魔王領。\n その周りは高い山がぐるっと囲ってるんだ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_0115:GOTO": { id: "w1_castle_out2_0115:GOTO", kind: "GOTO", goto: "w1_castle_out2_012" },

w1_castle_out2_012: {
  id: "w1_castle_out2_012",
  kind: "LINE",
  convo: "castle_out2",
  speaker: "ナレーション",
  text: "おお、なんか異世界って感じだな。",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_castle_out2_012:GOTO": { id: "w1_castle_out2_012:GOTO", kind: "GOTO", goto: "w1_after_b4_002" },

w1_after_b4_002: {
  id: "w1_after_b4_002",
  kind: "LINE",
  convo: "after_b4",
  speaker: "ナレーション",
  text: "そういや、俺の前には勇者っていなかったのか？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_002:GOTO": { id: "w1_after_b4_002:GOTO", kind: "GOTO", goto: "w1_after_b4_003" },

w1_after_b4_003: {
  id: "w1_after_b4_003",
  kind: "LINE",
  convo: "after_b4",
  speaker: "てべ猫",
  text: "「いたよ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_003:GOTO": { id: "w1_after_b4_003:GOTO", kind: "GOTO", goto: "w1_after_b4_004" },

w1_after_b4_004: {
  id: "w1_after_b4_004",
  kind: "LINE",
  convo: "after_b4",
  speaker: "ナレーション",
  text: "いた？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_004:GOTO": { id: "w1_after_b4_004:GOTO", kind: "GOTO", goto: "w1_after_b4_005" },

w1_after_b4_005: {
  id: "w1_after_b4_005",
  kind: "LINE",
  convo: "after_b4",
  speaker: "てべ猫",
  text: "「みんな消息不明なんだ」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_005:GOTO": { id: "w1_after_b4_005:GOTO", kind: "GOTO", goto: "w1_after_b4_006" },

w1_after_b4_006: {
  id: "w1_after_b4_006",
  kind: "LINE",
  convo: "after_b4",
  speaker: "ナレーション",
  text: "え、消息不明！？",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_006:GOTO": { id: "w1_after_b4_006:GOTO", kind: "GOTO", goto: "w1_after_b4_007" },

w1_after_b4_007: {
  id: "w1_after_b4_007",
  kind: "LINE",
  convo: "after_b4",
  speaker: "てべ猫泣き",
  text: "「モンスターにやられちゃったのかなぁ……悲しいよね」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫泣き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_007:GOTO": { id: "w1_after_b4_007:GOTO", kind: "GOTO", goto: "w1_after_b4_008" },

w1_after_b4_008: {
  id: "w1_after_b4_008",
  kind: "LINE",
  convo: "after_b4",
  speaker: "ナレーション",
  text: "やっぱ俺、行かない！ 消息不明やだ！",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫泣き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_008:GOTO": { id: "w1_after_b4_008:GOTO", kind: "GOTO", goto: "w1_after_b4_009" },

w1_after_b4_009: {
  id: "w1_after_b4_009",
  kind: "LINE",
  convo: "after_b4",
  speaker: "てべ猫",
  text: "「ねぇイッチ、あれ！ モンスターに襲われている人がいるよ！」",
  ui: { bg: "CASTLE_OUT2", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b4_009:GOTO": { id: "w1_after_b4_009:GOTO", kind: "GOTO", goto: "w1_rescue_001" },

w1_rescue_001: {
      id: "w1_rescue_001",
      kind: "EFFECT",
      ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元傭兵１",
    centerRight: 0.0,
    rightScale: 1.0,
    rightY: -10,
    rightWidthPct: 42,
  },
      effects: [{ type: "PLAY_BGM", key: "BGM04" },{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 2000 }],
      goto: "w1_rescue_002",
    },

w1_rescue_002: {
  id: "w1_rescue_002",
  kind: "LINE",
  convo: "rescue",
  speaker: "女A",
  text: "「誰か！助けてください！」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_rescue_002:GOTO": { id: "w1_rescue_002:GOTO", kind: "GOTO", goto: "w1_rescue_0025" },

w1_rescue_0025: {
  id: "w1_rescue_0025",
  kind: "LINE",
  convo: "rescue",
  speaker: "ナレーション",
  text: "大変だ！ 行くぞ、てべ猫！",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_rescue_0025:GOTO": { id: "w1_rescue_0025:GOTO", kind: "GOTO", goto: "w1_prebattle_004" },

    w1_prebattle_004: {
      id: "w1_prebattle_004",
      kind: "EFFECT",
      effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
      goto: "w1_deckbuild_003",
    },

w1_deckbuild_003: {
  id: "w1_deckbuild_003",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_003:GOTO": { id: "w1_deckbuild_003:GOTO", kind: "GOTO", goto: "w1_battle_003" },

// バトル
w1_battle_003: {
  id: "w1_battle_003",
  kind: "BATTLE",
  stageId: 3, 
  enemyId: "FORMER_MERCENARY_1",
  winGoto: "w1_after_b5_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 城の外２（バトル４削除）
w1_after_b5_001: {
  id: "w1_after_b5_001",
  kind: "LINE",
  convo: "after_b5",
  speaker: "女A",
  text: "「助けていただき、ありがとうございます」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }],
},
"w1_after_b5_001:GOTO": { id: "w1_after_b5_001:GOTO", kind: "GOTO", goto: "w1_after_b5_002" },

w1_after_b5_002: {
  id: "w1_after_b5_002",
  kind: "LINE",
  convo: "after_b5",
  speaker: "てべ猫",
  text: "「へへ、良いってことよ」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_002:GOTO": { id: "w1_after_b5_002:GOTO", kind: "GOTO", goto: "w1_after_b5_003" },

w1_after_b5_003: {
  id: "w1_after_b5_003",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "お前、何もやってないだろ。",
 ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_003:GOTO": { id: "w1_after_b5_003:GOTO", kind: "GOTO", goto: "w1_after_b5_0035" },

w1_after_b5_0035: {
  id: "w1_after_b5_0035",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "で、何があったんですか？",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_0035:GOTO": { id: "w1_after_b5_0035:GOTO", kind: "GOTO", goto: "w1_after_b5_004" },

w1_after_b5_004: {
  id: "w1_after_b5_004",
  kind: "LINE",
  convo: "after_b5",
  speaker: "女A",
  text: "「あの、つかぬことをお伺いしますが、勇者様ですよね？\n助けていただいた上にお願いを言える立場ではありませんが、どうか……」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_004:GOTO": { id: "w1_after_b5_004:GOTO", kind: "GOTO", goto: "w1_after_b5_0045" },

w1_after_b5_0045: {
  id: "w1_after_b5_0045",
  kind: "LINE",
  convo: "after_b5",
  speaker: "女A",
  text:
    "「どうか、子供を助けてください！」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_0045:GOTO": { id: "w1_after_b5_0045:GOTO", kind: "GOTO", goto: "w1_after_b5_005" },

w1_after_b5_005: {
  id: "w1_after_b5_005",
  kind: "LINE",
  convo: "after_b5",
  speaker: "てべ猫",
  text: "「いいよ」",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_005:GOTO": { id: "w1_after_b5_005:GOTO", kind: "GOTO", goto: "w1_after_b5_006" },

w1_after_b5_006: {
  id: "w1_after_b5_006",
  kind: "LINE",
  convo: "after_b5",
  speaker: "ナレーション",
  text: "だから、なんで てべ猫が答えるんだよ。",
  ui: {
    bg: "CASTLE_OUT2",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42,
  },
},
"w1_after_b5_006:GOTO": { id: "w1_after_b5_006:GOTO", kind: "GOTO", goto: "w1_fadeout_to_forest_001" },

w1_fadeout_to_forest_001: {
  id: "w1_fadeout_to_forest_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_forest_001",
},

// ■ 森
w1_forest_001: {
  id: "w1_forest_001",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "なるほど。子供が森に入ったきり戻ってこないんですね。",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
  effects: [
    { type: "PLAY_BGM", key: "BGM05" },
    { type: "FADE_IN", ms: 700 },
  ],
},
"w1_forest_001:GOTO": { id: "w1_forest_001:GOTO", kind: "GOTO", goto: "w1_forest_002" },

w1_forest_002: {
  id: "w1_forest_002",
  kind: "LINE",
  convo: "forest",
  speaker: "女A",
  text: "「ええ。森の奥に遊びにいったまま……\nこの森も最近モンスターが増えてて、行ってはダメと言ったのに」",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_forest_002:GOTO": { id: "w1_forest_002:GOTO", kind: "GOTO", goto: "w1_forest_003" },

w1_forest_003: {
  id: "w1_forest_003",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫",
  text: "「森にもモンスターが増えてるんだね」",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_forest_003:GOTO": { id: "w1_forest_003:GOTO", kind: "GOTO", goto: "w1_forest_004" },

w1_forest_004: {
  id: "w1_forest_004",
  kind: "LINE",
  convo: "forest",
  speaker: "女A",
  text: "「はい。だから心配で……」",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_forest_004:GOTO": { id: "w1_forest_004:GOTO", kind: "GOTO", goto: "w1_forest_monster_001" },

// モンスター（元僧侶）登場
w1_forest_monster_001: {
  id: "w1_forest_monster_001",
  kind: "EFFECT",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元僧侶", centerRight: 0.1, rightY: -10, rightWidthPct: 42 },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_forest_005",
},

w1_forest_005: {
  id: "w1_forest_005",
  kind: "LINE",
  convo: "forest",
  speaker: "てべ猫驚き",
  text: "「うわっ、モンスター！」",
  ui: { bg: "FOREST", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元僧侶", centerRight: 0.1, rightY: -10, rightWidthPct: 42 },
},
"w1_forest_005:GOTO": { id: "w1_forest_005:GOTO", kind: "GOTO", goto: "w1_forest_006" },

w1_forest_006: {
  id: "w1_forest_006",
  kind: "LINE",
  convo: "forest",
  speaker: "ナレーション",
  text: "危ない！",
  ui: { bg: "FOREST", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元僧侶", centerRight: 0.1, rightY: -10, rightWidthPct: 42 },
},
"w1_forest_006:GOTO": { id: "w1_forest_006:GOTO", kind: "GOTO", goto: "w1_prebattle_006" },

    w1_prebattle_006: {
      id: "w1_prebattle_006",
      kind: "EFFECT",
      effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
      goto: "w1_deckbuild_005",
    },

w1_deckbuild_005: {
  id: "w1_deckbuild_005",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_005:GOTO": { id: "w1_deckbuild_005:GOTO", kind: "GOTO", goto: "w1_battle_005" },

// バトル
w1_battle_005: {
  id: "w1_battle_005",
  kind: "BATTLE",
  stageId: 5, 
  enemyId: "FORMER_PRIEST", 
  winGoto: "w1_after_b6_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 森
w1_after_b6_001: {
  id: "w1_after_b6_001",
  kind: "LINE",
  convo: "after_b6",
  speaker: "ナレーション",
  text: "ケガはないですか？",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
  effects: [{ type: "PLAY_BGM", key: "BGM05" }],
},
"w1_after_b6_001:GOTO": { id: "w1_after_b6_001:GOTO", kind: "GOTO", goto: "w1_after_b6_002" },

w1_after_b6_002: {
  id: "w1_after_b6_002",
  kind: "LINE",
  convo: "after_b6",
  speaker: "女A",
  text: "「はい、ありがとうございます」",
  ui: { bg: "FOREST", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_after_b6_002:GOTO": { id: "w1_after_b6_002:GOTO", kind: "GOTO", goto: "w1_after_b6_003" },

w1_after_b6_003: {
  id: "w1_after_b6_003",
  kind: "LINE",
  convo: "after_b6",
  speaker: "てべ猫残念",
  text: "「イッチって、ボクの心配しないよね。\nあーあ、ボクも心配されたいなー」",
  ui: { bg: "FOREST", left: "てべ猫残念", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_after_b6_003:GOTO": { id: "w1_after_b6_003:GOTO", kind: "GOTO", goto: "w1_after_b6_004" },

w1_after_b6_004: {
  id: "w1_after_b6_004",
  kind: "LINE",
  convo: "after_b6",
  speaker: "ナレーション",
  text: "そういうとこだぞ、てべ猫。",
  ui: { bg: "FOREST", left: "てべ猫残念", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_after_b6_004:GOTO": { id: "w1_after_b6_004:GOTO", kind: "GOTO", goto: "w1_fadeout_to_cavefront_001" },

w1_fadeout_to_cavefront_001: {
  id: "w1_fadeout_to_cavefront_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_cavefront_001",
},

// ■ 森・洞窟前
w1_cavefront_001: {
  id: "w1_cavefront_001",
  kind: "LINE",
  convo: "cavefront",
  speaker: "女A",
  text: "「着きました。あの建物です」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_001:GOTO": { id: "w1_cavefront_001:GOTO", kind: "GOTO", goto: "w1_cavefront_002" },

w1_cavefront_002: {
  id: "w1_cavefront_002",
  kind: "LINE",
  convo: "cavefront",
  speaker: "てべ猫",
  text: "「確か、ここって。盗賊のアジトじゃなかったっけ？」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_002:GOTO": { id: "w1_cavefront_002:GOTO", kind: "GOTO", goto: "w1_cavefront_003" },

w1_cavefront_003: {
  id: "w1_cavefront_003",
  kind: "LINE",
  convo: "cavefront",
  speaker: "女A",
  text: "「昔はそうでしたが、モンスターが増えて盗賊達も襲われたと聞きました」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_003:GOTO": { id: "w1_cavefront_003:GOTO", kind: "GOTO", goto: "w1_cavefront_004" },

w1_cavefront_004: {
  id: "w1_cavefront_004",
  kind: "LINE",
  convo: "cavefront",
  speaker: "てべ猫",
  text: "「待って！」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_004:GOTO": { id: "w1_cavefront_004:GOTO", kind: "GOTO", goto: "w1_cavefront_005" },

w1_cavefront_005: {
  id: "w1_cavefront_005",
  kind: "LINE",
  convo: "cavefront",
  speaker: "ナレーション",
  text: "どうした？",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_005:GOTO": { id: "w1_cavefront_005:GOTO", kind: "GOTO", goto: "w1_cavefront_006" },

w1_cavefront_006: {
  id: "w1_cavefront_006",
  kind: "LINE",
  convo: "cavefront",
  speaker: "てべ猫",
  text: "「あそこ、モンスターいる」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_006:GOTO": { id: "w1_cavefront_006:GOTO", kind: "GOTO", goto: "w1_cavefront_monster_001" },

w1_cavefront_monster_001: {
      id: "w1_cavefront_monster_001",
      kind: "EFFECT",
      ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 0.3, rightScale: 1.0, rightY: -75, rightWidthPct: 25, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
      effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1500 }],
      goto: "w1_cavefront_007",
    },

w1_cavefront_007: {
  id: "w1_cavefront_007",
  kind: "LINE",
  convo: "cavefront",
  speaker: "ナレーション",
  text: "ほんとだ！",
  ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 0.3, rightScale: 1.0, rightY: -75, rightWidthPct: 25, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront_007:GOTO": { id: "w1_cavefront_007:GOTO", kind: "GOTO", goto: "w1_cavefront_008" },

w1_cavefront_008: {
  id: "w1_cavefront_008",
  kind: "LINE",
  convo: "cavefront",
  speaker: "女A",
  text: "「ああ、モンスターが建物に向かってます！」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
},
"w1_cavefront_008:GOTO": { id: "w1_cavefront_008:GOTO", kind: "GOTO", goto: "w1_cavefront_0082" },

w1_cavefront_0082: {
      id: "w1_cavefront_0082",
      kind: "EFFECT",
      ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 0.3, rightScale: 1.0, rightY: -75, rightWidthPct: 25, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
      effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 300 }],
      goto: "w1_cavefront_0085",
    },

w1_cavefront_0085: {
      id: "w1_cavefront_0085",
      kind: "EFFECT",
      ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 1.0, rightScale: 1.0, rightY: -110, rightWidthPct: 20, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
      effects: [{ type: "WAIT", ms: 300 }],
      goto: "w1_cavefront_009",
    },

w1_cavefront_009: {
  id: "w1_cavefront_009",
  kind: "LINE",
  convo: "cavefront",
  speaker: "ナレーション",
  text: "行くぞ、てべ猫！",
  ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 1.0, rightScale: 1.0, rightY: -110, rightWidthPct: 20, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront_009:GOTO": { id: "w1_cavefront_009:GOTO", kind: "GOTO", goto: "w1_cavefront_010" },

w1_cavefront_010: {
  id: "w1_cavefront_010",
  kind: "LINE",
  convo: "cavefront",
  speaker: "てべ猫",
  text: "「アイサー！」",
  ui: { bg: "FOREST_CAVE", right: "元盗賊", centerRight: 1.0, rightScale: 1.0, rightY: -110, rightWidthPct: 20, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront_010:GOTO": { id: "w1_cavefront_010:GOTO", kind: "GOTO", goto: "w1_prebattle_007" },


    w1_prebattle_007: {
      id: "w1_prebattle_007",
      kind: "EFFECT",
      effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
      goto: "w1_deckbuild_006",
    },

w1_deckbuild_006: {
  id: "w1_deckbuild_006",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" },{ type: "PLAY_BGM", key: "battle" }],
},
"w1_deckbuild_006:GOTO": { id: "w1_deckbuild_006:GOTO", kind: "GOTO", goto: "w1_battle_006" },

// バトル
w1_battle_006: {
  id: "w1_battle_006",
  kind: "BATTLE",
  stageId: 6, 
  enemyId: "FORMER_BANDIT", 
  winGoto: "w1_after_b7_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 森
w1_after_b7_001: {
  id: "w1_after_b7_001",
  kind: "LINE",
  convo: "after_b7",
  speaker: "ナレーション",
  text: "よし、倒した！ 子供は！？",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "女A", centerRight: 0.1, rightScale: 1.0, rightY: -10, rightWidthPct: 42, },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }],
},
"w1_after_b7_001:GOTO": { id: "w1_after_b7_001:GOTO", kind: "GOTO", goto: "w1_after_b7_children_002" },

w1_after_b7_children_002: {
  id: "w1_after_b7_children_002",
  kind: "LINE",
  convo: "after_b7",
  speaker: "子供",
  text: "「ママ―！」",
  ui: { bg: "FOREST_CAVE", right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30, left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b7_children_002:GOTO": { id: "w1_after_b7_children_002:GOTO", kind: "GOTO", goto: "w1_after_b7_002" },

w1_after_b7_002: {
  id: "w1_after_b7_002",
  kind: "LINE",
  convo: "after_b7",
  speaker: "女A左",
  text: "「ああ、無事だったのね」",
  ui: { bg: "FOREST_CAVE", left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_after_b7_002:GOTO": { id: "w1_after_b7_002:GOTO", kind: "GOTO", goto: "w1_after_b7_003" },

w1_after_b7_003: {
  id: "w1_after_b7_003",
  kind: "LINE",
  convo: "after_b7",
  speaker: "ナレーション",
  text: "良かった",
  ui: { bg: "FOREST_CAVE", left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30 },
},
"w1_after_b7_003:GOTO": { id: "w1_after_b7_003:GOTO", kind: "GOTO", goto: "w1_after_b7_004" },

w1_after_b7_004: {
  id: "w1_after_b7_004",
  kind: "LINE",
  convo: "after_b7",
  speaker: "てべ猫",
  text: "「そうだね。でも、ダメって言われたのにどうして洞窟に来たんだい？」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30 },
},
"w1_after_b7_004:GOTO": { id: "w1_after_b7_004:GOTO", kind: "GOTO", goto: "w1_after_b7_005" },

w1_after_b7_005: {
  id: "w1_after_b7_005",
  kind: "LINE",
  convo: "after_b7",
  speaker: "子供",
  text: "「……ごめんなさい」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30 },
},
"w1_after_b7_005:GOTO": { id: "w1_after_b7_005:GOTO", kind: "GOTO", goto: "w1_after_b7_006" },

w1_after_b7_006: {
  id: "w1_after_b7_006",
  kind: "LINE",
  convo: "after_b7",
  speaker: "女A左",
  text: "「そうよ！ あれほど危ないって言ったのに……！」",
  ui: { bg: "FOREST_CAVE", left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_after_b7_006:GOTO": { id: "w1_after_b7_006:GOTO", kind: "GOTO", goto: "w1_after_b7_007" },

w1_after_b7_007: {
  id: "w1_after_b7_007",
  kind: "LINE",
  convo: "after_b7",
  speaker: "子供",
  text: "「ママ、これ……」",
  ui: { bg: "FOREST_CAVE", left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_after_b7_007:GOTO": { id: "w1_after_b7_007:GOTO", kind: "GOTO", goto: "w1_flower_001" },

// ■ 森で花冠
w1_flower_001: {
      id: "w1_flower_001",
      kind: "EFFECT",
      ui: { bg: "FOREST_CAVE",right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30}, 
      effects: [{ type: "PLAY_BGM", key: "BGM06" }, { type: "FADE_IN", ms: 700 },{ type: "WAIT", ms: 1600 }],
      goto: "w1_flower_002",
    },

w1_flower_002: {
  id: "w1_flower_002",
  kind: "LINE",
  convo: "flower",
  speaker: "女A左",
  text: "「え？ 花の冠？」",
  ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_flower_002:GOTO": { id: "w1_flower_002:GOTO", kind: "GOTO", goto: "w1_flower_003" },

w1_flower_003: {
  id: "w1_flower_003",
  kind: "LINE",
  convo: "flower",
  speaker: "子供花",
  text: "「ママ……お仕事もおうちのことも、ひとりで頑張ってて……」",
  ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_flower_003:GOTO": { id: "w1_flower_003:GOTO", kind: "GOTO", goto: "w1_flower_0035" },

w1_flower_0035: {
  id: "w1_flower_0035",
  kind: "LINE",
  convo: "flower",
  speaker: "子供花",
  text: "「だから、お姫さまにしてあげたかったの……ごめんなさい」",
  ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_flower_0035:GOTO": { id: "w1_flower_0035:GOTO", kind: "GOTO", goto: "w1_flower_004" },

w1_flower_004: {
  id: "w1_flower_004",
  kind: "LINE",
  convo: "flower",
  speaker: "女A左",
  text: "「……もう……こんなことされたら、怒れないじゃない……」",
  ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_flower_004:GOTO": { id: "w1_flower_004:GOTO", kind: "GOTO", goto: "w1_flower_0045" },

w1_flower_0045: {
  id: "w1_flower_0045",
  kind: "LINE",
  convo: "flower",
  speaker: "女A左",
  text: "「ありがとうね」",
  ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
},
"w1_flower_0045:GOTO": { id: "w1_flower_0045:GOTO", kind: "GOTO", goto: "w1_flower_0047" },

w1_flower_0047: {
      id: "w1_flower_0047",
      kind: "EFFECT",
      ui: { bg: "FOREST_CAVE",left: "女A左", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 42, right: "子供花", centerRight: 0.35, rightScale: 1.0, rightY: -70, rightWidthPct: 30},
      effects: [{ type: "WAIT", ms: 1500 },{ type: "FADE_OUT", ms: 500 }],
      goto: "w1_flower_005",
    },

w1_flower_005: {
  id: "w1_flower_005",
  kind: "LINE",
  convo: "flower",
  speaker: "ナレーション",
  text: "……",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "FADE_IN", ms: 700 },{ type: "WAIT", ms: 1000 }],
},
"w1_flower_005:GOTO": { id: "w1_flower_005:GOTO", kind: "GOTO", goto: "w1_cavefront2_001" },

// ■ 森・洞窟前
w1_cavefront2_001: {
  id: "w1_cavefront2_001",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫",
  text: "「どうしたの、イッチ？」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_001:GOTO": { id: "w1_cavefront2_001:GOTO", kind: "GOTO", goto: "w1_cavefront2_002" },

w1_cavefront2_002: {
  id: "w1_cavefront2_002",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "ナレーション",
  text: "いや、俺さ……なんで医者になったんだっけなーって……",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_002:GOTO": { id: "w1_cavefront2_002:GOTO", kind: "GOTO", goto: "w1_cavefront2_003" },

w1_cavefront2_003: {
  id: "w1_cavefront2_003",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫",
  text: "「なんで、お医者さんになったの？」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_003:GOTO": { id: "w1_cavefront2_003:GOTO", kind: "GOTO", goto: "w1_cavefront2_004" },

w1_cavefront2_004: {
  id: "w1_cavefront2_004",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "ナレーション",
  text: "こういうの、見たかったんだよ。",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_004:GOTO": { id: "w1_cavefront2_004:GOTO", kind: "GOTO", goto: "w1_cavefront2_005" },

w1_cavefront2_005: {
  id: "w1_cavefront2_005",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫",
  text: "「それは、良いね」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_005:GOTO": { id: "w1_cavefront2_005:GOTO", kind: "GOTO", goto: "w1_cavefront2_006" },

w1_cavefront2_006: {
  id: "w1_cavefront2_006",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "ナレーション",
  text: "……ちょっと魔王討伐、やる気でてきたかも。",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_006:GOTO": { id: "w1_cavefront2_006:GOTO", kind: "GOTO", goto: "w1_cavefront2_007" },

w1_cavefront2_007: {
  id: "w1_cavefront2_007",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫喜び2",
  text: "「それは、嬉しいね」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫喜び2", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_007:GOTO": { id: "w1_cavefront2_007:GOTO", kind: "GOTO", goto: "w1_cavefront2_008" },

w1_cavefront2_008: {
  id: "w1_cavefront2_008",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "ナレーション",
  text: "てべ猫、どうやって魔王のところへ行くんだ？",
  ui: { bg: "FOREST_CAVE", left: "てべ猫喜び2", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_008:GOTO": { id: "w1_cavefront2_008:GOTO", kind: "GOTO", goto: "w1_cavefront2_009" },

w1_cavefront2_009: {
  id: "w1_cavefront2_009",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫",
  text: "「魔王領は海の向こうにあるよ」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_009:GOTO": { id: "w1_cavefront2_009:GOTO", kind: "GOTO", goto: "w1_cavefront2_010" },

w1_cavefront2_010: {
  id: "w1_cavefront2_010",
  kind: "LINE",
  convo: "cavefront2",
  speaker: "てべ猫",
  text: "「まずは、船に乗るために港町へ行こう」",
  ui: { bg: "FOREST_CAVE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_cavefront2_010:GOTO": { id: "w1_cavefront2_010:GOTO", kind: "GOTO", goto: "w1_to_port_001" },

w1_to_port_001: {
  id: "w1_to_port_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "PLAY_SE", key: "SE01_FOOTSTEP" },
    { type: "WAIT", ms: 1000 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_bridge_001",
},

//  橋（壊れてる）
w1_bridge_001: {
  id: "w1_bridge_001",
  kind: "EFFECT",
  ui: {
    bg: "BRIDGE_BROKEN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [
    { type: "PLAY_BGM", key: "BGM01" },
    { type: "PLAY_SE", key: "SE30_RIVER" }, 
    { type: "FADE_IN", ms: 700 },
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_bridge_002",
},

w1_bridge_002: {
  id: "w1_bridge_002",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫",
  text: "「この先の橋を渡ると砂漠があって、そこを越えると港町に着くよ」",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_002:GOTO": { id: "w1_bridge_002:GOTO", kind: "GOTO", goto: "w1_bridge_003" },

w1_bridge_003: {
  id: "w1_bridge_003",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "なぁ、てべ猫。橋、壊れてないか？",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_003:GOTO": { id: "w1_bridge_003:GOTO", kind: "GOTO", goto: "w1_bridge_004" },

w1_bridge_004: {
  id: "w1_bridge_004",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫",
  text: "「本当だ。これじゃ向こうへ行けないね」",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_004:GOTO": { id: "w1_bridge_004:GOTO", kind: "GOTO", goto: "w1_bridge_005" },

w1_bridge_005: {
  id: "w1_bridge_005",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "でも川はそんなに深くないから、頑張れば渡れるんじゃないか？",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_005:GOTO": { id: "w1_bridge_005:GOTO", kind: "GOTO", goto: "w1_bridge_006" },

w1_bridge_006: {
  id: "w1_bridge_006",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫",
  text: "「これは、渡れないね」",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_006:GOTO": { id: "w1_bridge_006:GOTO", kind: "GOTO", goto: "w1_bridge_007" },

w1_bridge_007: {
  id: "w1_bridge_007",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "いや、流れも速くないから渡れｒ……",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_007:GOTO": { id: "w1_bridge_007:GOTO", kind: "GOTO", goto: "w1_bridge_008" },

w1_bridge_008: {
  id: "w1_bridge_008",
  kind: "LINE",
  convo: "bridge",
  speaker: "てべ猫怒り",
  text: "「猫だから濡れたくないの！」",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫怒り", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_008:GOTO": { id: "w1_bridge_008:GOTO", kind: "GOTO", goto: "w1_bridge_009" },

w1_bridge_009: {
  id: "w1_bridge_009",
  kind: "EFFECT",
  ui: { bg: "BRIDGE_BROKEN" },
  effects: [
    { type: "PLAY_SE", key: "SE06_PYUU" }, 
    { type: "FADE_OUT", ms: 400 },
    { type: "WAIT", ms: 100 },
    { type: "FADE_IN", ms: 800 }, 
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_bridge_010",
},

w1_bridge_010: {
  id: "w1_bridge_010",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "ええ……",
  ui: { bg: "BRIDGE_BROKEN" },
},
"w1_bridge_010:GOTO": { id: "w1_bridge_010:GOTO", kind: "GOTO", goto: "w1_bridge_0101" },

w1_bridge_0101: {
  id: "w1_bridge_0101",
  kind: "LINE",
  convo: "bridge",
  speaker: "ナレーション",
  text: "って、どこ行くんだよ、てべ猫！？",
  ui: { bg: "BRIDGE_BROKEN" },
},
"w1_bridge_0101:GOTO": { id: "w1_bridge_0101:GOTO", kind: "GOTO", goto: "w1_to_smithy_001" },

w1_to_smithy_001: {
  id: "w1_to_smithy_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_smithy_001",
},

// 鍛冶場
w1_smithy_001: {
  id: "w1_smithy_001",
  kind: "EFFECT",
  ui: {bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
  },
  effects: [{ type: "FADE_IN", ms: 500 },{ type: "PLAY_SE", key: "SE08_CARPENTER" },{ type: "WAIT", ms: 2000 }],
  goto: "w1_smithy_002",
},

w1_smithy_002: {
  id: "w1_smithy_002",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「たのもーー！」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE07_DOOR" }], 
},
"w1_smithy_002:GOTO": { id: "w1_smithy_002:GOTO", kind: "GOTO", goto: "w1_smithy_004" },

w1_smithy_004: {
  id: "w1_smithy_004",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "ちょ、待てって！ てべ猫！",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_004:GOTO": { id: "w1_smithy_004:GOTO", kind: "GOTO", goto: "w1_smithy_005" },

w1_smithy_005: {
  id: "w1_smithy_005",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「騒々しいな」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_005:GOTO": { id: "w1_smithy_005:GOTO", kind: "GOTO", goto: "w1_smithy_0055" },

w1_smithy_0055: {
  id: "w1_smithy_0055",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「おう？ なんだ、てべ猫か。久しぶりだな。\nそれと……お前、勇者か？」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0055:GOTO": { id: "w1_smithy_0055:GOTO", kind: "GOTO", goto: "w1_smithy_006" },

w1_smithy_006: {
  id: "w1_smithy_006",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "はい。すいません、お邪魔します。\nてべ猫、知り合い？",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_006:GOTO": { id: "w1_smithy_006:GOTO", kind: "GOTO", goto: "w1_smithy_007" },

w1_smithy_007: {
  id: "w1_smithy_007",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「この人はね、王国一の鍛冶師だよ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_007:GOTO": { id: "w1_smithy_007:GOTO", kind: "GOTO", goto: "w1_smithy_008" },

w1_smithy_008: {
  id: "w1_smithy_008",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「誉めてもなんも出ねーぞ。\nで、今日は何しに来た？」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_008:GOTO": { id: "w1_smithy_008:GOTO", kind: "GOTO", goto: "w1_smithy_009" },

w1_smithy_009: {
  id: "w1_smithy_009",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「川にかかってる橋が壊れててさ、直して欲しいんだ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_009:GOTO": { id: "w1_smithy_009:GOTO", kind: "GOTO", goto: "w1_smithy_010" },

w1_smithy_010: {
  id: "w1_smithy_010",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「ゴメンだね。俺は忙しいんだ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_010:GOTO": { id: "w1_smithy_010:GOTO", kind: "GOTO", goto: "w1_smithy_011" },

w1_smithy_011: {
  id: "w1_smithy_011",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「そこをお願い！ 君にしかできないんだ。勇者を助けてよ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_011:GOTO": { id: "w1_smithy_011:GOTO", kind: "GOTO", goto: "w1_smithy_012" },

w1_smithy_012: {
  id: "w1_smithy_012",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「……ふぅん、勇者ね……」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_012:GOTO": { id: "w1_smithy_012:GOTO", kind: "GOTO", goto: "w1_smithy_013" },

w1_smithy_013: {
  id: "w1_smithy_013",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_013:GOTO": { id: "w1_smithy_013:GOTO", kind: "GOTO", goto: "w1_smithy_014" },

w1_smithy_014: {
  id: "w1_smithy_014",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「……勇者のお前、魔王を倒せるのか？」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_014:GOTO": { id: "w1_smithy_014:GOTO", kind: "GOTO", goto: "w1_smithy_015" },

w1_smithy_015: {
  id: "w1_smithy_015",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "え……と、どうですかね？",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_015:GOTO": { id: "w1_smithy_015:GOTO", kind: "GOTO", goto: "w1_smithy_016" },

w1_smithy_016: {
  id: "w1_smithy_016",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「勝てるかどうかも分からないで、魔王討伐に行くつもりか？」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_016:GOTO": { id: "w1_smithy_016:GOTO", kind: "GOTO", goto: "w1_smithy_017" },

w1_smithy_017: {
  id: "w1_smithy_017",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "まぁ……なんというか、さっき困ってる人を見ちゃったんですよね。",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_017:GOTO": { id: "w1_smithy_017:GOTO", kind: "GOTO", goto: "w1_smithy_0175" },

w1_smithy_0175: {
  id: "w1_smithy_0175",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "この世界にはモンスターがいて、それがみんなを困らせてる。\nなんか俺の住む世界も一緒ってゆーか、",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0175:GOTO": { id: "w1_smithy_0175:GOTO", kind: "GOTO", goto: "w1_smithy_0176" },

w1_smithy_0176: {
  id: "w1_smithy_0176",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "俺も、周りに病気で困っている人がいて、\nそういう人をなんとかできないかってずっと思ってて……",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0176:GOTO": { id: "w1_smithy_0176:GOTO", kind: "GOTO", goto: "w1_smithy_0177" },

w1_smithy_0177: {
  id: "w1_smithy_0177",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "なぜ俺が勇者なんだって気持ちはありますけど、なんか選ばれちゃったんで、\nできることはやってみようかな、と。",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0177:GOTO": { id: "w1_smithy_0177:GOTO", kind: "GOTO", goto: "w1_smithy_0178" },

w1_smithy_0178: {
  id: "w1_smithy_0178",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "なんかうまく言えないですけど……そんな感じです。",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0178:GOTO": { id: "w1_smithy_0178:GOTO", kind: "GOTO", goto: "w1_smithy_018" },

w1_smithy_018: {
  id: "w1_smithy_018",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「ふん……」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_018:GOTO": { id: "w1_smithy_018:GOTO", kind: "GOTO", goto: "w1_smithy_0185" },

w1_smithy_0185: {
  id: "w1_smithy_0185",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「条件がある」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_0185:GOTO": { id: "w1_smithy_0185:GOTO", kind: "GOTO", goto: "w1_smithy_019" },

w1_smithy_019: {
  id: "w1_smithy_019",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「条件？」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_019:GOTO": { id: "w1_smithy_019:GOTO", kind: "GOTO", goto: "w1_smithy_020" },

w1_smithy_020: {
  id: "w1_smithy_020",
  kind: "LINE",
  convo: "smithy",
  speaker: "鍛冶師",
  text: "「橋を直そうにも、モンスターがいるんじゃ作業ができねぇ。\nそうだな。２匹ほど倒せば十分だろ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_020:GOTO": { id: "w1_smithy_020:GOTO", kind: "GOTO", goto: "w1_smithy_021" },

w1_smithy_021: {
  id: "w1_smithy_021",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「いいだろう」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_021:GOTO": { id: "w1_smithy_021:GOTO", kind: "GOTO", goto: "w1_smithy_022" },

w1_smithy_022: {
  id: "w1_smithy_022",
  kind: "LINE",
  convo: "smithy",
  speaker: "ナレーション",
  text: "だから、なんでお前が答えるんだよ。",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_022:GOTO": { id: "w1_smithy_022:GOTO", kind: "GOTO", goto: "w1_smithy_023" },

w1_smithy_023: {
  id: "w1_smithy_023",
  kind: "LINE",
  convo: "smithy",
  speaker: "てべ猫右",
  text: "「イッチ、さっそくモンスター倒しに行くよ！」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.14, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_023:GOTO": { id: "w1_smithy_023:GOTO", kind: "GOTO", goto: "w1_smithy_024" },

w1_smithy_024: {
  id: "w1_smithy_024",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_prebattle_008",
},

// バトル8（1匹目）
w1_prebattle_008: {
  id: "w1_prebattle_008",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_008",
},

w1_deckbuild_008: {
  id: "w1_deckbuild_008",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_008:GOTO": { id: "w1_deckbuild_008:GOTO", kind: "GOTO", goto: "w1_battle_008" },

w1_battle_008: {
  id: "w1_battle_008",
  kind: "BATTLE",
  stageId: 7,
  enemyId: "FORMER_WARRIOR", 
  winGoto: "w1_bridge_after_b8_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_bridge_after_b8_001: {
  id: "w1_bridge_after_b8_001",
  kind: "LINE",
  convo: "bridge_after_b8",
  speaker: "ナレーション",
  text: "よし、１匹倒した！",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }, { type: "FADE_IN", ms: 500 }],
},
"w1_bridge_after_b8_001:GOTO": { id: "w1_bridge_after_b8_001:GOTO", kind: "GOTO", goto: "w1_bridge_after_b8_002" },

w1_bridge_after_b8_002: {
  id: "w1_bridge_after_b8_002",
  kind: "LINE",
  convo: "bridge_after_b8",
  speaker: "てべ猫",
  text: "「じゃあ次、行ってみよう！」",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_bridge_after_b8_002:GOTO": { id: "w1_bridge_after_b8_002:GOTO", kind: "GOTO", goto: "w1_prebattle_009" },

//  バトル9（2匹目）
w1_prebattle_009: {
  id: "w1_prebattle_009",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_009",
},

w1_deckbuild_009: {
  id: "w1_deckbuild_009",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_009:GOTO": { id: "w1_deckbuild_009:GOTO", kind: "GOTO", goto: "w1_battle_009" },

w1_battle_009: {
  id: "w1_battle_009",
  kind: "BATTLE",
  stageId: 9,
  enemyId: "FORMER_MAGE", 
  winGoto: "w1_smithy_return_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

//  鍛冶場
w1_smithy_return_001: {
  id: "w1_smithy_return_001",
  kind: "EFFECT",
  ui: { bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36, },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }, { type: "FADE_IN", ms: 400 },{ type: "WAIT", ms: 800 }],
  goto: "w1_smithy_return_002",
},

w1_smithy_return_002: {
  id: "w1_smithy_return_002",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "てべ猫右",
  text: "「たのもーー！」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE07_DOOR" }],
},
"w1_smithy_return_002:GOTO": { id: "w1_smithy_return_002:GOTO", kind: "GOTO", goto: "w1_smithy_return_004" },

w1_smithy_return_004: {
  id: "w1_smithy_return_004",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "鍛冶師",
  text: "「もう倒してきたのか！ さすが勇者だな」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_004:GOTO": { id: "w1_smithy_return_004:GOTO", kind: "GOTO", goto: "w1_smithy_return_005" },

w1_smithy_return_005: {
  id: "w1_smithy_return_005",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "ナレーション",
  text: "じゃあ、橋を直していただけるんですね？",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_005:GOTO": { id: "w1_smithy_return_005:GOTO", kind: "GOTO", goto: "w1_smithy_return_006" },

w1_smithy_return_006: {
  id: "w1_smithy_return_006",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "鍛冶師",
  text: "「いや、まだだ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_006:GOTO": { id: "w1_smithy_return_006:GOTO", kind: "GOTO", goto: "w1_smithy_return_007" },

w1_smithy_return_007: {
  id: "w1_smithy_return_007",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "てべ猫右",
  text: "「えー！ なんでさ！？ ちゃんとモンスター倒してきたのに」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_007:GOTO": { id: "w1_smithy_return_007:GOTO", kind: "GOTO", goto: "w1_smithy_return_008" },

w1_smithy_return_008: {
  id: "w1_smithy_return_008",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "鍛冶師",
  text: "「やらないんじゃねぇ、やれないんだ」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_008:GOTO": { id: "w1_smithy_return_008:GOTO", kind: "GOTO", goto: "w1_smithy_return_009" },

w1_smithy_return_009: {
  id: "w1_smithy_return_009",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "ナレーション",
  text: "どういう意味ですか？",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_009:GOTO": { id: "w1_smithy_return_009:GOTO", kind: "GOTO", goto: "w1_smithy_return_010" },

w1_smithy_return_010: {
  id: "w1_smithy_return_010",
  kind: "LINE",
  convo: "smithy_return",
  speaker: "鍛冶師",
  text: "「橋に行けば、分かる」",
  ui: {
    bg: "SMITHY", left: "鍛冶師", centerLeft: 0.12, leftScale: 1.0, leftY: -10, leftWidthPct: 36,
    right: "てべ猫右", centerRight: 0.05, rightScale: 1.05, rightY: -250, rightWidthPct: 40,
  },
},
"w1_smithy_return_010:GOTO": { id: "w1_smithy_return_010:GOTO", kind: "GOTO", goto: "w1_to_bridge_monster_001" },

w1_to_bridge_monster_001: {
  id: "w1_to_bridge_monster_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_bridge_monster_001",
},

// 橋
w1_bridge_monster_001: {
  id: "w1_bridge_monster_001",
  kind: "EFFECT",
  ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
  effects: [
    { type: "PLAY_SE", key: "SE30_RIVER" },
    { type: "WAIT", ms: 1000 }],
  goto: "w1_bridge_monster_002",
},

w1_bridge_monster_002: {
  id: "w1_bridge_monster_002",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "ナレーション",
  text: "橋まで来ましたけど……？",
  ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_monster_002:GOTO": { id: "w1_bridge_monster_002:GOTO", kind: "GOTO", goto: "w1_bridge_monster_003" },

w1_bridge_monster_003: {
  id: "w1_bridge_monster_003",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "てべ猫",
  text: "「別になにもないよね」",
  ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_monster_003:GOTO": { id: "w1_bridge_monster_003:GOTO", kind: "GOTO", goto: "w1_bridge_monster_004" },

w1_bridge_monster_004: {
  id: "w1_bridge_monster_004",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "鍛冶師",
  text: "「橋に近づいてみろ」",
  ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_monster_004:GOTO": { id: "w1_bridge_monster_004:GOTO", kind: "GOTO", goto: "w1_bridge_monster_005" },

w1_bridge_monster_005: {
  id: "w1_bridge_monster_005",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "ナレーション",
  text: "え、橋に？",
  ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_monster_005:GOTO": { id: "w1_bridge_monster_005:GOTO", kind: "GOTO", goto: "w1_bridge_monster_006" },

w1_bridge_monster_006: {
  id: "w1_bridge_monster_006",
  kind: "EFFECT",
  ui: {
    bg: "BRIDGE_BROKEN",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "橋のモンスター",
    centerRight: 0.3,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 43,
  },
  effects: [
    { type: "PLAY_SE", key: "SE05_MONSTER" },
    { type: "PLAY_BGM", key: "BGM04" },
    { type: "WAIT", ms: 800 },
  ],
  goto: "w1_bridge_monster_007",
},

w1_bridge_monster_007: {
  id: "w1_bridge_monster_007",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "ナレーション",
  text: "ぎゃーーー！",
  ui: { bg: "BRIDGE_BROKEN", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "橋のモンスター", centerRight: 0.3, rightY: -5, rightWidthPct: 43 },
},
"w1_bridge_monster_007:GOTO": { id: "w1_bridge_monster_007:GOTO", kind: "GOTO", goto: "w1_bridge_monster_008" },

w1_bridge_monster_008: {
  id: "w1_bridge_monster_008",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "鍛冶師",
  text: "「橋がモンスター化してんだよ。きっと魔素の淀みがひどいんだな」",
  ui: { bg: "BRIDGE_BROKEN", left: "鍛冶師", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 36, 
    right: "橋のモンスター", centerRight: 0.3, rightY: -5, rightWidthPct: 43 },
},
"w1_bridge_monster_008:GOTO": { id: "w1_bridge_monster_008:GOTO", kind: "GOTO", goto: "w1_bridge_monster_009" },

w1_bridge_monster_009: {
  id: "w1_bridge_monster_009",
  kind: "LINE",
  convo: "bridge_monster",
  speaker: "ナレーション",
  text: "先に言ってくださいよ！",
  ui: { bg: "BRIDGE_BROKEN", left: "鍛冶師", centerLeft: 0.1, leftScale: 1.0, leftY: -10, leftWidthPct: 36, 
    right: "橋のモンスター", centerRight: 0.3, rightY: -5, rightWidthPct: 43 },
},
"w1_bridge_monster_009:GOTO": { id: "w1_bridge_monster_009:GOTO", kind: "GOTO", goto: "w1_prebattle_011" },

w1_prebattle_011: {
  id: "w1_prebattle_011",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 } ],
  goto: "w1_deckbuild_011",
},

w1_deckbuild_011: {
  id: "w1_deckbuild_011",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_011:GOTO": { id: "w1_deckbuild_011:GOTO", kind: "GOTO", goto: "w1_battle_011" },

// 橋のモンスターとバトル
w1_battle_011: {
  id: "w1_battle_011",
  kind: "BATTLE",
  stageId: 10,
  enemyId: "BRIDGE_MONSTER", 
  winGoto: "w1_bridge_after_b11_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 橋のモンスター撃破後
w1_bridge_after_b11_001: {
  id: "w1_bridge_after_b11_001",
  kind: "EFFECT",
 ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
  effects: [
    { type: "FADE_IN", ms: 500 },
    { type: "PLAY_BGM", key: "BGM01" },
    { type: "WAIT", ms: 500 },
  ],
  goto: "w1_bridge_after_b11_002",
},

w1_bridge_after_b11_002: {
  id: "w1_bridge_after_b11_002",
  kind: "LINE",
  convo: "bridge_after_b11",
  speaker: "鍛冶師",
  text: "「マジか、倒しちまいやがった！」",
   ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_after_b11_002:GOTO": { id: "w1_bridge_after_b11_002:GOTO", kind: "GOTO", goto: "w1_bridge_after_b11_003" },

w1_bridge_after_b11_003: {
  id: "w1_bridge_after_b11_003",
  kind: "LINE",
  convo: "bridge_after_b11",
  speaker: "ナレーション",
  text: "物までモンスター化するんだな……",
   ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_after_b11_003:GOTO": { id: "w1_bridge_after_b11_003:GOTO", kind: "GOTO", goto: "w1_bridge_after_b11_004" },

w1_bridge_after_b11_004: {
  id: "w1_bridge_after_b11_004",
  kind: "LINE",
  convo: "bridge_after_b11",
  speaker: "てべ猫",
  text: "「これで橋を修理できるよね？」",
   ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_after_b11_004:GOTO": { id: "w1_bridge_after_b11_004:GOTO", kind: "GOTO", goto: "w1_bridge_after_b11_005" },

w1_bridge_after_b11_005: {
  id: "w1_bridge_after_b11_005",
  kind: "LINE",
  convo: "bridge_after_b11",
  speaker: "鍛冶師",
  text: "「おお、任せとけ！\nちゃっちゃとやっちまうから、ちょっと待っててくれ」",
   ui: { 
    bg: "BRIDGE_BROKEN", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_after_b11_005:GOTO": { id: "w1_bridge_after_b11_005:GOTO", kind: "GOTO", goto: "w1_bridge_repair_001" },

w1_bridge_repair_001: {
  id: "w1_bridge_repair_001",
  kind: "EFFECT",
  ui: { bg: "BLACK" },
  effects: [
    { type: "PLAY_SE", key: "SE08_CARPENTER" }, 
    { type: "WAIT", ms: 3000 },
    { type: "FADE_OUT", ms: 1000 },
  ],
  goto: "w1_bridge_fixed_001",
},

// 橋（修理後）
w1_bridge_fixed_001: {
  id: "w1_bridge_fixed_001",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "鍛冶師",
  text: "「おっしゃ、できたぞ！」",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
  effects: [{ type: "FADE_IN", ms: 700 }],
},
"w1_bridge_fixed_001:GOTO": { id: "w1_bridge_fixed_001:GOTO", kind: "GOTO", goto: "w1_bridge_fixed_003" },

w1_bridge_fixed_003: {
  id: "w1_bridge_fixed_003",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "てべ猫喜び",
  text: "「ありがとー！」",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫喜び", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_fixed_003:GOTO": { id: "w1_bridge_fixed_003:GOTO", kind: "GOTO", goto: "w1_bridge_fixed_004" },

w1_bridge_fixed_004: {
  id: "w1_bridge_fixed_004",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "ナレーション",
  text: "すごい。あっという間でしたね。",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫喜び", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_fixed_004:GOTO": { id: "w1_bridge_fixed_004:GOTO", kind: "GOTO", goto: "w1_bridge_fixed_005" },

w1_bridge_fixed_005: {
  id: "w1_bridge_fixed_005",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "鍛冶師",
  text: "「おうよ。プロだからな」",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_fixed_005:GOTO": { id: "w1_bridge_fixed_005:GOTO", kind: "GOTO", goto: "w1_bridge_fixed_006" },

w1_bridge_fixed_006: {
  id: "w1_bridge_fixed_006",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "てべ猫",
  text: "「さすがだね。じゃあ先を急ごう」",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_fixed_006:GOTO": { id: "w1_bridge_fixed_006:GOTO", kind: "GOTO", goto: "w1_bridge_fixed_007" },

w1_bridge_fixed_007: {
  id: "w1_bridge_fixed_007",
  kind: "LINE",
  convo: "bridge_fixed",
  speaker: "鍛冶師",
  text: "「気をつけてけよ」",
  ui: { bg: "BRIDGE_FIXED", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
    right: "鍛冶師", centerRight: 0.05, rightY: -10, rightWidthPct: 36 },
},
"w1_bridge_fixed_007:GOTO": { id: "w1_bridge_fixed_007:GOTO", kind: "GOTO", goto: "w1_after_bridge_fixed_fade_001" },

w1_after_bridge_fixed_fade_001: {
  id: "w1_after_bridge_fixed_fade_001",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE01_FOOTSTEP" },
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 1500 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_desert_001",
},

//  砂漠
w1_desert_001: {
  id: "w1_desert_001",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_BGM", key: "BGM17" }, { type: "FADE_IN", ms: 700 },
    { type: "WAIT", ms: 2000 },
  ],
  goto: "w1_desert_002",
},

w1_desert_002: {
  id: "w1_desert_002",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「暑い……暑いよ、イッチ～……」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_002:GOTO": { id: "w1_desert_002:GOTO", kind: "GOTO", goto: "w1_desert_003" },

w1_desert_003: {
  id: "w1_desert_003",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "うるせぇなぁ。俺も暑いよ。",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_003:GOTO": { id: "w1_desert_003:GOTO", kind: "GOTO", goto: "w1_desert_004" },

w1_desert_004: {
  id: "w1_desert_004",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「砂漠の暑さは……ネコにはキツいのだ」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_004:GOTO": { id: "w1_desert_004:GOTO", kind: "GOTO", goto: "w1_desert_005" },

w1_desert_005: {
  id: "w1_desert_005",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "なぁ、本当にこっちで合ってるんだよな？",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_005:GOTO": { id: "w1_desert_005:GOTO", kind: "GOTO", goto: "w1_desert_006" },

w1_desert_006: {
  id: "w1_desert_006",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「ん～……」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_006:GOTO": { id: "w1_desert_006:GOTO", kind: "GOTO", goto: "w1_desert_007" },

w1_desert_007: {
  id: "w1_desert_007",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "おい、てべ猫？",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_007:GOTO": { id: "w1_desert_007:GOTO", kind: "GOTO", goto: "w1_desert_008" },

w1_desert_008: {
  id: "w1_desert_008",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「合ってる～……はず～……」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_008:GOTO": { id: "w1_desert_008:GOTO", kind: "GOTO", goto: "w1_desert_009" },

w1_desert_009: {
  id: "w1_desert_009",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "おい、頼むよ。他に道ないの？",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_009:GOTO": { id: "w1_desert_009:GOTO", kind: "GOTO", goto: "w1_desert_010" },

w1_desert_010: {
  id: "w1_desert_010",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「ない。港町に行くには砂漠を越えるしかないよ～」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_010:GOTO": { id: "w1_desert_010:GOTO", kind: "GOTO", goto: "w1_desert_011" },

w1_desert_011: {
  id: "w1_desert_011",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "マジかよ……ずっと景色変わらないのツライな。一面砂だらけ。",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_011:GOTO": { id: "w1_desert_011:GOTO", kind: "GOTO", goto: "w1_desert_012" },

w1_desert_012: {
  id: "w1_desert_012",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫遠い目",
  text: "「ね～。口に砂入るし、ボク嫌い」",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_012:GOTO": { id: "w1_desert_012:GOTO", kind: "GOTO", goto: "w1_desert_013" },

w1_desert_013: {
  id: "w1_desert_013",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "こういうのって、映画だったら砂の中からモンスター出てくるよな。",
  ui: { bg: "DESERT", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_013:GOTO": { id: "w1_desert_013:GOTO", kind: "GOTO", goto: "w1_desert_014" },

w1_desert_014: {
  id: "w1_desert_014",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫",
  text: "「あっ……」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_014:GOTO": { id: "w1_desert_014:GOTO", kind: "GOTO", goto: "w1_desert_015" },

w1_desert_015: {
  id: "w1_desert_015",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "なんだよ？",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_015:GOTO": { id: "w1_desert_015:GOTO", kind: "GOTO", goto: "w1_desert_016" },

w1_desert_016: {
  id: "w1_desert_016",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫嫌味",
  text: "「なんで言うかな～そんなこと～」",
  ui: { bg: "DESERT", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_016:GOTO": { id: "w1_desert_016:GOTO", kind: "GOTO", goto: "w1_desert_017" },

w1_desert_017: {
  id: "w1_desert_017",
  kind: "LINE",
  convo: "desert",
  speaker: "ナレーション",
  text: "え、なにが？",
  ui: { bg: "DESERT", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_017:GOTO": { id: "w1_desert_017:GOTO", kind: "GOTO", goto: "w1_desert_018" },

w1_desert_018: {
  id: "w1_desert_018",
  kind: "LINE",
  convo: "desert",
  speaker: "てべ猫嫌味",
  text: "「絶対、フラグじゃん～！」",
  ui: { bg: "DESERT", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_desert_018:GOTO": { id: "w1_desert_018:GOTO", kind: "GOTO", goto: "w1_desert_worm_001" },

w1_desert_worm_001: {
  id: "w1_desert_worm_001",
  kind: "EFFECT",
  ui: {
    bg: "DESERT",
    left: "てべ猫驚き",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "ワーム",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: 0,
    rightWidthPct: 50,
  },
  effects: [
    { type: "PLAY_SE", key: "SE09_GOGOGO" }, 
    { type: "PLAY_BGM", key: "BGM04" },
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_desert_worm_002",
},

w1_desert_worm_002: {
  id: "w1_desert_worm_002",
  kind: "LINE",
  convo: "desert_worm",
  speaker: "ナレーション",
  text: "ホントに出たーーー！",
  ui: { bg: "DESERT", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "ワーム", centerRight: 0.2, rightY: -5, rightWidthPct: 50 },
},
"w1_desert_worm_002:GOTO": { id: "w1_desert_worm_002:GOTO", kind: "GOTO", goto: "w1_desert_worm_003" },

w1_desert_worm_003: {
  id: "w1_desert_worm_003",
  kind: "LINE",
  convo: "desert_worm",
  speaker: "てべ猫驚き",
  text: "「だから言ったじゃん！ だから言ったじゃんかー！」",
  ui: { bg: "DESERT", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "ワーム", centerRight: 0.2, rightY: -5, rightWidthPct: 50 },
},
"w1_desert_worm_003:GOTO": { id: "w1_desert_worm_003:GOTO", kind: "GOTO", goto: "w1_desert_worm_004" },

w1_desert_worm_004: {
  id: "w1_desert_worm_004",
  kind: "LINE",
  convo: "desert_worm",
  speaker: "ナレーション",
  text: "あれ？ 誰かいる？",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "ワーム", centerRight: 0.2, rightY: -5, rightWidthPct: 50 },
},
"w1_desert_worm_004:GOTO": { id: "w1_desert_worm_004:GOTO", kind: "GOTO", goto: "w1_desert_worm_005" },

w1_desert_worm_005: {
  id: "w1_desert_worm_005",
  kind: "LINE",
  convo: "desert_worm",
  speaker: "商人",
  text: "「助けてくれー！」",
  ui: {
    bg: "DESERT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "商人",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -10,
    rightWidthPct: 38,
  },
},
"w1_desert_worm_005:GOTO": { id: "w1_desert_worm_005:GOTO", kind: "GOTO", goto: "w1_prebattle_012" },

w1_prebattle_012: {
  id: "w1_prebattle_012",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_012",
},

w1_deckbuild_012: {
  id: "w1_deckbuild_012",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_012:GOTO": { id: "w1_deckbuild_012:GOTO", kind: "GOTO", goto: "w1_battle_012" },

w1_battle_012: {
  id: "w1_battle_012",
  kind: "BATTLE",
  stageId: 11,
  enemyId: "WORM", 
  winGoto: "w1_after_b12_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

//  砂漠
w1_after_b12_001: {
  id: "w1_after_b12_001",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「いやぁ危ないところだった。助かったよ」",
  ui: {
    bg: "DESERT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "商人",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -10,
    rightWidthPct: 38,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM17" }, { type: "FADE_IN", ms: 400 }],
},
"w1_after_b12_001:GOTO": { id: "w1_after_b12_001:GOTO", kind: "GOTO", goto: "w1_after_b12_002" },

w1_after_b12_002: {
  id: "w1_after_b12_002",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「君達は冒険者？」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_002:GOTO": { id: "w1_after_b12_002:GOTO", kind: "GOTO", goto: "w1_after_b12_0025" },

w1_after_b12_0025: {
  id: "w1_after_b12_0025",
  kind: "LINE",
  convo: "after_b12",
  speaker: "てべ猫",
  text: "「ボクはてべ猫。こっちは勇者イッチだよ。\n魔王を倒しに行く旅の途中なんだ」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_0025:GOTO": { id: "w1_after_b12_0025:GOTO", kind: "GOTO", goto: "w1_after_b12_003" },

w1_after_b12_003: {
  id: "w1_after_b12_003",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「勇者か。城で召喚の儀がなされたと聞いたが、よもやこんな所で出会うとは。\nということは、港町から船に乗るのだな？」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_003:GOTO": { id: "w1_after_b12_003:GOTO", kind: "GOTO", goto: "w1_after_b12_004" },

w1_after_b12_004: {
  id: "w1_after_b12_004",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "そうみたいです。",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_004:GOTO": { id: "w1_after_b12_004:GOTO", kind: "GOTO", goto: "w1_after_b12_005" },

w1_after_b12_005: {
  id: "w1_after_b12_005",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「最近、海にもモンスターが出たせいで船賃が上がってるらしいぞ」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_005:GOTO": { id: "w1_after_b12_005:GOTO", kind: "GOTO", goto: "w1_after_b12_006" },

w1_after_b12_006: {
  id: "w1_after_b12_006",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "え、お金、必要なんですか？",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_006:GOTO": { id: "w1_after_b12_006:GOTO", kind: "GOTO", goto: "w1_after_b12_007" },

w1_after_b12_007: {
  id: "w1_after_b12_007",
  kind: "LINE",
  convo: "after_b12",
  speaker: "てべ猫",
  text: "「当たり前じゃん。タダで船乗せろって非常識でしょ」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_007:GOTO": { id: "w1_after_b12_007:GOTO", kind: "GOTO", goto: "w1_after_b12_008" },

w1_after_b12_008: {
  id: "w1_after_b12_008",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "てべ猫。お前、金持ってるんだよな？",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_008:GOTO": { id: "w1_after_b12_008:GOTO", kind: "GOTO", goto: "w1_after_b12_009" },

w1_after_b12_009: {
  id: "w1_after_b12_009",
  kind: "LINE",
  convo: "after_b12",
  speaker: "てべ猫",
  text: "「ないよ？」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_009:GOTO": { id: "w1_after_b12_009:GOTO", kind: "GOTO", goto: "w1_after_b12_010" },

w1_after_b12_010: {
  id: "w1_after_b12_010",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "え、じゃあどうすんだよ！？\n船乗れないじゃん！",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_010:GOTO": { id: "w1_after_b12_010:GOTO", kind: "GOTO", goto: "w1_after_b12_011" },

w1_after_b12_011: {
  id: "w1_after_b12_011",
  kind: "LINE",
  convo: "after_b12",
  speaker: "てべ猫呆れ",
  text: "「知らないよ。猫とお金は相性良くないって昔から言うじゃん」",
  ui: { bg: "DESERT", left: "てべ猫呆れ", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b12_011:GOTO": { id: "w1_after_b12_011:GOTO", kind: "GOTO", goto: "w1_after_b12_012" },

w1_after_b12_012: {
  id: "w1_after_b12_012",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "このヤロ！",
  ui: { bg: "DESERT", left: "てべ猫呆れ", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_012:GOTO": { id: "w1_after_b12_012:GOTO", kind: "GOTO", goto: "w1_after_b12_013" },

w1_after_b12_013: {
  id: "w1_after_b12_013",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「ご両人、ちょっといいかな？」",
  ui: { bg: "DESERT", left: "てべ猫呆れ", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_013:GOTO": { id: "w1_after_b12_013:GOTO", kind: "GOTO", goto: "w1_after_b12_0135" },

w1_after_b12_0135: {
  id: "w1_after_b12_0135",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「実は私も商いのために港町へ行くのだが、もし良ければ護衛を頼めないか？\nもちろん船賃以上の報酬を出す」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_0135:GOTO": { id: "w1_after_b12_0135:GOTO", kind: "GOTO", goto: "w1_after_b12_014" },

w1_after_b12_014: {
  id: "w1_after_b12_014",
  kind: "LINE",
  convo: "after_b12",
  speaker: "てべ猫喜び",
  text: "「これは渡りに船だね、イッチ！」",
  ui: { bg: "DESERT", left: "てべ猫喜び", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b12_014:GOTO": { id: "w1_after_b12_014:GOTO", kind: "GOTO", goto: "w1_after_b12_015" },

w1_after_b12_015: {
  id: "w1_after_b12_015",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "確かに願ってもない。じゃあ町まで一緒に行きましょう！",
  ui: { bg: "DESERT", left: "てべ猫喜び", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_015:GOTO": { id: "w1_after_b12_015:GOTO", kind: "GOTO", goto: "w1_after_b12_016" },

w1_after_b12_016: {
  id: "w1_after_b12_016",
  kind: "LINE",
  convo: "after_b12",
  speaker: "商人",
  text: "「おお、やってくれるか。じゃあさっそくで悪いのだが……」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b12_016:GOTO": { id: "w1_after_b12_016:GOTO", kind: "GOTO", goto: "w1_after_b12_017" },

w1_after_b12_017: {
  id: "w1_after_b12_017",
  kind: "EFFECT",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元砂漠の賞金稼ぎ", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_after_b12_018",
},

w1_after_b12_018: {
  id: "w1_after_b12_018",
  kind: "LINE",
  convo: "after_b12",
  speaker: "ナレーション",
  text: "え？",
  ui: { bg: "DESERT", left: "てべ猫呆れ3", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元砂漠の賞金稼ぎ", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b12_018:GOTO": { id: "w1_after_b12_018:GOTO", kind: "GOTO", goto: "w1_prebattle_013" },

w1_prebattle_013: {
  id: "w1_prebattle_013",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_013",
},

w1_deckbuild_013: {
  id: "w1_deckbuild_013",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_013:GOTO": { id: "w1_deckbuild_013:GOTO", kind: "GOTO", goto: "w1_battle_013" },

w1_battle_013: {
  id: "w1_battle_013",
  kind: "BATTLE",
  stageId: 12,
  enemyId: "FORMER_DESERT_BOUNTY_HUNTER", 
  winGoto: "w1_after_b13_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

//  砂漠
w1_after_b13_001: {
  id: "w1_after_b13_001",
  kind: "LINE",
  convo: "after_b13",
  speaker: "商人",
  text: "「いやー助かる助かる。砂漠のモンスターは手強くてな」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
  effects: [{ type: "PLAY_BGM", key: "BGM17" }, { type: "FADE_IN", ms: 400 }],
},
"w1_after_b13_001:GOTO": { id: "w1_after_b13_001:GOTO", kind: "GOTO", goto: "w1_after_b13_002" },

w1_after_b13_002: {
  id: "w1_after_b13_002",
  kind: "LINE",
  convo: "after_b13",
  speaker: "ナレーション",
  text: "港町には何の目的で？",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b13_002:GOTO": { id: "w1_after_b13_002:GOTO", kind: "GOTO", goto: "w1_after_b13_003" },

w1_after_b13_003: {
  id: "w1_after_b13_003",
  kind: "LINE",
  convo: "after_b13",
  speaker: "商人",
  text: "「決まっているだろ。商人が行くところには商売がある」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b13_003:GOTO": { id: "w1_after_b13_003:GOTO", kind: "GOTO", goto: "w1_after_b13_004" },

w1_after_b13_004: {
  id: "w1_after_b13_004",
  kind: "LINE",
  convo: "after_b13",
  speaker: "ナレーション",
  text: "危ない目に遭いながら、すごいですね。",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b13_004:GOTO": { id: "w1_after_b13_004:GOTO", kind: "GOTO", goto: "w1_after_b13_005" },

w1_after_b13_005: {
  id: "w1_after_b13_005",
  kind: "LINE",
  convo: "after_b13",
  speaker: "商人",
  text: "「そりゃそうだ。危険ってことは、儲かるってことだからな。\nファッファッファ！」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b13_005:GOTO": { id: "w1_after_b13_005:GOTO", kind: "GOTO", goto: "w1_after_b13_006" },

w1_after_b13_006: {
  id: "w1_after_b13_006",
  kind: "LINE",
  convo: "after_b13",
  speaker: "ナレーション",
  text: "（そういうことか……）",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b13_006:GOTO": { id: "w1_after_b13_006:GOTO", kind: "GOTO", goto: "w1_after_b13_007" },

w1_after_b13_007: {
  id: "w1_after_b13_007",
  kind: "LINE",
  convo: "after_b13",
  speaker: "てべ猫",
  text: "「あ、港町が見えてきたよ」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b13_007:GOTO": { id: "w1_after_b13_007:GOTO", kind: "GOTO", goto: "w1_after_b13_008" },

w1_after_b13_008: {
  id: "w1_after_b13_008",
  kind: "LINE",
  convo: "after_b13",
  speaker: "ナレーション",
  text: "やっと着いた。でも、あそこのモンスターは避けて通れなそうだな。",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_after_b13_008:GOTO": { id: "w1_after_b13_008:GOTO", kind: "GOTO", goto: "w1_after_b13_009" },

w1_after_b13_009: {
  id: "w1_after_b13_009",
  kind: "EFFECT",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元砂漠の民", centerRight: 0.2, rightY: 5, rightWidthPct: 43},
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_after_b13_010",
},

w1_after_b13_010: {
  id: "w1_after_b13_010",
  kind: "LINE",
  convo: "after_b13",
  speaker: "てべ猫",
  text: "「イッチ、不意打ちでやっつけちゃおうよ」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元砂漠の民", centerRight: 0.2, rightY: 5, rightWidthPct: 43},
},
"w1_after_b13_010:GOTO": { id: "w1_after_b13_010:GOTO", kind: "GOTO", goto: "w1_after_b13_011" },

w1_after_b13_011: {
  id: "w1_after_b13_011",
  kind: "LINE",
  convo: "after_b13",
  speaker: "商人",
  text: "「じゃあ、足手まといのわしは、一足先に町へ行っているぞ！」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_after_b13_011:GOTO": { id: "w1_after_b13_011:GOTO", kind: "GOTO", goto: "w1_after_b13_012" },

w1_after_b13_012: {
  id: "w1_after_b13_012",
  kind: "LINE",
  convo: "after_b13",
  speaker: "ナレーション",
  text: "え、ちょっと待ってくだｓ……",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_SE", key: "SE04_RUN" }], 
},
"w1_after_b13_012:GOTO": { id: "w1_after_b13_012:GOTO", kind: "GOTO", goto: "w1_after_b13_014" },

w1_after_b13_014: {
  id: "w1_after_b13_014",
  kind: "LINE",
  convo: "after_b13",
  speaker: "商人",
  text: "「ファッファッファ……！」",
  ui: { bg: "DESERT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_after_b13_014:GOTO": { id: "w1_after_b13_014:GOTO", kind: "GOTO", goto: "w1_prebattle_014" },

w1_prebattle_014: {
  id: "w1_prebattle_014",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_014",
},

w1_deckbuild_014: {
  id: "w1_deckbuild_014",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_014:GOTO": { id: "w1_deckbuild_014:GOTO", kind: "GOTO", goto: "w1_battle_014" },

// バトル
w1_battle_014: {
  id: "w1_battle_014",
  kind: "BATTLE",
  stageId: 13,
  enemyId: "FORMER_DESERT_TRIBESMAN", 
  winGoto: "w1_porttown_street_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 港町・街並み
w1_porttown_street_001: {
  id: "w1_porttown_street_001",
  kind: "LINE",
  convo: "porttown",
  speaker: "商人",
  text: "「ファッファッファ」",
  ui: { bg: "PORT_TOWN_STREET", right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }, { type: "FADE_IN", ms: 1000 }],
},
"w1_porttown_street_001:GOTO": { id: "w1_porttown_street_001:GOTO", kind: "GOTO", goto: "w1_porttown_street_002" },

w1_porttown_street_002: {
  id: "w1_porttown_street_002",
  kind: "LINE",
  convo: "porttown",
  speaker: "てべ猫怒り",
  text: "「あ、やっと見つけた！」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫怒り", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38 },
},
"w1_porttown_street_002:GOTO": { id: "w1_porttown_street_002:GOTO", kind: "GOTO", goto: "w1_porttown_street_004" },

w1_porttown_street_004: {
  id: "w1_porttown_street_004",
  kind: "LINE",
  convo: "porttown",
  speaker: "商人",
  text: "「おお、勇者殿とてべ猫殿。\n無事町へたどり着けたわ。礼を言うぞ」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫怒り", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_004:GOTO": { id: "w1_porttown_street_004:GOTO", kind: "GOTO", goto: "w1_porttown_street_005" },

w1_porttown_street_005: {
  id: "w1_porttown_street_005",
  kind: "LINE",
  convo: "porttown",
  speaker: "てべ猫怒り",
  text: "「先に自分だけ行っちゃうなんてヒドイよ」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫怒り", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_005:GOTO": { id: "w1_porttown_street_005:GOTO", kind: "GOTO", goto: "w1_porttown_street_006" },

w1_porttown_street_006: {
  id: "w1_porttown_street_006",
  kind: "LINE",
  convo: "porttown",
  speaker: "商人",
  text: "「すまんすまん。その分、報酬に色つけといたぞ」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫怒り", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_006:GOTO": { id: "w1_porttown_street_006:GOTO", kind: "GOTO", goto: "w1_money_shot_001" },

w1_money_shot_001: {
  id: "w1_money_shot_001",
  kind: "LINE",
  convo: "money",
  speaker: "ナレーション",
  text: "－報酬を受け取った－",
  ui: { bg: "MONEY_IN_PALM" },
  effects: [{ type: "PLAY_SE", key: "SE25_COINS" }], 
},
"w1_money_shot_001:GOTO": { id: "w1_money_shot_001:GOTO", kind: "GOTO", goto: "w1_porttown_street_007" },

w1_porttown_street_007: {
  id: "w1_porttown_street_007",
  kind: "LINE",
  convo: "porttown",
  speaker: "てべ猫呆れ",
  text: "「んー……じゃあまぁいっか」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫呆れ", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_007:GOTO": { id: "w1_porttown_street_007:GOTO", kind: "GOTO", goto: "w1_porttown_street_008" },

w1_porttown_street_008: {
  id: "w1_porttown_street_008",
  kind: "LINE",
  convo: "porttown",
  speaker: "ナレーション",
  text: "お前も現金なヤツだな。",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫呆れ", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_008:GOTO": { id: "w1_porttown_street_008:GOTO", kind: "GOTO", goto: "w1_porttown_street_009" },

w1_porttown_street_009: {
  id: "w1_porttown_street_009",
  kind: "LINE",
  convo: "porttown",
  speaker: "商人",
  text: "「また縁があったらよろしくな、勇者殿。ファッファッファ」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "商人", centerRight: 0.2, rightY: -10, rightWidthPct: 38},
},
"w1_porttown_street_009:GOTO": { id: "w1_porttown_street_009:GOTO", kind: "GOTO", goto: "w1_porttown_street_010" },

w1_porttown_street_010: {
  id: "w1_porttown_street_010",
  kind: "EFFECT",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_SE", key: "SE10_LEAVE" },{ type: "WAIT", ms: 2000 }],
  goto: "w1_porttown_street_011",
},

w1_porttown_street_011: {
  id: "w1_porttown_street_011",
  kind: "LINE",
  convo: "porttown",
  speaker: "てべ猫",
  text: "「行っちゃったね」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_porttown_street_011:GOTO": { id: "w1_porttown_street_011:GOTO", kind: "GOTO", goto: "w1_porttown_street_012" },

w1_porttown_street_012: {
  id: "w1_porttown_street_012",
  kind: "LINE",
  convo: "porttown",
  speaker: "ナレーション",
  text: "さて、俺達は船を探しに行くか。",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_porttown_street_012:GOTO": { id: "w1_porttown_street_012:GOTO", kind: "GOTO", goto: "w1_porttown_street_013" },

w1_porttown_street_013: {
  id: "w1_porttown_street_013",
  kind: "EFFECT",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_porttown_street_014",
},

w1_porttown_street_014: {
  id: "w1_porttown_street_014",
  kind: "LINE",
  convo: "porttown",
  speaker: "てべ猫",
  text: "「港の方が騒がしいね」",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_porttown_street_014:GOTO": { id: "w1_porttown_street_014:GOTO", kind: "GOTO", goto: "w1_porttown_street_015" },

w1_porttown_street_015: {
  id: "w1_porttown_street_015",
  kind: "LINE",
  convo: "porttown",
  speaker: "ナレーション",
  text: "行ってみよう。",
  ui: { bg: "PORT_TOWN_STREET", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_porttown_street_015:GOTO": { id: "w1_porttown_street_015:GOTO", kind: "GOTO", goto: "w1_to_dock_001" },

w1_to_dock_001: {
  id: "w1_to_dock_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 1500 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_dock_001",
},

// 港町・船着き場
w1_dock_001: {
  id: "w1_dock_001",
  kind: "EFFECT",
  ui: {
    bg: "PORT_DOCK",
    left: "水夫",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -15,
    leftWidthPct: 35,
    right: "元海賊",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: 0,
    rightWidthPct: 48,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" }, { type: "PLAY_BGM", key: "BGM04" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_dock_002",
},

w1_dock_002: {
  id: "w1_dock_002",
  kind: "LINE",
  convo: "dock",
  speaker: "水夫",
  text: "「うわぁ、誰か！」",
  ui: {
    bg: "PORT_DOCK",
    left: "水夫",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -15,
    leftWidthPct: 35,
    right: "元海賊",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: 0,
    rightWidthPct: 48,
  },
},
"w1_dock_002:GOTO": { id: "w1_dock_002:GOTO", kind: "GOTO", goto: "w1_dock_004" },

w1_dock_004: {
  id: "w1_dock_004",
  kind: "LINE",
  convo: "dock",
  speaker: "てべ猫",
  text: "「イッチ、あそこ！ モンスターいる！」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元海賊", centerRight: 0.2, rightScale: 1.0, rightY: 0, rightWidthPct: 48 },
},
"w1_dock_004:GOTO": { id: "w1_dock_004:GOTO", kind: "GOTO", goto: "w1_dock_005" },

w1_dock_005: {
  id: "w1_dock_005",
  kind: "LINE",
  convo: "dock",
  speaker: "ナレーション",
  text: "助けるぞ！",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元海賊", centerRight: 0.2, rightScale: 1.0, rightY: 0, rightWidthPct: 48 },
},
"w1_dock_005:GOTO": { id: "w1_dock_005:GOTO", kind: "GOTO", goto: "w1_prebattle_015" },

w1_prebattle_015: {
  id: "w1_prebattle_015",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_015",
},

w1_deckbuild_015: {
  id: "w1_deckbuild_015",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_015:GOTO": { id: "w1_deckbuild_015:GOTO", kind: "GOTO", goto: "w1_battle_015" },

// 元海賊とバトル
w1_battle_015: {
  id: "w1_battle_015",
  kind: "BATTLE",
  stageId: 14,
  enemyId: "FORMER_PIRATE", 
  winGoto: "w1_after_b15_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_after_b15_001: {
  id: "w1_after_b15_001",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「危ないところだったね」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }, { type: "FADE_IN", ms: 400 }],
},
"w1_after_b15_001:GOTO": { id: "w1_after_b15_001:GOTO", kind: "GOTO", goto: "w1_after_b15_002" },

w1_after_b15_002: {
  id: "w1_after_b15_002",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "お前が倒したみたいな顔して……",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_002:GOTO": { id: "w1_after_b15_002:GOTO", kind: "GOTO", goto: "w1_after_b15_003" },

w1_after_b15_003: {
  id: "w1_after_b15_003",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「ありがとうございます！ 助かりました」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_003:GOTO": { id: "w1_after_b15_003:GOTO", kind: "GOTO", goto: "w1_after_b15_004" },

w1_after_b15_004: {
  id: "w1_after_b15_004",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「ボクはてべ猫。こっちは勇者イッチだよ」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_004:GOTO": { id: "w1_after_b15_004:GOTO", kind: "GOTO", goto: "w1_after_b15_005" },

w1_after_b15_005: {
  id: "w1_after_b15_005",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「勇者様でしたか。\nでは、船で魔王領へ行くおつもりで？」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_005:GOTO": { id: "w1_after_b15_005:GOTO", kind: "GOTO", goto: "w1_after_b15_006" },

w1_after_b15_006: {
  id: "w1_after_b15_006",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "はい。船ってどこから出てますか？",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_006:GOTO": { id: "w1_after_b15_006:GOTO", kind: "GOTO", goto: "w1_after_b15_007" },

w1_after_b15_007: {
  id: "w1_after_b15_007",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「実は……最近、海から大量のモンスターが押し寄せるようになり、\n船を出すことができない状態なんです」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_007:GOTO": { id: "w1_after_b15_007:GOTO", kind: "GOTO", goto: "w1_after_b15_008" },

w1_after_b15_008: {
  id: "w1_after_b15_008",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "え、じゃあつまり……",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_008:GOTO": { id: "w1_after_b15_008:GOTO", kind: "GOTO", goto: "w1_after_b15_009" },

w1_after_b15_009: {
  id: "w1_after_b15_009",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「魔王城に行けないってこと？」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_009:GOTO": { id: "w1_after_b15_009:GOTO", kind: "GOTO", goto: "w1_after_b15_010" },

w1_after_b15_010: {
  id: "w1_after_b15_010",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「はい……すいません」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_010:GOTO": { id: "w1_after_b15_010:GOTO", kind: "GOTO", goto: "w1_after_b15_011" },

w1_after_b15_011: {
  id: "w1_after_b15_011",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "モンスターが原因ならしょうがないけど……\nてべ猫、どうする？",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_011:GOTO": { id: "w1_after_b15_011:GOTO", kind: "GOTO", goto: "w1_after_b15_012" },

w1_after_b15_012: {
  id: "w1_after_b15_012",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「んー……大陸をぐるーっと回れば魔王城に着くけど、すごく遠回り」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_012:GOTO": { id: "w1_after_b15_012:GOTO", kind: "GOTO", goto: "w1_after_b15_013" },

w1_after_b15_013: {
  id: "w1_after_b15_013",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "まぁ、仕方ないか。とりあえず行ってみよう。",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_013:GOTO": { id: "w1_after_b15_013:GOTO", kind: "GOTO", goto: "w1_after_b15_014" },

w1_after_b15_014: {
  id: "w1_after_b15_014",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「あ、あの！」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_014:GOTO": { id: "w1_after_b15_014:GOTO", kind: "GOTO", goto: "w1_after_b15_015" },

w1_after_b15_015: {
  id: "w1_after_b15_015",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "はい？",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_015:GOTO": { id: "w1_after_b15_015:GOTO", kind: "GOTO", goto: "w1_after_b15_016" },

w1_after_b15_016: {
  id: "w1_after_b15_016",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「商人さんのことも助けていただいたんですよね。\n本当にありがとうございました」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_016:GOTO": { id: "w1_after_b15_016:GOTO", kind: "GOTO", goto: "w1_after_b15_017" },

w1_after_b15_017: {
  id: "w1_after_b15_017",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "ああ、たまたま一緒になっただけで……",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_017:GOTO": { id: "w1_after_b15_017:GOTO", kind: "GOTO", goto: "w1_after_b15_018" },

w1_after_b15_018: {
  id: "w1_after_b15_018",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「商人さんにもしものことがあったら、この町は終わりですから」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_018:GOTO": { id: "w1_after_b15_018:GOTO", kind: "GOTO", goto: "w1_after_b15_019" },

w1_after_b15_019: {
  id: "w1_after_b15_019",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「終わりって、どういうこと？」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_019:GOTO": { id: "w1_after_b15_019:GOTO", kind: "GOTO", goto: "w1_after_b15_020" },

w1_after_b15_020: {
  id: "w1_after_b15_020",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「この町は海と砂漠に囲まれています。海からモンスターが増えた今、\n砂漠を超えて物資を持ってきてくれるのはあの方だけなんです」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_020:GOTO": { id: "w1_after_b15_020:GOTO", kind: "GOTO", goto: "w1_after_b15_021" },

w1_after_b15_021: {
  id: "w1_after_b15_021",
  kind: "LINE",
  convo: "after_b15",
  speaker: "てべ猫",
  text: "「でもあの人、儲かるからって言ってたよ？」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_021:GOTO": { id: "w1_after_b15_021:GOTO", kind: "GOTO", goto: "w1_after_b15_022" },

w1_after_b15_022: {
  id: "w1_after_b15_022",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「そりゃ商売ですから、儲けを気にするのは当然です」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_022:GOTO": { id: "w1_after_b15_022:GOTO", kind: "GOTO", goto: "w1_after_b15_0225" },

w1_after_b15_0225: {
  id: "w1_after_b15_0225",
  kind: "LINE",
  convo: "after_b15",
  speaker: "水夫右",
  text: "「それでも、彼がいないと私たちの生活は成り立ちませんので」",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_0225:GOTO": { id: "w1_after_b15_0225:GOTO", kind: "GOTO", goto: "w1_after_b15_023" },

w1_after_b15_023: {
  id: "w1_after_b15_023",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "そうだったんですね。",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_023:GOTO": { id: "w1_after_b15_023:GOTO", kind: "GOTO", goto: "w1_after_b15_024" },

w1_after_b15_024: {
  id: "w1_after_b15_024",
  kind: "LINE",
  convo: "after_b15",
  speaker: "ナレーション",
  text: "（そういう役立ち方もあるんだな……）",
  ui: { bg: "PORT_DOCK", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "水夫右", centerRight: 0.2, rightY: -15, rightWidthPct: 35 },
},
"w1_after_b15_024:GOTO": { id: "w1_after_b15_024:GOTO", kind: "GOTO", goto: "w1_after_b15_fadeout_001" },

w1_after_b15_fadeout_001: {
  id: "w1_after_b15_fadeout_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "WAIT", ms: 300 },
    { type: "FADE_IN", ms: 800 }, 
  ],
  goto: "w1_wasteland_001",
},

//荒野 
w1_wasteland_001: {
  id: "w1_wasteland_001",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "こっち側は砂漠っていうより、荒野みたいな感じだな。",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "FADE_IN", ms: 700 },{ type: "PLAY_BGM", key: "BGM01" }],
},
"w1_wasteland_001:GOTO": { id: "w1_wasteland_001:GOTO", kind: "GOTO", goto: "w1_wasteland_003" },

w1_wasteland_003: {
  id: "w1_wasteland_003",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「そうそう。でもこの先はね、町もないし、人も住んでないんだ」",
  ui: { bg: "WASTELAND", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_wasteland_003:GOTO": { id: "w1_wasteland_003:GOTO", kind: "GOTO", goto: "w1_wasteland_004" },

w1_wasteland_004: {
  id: "w1_wasteland_004",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "え、人いないの？ じゃあモンスターだらけってこと？",
  ui: { bg: "WASTELAND", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_wasteland_004:GOTO": { id: "w1_wasteland_004:GOTO", kind: "GOTO", goto: "w1_wasteland_005" },

w1_wasteland_005: {
  id: "w1_wasteland_005",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「魔王軍が徐々にその支配領域を広げてるからね。\n陸路だと絶対に戦いを避けられないよ」",
  ui: { bg: "WASTELAND", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_wasteland_005:GOTO": { id: "w1_wasteland_005:GOTO", kind: "GOTO", goto: "w1_wasteland_006" },

w1_wasteland_006: {
  id: "w1_wasteland_006",
  kind: "LINE",
  convo: "wasteland",
  speaker: "ナレーション",
  text: "待て、てべ猫。モンスターだ！",
  ui: { bg: "WASTELAND", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_wasteland_006:GOTO": { id: "w1_wasteland_006:GOTO", kind: "GOTO", goto: "w1_wasteland_007" },

w1_wasteland_007: {
  id: "w1_wasteland_007",
  kind: "EFFECT",
  ui: {
    bg: "WASTELAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元砂漠の冒険者",
    centerRight: 0,
    rightScale: 1.0,
    rightY: -10,
    rightWidthPct: 51,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" }, { type: "PLAY_BGM", key: "BGM04" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_wasteland_008",
},

w1_wasteland_008: {
  id: "w1_wasteland_008",
  kind: "LINE",
  convo: "wasteland",
  speaker: "てべ猫",
  text: "「いちいち相手にしてたらキリないよ。戦いながら駆け抜けよう！」",
  ui: { bg: "WASTELAND", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元砂漠の冒険者", centerRight: 0, rightY: -10, rightWidthPct: 51 },
},
"w1_wasteland_008:GOTO": { id: "w1_wasteland_008:GOTO", kind: "GOTO", goto: "w1_prebattle_016" },

w1_prebattle_016: {
  id: "w1_prebattle_016",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_016",
},

w1_deckbuild_016: {
  id: "w1_deckbuild_016",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_016:GOTO": { id: "w1_deckbuild_016:GOTO", kind: "GOTO", goto: "w1_battle_016" },

// バトル
w1_battle_016: {
  id: "w1_battle_016",
  kind: "BATTLE",
  stageId: 15,
  enemyId: "FORMER_DESERT_ADVENTURER", 
  winGoto: "w1_rock_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

//岩場
w1_rock_001: {
  id: "w1_rock_001",
  kind: "EFFECT",
  ui: {
    bg: "ROCKS",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM01" }, { type: "FADE_IN", ms: 650 },{ type: "WAIT", ms: 1000 }],
  goto: "w1_rock_002",
},

w1_rock_002: {
  id: "w1_rock_002",
  kind: "LINE",
  convo: "rock",
  speaker: "てべ猫",
  text: "「やっと砂漠地帯を抜けたね」",
  ui: { bg: "ROCKS", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_rock_002:GOTO": { id: "w1_rock_002:GOTO", kind: "GOTO", goto: "w1_rock_003" },

w1_rock_003: {
  id: "w1_rock_003",
  kind: "LINE",
  convo: "rock",
  speaker: "ナレーション",
  text: "ああ、けっこう進んだな。どこか休めるとこ欲しいけど……",
  ui: { bg: "ROCKS", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_rock_003:GOTO": { id: "w1_rock_003:GOTO", kind: "GOTO", goto: "w1_rock_004" },

w1_rock_004: {
  id: "w1_rock_004",
  kind: "LINE",
  convo: "rock",
  speaker: "てべ猫",
  text: "「イッチ、ここには何もないよ」",
  ui: { bg: "ROCKS", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_rock_004:GOTO": { id: "w1_rock_004:GOTO", kind: "GOTO", goto: "w1_rock_005" },

w1_rock_005: {
  id: "w1_rock_005",
  kind: "LINE",
  convo: "rock",
  speaker: "ナレーション",
  text: "せめて洞窟でもあれば……",
  ui: { bg: "ROCKS", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_rock_005:GOTO": { id: "w1_rock_005:GOTO", kind: "GOTO", goto: "w1_rock_006" },

w1_rock_006: {
  id: "w1_rock_006",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "PLAY_SE", key: "SE01_FOOTSTEP" },
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_temple_far_001",
},

// 遠くに寺院がみえる場所
w1_temple_far_001: {
  id: "w1_temple_far_001",
  kind: "LINE",
  convo: "temple_far",
  speaker: "ナレーション",
  text: "だいぶ景色も変わって来たな",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "FADE_IN", ms: 650 }],
},
"w1_temple_far_001:GOTO": { id: "w1_temple_far_001:GOTO", kind: "GOTO", goto: "w1_temple_far_002" },

w1_temple_far_002: {
  id: "w1_temple_far_002",
  kind: "LINE",
  convo: "temple_far",
  speaker: "ナレーション",
  text: "あれ？ てべ猫、遠くに建物ないか？",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_far_002:GOTO": { id: "w1_temple_far_002:GOTO", kind: "GOTO", goto: "w1_temple_far_003" },

w1_temple_far_003: {
  id: "w1_temple_far_003",
  kind: "LINE",
  convo: "temple_far",
  speaker: "てべ猫驚き",
  text: "「え？ ……あ、何でもないよ。気にしないで」",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_far_003:GOTO": { id: "w1_temple_far_003:GOTO", kind: "GOTO", goto: "w1_temple_far_004" },

w1_temple_far_004: {
  id: "w1_temple_far_004",
  kind: "LINE",
  convo: "temple_far",
  speaker: "ナレーション",
  text: "いやいや。あれ、絶対に建物だろ！ 誰かいるんじゃないか？",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_far_004:GOTO": { id: "w1_temple_far_004:GOTO", kind: "GOTO", goto: "w1_temple_far_005" },

w1_temple_far_005: {
  id: "w1_temple_far_005",
  kind: "LINE",
  convo: "temple_far",
  speaker: "てべ猫慌て",
  text: "「いやでも、先を急がなきゃだし……」",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_far_005:GOTO": { id: "w1_temple_far_005:GOTO", kind: "GOTO", goto: "w1_temple_far_006" },

w1_temple_far_006: {
  id: "w1_temple_far_006",
  kind: "LINE",
  convo: "temple_far",
  speaker: "ナレーション",
  text: "何でだよ。試しに行ってみようぜ！",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_far_006:GOTO": { id: "w1_temple_far_006:GOTO", kind: "GOTO", goto: "w1_temple_far_008" },

w1_temple_far_008: {
  id: "w1_temple_far_008",
  kind: "LINE",
  convo: "temple_far",
  speaker: "てべ猫嫌味",
  text: "「え～……」",
  ui: { bg: "TEMPLE_FAR", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40},
},
"w1_temple_far_008:GOTO": { id: "w1_temple_far_008:GOTO", kind: "GOTO", goto: "w1_temple_far_009" },

w1_temple_far_009: {
  id: "w1_temple_far_009",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "PLAY_SE", key: "SE01_FOOTSTEP" },
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_temple_road_001",
},

// 寺院への道
w1_temple_road_001: {
  id: "w1_temple_road_001",
  kind: "LINE",
  convo: "temple_road",
  speaker: "ナレーション",
  text: "だいぶ上って来たな。ここは紅葉か……\nなんかツギハギな世界観だな。",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_BGM", key: "BGM07" }, { type: "FADE_IN", ms: 800 }],
},
"w1_temple_road_001:GOTO": { id: "w1_temple_road_001:GOTO", kind: "GOTO", goto: "w1_temple_road_002" },

w1_temple_road_002: {
  id: "w1_temple_road_002",
  kind: "LINE",
  convo: "temple_road",
  speaker: "てべ猫嫌味",
  text: "「……ねぇやっぱやめない？ 先急ごうよ」",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_road_002:GOTO": { id: "w1_temple_road_002:GOTO", kind: "GOTO", goto: "w1_temple_road_0025" },

w1_temple_road_0025: {
  id: "w1_temple_road_0025",
  kind: "LINE",
  convo: "temple_road",
  speaker: "ナレーション",
  text: "てべ猫、いい加減に諦めろって。もうここまで来てるんだからさ。",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_road_0025:GOTO": { id: "w1_temple_road_0025:GOTO", kind: "GOTO", goto: "w1_temple_road_003" },

w1_temple_road_003: {
  id: "w1_temple_road_003",
  kind: "LINE",
  convo: "temple_road",
  speaker: "てべ猫嫌味",
  text: "「うーん……」",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫嫌味", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_road_003:GOTO": { id: "w1_temple_road_003:GOTO", kind: "GOTO", goto: "w1_temple_road_004" },

w1_temple_road_004: {
  id: "w1_temple_road_004",
  kind: "EFFECT",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元修行僧1", centerRight: 0.2, rightY: 15, rightWidthPct: 44 },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_temple_road_005",
},

w1_temple_road_005: {
  id: "w1_temple_road_005",
  kind: "LINE",
  convo: "temple_road",
  speaker: "てべ猫慌て",
  text: "「ほら、モンスター、出たぁ！」",
  ui: { bg: "TEMPLE_ROAD", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元修行僧1", centerRight: 0.2, rightY: 15, rightWidthPct: 44  },
},
"w1_temple_road_005:GOTO": { id: "w1_temple_road_005:GOTO", kind: "GOTO", goto: "w1_prebattle_018" },

w1_prebattle_018: {
  id: "w1_prebattle_018",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_018",
},

w1_deckbuild_018: {
  id: "w1_deckbuild_018",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_018:GOTO": { id: "w1_deckbuild_018:GOTO", kind: "GOTO", goto: "w1_battle_018" },

// バトル
w1_battle_018: {
  id: "w1_battle_018",
  kind: "BATTLE",
  stageId: 16,
  enemyId: "FORMER_MONK_1",
  winGoto: "w1_temple_front_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 寺院
w1_temple_front_001: {
  id: "w1_temple_front_001",
  kind: "LINE",
  convo: "temple_front",
  speaker: "ナレーション",
  text: "やっと着いた。",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_BGM", key: "BGM07" }, { type: "FADE_IN", ms: 650 }],
},
"w1_temple_front_001:GOTO": { id: "w1_temple_front_001:GOTO", kind: "GOTO", goto: "w1_temple_front_003" },

w1_temple_front_003: {
  id: "w1_temple_front_003",
  kind: "LINE",
  convo: "temple_front",
  speaker: "てべ猫",
  text: "「着いちゃった」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_temple_front_003:GOTO": { id: "w1_temple_front_003:GOTO", kind: "GOTO", goto: "w1_temple_front_004" },

w1_temple_front_004: {
  id: "w1_temple_front_004",
  kind: "LINE",
  convo: "temple_front",
  speaker: "ナレーション",
  text: "「おや、珍しいお客さんだね」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
  effects: [{ type: "PLAY_SE", key: "SE11_WIND" }],
},
"w1_temple_front_004:GOTO": { id: "w1_temple_front_004:GOTO", kind: "GOTO", goto: "w1_temple_front_006" },

w1_temple_front_006: {
  id: "w1_temple_front_006",
  kind: "LINE",
  convo: "temple_front",
  speaker: "ナレーション",
  text: "あの、突然すいません。俺達、魔王を倒すために旅してて、\n少し休めるところがあればと……",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_006:GOTO": { id: "w1_temple_front_006:GOTO", kind: "GOTO", goto: "w1_temple_front_007" },

w1_temple_front_007: {
  id: "w1_temple_front_007",
  kind: "LINE",
  convo: "temple_front",
  speaker: "老師",
  text: "「おや、てべ猫じゃないか」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_007:GOTO": { id: "w1_temple_front_007:GOTO", kind: "GOTO", goto: "w1_temple_front_008" },

w1_temple_front_008: {
  id: "w1_temple_front_008",
  kind: "LINE",
  convo: "temple_front",
  speaker: "てべ猫",
  text: "「や、やあ」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_008:GOTO": { id: "w1_temple_front_008:GOTO", kind: "GOTO", goto: "w1_temple_front_009" },

w1_temple_front_009: {
  id: "w1_temple_front_009",
  kind: "LINE",
  convo: "temple_front",
  speaker: "ナレーション",
  text: "え、てべ猫、知り合いなの？",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_009:GOTO": { id: "w1_temple_front_009:GOTO", kind: "GOTO", goto: "w1_temple_front_010" },

w1_temple_front_010: {
  id: "w1_temple_front_010",
  kind: "LINE",
  convo: "temple_front",
  speaker: "老師",
  text: "「ということは、そなたは異世界から来た勇者殿か？」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_010:GOTO": { id: "w1_temple_front_010:GOTO", kind: "GOTO", goto: "w1_temple_front_011" },

w1_temple_front_011: {
  id: "w1_temple_front_011",
  kind: "LINE",
  convo: "temple_front",
  speaker: "ナレーション",
  text: "え、あ、はい……一応……",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_011:GOTO": { id: "w1_temple_front_011:GOTO", kind: "GOTO", goto: "w1_temple_front_012" },

w1_temple_front_012: {
  id: "w1_temple_front_012",
  kind: "LINE",
  convo: "temple_front",
  speaker: "老師",
  text: "「ほっほ。懐かしいな、てべ猫よ」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_012:GOTO": { id: "w1_temple_front_012:GOTO", kind: "GOTO", goto: "w1_temple_front_0125" },

w1_temple_front_0125: {
  id: "w1_temple_front_0125",
  kind: "LINE",
  convo: "temple_front",
  speaker: "老師",
  text: "「良いでしょう。お入りなさい」",
  ui: { bg: "TEMPLE_FRONT", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_front_0125:GOTO": { id: "w1_temple_front_0125:GOTO", kind: "GOTO", goto: "w1_temple_front_013" },

w1_temple_front_013: {
  id: "w1_temple_front_013",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 500 },
    { type: "PLAY_SE", key: "SE02_DOOR" },
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_temple_inside_001",
},

w1_temple_inside_001: {
  id: "w1_temple_inside_001",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「なるほど。船が出ず、魔王領へ行くのに陸路とな」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
  effects: [ { type: "FADE_IN", ms: 650 }],
},
"w1_temple_inside_001:GOTO": { id: "w1_temple_inside_001:GOTO", kind: "GOTO", goto: "w1_temple_inside_002" },

w1_temple_inside_002: {
  id: "w1_temple_inside_002",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "そうなんです。あとどれくらいかかりますかね？",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_002:GOTO": { id: "w1_temple_inside_002:GOTO", kind: "GOTO", goto: "w1_temple_inside_003" },

w1_temple_inside_003: {
  id: "w1_temple_inside_003",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「ふむ。まぁ正直、陸路での移動は現実的ではない。\nここまでの道のりで１割にも満たないであろう」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_003:GOTO": { id: "w1_temple_inside_003:GOTO", kind: "GOTO", goto: "w1_temple_inside_004" },

w1_temple_inside_004: {
  id: "w1_temple_inside_004",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "え、これでまだ１割以下！？ マジか……",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_004:GOTO": { id: "w1_temple_inside_004:GOTO", kind: "GOTO", goto: "w1_temple_inside_005" },

w1_temple_inside_005: {
  id: "w1_temple_inside_005",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「ところで、勇者殿」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_005:GOTO": { id: "w1_temple_inside_005:GOTO", kind: "GOTO", goto: "w1_temple_inside_0055" },

w1_temple_inside_0055: {
  id: "w1_temple_inside_0055",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「魔王領へ行く目的は魔王を倒すことだな？\nこの世界の存在ではないそなたが、なぜ魔王を討つ？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_0055:GOTO": { id: "w1_temple_inside_0055:GOTO", kind: "GOTO", goto: "w1_temple_inside_006" },

w1_temple_inside_006: {
  id: "w1_temple_inside_006",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "あー、なんか成り行きっていうのもありますけど……",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_006:GOTO": { id: "w1_temple_inside_006:GOTO", kind: "GOTO", goto: "w1_temple_inside_007" },

w1_temple_inside_007: {
  id: "w1_temple_inside_007",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "目の前でモンスターに苦しめられてる人を見て、\n自分にできることがあるなら、やらないとなって思いまして。",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_007:GOTO": { id: "w1_temple_inside_007:GOTO", kind: "GOTO", goto: "w1_temple_inside_0075" },

w1_temple_inside_0075: {
  id: "w1_temple_inside_0075",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "勝手に召喚された時はムカついたし、\n関係ないのにって思いましたけど……",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_0075:GOTO": { id: "w1_temple_inside_0075:GOTO", kind: "GOTO", goto: "w1_temple_inside_008" },

w1_temple_inside_008: {
  id: "w1_temple_inside_008",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「なるほど。それは殊勝なこと」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_008:GOTO": { id: "w1_temple_inside_008:GOTO", kind: "GOTO", goto: "w1_temple_inside_0085" },

w1_temple_inside_0085: {
  id: "w1_temple_inside_0085",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「ただ、これだけは覚えておきなさい。\n戦う相手が何者かを知ることも大事だ」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_0085:GOTO": { id: "w1_temple_inside_0085:GOTO", kind: "GOTO", goto: "w1_temple_inside_009" },

w1_temple_inside_009: {
  id: "w1_temple_inside_009",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "戦う相手……？\n魔王のことですか？",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_009:GOTO": { id: "w1_temple_inside_009:GOTO", kind: "GOTO", goto: "w1_temple_inside_010" },

w1_temple_inside_010: {
  id: "w1_temple_inside_010",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「どちらにせよ、今のままでは魔王にたどり着くこともできまい」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_010:GOTO": { id: "w1_temple_inside_010:GOTO", kind: "GOTO", goto: "w1_temple_inside_0105" },

w1_temple_inside_0105: {
  id: "w1_temple_inside_0105",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「のう、てべ猫」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_0105:GOTO": { id: "w1_temple_inside_0105:GOTO", kind: "GOTO", goto: "w1_temple_inside_011" },

w1_temple_inside_011: {
  id: "w1_temple_inside_011",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "てべ猫",
  text: "「え、ああ、そうかな？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_011:GOTO": { id: "w1_temple_inside_011:GOTO", kind: "GOTO", goto: "w1_temple_inside_012" },

w1_temple_inside_012: {
  id: "w1_temple_inside_012",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "ナレーション",
  text: "そんなに強いモンスターがでてくるんですか？",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_012:GOTO": { id: "w1_temple_inside_012:GOTO", kind: "GOTO", goto: "w1_temple_inside_013" },

w1_temple_inside_013: {
  id: "w1_temple_inside_013",
  kind: "LINE",
  convo: "temple_inside",
  speaker: "老師",
  text: "「どれ。イッチよ、儂が手ほどきしてやろう。\nカードを持ちなさい」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_013:GOTO": { id: "w1_temple_inside_013:GOTO", kind: "GOTO", goto: "w1_prebattle_019" },

w1_prebattle_019: {
  id: "w1_prebattle_019",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_019",
},

w1_deckbuild_019: {
  id: "w1_deckbuild_019",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_019:GOTO": { id: "w1_deckbuild_019:GOTO", kind: "GOTO", goto: "w1_battle_019" },

// ★バトル19：負けイベント。勝っても負けても続行。
//  - win: レアカード報酬 → 継続
//  - lose: 通常通り継続（負けてもストーリー継続）
w1_battle_019: {
  id: "w1_battle_019",
  kind: "BATTLE",
  stageId: 18,
  enemyId: "ROSHI", 
  winGoto: "w1_roshi_after_b19_win_0001",
  loseGoto: "w1_roshi_after_b19_lose_001",
  reward: { cards: 0 }, 
},

w1_roshi_after_b19_win_0001: {
  id: "w1_roshi_after_b19_win_0001",
  kind: "LINE",
  convo: "glitch",
  speaker: "ナレーション",
  text: "カード「死者蘇生」を獲得した",
  ui: { bg: "BLACK" },
  effects: [{type: "GIVE_SPECIAL_CARD", cardId: "ASSIST_REVIVE", once: true}],
},
"w1_roshi_after_b19_win_0001:GOTO": { id: "w1_roshi_after_b19_win_0001:GOTO", kind: "GOTO", goto: "w1_roshi_after_b19_win_001" },

//プログラミング画面（グリッチ）
w1_roshi_after_b19_win_001: {
  id: "w1_roshi_after_b19_win_001",
  kind: "LINE",
  convo: "glitch",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "PROGRAMMING_SCREEN", glitch: true } as any,
  effects: [{ type: "STOP_BGM" }, { type: "PLAY_SE", key: "SE37_MACHINE" },{ type: "GLITCH", ms: 2000 }],
},
"w1_roshi_after_b19_win_001:GOTO": { id: "w1_roshi_after_b19_win_001:GOTO", kind: "GOTO", goto: "w1_programming_glitch_win_002" },

w1_programming_glitch_win_002: {
  id: "w1_programming_glitch_win_002",
  kind: "LINE",
  convo: "glitch",
  speaker: "老師",
  text: "「イッチ……イッチよ……！」",
  ui: { bg: "PROGRAMMING_SCREEN", glitch: true } as any,
},
"w1_programming_glitch_win_002:GOTO": { id: "w1_programming_glitch_win_002:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_001" },

w1_temple_inside_after19_win_001: {
  id: "w1_temple_inside_after19_win_001",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「イッチ、大丈夫？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
  effects: [{ type: "STOP_SE" }, { type: "PLAY_BGM", key: "BGM07" }, { type: "FADE_IN", ms: 450 }],
},
"w1_temple_inside_after19_win_001:GOTO": { id: "w1_temple_inside_after19_win_001:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_002" },

w1_temple_inside_after19_win_002: {
  id: "w1_temple_inside_after19_win_002",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "（今のは……？）",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_002:GOTO": { id: "w1_temple_inside_after19_win_002:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_003" },

w1_temple_inside_after19_win_003: {
  id: "w1_temple_inside_after19_win_003",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫慌て",
  text: "「最後、本気だしたでしょ。やりすぎだよ」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_003:GOTO": { id: "w1_temple_inside_after19_win_003:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_004" },

w1_temple_inside_after19_win_004: {
  id: "w1_temple_inside_after19_win_004",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「すまん、すまん。勇者殿の実力が想定以上だったのでな」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_004:GOTO": { id: "w1_temple_inside_after19_win_004:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_005" },

w1_temple_inside_after19_win_005: {
  id: "w1_temple_inside_after19_win_005",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "（勝ったと思ったけど……一瞬で逆転されたのか）",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_005:GOTO": { id: "w1_temple_inside_after19_win_005:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_006" },

w1_temple_inside_after19_win_006: {
  id: "w1_temple_inside_after19_win_006",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「ほっほ。どうだ、少しは戦いのコツがつかめたかな？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_006:GOTO": { id: "w1_temple_inside_after19_win_006:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_0065" },

w1_temple_inside_after19_win_0065: {
  id: "w1_temple_inside_after19_win_0065",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「今日の経験はお主の抵抗力を高めたであろう。\nこの先の旅路に、ささやかながら加護があらんことを」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_0065:GOTO": { id: "w1_temple_inside_after19_win_0065:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_win_007" },

w1_temple_inside_after19_win_007: {
  id: "w1_temple_inside_after19_win_007",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "（気を使ってこの強さか……）",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_win_007:GOTO": { id: "w1_temple_inside_after19_win_007:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_008" },

// プログラミング画面（負け）
w1_roshi_after_b19_lose_001: {
  id: "w1_roshi_after_b19_lose_001",
  kind: "LINE",
  convo: "glitch",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "PROGRAMMING_SCREEN", glitch: true } as any,
  effects: [{ type: "STOP_BGM" }, { type: "PLAY_SE", key: "SE37_MACHINE" },{ type: "GLITCH", ms: 2000 }],
},
"w1_roshi_after_b19_lose_001:GOTO": { id: "w1_roshi_after_b19_lose_001:GOTO", kind: "GOTO", goto: "w1_programming_glitch_lose_002" },

w1_programming_glitch_lose_002: {
  id: "w1_programming_glitch_lose_002",
  kind: "LINE",
  convo: "glitch",
  speaker: "老師",
  text: "「イッチ……イッチよ……！」",
  ui: { bg: "PROGRAMMING_SCREEN", glitch: true } as any,
},
"w1_programming_glitch_lose_002:GOTO": { id: "w1_programming_glitch_lose_002:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_001" },

w1_temple_inside_after19_lose_001: {
  id: "w1_temple_inside_after19_lose_001",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「イッチ、大丈夫？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
  effects: [{ type: "STOP_SE" },{ type: "PLAY_BGM", key: "BGM07" }, { type: "FADE_IN", ms: 450 }],
},
"w1_temple_inside_after19_lose_001:GOTO": { id: "w1_temple_inside_after19_lose_001:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_002" },

w1_temple_inside_after19_lose_002: {
  id: "w1_temple_inside_after19_lose_002",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "（今のは……？）",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_002:GOTO": { id: "w1_temple_inside_after19_lose_002:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_003" },

w1_temple_inside_after19_lose_003: {
  id: "w1_temple_inside_after19_lose_003",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫慌て",
  text: "「最後、本気だしたでしょ。やりすぎだよ。」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_003:GOTO": { id: "w1_temple_inside_after19_lose_003:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_004" },

w1_temple_inside_after19_lose_004: {
  id: "w1_temple_inside_after19_lose_004",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「すまん、すまん。勇者殿の実力が想定以上だったのでな」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_004:GOTO": { id: "w1_temple_inside_after19_lose_004:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_005" },

w1_temple_inside_after19_lose_005: {
  id: "w1_temple_inside_after19_lose_005",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "俺……負けたのか……？",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_005:GOTO": { id: "w1_temple_inside_after19_lose_005:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_0055" },

w1_temple_inside_after19_lose_0055: {
  id: "w1_temple_inside_after19_lose_0055",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「うん。コテンパンだね」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_0055:GOTO": { id: "w1_temple_inside_after19_lose_0055:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_006" },

w1_temple_inside_after19_lose_006: {
  id: "w1_temple_inside_after19_lose_006",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「ほっほ。どうだ、少しは戦いのコツがつかめたかな？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_006:GOTO": { id: "w1_temple_inside_after19_lose_006:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_0065" },

w1_temple_inside_after19_lose_0065: {
  id: "w1_temple_inside_after19_lose_0065",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「今日の経験はお主の抵抗力を高めたであろう。\nこの先の旅路に、ささやかながら加護があらんことを」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_0065:GOTO": { id: "w1_temple_inside_after19_lose_0065:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_lose_007" },

w1_temple_inside_after19_lose_007: {
  id: "w1_temple_inside_after19_lose_007",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "（気を使ってこの強さか……）",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_lose_007:GOTO": { id: "w1_temple_inside_after19_lose_007:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_008" },

w1_temple_inside_after19_008: {
  id: "w1_temple_inside_after19_008",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「それじゃイッチ。そろそろ出発しよう」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_008:GOTO": { id: "w1_temple_inside_after19_008:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_009" },

w1_temple_inside_after19_009: {
  id: "w1_temple_inside_after19_009",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "ああ。",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_009:GOTO": { id: "w1_temple_inside_after19_009:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_010" },

w1_temple_inside_after19_010: {
  id: "w1_temple_inside_after19_010",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「勇者殿、ここを出て進むと火山がある」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_010:GOTO": { id: "w1_temple_inside_after19_010:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_011" },

w1_temple_inside_after19_011: {
  id: "w1_temple_inside_after19_011",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "火山、ですか？",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_011:GOTO": { id: "w1_temple_inside_after19_011:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_012" },

w1_temple_inside_after19_012: {
  id: "w1_temple_inside_after19_012",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「火山は本当に危ないよ。とてもじゃないけど迂回するのが普通だね」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_012:GOTO": { id: "w1_temple_inside_after19_012:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_013" },

w1_temple_inside_after19_013: {
  id: "w1_temple_inside_after19_013",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「その頂上に行ってみなさい」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_013:GOTO": { id: "w1_temple_inside_after19_013:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_014" },

w1_temple_inside_after19_014: {
  id: "w1_temple_inside_after19_014",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "てべ猫",
  text: "「え、火山の頂上に！？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_014:GOTO": { id: "w1_temple_inside_after19_014:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_015" },

w1_temple_inside_after19_015: {
  id: "w1_temple_inside_after19_015",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「ああ。最近、どうもマナの流れが悪いようだ。\n一度、見てきてくれんかね？」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_015:GOTO": { id: "w1_temple_inside_after19_015:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_016" },

w1_temple_inside_after19_016: {
  id: "w1_temple_inside_after19_016",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "ナレーション",
  text: "分かりました。",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_016:GOTO": { id: "w1_temple_inside_after19_016:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_017" },

w1_temple_inside_after19_017: {
  id: "w1_temple_inside_after19_017",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「ほっほ、ありがとう。\nきっと勇者殿の助けになるであろう」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_017:GOTO": { id: "w1_temple_inside_after19_017:GOTO", kind: "GOTO", goto: "w1_temple_inside_after19_0175" },

w1_temple_inside_after19_0175: {
  id: "w1_temple_inside_after19_0175",
  kind: "LINE",
  convo: "temple_after19",
  speaker: "老師",
  text: "「ああ、それと。気が向いたらいつでも手合わせに来なさい」",
  ui: { bg: "TEMPLE_INSIDE", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "老師", centerRight: 0.2, rightY: 0, rightWidthPct: 41 },
},
"w1_temple_inside_after19_0175:GOTO": { id: "w1_temple_inside_after19_0175:GOTO", kind: "GOTO", goto: "w1_to_volcano_001" },

w1_to_volcano_001: {
  id: "w1_to_volcano_001",
  kind: "EFFECT",
  effects: [
    { type: "FADE_OUT", ms: 800 },
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_volcano_001",
},

// 火山 
w1_volcano_001: {
  id: "w1_volcano_001",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「本当に来ちゃったよ……」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [
    { type: "PLAY_BGM", key: "BGM08" },
    { type: "PLAY_SE", key: "SE31_volcano" },
    { type: "FADE_IN", ms: 700 },
  ],
},
"w1_volcano_001:GOTO": { id: "w1_volcano_001:GOTO", kind: "GOTO", goto: "w1_volcano_002" },

w1_volcano_002: {
  id: "w1_volcano_002",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「そこかしこにマグマが流れてるし……怖くない？」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_002:GOTO": { id: "w1_volcano_002:GOTO", kind: "GOTO", goto: "w1_volcano_003" },

w1_volcano_003: {
  id: "w1_volcano_003",
  kind: "LINE",
  convo: "volcano",
  speaker: "ナレーション",
  text: "てべ猫。お前、なんでウソついた？",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_003:GOTO": { id: "w1_volcano_003:GOTO", kind: "GOTO", goto: "w1_volcano_004" },

w1_volcano_004: {
  id: "w1_volcano_004",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「ウソ？」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_004:GOTO": { id: "w1_volcano_004:GOTO", kind: "GOTO", goto: "w1_volcano_005" },

w1_volcano_005: {
  id: "w1_volcano_005",
  kind: "LINE",
  convo: "volcano",
  speaker: "ナレーション",
  text: "誰もいないって言ってたじゃないか。",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_005:GOTO": { id: "w1_volcano_005:GOTO", kind: "GOTO", goto: "w1_volcano_006" },

w1_volcano_006: {
  id: "w1_volcano_006",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「ごめんね。まさか今も老師が住んでるって知らなくて」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_006:GOTO": { id: "w1_volcano_006:GOTO", kind: "GOTO", goto: "w1_volcano_0065" },

w1_volcano_0065: {
  id: "w1_volcano_0065",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「あの人は嘘つきで有名なんだ。\nだからこの道も本当に安全か分からないよ」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_0065:GOTO": { id: "w1_volcano_0065:GOTO", kind: "GOTO", goto: "w1_volcano_007" },

w1_volcano_007: {
  id: "w1_volcano_007",
  kind: "LINE",
  convo: "volcano",
  speaker: "ナレーション",
  text: "嘘つき？ あの老師が？\nそんな風には見えなかったけど……",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_007:GOTO": { id: "w1_volcano_007:GOTO", kind: "GOTO", goto: "w1_volcano_008" },

w1_volcano_008: {
  id: "w1_volcano_008",
  kind: "EFFECT",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_SE", key: "SE13_BIRD" },
    { type: "WAIT", ms: 1200 },
  ],
  goto: "w1_volcano_009",
},

w1_volcano_009: {
  id: "w1_volcano_009",
  kind: "LINE",
  convo: "volcano",
  speaker: "ナレーション",
  text: "え、何の音！？",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_009:GOTO": { id: "w1_volcano_009:GOTO", kind: "GOTO", goto: "w1_volcano_010" },

w1_volcano_010: {
  id: "w1_volcano_010",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「この火山には古くから怪物が住むって噂があるよ。\nねぇ、イッチ。今からでも引き返さない？」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_010:GOTO": { id: "w1_volcano_010:GOTO", kind: "GOTO", goto: "w1_volcano_011" },

w1_volcano_011: {
  id: "w1_volcano_011",
  kind: "EFFECT",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元熱帯兵", centerRight: 0.2, rightY: 0, rightWidthPct: 42 },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },
    { type: "WAIT", ms: 1200 },
  ],
  goto: "w1_volcano_012",
},

w1_volcano_012: {
  id: "w1_volcano_012",
  kind: "LINE",
  convo: "volcano",
  speaker: "てべ猫",
  text: "「イッチ！ モンスター！」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元熱帯兵", centerRight: 0.2, rightY: 0, rightWidthPct: 42 },
},
"w1_volcano_012:GOTO": { id: "w1_volcano_012:GOTO", kind: "GOTO", goto: "w1_prebattle_020" },

w1_prebattle_020: {
  id: "w1_prebattle_020",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_020",
},

w1_deckbuild_020: {
  id: "w1_deckbuild_020",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_020:GOTO": { id: "w1_deckbuild_020:GOTO", kind: "GOTO", goto: "w1_battle_020" },

// バトル
w1_battle_020: {
  id: "w1_battle_020",
  kind: "BATTLE",
  stageId: 19,
  enemyId: "FORMER_TROPICAL_SOLDIER", 
  winGoto: "w1_volcano_after20_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_volcano_after20_001: {
  id: "w1_volcano_after20_001",
  kind: "LINE",
  convo: "volcano_after20",
  speaker: "てべ猫",
  text: "「モンスターも強くなってきたね」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_BGM", key: "BGM08" }, { type: "FADE_IN", ms: 450 }],
},
"w1_volcano_after20_001:GOTO": { id: "w1_volcano_after20_001:GOTO", kind: "GOTO", goto: "w1_volcano_after20_002" },

w1_volcano_after20_002: {
  id: "w1_volcano_after20_002",
  kind: "EFFECT",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
  effects: [{ type: "PLAY_SE", key: "SE13_BIRD" },
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_volcano_after20_003",
},

w1_volcano_after20_003: {
  id: "w1_volcano_after20_003",
  kind: "LINE",
  convo: "volcano_after20",
  speaker: "ナレーション",
  text: "頂上はもうすぐだ。行こう！",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_after20_003:GOTO": { id: "w1_volcano_after20_003:GOTO", kind: "GOTO", goto: "w1_volcano_after20_004" },

w1_volcano_after20_004: {
  id: "w1_volcano_after20_004",
  kind: "LINE",
  convo: "volcano_after20",
  speaker: "てべ猫",
  text: "「もう、どうなっても知らないよ」",
  ui: { bg: "VOLCANO", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_volcano_after20_004:GOTO": { id: "w1_volcano_after20_004:GOTO", kind: "GOTO", goto: "w1_crater_001" },

// 火口
w1_crater_001: {
  id: "w1_crater_001",
  kind: "EFFECT",
  ui: { bg: "VOLCANO_CRATER", right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE31_volcano" }, { type: "FADE_IN", ms: 650 },
    { type: "WAIT", ms: 2000 },
  ],
  goto: "w1_crater_002",
},

w1_crater_002: {
  id: "w1_crater_002",
  kind: "LINE",
  convo: "crater",
  speaker: "ナレーション",
  text: "なんだ、あれ？",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE13_BIRD" }],
},
"w1_crater_002:GOTO": { id: "w1_crater_002:GOTO", kind: "GOTO", goto: "w1_crater_004" },

w1_crater_004: {
  id: "w1_crater_004",
  kind: "LINE",
  convo: "crater",
  speaker: "てべ猫",
  text: "「怪鳥だ！ この地域の守り神だよ。\nこんなところに巣があったなんて！」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_crater_004:GOTO": { id: "w1_crater_004:GOTO", kind: "GOTO", goto: "w1_crater_005" },

w1_crater_005: {
  id: "w1_crater_005",
  kind: "LINE",
  convo: "crater",
  speaker: "ナレーション",
  text: "でもあれ、モンスターに襲われてないか？",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元熱帯山賊2", centerRight: 0.2, rightY: -5, rightWidthPct: 37 } as any,
},
"w1_crater_005:GOTO": { id: "w1_crater_005:GOTO", kind: "GOTO", goto: "w1_crater_006" },

w1_crater_006: {
  id: "w1_crater_006",
  kind: "LINE",
  convo: "crater",
  speaker: "てべ猫",
  text: "「大変だ、助けよう！」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "元熱帯山賊2", centerRight: 0.2, rightY: -5, rightWidthPct: 37 } as any,
},
"w1_crater_006:GOTO": { id: "w1_crater_006:GOTO", kind: "GOTO", goto: "w1_prebattle_021" },

w1_prebattle_021: {
  id: "w1_prebattle_021",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_021",
},

w1_deckbuild_021: {
  id: "w1_deckbuild_021",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_021:GOTO": { id: "w1_deckbuild_021:GOTO", kind: "GOTO", goto: "w1_battle_021" },

// バトル
w1_battle_021: {
  id: "w1_battle_021",
  kind: "BATTLE",
  stageId: 20,
  enemyId: "FORMER_TROPICAL_BANDIT_2",
  winGoto: "w1_after_b21_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_after_b21_001: {
  id: "w1_after_b21_001",
  kind: "LINE",
  convo: "after_b21",
  speaker: "ナレーション",
  text: "よし、倒したぞ！",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_BGM", key: "BGM08" }, { type: "FADE_IN", ms: 450 }],
},
"w1_after_b21_001:GOTO": { id: "w1_after_b21_001:GOTO", kind: "GOTO", goto: "w1_bird_talk_002" },

w1_bird_talk_002: {
  id: "w1_bird_talk_002",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――感謝します。小さき者達よ――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_002:GOTO": { id: "w1_bird_talk_002:GOTO", kind: "GOTO", goto: "w1_bird_talk_003" },

w1_bird_talk_003: {
  id: "w1_bird_talk_003",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "え、なんか頭の中で声がする！？",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_003:GOTO": { id: "w1_bird_talk_003:GOTO", kind: "GOTO", goto: "w1_bird_talk_004" },

w1_bird_talk_004: {
  id: "w1_bird_talk_004",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「怪鳥は念話で話すんだ」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_004:GOTO": { id: "w1_bird_talk_004:GOTO", kind: "GOTO", goto: "w1_bird_talk_005" },

w1_bird_talk_005: {
  id: "w1_bird_talk_005",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――この地域のモンスターが増えたせいで、火山が不安定になっているのです――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_005:GOTO": { id: "w1_bird_talk_005:GOTO", kind: "GOTO", goto: "w1_bird_talk_006" },

w1_bird_talk_006: {
  id: "w1_bird_talk_006",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「不安定ってどういうこと？」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_006:GOTO": { id: "w1_bird_talk_006:GOTO", kind: "GOTO", goto: "w1_bird_talk_007" },

w1_bird_talk_007: {
  id: "w1_bird_talk_007",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――この火山は、世界中のマナの流れに影響を与える場所――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }, { type: "PLAY_SE", key: "SE13_BIRD" }],
},
"w1_bird_talk_007:GOTO": { id: "w1_bird_talk_007:GOTO", kind: "GOTO", goto: "w1_bird_talk_0075" },

w1_bird_talk_0075: {
  id: "w1_bird_talk_0075",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――その流れが滞れば、世界にマナが届かず\n全ての生命は衰え、消えてゆくでしょう――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_0075:GOTO": { id: "w1_bird_talk_0075:GOTO", kind: "GOTO", goto: "w1_bird_talk_008" },

w1_bird_talk_008: {
  id: "w1_bird_talk_008",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "マナって確か、生命の源で、穢れたら魔素になるんじゃなかったっけ？",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_008:GOTO": { id: "w1_bird_talk_008:GOTO", kind: "GOTO", goto: "w1_bird_talk_009" },

w1_bird_talk_009: {
  id: "w1_bird_talk_009",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「そう。モンスターは魔素によって作られるから、\nこの地に集まりやすいんだね」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_009:GOTO": { id: "w1_bird_talk_009:GOTO", kind: "GOTO", goto: "w1_bird_talk_010" },

w1_bird_talk_010: {
  id: "w1_bird_talk_010",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――それだけではありません。モンスターの魔素が淀めば、\nいずれ暴走して炎の柱を立ち昇らせるでしょう――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_010:GOTO": { id: "w1_bird_talk_010:GOTO", kind: "GOTO", goto: "w1_bird_talk_011" },

w1_bird_talk_011: {
  id: "w1_bird_talk_011",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "噴火するってこと？ それやばいじゃないですか！",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_011:GOTO": { id: "w1_bird_talk_011:GOTO", kind: "GOTO", goto: "w1_bird_talk_012" },

w1_bird_talk_012: {
  id: "w1_bird_talk_012",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――あなたは勇者様とお見受けします――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_012:GOTO": { id: "w1_bird_talk_012:GOTO", kind: "GOTO", goto: "w1_bird_talk_013" },

w1_bird_talk_013: {
  id: "w1_bird_talk_013",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「勇者イッチだよ。そしてボクは……」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_013:GOTO": { id: "w1_bird_talk_013:GOTO", kind: "GOTO", goto: "w1_bird_talk_014" },

w1_bird_talk_014: {
  id: "w1_bird_talk_014",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――どうかお願いです、勇者様。\nマナに介入するそのお力で、この世界をお救いください――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_014:GOTO": { id: "w1_bird_talk_014:GOTO", kind: "GOTO", goto: "w1_bird_talk_015" },

w1_bird_talk_015: {
  id: "w1_bird_talk_015",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「もちろん。そのつもりだよ」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_015:GOTO": { id: "w1_bird_talk_015:GOTO", kind: "GOTO", goto: "w1_bird_talk_016" },

w1_bird_talk_016: {
  id: "w1_bird_talk_016",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "だから、お前が言うなって。",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_016:GOTO": { id: "w1_bird_talk_016:GOTO", kind: "GOTO", goto: "w1_bird_talk_017" },

w1_bird_talk_017: {
  id: "w1_bird_talk_017",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「いまちょうど、魔王を倒す旅の途中なんだ」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_017:GOTO": { id: "w1_bird_talk_017:GOTO", kind: "GOTO", goto: "w1_bird_talk_018" },

w1_bird_talk_018: {
  id: "w1_bird_talk_018",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――なんと！ しかし、ここから魔王領は遥か彼方――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_018:GOTO": { id: "w1_bird_talk_018:GOTO", kind: "GOTO", goto: "w1_bird_talk_0185" },

w1_bird_talk_0185: {
  id: "w1_bird_talk_0185",
  kind: "LINE",
  convo: "bird",
  speaker: "怪鳥",
  text: "――私の背にお乗りください。途中までですがお送りいたしましょう――",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_bird_talk_0185:GOTO": { id: "w1_bird_talk_0185:GOTO", kind: "GOTO", goto: "w1_bird_talk_019" },

w1_bird_talk_019: {
  id: "w1_bird_talk_019",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "え、本当ですか！ やったな、てべ猫！",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_019:GOTO": { id: "w1_bird_talk_019:GOTO", kind: "GOTO", goto: "w1_bird_talk_020" },

w1_bird_talk_020: {
  id: "w1_bird_talk_020",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫遠い目",
  text: "「そっかそっか。なるほどねー」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_020:GOTO": { id: "w1_bird_talk_020:GOTO", kind: "GOTO", goto: "w1_bird_talk_021" },

w1_bird_talk_021: {
  id: "w1_bird_talk_021",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "なんだって？",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫遠い目", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_021:GOTO": { id: "w1_bird_talk_021:GOTO", kind: "GOTO", goto: "w1_bird_talk_022" },

w1_bird_talk_022: {
  id: "w1_bird_talk_022",
  kind: "LINE",
  convo: "bird",
  speaker: "てべ猫",
  text: "「渡りに船ならぬ、渡りに鳥。渡り鳥だね」",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_022:GOTO": { id: "w1_bird_talk_022:GOTO", kind: "GOTO", goto: "w1_bird_talk_023" },

w1_bird_talk_023: {
  id: "w1_bird_talk_023",
  kind: "LINE",
  convo: "bird",
  speaker: "ナレーション",
  text: "お前、守り神にけっこう失礼なこと言ってるぞ。",
  ui: { bg: "VOLCANO_CRATER", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53 } as any,
},
"w1_bird_talk_023:GOTO": { id: "w1_bird_talk_023:GOTO", kind: "GOTO", goto: "w1_bird_takeoff_001" },


w1_bird_takeoff_001: {
  id: "w1_bird_takeoff_001",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE15_FLAP" },{ type: "WAIT", ms: 1000 }, { type: "FADE_OUT", ms: 1000 }],
  goto: "w1_on_bird_001",
},

// 怪鳥の背中
w1_on_bird_001: {
  id: "w1_on_bird_001",
  kind: "LINE",
  convo: "on_bird",
  speaker: "ナレーション",
  text: "うおーすげー！ 絶景だな！",
  ui: { bg: "ON_BIRD_BACK" },
  effects: [{ type: "PLAY_BGM", key: "BGM09" }, { type: "FADE_IN", ms: 700 }],
},
"w1_on_bird_001:GOTO": { id: "w1_on_bird_001:GOTO", kind: "GOTO", goto: "w1_on_bird_002" },

w1_on_bird_002: {
  id: "w1_on_bird_002",
  kind: "LINE",
  convo: "on_bird",
  speaker: "ナレーション",
  text: "……って、てべ猫どうした？",
  ui: { bg: "ON_BIRD_BACK" },
},
"w1_on_bird_002:GOTO": { id: "w1_on_bird_002:GOTO", kind: "GOTO", goto: "w1_on_bird_003" },

w1_on_bird_003: {
  id: "w1_on_bird_003",
  kind: "LINE",
  convo: "on_bird",
  speaker: "てべ猫",
  text: "「……ボク、高いとこ苦手」",
  ui: { bg: "ON_BIRD_BACK" },
},
"w1_on_bird_003:GOTO": { id: "w1_on_bird_003:GOTO", kind: "GOTO", goto: "w1_on_bird_004" },

w1_on_bird_004: {
  id: "w1_on_bird_004",
  kind: "LINE",
  convo: "on_bird",
  speaker: "怪鳥",
  text: "――勇者様、もうすぐ魔王領の入り口が見えてきます――",
  ui: { bg: "ON_BIRD_BACK" },
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_on_bird_004:GOTO": { id: "w1_on_bird_004:GOTO", kind: "GOTO", goto: "w1_on_bird_005" },

w1_on_bird_005: {
  id: "w1_on_bird_005",
  kind: "LINE",
  convo: "on_bird",
  speaker: "ナレーション",
  text: "おお、早いですね。ありがとうございます。",
  ui: { bg: "ON_BIRD_BACK" },
},
"w1_on_bird_005:GOTO": { id: "w1_on_bird_005:GOTO", kind: "GOTO", goto: "w1_on_bird_006" }, 

w1_on_bird_006: {
  id: "w1_on_bird_006",
  kind: "LINE",
  convo: "on_bird",
  speaker: "ナレーション",
  text: "（なるほど。陸路だったらここをグルーっと回り込まなきゃいけなかったんだ……）",
  ui: { bg: "ON_BIRD_BACK" },
},
"w1_on_bird_006:GOTO": { id: "w1_on_bird_006:GOTO", kind: "GOTO", goto: "w1_on_bird_007" }, 

w1_on_bird_007: {
  id: "w1_on_bird_007",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE15_FLAP" },{ type: "WAIT", ms: 1000 }, { type: "FADE_OUT", ms: 1000 }, { type: "FADE_IN", ms: 1000 }],
  goto: "w1_snow_001",
},

// 雪原
w1_snow_001: {
  id: "w1_snow_001",
  kind: "LINE",
  convo: "snow",
  speaker: "怪鳥",
  text: "――到着いたしました、勇者様。\n魔王領の入り口までしかお運びできず、申し訳ありません――",
  ui: { bg: "SNOWFIELD", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53  },
  effects: [{ type: "PLAY_BGM", key: "BGM10" },{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_snow_001:GOTO": { id: "w1_snow_001:GOTO", kind: "GOTO", goto: "w1_snow_003" },

w1_snow_003: {
  id: "w1_snow_003",
  kind: "LINE",
  convo: "snow",
  speaker: "ナレーション",
  text: "いえいえ、助かりました。ありがとうございます。",
  ui: { bg: "SNOWFIELD", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53  },
},
"w1_snow_003:GOTO": { id: "w1_snow_003:GOTO", kind: "GOTO", goto: "w1_snow_004" },

w1_snow_004: {
  id: "w1_snow_004",
  kind: "LINE",
  convo: "snow",
  speaker: "怪鳥",
  text: "――ご武運を――",
  ui: { bg: "SNOWFIELD", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "怪鳥", centerRight: 0.2, rightY: -5, rightWidthPct: 53  },
  effects: [{ type: "PLAY_SE", key: "SE14_TELEPATHY" }],
},
"w1_snow_004:GOTO": { id: "w1_snow_004:GOTO", kind: "GOTO", goto: "w1_snow_005" },

w1_snow_005: {
  id: "w1_snow_005",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE13_BIRD" },{ type: "PLAY_SE", key: "SE15_FLAP" },{ type: "WAIT", ms: 1500 }, { type: "FADE_OUT", ms: 1000 }, { type: "FADE_IN", ms: 1000 }],
  goto: "w1_snow_007",
},

w1_snow_007: {
  id: "w1_snow_007",
  kind: "LINE",
  convo: "snow",
  speaker: "ナレーション",
  text: "無事に着いて良かったな、てべ猫。",
  ui: { bg: "SNOWFIELD", left: "てべ猫呆れ3", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40},
},
"w1_snow_007:GOTO": { id: "w1_snow_007:GOTO", kind: "GOTO", goto: "w1_snow_0075" },

w1_snow_0075: {
  id: "w1_snow_0075",
  kind: "LINE",
  convo: "snow",
  speaker: "ナレーション",
  text: "……どうした？",
  ui: { bg: "SNOWFIELD", left: "てべ猫呆れ3", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40},
},
"w1_snow_0075:GOTO": { id: "w1_snow_0075:GOTO", kind: "GOTO", goto: "w1_snow_008" },

w1_snow_008: {
  id: "w1_snow_008",
  kind: "LINE",
  convo: "snow",
  speaker: "てべ猫呆れ3",
  text: "「……ボク、寒いとこも苦手」",
  ui: { bg: "SNOWFIELD", left: "てべ猫呆れ3", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40},
  effects: [{ type: "PLAY_SE", key: "SE16_BLIZZARD" }],
},
"w1_snow_008:GOTO": { id: "w1_snow_008:GOTO", kind: "GOTO", goto: "w1_snow_010" },

w1_snow_010: {
  id: "w1_snow_010",
  kind: "LINE",
  convo: "snow",
  speaker: "ナレーション",
  text: "苦手なものばっかじゃん。",
  ui: { bg: "SNOWFIELD", left: "てべ猫呆れ3", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40},
},
"w1_snow_010:GOTO": { id: "w1_snow_010:GOTO", kind: "GOTO", goto: "w1_snow_011" },

w1_snow_011: {
  id: "w1_snow_011",
  kind: "EFFECT",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE04_RUN" },
  { type: "WAIT", ms: 1500 }],
  goto: "w1_snow_012",
},

w1_snow_012: {
  id: "w1_snow_012",
  kind: "LINE",
  convo: "snow",
  speaker: "冒険者A",
  text: "「そこの人、逃げて！」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_012:GOTO": { id: "w1_snow_012:GOTO", kind: "GOTO", goto: "w1_snow_0125" },

w1_snow_0125: {
  id: "w1_snow_0125",
  kind: "LINE",
  convo: "snow",
  speaker: "冒険者B",
  text: "「モンスターが来るぞ！」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_0125:GOTO": { id: "w1_snow_0125:GOTO", kind: "GOTO", goto: "w1_snow_013" },

w1_snow_013: {
  id: "w1_snow_013",
  kind: "EFFECT",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者３",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_snow_014",
},

w1_snow_014: {
  id: "w1_snow_014",
  kind: "LINE",
  convo: "snow",
  speaker: "ナレーション",
  text: "モンスター！？ 手助けします！",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者３",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_014:GOTO": { id: "w1_snow_014:GOTO", kind: "GOTO", goto: "w1_snow_015" },

w1_snow_015: {
  id: "w1_snow_015",
  kind: "LINE",
  convo: "snow",
  speaker: "冒険者A",
  text: "「戦っちゃダメ！」",
  ui: {
    bg: "SNOWFIELD",
    left: "冒険者A",
    centerLeft: 0.1,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 40,
    right: "元冒険者３",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_015:GOTO": { id: "w1_snow_015:GOTO", kind: "GOTO", goto: "w1_snow_019" },

w1_snow_019: {
  id: "w1_snow_019",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_023",
},

w1_deckbuild_023: {
  id: "w1_deckbuild_023",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_023:GOTO": { id: "w1_deckbuild_023:GOTO", kind: "GOTO", goto: "w1_battle_023" },

// バトル
w1_battle_023: {
  id: "w1_battle_023",
  kind: "BATTLE",
  stageId: 22,
  enemyId: "FORMER_ADVENTURER_3",
  winGoto: "w1_snow_after_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_snow_after_001: {
  id: "w1_snow_after_001",
  kind: "EFFECT",
  effects: [ { type: "FADE_IN", ms: 450 },{ type: "PLAY_BGM", key: "BGM10" }],
  goto: "w1_snow_after_0015",
},

w1_snow_after_0015: {
  id: "w1_snow_after_0015",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "大丈夫ですか？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_0015:GOTO": {
  id: "w1_snow_after_0015:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_003",
},

w1_snow_after_003: {
  id: "w1_snow_after_003",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者A",
  text: "「大丈夫な訳ないでしょ！ なんで殺したの！？\nダメって言ったのに……！」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_003:GOTO": {
  id: "w1_snow_after_003:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_004",
},

w1_snow_after_004: {
  id: "w1_snow_after_004",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "え！？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_004:GOTO": {
  id: "w1_snow_after_004:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_005",
},

w1_snow_after_005: {
  id: "w1_snow_after_005",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text: "「やめろ。仕方ないだろ」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_005:GOTO": {
  id: "w1_snow_after_005:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_0055",
},

w1_snow_after_0055: {
  id: "w1_snow_after_0055",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text: "「申し訳なかった……。手助け、感謝する」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_0055:GOTO": {
  id: "w1_snow_after_0055:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_006",
},

w1_snow_after_006: {
  id: "w1_snow_after_006",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "あの、どういうことですか？\nモンスターに襲われてたんじゃ……",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_006:GOTO": {
  id: "w1_snow_after_006:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_007",
},

w1_snow_after_007: {
  id: "w1_snow_after_007",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者A",
  text: "「モンスターじゃない！\nモンスターなんかじゃ……ないのに……」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_007:GOTO": {
  id: "w1_snow_after_007:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_008",
},

w1_snow_after_008: {
  id: "w1_snow_after_008",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text:
    "「もう手遅れだっただろ。\n他の誰かに迷惑をかける前に、こうなって良かったと思おう」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_008:GOTO": {
  id: "w1_snow_after_008:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_009",
},

w1_snow_after_009: {
  id: "w1_snow_after_009",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "ちょっと待ってください。意味が分かりません。\n何の話をしているんですか？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_009:GOTO": {
  id: "w1_snow_after_009:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_010",
},

w1_snow_after_010: {
  id: "w1_snow_after_010",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text:
    "「そうか。君はまだ知らないんだな。\n俺たちも魔王を倒しに来たんだが、もうリタイアだ」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_010:GOTO": {
  id: "w1_snow_after_010:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_011",
},

w1_snow_after_011: {
  id: "w1_snow_after_011",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "あの、俺は知らないって……何を……？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_011:GOTO": {
  id: "w1_snow_after_011:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_012",
},

w1_snow_after_012: {
  id: "w1_snow_after_012",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者A",
  text: "「あんたがさっき倒したのは……」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_012:GOTO": {
  id: "w1_snow_after_012:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_0125",
},

w1_snow_after_0125: {
  id: "w1_snow_after_0125",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者A",
  text: "「私達の仲間よ！」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_0125:GOTO": {
  id: "w1_snow_after_0125:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_013",
},

w1_snow_after_013: {
  id: "w1_snow_after_013",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "え！？ モンスターが仲間……？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者A",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_013:GOTO": {
  id: "w1_snow_after_013:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_014",
},

w1_snow_after_014: {
  id: "w1_snow_after_014",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text: "「仲間だった……だな」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_014:GOTO": {
  id: "w1_snow_after_014:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_0145",
},

w1_snow_after_0145: {
  id: "w1_snow_after_0145",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text: "「気をつけろ。この先にとんでもなくヤバイのがいる」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_0145:GOTO": {
  id: "w1_snow_after_0145:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_015",
},

w1_snow_after_015: {
  id: "w1_snow_after_015",
  kind: "LINE",
  convo: "snow_after",
  speaker: "ナレーション",
  text: "ヤバいのって、どんな？",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_015:GOTO": {
  id: "w1_snow_after_015:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_016",
},

w1_snow_after_016: {
  id: "w1_snow_after_016",
  kind: "LINE",
  convo: "snow_after",
  speaker: "冒険者B",
  text: "「気をつけろ。できれば戦うな」",
  ui: {
    bg: "SNOWFIELD",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "冒険者B",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 40,
  },
},
"w1_snow_after_016:GOTO": {
  id: "w1_snow_after_016:GOTO",
  kind: "GOTO",
  goto: "w1_snow_after_017",
},

w1_snow_after_017: {
  id: "w1_snow_after_017",
  kind: "EFFECT",
  effects: [
    { type: "PLAY_SE", key: "SE10_LEAVE" },{ type: "WAIT", ms: 500 },{ type: "FADE_OUT", ms: 1000 },
  ],
  goto: "w1_demonland_001",
},

// 魔王領
w1_demonland_001: {
  id: "w1_demonland_001",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM11" }, { type: "FADE_IN", ms: 450 },{ type: "WAIT", ms: 1000 }],
  goto: "w1_demonland_002",
},

w1_demonland_002: {
  id: "w1_demonland_002",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text: "「やっと雪がなくなったね。寒いのも熱いのもコリゴリだよ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_002:GOTO": { id: "w1_demonland_002:GOTO", kind: "GOTO", goto: "w1_demonland_003" },

w1_demonland_003: {
  id: "w1_demonland_003",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "なぁ、てべ猫。ヤバいのってどんなヤツだろ？\n戦うなっていうほど強いのか？",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_003:GOTO": { id: "w1_demonland_003:GOTO", kind: "GOTO", goto: "w1_demonland_004" },

w1_demonland_004: {
  id: "w1_demonland_004",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text: "「もう魔王城が近いからね。モンスターのレベルも高くなってると思うよ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_004:GOTO": { id: "w1_demonland_004:GOTO", kind: "GOTO", goto: "w1_demonland_005" },

w1_demonland_005: {
  id: "w1_demonland_005",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text:"てゆーかさ、モンスターって何なんだ？",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_005:GOTO": { id: "w1_demonland_005:GOTO", kind: "GOTO", goto: "w1_demonland_0055" },

w1_demonland_0055: {
  id: "w1_demonland_0055",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text:"さっきの冒険者たち、モンスターが仲間だったなんて……\nまるで……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0055:GOTO": { id: "w1_demonland_0055:GOTO", kind: "GOTO", goto: "w1_demonland_0057" },

w1_demonland_0057: {
  id: "w1_demonland_0057",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text:"まるで、モンスターが元は人間だったみたいじゃないか！",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0057:GOTO": { id: "w1_demonland_0057:GOTO", kind: "GOTO", goto: "w1_demonland_006" },

w1_demonland_006: {
  id: "w1_demonland_006",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text: "「そうだよ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_006:GOTO": { id: "w1_demonland_006:GOTO", kind: "GOTO", goto: "w1_demonland_007" },

w1_demonland_007: {
  id: "w1_demonland_007",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "そうだよって……お前……！",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_007:GOTO": { id: "w1_demonland_007:GOTO", kind: "GOTO", goto: "w1_demonland_008" },

w1_demonland_008: {
  id: "w1_demonland_008",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text:
    "「モンスターはマナが大好きなんだ。特に人の持つマナがね」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_008:GOTO": { id: "w1_demonland_008:GOTO", kind: "GOTO", goto: "w1_demonland_0082" },

w1_demonland_0082: {
  id: "w1_demonland_0082",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text:
    "「モンスターに襲われ、マナが穢されてた人はモンスター化する。\nもちろんヒトだけじゃなく、マナを持っている全てのものが同じだよ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0082:GOTO": { id: "w1_demonland_0082:GOTO", kind: "GOTO", goto: "w1_demonland_0083" },

w1_demonland_0083: {
  id: "w1_demonland_0083",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text:
    "つまり……？",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0083:GOTO": { id: "w1_demonland_0083:GOTO", kind: "GOTO", goto: "w1_demonland_0084" },

w1_demonland_0084: {
  id: "w1_demonland_0084",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text:
    "「つまり、モンスターにマナを穢されたものがモンスターになる。\nそれが真実だよ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0084:GOTO": { id: "w1_demonland_0084:GOTO", kind: "GOTO", goto: "w1_demonland_009" },

w1_demonland_009: {
  id: "w1_demonland_009",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "なんで……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_009:GOTO": { id: "w1_demonland_009:GOTO", kind: "GOTO", goto: "w1_demonland_0095" },

w1_demonland_0095: {
  id: "w1_demonland_0095",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "なんでそんな大事なこと、黙ってたんだよ！",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0095:GOTO": { id: "w1_demonland_0095:GOTO", kind: "GOTO", goto: "w1_demonland_010" },

w1_demonland_010: {
  id: "w1_demonland_010",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text: "「だって、聞かれなかったから」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_010:GOTO": { id: "w1_demonland_010:GOTO", kind: "GOTO", goto: "w1_demonland_0105" },

w1_demonland_0105: {
  id: "w1_demonland_0105",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_0105:GOTO": { id: "w1_demonland_0105:GOTO", kind: "GOTO", goto: "w1_demonland_011" },

w1_demonland_011: {
  id: "w1_demonland_011",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者４",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_demonland_012",
},

w1_demonland_012: {
  id: "w1_demonland_012",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫",
  text: "「イッチ、モンスター！」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者４",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_demonland_012:GOTO": { id: "w1_demonland_012:GOTO", kind: "GOTO", goto: "w1_demonland_013" },

w1_demonland_013: {
  id: "w1_demonland_013",
  kind: "LINE",
  convo: "demonland",
  speaker: "ナレーション",
  text: "……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者４",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_demonland_013:GOTO": { id: "w1_demonland_013:GOTO", kind: "GOTO", goto: "w1_demonland_014" },

w1_demonland_014: {
  id: "w1_demonland_014",
  kind: "LINE",
  convo: "demonland",
  speaker: "てべ猫慌て",
  text: "「モンスターでたよ、イッチ！」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫慌て",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元冒険者４",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_demonland_014:GOTO": { id: "w1_demonland_014:GOTO", kind: "GOTO", goto: "w1_demonland_015" },

w1_demonland_015: {
  id: "w1_demonland_015",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_024",
},

w1_deckbuild_024: {
  id: "w1_deckbuild_024",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_024:GOTO": { id: "w1_deckbuild_024:GOTO", kind: "GOTO", goto: "w1_battle_024" },

// バトル
w1_battle_024: {
  id: "w1_battle_024",
  kind: "BATTLE",
  stageId: 23,
  enemyId: "FORMER_ADVENTURER_4",
  winGoto: "w1_demonland_after_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},


w1_demonland_after_001: {
  id: "w1_demonland_after_001",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM11" }, { type: "FADE_IN", ms: 450 },{ type: "WAIT", ms: 1000 }],
  goto: "w1_demonland_after_0015",
},

w1_demonland_after_0015: {
  id: "w1_demonland_after_0015",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "ナレーション",
  text: "殺した……人を、たくさん……俺は……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_0015:GOTO": {
  id: "w1_demonland_after_0015:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_003",
},

w1_demonland_after_003: {
  id: "w1_demonland_after_003",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "てべ猫",
  text: "「人じゃないよ、イッチ。モンスターだよ？」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_003:GOTO": {
  id: "w1_demonland_after_003:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_004",
},

w1_demonland_after_004: {
  id: "w1_demonland_after_004",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "ナレーション",
  text:
    "でも、元は人間なんだろ！？",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_004:GOTO": {
  id: "w1_demonland_after_004:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_0045",
},

w1_demonland_after_0045: {
  id: "w1_demonland_after_0045",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "ナレーション",
  text:
    "俺は……人を助けるために、ここまでやってきたのに……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_0045:GOTO": {
  id: "w1_demonland_after_0045:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_005",
},

w1_demonland_after_005: {
  id: "w1_demonland_after_005",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "てべ猫",
  text: "「モンスターに自我はないし、人を襲うよ。\nイッチは正しいことをしてる」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_005:GOTO": {
  id: "w1_demonland_after_005:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_006",
},

w1_demonland_after_006: {
  id: "w1_demonland_after_006",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "ナレーション",
  text: "でも、モンスターから人に戻す方法だってあるかもしれない……",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_006:GOTO": {
  id: "w1_demonland_after_006:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_007",
},

w1_demonland_after_007: {
  id: "w1_demonland_after_007",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "てべ猫",
  text: "「残念だけど、一度モンスターになったら人には戻れない」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_007:GOTO": {
  id: "w1_demonland_after_007:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_008",
},

w1_demonland_after_008: {
  id: "w1_demonland_after_008",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "ナレーション",
  text: "分かんないだろ！ 何か方法があるかもしれない！",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_008:GOTO": {
  id: "w1_demonland_after_008:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_009",
},

w1_demonland_after_009: {
  id: "w1_demonland_after_009",
  kind: "LINE",
  convo: "demonland_after",
  speaker: "てべ猫",
  text:
    "「ないよ。一度マナが穢れたら元に戻らない。\nだから、魔王を倒すしかないんだ」",
  ui: {
    bg: "MAOU_LAND",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_demonland_after_009:GOTO": {
  id: "w1_demonland_after_009:GOTO",
  kind: "GOTO",
  goto: "w1_demonland_after_010",
},

w1_demonland_after_010: {
  id: "w1_demonland_after_010",
  kind: "EFFECT",
  effects: [{ type: "FADE_OUT", ms: 1000 },{ type: "WAIT", ms: 1500 },{ type: "FADE_IN", ms: 450 }],
  goto: "w1_castlefront_001",
},

// 魔王城前
w1_castlefront_001: {
  id: "w1_castlefront_001",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_SE", key: "SE09_GOGOGO" }, { type: "FADE_IN", ms: 450 },
  { type: "WAIT", ms: 1500 }],
  goto: "w1_castlefront_002",
},

w1_castlefront_002: {
  id: "w1_castlefront_002",
  kind: "LINE",
  convo: "castlefront",
  speaker: "てべ猫",
  text: "「やっと着いたね、魔王城」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_002:GOTO": { id: "w1_castlefront_002:GOTO", kind: "GOTO", goto: "w1_castlefront_003" },

w1_castlefront_003: {
  id: "w1_castlefront_003",
  kind: "LINE",
  convo: "castlefront",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_003:GOTO": { id: "w1_castlefront_003:GOTO", kind: "GOTO", goto: "w1_castlefront_004" },

w1_castlefront_004: {
  id: "w1_castlefront_004",
  kind: "LINE",
  convo: "castlefront",
  speaker: "てべ猫",
  text: "「しっかりしてよ、イッチ。\nまだグチグチ考えてるの？」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_004:GOTO": { id: "w1_castlefront_004:GOTO", kind: "GOTO", goto: "w1_castlefront_005" },

w1_castlefront_005: {
  id: "w1_castlefront_005",
  kind: "LINE",
  convo: "castlefront",
  speaker: "ナレーション",
  text: "違う。あれ……！",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_005:GOTO": { id: "w1_castlefront_005:GOTO", kind: "GOTO", goto: "w1_castlefront_006" },

w1_castlefront_006: {
  id: "ww1_castlefront_006",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
  effects: [{ type: "PLAY_SE", key: "SE17_SPECIAL_MONSTER" },
  { type: "WAIT", ms: 1500 }],
  goto: "w1_castlefront_007",
},

w1_castlefront_007: {
  id: "w1_castlefront_007",
  kind: "LINE",
  convo: "castlefront",
  speaker: "てべ猫",
  text:
    "「あれは……！」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
},
"w1_castlefront_007:GOTO": { id: "w1_castlefront_007:GOTO", kind: "GOTO", goto: "w1_castlefront_0075" },

w1_castlefront_0075: {
  id: "w1_castlefront_0075",
  kind: "LINE",
  convo: "castlefront",
  speaker: "てべ猫",
  text:
    "「さっきの冒険者が言ってたヤツだね。\nきっとあいつに負けてモンスターにされちゃったんだよ」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
},
"w1_castlefront_0075:GOTO": { id: "w1_castlefront_0075:GOTO", kind: "GOTO", goto: "w1_castlefront_008" },

w1_castlefront_008: {
  id: "w1_castlefront_008",
  kind: "LINE",
  convo: "castlefront",
  speaker: "ナレーション",
  text: "あのモンスターも、元は人間だったのか……？",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
},
"w1_castlefront_008:GOTO": { id: "w1_castlefront_008:GOTO", kind: "GOTO", goto: "w1_castlefront_009" },

w1_castlefront_009: {
  id: "w1_castlefront_009",
  kind: "LINE",
  convo: "castlefront",
  speaker: "てべ猫",
  text:
    "「そうだけど、もう人間じゃない。むしろ倒してあげた方がいいよ。\n誰かが倒してあげないと一生あそこで彷徨うんだ」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
},
"w1_castlefront_009:GOTO": { id: "w1_castlefront_009:GOTO", kind: "GOTO", goto: "w1_castlefront_010" },

w1_castlefront_010: {
  id: "w1_castlefront_010",
  kind: "LINE",
  convo: "castlefront",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元勇者",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 41,
  },
},
"w1_castlefront_010:GOTO": { id: "w1_castlefront_010:GOTO", kind: "GOTO", goto: "w1_castlefront_011" },

w1_castlefront_011: {
  id: "w1_castlefront_011",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_025",
},

w1_deckbuild_025: {
  id: "w1_deckbuild_025",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_025:GOTO": { id: "w1_deckbuild_025:GOTO", kind: "GOTO", goto: "w1_battle_025" },

// バトル
w1_battle_025: {
  id: "w1_battle_025",
  kind: "BATTLE",
  stageId: 24,
  enemyId: "FORMER_HERO",
  winGoto: "w1_castlefront_after_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_castlefront_after_001: {
  id: "w1_castlefront_after_001",
  kind: "LINE",
  convo: "castlefront_after",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM11" }, { type: "FADE_IN", ms: 450 }],
},
"w1_castlefront_after_001:GOTO": {
  id: "w1_castlefront_after_001:GOTO",
  kind: "GOTO",
  goto: "w1_castlefront_after_003",
},

w1_castlefront_after_003: {
  id: "w1_castlefront_after_003",
  kind: "LINE",
  convo: "castlefront_after",
  speaker: "てべ猫",
  text: "「頑張ったね、イッチ。\nさ、魔王城に行こう」",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_after_003:GOTO": {
  id: "w1_castlefront_after_003:GOTO",
  kind: "GOTO",
  goto: "w1_castlefront_after_004",
},

w1_castlefront_after_004: {
  id: "w1_castlefront_after_004",
  kind: "LINE",
  convo: "castlefront_after",
  speaker: "ナレーション",
  text: "（助けるためだからって、誰かを殺すことになるなら……\n　俺は何のために医者になった……？）",
  ui: {
    bg: "MAOU_CASTLE_FRONT",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castlefront_after_004:GOTO": {
  id: "w1_castlefront_after_004:GOTO",
  kind: "GOTO",
  goto: "w1_castlefront_after_005",
},

w1_castlefront_after_005: {
  id: "w1_castlefront_after_005",
  kind: "EFFECT",
  effects: [{ type: "FADE_OUT", ms: 1000 },{ type: "PLAY_SE", key: "SE01_FOOTSTEP" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_castle1f_001",
},

// 魔王城・１F
w1_castle1f_001: {
  id: "w1_castle1f_001",
  kind: "EFFECT",
  ui: {
    bg: "MAOU_CASTLE_1F",
    right: "執事のモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
  effects: [{ type: "FADE_IN", ms: 450 },{ type: "PLAY_BGM", key: "BGM12" }, { type: "PLAY_SE", key: "SE02_DOOR" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_castle1f_002",
},

w1_castle1f_002: {
  id: "w1_castle1f_002",
  kind: "LINE",
  convo: "castle1f",
  speaker: "てべ猫",
  text: "「たのもー！」",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "執事のモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" }],
},
"w1_castle1f_002:GOTO": { id: "w1_castle1f_002:GOTO", kind: "GOTO", goto: "w1_castle1f_003" },

w1_castle1f_003: {
  id: "w1_castle1f_003",
  kind: "LINE",
  convo: "castle1f",
  speaker: "てべ猫",
  text: "「さっそくモンスターだ！」",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "執事のモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_castle1f_003:GOTO": { id: "w1_castle1f_003:GOTO", kind: "GOTO", goto: "w1_castle1f_004" },

w1_castle1f_004: {
  id: "w1_castle1f_004",
  kind: "LINE",
  convo: "castle1f",
  speaker: "ナレーション",
  text: "…………",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "執事のモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_castle1f_004:GOTO": { id: "w1_castle1f_004:GOTO", kind: "GOTO", goto: "w1_castle1f_005" },

w1_castle1f_005: {
  id: "w1_castle1f_005",
  kind: "LINE",
  convo: "castle1f",
  speaker: "てべ猫",
  text: "「イッチ！」",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "執事のモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_castle1f_005:GOTO": { id: "w1_castle1f_005:GOTO", kind: "GOTO", goto: "w1_castle1f_006" },

w1_castle1f_006: {
  id: "w1_castle1f_006",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_026",
},

w1_deckbuild_026: {
  id: "w1_deckbuild_026",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_026:GOTO": { id: "w1_deckbuild_026:GOTO", kind: "GOTO", goto: "w1_battle_026" },

//　バトル
w1_battle_026: {
  id: "w1_battle_026",
  kind: "BATTLE",
  stageId: 25,
  enemyId: "FORMER_BUTLER",
  winGoto: "w1_castle1f_007",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_castle1f_007: {
  id: "w1_castle1f_007",
  kind: "EFFECT",
    effects: [{ type: "FADE_IN", ms: 450 },{ type: "PLAY_BGM", key: "BGM12" },],
  goto: "w1_castle1f_0075",
},

w1_castle1f_0075: {
  id: "w1_castle1f_0075",
  kind: "LINE",
  convo: "castle1f",
  speaker: "てべ猫",
  text: "「もう、イッチ！ しっかりしてよ！\nモンスターになった人は倒すしかないんだってば！」",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castle1f_0075:GOTO": { id: "w1_castle1f_0075:GOTO", kind: "GOTO", goto: "w1_castle1f_008" },

w1_castle1f_008: {
  id: "w1_castle1f_008",
  kind: "LINE",
  convo: "castle1f",
  speaker: "てべ猫",
  text: "「モンスターを生み出さないようにするために、\nその根本を……魔王を倒すんだ！」",
  ui: {
    bg: "MAOU_CASTLE_1F",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_castle1f_008:GOTO": { id: "w1_castle1f_008:GOTO", kind: "GOTO", goto: "w1_castle1f_009" },

w1_castle1f_009: {
  id: "w1_castle1f_009",
  kind: "EFFECT",
  effects: [{ type: "FADE_IN", ms: 450 }, { type: "PLAY_SE", key: "SE01_FOOTSTEP"},{ type: "WAIT", ms: 1500 }],
  goto: "w1_castle_stairs_001",
},

// 魔王城・階段
w1_castle_stairs_001: {
  id: "w1_castle_stairs_001",
  kind: "EFFECT",
  ui: {
    bg: "CASTLE_STAIRS",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [{ type: "FADE_IN", ms: 450 },
  { type: "WAIT", ms: 500 }],
  goto: "w1_castle_stairs_002",
},

w1_castle_stairs_002: {
  id: "w1_castle_stairs_002",
  kind: "EFFECT",
  ui: {
    bg: "CASTLE_STAIRS",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "メイドのモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
  effects: [{ type: "PLAY_SE", key: "SE05_MONSTER" },{ type: "WAIT", ms: 1800 }],
  goto: "w1_castle_stairs_003",
},

w1_castle_stairs_003: {
  id: "w1_castle_stairs_003",
  kind: "LINE",
  convo: "castle",
  speaker: "てべ猫",
  text: "「ここにも！押し通るよ！」",
  ui: {
    bg: "CASTLE_STAIRS",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "メイドのモンスター",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 42,
  },
},
"w1_castle_stairs_003:GOTO": { id: "w1_castle_stairs_003:GOTO", kind: "GOTO", goto: "w1_castle_stairs_004" },

w1_castle_stairs_004: {
  id: "w1_castle_stairs_004",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_027",
},

w1_deckbuild_027: {
  id: "w1_deckbuild_027",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_027:GOTO": { id: "w1_deckbuild_027:GOTO", kind: "GOTO", goto: "w1_battle_027" },

// バトル
w1_battle_027: {
  id: "w1_battle_027",
  kind: "BATTLE",
  stageId: 26,
  enemyId: "FORMER_MAID",
  winGoto: "w1_bedroom_001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

// 魔王城・寝室
w1_bedroom_001: {
  id: "w1_bedroom_001",
  kind: "EFFECT",
  ui: {
    bg: "CASTLE_BEDROOM",
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [
    { type: "PLAY_BGM", key: "BGM12" },
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 1000 },],
  goto: "w1_bedroom_0015",
},

w1_bedroom_0015: {
  id: "w1_bedroom_0015",
  kind: "EFFECT",
  ui: {
    bg: "CASTLE_BEDROOM",
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [
    { type: "PLAY_SE", key: "SE02_DOOR" },
],
  goto: "w1_bedroom_002",
},

w1_bedroom_002: {
  id: "w1_bedroom_002",
  kind: "LINE",
  convo: "bedroom",
  speaker: "てべ猫",
  text: "「この部屋かな？ あ……」",
  ui: {
    bg: "CASTLE_BEDROOM",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_bedroom_002:GOTO": { id: "w1_bedroom_002:GOTO", kind: "GOTO", goto: "w1_bedroom_003" },

w1_bedroom_003: {
  id: "w1_bedroom_003",
  kind: "LINE",
  convo: "bedroom",
  speaker: "ナレーション",
  text: "子供……？",
  ui: {
    bg: "CASTLE_BEDROOM",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_bedroom_003:GOTO": { id: "w1_bedroom_003:GOTO", kind: "GOTO", goto: "w1_bedroom_004" },

w1_bedroom_004: {
  id: "w1_bedroom_004",
  kind: "LINE",
  convo: "bedroom",
  speaker: "てべ猫",
  text: "「イッチ？」",
  ui: {
    bg: "CASTLE_BEDROOM",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_bedroom_004:GOTO": { id: "w1_bedroom_004:GOTO", kind: "GOTO", goto: "w1_bedroom_005" },

w1_bedroom_005: {
  id: "w1_bedroom_005",
  kind: "LINE",
  convo: "bedroom",
  speaker: "ナレーション",
  text: "先を急ごう。",
  ui: {
    bg: "CASTLE_BEDROOM",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_bedroom_005:GOTO": { id: "w1_bedroom_005:GOTO", kind: "GOTO", goto: "w1_bedroom_006" },

w1_bedroom_006: {
  id: "w1_bedroom_006",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE10_LEAVE" },{ type: "WAIT", ms: 1000 }, { type: "FADE_OUT", ms: 1000 },],
  goto: "w1_throne_maou_001",
},

// 魔王城・玉座
w1_throne_maou_001: {
  id: "w1_throne_maou_001",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [
    { type: "PLAY_SE", key: "SE02_DOOR" },
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 1000 }, 
  ],
  goto: "w1_throne_maou_002",
},

w1_throne_maou_002: {
  id: "w1_throne_maou_002",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「ねぇ、イッチ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_002:GOTO": { id: "w1_throne_maou_002:GOTO", kind: "GOTO", goto: "w1_throne_maou_0033" },

w1_throne_maou_0033: {
  id: "w1_throne_maou_0033",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ん？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_0033:GOTO": { id: "w1_throne_maou_0033:GOTO", kind: "GOTO", goto: "w1_throne_maou_0035" },

w1_throne_maou_0035: {
  id: "w1_throne_maou_0035",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「さっきの、戦わなくていいの？」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_0035:GOTO": { id: "w1_throne_maou_0035:GOTO", kind: "GOTO", goto: "w1_throne_maou_004" },

w1_throne_maou_004: {
  id: "w1_throne_maou_004",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "子供だぞ。戦えるか。",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_004:GOTO": { id: "w1_throne_maou_004:GOTO", kind: "GOTO", goto: "w1_throne_maou_0045" },

w1_throne_maou_0045: {
  id: "w1_throne_maou_0045",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ここが最上階のはずだけど、誰もいないな……\n魔王は？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_0045:GOTO": { id: "w1_throne_maou_0045:GOTO", kind: "GOTO", goto: "w1_throne_maou_005" },

w1_throne_maou_005: {
  id: "w1_throne_maou_005",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「魔王ならさっきの……」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_throne_maou_005:GOTO": { id: "w1_throne_maou_005:GOTO", kind: "GOTO", goto: "w1_throne_maou_006" },

w1_throne_maou_006: {
  id: "w1_throne_maou_006",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [{ type: "PLAY_SE", key: "SE24_RUSTLE" },
    { type: "WAIT", ms: 1500 }, 
  ],
  goto: "w1_throne_mao_007",
},

w1_throne_mao_007: {
  id: "w1_throne_mao_007",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「勇者、じゃな？ 我を倒しに来たのか」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_007:GOTO": { id: "w1_throne_mao_007:GOTO", kind: "GOTO", goto: "w1_throne_mao_008" },

w1_throne_mao_008: {
  id: "w1_throne_mao_008",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "さっきの子供？ ……倒しにきたって？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_008:GOTO": { id: "w1_throne_maoe_008:GOTO", kind: "GOTO", goto: "w1_throne_mao_009" },

w1_throne_mao_009: {
  id: "w1_throne_mao_009",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「イッチ、あいつが魔王だよ！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_009:GOTO": { id: "w1_throne_mao_009:GOTO", kind: "GOTO", goto: "w1_throne_mao_010" },

w1_throne_mao_010: {
  id: "w1_throne_mao_010",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ええ！？ こんな子供が……？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_010:GOTO": { id: "w1_throne_mao_010:GOTO", kind: "GOTO", goto: "w1_throne_mao_011" },

w1_throne_mao_011: {
  id: "w1_throne_mao_011",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「姿形などに意味はない。\n我はお前よりずっと長く生きているぞ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_011:GOTO": { id: "w1_throne_mao_011:GOTO", kind: "GOTO", goto: "w1_throne_mao_012" },

w1_throne_mao_012: {
  id: "w1_throne_mao_012",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫喜び",
  text: "「イッチ。最終決戦だよ！ \nさぁ、魔王を倒して世界に平和を取り戻すんだ！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫喜び",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_012:GOTO": { id: "w1_throne_mao_012:GOTO", kind: "GOTO", goto: "w1_throne_mao_013" },

w1_throne_mao_013: {
  id: "w1_throne_mao_013",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「だ、そうだ……勇者よ、来るがいい！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫喜び",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [{ type: "PLAY_SE", key: "SE19_GOU" }],
},
"w1_throne_mao_013:GOTO": { id: "w1_throne_mao_013:GOTO", kind: "GOTO", goto: "w1_throne_mao_014" },

w1_throne_mao_014: {
  id: "w1_throne_mao_014",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "魔王、聞きたいことがある。\nモンスターは本当にお前が作りだしてるのか？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_014:GOTO": { id: "w1_throne_mao_014:GOTO", kind: "GOTO", goto: "w1_throne_mao_015" },

w1_throne_mao_015: {
  id: "w1_throne_mao_015",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「……それを聞いてどうする？\n仮に違うと言ったところで、我の言葉を信じられるのか？」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_015:GOTO": { id: "w1_throne_mao_015:GOTO", kind: "GOTO", goto: "w1_throne_mao_016" },

w1_throne_mao_016: {
  id: "w1_throne_mao_016",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「どうしたの、イッチ。魔王だよ？ 世界の敵だよ！？」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_016:GOTO": { id: "w1_throne_mao:GOTO", kind: "GOTO", goto: "w1_throne_mao_017" },

w1_throne_mao_017: {
  id: "w1_throne_mao_017",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ずっと違和感があったんだ。なぜ遠く離れた王国内にもモンスターが\nいるんだって。急に城下町にモンスターが出るなんておかしいだろ。",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_017:GOTO": { id: "w1_throne_mao_017:GOTO", kind: "GOTO", goto: "w1_throne_mao_0175" },

w1_throne_mao_0175: {
  id: "w1_throne_mao_0175",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "人のマナを穢すことでモンスターになるなら、\nどうやって魔王はモンスターを作ってるんだ？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_0175:GOTO": { id: "w1_throne_mao_0175:GOTO", kind: "GOTO", goto: "w1_throne_mao_0176" },

w1_throne_mao_0176: {
  id: "w1_throne_mao_0176",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "そう考えてゆくと、ある疑惑が出てくる。",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_throne_mao_0176:GOTO": { id: "w1_throne_mao_0176:GOTO", kind: "GOTO", goto: "w1_throne_mao_019" },

w1_throne_mao_019: {
  id: "w1_throne_mao_019",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「ほう……疑惑、とは？」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_019:GOTO": { id: "w1_throne_mao_019:GOTO", kind: "GOTO", goto: "w1_throne_mao_020" },

w1_throne_mao_020: {
  id: "w1_throne_mao_020",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "モンスターを作ってるのは、魔王じゃない……",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_020:GOTO": { id: "w1_throne_mao_020:GOTO", kind: "GOTO", goto: "w1_throne_mao_0205" },

w1_throne_mao_0205: {
  id: "w1_throne_mao_0205",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "お前を隠れ蓑にモンスターをばら撒く、\n本当の黒幕がいるんじゃないのか？",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_0205:GOTO": { id: "w1_throne_mao_0205:GOTO", kind: "GOTO", goto: "w1_throne_mao_021" },

w1_throne_mao_021: {
  id: "w1_throne_mao_021",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「くくく……」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_021:GOTO": { id: "w1_throne_mao_021:GOTO", kind: "GOTO", goto: "w1_throne_mao_0215" },

w1_throne_mao_0215: {
  id: "w1_throne_mao_0215",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「はーっはっはっはっはっ！」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_0215:GOTO": { id: "w1_throne_mao_0215:GOTO", kind: "GOTO", goto: "w1_throne_mao_023" },

w1_throne_mao_023: {
  id: "w1_throne_mao_023",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「もし、それが本当だとして……お前はどうする？」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_023:GOTO": { id: "w1_throne_mao_023:GOTO", kind: "GOTO", goto: "w1_throne_mao_024" },

w1_throne_mao_024: {
  id: "w1_throne_mao_024",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ある人に言われたんだ。戦う相手が何者かを知れって。",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_024:GOTO": { id: "w1_throne_mao_024:GOTO", kind: "GOTO", goto: "w1_throne_mao_0245" },

w1_throne_mao_0245: {
  id: "w1_throne_mao_0245",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「なるほど……」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_0245:GOTO": { id: "w1_throne_mao_0245:GOTO", kind: "GOTO", goto: "w1_throne_mao_0247" },

w1_throne_mao_0247: {
  id: "w1_throne_mao_0247",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
  effects: [{ type: "WAIT", ms: 1500 }],
  goto: "w1_throne_mao_025",
},

w1_throne_mao_025: {
  id: "w1_throne_mao_025",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「お前なら、本当の意味でこの世界を救えるのかもしれんな…………」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_025:GOTO": { id: "w1_throne_mao_025:GOTO", kind: "GOTO", goto: "w1_throne_mao_0255" },

w1_throne_mao_0255: {
  id: "w1_throne_mao_0255",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「そうだ。お前の言う通りモンスターは……」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_throne_mao_0255:GOTO": { id: "w1_throne_mao_0255:GOTO", kind: "GOTO", goto: "w1_throne_mao_026" },

w1_throne_mao_026: {
  id: "w1_throne_mao_026",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
  effects: [{ type: "PLAY_SE", key: "SE26_SHOT" }, { type: "WAIT", ms: 600 }],
  goto: "w1_throne_mao_027",
},

w1_throne_mao_027: {
  id: "w1_throne_mao_027",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「危ない！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "魔王", centerRight: 0.2, rightY: -5, rightWidthPct: 35},
},
"w1_throne_mao_027:GOTO": { id: "w1_throne_mao_027:GOTO", kind: "GOTO", goto: "w1_throne_mao_028" },

w1_throne_mao_028: {
  id: "w1_throne_mao_028",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftY: -5,
    leftWidthPct: 35,
  },
  effects: [{ type: "PLAY_SE", key: "SE21_THUD" },{ type: "WAIT", ms: 600 }],
  goto: "w1_throne_whiteout_002",
},

w1_throne_whiteout_002: {
  id: "w1_throne_whiteout_002",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "うわっ！",
  ui: { bg: "WHITE" },
  effects: [{ type: "PLAY_SE", key: "SE27_EXPLOSION" }],
},
"w1_throne_whiteout_002:GOTO": { id: "w1_throne_whiteout_002:GOTO", kind: "GOTO", goto: "w1_throne_mao_029" },

w1_throne_mao_029: {
  id: "w1_throne_mao_029",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫慌て",
  text: "「イッチ、大丈夫！？」",
  ui: { bg: "throne_maou", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_throne_mao_029:GOTO": { id: "w1_throne_mao_029:GOTO", kind: "GOTO", goto: "w1_throne_mao_030" },

w1_throne_mao_030: {
  id: "w1_throne_mao_030",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ああ……なんとか……",
  ui: { bg: "throne_maou", left: "てべ猫慌て", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_throne_mao_030:GOTO": { id: "w1_throne_mao_030:GOTO", kind: "GOTO", goto: "w1_throne_mao_0305" },

w1_throne_mao_0305: {
  id: "w1_throne_mao_0305",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "（魔王が俺を助けてくれた……？）",
  ui: { bg: "throne_maou", left: "魔王",
    centerLeft: 0.1,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35 },
},
"w1_throne_mao_0305:GOTO": { id: "w1_throne_mao_0305:GOTO", kind: "GOTO", goto: "w1_throne_mao_031" },

w1_throne_mao_031: {
  id: "w1_throne_mao_031",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "？？？",
  text: "「邪魔をするな、魔王よ」",
  ui: { bg: "throne_maou", left: "魔王",
    centerLeft: 0.1,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35 },
},
"w1_throne_mao_031:GOTO": { id: "w1_throne_mao_031:GOTO", kind: "GOTO", goto: "w1_throne_mao_032" },

w1_throne_mao_032: {
  id: "w1_throne_mao_032",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「誰っ！？」",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40 },
},
"w1_throne_mao_032:GOTO": { id: "w1_throne_mao_032:GOTO", kind: "GOTO", goto: "w1_throne_king_001" },

w1_throne_king_001: {
  id: "w1_throne_king_001",
  kind: "EFFECT",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
  effects: [{ type: "PLAY_SE", key: "SE07_DOOR_BANG" }, { type: "PLAY_SE", key: "SE09_GOGOGO" },{ type: "WAIT", ms: 1000 }],
  goto: "w1_throne_king_002",
},

w1_throne_king_002: {
  id: "w1_throne_king_002",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text: "「まさか、ここまで辿りつくとは思ってなかったぞ、勇者イッチよ」",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_002:GOTO": { id: "w1_throne_king_002:GOTO", kind: "GOTO", goto: "w1_throne_king_003" },

w1_throne_king_003: {
  id: "w1_throne_king_003",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫驚き",
  text: "「王様！？」",
  ui: { bg: "throne_maou", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_003:GOTO": { id: "w1_throne_king_003:GOTO", kind: "GOTO", goto: "w1_throne_king_004" },

w1_throne_king_004: {
  id: "w1_throne_king_004",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "やはり、アンタか……",
  ui: { bg: "throne_maou", left: "てべ猫驚き", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_king_004:GOTO": { id: "w1_throne_king_004:GOTO", kind: "GOTO", goto: "w1_throne_king_005" },

w1_throne_king_005: {
  id: "w1_throne_king_005",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text: "「ほう、気づいていたか……」",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_king_005:GOTO": { id: "w1_throne_king_005:GOTO", kind: "GOTO", goto: "w1_throne_king_006" },

w1_throne_king_006: {
  id: "w1_throne_king_006",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "最初にアンタが言ったじゃないか。世界の均衡を保つって。",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_006:GOTO": { id: "w1_throne_king_006:GOTO", kind: "GOTO", goto: "w1_throne_king_0063" },

w1_throne_king_0063: {
  id: "w1_throne_king_0063",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "なのに、モンスターを生み出す魔王を倒してしまえば、均衡は一気に\n壊される。言ってることが矛盾してるんだ！",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_king_0063:GOTO": { id: "w1_throne_king_0063:GOTO", kind: "GOTO", goto: "w1_throne_king_0065" },

w1_throne_king_0065: {
  id: "w1_throne_king_0065",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "アンタは魔王を倒そうなんて思っちゃいない！\n均衡を保つために勇者を召喚して、モンスターを間引いてるだけだ！",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_0065:GOTO": { id: "w1_throne_king_0065:GOTO", kind: "GOTO", goto: "w1_throne_king_007" },

w1_throne_king_007: {
  id: "w1_throne_king_007",
  kind: "LINE",
  convo: "tthrone_maou",
  speaker: "王",
  text: "「なかなか鋭いじゃないか」",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_king_007:GOTO": { id: "w1_throne_king_007:GOTO", kind: "GOTO", goto: "w1_throne_king_0077" },

w1_throne_king_0077: {
  id: "w1_throne_king_0077",
  kind: "LINE",
  convo: "tthrone_maou",
  speaker: "王",
  text: "「君の言う通り、勇者の役割はマナの循環。\nすでに想像以上の働きをしてくれた。礼を言おう」",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_0077:GOTO": { id: "w1_throne_king_0077:GOTO", kind: "GOTO", goto: "w1_throne_king_008" },

w1_throne_king_008: {
  id: "w1_throne_king_008",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "マナの循環とはなんだ？\nマナが穢れたら魔素になるんじゃないのか？",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_008:GOTO": { id: "w1_throne_king_008:GOTO", kind: "GOTO", goto: "w1_throne_king_009" },

w1_throne_king_009: {
  id: "w1_throne_king_009",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「穢れなど、方便よ」",
   ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_009:GOTO": { id: "w1_throne_king_009:GOTO", kind: "GOTO", goto: "w1_throne_king_010" },

w1_throne_king_010: {
  id: "w1_throne_king_010",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「この世界はマナと魔素が変換し合うことで循環が生まれ、\nそこに意志など介在せず、ただエネルギーだけがある」",
   ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
},
"w1_throne_king_010:GOTO": { id: "w1_throne_king_010:GOTO", kind: "GOTO", goto: "w1_throne_king_011" },

w1_throne_king_011: {
  id: "w1_throne_king_011",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「全てのもの、それは人やモンスターだけでなく、動物や植物、水や空気、\nその全てが循環の中にあり、循環なしでは生きてゆくことはできぬ」",
   ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_king_011:GOTO": { id: "w1_throne_king_011:GOTO", kind: "GOTO", goto: "w1_throne_maou_012" },

w1_throne_maou_012: {
  id: "w1_throne_maou_012",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「しかし……１００年前に突然、循環が消滅した」",
   ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_maou_012:GOTO": { id: "w1_throne_maou_012:GOTO", kind: "GOTO", goto: "w1_throne_maou_100" },

w1_throne_maou_100: {
  id: "w1_throne_maou_100",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「原因は私にも分からぬ。\nただ全てのものが枯れてゆき、世界は衰退を始めた」",
   ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_maou_100:GOTO": { id: "w1_throne_maou_100:GOTO", kind: "GOTO", goto: "w1_throne_maou_101" },

w1_throne_maou_101: {
  id: "w1_throne_maou_101",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "１００年前……？\nそれって、魔王が突然現われたっていう……",
  ui: { bg: "throne_maou", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
},
"w1_throne_maou_101:GOTO": { id: "w1_throne_maou_101:GOTO", kind: "GOTO", goto: "w1_throne_maou_102" },

w1_throne_maou_102: {
  id: "w1_throne_maou_102",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「そう、１００年前だ……」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_102:GOTO": { id: "w1_throne_maou_102:GOTO", kind: "GOTO", goto: "w1_throne_maou_1025" },

w1_throne_maou_1025: {
  id: "w1_throne_maou_1025",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「王はマナの循環を作るため、モンスターというアルゴリズムを構築し、\nその制御中枢として我を作った」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_1025:GOTO": { id: "w1_throne_maou_1025:GOTO", kind: "GOTO", goto: "w1_throne_maou_103" },

w1_throne_maou_103: {
  id: "w1_throne_maou_103",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "それが、魔王出現のからくりか。",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_103:GOTO": { id: "w1_throne_maou_103:GOTO", kind: "GOTO", goto: "w1_throne_maou_104" },

w1_throne_maou_104: {
  id: "w1_throne_maou_104",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「モンスターになるとき、その者の持つマナから大量のエネルギーが放出される。\nその出がらしが魔素だ」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_104:GOTO": { id: "w1_throne_maou_104:GOTO", kind: "GOTO", goto: "w1_throne_maou_1045" },

w1_throne_maou_1045: {
  id: "w1_throne_maou_1045",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「モンスターが倒され魔素が破壊されると、\nその破片同士が寄り集まり、新たなマナとなる」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_1045:GOTO": { id: "w1_throne_maou_1045:GOTO", kind: "GOTO", goto: "w1_throne_maou_1047" },

w1_throne_maou_1047: {
  id: "w1_throne_maou_1047",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「それを、こやつは無理やり作り出したのだ。\n人をモンスターにする“毒”をばら撒くことによってな」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_1047:GOTO": { id: "w1_throne_maou_1047:GOTO", kind: "GOTO", goto: "w1_throne_maou_105" },

w1_throne_maou_105: {
  id: "w1_throne_maou_105",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text: "「私は、その毒を”ウイルス”と呼んでおる！」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_105:GOTO": { id: "w1_throne_maou_105:GOTO", kind: "GOTO", goto: "w1_throne_maou_106" },

w1_throne_maou_106: {
  id: "w1_throne_maou_106",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "やっぱり、魔王の意思じゃなかったんだな……",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_106:GOTO": { id: "w1_throne_maou_106:GOTO", kind: "GOTO", goto: "w1_throne_maou_107" },

w1_throne_maou_107: {
  id: "w1_throne_maou_107",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「我は単なるシステムだ」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_107:GOTO": { id: "w1_throne_maou_107:GOTO", kind: "GOTO", goto: "w1_throne_maou_1075" },

w1_throne_maou_1075: {
  id: "w1_throne_maou_1075",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「紐付けされ、モンスターを生み出すデータソースとなるが、\n何の権限もない」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_1075:GOTO": { id: "w1_throne_maou_1075:GOTO", kind: "GOTO", goto: "w1_throne_maou_108" },

w1_throne_maou_108: {
  id: "w1_throne_maou_108",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "人をモンスターにするウイルス……",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_108:GOTO": { id: "w1_throne_maou_108:GOTO", kind: "GOTO", goto: "w1_throne_maou_1085" },

w1_throne_maou_1085: {
  id: "w1_throne_maou_1085",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "今まで俺が戦ってきたのは、\n全てウイルスに感染した人間だったってことか……！",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_1085:GOTO": { id: "w1_throne_maou_1085:GOTO", kind: "GOTO", goto: "w1_throne_maou_109" },

w1_throne_maou_109: {
  id: "w1_throne_maou_109",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「王よ……相変わらず、勇者に何も知らせず戦わせるのだな」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_109:GOTO": { id: "w1_throne_maou_109:GOTO", kind: "GOTO", goto: "w1_throne_maou_110" },

w1_throne_maou_110: {
  id: "w1_throne_maou_110",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王",
  text:
    "「魔王は私のやり方に反対だったな」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40
  },
},
"w1_throne_maou_110:GOTO": { id: "w1_throne_maou_110:GOTO", kind: "GOTO", goto: "w1_throne_maou_1105" },

w1_throne_maou_1105: {
  id: "w1_throne_maou_1105",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text:
    "「しかし、そのおかげでこの国は維持できる。\n人の生命も生活も秩序も保つことができるのだ」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_1105:GOTO": { id: "w1_throne_maou_1105:GOTO", kind: "GOTO", goto: "w1_throne_maou_1107" },

w1_throne_maou_1107: {
  id: "w1_throne_maou_1107",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text:
    "「ただ、ウイルスの拡散ってのは思い通りにいかんもんでな」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_1107:GOTO": { id: "w1_throne_maou_1107:GOTO", kind: "GOTO", goto: "w1_throne_maou_1108" },

w1_throne_maou_1108: {
  id: "w1_throne_maou_1108",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text:
    "「モンスターが増えすぎたときは、呼び出すんだ。\nお前みたいな勇者をな」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_1108:GOTO": { id: "w1_throne_maou_1108:GOTO", kind: "GOTO", goto: "w1_throne_maou_111" },

w1_throne_maou_111: {
  id: "w1_throne_maou_111",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "なるほど。それが勇者の正体か……",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_111:GOTO": { id: "w1_throne_maou_111:GOTO", kind: "GOTO", goto: "w1_throne_maou_112" },

w1_throne_maou_112: {
  id: "w1_throne_maou_112",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text: "「悪く思うなよ。これも人類のためだ」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_112:GOTO": { id: "w1_throne_maou_112:GOTO", kind: "GOTO", goto: "w1_throne_maou_113" },

w1_throne_maou_113: {
  id: "w1_throne_maou_113",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "なにが人類のためだ……！\n誰かを犠牲にする秩序になんの意味がある！？",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_113:GOTO": { id: "w1_throne_maou_113:GOTO", kind: "GOTO", goto: "w1_throne_maou_1135" },

w1_throne_maou_1135: {
  id: "w1_throne_maou_1135",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "平和なんて、それに気づかなきゃ意味ないのに、\nみんなモンスターに怯えて暮らしてるじゃないか！",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_1135:GOTO": { id: "w1_throne_maou_1135:GOTO", kind: "GOTO", goto: "w1_throne_maou_114" },

w1_throne_maou_114: {
  id: "w1_throne_maou_114",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text:
    "「分からんか……？ 私がやらなければ、\n100年前にこの国は滅んでいたのだ」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_114:GOTO": { id: "w1_throne_maou_114:GOTO", kind: "GOTO", goto: "w1_throne_maou_1147" },

w1_throne_maou_1147: {
  id: "w1_throne_maou_1147",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text:
    "「大局をみれば分かるだろう。やり方がどうであろうと、\n私が正義であることが！」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_1147:GOTO": { id: "w1_throne_maou_1147:GOTO", kind: "GOTO", goto: "w1_throne_maou_115" },

w1_throne_maou_115: {
  id: "w1_throne_maou_115",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "バカ言うな！ そんなの正義なわけあるか！\n大局を見過ぎて人を見れてないじゃないか！",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_115:GOTO": { id: "w1_throne_maou_115:GOTO", kind: "GOTO", goto: "w1_throne_maou_116" },

w1_throne_maou_116: {
  id: "w1_throne_maou_116",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "王1",
  text: "「視野が狭いヤツめ！ どちらにせよ……\nお前の仕事はここまでだ。そろそろ幕引きといこうじゃないか！」",
  ui: {
    bg: "throne_maou",
    right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30
  },
},
"w1_throne_maou_116:GOTO": { id: "w1_throne_maou_116:GOTO", kind: "GOTO", goto: "w1_throne_maou_117" },

w1_throne_maou_117: {
  id: "w1_throne_maou_117",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    right: "王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 200,
    rightWidthPct: 40,
    },
  effects: [
    { type: "PLAY_SE", key: "SE20_TRANSFORM" },
    { type: "PLAY_BGM", key: "BGM13" },
    { type: "GLITCH", ms: 2000 },
    { type: "BLINK_RIGHT", ms: 2000 },
    { type: "WAIT", ms: 2000 },
  ],
  goto: "w1_throne_maou_1175",
},

w1_throne_maou_1175: {
  id: "w1_throne_maou_1175",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    right: "元王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 150,
    rightWidthPct: 40,
    },
  effects: [
    { type: "WAIT", ms: 1500 },
  ],
  goto: "w1_throne_maou_118",
},

w1_throne_maou_118: {
  id: "w1_throne_maou_118",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫驚き",
  text: "「ええー！？ 王様がモンスターになっちゃった！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫驚き",
    centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,
    right: "元王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:44,
  },
},
"w1_throne_maou_118:GOTO": { id: "w1_throne_maou_118:GOTO", kind: "GOTO", goto: "w1_throne_maou_119" },

w1_throne_maou_119: {
  id: "w1_throne_maou_119",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「これが、王の本来の姿なのか……？」",
  ui: {
    bg: "throne_maou",
    left: "魔王",
    centerLeft: 0.2,
    leftScale: 1.0,
    leftY: -5,
    leftWidthPct: 35,
    right: "元王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:44,
  },
},
"w1_throne_maou_119:GOTO": { id: "w1_throne_maou_119:GOTO", kind: "GOTO", goto: "w1_throne_maou_120" },

w1_throne_maou_120: {
  id: "w1_throne_maou_120",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "一つ答えろ！",
  ui: {
    bg: "throne_maou",
    right: "元王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 150,
    rightWidthPct: 40,
  },
},
"w1_throne_maou_120:GOTO": { id: "w1_throne_maou_120:GOTO", kind: "GOTO", goto: "w1_throne_maou_1205" },

w1_throne_maou_1205: {
  id: "w1_throne_maou_1205",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "今までに召喚した勇者は、どうした？",
  ui: {
    bg: "throne_maou",
    right: "元王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 150,
    rightWidthPct: 40,
  },
},
"w1_throne_maou_1205:GOTO": { id: "w1_throne_maou_1205:GOTO", kind: "GOTO", goto: "w1_throne_maou_1207" },

w1_throne_maou_1207: {
  id: "w1_throne_maou_1207",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text:
    "お前の言う循環のために呼ばれた人達は、どうしたんだ！？",
  ui: {
    bg: "throne_maou",
    right: "元王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 150,
    rightWidthPct: 40,
  },
},
"w1_throne_maou_1207:GOTO": { id: "w1_throne_maou_1207:GOTO", kind: "GOTO", goto: "w1_throne_maou_121" },

w1_throne_maou_121: {
  id: "w1_throne_maou_121",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "元王",
  text:
    "「知りたくば来い、イッチ。\n他の勇者と同じように、お前もモンスターにしてやる！」",
  ui: {
    bg: "throne_maou",
    right: "元王",
    centerRight: 1,
    rightScale: 1.4,
    rightY: 150,
    rightWidthPct: 40,
  },
},
"w1_throne_maou_121:GOTO": { id: "w1_throne_maou_121:GOTO", kind: "GOTO", goto: "w1_throne_maou_122" },

w1_throne_maou_122: {
  id: "w1_throne_maou_122",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_028",
},

w1_deckbuild_028: {
  id: "w1_deckbuild_028",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_028:GOTO": { id: "w1_deckbuild_028:GOTO", kind: "GOTO", goto: "w1_battle_028" },

// バトル
w1_battle_028: {
  id: "w1_battle_028",
  kind: "BATTLE",
  stageId: 27,
  enemyId: "FORMER_KING",
  winGoto: "w1_after_b28_001", 
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_after_b28_001: {
  id: "w1_after_b28_001",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "元王",
  text:
    "「バカな……この私が負けるなど……」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:44,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM19" }],
},
"w1_after_b28_001:GOTO": { id: "w1_after_b28_001:GOTO", kind: "GOTO", goto: "w1_after_b28_0015" },

w1_after_b28_0015: {
  id: "w1_after_b28_0015",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "元王",
  text:
    "「だがなイッチ、お前も元の世界には戻れない……\nこの世界と共に朽ち果てるがいい……！」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:44,
  },
},
"w1_after_b28_0015:GOTO": { id: "w1_after_b28_0015:GOTO", kind: "GOTO", goto: "w1_after_b28_0017" },

w1_after_b28_0017: {
  id: "w1_after_b28_0017",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "元王",
    centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:44,
  },
  effects: [
  { type: "BLINK_RIGHT", ms: 1500 },{ type: "WAIT", ms: 1500 }],
  goto: "w1_after_b28_002",
},

w1_after_b28_002: {
  id: "w1_after_b28_002",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
  effects: [
  { type: "PLAY_SE", key: "SE21_THUD" },{ type: "WAIT", ms: 1500 }],
  goto: "w1_after_b28_004",
},

w1_after_b28_004: {
  id: "w1_after_b28_004",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫喜び",
  text: "「やったね、イッチ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫喜び",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_after_b28_004:GOTO": { id: "w1_after_b28_004:GOTO", kind: "GOTO", goto: "w1_after_b28_005" },

w1_after_b28_005: {
  id: "w1_after_b28_005",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ああ。でも……なんか……",
  ui: {
    bg: "throne_maou",
    left: "てべ猫喜び",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
  },
},
"w1_after_b28_005:GOTO": { id: "w1_after_b28_005:GOTO", kind: "GOTO", goto: "w1_after_b28_006" },

w1_after_b28_006: {
  id: "w1_after_b28_006",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「釈然としないか？」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_006:GOTO": { id: "w1_after_b28_006:GOTO", kind: "GOTO", goto: "w1_after_b28_007" },

w1_after_b28_007: {
  id: "w1_after_b28_007",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ああ……",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_007:GOTO": { id: "w1_after_b28_007:GOTO", kind: "GOTO", goto: "w1_after_b28_008" },

w1_after_b28_008: {
  id: "w1_after_b28_008",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「イッチ、これからどうする？」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_008:GOTO": { id: "w1_after_b28_008:GOTO", kind: "GOTO", goto: "w1_after_b28_009" },

w1_after_b28_009: {
  id: "w1_after_b28_009",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "どうするかな。元の世界の戻り方でも探してみるか……",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_009:GOTO": { id: "w1_after_b28_009:GOTO", kind: "GOTO", goto: "w1_after_b28_010" },

w1_after_b28_010: {
  id: "w1_after_b28_010",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫残念",
  text: "「…………」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_010:GOTO": { id: "w1_after_b28_010:GOTO", kind: "GOTO", goto: "w1_after_b28_011" },

w1_after_b28_011: {
  id: "w1_after_b28_011",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「…………」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_011:GOTO": { id: "w1_after_b28_011:GOTO", kind: "GOTO", goto: "w1_after_b28_012" },

w1_after_b28_012: {
  id: "w1_after_b28_012",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "どうした？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_012:GOTO": { id: "w1_after_b28_012:GOTO", kind: "GOTO", goto: "w1_after_b28_013" },

w1_after_b28_013: {
  id: "w1_after_b28_013",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫",
  text: "「イッチ……元の世界に戻る方法は、１つだけあるよ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_013:GOTO": { id: "w1_after_b28_013:GOTO", kind: "GOTO", goto: "w1_after_b28_014" },

w1_after_b28_014: {
  id: "w1_after_b28_014",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "本当か！？ どうやるんだ？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_014:GOTO": { id: "w1_after_b28_014:GOTO", kind: "GOTO", goto: "w1_after_b28_015" },

w1_after_b28_015: {
  id: "w1_after_b28_015",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「私を倒すことだ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [{ type: "PLAY_BGM", key: "BGM16" }],
},
"w1_after_b28_015:GOTO": { id: "w1_after_b28_015:GOTO", kind: "GOTO", goto: "w1_after_b28_016" },

w1_after_b28_016: {
  id: "w1_after_b28_016",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "えっ……？",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_016:GOTO": { id: "w1_after_b28_016:GOTO", kind: "GOTO", goto: "w1_after_b28_017" },

w1_after_b28_017: {
  id: "w1_after_b28_017",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫残念",
  text:
    "「実はそれしかないんだ……」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_017:GOTO": { id: "w1_after_b28_017:GOTO", kind: "GOTO", goto: "w1_after_b28_0175" },

w1_after_b28_0175: {
  id: "w1_after_b28_0175",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫残念",
  text:
    "「イッチは勇者でしょ。勇者の役割は魔王を倒すこと\nその目的を達成したら元の世界に戻れるはず」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_0175:GOTO": { id: "w1_after_b28_0175:5GOTO", kind: "GOTO", goto: "w1_after_b28_0177" },

w1_after_b28_0177: {
  id: "w1_after_b28_0177",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫残念",
  text:
    "「逆に、魔王を倒したのにこの世界に留まるのは、不具合を起こすよ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫残念",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_0177:GOTO": { id: "w1_after_b28_0177:5GOTO", kind: "GOTO", goto: "w1_after_b28_018" },

w1_after_b28_018: {
  id: "w1_after_b28_018",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「世界の理がお主を排除し、元の世界に戻すだろう」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_018:GOTO": { id: "w1_after_b28_018:GOTO", kind: "GOTO", goto: "w1_after_b28_019" },

w1_after_b28_019: {
  id: "w1_after_b28_019",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "いやいや、ちょっと待て。ダメだろ。悪い魔王ならいざ知らず、\n君は何もしていないのに倒すなんて……！",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_019:GOTO": { id: "w1_after_b28_019:GOTO", kind: "GOTO", goto: "w1_after_b28_020" },

w1_after_b28_020: {
  id: "w1_after_b28_020",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「我も王の真実を知りながら何もできなかった……\nいや、しなかった。同罪である」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_020:GOTO": { id: "w1_after_b28_020:GOTO", kind: "GOTO", goto: "w1_after_b28_021" },

w1_after_b28_021: {
  id: "w1_after_b28_021",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "それでも！ 俺のこと助けてくれたじゃないか！",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_021:GOTO": { id: "w1_after_b28_021:GOTO", kind: "GOTO", goto: "w1_after_b28_022" },

w1_after_b28_022: {
  id: "w1_after_b28_022",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「良いのだ。どちらにせよ循環を失ったこの世界は\nゆっくりと滅びに向かうだろう」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_022:GOTO": { id: "w1_after_b28_022:GOTO", kind: "GOTO", goto: "w1_after_b28_0225" },

w1_after_b28_0225: {
  id: "w1_after_b28_0225",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text:
    "「我らはこの世界の運命と向き合う。\nお前は、お前の世界で生きろ」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_0225:GOTO": { id: "w1_after_b28_0225:GOTO", kind: "GOTO", goto: "w1_after_b28_023" },

w1_after_b28_023: {
  id: "w1_after_b28_023",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "ちょっと待てよ。本当にそれしかないのか？\nそれに、このまま元の世界に戻ったら、逃げるみたいじゃんか！",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_023:GOTO": { id: "w1_after_b28_023:GOTO", kind: "GOTO", goto: "w1_after_b28_024" },

w1_after_b28_024: {
  id: "w1_after_b28_024",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "なんとか言ってくれよ、てべ猫！",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_024:GOTO": { id: "w1_after_b28_024:GOTO", kind: "GOTO", goto: "w1_after_b28_025" },

w1_after_b28_025: {
  id: "w1_after_b28_025",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "てべ猫泣き",
  text: "「…………」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫泣き",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b28_025:GOTO": { id: "w1_after_b28_025:GOTO", kind: "GOTO", goto: "w1_after_b28_026" },

w1_after_b28_026: {
  id: "w1_after_b28_026",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「イッチ。ありがとう」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_after_b28_026:GOTO": { id: "w1_after_b28_026:GOTO", kind: "GOTO", goto: "w1_after_b28_0265" },

w1_after_b28_0265: {
  id: "w1_after_b28_0265",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「でも、もうこのゲームを終わりにしよう……」",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_after_b28_0265:GOTO": { id: "w1_after_b28_0265:GOTO", kind: "GOTO", goto: "w1_after_b28_028" },

w1_after_b28_028: {
  id: "w1_after_b28_028",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "待て、魔王！",
  ui: {
    bg: "throne_maou",
    right: "魔王",
    centerRight: 1.0,
    rightScale: 1.5,
    rightY: 160,
    rightWidthPct: 34,
  },
},
"w1_after_b28_028:GOTO": { id: "w1_after_b28_028:GOTO", kind: "GOTO", goto: "w1_after_b28_030" },

w1_after_b28_030: {
  id: "w1_after_b28_030",
  kind: "EFFECT",
  effects: [{ type: "PLAY_SE", key: "SE12_PREBATTLE" },{ type: "WAIT", ms: 500 }],
  goto: "w1_deckbuild_029",
},

w1_deckbuild_029: {
  id: "w1_deckbuild_029",
  kind: "LINE",
  convo: "deckbuild",
  speaker: "ナレーション",
  text: "",
  ui: { bg: "BLACK" },
  effects: [{ type: "OPEN_DECK_BUILD" }],
},
"w1_deckbuild_029:GOTO": { id: "w1_deckbuild_029:GOTO", kind: "GOTO", goto: "w1_battle_029" },

// バトル29（魔王）
w1_battle_029: {
  id: "w1_battle_029",
  kind: "BATTLE",
  stageId: 28,
  enemyId: "MAOU",
  winGoto: "w1_after_b29_0001",
  loseGoto: "w1_defeat_001",
  reward: { cards: 3 },
},

w1_after_b29_0001: {
  id: "w1_after_b29_0001",
  kind: "EFFECT",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
  effects: [
    { type: "PLAY_BGM", key: "BGM06" },
    { type: "PLAY_SE", key: "SE21_THUD" },
    { type: "WAIT", ms: 1500 }
  ],
  goto: "w1_after_b29_001",
},

w1_after_b29_001: {
  id: "w1_after_b29_001",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "魔王！",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b29_001:GOTO": { id: "w1_after_b29_001:GOTO", kind: "GOTO", goto: "w1_after_b29_002" },

w1_after_b29_002: {
  id: "w1_after_b29_002",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「イッチ…………礼を言う…………」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b29_002:GOTO": { id: "w1_after_b29_002:GOTO", kind: "GOTO", goto: "w1_after_b29_003" },

w1_after_b29_003: {
  id: "w1_after_b29_003",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "こんなんで良いのかよ……こんなんで…………",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b29_003:GOTO": { id: "w1_after_b29_003:GOTO", kind: "GOTO", goto: "w1_after_b29_004" },

w1_after_b29_004: {
  id: "w1_after_b29_004",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「……いいのだ。ありがとう、イッチ。\nこの世界を終わらせてくれて……」",
  ui: {
    bg: "throne_maou",
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
  },
},
"w1_after_b29_004:GOTO": { id: "w1_after_b29_004:GOTO", kind: "GOTO", goto: "w1_after_b29_005" },

w1_after_b29_005: {
  kind: "EFFECT",
  id: "w1_after_b29_005",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
  effects: [
    { type: "GLITCH", ms: 1000 },
    { type: "PLAY_SE", key: "SE40_HAND" },
    { type: "WAIT", ms: 1000 },
  ],
  goto: "w1_after_b29_0052",
},

w1_after_b29_0052: {
  id: "w1_after_b29_0052",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「イッチは、自分のいるべき場所があるはずだ……\nツライことや悲しいことがあっても、最初に抱いた気持ちを思いだして」",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
},
"w1_after_b29_0052:GOTO": { id: "w1_after_b29_0052:GOTO", kind: "GOTO", goto: "w1_after_b29_0053" },

w1_after_b29_0053: {
  id: "w1_after_b29_0053",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "魔王",
  text: "「そしたらきっと、また立ち上がれるから。\n君は大丈夫だ……」",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
},
"w1_after_b29_0053:GOTO": { id: "w1_after_b29_0053:GOTO", kind: "GOTO", goto: "w1_after_b29_0055" },

w1_after_b29_0055: {
  id: "w1_after_b29_0055",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "待てよ！ こんなのあんまりだ……",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
},
"w1_after_b29_0055:GOTO": { id: "w1_after_b29_0055:GOTO", kind: "GOTO", goto: "w1_after_b29_0056" },

w1_after_b29_0056: {
  id: "w1_after_b29_0056",
  kind: "LINE",
  convo: "throne_maou",
  speaker: "ナレーション",
  text: "こんな、終わりかたがあるかよーーーー！",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
},
"w1_after_b29_0056:GOTO": { id: "w1_after_b29_0056:GOTO", kind: "GOTO", goto: "w1_after_b29_0057" },

w1_after_b29_0057: {
  kind: "EFFECT",
  id: "w1_after_b29_0057",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
  effects: [
    { type: "TWIST", ms: 3000 },
    { type: "GLITCH", ms: 3000 },
    { type: "PLAY_SE", key: "SE03_SUCTION" },
    { type: "WAIT", ms: 3000 },
  ],
  goto: "w1_after_b29_0058",
},

w1_after_b29_0058: {
  kind: "EFFECT",
  id: "w1_after_b29_0058",
  ui: { bg: "throne_maou", centerFx: "VORTEX", centerFxWidthPct: 60, centerFxScale: 1.0,
    left: "てべ猫",
    centerLeft: 0.1,
    leftScale: 1.05,
    leftY: -250,
    leftWidthPct: 40,
    right: "魔王",
    centerRight: 0.2,
    rightScale: 1.0,
    rightY: -5,
    rightWidthPct: 35,
   },
  effects: [
    { type: "FADE_OUT", ms: 3000 },
  ],
  goto: "w1_after_b29_0059",
},

w1_after_b29_0059: {
  kind: "EFFECT",
  id: "w1_after_b29_0059",
    ui: { bg: "BLACK" },
  effects: [
    { type: "STOP_SE" },
    { type: "STOP_BGM" },
    { type: "WAIT", ms: 3000 },
    { type: "FADE_IN", ms: 450 }],
  goto: "w1_after_b29_006",
},

// 〇黒味
w1_after_b29_006: {
  id: "w1_after_b29_006",
  kind: "LINE",
  convo: "black",
  speaker: "ナレーション",
  text: "「{playerName}先生…………」",
  ui: { bg: "BLACK" },
},
"w1_after_b29_006:GOTO": { id: "w1_after_b29_006:GOTO", kind: "GOTO", goto: "w1_after_b29_0065" },

w1_after_b29_0065: {
  id: "w1_after_b29_0065",
  kind: "LINE",
  convo: "black",
  speaker: "ナレーション",
  text: "「起きて…………風邪ひくよ？」",
  ui: { bg: "BLACK" },
},
"w1_after_b29_0065:GOTO": { id: "w1_after_b29_0065:GOTO", kind: "GOTO", goto: "w1_after_b29_007" },

// カルテ庫
w1_after_b29_007: {
  id: "w1_after_b29_007",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "魔王ー！！",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
  effects: [{ type: "FADE_IN", ms: 700 },{ type: "PLAY_BGM", key: "BGM01" }],
},
"w1_after_b29_007:GOTO": { id: "w1_after_b29_007:GOTO", kind: "GOTO", goto: "w1_after_b29_008" },

w1_after_b29_008: {
  id: "w1_after_b29_008",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「誰が、魔王だ！！」",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_008:GOTO": { id: "w1_after_b29_008:GOTO", kind: "GOTO", goto: "w1_after_b29_009" },

w1_after_b29_009: {
  id: "w1_after_b29_009",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "……え？ あれ？ ここは……？",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_009:GOTO": { id: "w1_after_b29_009:GOTO", kind: "GOTO", goto: "w1_after_b29_010" },

w1_after_b29_010: {
  id: "w1_after_b29_010",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「何言ってんだ、寝ぼけすぎだろ」",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_010:GOTO": { id: "w1_after_b29_010:GOTO", kind: "GOTO", goto: "w1_after_b29_0105" },

w1_after_b29_0105: {
  id: "w1_after_b29_0105",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「カルテ庫で居眠りするなんて、最近、頑張りすぎなんじゃない？」",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_0105:GOTO": { id: "w1_after_b29_0105:GOTO", kind: "GOTO", goto: "w1_after_b29_011" },

w1_after_b29_011: {
  id: "w1_after_b29_011",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "戻った……元の世界に戻れたんだ！",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_011:GOTO": { id: "w1_after_b29_011:GOTO", kind: "GOTO", goto: "w1_after_b29_0115" },

w1_after_b29_0115: {
  id: "w1_after_b29_0115",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "先輩、俺……一人でも多くの人を助けたいです！",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_0115:GOTO": { id: "w1_after_b29_0115GOTO", kind: "GOTO", goto: "w1_after_b29_012" },

w1_after_b29_012: {
  id: "w1_after_b29_012",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「え、ああ。どうした、急に？」",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_012:GOTO": { id: "w1_after_b29_012:GOTO", kind: "GOTO", goto: "w1_after_b29_013" },

w1_after_b29_013: {
  id: "w1_after_b29_013",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "俺、なんで医者になったか、忘れてました。",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_013:GOTO": { id: "w1_after_b29_013:GOTO", kind: "GOTO", goto: "w1_after_b29_014" },

w1_after_b29_014: {
  id: "w1_after_b29_014",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「おいおい、ちょっと疲れすぎだろ。すぐ休もう」",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_014:GOTO": { id: "w1_after_b29_014:GOTO", kind: "GOTO", goto: "w1_after_b29_015" },

w1_after_b29_015: {
  id: "w1_after_b29_015",
  kind: "LINE",
  convo: "karte",
  speaker: "ナレーション",
  text: "いえ、大丈夫です！ 俺やりますよーー！",
  ui: {
    bg: "KARTE",
    right: "先輩", centerRight: 1, rightWidthPct: 50
  },
},
"w1_after_b29_015:GOTO": { id: "w1_after_b29_015:GOTO", kind: "GOTO", goto: "w1_after_b29_016" },

w1_after_b29_0155: {
  kind: "EFFECT",
  id: "w1_after_b29_0155",
    ui: { bg: "BLACK" },
  effects: [{ type: "FADE_OUT", ms: 300 },],
  goto: "w1_after_b29_016",
},

w1_after_b29_016: {
  id: "w1_after_b29_016",
  kind: "LINE",
  convo: "karte",
  speaker: "先輩",
  text: "「そういう時が一番危ないんじゃー！ 休めー！」",
  ui: { bg: "KARTE2" },
    effects: [
    { type: "FADE_IN", ms: 1000 }],
},
"w1_after_b29_016:GOTO": { id: "w1_after_b29_016:GOTO", kind: "GOTO", goto: "w1_after_b29_017" },

w1_after_b29_017: {
  id: "w1_after_b29_017",
  kind: "EFFECT",
  ui: { bg: "KARTE2" },
  effects: [{ type: "FADE_OUT", ms: 3000 }],
  goto: "w1_after_b29_ending_0001",
},

// エンディング
w1_after_b29_ending_0001: {
  id: "w1_after_b29_ending_0001",
  kind: "EFFECT",
  ui: { bg: "BLACK" },
  effects: [
    { type: "FADE_IN", ms: 250 },
    { type: "PLAY_BGM", key: "エンディング" },
    { type: "WAIT", ms: 1000 }, 
  ],
  goto: "w1_after_b29_ending_001",
},

w1_after_b29_ending_001: {
  id: "w1_after_b29_ending_001",
  kind: "EFFECT",
  ui: { bg: "ENDING_01" },
  effects: [
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 4000 },
  ],
  goto: "w1_after_b29_ending_0015",
},

w1_after_b29_ending_0015: {
  id: "w1_after_b29_ending_0015",
  kind: "EFFECT",
  ui: { bg: "ENDING_01" },
  effects: [
    { type: "FADE_OUT", ms: 450 },
  ],
  goto: "w1_after_b29_ending_002_img",
},

w1_after_b29_ending_002_img: {
  id: "w1_after_b29_ending_002_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_02" },
  effects: [
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 4000 },
  ],
  goto: "w1_after_b29_ending_0025_img",
},

w1_after_b29_ending_0025_img: {
  id: "w1_after_b29_ending_0025_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_02" },
  effects: [
    { type: "FADE_OUT", ms: 450 },
  ],
  goto: "w1_after_b29_ending_003_img",
},

w1_after_b29_ending_003_img: {
  id: "w1_after_b29_ending_003_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_03" },
  effects: [
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 4000 },
  ],
  goto: "w1_after_b29_ending_0035_img",
},

w1_after_b29_ending_0035_img: {
  id: "w1_after_b29_ending_0035_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_03" },
  effects: [
    { type: "FADE_OUT", ms: 450 },
  ],
  goto: "w1_after_b29_ending_004_img",
},

w1_after_b29_ending_004_img: {
  id: "w1_after_b29_ending_004_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_04" },
  effects: [
    { type: "FADE_IN", ms: 450 },
    { type: "WAIT", ms: 4000 },
  ],
  goto: "w1_after_b29_ending_0045_img",
},

w1_after_b29_ending_0045_img: {
  id: "w1_after_b29_ending_0045_img",
  kind: "EFFECT",
  ui: { bg: "ENDING_04" },
  effects: [
    { type: "FADE_OUT", ms: 3000 },
    { type: "STOP_BGM" },
  ],
  goto: "w1_after_b29_ending_005",
},

// エンディング終わりの黒味
w1_after_b29_ending_005: {
  id: "w1_after_b29_ending_005",
  kind: "LINE",
  convo: "ending",
  speaker: "ナレーション",
  text: "これがエンディングでいいのか？\nもし結末を変えたいなら、違う選択をしてみるのもいいだろう……",
  ui: { bg: "BLACK" },
  effects: [
    { type: "STOP_BGM" },
    { type: "FADE_IN", ms: 450 },
    { type: "SET_FLAG", key: "WEEK1_COMPLETED", value: true },
],
},
"w1_after_b29_ending_005:GOTO": { id: "w1_after_b29_ending_005:GOTO", kind: "GOTO", goto: "w1_after_b29_end" },

w1_after_b29_end: {
  id: "w1_after_b29_end",
  kind: "END",
  endTo: "TITLE",
},
  },
};

export default WEEK1;
