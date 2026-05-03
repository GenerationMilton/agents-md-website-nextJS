"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { parseOpenAIStream } from "@/lib/parse-sse";

type Msg = { role: "user" | "assistant"; content: string };

export function DigitalTwinChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = useCallback(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollToEnd();
  }, [messages, scrollToEnd]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setError(null);
    setInput("");
    const nextMessages: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!res.ok) {
        let msg = res.statusText;
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) msg = data.error;
        } catch {
          /* ignore */
        }
        setError(msg);
        setMessages((prev) => prev.slice(0, -1));
        setBusy(false);
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      let accumulated = "";
      for await (const delta of parseOpenAIStream(res.body)) {
        accumulated += delta;
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: accumulated };
          return copy;
        });
      }

      if (!accumulated.trim()) {
        setMessages((prev) => {
          const copy = [...prev];
          if (copy[copy.length - 1]?.role === "assistant" && copy[copy.length - 1].content === "") {
            copy[copy.length - 1] = {
              role: "assistant",
              content: "I couldn’t generate a reply. Please try again.",
            };
          }
          return copy;
        });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
      setMessages((prev) => {
        if (prev[prev.length - 1]?.role === "user") return prev.slice(0, -1);
        return prev;
      });
    } finally {
      setBusy(false);
    }
  };

  return (
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {open ? (
            <motion.div
              id="digital-twin-panel"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
              className="card-surface flex w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl shadow-2xl sm:w-[26rem]"
              role="dialog"
              aria-label="Digital Twin chat"
              aria-modal="false"
            >
              <div className="border-b border-[var(--border)] px-4 py-3">
                <p className="font-[family-name:var(--font-display)] text-lg text-[var(--text)]">
                  Digital Twin
                </p>
                <p className="text-xs text-[var(--muted)]">Ask about my career and background.</p>
              </div>

              <div
                ref={listRef}
                className="max-h-[min(52vh,22rem)] min-h-[12rem] space-y-3 overflow-y-auto px-4 py-3"
              >
                {messages.length === 0 ? (
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    For example: “What did you do at Financial Entity?” or “Summarize your lab experience.”
                  </p>
                ) : null}
                {messages.map((m, i) => (
                  <div
                    key={`${i}-${m.role}`}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-[color-mix(in_oklab,var(--accent)_22%,var(--bg-elevated))] text-[var(--text)]"
                          : "bg-[var(--bg-elevated)] text-[var(--muted)] ring-1 ring-[var(--border)]"
                      }`}
                    >
                      {m.content || (busy && i === messages.length - 1 ? "…" : m.content)}
                    </div>
                  </div>
                ))}
              </div>

              {error ? (
                <p className="border-t border-[var(--border)] px-4 py-2 text-xs text-red-700">
                  {error}
                </p>
              ) : null}

              <div className="border-t border-[var(--border)] p-3">
                <div className="flex gap-2">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void send();
                      }
                    }}
                    placeholder="Message…"
                    rows={2}
                    disabled={busy}
                    className="focus-ring min-h-[2.75rem] flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--faint)] disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => void send()}
                    disabled={busy || !input.trim()}
                    className="focus-ring shrink-0 self-end rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#1a1510] transition hover:brightness-110 disabled:opacity-40"
                  >
                    Send
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="focus-ring group flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-medium text-[var(--text)] shadow-lg ring-1 ring-[color-mix(in_oklab,var(--border-strong)_65%,transparent)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          aria-expanded={open}
          aria-controls="digital-twin-panel"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent)]"
            aria-hidden
          >
            ◈
          </span>
          Digital Twin
        </button>
      </div>
  );
}
