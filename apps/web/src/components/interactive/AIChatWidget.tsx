"use client";

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { MessageCircle, X, Send, Loader2, AlertCircle, Bot } from "lucide-react";
import Image from "next/image";

type Role = "user" | "assistant" | "notice";

interface Message {
  id: string;
  role: Role;
  content: string;
}

const GREETING: Message = {
  id: "init",
  role: "assistant",
  content:
    "Hi, I'm the Intelliyah AI assistant. Ask me about AI agent workflows, the Knowledge Vault, local-first AI, or anything in the Intelliyah product ecosystem.",
};

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(e?: FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      // Structured POST response → data.reply
      // Static export fallback (GET json) → data.message
      const reply: string =
        typeof data.reply === "string"
          ? data.reply
          : typeof data.message === "string"
          ? data.message
          : "AI engine connection is being prepared. Your message has been received.";

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: reply },
      ]);
    } catch {
      setErrorMsg("Unable to reach the AI engine. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function toggleOpen() {
    setOpen((v) => !v);
  }

  return (
    <>
      {/* Chat panel */}
      <div
        aria-hidden={!open}
        className={`fixed bottom-[88px] right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-[360px] transition-all duration-200 ease-out ${
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-3 scale-[0.97] pointer-events-none"
        }`}
      >
        <div
          className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/95 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_0_1px_rgba(6,182,212,0.07)]"
          style={{ height: "460px", maxHeight: "calc(100dvh - 9rem)" }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8 bg-slate-900/50 rounded-t-2xl flex-shrink-0">
            <div className="w-8 h-8 rounded-xl overflow-hidden border border-cyan-500/25 bg-slate-800 flex-shrink-0">
              <Image
                src="/images/intelliyash-logo.jpeg"
                alt="Intelliyah AI"
                width={32}
                height={32}
                style={{ objectFit: "contain", width: "100%", height: "100%" }}
                unoptimized
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold leading-tight">Intelliyah AI</p>
              <p className="text-[11px] text-cyan-400/75 leading-tight mt-0.5">
                AI engine connection is being prepared
              </p>
            </div>
            <button
              onClick={toggleOpen}
              aria-label="Close chat"
              className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message list */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.06) transparent" }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-5 h-5 rounded-full bg-slate-800 border border-white/8 flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                    <Bot className="w-2.5 h-2.5 text-cyan-400" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-cyan-500 text-slate-950 font-medium rounded-br-sm"
                      : msg.role === "notice"
                      ? "bg-slate-800/50 text-slate-500 text-xs border border-white/5 rounded-bl-sm"
                      : "bg-slate-800/80 text-slate-200 border border-white/5 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start items-end gap-2">
                <div className="w-5 h-5 rounded-full bg-slate-800 border border-white/8 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-2.5 h-2.5 text-cyan-400" />
                </div>
                <div className="bg-slate-800/80 border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:240ms]" />
                </div>
              </div>
            )}

            {/* Error state */}
            {errorMsg && (
              <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-red-500/8 border border-red-500/15 text-red-400 text-xs">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input row */}
          <div className="px-3 pb-3 pt-2 border-t border-white/8 flex-shrink-0">
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-white/8 focus-within:border-cyan-500/35 transition-colors duration-150"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your idea…"
                disabled={loading}
                autoComplete="off"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-600 outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="p-1.5 rounded-lg bg-cyan-500 text-slate-950 hover:bg-cyan-400 disabled:opacity-35 disabled:cursor-not-allowed transition-colors flex-shrink-0"
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating trigger button */}
      <button
        onClick={toggleOpen}
        aria-label={open ? "Close Intelliyah AI chat" : "Open Intelliyah AI chat"}
        className={`fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-cyan-500 to-cyan-400 shadow-[0_0_28px_rgba(6,182,212,0.45),0_8px_24px_rgba(0,0,0,0.5)] hover:shadow-[0_0_42px_rgba(6,182,212,0.65),0_8px_32px_rgba(0,0,0,0.5)] hover:scale-[1.06] active:scale-95 transition-all duration-200 ${
          open ? "shadow-[0_0_42px_rgba(6,182,212,0.65)]" : ""
        }`}
      >
        {open ? (
          <X className="w-5 h-5 text-slate-950" />
        ) : (
          <MessageCircle className="w-6 h-6 text-slate-950" />
        )}
      </button>
    </>
  );
}
