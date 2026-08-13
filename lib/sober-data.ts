export interface ActiveStreak { startDate: string; note?: string; }
export interface JourneyRecord { id: string; startDate: string; endDate: string; days: number; reason: string; feelings?: string; learned?: string; }
export interface SoberData { activeStreak: ActiveStreak | null; history: JourneyRecord[]; restartCount: number; motivation: string; }

export const EMPTY_DATA: SoberData = { activeStreak: null, history: [], restartCount: 0, motivation: "" };
const STORAGE_KEY = "my-sober-journey-v1";

export const soberStorage = {
  load(): SoberData {
    if (typeof window === "undefined") return EMPTY_DATA;
    try { return { ...EMPTY_DATA, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
    catch { return EMPTY_DATA; }
  },
  save(data: SoberData) {
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
};

export function localDate(value = new Date()) {
  const y = value.getFullYear(); const m = String(value.getMonth()+1).padStart(2,"0"); const d = String(value.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}
export function parseDate(value: string) { const [y,m,d]=value.split("-").map(Number); return new Date(y,m-1,d,12); }
export function daysBetween(start: string, end = localDate()) { return Math.max(0, Math.floor((parseDate(end).getTime()-parseDate(start).getTime())/86400000)+1); }
export function prettyDate(value: string) { return parseDate(value).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}); }
