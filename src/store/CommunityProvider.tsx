import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  EVENTS,
  LOST_FOUND,
  OUTAGES,
  POLLS,
  REQUESTS,
  SERVICES,
  WATER_SLOTS,
} from "../data/communityData";
import { CommunityContext, type CommunityState } from "./communityContext";
import { useStoredList } from "./useStoredList";

const VOTES_KEY = "kan.myVotes.v1";

function readVotes(): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(VOTES_KEY) ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function CommunityProvider({ children }: { children: ReactNode }) {
  const [water, waterOps] = useStoredList("kan.water.v1", WATER_SLOTS);
  const [outages, outageOps] = useStoredList("kan.outages.v1", OUTAGES);
  const [lostFound, lostFoundOps] = useStoredList("kan.lostFound.v1", LOST_FOUND);
  const [events, eventOps] = useStoredList("kan.events.v1", EVENTS);
  const [services, serviceOps] = useStoredList("kan.services.v1", SERVICES);
  const [requests, requestOps] = useStoredList("kan.requests.v1", REQUESTS);
  const [polls, pollOps] = useStoredList("kan.polls.v1", POLLS);
  const [myVotes, setMyVotes] = useState<Record<string, number>>(readVotes);

  useEffect(() => {
    localStorage.setItem(VOTES_KEY, JSON.stringify(myVotes));
  }, [myVotes]);

  const vote = useCallback(
    (pollId: string, optionIndex: number) => {
      if (myVotes[pollId] !== undefined) return;
      const poll = polls.find((p) => p.id === pollId);
      if (!poll) return;
      const votes = poll.options.map((_, i) => (poll.votes[i] ?? 0) + (i === optionIndex ? 1 : 0));
      pollOps.update({ ...poll, votes });
      setMyVotes((prev) => ({ ...prev, [pollId]: optionIndex }));
    },
    [myVotes, polls, pollOps]
  );

  const resetCommunity = useCallback(() => {
    waterOps.reset();
    outageOps.reset();
    lostFoundOps.reset();
    eventOps.reset();
    serviceOps.reset();
    requestOps.reset();
    pollOps.reset();
    setMyVotes({});
  }, [waterOps, outageOps, lostFoundOps, eventOps, serviceOps, requestOps, pollOps]);

  const value = useMemo<CommunityState>(
    () => ({
      water,
      waterOps,
      outages,
      outageOps,
      lostFound,
      lostFoundOps,
      events,
      eventOps,
      services,
      serviceOps,
      requests,
      requestOps,
      polls,
      pollOps,
      myVotes,
      vote,
      resetCommunity,
    }),
    [
      water, waterOps, outages, outageOps, lostFound, lostFoundOps, events, eventOps,
      services, serviceOps, requests, requestOps, polls, pollOps, myVotes, vote, resetCommunity,
    ]
  );

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>;
}
