import { useState, type FormEvent } from "react";
import { FaCheck } from "react-icons/fa";
import type { Poll } from "../../types/portal";
import { IMAGES, VILLAGE_LABELS, formatNumber } from "../../data/mockPortalData";
import { formatIsoDate, todayIso } from "../../data/communityData";
import { useCommunity } from "../../store/communityContext";
import { PATHS } from "../../appRouter/paths";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ShareButton } from "../../components/ShareButton/ShareButton";
import { usePageTitle } from "../../utils/usePageTitle";
import cs from "../../styles/community.module.css";
import styles from "./PollsPage.module.css";

function PollCard({ poll }: { poll: Poll }) {
  const { myVotes, vote } = useCommunity();
  const [choice, setChoice] = useState<number | null>(null);
  const mine = myVotes[poll.id];
  const closed = poll.closesOn < todayIso();
  const showResults = closed || mine !== undefined;
  const total = poll.votes.reduce((a, b) => a + b, 0);
  const max = Math.max(...poll.votes, 0);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (choice !== null) vote(poll.id, choice);
  };

  return (
    <article className={styles.poll}>
      <p className={styles.status}>
        {closed ? (
          <span className={styles.closed}>Жабылды</span>
        ) : (
          <span className={styles.open}>{formatIsoDate(poll.closesOn)} чейин добуш берсе болот</span>
        )}
        {poll.village && <span>{VILLAGE_LABELS[poll.village]}</span>}
      </p>
      <h2 className={styles.question}>{poll.question}</h2>

      {showResults ? (
        <ul className={styles.results}>
          {poll.options.map((opt, i) => {
            const count = poll.votes[i] ?? 0;
            const pct = total ? Math.round((count / total) * 100) : 0;
            return (
              <li
                key={opt}
                className={`${styles.result} ${count === max && total > 0 ? styles.leader : ""}`}
              >
                <div className={styles.resultHead}>
                  <span className={styles.resultLabel}>
                    {mine === i && <FaCheck aria-label="Сиздин тандооңуз" className={styles.mineIcon} />}
                    {opt}
                  </span>
                  <span className={styles.pct}>{pct}%</span>
                </div>
                <span className={styles.track} aria-hidden="true">
                  <span className={styles.fill} style={{ width: `${pct}%` }} />
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <form onSubmit={submit}>
          <fieldset className={styles.options}>
            <legend className="visually-hidden">{poll.question}</legend>
            {poll.options.map((opt, i) => (
              <label key={opt} className={choice === i ? styles.optionOn : styles.option}>
                <input
                  type="radio"
                  name={`poll-${poll.id}`}
                  checked={choice === i}
                  onChange={() => setChoice(i)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </fieldset>
          <button type="submit" className={cs.primaryBtn} disabled={choice === null}>
            Добуш берүү
          </button>
        </form>
      )}

      <div className={styles.foot}>
        <span>
          {formatNumber(total)} адам добуш берди
          {mine !== undefined ? ", сиз да" : ""}
        </span>
        <ShareButton
          compact
          label="Сурамжылоону WhatsApp'ка жөнөтүү"
          text={`Сурамжылоо: ${poll.question} Добуш бериңиз:`}
          path={PATHS.polls}
        />
      </div>
    </article>
  );
}

export function PollsPage() {
  usePageTitle("Сурамжылоо");
  const { polls } = useCommunity();
  const today = todayIso();
  const open = polls.filter((p) => p.closesOn >= today);
  const closed = polls.filter((p) => p.closesOn < today);

  return (
    <div>
      <PageHeader
        title="Сурамжылоо"
        intro="Айылдын маанилүү чечимдерине катышыңыз. Ар бир үйдүн пикири эсептелет."
        image={IMAGES.road}
      />
      <div className="wrap">
        {polls.length === 0 && (
          <div className={cs.empty}>
            <h3>Азырынча сурамжылоо жок</h3>
            <p>Айыл өкмөтү жаңы суроо бергенде ушул жерде чыгат.</p>
          </div>
        )}
        {open.length > 0 && (
          <div className={styles.grid}>
            {open.map((p) => (
              <PollCard key={p.id} poll={p} />
            ))}
          </div>
        )}
        {closed.length > 0 && (
          <section className={cs.section} aria-labelledby="closed-polls">
            <div className={cs.sectionHead}>
              <h2 id="closed-polls">Бүткөн сурамжылоолор</h2>
            </div>
            <div className={styles.grid}>
              {closed.map((p) => (
                <PollCard key={p.id} poll={p} />
              ))}
            </div>
          </section>
        )}
        <p className={styles.note}>
          Бир телефондон бир гана жолу добуш берсе болот. Жыйынтыгы айыл өкмөтүнүн чечими
          эмес, бирок эл жыйынында эске алынат.
        </p>
      </div>
    </div>
  );
}
