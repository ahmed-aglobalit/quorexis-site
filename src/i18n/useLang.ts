import { useMemo } from "react";
import { useLocale } from "next-intl";

/** Picks the text of the page language; the two versions sit next to each other in the component. */
export type Tr = (fr: string, en: string) => string;

export function useLang() {
  const locale = useLocale();
  const isFr = locale === "fr";

  return useMemo(() => {
    const tr: Tr = (fr, en) => (isFr ? fr : en);
    const num = (value: number) => value.toLocaleString(isFr ? "fr-FR" : "en-GB");
    /** 1 099 € in French, €1,099 in English */
    const eur = (amount: number | string) => {
      const text = typeof amount === "number" ? num(amount) : amount;
      return isFr ? `${text} €` : `€${text}`;
    };
    return { locale, isFr, tr, num, eur };
  }, [locale, isFr]);
}
