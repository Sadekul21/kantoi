// Universities players can choose for the Campus League.
export const campuses = [
  "Albukhary International University (AIU)",
  "Universiti Malaya (UM)",
  "Universiti Kebangsaan Malaysia (UKM)",
  "Universiti Sains Malaysia (USM)",
  "Universiti Putra Malaysia (UPM)",
  "Universiti Teknologi Malaysia (UTM)",
  "Universiti Teknologi MARA (UiTM)",
  "International Islamic University Malaysia (IIUM)",
  "Universiti Utara Malaysia (UUM)",
  "Universiti Malaysia Sarawak (UNIMAS)",
  "Universiti Malaysia Sabah (UMS)",
  "Universiti Tun Hussein Onn Malaysia (UTHM)",
  "Universiti Teknikal Malaysia Melaka (UTeM)",
  "Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)",
  "Universiti Malaysia Perlis (UniMAP)",
  "Universiti Pendidikan Sultan Idris (UPSI)",
  "Universiti Sains Islam Malaysia (USIM)",
  "Universiti Malaysia Terengganu (UMT)",
  "Universiti Malaysia Kelantan (UMK)",
  "Universiti Sultan Zainal Abidin (UniSZA)",
  "Multimedia University (MMU)",
  "Universiti Tunku Abdul Rahman (UTAR)",
  "Taylor's University",
  "Sunway University",
  "Monash University Malaysia",
  "UCSI University",
  "Asia Pacific University (APU)",
  "INTI International University",
  "Other university / college",
  "School (sekolah)",
];

export function isCampus(value: string) {
  return campuses.includes(value);
}
