"use client";

/**
 * The AI chat drawer (FR-AI-1, -3, -6, -7): toggled by its button or Alt+Shift+A, closed by Escape; answers stream in;
 * the history lives only while the page is open. A failing chat shows a short message and touches nothing else.
 */
import { Fragment, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/src/i18n/dictionary";
import type { Locale } from "@/src/i18n/config";
import { aiContext, ASK_AI_EVENT, clearAiContext } from "./bridge";

type Message = { role: "user" | "assistant"; content: string };
type Props = { page: { kind: "lesson" | "task"; title: string; text: string }; locale: Locale; t: Dictionary["ai"] };

export function ChatDrawer({ page, locale, t }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const send = useRef<(question: string) => void>(() => {});

  send.current = async (question: string) => {
    if (busy || !question.trim()) return;
    const history = messages;
    setMessages([...history, { role: "user", content: question }, { role: "assistant", content: "" }]);
    setDraft("");
    setNotice(null);
    setBusy(true);
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale, page, ...aiContext(), history, question }),
      });
      if (!response.ok || !response.body) throw new Error(response.status === 429 ? t.limit : t.unavailable);
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        setMessages((all) => [...all.slice(0, -1), { role: "assistant", content: all.at(-1)!.content + value }]);
      }
    } catch (error) {
      setMessages((all) => (all.at(-1)?.content ? all : all.slice(0, -1)));
      setNotice(error instanceof Error && error.message === t.limit ? t.limit : t.unavailable);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.code === "KeyA") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onAsk = (e: Event) => {
      setOpen(true);
      send.current((e as CustomEvent<string>).detail);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(ASK_AI_EVENT, onAsk);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(ASK_AI_EVENT, onAsk);
      clearAiContext();
    };
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, notice]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="ai-drawer"
        title={`${t.open} (${t.shortcut})`}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-20 rounded-full border border-border-control bg-surface-raised px-4 py-2 text-sm font-semibold shadow hover:border-accent"
      >
        {t.button}
      </button>
      {open && (
        <aside
          id="ai-drawer"
          role="dialog"
          aria-label={t.title}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed bottom-0 right-0 top-14 z-30 flex w-[28rem] flex-col border-l border-border bg-bg shadow-lg"
        >
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-semibold">{t.title}</h2>
            <button type="button" onClick={close} className="text-sm text-text-muted hover:text-text">
              {t.close}
            </button>
          </header>
          <div ref={log} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm">
            {messages.length === 0 && !notice && <p className="text-text-muted">{t.empty}</p>}
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className="ml-8 whitespace-pre-wrap rounded bg-surface px-3 py-2">
                  {m.content}
                </p>
              ) : (
                <Answer key={i} text={m.content || (busy ? t.thinking : "")} />
              ),
            )}
            {notice && <p className="rounded border-l-2 border-verdict-wa bg-surface px-3 py-2" data-ai-notice>{notice}</p>}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send.current(draft);
            }}
            className="border-t border-border p-3"
          >
            <textarea
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send.current(draft);
                }
              }}
              rows={3}
              aria-label={t.placeholder}
              placeholder={t.placeholder}
              className="block w-full resize-none rounded border border-border-control bg-surface p-2 text-sm"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-text-muted">{t.note}</span>
              <button type="submit" aria-disabled={busy} className="rounded border border-accent px-3 py-1 text-sm font-semibold aria-disabled:opacity-60">
                {t.send}
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
}

/** Plain text with ``` code blocks; no Markdown renderer is shipped for the chat. */
function Answer({ text }: { text: string }) {
  return (
    <div className="mr-4">
      {text.split(/```[\w+-]*\n?/).map((part, i) =>
        i % 2 ? (
          <pre key={i} className="my-2 overflow-x-auto rounded bg-surface p-2 font-mono text-xs">
            {part.replace(/\n$/, "")}
          </pre>
        ) : (
          <Fragment key={i}>{part && <p className="whitespace-pre-wrap">{part.trim()}</p>}</Fragment>
        ),
      )}
    </div>
  );
}
