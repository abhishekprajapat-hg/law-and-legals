"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { getButtonClasses } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { chatbotApi, extractApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { ChatbotCategory } from "@/types";

const DISALLOWED_PREFIXES = ["/admin", "/advocate"];

const CATEGORY_LABELS: Record<ChatbotCategory, string> = {
  criminal: "Criminal",
  civil: "Civil",
  property: "Property",
  divorce: "Divorce",
  corporate: "Corporate"
};

const DISCLAIMER_TEXT = "This chatbot provides general information, not legal advice.";

type MessageRole = "bot" | "user";

interface BotMessage {
  id: string;
  role: MessageRole;
  text: string;
  category?: ChatbotCategory;
}

const createMessage = (role: MessageRole, text: string, category?: ChatbotCategory): BotMessage => ({
  id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
  role,
  text,
  category
});

const INITIAL_MESSAGES: BotMessage[] = [
  createMessage(
    "bot",
    "Hello, I am your legal intake assistant. Please describe your issue, and I will suggest the most relevant legal category."
  )
];

export const LegalChatbot = () => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>(INITIAL_MESSAGES);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, isOpen]);

  if (DISALLOWED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery || isSending) {
      return;
    }

    setMessages((current) => [...current, createMessage("user", trimmedQuery)]);
    setQuery("");
    setIsSending(true);

    try {
      const response = await chatbotApi.ask(trimmedQuery);
      setMessages((current) => [
        ...current,
        createMessage("bot", response.reply, response.category)
      ]);
    } catch (error) {
      const reason = extractApiError(error);
      setMessages((current) => [
        ...current,
        createMessage(
          "bot",
          `I am unable to process that right now. ${reason} You can still continue directly from the Submit Case form.`
        )
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <button
        aria-label="Open legal chatbot"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2.5 text-xs font-semibold text-white shadow-soft transition hover:border-white/40 hover:bg-surfaceMuted sm:bottom-6 sm:right-6 sm:px-4 sm:py-3 sm:text-sm"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Legal Assistant</span>
      </button>

      <Modal
        description="Share your issue, and we will guide you to the right legal category and next steps."
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Legal Chatbot"
      >
        <div className="space-y-4">
          <div
            className="max-h-[340px] space-y-3 overflow-y-auto rounded-2xl border border-border bg-black/50 p-4"
            ref={containerRef}
          >
            {messages.map((message) => (
              <div
                className={cn(
                  "w-full",
                  message.role === "user" ? "flex justify-end" : "flex justify-start"
                )}
                key={message.id}
              >
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl border px-4 py-3 text-sm leading-6",
                    message.role === "user"
                      ? "border-white bg-white text-black"
                      : "border-border bg-surface text-zinc-200"
                  )}
                >
                  {message.category ? (
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Category: {CATEGORY_LABELS[message.category]}
                    </p>
                  ) : null}
                  <p className="whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}

            {isSending ? (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-zinc-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing your issue...</span>
                </div>
              </div>
            ) : null}
          </div>

          <form className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center" onSubmit={handleSubmit}>
            <input
              className="h-12 w-full rounded-2xl border border-border bg-black px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-white/50"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Describe your legal issue..."
              value={query}
            />
            <button
              className="inline-flex h-12 min-w-12 items-center justify-center rounded-2xl border border-white bg-white px-4 text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:border-zinc-600 disabled:bg-zinc-700 disabled:text-zinc-400 sm:w-auto"
              disabled={isSending || query.trim().length < 5}
              type="submit"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="rounded-2xl border border-border bg-black/40 p-4">
            <p className="text-xs leading-6 text-zinc-400">{DISCLAIMER_TEXT}</p>
            <div className="mt-3">
              <Link className={getButtonClasses("outline", "w-full justify-center")} href="/submit-case">
                Continue to Submit Case
              </Link>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
