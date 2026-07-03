import { useNav } from "../router";
import { Section } from "../components/common/Section";
import { PageHeader } from "../components/common/PageHeader";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { formatPrice } from "../data/listings";
import { useMarketplace } from "../marketplace-state";
import { StatsGrid } from "../components/common/StatsGrid";
import { useState } from "react";

const statusStyles: Record<string, string> = {
  Active: "bg-foreground text-background",
  Draft: "bg-muted text-foreground",
  Sold: "bg-background text-muted-foreground border border-border",
  Expired: "bg-background text-muted-foreground border border-border",
  Removed: "bg-destructive text-destructive-foreground",
};

export function Dashboard() {
  const { navigate } = useNav();
  const { dashboardStats, sellerListings, updateListingStatus, startConversationForListing } = useMarketplace();
  const [notice, setNotice] = useState("");
  const rows = sellerListings();
  const openEnquiries = (listingId: string) => {
    const conversationId = startConversationForListing(listingId);
    navigate({ name: "messages", conversationId });
  };

  return (
    <div className="pb-16">
      <PageHeader
        showBack
        eyebrow="Seller"
        title="Dashboard"
        description="Manage listings, enquiries, and buyer interest."
        action={
          <Button onClick={() => navigate({ name: "sell" })} className="rounded-full bg-foreground text-background hover:bg-foreground/90">
            New listing
          </Button>
        }
      />

      <Section className="mt-10">
        <StatsGrid items={dashboardStats} />
      </Section>

      {notice ? (
        <Section className="mt-6">
          <div className="rounded-2xl border border-border bg-muted/40 px-5 py-4 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
            {notice}
          </div>
        </Section>
      ) : null}

      <Section className="mt-12">
        <h2 className="mb-5" style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Your listings</h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-background">
          {rows.map((r, i) => {
            const renderActions = () => (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setNotice(`Edit mode opened for ${r.title}. Edits reuse the create-listing form in this demo session.`)}
                  className="rounded-full text-muted-foreground hover:text-foreground"
                  style={{ fontSize: "0.8125rem" }}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    updateListingStatus(r.id, r.status === "Sold" ? "Active" : "Sold");
                    setNotice(`${r.title} marked ${r.status === "Sold" ? "active" : "sold"} in this demo session.`);
                  }}
                  className="rounded-full text-muted-foreground hover:text-foreground"
                  style={{ fontSize: "0.8125rem" }}
                >
                  {r.status === "Sold" ? "Mark active" : "Mark sold"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => openEnquiries(r.id)}
                  className="rounded-full text-muted-foreground hover:text-foreground"
                  style={{ fontSize: "0.8125rem" }}
                >
                  Enquiries
                </Button>
              </>
            );
            return (
              <div
                key={r.id}
                className={
                  "p-4 " + (i !== rows.length - 1 ? "border-b border-border" : "")
                }
              >
                <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                  <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <ImageWithFallback src={r.image} alt={r.title} className="size-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-2 sm:truncate" style={{ fontSize: "0.9375rem" }}>{r.title}</div>
                    <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>{formatPrice(r.price)}</div>
                  </div>
                  <Badge className={"shrink-0 rounded-full px-2.5 " + statusStyles[r.status ?? "Active"]}>{r.status}</Badge>
                  <div className="hidden gap-2 md:flex">{renderActions()}</div>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-3 md:hidden">{renderActions()}</div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
