import { createContext, useContext } from "react";
import type {
  CitizenRequest,
  LostFoundItem,
  OutageAlert,
  Poll,
  ServiceProvider,
  VillageEvent,
  WaterSlot,
} from "../types/portal";
import type { ListOps } from "./useStoredList";

export interface CommunityState {
  water: WaterSlot[];
  waterOps: ListOps<WaterSlot>;
  outages: OutageAlert[];
  outageOps: ListOps<OutageAlert>;
  lostFound: LostFoundItem[];
  lostFoundOps: ListOps<LostFoundItem>;
  events: VillageEvent[];
  eventOps: ListOps<VillageEvent>;
  services: ServiceProvider[];
  serviceOps: ListOps<ServiceProvider>;
  requests: CitizenRequest[];
  requestOps: ListOps<CitizenRequest>;
  polls: Poll[];
  pollOps: ListOps<Poll>;
  /** Ушул браузерден кайсы сурамжылоого кайсы жоопко добуш берилгени */
  myVotes: Record<string, number>;
  vote: (pollId: string, optionIndex: number) => void;
  resetCommunity: () => void;
}

export const CommunityContext = createContext<CommunityState | null>(null);

export function useCommunity(): CommunityState {
  const ctx = useContext(CommunityContext);
  if (!ctx) throw new Error("useCommunity CommunityProvider ичинде гана колдонулат");
  return ctx;
}
