export const FOLDER_IDS = [
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
] as const;

export type FolderId = (typeof FOLDER_IDS)[number];

export interface FolderMeta {
  id: FolderId;
  index: string;
  keyHint: string;
  label: string;
  shortLabel: string;
  documentTitle: string;
  teaser: string;
  mobileStat: string;
  /** Back-tier folders sit slightly higher in the physical box cavity */
  tier: "tall" | "mid";
  /** Tailwind surface + text classes strictly meeting WCAG AA/AAA */
  tabBgClass: string;
  tabInkClass: string;
  tabMetaClass: string;
  tabBorderClass: string;
  topAccentClass: string;
  /** Hex swatch for subtle binding line inside the opened white sheet */
  accentHex: string;
}

export const FOLDERS: readonly FolderMeta[] = [
  {
    id: "about",
    index: "01",
    keyHint: "1",
    label: "About Me",
    shortLabel: "About",
    documentTitle: "Personnel Dossier & Biography",
    teaser: "MIS Graduate · Studio Dossier",
    mobileStat: "Profile & Bio",
    tier: "tall",
    tabBgClass: "bg-sheet",
    tabInkClass: "text-obsidian",
    tabMetaClass: "text-graphite",
    tabBorderClass: "border border-obsidian/15 border-t-[3px] border-t-crimson",
    topAccentClass: "bg-crimson",
    accentHex: "#C8102E",
  },
  {
    id: "experience",
    index: "02",
    keyHint: "2",
    label: "Experience",
    shortLabel: "Experience",
    documentTitle: "Verified Career Audit Ledger",
    teaser: "6 Roles · Superbank, Toyota, Kalbio, Sampoerna",
    mobileStat: "6 Roles",
    tier: "mid",
    tabBgClass: "bg-manila",
    tabInkClass: "text-obsidian",
    tabMetaClass: "text-obsidian",
    tabBorderClass: "border border-obsidian/15",
    topAccentClass: "bg-manila",
    accentHex: "#C9A27E",
  },
  {
    id: "projects",
    index: "03",
    keyHint: "3",
    label: "Projects",
    shortLabel: "Projects",
    documentTitle: "Production Systems, Workflows & Archive",
    teaser: "3 Production Systems + 10 Archived Builds",
    mobileStat: "13 Builds",
    tier: "tall",
    tabBgClass: "bg-crimson",
    tabInkClass: "text-sheet",
    tabMetaClass: "text-sheet/90",
    tabBorderClass: "border border-crimson-dark/40",
    topAccentClass: "bg-crimson",
    accentHex: "#C8102E",
  },
  {
    id: "skills",
    index: "04",
    keyHint: "4",
    label: "Skills",
    shortLabel: "Skills",
    documentTitle: "Applied Capability Index",
    teaser: "4 Disciplines · SQL, n8n, Python, BI",
    mobileStat: "4 Disciplines",
    tier: "mid",
    tabBgClass: "bg-buff",
    tabInkClass: "text-obsidian",
    tabMetaClass: "text-graphite",
    tabBorderClass: "border border-obsidian/15",
    topAccentClass: "bg-manila",
    accentHex: "#C9A27E",
  },
  {
    id: "contact",
    index: "05",
    keyHint: "5",
    label: "Contact",
    shortLabel: "Contact",
    documentTitle: "Direct Dispatch & Calling Card",
    teaser: "WhatsApp, Email, LinkedIn, GitHub & CV",
    mobileStat: "Direct Links",
    tier: "tall",
    tabBgClass: "bg-obsidian",
    tabInkClass: "text-sheet",
    tabMetaClass: "text-manila",
    tabBorderClass: "border border-sheet/25",
    topAccentClass: "bg-obsidian",
    accentHex: "#111111",
  },
] as const;

export function isFolderId(value: string): value is FolderId {
  return (FOLDER_IDS as readonly string[]).includes(value);
}

export function getFolderMeta(id: FolderId): FolderMeta {
  return FOLDERS.find((f) => f.id === id) ?? FOLDERS[0];
}
