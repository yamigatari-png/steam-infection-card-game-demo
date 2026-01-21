export type Speaker = "てべ猫" | "王" | "王1" | "勇者" | "老師" | "魔王" | "兵士" | "ナレーション" | "先輩" | "兵士A"| "元兵士１"|"元兵士２"|"元傭兵１"|"女A"|"元兵士３"
|"元僧侶"|"元盗賊"|"子供"|"鍛冶師"|"橋のモンスター"|"ワーム"|"商人"|"元砂漠の賞金稼ぎ"|"元砂漠の民"|"水夫"|"元海賊"
|"元砂漠の冒険者"|"元修行僧1"|"元修行僧2"|"老師"|"元熱帯兵"|"怪鳥+山賊"|"怪鳥"|"元熱帯山賊2"|"冒険者A"|"冒険者B"|"元冒険者３"
|"元冒険者４"|"元勇者"|"執事のモンスター"|"メイドのモンスター"|"元王"|"てべ猫右"|"王2"|"兵士B"|"兵士C"
|"盗賊"|"3匹のモンスター";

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
  | { type: "BLINK_OFF" };

export type StoryNode =
  | {
      id: string;
      kind: "LINE";
      convo?: string;
      speaker: Speaker;
      text: string;
      ui?: StoryUI; 
      effects?: StoryEffect[];
    }
  | {
      id: string;
      kind: "CHOICE";
      convo?: string;
      prompt: string;
      options: {
        label: string;
        goto: string;
        gotoStoryId?: "WEEK1" | "WEEK2"; // ★追加：別週へ飛ぶ
        setFlags?: Record<string, boolean>;
      }[];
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
  HOSP_EXT: "/assets/bg/HOSP_EXT.png",
  NURSE: "/assets/bg/NURSE.png",
  CORRIDOR: "/assets/bg/CORRIDOR.png",
  RITUAL: "/assets/bg/RITUAL.png",
  THRONE: "/assets/bg/THRONE.png",
  OPENING: "/assets/bg/opening.png",
  TUTORIAL1: "/assets/bg/tutorial1.png",
  TOWN: "/assets/bg/TOWN.png",
  CASTLE_OUT: "/assets/bg/CASTLE_OUT.png",
  MAOU: "/assets/bg/MAOU.png",
  CASTLE_OUT2: "/assets/bg/CASTLE_OUT2.png",
  FOREST: "/assets/bg/FOREST.png",
  FOREST_CAVE: "/assets/bg/FOREST_CAVE.png",
  BRIDGE_BROKEN: "/assets/bg/BRIDGE_BROKEN.png",
  SMITHY: "/assets/bg/SMITHY.png",
  BRIDGE_FIXED: "/assets/bg/BRIDGE_FIXED.png",
  DESERT: "/assets/bg/DESERT.png",
  PORT_TOWN_STREET: "/assets/bg/PORT_TOWN_STREET.png",
  MONEY_IN_PALM: "/assets/bg/MONEY_IN_PALM.png",
  PORT_DOCK: "/assets/bg/PORT_DOCK.png",
  WASTELAND: "/assets/bg/WASTELAND.png",
  ROCKS: "/assets/bg/ROCKS.png",
  TEMPLE_FAR: "/assets/bg/TEMPLE_FAR.png",
  TEMPLE_ROAD: "/assets/bg/TEMPLE_ROAD.png",
  TEMPLE_FRONT: "/assets/bg/TEMPLE_FRONT.png",
  TEMPLE_INSIDE: "/assets/bg/TEMPLE_INSIDE.png",
  VOLCANO: "/assets/bg/VOLCANO.png",
  VOLCANO_CRATER: "/assets/bg/VOLCANO_CRATER.png",
  ON_BIRD_BACK: "/assets/bg/ON_BIRD_BACK.png",
  SNOWFIELD: "/assets/bg/SNOWFIELD.png",
  MAOU_LAND: "/assets/bg/MAOU_LAND.png",
  MAOU_CASTLE_FRONT: "/assets/bg/MAOU_CASTLE_FRONT.png",
  MAOU_CASTLE_1F: "/assets/bg/MAOU_CASTLE_1F.png",
  CASTLE_STAIRS: "/assets/bg/CASTLE_STAIRS.png",
  CASTLE_BEDROOM: "/assets/bg/ASTLE_BEDROOM.png",
  throne_maou: "/assets/bg/throne_maou.png",
  KARTE: "/assets/bg/KARTE.png",
  KARTE2: "/assets/bg/KARTE2.png",
  PROGRAMMING_SCREEN: "/assets/bg/PROGRAMMING_SCREEN.png",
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
  centerFx?: "VORTEX" | "HAND";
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
};