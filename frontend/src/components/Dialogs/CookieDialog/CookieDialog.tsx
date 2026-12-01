"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Remember from "@/components/LanguageCards/Remember/Remember";
import styles from "./CookieDialog.module.css";
import { createCookie } from "@/libs/cookies/cookieConfig";
import { getTranslations } from "@/libs/i18n/translations/getTranslations";
import { WarningProps } from "./types";
import { localeData } from "@/libs/i18n/locales/languages";

function DifCookie({ val }: WarningProps) {
  const [remember, setRemember] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  const lang = val.langVal ?? "en";
  const langName = localeData.find(([code]) => code === lang)?.[2];
  const t = getTranslations(lang);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog ref={dialogRef} className={`${styles.dialog} ${styles.warning}`}>
      <p>{t.dialog.cookie.first}</p>

      <p>{t.dialog.cookie.second}</p>

      <p>{t.dialog.cookie.dontWarn}</p>

      <Remember langProp={val.langVal} onChange={setRemember} />

      <div>
        <button
          onClick={() => {
            createCookie("warn", "true", remember ? 604800 : 60);
            dialogRef.current?.close();
            router.push(`/${val.langVal}`);
          }}
        >
          {t.dialog.cookie.goTo} {langName}
        </button>

        <button
          onClick={() => {
            createCookie("warn", "true", remember ? 604800 : 60);
            dialogRef.current?.close();
            router.refresh();
          }}
        >
          {t.dialog.cookie.continue}
        </button>
      </div>
    </dialog>
  );
}

export { DifCookie };
