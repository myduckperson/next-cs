"use client";

export function HeaderLogout() {
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "/";
  }
  return (
    <button
      type="button"
      onClick={logout}
      className="text-lg p-button p-button-outlined p-button-warning"
    >
      Logout
    </button>
  );
}
