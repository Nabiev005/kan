import type { IconType } from "react-icons";
import { FaBolt, FaBurn, FaRoad, FaTint } from "react-icons/fa";
import type { OutageKind } from "../../types/portal";

export const OUTAGE_ICONS: Record<OutageKind, IconType> = {
  Жарык: FaBolt,
  Суу: FaTint,
  Газ: FaBurn,
  Жол: FaRoad,
};
