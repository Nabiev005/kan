import type { IconType } from "react-icons";
import {
  FaAmbulance,
  FaHospital,
  FaLandmark,
  FaSchool,
  FaTint,
} from "react-icons/fa";
import type { ContactKind } from "../../types/portal";

const ICONS: Record<ContactKind, IconType> = {
  office: FaLandmark,
  school: FaSchool,
  health: FaHospital,
  water: FaTint,
  emergency: FaAmbulance,
};

export function ContactIcon({ kind }: { kind: ContactKind }) {
  const Icon = ICONS[kind];
  return <Icon aria-hidden="true" />;
}
