import type {
  CitizenRequest,
  EventKind,
  LostFoundItem,
  OutageAlert,
  OutageKind,
  Poll,
  RequestStatus,
  ServiceKind,
  ServiceProvider,
  VillageEvent,
  WaterSlot,
  Weekday,
} from "../types/portal";
import { IMAGES } from "./mockPortalData";

export const WEEKDAYS: string[] = [
  "Дүйшөмбү",
  "Шейшемби",
  "Шаршемби",
  "Бейшемби",
  "Жума",
  "Ишемби",
  "Жекшемби",
];

export const MONTHS: string[] = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

export const OUTAGE_KINDS: OutageKind[] = ["Жарык", "Суу", "Газ", "Жол"];
export const EVENT_KINDS: EventKind[] = ["Жыйын", "Ашар", "Спорт", "Кабыл алуу", "Майрам"];
export const SERVICE_KINDS: ServiceKind[] = [
  "Тракторист",
  "Ширетүүчү",
  "Электрик",
  "Такси",
  "Ветеринар",
  "Курулушчу",
  "Башка",
];
export const REQUEST_STATUSES: RequestStatus[] = ["Жаңы", "Каралууда", "Аткарылды"];

const pad = (n: number) => String(n).padStart(2, "0");

/** Date → YYYY-MM-DD (жергиликтүү убакыт менен) */
export function toIso(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayIso(): string {
  return toIso(new Date());
}

/** Бүгүндөн тартып `days` күн кийинки (же мурунку) күн */
export function isoOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toIso(d);
}

/** YYYY-MM-DD → "25-декабрь" */
export function formatIsoDate(iso: string, withWeekday = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const text = `${d}-${MONTHS[m - 1]}`;
  if (!withWeekday) return text;
  return `${text}, ${WEEKDAYS[weekdayOf(new Date(y, m - 1, d))].toLowerCase()}`;
}

/** JS getDay() жекшембиден башталат, биздин жума дүйшөмбүдөн */
export function weekdayOf(d: Date): Weekday {
  return ((d.getDay() + 6) % 7) as Weekday;
}

export const WATER_SLOTS: WaterSlot[] = [
  { id: "w-1", street: "Ленин көчөсү", village: "kan", weekday: 0, from: "06:00", to: "12:00" },
  { id: "w-2", street: "Мектеп көчөсү", village: "kan", weekday: 0, from: "12:00", to: "18:00" },
  { id: "w-3", street: "Жеңиш көчөсү", village: "kan", weekday: 1, from: "06:00", to: "14:00" },
  {
    id: "w-4",
    street: "Өрүк-Бак тилкеси",
    village: "sary-talaa",
    weekday: 1,
    from: "14:00",
    to: "20:00",
    note: "Бакчаларга гана",
  },
  { id: "w-5", street: "Борбордук көчө", village: "sary-talaa", weekday: 2, from: "06:00", to: "13:00" },
  { id: "w-6", street: "Булак көчөсү", village: "tunuk-suu", weekday: 2, from: "13:00", to: "19:00" },
  { id: "w-7", street: "Ленин көчөсү", village: "kan", weekday: 3, from: "06:00", to: "12:00" },
  { id: "w-8", street: "Тоо этеги", village: "tunuk-suu", weekday: 3, from: "12:00", to: "18:00" },
  { id: "w-9", street: "Мектеп көчөсү", village: "kan", weekday: 4, from: "06:00", to: "12:00" },
  { id: "w-10", street: "Талаа көчөсү", village: "sary-talaa", weekday: 4, from: "12:00", to: "19:00" },
  { id: "w-11", street: "Жеңиш көчөсү", village: "kan", weekday: 5, from: "07:00", to: "13:00" },
  {
    id: "w-12",
    street: "Бардык көчөлөр",
    village: "tunuk-suu",
    weekday: 6,
    from: "08:00",
    to: "11:00",
    note: "Арыкты тазалоо күнү, суу кыска убакытка берилет",
  },
];

export const OUTAGES: OutageAlert[] = [
  {
    id: "o-1",
    kind: "Жарык",
    title: "Трансформатор алмаштырылат",
    date: isoOffset(1),
    from: "10:00",
    to: "15:00",
    area: "Мектеп жана Жеңиш көчөлөрү",
    village: "kan",
  },
  {
    id: "o-2",
    kind: "Суу",
    title: "Ичүүчү суунун түтүгү оңдолот",
    date: isoOffset(3),
    from: "09:00",
    to: "13:00",
    area: "Борбордук көчө",
    village: "sary-talaa",
  },
];

export const LOST_FOUND: LostFoundItem[] = [
  {
    id: "lf-1",
    kind: "Жоголду",
    title: "Кызыл баш, ак чекит уй",
    description:
      "Кечээ кечинде жайыттан келбей калды. Мүйүзүнө көк жип байланган. Көргөндөр чалып коюңуздарчы.",
    place: "Тоо этегиндеги жайыт",
    village: "tunuk-suu",
    date: isoOffset(-1),
    phone: "+996 700 555 210",
    name: "Бакыт",
    image: IMAGES.cow,
  },
  {
    id: "lf-2",
    kind: "Табылды",
    title: "Паспорт табылды",
    description: "Айыл өкмөтүнүн жанынан табылды. Ээси айыл өкмөтүнөн келип алып кетсе болот.",
    place: "Айыл өкмөтүнүн алды",
    village: "kan",
    date: isoOffset(-2),
    phone: "+996 700 123 456",
    name: "Айыл өкмөтү",
  },
  {
    id: "lf-3",
    kind: "Жоголду",
    title: "Үйдүн ачкычтары",
    description: "Үч ачкыч, сары брелогу бар. Базардан үйгө баратканда түшүп калган окшойт.",
    place: "Базардан Ленин көчөсүнө чейин",
    village: "kan",
    date: isoOffset(-4),
    phone: "+996 555 300 412",
    name: "Гүлнара",
  },
];

export const EVENTS: VillageEvent[] = [
  {
    id: "e-1",
    kind: "Кабыл алуу",
    title: "Айыл өкмөтүнүн башчысы тургундарды кабыл алат",
    date: isoOffset(2),
    time: "10:00",
    place: "Айыл өкмөтү, 2-кабат",
    description: "Жер, суу жана документ маселелери боюнча кезексиз кабыл алуу.",
  },
  {
    id: "e-2",
    kind: "Ашар",
    title: "Борбордук арыкты тазалоо ашары",
    date: isoOffset(5),
    time: "08:00",
    place: "Ленин көчөсүнүн башы",
    village: "kan",
    description: "Ар бир үйдөн бир киши келсин. Кетмен, күрөк ала келиңиздер.",
  },
  {
    id: "e-3",
    kind: "Спорт",
    title: "Айылдар аралык волейбол мелдеши",
    date: isoOffset(8),
    time: "15:00",
    place: "Мектептин спорт аянтчасы",
    village: "kan",
  },
  {
    id: "e-4",
    kind: "Жыйын",
    title: "Жылдык эл жыйыны: бюджет жана жаңы долбоорлор",
    date: isoOffset(12),
    time: "11:00",
    place: "Маданият үйү",
    description: "2027-жылдын бюджети жана жаңы балдар аянтчасы талкууланат.",
  },
  {
    id: "e-5",
    kind: "Майрам",
    title: "Нооруз майрамына даярдык жыйыны",
    date: isoOffset(20),
    time: "14:00",
    place: "Айыл өкмөтү",
  },
];

export const SERVICES: ServiceProvider[] = [
  {
    id: "s-1",
    kind: "Тракторист",
    name: "Нурлан Ташиев",
    phone: "+996 700 410 220",
    village: "kan",
    note: "Жер айдоо, чөп ташуу",
  },
  { id: "s-2", kind: "Ширетүүчү", name: "Эрмек уста", phone: "+996 555 118 903", village: "kan", note: "Дарбаза, тосмо, мештин мору" },
  { id: "s-3", kind: "Электрик", name: "Азамат", phone: "+996 770 225 618", village: "sary-talaa", note: "Үй ичиндеги зымдар, эсептегич" },
  { id: "s-4", kind: "Такси", name: "Кубат", phone: "+996 700 900 315", village: "kan", note: "Баткен, Кадамжай, Ош" },
  { id: "s-5", kind: "Ветеринар", name: "Жылдыз Мамытова", phone: "+996 555 640 772", village: "tunuk-suu", note: "Эмдөө, мал дарылоо, үйгө барат" },
  { id: "s-6", kind: "Курулушчу", name: "Улан уста", phone: "+996 772 300 412", village: "kan", note: "Кыш, шыбак, чатыр" },
  { id: "s-7", kind: "Такси", name: "Темир", phone: "+996 507 118 210", village: "sary-talaa", note: "Баткенге күнүнө эки жолу" },
];

export const REQUESTS: CitizenRequest[] = [
  {
    id: "r-1",
    title: "Көчөдөгү чырак күйбөйт",
    description: "Мектеп көчөсүндөгү үч чырак бир жумадан бери күйбөй жатат, кечинде балдар караңгыда жүрөт.",
    place: "Мектеп көчөсү",
    village: "kan",
    date: isoOffset(-6),
    status: "Аткарылды",
    answer: "Чырактар 23-декабрда алмаштырылды.",
  },
  {
    id: "r-2",
    title: "Көпүрөнүн тосмосу сынган",
    description: "Арыктын үстүндөгү жыгач көпүрөнүн бир тарабынын тосмосу жок.",
    place: "Булак көчөсү",
    village: "tunuk-suu",
    date: isoOffset(-3),
    status: "Каралууда",
    answer: "Жыгач сатылып алынды, ушул жумада оңдолот.",
  },
  {
    id: "r-3",
    title: "Таштанды чыгарылбай калды",
    description: "Борбордук көчөдөн эки жумадан бери таштанды ташылган жок.",
    place: "Борбордук көчө",
    village: "sary-talaa",
    date: isoOffset(-1),
    status: "Жаңы",
  },
];

export const POLLS: Poll[] = [
  {
    id: "p-1",
    question: "Жаңы балдар аянтчасы кайда курулсун?",
    options: ["Мектептин жанында", "Маданият үйүнүн алдында", "Ленин көчөсүндөгү бош жерде"],
    votes: [42, 27, 18],
    closesOn: isoOffset(14),
  },
  {
    id: "p-2",
    question: "Ашар кайсы күнү ыңгайлуу?",
    options: ["Ишемби эртең менен", "Жекшемби эртең менен", "Иш күндөрү кечинде"],
    votes: [31, 44, 6],
    closesOn: isoOffset(6),
  },
];
