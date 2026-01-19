// src/types/assist.ts

export type AssistId =
  | "ASSIST_DRAINAGE"
  | "ASSIST_HOSPITAL_INFECTION_CONTROL"
  | "ASSIST_NEEDLE_STICK"
  | "ASSIST_ANTIBIOGRAM"
  | "ASSIST_KILLED_GERM"
  | "ASSIST_HAND_WASHING"
  | "ASSIST_ALCOHOL"
  | "ASSIST_ICU"
  | "ASSIST_ICU_SELECT"
  | "ASSIST_ABX_STEWARDSHIP"
  | "ASSIST_CULTURE"
  | "ASSIST_PROLONGED_HOSP"
  | "ASSIST_INFECTION_CONTROL_MONTH"
  | "ASSIST_HEALTHCARE_COLLAPSE"
  | "ASSIST_STEROID_PULSE"
  | "ASSIST_HOSPITAL_CLUSTER"
  | "ASSIST_CONFERENCE"
  | "ASSIST_ISOLATION";

export type AssistTargetKind =
  | "infection"
  | "self_infection"
  | "facedown"
  | "hand_infection"
  | "organ_infected"
  | "opponent_hand_infection"
  | "discard_abx";
  | "opp_hand_reveal_infection"

export type PendingAssist = {
  id: AssistId;
  actor: 0 | 1;
  kind: AssistTargetKind;
};
