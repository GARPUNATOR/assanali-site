import { ContentDict, Lang, LANGUAGES } from "./types";
import { GROUP_1 } from "./locales/group1";
import { GROUP_2 } from "./locales/group2";
import { GROUP_3 } from "./locales/group3";
import { GROUP_4 } from "./locales/group4";

export type { Lang, ContentDict, ProjectItem, LanguageOption } from "./types";
export { LANGUAGES };

export const CONTENT: Record<Lang, ContentDict> = {
  ...GROUP_1,
  ...GROUP_2,
  ...GROUP_3,
  ...GROUP_4,
};
