export type Messages = Record<string, unknown>;

export function createT(messages: Messages) {
  return (key: string, params?: Record<string, string>) => {
    const parts = key.split(".");
    let value: unknown = messages;
    for (const part of parts) {
      value =
        value && typeof value === "object" && part in value
          ? (value as Record<string, unknown>)[part]
          : undefined;
    }
    let text = typeof value === "string" ? value : key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, "g"), v);
      }
    }
    return text;
  };
}
