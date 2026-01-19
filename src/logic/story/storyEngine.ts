import type { StoryGraph, StoryNode, StoryState } from "./storyTypes";

export type AdvanceInput =
  | { type: "NEXT" }
  | { type: "SKIP_CONVO" };

export type AdvanceResult =
  | { type: "RENDER"; state: StoryState; node: StoryNode }
  | { type: "BATTLE"; state: StoryState; node: Extract<StoryNode, { kind: "BATTLE" }> }
  | { type: "END"; state: StoryState; node: Extract<StoryNode, { kind: "END" }> };

function getNode(graph: StoryGraph, nodeId: string) {
  // 1) そのまま
  const direct = (graph.nodes as any)[nodeId];
  if (direct) return direct;

  // 2) "WEEK1:xxx" なら suffix を試す
  const bare = nodeId.includes(":") ? nodeId.split(":").pop() : null;
  if (bare) {
    const hit = (graph.nodes as any)[bare];
    if (hit) return hit;
  }

  // 3) どうしても無いなら、ここで落とす
  throw new Error(`Story node not found: ${nodeId}`);
}

function markRead(state: StoryState, node: StoryNode): StoryState {
  const next: StoryState = {
    ...state,
    read: { ...state.read, [node.id]: true },
  };

  // convo を持つノード（LINE/CHOICE/BATTLE）だけ readConvo を更新
  if ("convo" in node && node.convo) {
    next.readConvo = { ...state.readConvo, [node.convo]: true };
  }

  return next;
}

// LINEの次ノードへ「自動で1つ進む」ために、次IDは node.id に埋めず「nodes順」で持つと死ぬ。
// だからここではシンプルに、LINE/CHOICE/BATTLEが明示的に goto する形にする。
// LINEは次ノードへ行くために GOTO を挟むか、LINEのid命名を next_ にする、などは嫌なので、
// “LINEは連続で並ぶ”設計をやめて「LINEの次にGOTO」方式で統一する。
// → データ側で LINE→GOTO を書く（後述の例）。

export function createInitialState(storyId: StoryState["storyId"], startNodeId: string, loopCount: number): StoryState {
  return {
    storyId,
    nodeId: startNodeId,
    read: {},
    readConvo: {},
    flags: {},
    loopCount,
  };
}

export function advance(graph: StoryGraph, state: StoryState, input: AdvanceInput): AdvanceResult {
  const node = getNode(graph, state.nodeId);

  // END
  if (node.kind === "END") {
    return { type: "END", state: markRead(state, node), node };
  }

  // SKIP（会話単位で既読ならその会話convoを飛ばす）
  if (input.type === "SKIP_CONVO") {
    // 今のnodeが会話convoを持つなら、そのconvoが終わるまで飛ばす
    const convo = ("convo" in node) ? node.convo : undefined;
    if (!convo) {
      // convo無いなら普通にNEXT扱い
      return advance(graph, state, { type: "NEXT" });
    }

    // convoが同じ間は「GOTO/EFFECT」を辿り続け、次のconvo or END/BATTLE/CHOICEに到達したら止める
    let curState = state;
    let curNode: StoryNode = node;

    // まずこのconvoは既読扱いにする
    curState = { ...curState, readConvo: { ...curState.readConvo, [convo]: true } };

    const guard = 2000;
    for (let i = 0; i < guard; i++) {
      curState = markRead(curState, curNode);

      if (curNode.kind === "GOTO") {
        curState = { ...curState, nodeId: curNode.goto };
      } else if (curNode.kind === "EFFECT") {
        curState = { ...curState, nodeId: curNode.goto };
      } else {
        // LINE/CHOICE/BATTLE
        // convoが同じならNEXT相当で進めたいが、LINEは「次へ」をデータでGOTOさせる前提
        // なのでここでは「LINEなら次がGOTOである」前提で NEXT させる
        // → データ例の通りに作ること
        // いったんNEXTしてみる
        const res = advance(graph, curState, { type: "NEXT" });
        if (res.type === "RENDER") {
          const nextNode = res.node;
          const nextConvo = ("convo" in nextNode) ? nextNode.convo : undefined;
          if (!nextConvo || nextConvo !== convo) {
            return res;
          }
          curState = res.state;
          curNode = nextNode;
          continue;
        }
        return res;
      }

      curNode = getNode(graph, curState.nodeId);
      const nextConvo = ("convo" in curNode) ? curNode.convo : undefined;
      if (!nextConvo || nextConvo !== convo) {
        // convo抜けた
        if (curNode.kind === "BATTLE") return { type: "BATTLE", state: curState, node: curNode };
        if (curNode.kind === "END") return { type: "END", state: curState, node: curNode };
        return { type: "RENDER", state: curState, node: curNode };
      }
    }
    // ガード超えたら止める
    return { type: "RENDER", state: curState, node: curNode };
  }

  // NEXT
  if (node.kind === "LINE") {
  const nextState = markRead(state, node);

  // 1) 正式ルール："{LINE.id}:GOTO"
  const gotoId = `${node.id}:GOTO`;
  const maybe = (graph.nodes as any)[gotoId];

  if (maybe && maybe.kind === "GOTO") {
    const after = { ...nextState, nodeId: maybe.goto };
    const nextNode = getNode(graph, after.nodeId);

    if (nextNode.kind === "BATTLE") return { type: "BATTLE", state: after, node: nextNode };
    if (nextNode.kind === "END") return { type: "END", state: after, node: nextNode };
    return { type: "RENDER", state: after, node: nextNode };
  }

  // 2) フォールバック："{LINE.id}" の bare が存在するならそこへ正規化（セーブ互換）
  //    ※ ここは「進行」ではないので通常は不要だが、混在データ救済用に置く
  const bare = nextState.nodeId.includes(":") ? nextState.nodeId.split(":").pop()! : nextState.nodeId;
  if ((graph.nodes as any)[bare]) {
    const after = { ...nextState, nodeId: bare };
    const nextNode = getNode(graph, after.nodeId);
    return { type: "RENDER", state: after, node: nextNode as any };
  }

  // 3) 最後の手段：ここで落とすが、メッセージを強化
  throw new Error(`LINE next missing. Expected GOTO node: ${gotoId} (line=${node.id})`);
}

  if (node.kind === "CHOICE") {
    // 選択はUIから “選ばれた option” を渡す関数を別に用意する（下の applyChoice）
    return { type: "RENDER", state, node };
  }

  if (node.kind === "BATTLE") {
    return { type: "BATTLE", state, node };
  }

  if (node.kind === "GOTO") {
    const nextState = markRead(state, node);
    const after = { ...nextState, nodeId: node.goto };
    const nextNode = getNode(graph, after.nodeId);
    if (nextNode.kind === "BATTLE") return { type: "BATTLE", state: after, node: nextNode };
    if (nextNode.kind === "END") return { type: "END", state: after, node: nextNode };
    return { type: "RENDER", state: after, node: nextNode };
  }

  if (node.kind === "EFFECT") {
    const nextState = markRead(state, node);
    const after = { ...nextState, nodeId: node.goto };
    const nextNode = getNode(graph, after.nodeId);
    if (nextNode.kind === "BATTLE") return { type: "BATTLE", state: after, node: nextNode };
    if (nextNode.kind === "END") return { type: "END", state: after, node: nextNode };
    return { type: "RENDER", state: after, node: nextNode };
  }

  // 到達しない
  return { type: "RENDER", state, node };
}

export function applyChoice(graph: StoryGraph, state: StoryState, choiceNodeId: string, optionIndex: number): StoryState {
  const node = getNode(graph, choiceNodeId);
  if (node.kind !== "CHOICE") throw new Error("applyChoice called on non-CHOICE");

  const opt = node.options[optionIndex];
  if (!opt) throw new Error("invalid choice option");

  return {
    ...markRead(state, node),
    nodeId: opt.goto,
    flags: { ...state.flags, ...(opt.setFlags ?? {}) },
  };
}

// ✅ 互換：古い呼び方(3引数)も、新しい呼び方(4引数)も両方OKにする
export function resolveBattleOutcome(
  state: StoryState,
  battleNode: Extract<StoryNode, { kind: "BATTLE" }>,
  didWin: boolean
): StoryState;
export function resolveBattleOutcome(
  state: StoryState,
  battleNode: Extract<StoryNode, { kind: "BATTLE" }>,
  graph: StoryGraph,
  didWin: boolean
): StoryState;

// 実装本体（引数の並びが壊れてても吸収）
export function resolveBattleOutcome(
  state: StoryState,
  battleNode: Extract<StoryNode, { kind: "BATTLE" }>,
  a: boolean | StoryGraph,
  b?: boolean
): StoryState {
  const didWin = typeof a === "boolean" ? a : !!b;

  const nextId = didWin ? (battleNode as any).winGoto : (battleNode as any).loseGoto;

  return {
    ...markRead(state, battleNode),
    nodeId: nextId,
  };
}
