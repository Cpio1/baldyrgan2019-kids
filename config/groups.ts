import type { Localized } from "./types";

export type GroupIcon = "balloon" | "plane" | "boat" | "rainbow" | "star";

export type Group = {
  id: number;
  /** Нейтральное обозначение — заменить на официальное название, когда оно будет известно. */
  name: Localized;
  color: string;
  soft: string;
  icon: GroupIcon;
};

export const groups: Group[] = [
  { id: 1, name: { kz: "1-топ", ru: "Группа 1" }, color: "#FF8B7B", soft: "#FFE3DE", icon: "balloon" },
  { id: 2, name: { kz: "2-топ", ru: "Группа 2" }, color: "#87CEEB", soft: "#DDF2FA", icon: "plane" },
  { id: 3, name: { kz: "3-топ", ru: "Группа 3" }, color: "#A8E6CF", soft: "#E1F7EE", icon: "boat" },
  { id: 4, name: { kz: "4-топ", ru: "Группа 4" }, color: "#BBA4F5", soft: "#ECE5FD", icon: "rainbow" },
  { id: 5, name: { kz: "5-топ", ru: "Группа 5" }, color: "#FFD65C", soft: "#FFF4CF", icon: "star" },
];
