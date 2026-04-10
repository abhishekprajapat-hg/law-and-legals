"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { Textarea } from "@/components/ui/Textarea";
import { useAuth } from "@/hooks/useAuth";
import { useSocket } from "@/hooks/useSocket";
import { caseApi, chatApi, extractApiError } from "@/lib/api";
import { extractUser, formatDate } from "@/lib/utils";
import type { CaseRecord, ChatMessage } from "@/types";

export const ChatWorkspace = () => {
  const searchParams = useSearchParams();
  const { token, user } = useAuth();
  const socket = useSocket(token);
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const loadCases = async () => {
      setIsLoading(true);
      try {
        const response = await caseApi.list();
        setCases(response.cases);
        const requestedCaseId = searchParams.get("caseId");
        const initialCaseId =
          response.cases.find((item) => item._id === requestedCaseId)?._id ||
          response.cases[0]?._id ||
          null;
        setSelectedCaseId(initialCaseId);
      } catch (loadError) {
        setError(extractApiError(loadError));
      } finally {
        setIsLoading(false);
      }
    };

    void loadCases();
  }, [searchParams]);

  useEffect(() => {
    if (!selectedCaseId) {
      setMessages([]);
      return;
    }

    const loadMessages = async () => {
      try {
        const response = await chatApi.messages(selectedCaseId);
        setMessages(response.messages);
      } catch (loadError) {
        setError(extractApiError(loadError));
      }
    };

    void loadMessages();
  }, [selectedCaseId]);

  useEffect(() => {
    if (!socket || !selectedCaseId) {
      return;
    }

    socket.emit("chat:join", { caseId: selectedCaseId });

    const handleMessage = (message: ChatMessage) => {
      if (message.caseId === selectedCaseId) {
        setMessages((current) => [...current, message]);
      }
    };

    const handleError = (event: { message: string }) => {
      setError(event.message);
    };

    socket.on("chat:message", handleMessage);
    socket.on("chat:error", handleError);

    return () => {
      socket.emit("chat:leave", { caseId: selectedCaseId });
      socket.off("chat:message", handleMessage);
      socket.off("chat:error", handleError);
    };
  }, [selectedCaseId, socket]);

  const selectedCase = useMemo(
    () => cases.find((item) => item._id === selectedCaseId) || null,
    [cases, selectedCaseId]
  );

  const sendMessage = async () => {
    if (!selectedCaseId || !draft.trim()) {
      return;
    }

    setError(null);
    setIsSending(true);

    try {
      if (socket?.connected) {
        socket.emit("chat:send", {
          caseId: selectedCaseId,
          message: draft.trim()
        });
      } else {
        const response = await chatApi.sendMessage(selectedCaseId, draft.trim());
        setMessages((current) => [...current, response.data]);
      }

      setDraft("");
    } catch (sendError) {
      setError(extractApiError(sendError));
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return <LoadingState label="Loading conversations..." />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr]">
      <Card className="h-fit">
        <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Cases</p>
        <h2 className="mt-4 text-xl font-semibold text-white sm:text-2xl">Conversation threads</h2>
        <div className="mt-6 space-y-3">
          {cases.length ? (
            cases.map((caseItem) => (
              <button
                key={caseItem._id}
                className={`w-full rounded-3xl border px-4 py-4 text-left transition ${
                  selectedCaseId === caseItem._id
                    ? "border-white/20 bg-white/10"
                    : "border-border bg-black/30 hover:border-white/10 hover:bg-black/50"
                }`}
                onClick={() => setSelectedCaseId(caseItem._id)}
                type="button"
              >
                <p className="font-semibold text-white">{caseItem.category}</p>
                <p className="mt-2 max-h-12 overflow-hidden text-sm leading-6 text-zinc-500">
                  {caseItem.description}
                </p>
              </button>
            ))
          ) : (
            <EmptyState
              description="Open chat becomes available as soon as a case exists in your workspace."
              title="No active case threads"
            />
          )}
        </div>
      </Card>
      <Card className="flex min-h-[65vh] flex-col sm:min-h-[70vh]">
        {selectedCase ? (
          <>
            <div className="border-b border-border pb-5">
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Live Chat</p>
              <h2 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{selectedCase.category}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-zinc-400">
                {selectedCase.description}
              </p>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto py-6">
              {messages.length ? (
                messages.map((message) => {
                  const sender = extractUser(message.senderId);
                  const ownMessage = sender?.id === user?.id;

                  return (
                    <div
                      key={message._id}
                      className={`flex ${ownMessage ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`w-full max-w-[92%] rounded-3xl border px-4 py-3 sm:max-w-xl sm:px-5 sm:py-4 ${
                          ownMessage
                            ? "border-white bg-white text-black"
                            : "border-border bg-black/30 text-white"
                        }`}
                      >
                        <p className="text-xs uppercase tracking-[0.24em] opacity-70">
                          {sender?.name || "Participant"}
                        </p>
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{message.message}</p>
                        <p className="mt-3 text-xs opacity-60">{formatDate(message.createdAt)}</p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <EmptyState
                  description="Start the first message in this matter to keep communication attached to the case."
                  title="No messages yet"
                />
              )}
            </div>
            <div className="border-t border-border pt-5">
              {error ? <p className="mb-3 text-sm text-zinc-400">{error}</p> : null}
              <div className="grid gap-4">
                <Textarea
                  label="Message"
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Type a secure case update or question"
                  value={draft}
                />
                <div className="flex justify-end">
                  <Button className="gap-2" disabled={isSending || !draft.trim()} onClick={sendMessage}>
                    <SendHorizonal className="h-4 w-4" />
                    {isSending ? "Sending..." : "Send message"}
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            description="Choose a case from the left to load its conversation history and realtime updates."
            title="Select a case to begin"
          />
        )}
      </Card>
    </div>
  );
};
