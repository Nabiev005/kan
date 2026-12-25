import type {
  CitizenRequest,
  EventKind,
  LostFoundItem,
  LostFoundKind,
  OutageAlert,
  OutageKind,
  Poll,
  RequestStatus,
  ServiceKind,
  ServiceProvider,
  VillageEvent,
  VillageSlug,
  WaterSlot,
  Weekday,
} from "../../types/portal";
import { VILLAGES, VILLAGE_LABELS } from "../../data/mockPortalData";
import {
  EVENT_KINDS,
  OUTAGE_KINDS,
  REQUEST_STATUSES,
  SERVICE_KINDS,
  WEEKDAYS,
  formatIsoDate,
  todayIso,
} from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PHONE_ERROR, normalizePhone } from "../../utils/phone";
import { CrudPanel, type FieldDef } from "./CrudPanel";
import styles from "./AdminPage.module.css";

interface PanelProps {
  onFlash: (message: string) => void;
}

const villageOptions = VILLAGES.map((v) => ({ value: v.slug, label: v.name }));
const villageOrAll = [{ value: "", label: "Бардык айылдар" }, ...villageOptions];
const asOptions = (list: readonly string[]) => list.map((x) => ({ value: x, label: x }));
const nid = (prefix: string) => `${prefix}-${Date.now()}`;
const TIME_RE = /^\d{2}:\d{2}$/;

function checkTimes(from: string, to: string): string | null {
  if (!TIME_RE.test(from) || !TIME_RE.test(to)) return "Убакытты толук жазыңыз, мисалы 08:00.";
  if (from >= to) return "Аяктаган убакыт башталган убакыттан кеч болушу керек.";
  return null;
}

/* ---------- Суу кезеги ---------- */

const WATER_FIELDS: FieldDef[] = [
  { key: "street", label: "Көчө же тилке", required: true, placeholder: "Мисалы: Ленин көчөсү" },
  { key: "village", label: "Айыл", type: "select", options: villageOptions },
  { key: "weekday", label: "Жуманын күнү", type: "select", options: WEEKDAYS.map((d, i) => ({ value: String(i), label: d })) },
  { key: "from", label: "Башталышы", type: "time", required: true },
  { key: "to", label: "Аягы", type: "time", required: true },
  { key: "note", label: "Эскертүү (милдеттүү эмес)", placeholder: "Мисалы: бакчаларга гана" },
];

export function WaterAdmin({ onFlash }: PanelProps) {
  const { water, waterOps } = useCommunity();
  const sorted = [...water].sort((a, b) => a.weekday - b.weekday || a.from.localeCompare(b.from));
  return (
    <CrudPanel<WaterSlot>
      title="Сугат суусунун кезеги"
      noun="кезек"
      note="Жадыбал ар жумада кайталанат. Кезек өзгөргөндө ушул жерден оңдоп коюңуз, тургундар сайттан дароо көрөт."
      items={sorted}
      ops={waterOps}
      fields={WATER_FIELDS}
      empty={{ street: "", village: "kan", weekday: "0", from: "06:00", to: "12:00", note: "" }}
      toForm={(w) => ({ ...w, weekday: String(w.weekday), note: w.note ?? "" })}
      toItem={(v, o) => {
        const err = checkTimes(v.from, v.to);
        if (err) return err;
        return {
          id: o?.id ?? nid("w"),
          street: v.street.trim(),
          village: v.village as VillageSlug,
          weekday: Number(v.weekday) as Weekday,
          from: v.from,
          to: v.to,
          note: v.note.trim() || undefined,
        };
      }}
      rowTitle={(w) => w.street}
      rowMeta={(w) => `${WEEKDAYS[w.weekday]}, ${w.from}–${w.to}, ${VILLAGE_LABELS[w.village]}`}
      onFlash={onFlash}
    />
  );
}

/* ---------- Өчүрүүлөр ---------- */

const OUTAGE_FIELDS: FieldDef[] = [
  { key: "kind", label: "Эмне өчөт?", type: "select", options: asOptions(OUTAGE_KINDS) },
  { key: "title", label: "Себеби", required: true, placeholder: "Мисалы: трансформатор алмаштырылат" },
  { key: "date", label: "Күнү", type: "date", required: true },
  { key: "area", label: "Кайсы жерде?", required: true, placeholder: "Көчөлөр" },
  { key: "from", label: "Башталышы", type: "time", required: true },
  { key: "to", label: "Аягы", type: "time", required: true },
  { key: "village", label: "Айыл", type: "select", options: villageOrAll },
];

export function OutagesAdmin({ onFlash }: PanelProps) {
  const { outages, outageOps } = useCommunity();
  const today = todayIso();
  const sorted = [...outages].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <CrudPanel<OutageAlert>
      title="Жарык, суу жана газ өчүрүүлөрү"
      noun="өчүрүү"
      note="Жакынкы 7 күндөгү өчүрүүлөр башкы беттин эң үстүндө сары тилке болуп чыгат."
      items={sorted}
      ops={outageOps}
      fields={OUTAGE_FIELDS}
      empty={{ kind: "Жарык", title: "", date: today, area: "", from: "10:00", to: "15:00", village: "" }}
      toForm={(o) => ({ ...o, village: o.village ?? "" })}
      toItem={(v, o) => {
        const err = checkTimes(v.from, v.to);
        if (err) return err;
        return {
          id: o?.id ?? nid("o"),
          kind: v.kind as OutageKind,
          title: v.title.trim(),
          date: v.date,
          from: v.from,
          to: v.to,
          area: v.area.trim(),
          village: (v.village || undefined) as VillageSlug | undefined,
        };
      }}
      rowTitle={(o) => `${o.kind}: ${o.title}`}
      rowMeta={(o) => `${formatIsoDate(o.date)}, ${o.from}–${o.to}, ${o.area}`}
      rowBadge={(o) => (o.date < today ? <span className={styles.badgeMuted}>Өттү</span> : null)}
      onFlash={onFlash}
    />
  );
}

/* ---------- Иш-чаралар ---------- */

const EVENT_FIELDS: FieldDef[] = [
  { key: "title", label: "Аталышы", required: true, wide: true },
  { key: "kind", label: "Түрү", type: "select", options: asOptions(EVENT_KINDS) },
  { key: "village", label: "Айыл", type: "select", options: villageOrAll },
  { key: "date", label: "Күнү", type: "date", required: true },
  { key: "time", label: "Саат", type: "time", required: true },
  { key: "place", label: "Орду", required: true, wide: true, placeholder: "Мисалы: маданият үйү" },
  { key: "description", label: "Кененирээк (милдеттүү эмес)", type: "textarea", wide: true },
];

export function EventsAdmin({ onFlash }: PanelProps) {
  const { events, eventOps } = useCommunity();
  const today = todayIso();
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <CrudPanel<VillageEvent>
      title="Иш-чаралар календары"
      noun="иш-чара"
      items={sorted}
      ops={eventOps}
      fields={EVENT_FIELDS}
      empty={{ title: "", kind: "Жыйын", village: "", date: today, time: "10:00", place: "", description: "" }}
      toForm={(e) => ({ ...e, village: e.village ?? "", description: e.description ?? "" })}
      toItem={(v, o) => ({
        id: o?.id ?? nid("e"),
        title: v.title.trim(),
        kind: v.kind as EventKind,
        date: v.date,
        time: v.time,
        place: v.place.trim(),
        village: (v.village || undefined) as VillageSlug | undefined,
        description: v.description.trim() || undefined,
      })}
      rowTitle={(e) => e.title}
      rowMeta={(e) => `${e.kind}, ${formatIsoDate(e.date)}, ${e.time}, ${e.place}`}
      rowBadge={(e) => (e.date < today ? <span className={styles.badgeMuted}>Өттү</span> : null)}
      onFlash={onFlash}
    />
  );
}

/* ---------- Жоголгон жана табылган ---------- */

const LF_FIELDS: FieldDef[] = [
  { key: "kind", label: "Түрү", type: "select", options: asOptions(["Жоголду", "Табылды"]) },
  { key: "resolved", label: "Абалы", type: "select", options: [{ value: "", label: "Издөөдө" }, { value: "1", label: "Ээсине кайтты" }] },
  { key: "title", label: "Эмне?", required: true },
  { key: "place", label: "Кайсы жерде?", required: true },
  { key: "village", label: "Айыл", type: "select", options: villageOptions },
  { key: "phone", label: "Телефон", type: "tel", required: true },
  { key: "name", label: "Ким жазды (милдеттүү эмес)" },
  { key: "description", label: "Белгилери", type: "textarea", required: true, wide: true },
  { key: "image", label: "Сүрөт", type: "image", hint: "Сүрөт милдеттүү эмес." },
];

export function LostFoundAdmin({ onFlash }: PanelProps) {
  const { lostFound, lostFoundOps } = useCommunity();
  return (
    <CrudPanel<LostFoundItem>
      title="Жоголгон жана табылган"
      noun="жарыя"
      note="Тургундар бул жарыяларды өздөрү берет. Ээсине кайтса «Ээсине кайтты» деп белгилеңиз, туура эмес жарыяны өчүрүңүз."
      items={lostFound}
      ops={lostFoundOps}
      fields={LF_FIELDS}
      empty={{ kind: "Жоголду", resolved: "", title: "", place: "", village: "kan", phone: "+996 ", name: "", description: "", image: "" }}
      toForm={(l) => ({
        kind: l.kind,
        title: l.title,
        place: l.place,
        village: l.village,
        phone: l.phone,
        description: l.description,
        resolved: l.resolved ? "1" : "",
        name: l.name ?? "",
        image: l.image ?? "",
      })}
      toItem={(v, o) => {
        const phone = normalizePhone(v.phone);
        if (!phone) return PHONE_ERROR;
        return {
          id: o?.id ?? nid("lf"),
          kind: v.kind as LostFoundKind,
          title: v.title.trim(),
          description: v.description.trim(),
          place: v.place.trim(),
          village: v.village as VillageSlug,
          date: o?.date ?? todayIso(),
          phone,
          name: v.name.trim() || undefined,
          image: v.image || undefined,
          resolved: v.resolved === "1" || undefined,
        };
      }}
      rowTitle={(l) => `${l.kind}: ${l.title}`}
      rowMeta={(l) => `${l.place}, ${VILLAGE_LABELS[l.village]}, ${formatIsoDate(l.date)}, ${l.phone}`}
      rowThumb={(l) => l.image ?? ""}
      rowBadge={(l) => (l.resolved ? <span className={styles.badgeMuted}>Кайтты</span> : null)}
      onFlash={onFlash}
    />
  );
}

/* ---------- Усталар ---------- */

const SERVICE_FIELDS: FieldDef[] = [
  { key: "name", label: "Аты-жөнү", required: true },
  { key: "kind", label: "Кесиби", type: "select", options: asOptions(SERVICE_KINDS) },
  { key: "phone", label: "Телефон", type: "tel", required: true },
  { key: "village", label: "Айыл", type: "select", options: villageOptions },
  { key: "note", label: "Эмне кылат (милдеттүү эмес)", wide: true, placeholder: "Мисалы: жер айдоо, чөп ташуу" },
];

export function ServicesAdmin({ onFlash }: PanelProps) {
  const { services, serviceOps } = useCommunity();
  return (
    <CrudPanel<ServiceProvider>
      title="Усталар жана кызматтар"
      noun="уста"
      note="Тизмеге кишинин өзүнүн макулдугу менен гана кошуңуз: анын телефону сайтта бардыгына көрүнөт."
      items={services}
      ops={serviceOps}
      fields={SERVICE_FIELDS}
      empty={{ name: "", kind: "Тракторист", phone: "+996 ", village: "kan", note: "" }}
      toForm={(s) => ({ ...s, note: s.note ?? "" })}
      toItem={(v, o) => {
        const phone = normalizePhone(v.phone);
        if (!phone) return PHONE_ERROR;
        return {
          id: o?.id ?? nid("s"),
          name: v.name.trim(),
          kind: v.kind as ServiceKind,
          phone,
          village: v.village as VillageSlug,
          note: v.note.trim() || undefined,
        };
      }}
      rowTitle={(s) => s.name}
      rowMeta={(s) => `${s.kind}, ${VILLAGE_LABELS[s.village]}, ${s.phone}`}
      onFlash={onFlash}
    />
  );
}

/* ---------- Арыздар ---------- */

const REQUEST_FIELDS: FieldDef[] = [
  { key: "status", label: "Абалы", type: "select", options: asOptions(REQUEST_STATUSES) },
  { key: "village", label: "Айыл", type: "select", options: villageOptions },
  { key: "title", label: "Арыз", required: true, wide: true },
  { key: "place", label: "Орду", required: true },
  { key: "name", label: "Арыз ээси" },
  { key: "phone", label: "Телефону", type: "tel" },
  { key: "description", label: "Кененирээк", type: "textarea", required: true, wide: true },
  {
    key: "answer",
    label: "Айыл өкмөтүнүн жообу",
    type: "textarea",
    wide: true,
    hint: "Жооп сайтта арыздын астында бардыгына көрүнөт.",
  },
];

const STATUS_CLASS: Record<RequestStatus, string> = {
  Жаңы: styles.badgeNew,
  Каралууда: styles.badgeWork,
  Аткарылды: styles.badgeDone,
};

export function RequestsAdmin({ onFlash }: PanelProps) {
  const { requests, requestOps } = useCommunity();
  const order: Record<RequestStatus, number> = { Жаңы: 0, Каралууда: 1, Аткарылды: 2 };
  const sorted = [...requests].sort((a, b) => order[a.status] - order[b.status]);
  return (
    <CrudPanel<CitizenRequest>
      title="Тургундардын арыздары"
      noun="арыз"
      note="Арызды ачып, абалын «Каралууда» же «Аткарылды» деп өзгөртүңүз жана кыскача жооп жазыңыз. Арыз ээсинин аты менен телефону сайтта көрүнбөйт."
      items={sorted}
      ops={requestOps}
      fields={REQUEST_FIELDS}
      empty={{ status: "Жаңы", village: "kan", title: "", place: "", name: "", phone: "", description: "", answer: "" }}
      toForm={(r) => ({ ...r, name: r.name ?? "", phone: r.phone ?? "", answer: r.answer ?? "" })}
      toItem={(v, o) => {
        let phone: string | undefined;
        if (v.phone.replace(/\D/g, "").length > 3) {
          const ok = normalizePhone(v.phone);
          if (!ok) return PHONE_ERROR;
          phone = ok;
        }
        return {
          id: o?.id ?? nid("r"),
          status: v.status as RequestStatus,
          village: v.village as VillageSlug,
          title: v.title.trim(),
          place: v.place.trim(),
          name: v.name.trim() || undefined,
          phone,
          description: v.description.trim(),
          answer: v.answer.trim() || undefined,
          date: o?.date ?? todayIso(),
        };
      }}
      rowTitle={(r) => r.title}
      rowMeta={(r) =>
        [r.place, VILLAGE_LABELS[r.village], formatIsoDate(r.date), r.name, r.phone]
          .filter(Boolean)
          .join(", ")
      }
      rowBadge={(r) => <span className={STATUS_CLASS[r.status]}>{r.status}</span>}
      onFlash={onFlash}
    />
  );
}

/* ---------- Сурамжылоо ---------- */

const POLL_FIELDS: FieldDef[] = [
  { key: "question", label: "Суроо", required: true, wide: true },
  {
    key: "options",
    label: "Жооптор",
    type: "textarea",
    required: true,
    wide: true,
    hint: "Ар бир жоопту жаңы саптан жазыңыз, жок дегенде экөө. Жоопторду өзгөртсөңүз, добуштар нөлдөн башталат.",
  },
  { key: "closesOn", label: "Добуш берүү ушул күнгө чейин", type: "date", required: true },
  { key: "village", label: "Айыл", type: "select", options: villageOrAll },
];

export function PollsAdmin({ onFlash }: PanelProps) {
  const { polls, pollOps } = useCommunity();
  return (
    <CrudPanel<Poll>
      title="Сурамжылоолор"
      noun="сурамжылоо"
      items={polls}
      ops={pollOps}
      fields={POLL_FIELDS}
      empty={{ question: "", options: "", closesOn: todayIso(), village: "" }}
      toForm={(p) => ({
        question: p.question,
        options: p.options.join("\n"),
        closesOn: p.closesOn,
        village: p.village ?? "",
      })}
      toItem={(v, o) => {
        const options = v.options
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean);
        if (options.length < 2) return "Жок дегенде эки жооп жазыңыз.";
        if (new Set(options).size !== options.length) return "Жооптор кайталанбашы керек.";
        const same = o && o.options.join("\n") === options.join("\n");
        return {
          id: o?.id ?? nid("p"),
          question: v.question.trim(),
          options,
          votes: same && o ? o.votes : options.map(() => 0),
          closesOn: v.closesOn,
          village: (v.village || undefined) as VillageSlug | undefined,
        };
      }}
      rowTitle={(p) => p.question}
      rowMeta={(p) =>
        `${p.votes.reduce((a, b) => a + b, 0)} добуш, ${formatIsoDate(p.closesOn)} чейин`
      }
      rowBadge={(p) => (p.closesOn < todayIso() ? <span className={styles.badgeMuted}>Жабылды</span> : null)}
      onFlash={onFlash}
    />
  );
}
