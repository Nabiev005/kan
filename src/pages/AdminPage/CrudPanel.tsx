import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { FaPen, FaPlus, FaTimes, FaTrashAlt } from "react-icons/fa";
import type { ListOps } from "../../store/useStoredList";
import { ImagePicker } from "../../components/ImagePicker/ImagePicker";
import styles from "./AdminPage.module.css";

export type FormValues = Record<string, string>;

export interface FieldDef {
  key: string;
  label: string;
  type?: "text" | "textarea" | "select" | "date" | "time" | "tel" | "image";
  options?: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
  wide?: boolean;
  hint?: string;
}

interface CrudPanelProps<T extends { id: string }> {
  title: string;
  /** "кезек", "өчүрүү" сыяктуу: баскычтарда жана билдирүүлөрдө колдонулат */
  noun: string;
  note?: ReactNode;
  items: T[];
  ops: ListOps<T>;
  fields: FieldDef[];
  empty: FormValues;
  toForm: (item: T) => FormValues;
  /** Форманы нерсеге айландырат. Ката болсо текст кайтарат. */
  toItem: (values: FormValues, original: T | undefined) => T | string;
  rowTitle: (item: T) => string;
  rowMeta: (item: T) => ReactNode;
  rowThumb?: (item: T) => string | undefined;
  rowBadge?: (item: T) => ReactNode;
  onFlash: (message: string) => void;
}

export function CrudPanel<T extends { id: string }>({
  title,
  noun,
  note,
  items,
  ops,
  fields,
  empty,
  toForm,
  toItem,
  rowTitle,
  rowMeta,
  rowThumb,
  rowBadge,
  onFlash,
}: CrudPanelProps<T>) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const close = () => {
    setOpen(false);
    setValues(empty);
    setEditingId(null);
    setError("");
  };

  const startEdit = (item: T) => {
    setValues({ ...empty, ...toForm(item) });
    setEditingId(item.id);
    setError("");
    setOpen(true);
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const original = items.find((i) => i.id === editingId);
    const result = toItem(values, original);
    if (typeof result === "string") {
      setError(result);
      return;
    }
    const name = rowTitle(result);
    if (original) {
      ops.update(result);
      onFlash(`«${name}» өзгөртүлдү.`);
    } else {
      ops.add(result);
      onFlash(`«${name}» кошулду.`);
    }
    close();
  };

  const remove = (item: T) => {
    const name = rowTitle(item);
    if (!window.confirm(`«${name}» өчүрүлсүнбү? Аны кайра калыбына келтирүү мүмкүн эмес.`)) return;
    ops.remove(item.id);
    if (editingId === item.id) close();
    onFlash(`«${name}» өчүрүлдү.`);
  };

  const set = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setError("");
  };

  return (
    <section className={styles.panel}>
      <div className={styles.panelHead}>
        <h2>{title}</h2>
        <button
          type="button"
          className={styles.addBtn}
          aria-expanded={open}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
          <span>{open ? "Жабуу" : `Жаңы ${noun}`}</span>
        </button>
      </div>
      {note && <p className={styles.note}>{note}</p>}

      {open && (
        <form className={styles.form} onSubmit={submit} ref={formRef}>
          <h3 className={`${styles.formTitle} ${styles.wide}`}>
            {editingId ? `Түзөтүү: ${noun}` : `Жаңы ${noun}`}
          </h3>
          {fields.map((f) => {
            const id = `crud-${f.key}`;
            const value = values[f.key] ?? "";
            if (f.type === "image") {
              return (
                <div key={f.key} className={styles.wide}>
                  <ImagePicker
                    label={f.label}
                    value={value}
                    onChange={(v) => set(f.key, v)}
                    fallbackHint={f.hint}
                  />
                </div>
              );
            }
            return (
              <label key={f.key} className={`${styles.field} ${f.wide ? styles.wide : ""}`} htmlFor={id}>
                <span>{f.label}</span>
                {f.type === "textarea" ? (
                  <textarea
                    id={id}
                    rows={4}
                    required={f.required}
                    placeholder={f.placeholder}
                    value={value}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                ) : f.type === "select" ? (
                  <select id={id} value={value} onChange={(e) => set(f.key, e.target.value)}>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={id}
                    type={f.type ?? "text"}
                    inputMode={f.type === "tel" ? "tel" : undefined}
                    required={f.required}
                    placeholder={f.placeholder}
                    value={value}
                    onChange={(e) => set(f.key, e.target.value)}
                  />
                )}
                {f.hint && <small className={styles.hint}>{f.hint}</small>}
              </label>
            );
          })}
          {error && (
            <p className={`${styles.fieldError} ${styles.wide}`} role="alert">
              {error}
            </p>
          )}
          <div className={`${styles.formActions} ${styles.wide}`}>
            <button type="submit" className={styles.submitBtn}>
              {editingId ? "Өзгөртүүнү сактоо" : "Кошуу"}
            </button>
            <button type="button" className={styles.cancelBtn} onClick={close}>
              Жокко чыгаруу
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <p className={styles.empty}>Азырынча эч нерсе жок. «Жаңы {noun}» баскычын басыңыз.</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => {
            const thumb = rowThumb?.(item);
            const name = rowTitle(item);
            return (
              <li key={item.id} className={styles.row}>
                {thumb !== undefined &&
                  (thumb ? (
                    <img src={thumb} alt="" className={styles.thumb} loading="lazy" />
                  ) : (
                    <span className={styles.thumb} aria-hidden="true" />
                  ))}
                <div className={styles.rowText}>
                  <span className={styles.rowTitle}>
                    {rowBadge?.(item)}
                    {name}
                  </span>
                  <span className={styles.rowMeta}>{rowMeta(item)}</span>
                </div>
                <button
                  type="button"
                  className={styles.editBtn}
                  aria-label={`«${name}» түзөтүү`}
                  onClick={() => startEdit(item)}
                >
                  <FaPen aria-hidden="true" />
                  <span>Түзөтүү</span>
                </button>
                <button
                  type="button"
                  className={styles.deleteBtn}
                  aria-label={`«${name}» өчүрүү`}
                  onClick={() => remove(item)}
                >
                  <FaTrashAlt aria-hidden="true" />
                  <span>Өчүрүү</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
