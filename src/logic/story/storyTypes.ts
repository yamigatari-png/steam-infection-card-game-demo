export type Speaker = "てべ猫" | "王" | "王1" | "勇者" | "老師" | "魔王" | "兵士" | "ナレーション" | "先輩" | "兵士A"| "元兵士１"|"元兵士２"|"元傭兵１"|"女A"|"元兵士３"
|"元僧侶"|"元盗賊"|"子供"|"鍛冶師"|"橋のモンスター"|"ワーム"|"商人"|"元砂漠の賞金稼ぎ"|"元砂漠の民"|"水夫"|"元海賊"
|"元砂漠の冒険者"|"元修行僧1"|"元修行僧2"|"老師"|"元熱帯兵"|"怪鳥+山賊"|"怪鳥"|"元熱帯山賊2"|"冒険者A"|"冒険者A右"|"冒険者B"|"元冒険者３"
|"元冒険者４"|"元勇者"|"執事のモンスター"|"メイドのモンスター"|"元王"|"てべ猫右"|"王2"|"兵士B"|"兵士C"
|"盗賊"|"3匹のモンスター"|"賞金稼ぎA"|"賞金稼ぎB"|"海賊"|"海賊手下"|"冒険者C"|"冒険者D"|"モンスター（元冒険者１）"|"モンスター（元冒険者２）"
|"執事"|"メイド"|"精霊"|"イッチ"|"？？？"|"先輩1"|"子供花"|"女A左"|"水夫右"|"勇者＋モンスター３匹"
|"てべ猫喜び"|"てべ猫呆れ2"|"てべ猫喜び2"|"てべ猫嫌味"|"てべ猫驚き"|"てべ猫泣き"|"てべ猫残念"|"てべ猫怒り"|"てべ猫慌て"|"てべ猫遠い目"|"てべ猫呆れ"|"てべ猫呆れ3"|"てべ猫泣き2"|"てべ猫1";

export type StoryEffect =
  | { type: "FADE_IN"; ms?: number }
  | { type: "FADE_OUT"; ms?: number }
  | { type: "GLITCH"; ms?: number }
  | { type: "PLAY_BGM"; key: string }
  | { type: "STOP_BGM" }
  | { type: "STOP_SE" }  
  | { type: "PLAY_SE"; key: string }
  | { type: "WAIT"; ms: number }
  | { type: "OPEN_DECK_BUILD" }
  | { type: "TWIST"; ms?: number }
  | { type: "GIVE_SPECIAL_CARD"; cardId: string; once?: boolean }
  | { type: "BLINK_LEFT"; ms?: number }
  | { type: "BLINK_RIGHT"; ms?: number }
  | { type: "BLINK_OFF" }
  | { type: "SET_FLAG"; key: string; value: boolean };

export type StoryNode =
  | {
    id: string;
    kind: "LINE";
    convo?: string;
    speaker: Speaker;
    speakerEn?: string;
    text: string;
    textEn?: string;
    ui?: StoryUI; 
    effects?: StoryEffect[];
    }
| {
    id: string;
    kind: "CHOICE";
    convo?: string;
    prompt: string;
    promptEn?: string;
    options: StoryChoiceOption[];
    ui?: StoryUI;
  }
  | {
      id: string;
      kind: "BATTLE";
      stageId: number;
      enemyId: string;
      winGoto: string;
      loseGoto: string;
      reward?: { cards?: number; special?: string };
      ui?: StoryUI;
    }
  | { id: string; kind: "GOTO"; goto: string }
  | { id: string; kind: "EFFECT"; ui?: StoryUI; effects: StoryEffect[]; goto: string }
  | { id: string; kind: "END"; endTo: "TITLE" | "BABEL" | "KARTEKO" };

export type StoryGraph = {
  id: "WEEK1" | "WEEK2";
  start: string;
  nodes: Record<string, StoryNode>;
};

export type StoryJumpOptions = {
  bumpLoop?: boolean;
  carry?: Record<string, any> | null;
};

export type StoryChoiceOption = {
  label: string;
  labelEn?: string;
  goto: string;
  gotoStoryId?: "WEEK1" | "WEEK2";
  setFlags?: Record<string, boolean>;
  carry?: Record<string, any> | null; 
};

export type StoryPendingReward =
  | { kind: "SPECIAL_CARD"; cardId: string; once?: boolean };

export type StoryState = {
  storyId: "WEEK1" | "WEEK2";
  nodeId: string;
  read: Record<string, boolean>;
  readConvo: Record<string, boolean>;
  flags: Record<string, any>;
  loopCount: number;

  // ✅追加
  pendingReward?: StoryPendingReward | null;
};

export type BattleRequest = {
  enemyId: string;
  convo?: string;
  stageId?: number;
  winGoto: string;
  loseGoto: string;
  reward?: { cards?: number };
  pre: "tutorial" | "deckbuild" | "none";
};

// Ctrl+F: BG_IMAGE
export const BG_IMAGE = {
  BLACK: "",
  WHITE: "",
  HOSP_EXT: "/assets/bg/HOSP_EXT.webp",
  NURSE: "/assets/bg/NURSE.webp",
  CORRIDOR: "/assets/bg/CORRIDOR.webp",
  RITUAL: "/assets/bg/RITUAL.webp",
  THRONE: "/assets/bg/THRONE.webp",
  OPENING: "/assets/bg/opening.webp",
  TUTORIAL1: "/help/tutorial1.webp",
  TUTORIAL2: "/help/tutorial2.webp",
  TUTORIAL3: "/help/tutorial3.webp",
  TUTORIAL4: "/help/tutorial4.webp",
  TUTORIAL5: "/help/tutorial5.webp",
  TUTORIAL6: "/help/tutorial6.webp",
  TUTORIAL7: "/help/tutorial7.webp",
  TUTORIAL8: "/help/tutorial8.webp",
  TUTORIAL9: "/help/tutorial9.webp",
  TUTORIAL10: "/help/tutorial10.webp",
  TUTORIAL11: "/help/tutorial11.webp",
  TUTORIAL12: "/help/tutorial12.webp",
  TOWN: "/assets/bg/TOWN.webp",
  CASTLE_OUT: "/assets/bg/CASTLE_OUT.webp",
  MAOU: "/assets/bg/MAOU.webp",
  CASTLE_OUT2: "/assets/bg/CASTLE_OUT2.webp",
  FOREST: "/assets/bg/FOREST.webp",
  FOREST_CAVE: "/assets/bg/FOREST_CAVE.webp",
  BRIDGE_BROKEN: "/assets/bg/BRIDGE_BROKEN.webp",
  SMITHY: "/assets/bg/SMITHY.webp",
  BRIDGE_FIXED: "/assets/bg/BRIDGE_FIXED.webp",
  DESERT: "/assets/bg/DESERT.webp",
  PORT_TOWN_STREET: "/assets/bg/PORT_TOWN_STREET.webp",
  MONEY_IN_PALM: "/assets/bg/MONEY_IN_PALM.webp",
  MONEY_IN_PALM2: "/assets/bg/MONEY_IN_PALM2.webp",
  PORT_DOCK: "/assets/bg/PORT_DOCK.webp",
  WASTELAND: "/assets/bg/WASTELAND.webp",
  ROCKS: "/assets/bg/ROCKS.webp",
  TEMPLE_FAR: "/assets/bg/TEMPLE_FAR.webp",
  TEMPLE_ROAD: "/assets/bg/TEMPLE_ROAD.webp",
  TEMPLE_FRONT: "/assets/bg/TEMPLE_FRONT.webp",
  TEMPLE_INSIDE: "/assets/bg/TEMPLE_INSIDE.webp",
  VOLCANO: "/assets/bg/VOLCANO.webp",
  VOLCANO_CRATER: "/assets/bg/VOLCANO_CRATER.webp",
  ON_BIRD_BACK: "/assets/bg/ON_BIRD_BACK.webp",
  SNOWFIELD: "/assets/bg/SNOWFIELD.webp",
  MAOU_LAND: "/assets/bg/MAOU_LAND.webp",
  MAOU_CASTLE_FRONT: "/assets/bg/MAOU_CASTLE_FRONT.webp",
  MAOU_CASTLE_1F: "/assets/bg/MAOU_CASTLE_1F.webp",
  CASTLE_STAIRS: "/assets/bg/CASTLE_STAIRS.webp",
  CASTLE_BEDROOM: "/assets/bg/CASTLE_BEDROOM.webp",
  throne_maou: "/assets/bg/throne_maou.webp",
  KARTE: "/assets/bg/KARTE.webp",
  KARTE2: "/assets/bg/KARTE2.webp",
  PROGRAMMING_SCREEN: "/assets/bg/PROGRAMMING_SCREEN.webp",
  SEA: "/assets/bg/SEA.webp",
  TWIST_SPACE: "/assets/bg/TWIST_SPACE.webp",
  TWIST_SPACE1: "/assets/bg/TWIST_SPACE1.webp",
  TWIST_SPACE2: "/assets/bg/TWIST_SPACE2.webp",
  ROOFTOP: "/assets/bg/ROOFTOP.webp",
  ENDING_01: "/assets/bg/ENDING_01.webp",
  ENDING_02: "/assets/bg/ENDING_02.webp",
  ENDING_03: "/assets/bg/ENDING_03.webp",
  ENDING_04: "/assets/bg/ENDING_04.webp",
  ENDING_05: "/assets/bg/ENDING_05.webp",
  THRONE1: "/assets/bg/THRONE1.webp",
  THRONE2: "/assets/bg/THRONE2.webp",
  THRONE3: "/assets/bg/THRONE3.webp",
  DECK: "/assets/bg/DECK.webp",
  DECK2: "/assets/bg/DECK2.webp",
  DECK3: "/assets/bg/DECK3.webp",
} as const;

export type BgKey = keyof typeof BG_IMAGE;

export type StoryUI = {
  bg?: BgKey;

  left?: Speaker;
  right?: Speaker;

  /** 0〜1（中央寄せ量） */
  centerLeft?: number;
  centerRight?: number;

  /** 立ち絵の大きさ（1.0が基準） */
  scaleLeft?: number;
  scaleRight?: number;

  /** 立ち絵の位置微調整（px） */
  offsetLeftX?: number;
  offsetLeftY?: number;
  offsetRightX?: number;
  offsetRightY?: number;

    // 立ち絵の上下位置(px)（+で上へ、-で下へ など運用を決めてOK）
  leftY?: number;
  rightY?: number;

  // 立ち絵の拡大率（1=標準）
  leftScale?: number;
  rightScale?: number;

  // 立ち絵の横幅(%)
  leftWidthPct?: number;
  rightWidthPct?: number;

    // ★中央FX（渦/手）
  centerFx?: "VORTEX" | "HAND" | "title_logo";
  centerFxWidthPct?: number;
  centerFxScale?: number;
  centerFxY?: number;
  centerFxOpacity?: number;

  // ===== ★追加：タイトル画像（opening_title用） =====
  titleImage?: string;        // "/assets/ui/title/opening_title.png"
  titleWidthPct?: number;     // 78
  titleY?: number;            // -20
  titleFadeInMs?: number;     // 1200
  titleTapFadeOutMs?: number; // 1000（タップで消える速さ）

  video?: {
    src: string;              // "/assets/video/loop.mp4" など
    loop?: boolean;           // default true
    muted?: boolean;          // default true（自動再生のため）
    opacity?: number;         // default 1
    fit?: "cover" | "contain";// default "cover"
    zIndex?: number;          // default 0（背景扱い）
    playbackRate?: number;    // default 1
    poster?: string;          // 任意：読込中の静止画
  };
};