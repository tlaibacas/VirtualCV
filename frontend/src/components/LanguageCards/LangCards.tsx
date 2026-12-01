"use client";
import styles from "./LangCards.module.css";
import Image from "next/image";
import { locales } from "@/libs/i18n/locales/languages";
import Remember from "@/components/LanguageCards/Remember/Remember";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCookie } from "@/libs/cookies/cookieConfig";

export default function LangCards() {
  const [remember, setRemember] = useState(false);
  const router = useRouter();
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Select your language</h1>
      <div className={styles.grid}>
        {Object.entries(locales).map(([code, val]) => (
          <a
            key={code}
            className={styles.card}
            onClick={() => {
              if (remember) {
                createCookie("lang", code);
              }

              router.push(`/${code}`);
            }}
          >
            <Image
              className={styles.flag}
              src={val.flagPath}
              alt={`${val.alt} flag`}
              width={120}
              height={80}
              loading="eager"
            />
            <span className={styles.text}>{val.language}</span>
          </a>
        ))}
      </div>
      <span className={styles.remember}>Remember language</span>
      <Remember onChange={setRemember} />
    </main>
  );
}
