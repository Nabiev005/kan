import type { VillageFilterValue } from "../../types/portal";
import { VILLAGES, VILLAGE_LABELS } from "../../data/mockPortalData";
import styles from "./VillageFilter.module.css";

interface VillageFilterProps {
  value: VillageFilterValue;
  onChange: (value: VillageFilterValue) => void;
  label?: string;
}

export function VillageFilter({
  value,
  onChange,
  label = "Айылды тандаңыз",
}: VillageFilterProps) {
  const options: { id: VillageFilterValue; name: string }[] = [
    { id: "all", name: "Бардык айылдар" },
    ...VILLAGES.map((v) => ({ id: v.slug, name: VILLAGE_LABELS[v.slug] })),
  ];

  return (
    <div className={styles.group} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          aria-checked={value === option.id}
          className={`${styles.option} ${value === option.id ? styles.active : ""}`}
          onClick={() => onChange(option.id)}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
}
