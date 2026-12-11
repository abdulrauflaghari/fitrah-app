/**
 * Kids Tarbiya — frontend demo content.
 * Structure (modules, session ranges, topics, age, duration) comes from the Module E brief.
 * Session teaching fields without supplied materials use PENDING placeholders — do not invent.
 * Swap this file for Strapi-backed data later without changing UI components.
 */

export const PENDING = "Pending confirmation — awaiting supplied materials." as const;

export type TarbiyaEnrollmentType =
  | "with-regular-classes"
  | "separate-sessions"
  | "winter-break"
  | "summer-break"
  | "ongoing-sessions";

export type TarbiyaSession = {
  id: string;
  sessionNumber: number;
  topic: string;
  valueTag: string;
  wellExplore: string;
  bigTakeaway: string;
  funActivity: string;
  quranReferences: string;
  hadithReferences: string;
};

export type TarbiyaModule = {
  id: string;
  order: number;
  title: string;
  sessionRangeLabel: string;
  focusTopics: string[];
  /** Demo flag: only active modules appear in public enrollment selection. */
  isActive: boolean;
  sessions: TarbiyaSession[];
};

export const tarbiyaCourseMeta = {
  slug: "kids-tarbiya",
  title: "Kids Tarbiya",
  ageLabel: "Ages 7–12",
  sessionCount: 23,
  moduleCount: 6,
  sessionDuration: "50–60 minutes per session",
  summary:
    "A structured tarbiya journey through prophets and righteous leaders, designed for children ages 7–12.",
} as const;

export const tarbiyaEnrollmentOptions: {
  id: TarbiyaEnrollmentType;
  label: string;
  scheduleNote: string;
}[] = [
  {
    id: "with-regular-classes",
    label: "With Regular Classes",
    scheduleNote: "Dates and timetable pending confirmation.",
  },
  {
    id: "separate-sessions",
    label: "Separate Sessions",
    scheduleNote: "Dates and timetable pending confirmation.",
  },
  {
    id: "winter-break",
    label: "Winter Break",
    scheduleNote: "Winter break dates pending confirmation.",
  },
  {
    id: "summer-break",
    label: "Summer Break",
    scheduleNote: "Summer break dates pending confirmation.",
  },
  {
    id: "ongoing-sessions",
    label: "Ongoing Sessions",
    scheduleNote: "Rolling schedule pending confirmation.",
  },
];

function session(
  sessionNumber: number,
  topic: string,
  extras: Partial<Omit<TarbiyaSession, "id" | "sessionNumber" | "topic">> = {},
): TarbiyaSession {
  return {
    id: `session-${sessionNumber}`,
    sessionNumber,
    topic,
    valueTag: extras.valueTag ?? PENDING,
    wellExplore: extras.wellExplore ?? PENDING,
    bigTakeaway: extras.bigTakeaway ?? PENDING,
    funActivity: extras.funActivity ?? PENDING,
    quranReferences: extras.quranReferences ?? PENDING,
    hadithReferences: extras.hadithReferences ?? PENDING,
  };
}

/**
 * Topic lists and session ranges are from the Module E brief.
 * Where a topic spans multiple sessions without a supplied split, session titles
 * keep the brief topic and mark part labels as pending detail.
 */
export const tarbiyaModules: TarbiyaModule[] = [
  {
    id: "in-the-beginning",
    order: 1,
    title: "In the Beginning",
    sessionRangeLabel: "Sessions 1–4",
    focusTopics: ["Adam & Hawwa", "Habeel & Qabeel", "Prophets & Salah"],
    isActive: true,
    sessions: [
      session(1, "Adam & Hawwa"),
      session(2, "Habeel & Qabeel"),
      session(3, "Prophets & Salah"),
      session(4, "Prophets & Salah", {
        valueTag: `${PENDING} (Session 4 detail within Prophets & Salah awaiting materials.)`,
      }),
    ],
  },
  {
    id: "big-boats-mighty-nations",
    order: 2,
    title: "Big Boats & Mighty Nations",
    sessionRangeLabel: "Sessions 5–8",
    focusTopics: ["Nuh", "Hud", "Salih"],
    isActive: true,
    sessions: [
      session(5, "Nuh"),
      session(6, "Hud"),
      session(7, "Salih"),
      session(8, "Nuh / Hud / Salih", {
        valueTag: `${PENDING} (Session 8 topic assignment within this module awaiting materials.)`,
      }),
    ],
  },
  {
    id: "best-friends-of-allah",
    order: 3,
    title: "Best Friends of Allah",
    sessionRangeLabel: "Sessions 9–12",
    focusTopics: ["Ibrahim", "Yusuf"],
    isActive: true,
    sessions: [
      session(9, "Ibrahim"),
      session(10, "Ibrahim", {
        valueTag: `${PENDING} (Second Ibrahim session detail awaiting materials.)`,
      }),
      session(11, "Yusuf"),
      session(12, "Yusuf", {
        valueTag: `${PENDING} (Second Yusuf session detail awaiting materials.)`,
      }),
    ],
  },
  {
    id: "brave-hearts",
    order: 4,
    title: "Brave Hearts",
    sessionRangeLabel: "Sessions 13–15",
    focusTopics: ["Musa", "Esa"],
    isActive: false,
    sessions: [
      session(13, "Musa"),
      session(14, "Musa", {
        valueTag: `${PENDING} (Second Musa session detail awaiting materials.)`,
      }),
      session(15, "Esa"),
    ],
  },
  {
    id: "our-beloved-prophet",
    order: 5,
    title: "Our Beloved Prophet ﷺ",
    sessionRangeLabel: "Sessions 16–19",
    focusTopics: ["Hazrat Muhammad ﷺ"],
    isActive: false,
    sessions: [
      session(16, "Hazrat Muhammad ﷺ"),
      session(17, "Hazrat Muhammad ﷺ", {
        valueTag: `${PENDING} (Session 17 detail awaiting materials.)`,
      }),
      session(18, "Hazrat Muhammad ﷺ", {
        valueTag: `${PENDING} (Session 18 detail awaiting materials.)`,
      }),
      session(19, "Hazrat Muhammad ﷺ", {
        valueTag: `${PENDING} (Session 19 detail awaiting materials.)`,
      }),
    ],
  },
  {
    id: "the-four-shining-stars",
    order: 6,
    title: "The Four Shining Stars",
    sessionRangeLabel: "Sessions 20–23",
    focusTopics: ["The Rashideen"],
    isActive: false,
    sessions: [
      session(20, "The Rashideen"),
      session(21, "The Rashideen", {
        valueTag: `${PENDING} (Session 21 detail awaiting materials.)`,
      }),
      session(22, "The Rashideen", {
        valueTag: `${PENDING} (Session 22 detail awaiting materials.)`,
      }),
      session(23, "The Rashideen", {
        valueTag: `${PENDING} (Session 23 detail awaiting materials.)`,
      }),
    ],
  },
];

export function getActiveTarbiyaModules(): TarbiyaModule[] {
  return tarbiyaModules.filter((item) => item.isActive);
}

export function getTarbiyaModuleById(id: string): TarbiyaModule | null {
  return tarbiyaModules.find((item) => item.id === id) ?? null;
}

export function getTarbiyaSession(
  moduleId: string,
  sessionId: string,
): { module: TarbiyaModule; session: TarbiyaSession } | null {
  const tarbiyaModule = getTarbiyaModuleById(moduleId);
  if (!tarbiyaModule?.isActive) {
    return null;
  }
  const found = tarbiyaModule.sessions.find((item) => item.id === sessionId);
  if (!found) {
    return null;
  }
  return { module: tarbiyaModule, session: found };
}