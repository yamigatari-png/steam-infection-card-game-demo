import type { StoryState } from "./storyTypes";

const KEY = "icg_story_state_v1";

export function loadStoryState(): StoryState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoryState;
  } catch {
    return null;
  }
}

export function saveStoryState(state: StoryState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 無視
  }
}

export function clearStoryState() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
