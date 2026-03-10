"use client";

import { useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const starterPrompts = [
  "What kinds of platforms have you modernized?",
  "Tell me about your work at Fidelity Investments.",
  "What technologies do you use for event-driven systems?",
  "Which projects best show your cloud architecture skills?",
];

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi, I'm Vamsi's Digital Twin. Ask me anything about his career, platforms, or tech stack.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const typingTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const canSend = input.trim().length > 0 && !isLoading && !isTyping;
  const lastMessage = messages[messages.length - 1];

  useEffect(() => {
    return () => {
      if (typingTimer.current) {
        clearInterval(typingTimer.current);
      }
    };
  }, []);

  const animateAssistantReply = (reply: string) => {
    if (typingTimer.current) {
      clearInterval(typingTimer.current);
    }

    let index = 0;
    setIsTyping(true);
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    typingTimer.current = setInterval(() => {
      index += Math.max(1, Math.floor(Math.random() * 4));
      const next = reply.slice(0, index);

      setMessages((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        if (updated[lastIndex]?.role === "assistant") {
          updated[lastIndex] = { ...updated[lastIndex], content: next };
        }
        return updated;
      });

      if (index >= reply.length) {
        if (typingTimer.current) {
          clearInterval(typingTimer.current);
          typingTimer.current = null;
        }
        setIsTyping(false);
      }
    }, 24);
  };

  const handleSend = async (message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;

    const newMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(
          payload?.error || "Unable to reach the Digital Twin right now."
        );
      }

      const data = (await response.json()) as { reply?: string };
      const reply =
        data.reply ||
        "I couldn't generate a response right now. Please try again.";
      animateAssistantReply(reply);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error occurred."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="tilt-card rounded-3xl border border-slate-800 bg-slate-900/70 p-10 lg:p-12">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-3xl text-white">
            Digital Twin Chat
          </h3>
          <p className="mt-3 text-base text-slate-400">
            Ask anything about Vamsi&apos;s career, architecture decisions, or
            tech stack.
          </p>
        </div>
        <div className="hidden rounded-full border border-slate-700/70 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 md:block">
          AI Assistant
        </div>
      </div>

      <div className="mt-8 space-y-5">
        <div className="max-h-[420px] space-y-4 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
          {messages.map((message, index) => {
            const isLatest = index === messages.length - 1;
            const isAssistant = message.role === "assistant";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`twin-3d-bubble rounded-2xl px-5 py-4 text-base ${
                  isAssistant
                    ? "mr-auto max-w-[85%] bg-slate-900 text-slate-200 twin-3d-assistant twin-3d-text"
                    : "ml-auto max-w-[85%] bg-cyan-500/10 text-cyan-100 twin-3d-user"
                } ${isLatest && isAssistant ? "twin-response" : ""} ${
                  isLatest && isAssistant && isTyping ? "twin-typing" : ""
                }`}
              >
                <span className="twin-3d-text">{message.content}</span>
              </div>
            );
          })}
          {isLoading && (
            <div className="twin-3d-bubble mr-auto max-w-[85%] rounded-2xl bg-slate-900 px-5 py-4 text-base text-slate-400 twin-3d-assistant">
              Thinking...
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend(input);
              }
            }}
            placeholder="Ask about architecture decisions, migrations, or tech stack..."
            className="flex-1 rounded-full border border-slate-800 bg-slate-950/70 px-6 py-4 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="button"
            disabled={!canSend}
            onClick={() => handleSend(input)}
            className="rounded-full bg-cyan-500/90 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Sending..." : isTyping ? "Responding..." : "Send"}
          </button>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-400">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="rounded-full border border-slate-800 bg-slate-950/60 px-4 py-2 transition hover:border-cyan-400/60 hover:text-cyan-200"
              onClick={() => handleSend(prompt)}
              disabled={isLoading}
            >
              {prompt}
            </button>
          ))}
        </div>

        {lastMessage?.role === "assistant" && (
          <p className="text-xs text-slate-500">
            Responses are generated by an AI model trained to reflect career
            highlights and publicly shared information.
          </p>
        )}
      </div>
    </div>
  );
}
