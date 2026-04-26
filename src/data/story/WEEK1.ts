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
      textEn:
    "\"Humanity has but three enemies: fever, famine and war; of these by far the greatest is fever.\"\n" +
    "　　　　　　　　　　　　　　　— William Osler",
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
      textEn: "- A General Hospital Somewhere -",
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
      textEn:
    "Oh no… I totally forgot the conference abstract is due tomorrow!\nAnd I still haven’t finished my ward duties…",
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
      textEn: "\"Hi, Dr. {playerName}.\"",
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
      textEn: "Hi.",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_003:GOTO": { id: "w1_nurse_003:GOTO", kind: "GOTO", goto: "w1_nurse_004" },

    w1_nurse_004: {
      id: "w1_nurse_004",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「入院入ったんでしょ。もう指示って入れた？」",
      textEn: "\"You admitted a patient, right?\nHave you already placed the orders?\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_004:GOTO": { id: "w1_nurse_004:GOTO", kind: "GOTO", goto: "w1_nurse_005" },

    w1_nurse_005: {
      id: "w1_nurse_005",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "えーと、すいません、まだです。",
      textEn: "Um… sorry, not yet.",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_005:GOTO": { id: "w1_nurse_005:GOTO", kind: "GOTO", goto: "w1_nurse_006" },

    w1_nurse_006: {
      id: "w1_nurse_006",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「確か肺炎の症例だったよね。何の抗菌薬を投与するか決めてる？」",
      textEn:
    "\"It’s a pneumonia case, right?\nHave you decided which antibiotic to use?\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_006:GOTO": { id: "w1_nurse_006:GOTO", kind: "GOTO", goto: "w1_nurse_007" },

    w1_nurse_007: {
      id: "w1_nurse_007",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "えーと……なにがいいですかね？",
      textEn: "…… What should I use?",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_007:GOTO": { id: "w1_nurse_007:GOTO", kind: "GOTO", goto: "w1_nurse_008" },

    w1_nurse_008: {
      id: "w1_nurse_008",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「どの臓器の、何ていう菌に対して治療を行うかを考えよう」",
      textEn:
    "\"Think about which organ is infected and\nwhat kind of pathogen you're targeting.\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_008:GOTO": { id: "w1_nurse_008:GOTO", kind: "GOTO", goto: "w1_nurse_009" },

    w1_nurse_009: {
      id: "w1_nurse_009",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「患者さんの病態からどんな菌が感染を起こすかを想定して、\n抗菌薬を選べばいいよ」",
      textEn:
    "\"Estimate the likely pathogens based on the patient's condition,\nthen choose an appropriate antibiotic.\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_009:GOTO": { id: "w1_nurse_009:GOTO", kind: "GOTO", goto: "w1_nurse_010" },

    w1_nurse_010: {
      id: "w1_nurse_010",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "…………わかりました。",
      textEn: "...Understood.",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_010:GOTO": { id: "w1_nurse_010:GOTO", kind: "GOTO", goto: "w1_nurse_011" },

    w1_nurse_011: {
      id: "w1_nurse_011",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「中心静脈カテーテルも入れるんだっけ\n今日カンファだし、プレゼンの準備もやらなきゃね」",
      textEn:
    "\"You’re placing a central venous catheter too, right? We’ve got a case conference today, so we also need to get the presentation ready.\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_011:GOTO": { id: "w1_nurse_011:GOTO", kind: "GOTO", goto: "w1_nurse_012" },

    w1_nurse_012: {
      id: "w1_nurse_012",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "はい……",
      textEn: "Okay…",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_012:GOTO": { id: "w1_nurse_012:GOTO", kind: "GOTO", goto: "w1_nurse_013" },

    w1_nurse_013: {
      id: "w1_nurse_013",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「おっけ。じゃあ私が入院指示やるから、処置やってきて。\nその後、カンファの準備一緒にやろ」",
      textEn:
    "\"Okay. I’ll take care of the admission orders, so go do the procedure.\nAfter that, let’s get the case conference prep done together.\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_013:GOTO": { id: "w1_nurse_013:GOTO", kind: "GOTO", goto: "w1_nurse_014" },

    w1_nurse_014: {
      id: "w1_nurse_014",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません。",
      textEn: "I’m sorry.",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_014:GOTO": { id: "w1_nurse_014:GOTO", kind: "GOTO", goto: "w1_nurse_015" },

    w1_nurse_015: {
      id: "w1_nurse_015",
       kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「{playerName}先生、最近、疲れた顔してるけど大丈夫？」",
      textEn: "\"Dr. {playerName}, you’ve looked exhausted lately.\nAre you okay?\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_015:GOTO": { id: "w1_nurse_015:GOTO", kind: "GOTO", goto: "w1_nurse_016" },

    w1_nurse_016: {
      id: "w1_nurse_016",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "いや、その、感染症って覚えること多すぎて、\n自分に向いてるのかなって思っちゃって……",
      textEn:
    "Well… There’s just so much to learn in infectious diseases,\nI’ve started wondering whether I’m really cut out for this…",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50},
    },
    "w1_nurse_016:GOTO": { id: "w1_nurse_016:GOTO", kind: "GOTO", goto: "w1_nurse_017" },

    w1_nurse_017: {
      id: "w1_nurse_017",
      kind: "LINE",
      convo: "nurse",
      speaker: "先輩",
      text: "「まだ研修医なんだから当然だよ。これからできるようになるって。\nほら、協力してやっちゃおう」",
      textEn:
    "\"You’re still a resident—that’s normal.\nYou’ll get the hang of it. Let’s do it together.\"",
      ui: { bg: "NURSE", right: "先輩", centerRight: 1, rightWidthPct: 50 },
    },
    "w1_nurse_017:GOTO": { id: "w1_nurse_017:GOTO", kind: "GOTO", goto: "w1_nurse_018" },

    w1_nurse_018: {
      id: "w1_nurse_018",
      kind: "LINE",
      convo: "nurse",
      speaker: "ナレーション",
      text: "すみません……",
      textEn: "I’m sorry…",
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
      textEn:
    "Finally done with the case conference…\nI need to get ready for the academic meeting in the chart room…",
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
      textEn:
    "Ugh… nothing’s going right at work. I just caused trouble for Senpai again…\nAt this rate… will I ever become a proper doctor…?",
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
      textEn: "Honestly… I almost wish I could just go to another world...\nHaha, just kidding.",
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
      textEn: "Wait… where’s the chart room?",
      ui: { bg: "CORRIDOR" },
    },
    "w1_corridor_006:GOTO": { id: "w1_corridor_006:GOTO", kind: "GOTO", goto: "w1_corridor_007" },

    w1_corridor_007: {
      id: "w1_corridor_007",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      textEn: "(Meow…)",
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
      textEn: "A cat? How did it get in here?",
      ui: { bg: "CORRIDOR", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,},
    },
    "w1_corridor_008:GOTO": { id: "w1_corridor_008:GOTO", kind: "GOTO", goto: "w1_corridor_009" },

    w1_corridor_009: {
      id: "w1_corridor_009",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "コラコラ、ダメだぞー。",
      textEn: "Hey, you can’t be in here!",
      ui: { bg: "CORRIDOR", left: "てべ猫", centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40,},
    },
    "w1_corridor_009:GOTO": { id: "w1_corridor_009:GOTO", kind: "GOTO", goto: "w1_corridor_010" },

    w1_corridor_010: {
      id: "w1_corridor_010",
      kind: "LINE",
      convo: "hospital",
      speaker: "ナレーション",
      text: "（ニャー…）",
      textEn: "(Meow…)",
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
      textEn: "Hey—wait!",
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
      textEn: "Cat—where’d you go?",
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
      textEn:
    "Huh… where am I?\nThis place feels… strange…",
      ui: { bg: "RITUAL"}, 
    },
    "w1_ritual_002:GOTO": { id: "w1_ritual_002:GOTO", kind: "GOTO", goto: "w1_ritual_003" },

    w1_ritual_003: {
      id: "w1_ritual_003",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "うちの病院にこんな部屋あったか？",
      textEn:
    "Did my hospital even have a room like this…?",
      ui: { bg: "RITUAL"},
    },
    "w1_ritual_003:GOTO": { id: "w1_ritual_003:GOTO", kind: "GOTO", goto: "w1_ritual_004" },

    w1_ritual_004: {
      id: "w1_ritual_004",
      kind: "LINE",
      convo: "ritual",
      speaker: "ナレーション",
      text: "（ニャー…）",
      textEn: "(Meow…)",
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
      textEn:
    "There you are.\nYou’re not supposed to come inside the hospital.",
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
  textEn:
    "What—!? What is this!?\nWhoa—!! I’m getting sucked in!",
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
      textEn:
    "\"Yes! We did it, TBcat! It’s a success!\"",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40 },
    },
    "w1_throne_001:GOTO": { id: "w1_throne_001:GOTO", kind: "GOTO", goto: "w1_throne_002" },

    w1_throne_002: {
      id: "w1_throne_002",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "えっ……！？",
      textEn: "Huh…!?",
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
      textEn:
    "What…? Where am I?",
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
      textEn: "Oh… that cat from before…?",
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
      textEn:
    "\"Good, good. Everything’s going smoothly so far.\"",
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
      textEn:
    "The cat… is talking!?",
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
      textEn:
    "\"I’m TBcat. And this is the Kingdom of Regulea.\"",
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
      textEn:
    "\"You’ve been summoned as a hero to defeat the Demon Lord.\"",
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
      textEn: "Summoned? You mean… this is another world?",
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
      textEn:
    "\"That’s right, Hero OP.\nA classic isekai reincarnation.\"",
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
      textEn:
    "OP? Who’s that?",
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
      textEn: "\"I mean you, OP.\"",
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
      textEn: "No, my name is…",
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
      textEn:
    "\"I am the king of this land, the Kingdom of Regulea.\nBrave hero, I sincerely thank you for answering our summoning.\"",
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
      textEn: "I didn’t exactly answer anything, though…",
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
        "「今この国は魔王の侵略により滅びの道をたどっている。近年、急激に\nモンスターが増えており、我々だけの力では防ぎきれんとこまで来てしまった」",
      textEn:
    "\"This kingdom now stands on the brink of ruin under the Demon Lord’s invasion.\nIn recent years, monsters have multiplied rapidly, and we have reached the point where we can no longer hold them back on our own.\"",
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
      textEn:
    "\"If we allow the monsters to advance any further, the balance of the world itself will collapse. The journey to defeat the Demon Lord will surely be a long and perilous one.\"",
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
      textEn: "\"I am counting on you, OP.\"",
      ui: { bg: "THRONE", right: "王1",centerRight: 1, rightScale:1.8, rightY:0, rightWidthPct:30 },
    },
    "w1_throne_0175:GOTO": { id: "w1_throne_0175:GOTO", kind: "GOTO", goto: "w1_throne_018" },

    w1_throne_018: {
      id: "w1_throne_018",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "いや、わかんないって！ ドッキリ？",
      textEn: "No, I don’t get any of this!\nIs this some kind of prank?",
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
      textEn: "\"OP, enough with that already.\"",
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
      textEn:
    "Don’t act like you’re tired of this routine.\nThis is my first time dealing with this!",
      ui: { bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_020:GOTO": { id: "w1_throne_020:GOTO", kind: "GOTO", goto: "w1_throne_0205" },

    w1_throne_0205: {
      id: "w1_throne_0205",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "それに俺、イッチじゃないし。\n早く帰らないと学会の準備が間に合わなくなる……",
      textEn:
    "And I’m not OP, either. If I don’t get back soon,\nI’m going to miss my conference prep…",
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
      textEn:
    "\"Unfortunately, the only way to return to your world is to defeat the Demon Lord.\nNow go, hero!\"",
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
      textEn: "Don’t just tell me to go!\nThis makes absolutely no sense!",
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
      textEn:
    "\"Come on, isekai stories are everywhere.\nIt’s such an overused setup—just roll with it already.\"",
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
      textEn: "You’re completely ignoring the fact that I have no idea what’s going on!",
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
      textEn: "So what—do I get some overpowered ability?",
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
      textEn:
    "\"Nope. No special abilities.\"",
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
      textEn: "So I don’t get one!?",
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
      textEn: "Then why was I summoned here?",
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
      textEn: "\"In this world, you fight using infection cards. As a doctor who deals with infectious diseases, you'll be able to bring out their full potential.\"",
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
      textEn: "Infection cards?",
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
      textEn: "\"Right. You defeat your opponent by infecting them with cards.\"",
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
      textEn: "I mean… I still don’t really get it, but…",
      ui:{ bg: "THRONE", left: "てべ猫",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, 
            right: "王", centerRight:0.2, rightScale:1, rightY:-10, rightWidthPct:40},
    },
    "w1_throne_031:GOTO": { id: "w1_throne_031:GOTO", kind: "GOTO", goto: "w1_throne_032" },

    w1_throne_032: {
      id: "w1_throne_032",
      kind: "LINE",
      convo: "throne",
      speaker: "てべ猫",
      text: "「じゃあ、実際にやってみよう！」",
      textEn:
    "\"Alright then—let’s try it out!\"",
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
      text: "\n敵プレイヤーにカードを感染させて戦うカードバトルです。",
      textEn: "\nThis is a card battle game where you fight by infecting the enemy player with cards.",
      ui: { bg: "TUTORIAL1" },
      effects: [
        { type: "PLAY_BGM", key: "BGM20" },
        { type: "FADE_IN", ms: 1000 },
      ],
    },
    "w1_tutorial_001:GOTO": { id: "w1_tutorial_001:GOTO", kind: "GOTO", goto: "w1_tutorial_002" },

    w1_tutorial_002: {
      id: "w1_tutorial_002",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "互いに１枚づつ感染カード(ランダム)を感染させてからゲーム開始します。\nターン開始時に２枚の手札とコスト３を付与（コスト持ち越しは不可）。\n手札は最大８枚で、余ったカードはメディカルペールに捨てられます。",
      textEn:
  "Start with 1 random infection.\nEach turn: draw 2 cards, gain 3 cost (no carryover).\nMax hand size: 8. Extra cards go to the Medical Pail.",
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
      textEn:
  "You win by achieving any one of the following conditions:\n" +
  "① Raise your opponent’s IS (Infection Score) to 15 or higher\n" +
  "② Remove all infection cards affecting yourself\n" +
  "③ Reduce your opponent’s deck to 0 cards",
      ui: { bg: "TUTORIAL3" },
    },
    "w1_tutorial_003:GOTO": { id: "w1_tutorial_003:GOTO", kind: "GOTO", goto: "w1_tutorial_004" },

    w1_tutorial_004: {
      id: "w1_tutorial_004",
      kind: "LINE",
      convo: "tutorial",
      speaker: "ナレーション",
      text: "感染カードを相手に感染させてISを蓄積させましょう。\n中枢神経、心臓への感染、4臓器以上の感染時にそれぞれIS+1します。",
      textEn:
  "Infect your opponent with infection cards to build up their IS. Infecting the central nervous system, the heart, or four or more organs each grants +1 IS.",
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
      textEn:
  "1 pathogen per organ (hepatobiliary: no limit).\nSame pathogen can stack on the same organ.\nCNS/heart need bloodstream infection (some exceptions).",
  ui: { bg: "TUTORIAL4" },
    },
    "w1_tutorial_0045:GOTO": { id: "w1_tutorial_0045:GOTO", kind: "GOTO", goto: "w1_tutorial_005" },

    w1_tutorial_005: {
      id: "w1_tutorial_005",
      kind: "LINE",
      convo: "tutorial5",
      speaker: "ナレーション",
      text: "抗菌薬は伏せカードとして使用し、自分のタイミングで発動できます。\n全臓器の感受性がある菌を１枚づつ除去します。\nカードを伏せる時にはコスト１、発動時にもカード毎のコストが必要です。",
      textEn:
  "Antibiotics are played face-down and can be activated at your chosen timing. They remove one susceptible pathogen from each organ. It costs 1 to set a card face-down, and each card also requires its own cost upon activation.",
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
      text: "発動ボタンを押すと、コストを払って抗菌薬を発動できます。\nただし、発動した抗菌薬の効果は次の相手ターン終了時に発揮されるため、\nその間に感染させたり、耐性化すると抗菌薬の効果に影響を及ぼします。",
      textEn:
  "Press the Activate button to pay the cost and activate an antibiotic. However, its effect resolves at the end of your opponent’s next turn, so any new infections or resistance gained during that time can affect its effectiveness.",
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
      text: "【注意】感染可能臓器は、特に問題となりやすい臓器を中心に設定\n　　　 抗菌薬の感受性(効果の有無)は、各菌に対する推奨薬を基準に\n　　　 「効果あり」としている（実際の感受性とは異なる場合がある）",
      textEn:
  "[Note] Organs are chosen for clinical relevance.\nAntibiotic effects follow recommended drugs per pathogen\nand may differ from real-world susceptibility.",
      ui: { bg: "TUTORIAL10" },
    },
    "w1_tutorial_009:GOTO": { id: "w1_tutorial_009:GOTO", kind: "GOTO", goto: "w1_tutorial_010" },

    w1_tutorial_010: {
      id: "w1_tutorial_010",
      kind: "LINE",
      convo: "tutorial10",
      speaker: "ナレーション",
      text: "\n他にも重症化カード、アシストカード、アレルギーカードがあります。",
      textEn:
  "\nThere are also Severity cards, Assist cards, and Allergy cards.",
      ui: { bg: "TUTORIAL11" },
    },
    "w1_tutorial_010:GOTO": { id: "w1_tutorial_010:GOTO", kind: "GOTO", goto: "w1_tutorial_011" },

    w1_tutorial_011: {
      id: "w1_tutorial_011",
      kind: "LINE",
      convo: "tutorial11",
      speaker: "ナレーション",
      text: "行動が終わったらターン終了を押し、相手ターンになります。",
      textEn:
  "Once you’ve finished your actions,\npress End Turn to pass play to your opponent.",
      ui: { bg: "TUTORIAL12" },
    },
    "w1_tutorial_011:GOTO": { id: "w1_tutorial_011:GOTO", kind: "GOTO", goto: "w1_tutorial_012" },

    w1_tutorial_012: {
      id: "w1_tutorial_012",
      kind: "LINE",
      convo: "tutorial12",
      speaker: "ナレーション",
      text: "ここまできたら、後はバトルあるのみ！\n実際にやってみよう。",
      textEn:
  "That’s all you need to know—now it’s time to battle!\n" +
  "Let’s try it out.",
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
      loseGoto: "w1_defeat_tutorial_001",
      reward: { cards: 3 }, 
    },

// 敗北（チュートリアル）
w1_defeat_tutorial_001:{
  id:"w1_defeat_tutorial_001",
  kind:"EFFECT",
  effects:[{type:"PLAY_BGM",key:"BGM03"},{type:"FADE_IN",ms:1e3}],
  goto:"w1_defeat_tutorial_002"},

w1_defeat_tutorial_002:{
  id:"w1_defeat_tutorial_002",
  kind:"LINE",
  convo:"throne",
  speaker:"王",
  text:"「おお、イッチよ。負けてしまうとは情けない……\nもう一度チャレンジするのだ」",
  textEn:
  "\"Oh, OP, how pitiful that you have been defeated...\nYou must challenge it once more.\"",
  ui:{bg:"THRONE",left:"てべ猫",centerLeft:.1,leftScale:1.05,leftY:-250,leftWidthPct:40,right:"王",centerRight:.2,rightScale:1,rightY:-10,rightWidthPct:40}},
  "w1_defeat_tutorial_002:GOTO":{id:"w1_defeat_tutorial_002:GOTO",kind:"GOTO",goto:"w1_defeat_tutorial_003"},
 
w1_defeat_tutorial_003:{
  id:"w1_defeat_tutorial_003",
  kind:"LINE",
  convo:"throne",
  speaker:"ナレーション",
  text:"バトルのコツ",
  textEn: "Battle Tips",
  ui:{bg:"THRONE3",}},
  "w1_defeat_tutorial_003:GOTO":{id:"w1_defeat_tutorial_003:GOTO",kind:"GOTO",goto:"w1_defeat_tutorial_004"},
 
w1_defeat_tutorial_004: {
      id: "w1_defeat_tutorial_004",
      kind: "EFFECT",
      effects: [{ type: "STOP_BGM" }],
      goto: "w1_tutorial_battle_001",
    },

// 敗北
w1_defeat_001: {
  id: "w1_defeat_001",
  kind: "LINE",
  convo: "defeat_b1",
  speaker: "ナレーション",
  text: "あなたは意識が遠のいた……",
  textEn: "Your consciousness fades away…",
  ui: { bg: "BLACK" }, 
},
"w1_defeat_001:GOTO": { id: "w1_defeat_001:GOTO", kind: "GOTO", goto: "w1_end_title_001" },
w1_end_title_001: { id: "w1_end_title_001", kind: "END", endTo: "TITLE" },

// チュートリアルバトル後
w1_after_b1_001:{
  id:"w1_after_b1_001",
  kind:"EFFECT",
  effects:[{type:"PLAY_BGM",key:"BGM03"},{type:"FADE_IN",ms:1e3}],
  goto:"w1_after_b1_0025"},

w1_after_b1_0025: {
  id: "w1_after_b1_0025",
  kind: "LINE",
  convo: "throne",
  speaker: "ナレーション",
  text: "バトルの基本ルールおさらい",
  textEn: "Battle Basics Review",
  ui: { bg: "THRONE1" },
},
"w1_after_b1_0025:GOTO": { id: "w1_after_b1_0025:GOTO", kind: "GOTO", goto: "w1_after_b1_0027" },

w1_after_b1_0027: {
      id: "w1_after_b1_0027",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "【注意】抗菌薬は対象となる菌に対する推奨薬でなければ効果はありません\n例：肺炎球菌に対し、タゾバクタム/ピペラシリンは実臨床で\n　　感受性があることが多いが、推奨薬ではないので効果なし",
      textEn:
  "[Note] Antibiotics work only when recommended for the target pathogen.\nExample: TAZ/PIPC may be susceptible to S. pneumoniae in practice, but it is not recommended, so it has no effect here.",
      ui: { bg: "THRONE2"},
    },
    "w1_after_b1_0027:GOTO": { id: "w1_after_b1_0027:GOTO", kind: "GOTO", goto: "w1_after_b1_0028" },

w1_after_b1_0028: {
      id: "w1_after_b1_0028",
      kind: "LINE",
      convo: "throne",
      speaker: "ナレーション",
      text: "バトルのコツ",
      textEn: "Battle Tips",
      ui: { bg: "THRONE3"},
    },
    "w1_after_b1_0028:GOTO": { id: "w1_after_b1_0028:GOTO", kind: "GOTO", goto: "w1_after_b1_003" },

w1_after_b1_003: {
      id: "w1_after_b1_003",
      kind: "LINE",
      convo: "throne",
       speaker: "てべ猫喜び",
      text: "\"つづきは製品版をお楽しみに！\n※実施のゲーム画面と異なる可能性があります\"",
      textEn: "Stay tuned for the full version!\n*The actual gameplay may differ from this demo.",
      ui: { bg: "THRONE", left: "てべ猫喜び",centerLeft: 0.1, leftScale: 1.05, leftY: -250, leftWidthPct: 40, },
    },
    "w1_after_b1_003:GOTO": { id: "w1_after_b1_003:GOTO", kind: "GOTO", goto: "w1_after_b29_end" },

w1_after_b29_end: {
  id: "w1_after_b29_end",
  kind: "END",
  endTo: "TITLE",
},
  },
};

export default WEEK1;
