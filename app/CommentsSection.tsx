"use client";

import { useEffect, useMemo, useState } from "react";
import en from "./en.json";
import ua from "./ua.json";
import { createT } from "@/lib/i18n-shared";

type Comment = {
  id: number;
  content: string;
  createdAt: string | null;
  userId: number;
  userName: string | null;
};

function getLocaleFromCookie(): "en" | "ua" {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=([^;]+)/);
  const value = match?.[1]?.toLowerCase();
  return value === "ua" ? "ua" : "en";
}

function formatDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
}

export function CommentsSection({
  page,
  isLoggedIn,
  currentUserId,
}: {
  page: "services" | "countries" | "about";
  isLoggedIn: boolean;
  currentUserId: number | null;
}) {
  const [locale, setLocale] = useState<"en" | "ua">("en");
  const messages = locale === "ua" ? ua : en;
  const t = useMemo(() => createT(messages), [messages]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState("");

  useEffect(() => {
    setLocale(getLocaleFromCookie());
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/comments?page=${page}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setComments(Array.isArray(data.comments) ? data.comments : []);
      })
      .catch(() => {
        if (cancelled) return;
        setError(t("comments.loadError"));
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [page, t]);

  async function submit() {
    const text = content.trim();
    if (!text) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ page, content: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t("comments.submitError"));
        return;
      }
      const newComment = data.comment as Comment | undefined;
      if (newComment) {
        setComments((prev) => [newComment, ...prev]);
      }
      setContent("");
    } catch {
      setError(t("comments.submitError"));
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(comment: Comment) {
    setEditingId(comment.id);
    setEditingContent(comment.content);
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingContent("");
  }

  async function saveEdit(commentId: number) {
    const text = editingContent.trim();
    if (!text) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ content: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? t("comments.updateError"));
        return;
      }
      const updated = data.comment as Comment | undefined;
      if (updated) {
        setComments((prev) => prev.map((c) => (c.id === updated.id ? { ...c, content: updated.content } : c)));
      }
      cancelEdit();
    } catch {
      setError(t("comments.updateError"));
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteComment(commentId: number) {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? t("comments.deleteError"));
        return;
      }
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch {
      setError(t("comments.deleteError"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mt-10 rounded-xl bg-[var(--beige)] p-6 shadow-lg">
      <h2 className="text-xl font-semibold text-[var(--night)]">{t("comments.title")}</h2>

      {isLoggedIn ? (
        <div className="mt-4 space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t("comments.placeholder")}
            className="w-full min-h-[120px] rounded-lg border border-[var(--night)]/20 bg-white p-3 text-[var(--night)]"
          />
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className="rounded-lg border-2 border-[var(--blue)] bg-[var(--blue)] px-4 py-2 font-medium text-[var(--night)] hover:bg-[var(--hoverBlue)] hover:border-[var(--hoverBlue)] disabled:opacity-50"
          >
            {submitting ? t("comments.submitting") : t("comments.submit")}
          </button>
        </div>
      ) : (
        <p className="mt-3 text-sm text-[var(--night)]/80">{t("comments.loginPrompt")}</p>
      )}

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <div className="mt-6 space-y-4">
        {loading ? (
          <p className="text-sm text-[var(--night)]/70">{t("comments.loading")}</p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-[var(--night)]/70">{t("comments.empty")}</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-lg border border-[var(--night)]/10 bg-white p-4">
              <div className="flex items-center justify-between text-sm text-[var(--night)]/70">
                <span>{comment.userName ?? t("comments.anonymous")}</span>
                <span>{formatDate(comment.createdAt)}</span>
              </div>
              {editingId === comment.id ? (
                <div className="mt-2 space-y-2">
                  <textarea
                    value={editingContent}
                    onChange={(e) => setEditingContent(e.target.value)}
                    className="w-full min-h-[100px] rounded-lg border border-[var(--night)]/20 bg-white p-3 text-[var(--night)]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveEdit(comment.id)}
                      disabled={submitting}
                      className="rounded-lg border-2 border-[var(--blue)] bg-[var(--blue)] px-3 py-1.5 text-sm font-medium text-[var(--night)] hover:bg-[var(--hoverBlue)] hover:border-[var(--hoverBlue)] disabled:opacity-50"
                    >
                      {t("comments.save")}
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      disabled={submitting}
                      className="rounded-lg border border-[var(--night)]/30 px-3 py-1.5 text-sm text-[var(--night)] hover:bg-[var(--night)]/5 disabled:opacity-50"
                    >
                      {t("comments.cancel")}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-[var(--night)]">{comment.content}</p>
              )}

              {isLoggedIn && currentUserId === comment.userId && editingId !== comment.id && (
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => startEdit(comment)}
                    className="text-sm text-[var(--night)]/70 hover:text-[var(--night)]"
                  >
                    {t("comments.edit")}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteComment(comment.id)}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    {t("comments.delete")}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
