/**
 * Names of Allah course — frontend demo content.
 * Course title, audience note, and the 18 names come from the Module E brief.
 * Meanings, Quran counts, descriptions, living guidance, and duas are pending
 * until supplied materials are added. Do not invent references or duas.
 */

export const PENDING =
  "Pending confirmation — awaiting supplied course materials." as const;

export type NameOfAllahSession = {
  id: string;
  order: number;
  /** Transliteration as listed in the Module E brief. */
  name: string;
  /** Arabic presentation of the listed name (orthography only). */
  arabicName: string;
  meaning: string;
  timesMentionedInQuran: string;
  howAllahIsDescribed: string;
  howWeCanLiveByIt: string;
  shortRelatedDua: string;
};

export const namesOfAllahCourseMeta = {
  slug: "names-of-allah",
  title: "Let's Be Friends with Allah!",
  audienceLabel: "Kids and Adults",
  nameCount: 18,
  summary:
    "A Names of Allah journey for kids and adults — exploring selected beautiful names through meaning, reflection, and practice (materials pending where not yet supplied).",
} as const;

function nameSession(
  order: number,
  name: string,
  arabicName: string,
): NameOfAllahSession {
  return {
    id: `name-${order}`,
    order,
    name,
    arabicName,
    meaning: PENDING,
    timesMentionedInQuran: PENDING,
    howAllahIsDescribed: PENDING,
    howWeCanLiveByIt: PENDING,
    shortRelatedDua: PENDING,
  };
}

/** 18 names from the Module E brief. Teaching fields remain pending. */
export const namesOfAllahSessions: NameOfAllahSession[] = [
  nameSession(1, "Ar-Rehman", "الرَّحْمَٰن"),
  nameSession(2, "Al-Hafeez", "الْحَفِيظ"),
  nameSession(3, "Al-Wahhab", "الْوَهَّاب"),
  nameSession(4, "Al-Wudud", "الْوَدُود"),
  nameSession(5, "Al-Ghaffar", "الْغَفَّار"),
  nameSession(6, "Al-Musawwir", "الْمُصَوِّر"),
  nameSession(7, "Al-Khaliq", "الْخَالِق"),
  nameSession(8, "Al-Mujeeb", "الْمُجِيب"),
  nameSession(9, "Al-Wali", "الْوَلِيّ"),
  nameSession(10, "Ash-Shakoor", "الشَّكُور"),
  nameSession(11, "As-Saboor", "الصَّبُور"),
  nameSession(12, "Al-A'dl", "الْعَدْل"),
  nameSession(13, "Al-Aleem", "الْعَلِيم"),
  nameSession(14, "Ash-Shaheed", "الشَّهِيد"),
  nameSession(15, "Al-Qareeb", "الْقَرِيب"),
  nameSession(16, "As-Same'e", "السَّمِيع"),
  nameSession(17, "Al-Baseer", "الْبَصِير"),
  nameSession(18, "Al-Haq", "الْحَقّ"),
];

export function getNameOfAllahById(id: string): NameOfAllahSession | null {
  return namesOfAllahSessions.find((item) => item.id === id) ?? null;
}