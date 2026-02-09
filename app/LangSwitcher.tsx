"use client";

import style from "./lang-switcher.module.css";

export function LangSwitcher() {
  return (
    <div className={style.wrapper} aria-label="Switch language">
      <button type="button" className={style.btn} aria-pressed="true" aria-label="English">
        EN
      </button>
      <button type="button" className={style.btn} aria-pressed="false" aria-label="Українська">
        UA
      </button>
    </div>
  );
}
