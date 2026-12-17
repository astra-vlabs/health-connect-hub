import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { conversations, type Message } from "@/data/messages";
import { getProvider } from "@/data/providers";
import { Send, Paperclip, Mic, Phone, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/messages/$id")({
  loader: ({ params }) => {
    const convo = conversations.find((c) => c.id === params.id);
    if (!convo) throw notFound();
    const provider = getProvider(convo.providerId);
    if (!provider) throw notFound();
    return { convo, provider };
  },
  component: Chat,
});

function Chat() {
  const { convo, provider } = Route.useLoaderData() as {
    convo: (typeof conversations)[number];
    provider: NonNullable<ReturnType<typeof getProvider>>;
  };
  const [messages, setMessages] = useState<Message[]>(convo.messages);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    const newMsg: Message = {
      id: `m${Date.now()}`,
      fromMe: true,
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([...messages, newMsg]);
    setText("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m${Date.now() + 1}`,
          fromMe: false,
          text: "Thanks for the message! I'll get back to you shortly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1200);
  };

  return (
    <AppShell
      topBar={
        <TopBar
          showBack
          backTo="/messages"
          title={provider.name}
          right={
            <>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-card">
                <Phone className="h-4 w-4" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-card">
                <MoreVertical className="h-4 w-4" />
              </button>
            </>
          }
        />
      }
      hideNav
    >
      <div className="mx-auto flex h-[calc(100vh-var(--tb,60px))] max-w-2xl flex-col px-4">
        <div className="flex-1 space-y-2 overflow-y-auto py-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.fromMe ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-soft",
                  m.fromMe
                    ? "rounded-br-md bg-primary text-primary-foreground"
                    : "rounded-bl-md bg-card text-foreground",
                )}
              >
                <div>{m.text}</div>
                <div
                  className={cn(
                    "mt-1 text-[10px]",
                    m.fromMe ? "text-primary-foreground/70" : "text-muted-foreground",
                  )}
                >
                  {m.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="sticky bottom-0 flex items-center gap-2 border-t border-border bg-background/95 py-3 backdrop-blur"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-card">
            <Paperclip className="h-4.5 w-4.5 h-[18px] w-[18px]" />
          </button>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Message…"
            className="h-11 flex-1 rounded-full bg-card px-4 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {text ? (
            <button
              onClick={send}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Send className="h-4.5 w-4.5 h-[18px] w-[18px]" />
            </button>
          ) : (
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Mic className="h-4.5 w-4.5 h-[18px] w-[18px]" />
            </button>
          )}
        </div>
      </div>
    </AppShell>
  );
}
