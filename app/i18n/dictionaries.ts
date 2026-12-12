import { en } from "./en";
import { ja } from "./ja";

const dictionaries = { en, ja } as const;

export type Lang = keyof typeof dictionaries;

/** 日本語の辞書を正とし、各言語の辞書はこの形に揃える */
export type Dictionary = typeof ja;

export const getDictionary = (lang: Lang): Dictionary => dictionaries[lang];
