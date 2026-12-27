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
  /** Inner folder tab & sheet backing tokens (2-tone Burgundy 01/03/05 & Cream 02/04) */
  tabBgClass: string;
  tabInkClass: string;
  tabMetaClass: string;
  tabBorderClass: string;
  topAccentClass: string;
  accentHex: string;
  /** Landing 3D box hover card copy & two-tone surface tokens */
  hoverLabel: string;
  hoverHeadline: string;
  hoverDescription: string;
  boxBgClass: string;
  boxInkClass: string;
  boxMetaClass: string;
  boxDescClass: string;
  boxBorderClass: string;
  isDarkBoxSurface: boolean;
}

const BURGUNDY_TOKENS = {
  tabBgClass: "bg-[#7f2320]",
  tabInkClass: "text-linen",
  tabMetaClass: "text-linen-soft",
  tabBorderClass: "border border-[#5c1614]/45",
  topAccentClass: "bg-[#7f2320]",
  accentHex: "#7f2320",
  boxBgClass: "bg-[#7f2320]",
  boxInkClass: "text-linen",
  boxMetaClass: "text-linen-soft",
  boxDescClass: "text-linen-soft",
  boxBorderClass: "border border-[#5c1614]/55",
  isDarkBoxSurface: true,
} as const;

const CREAM_TOKENS = {
  tabBgClass: "bg-[#f5ecd9]",
  tabInkClass: "text-oxblood-ink",
  tabMetaClass: "text-burgundy",
  tabBorderClass: "border border-[#b9a287]/65",
  topAccentClass: "bg-[#d4bfa0]",
  accentHex: "#d4bfa0",
  boxBgClass: "bg-[#f5ecd9]",
  boxInkClass: "text-oxblood-ink",
  boxMetaClass: "text-burgundy",
  boxDescClass: "text-oxblood-ink",
  boxBorderClass: "border border-[#b9a287]/65",
  isDarkBoxSurface: false,
} as const;

export const FOLDERS: readonly FolderMeta[] = [
  {
    id: "about",
    index: "01",
    keyHint: "1",
    label: "About Me",
    shortLabel: "About",
    documentTitle: "About Me",
    teaser: "MIS Graduate · Studio Dossier",
    mobileStat: "Profile & Bio",
    tier: "tall",
    ...BURGUNDY_TOKENS,
    hoverLabel: "PERSONNEL DOSSIER & BIOGRAPHY",
    hoverHeadline: "The person behind the work →",
    hoverDescription:
      "A quick look at my background, interests, and the way I approach data and automation.",
  },
  {
    id: "experience",
    index: "02",
    keyHint: "2",
    label: "Experience",
    shortLabel: "Experience",
    documentTitle: "Experience",
    teaser: "6 Roles · Superbank, Toyota, Kalbio, Sampoerna",
    mobileStat: "6 Roles",
    tier: "mid",
    ...CREAM_TOKENS,
    hoverLabel: "CAREER RECORD",
    hoverHeadline: "Real work, real environments →",
    hoverDescription:
      "Internships and collaborations across different industries, where I learned by building and solving real problems.",
  },
  {
    id: "projects",
    index: "03",
    keyHint: "3",
    label: "Projects",
    shortLabel: "Projects",
    documentTitle: "Projects",
    teaser: "3 Production Systems + 10 Archived Builds",
    mobileStat: "13 Builds",
    tier: "tall",
    ...BURGUNDY_TOKENS,
    hoverLabel: "FIELD WORK & BUILDS",
    hoverHeadline: "Ideas turned into working products →",
    hoverDescription:
      "A collection of systems, dashboards, and workflows I designed and built from start to finish.",
  },
  {
    id: "skills",
    index: "04",
    keyHint: "4",
    label: "Skills",
    shortLabel: "Skills",
    documentTitle: "Skills",
    teaser: "4 Disciplines · SQL, n8n, Python, BI",
    mobileStat: "4 Disciplines",
    tier: "mid",
    ...CREAM_TOKENS,
    hoverLabel: "TOOLKIT & CAPABILITIES",
    hoverHeadline: "The tools behind the results →",
    hoverDescription:
      "The technologies and methods I use to analyze, build, and automate.",
  },
  {
    id: "contact",
    index: "05",
    keyHint: "5",
    label: "Contact",
    shortLabel: "Contact",
    documentTitle: "Contact",
    teaser: "WhatsApp, Email, LinkedIn, GitHub & CV",
    mobileStat: "Direct Links",
    tier: "tall",
    ...BURGUNDY_TOKENS,
    hoverLabel: "OPEN CHANNEL",
    hoverHeadline: "Let's work together →",
    hoverDescription:
      "Have an opportunity or a project in mind? Feel free to reach out.",
  },
] as const;

export function isFolderId(value: string): value is FolderId {
  return (FOLDER_IDS as readonly string[]).includes(value);
}

export function getFolderMeta(id: FolderId): FolderMeta {
  return FOLDERS.find((f) => f.id === id) ?? FOLDERS[0];
}
