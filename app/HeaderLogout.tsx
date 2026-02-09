"use client";

import style from "./header.module.css";

export function HeaderLogout() {
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "/";
  }
  return (
    <button
      type="button"
      onClick={logout}
      className={style.authBtn + " " + style.authBtnLogout}
    >
      Log out
    </button>
  );
}
