import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, Image as ImageIcon, Send } from "lucide-react";
import { Section } from "../components/common/Section";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useMarketplace } from "../marketplace-state";
import { BackButton } from "../components/common/BackButton";

export function Messages({ initialId }: { initialId?: string }) {
  const { conversations, byId, startConversationForListing, sendMessage } = useMarketplace();
  const initialConversation = conversations.find((c) => c.id === initialId || c.listingId === initialId) ?? conversations[0];
  const [activeId, setActiveId] = useState<string | null>(initialId ? initialConversation?.id ?? null : null);
  const [attachmentQueued, setAttachmentQueued] = useState(false);
  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];
  const activeListing = active ? byId(active.listingId) : undefined;
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!initialId) return;
    const matchingConversation = conversations.find((c) => c.id === initialId || c.listingId === initialId);
    if (matchingConversation) {
      setActiveId(matchingConversation.id);
      return;
    }
    if (byId(initialId)) setActiveId(startConversationForListing(initialId));
  }, [byId, conversations, initialId, startConversationForListing]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!active || !draft.trim()) return;
    sendMessage(active.id, attachmentQueued ? `${draft.trim()} [photo attached]` : draft);
    setDraft("");
    setAttachmentQueued(false);
  };

  if (!active || !activeListing) {
    return (
      <Section className="pt-8 md:pt-12">
        <BackButton />
        <h1 className="mb-6" style={{ fontSize: "1.625rem", letterSpacing: "-0.02em", fontWeight: 500 }}>
          Messages
        </h1>
        <div className="rounded-3xl border border-border bg-background p-10 text-muted-foreground">
          Start an enquiry from a listing to open a buyer-seller conversation.
        </div>
      </Section>
    );
  }

  const list = (
    <div className="divide-y divide-border">
      {conversations.map((c) => {
        const isActive = c.id === activeId;
        return (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className={
              "flex w-full items-center gap-3 p-4 text-left transition " +
              (isActive ? "bg-muted/60" : "hover:bg-muted/40")
            }
          >
            <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-muted">
              <ImageWithFallback src={byId(c.listingId)?.image ?? ""} alt={byId(c.listingId)?.title ?? "Listing"} className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate" style={{ fontSize: "0.9375rem" }}>{byId(c.listingId)?.seller.name}</span>
                <span className="shrink-0 text-muted-foreground" style={{ fontSize: "0.75rem" }}>{c.time}</span>
              </div>
              <div className="truncate text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                {c.lastMessage}
              </div>
            </div>
            {c.unread && <span className="size-2 shrink-0 rounded-full bg-foreground" />}
          </button>
        );
      })}
    </div>
  );

  const thread = (
    <div className="flex h-full flex-col">
      {/* Listing preview */}
      <div className="flex items-center gap-3 border-b border-border p-4">
        <button
          onClick={() => setActiveId(null)}
          className="inline-flex size-9 items-center justify-center rounded-full hover:bg-muted md:hidden"
        >
          <ArrowLeft className="size-4" />
        </button>
        <div className="size-11 overflow-hidden rounded-xl bg-muted">
          <ImageWithFallback src={activeListing.image} alt={activeListing.title} className="size-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate" style={{ fontSize: "0.9375rem" }}>{activeListing.title}</div>
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            with {activeListing.seller.name}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-5 bg-muted/30">
        {active.messages.map((m) => (
          <div key={m.id} className={"flex " + (m.from === "me" ? "justify-end" : "justify-start")}>
            {m.from === "them" && (
              <Avatar className="mr-2 size-7 self-end">
                <AvatarImage src={activeListing.seller.avatar} />
                <AvatarFallback>S</AvatarFallback>
              </Avatar>
            )}
            <div
              className={
                "max-w-[75%] rounded-2xl px-4 py-2.5 " +
                (m.from === "me"
                  ? "bg-foreground text-background"
                  : "border border-border bg-background")
              }
              style={{ fontSize: "0.9375rem" }}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Composer */}
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-border bg-background p-3">
        <button
          type="button"
          onClick={() => setAttachmentQueued((current) => !current)}
          aria-label={attachmentQueued ? "Remove queued attachment" : "Queue photo attachment"}
          className={"inline-flex size-10 items-center justify-center rounded-full hover:bg-muted " + (attachmentQueued ? "bg-muted text-foreground" : "")}
        >
          <ImageIcon className="size-4" />
        </button>
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a message…"
          className="h-11 flex-1 rounded-full bg-muted/60"
        />
        <Button type="submit" disabled={!draft.trim()} className="size-11 rounded-full bg-foreground p-0 text-background hover:bg-foreground/90">
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );

  return (
    <Section className="pt-8 md:pt-12">
      <BackButton />
      <h1 className="mb-6" style={{ fontSize: "1.625rem", letterSpacing: "-0.02em", fontWeight: 500 }}>
        Messages
      </h1>
      <div className="grid h-[calc(100svh-13.5rem)] min-h-[520px] grid-cols-1 overflow-hidden rounded-2xl border border-border bg-background md:h-[calc(100vh-15rem)] md:rounded-3xl md:grid-cols-[340px_1fr]">
        {/* Desktop: both visible. Mobile: list when none active, thread when active */}
        <div className={"border-r border-border " + (activeId ? "hidden md:block" : "block")}>
          {list}
        </div>
        <div className={(activeId ? "block" : "hidden md:block") + " h-full"}>
          {thread}
        </div>
      </div>
    </Section>
  );
}
