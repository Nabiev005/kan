import { useId, useRef, useState, type DragEvent } from "react";
import { FaCamera, FaLink, FaTrashAlt, FaUpload } from "react-icons/fa";
import { compressImage } from "../../utils/compressImage";
import styles from "./ImagePicker.module.css";

interface ImagePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Сүрөт тандалбаса ушул көрсөтүлөт */
  fallbackHint?: string;
}

type Mode = "file" | "link";

export function ImagePicker({ label, value, onChange, fallbackHint }: ImagePickerProps) {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>("file");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const isUploaded = value.startsWith("data:");

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Бул сүрөт эмес. JPG, PNG же HEIC файл тандаңыз.");
      return;
    }
    setBusy(true);
    try {
      onChange(await compressImage(file));
    } catch {
      setError("Сүрөттү ачуу мүмкүн болгон жок. Башка сүрөт тандап көрүңүз.");
    } finally {
      setBusy(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    void handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className={styles.picker}>
      <div className={styles.top}>
        <span className={styles.label} id={`${id}-label`}>
          {label}
        </span>
        <div className={styles.switch} role="group" aria-labelledby={`${id}-label`}>
          <button
            type="button"
            className={mode === "file" ? styles.switchOn : styles.switchBtn}
            aria-pressed={mode === "file"}
            onClick={() => setMode("file")}
          >
            <FaUpload aria-hidden="true" />
            Файлдан
          </button>
          <button
            type="button"
            className={mode === "link" ? styles.switchOn : styles.switchBtn}
            aria-pressed={mode === "link"}
            onClick={() => setMode("link")}
          >
            <FaLink aria-hidden="true" />
            Шилтеме
          </button>
        </div>
      </div>

      {value ? (
        <div className={styles.preview}>
          <img src={value} alt="Тандалган сүрөт" />
          <button
            type="button"
            className={styles.remove}
            onClick={() => {
              onChange("");
              setError("");
            }}
          >
            <FaTrashAlt aria-hidden="true" />
            <span>Сүрөттү алып салуу</span>
          </button>
        </div>
      ) : mode === "file" ? (
        <div
          className={`${styles.drop} ${dragging ? styles.dragging : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {busy ? (
            <p className={styles.dropText}>Сүрөт даярдалып жатат...</p>
          ) : (
            <>
              <p className={styles.dropText}>
                Сүрөттү бул жерге сүйрөп таштаңыз же тандаңыз
              </p>
              <div className={styles.dropBtns}>
                <button
                  type="button"
                  className={styles.pickBtn}
                  onClick={() => fileRef.current?.click()}
                >
                  <FaUpload aria-hidden="true" />
                  Сүрөт тандоо
                </button>
                <button
                  type="button"
                  className={`${styles.pickBtn} ${styles.cameraBtn}`}
                  onClick={() => cameraRef.current?.click()}
                >
                  <FaCamera aria-hidden="true" />
                  Камера менен тартуу
                </button>
              </div>
              {fallbackHint && <p className={styles.hint}>{fallbackHint}</p>}
            </>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      ) : (
        <div className={styles.linkRow}>
          <input
            type="url"
            inputMode="url"
            placeholder="https://..."
            aria-labelledby={`${id}-label`}
            defaultValue={isUploaded ? "" : value}
            onBlur={(e) => onChange(e.target.value.trim())}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onChange(e.currentTarget.value.trim());
              }
            }}
          />
          {fallbackHint && <p className={styles.hint}>{fallbackHint}</p>}
        </div>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
