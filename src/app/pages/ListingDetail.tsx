import { Share2, MessageCircle, Phone, ShieldCheck, BadgeCheck, Calendar, CheckCircle2, FileText, AlertTriangle, Flag } from "lucide-react";
import { formatKm, formatPrice, type Listing } from "../data/listings";
import { useNav } from "../router";
import { Section } from "../components/common/Section";
import { Gallery } from "../components/listings/Gallery";
import { SpecGrid } from "../components/listings/SpecGrid";
import { SellerCard } from "../components/listings/SellerCard";
import { ListingGrid } from "../components/listings/ListingCard";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { SaveListingButton } from "../components/listings/SaveListingButton";
import { useMarketplace } from "../marketplace-state";
import { useState, type ReactNode } from "react";
import { BackButton } from "../components/common/BackButton";
import { categoryPath } from "../router";

export function ListingDetail({ id }: { id: string }) {
  const { navigate, isLoggedIn } = useNav();
  const { byId, similar, startConversationForListing } = useMarketplace();
  const [copied, setCopied] = useState(false);
  const [reportNoted, setReportNoted] = useState(false);
  const l = byId(id);
  if (!l) {
    return (
      <Section className="py-24">
        <h1>Listing not found</h1>
        <Button className="mt-6 rounded-full" onClick={() => navigate({ name: "home" })}>Back to home</Button>
      </Section>
    );
  }
  const gallery = l.gallery && l.gallery.length ? l.gallery : [l.image];
  const requireAuth = (next: () => void) => () => {
    if (!isLoggedIn) navigate({ name: "auth", mode: "login" });
    else next();
  };
  const openConversation = () => {
    const conversationId = startConversationForListing(l.id);
    navigate({ name: "messages", conversationId });
  };
  const shareListing = async () => {
    const url = `${window.location.origin}/listing/${l.id}`;
    if (navigator.share) {
      await navigator.share({ title: l.title, url });
      return;
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
  };

  return (
    <div className="pb-32 md:pb-16">
      <Section className="pt-8 md:pt-12">
        <BackButton fallback={categoryPath(l.category)} />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Gallery images={gallery} alt={l.title} />
          <div>
            <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
              {l.year ?? l.brand ?? ""}
            </div>
            <h1 className="mt-1" style={{ fontSize: "clamp(1.625rem, 7vw, 2rem)", letterSpacing: "-0.02em", fontWeight: 500, lineHeight: 1.15 }}>{l.title}</h1>
            {l.subtitle && <div className="mt-1 text-muted-foreground" style={{ fontSize: "1rem" }}>{l.subtitle}</div>}
            <div className="mt-6" style={{ fontSize: "1.75rem", letterSpacing: "-0.01em" }}>{formatPrice(l.price)}</div>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
              {l.location && <span>{l.location}</span>}
              {l.mileageKm && (<><span>-</span><span>{formatKm(l.mileageKm)}</span></>)}
              {l.condition && (<><span>-</span><span>{l.condition}</span></>)}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Button
                onClick={requireAuth(openConversation)}
                className="h-12 rounded-full bg-foreground text-background hover:bg-foreground/90"
              >
                Enquire
              </Button>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button
                  variant="outline"
                  onClick={requireAuth(openConversation)}
                  className="h-11 rounded-full border-border bg-background"
                >
                  <MessageCircle className="size-4" /> Start Chat
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-full border-border bg-background"
                >
                  <a href={`tel:${phoneHref(l.sellerPhone)}`}>
                    <Phone className="size-4" /> Call Seller
                  </a>
                </Button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <SaveListingButton listingId={l.id} showLabel />
                <Button
                  variant="ghost"
                  onClick={shareListing}
                  className="h-10 rounded-full px-3 text-muted-foreground hover:text-foreground"
                >
                  <Share2 className="size-4" /> {copied ? "Copied" : "Share"}
                </Button>
              </div>
            </div>

            <Separator className="my-8" />

            <ul className="space-y-3 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
              <li className="flex items-center gap-2"><BadgeCheck className="size-4 text-foreground" /> Verified seller</li>
              <li className="flex items-center gap-2"><Calendar className="size-4 text-foreground" /> {formatListedDate(l.listedAt)}</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-foreground" /> Buyer-seller enquiry only</li>
              {l.warranty && <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-foreground" /> Warranty available</li>}
            </ul>
          </div>
        </div>
      </Section>

      {l.specs && (
        <Section className="mt-16">
          <h2 className="mb-6" style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Specifications</h2>
          <SpecGrid specs={l.specs} />
        </Section>
      )}

      <Section className="mt-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="mb-4" style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Description</h2>
            <p className="text-muted-foreground" style={{ fontSize: "1rem", lineHeight: 1.65 }}>
              {l.description}
            </p>
          </div>
          <SellerCard seller={l.seller} />
        </div>
      </Section>

      <Section className="mt-16">
        <div className="grid gap-4 lg:grid-cols-3">
          <TrustPanel title="Seller disclosure">
            <TrustLine label="Seller type" value={l.sellerType === "dealer" ? "Dealer" : "Private seller"} />
            <TrustLine label="Condition" value={l.condition ?? "Ask seller"} />
            <TrustLine label="Location" value={l.location ?? l.seller.location} />
          </TrustPanel>

          <TrustPanel title="Documents">
            {documentSignals(l).map((item) => (
              <div key={item} className="flex items-start gap-2 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                <FileText className="mt-0.5 size-4 shrink-0 text-foreground" />
                <span>{item}</span>
              </div>
            ))}
          </TrustPanel>

          <TrustPanel title="Questions">
            <div className="space-y-2 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.55 }}>
              <p>Ask about records, viewing availability, ownership history, included items, and final handover terms.</p>
              <Button
                variant="outline"
                onClick={requireAuth(openConversation)}
                className="mt-3 h-10 w-full rounded-full border-border bg-background"
              >
                <MessageCircle className="size-4" />
                Ask seller
              </Button>
            </div>
          </TrustPanel>
        </div>
      </Section>

      <Section className="mt-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/35 p-5 text-muted-foreground md:flex-row md:items-center md:justify-between" style={{ fontSize: "0.875rem" }}>
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-foreground" />
            <p>
              321Sold does not inspect, broker, escrow, verify condition, or handle payment in this phase. Buyers and sellers are responsible for due diligence and transaction terms.
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => setReportNoted(true)}
            className="h-10 shrink-0 rounded-full text-muted-foreground hover:text-foreground"
          >
            <Flag className="size-4" />
            {reportNoted ? "Report noted" : "Report listing"}
          </Button>
        </div>
      </Section>

      <Section className="mt-20">
        <h2 className="mb-6" style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Similar listings</h2>
        <ListingGrid items={similar(l)} />
      </Section>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-xl md:hidden">
        <div className="flex gap-2">
          <Button
            asChild
            variant="outline"
            className="h-12 flex-1 rounded-full border-border bg-background"
          >
            <a href={`tel:${phoneHref(l.sellerPhone)}`}>Call</a>
          </Button>
          <Button
            onClick={requireAuth(openConversation)}
            className="h-12 flex-[1.4] rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            Enquire
          </Button>
        </div>
      </div>
    </div>
  );
}

function TrustPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-4 sm:p-5">
      <h2 className="mb-4" style={{ fontSize: "1rem", letterSpacing: "-0.01em" }}>{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function TrustLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-4" style={{ fontSize: "0.875rem" }}>
      <span>{label}</span>
      <span className="text-foreground sm:text-right">{value}</span>
    </div>
  );
}

function documentSignals(listing: Listing) {
  if (listing.category === "cars") {
    return [
      "Service records requested through seller",
      listing.warranty ? "Warranty detail available from seller" : "Warranty status should be confirmed",
      "VIN or chassis details kept private until enquiry",
    ];
  }
  if (listing.category === "parts") {
    return [
      listing.fitsVehicle ? `Fitment: ${listing.fitsVehicle}` : "Fitment should be confirmed",
      listing.fulfillment === "shipping-pickup" ? "Shipping or pickup available" : "Fulfillment to confirm with seller",
      listing.material ? `Material: ${listing.material}` : "Material details available from seller",
    ];
  }
  if (listing.category === "watches") {
    return [
      listing.reference ? `Reference: ${listing.reference}` : "Reference should be confirmed",
      listing.fullSet ? "Full set represented by seller" : "Box and papers to confirm",
      "Serial and authenticity checks remain buyer-seller due diligence",
    ];
  }
  return [
    listing.provenance ? `Provenance: ${listing.provenance}` : "Provenance should be confirmed",
    listing.material ? `Material: ${listing.material}` : "Material and condition details from seller",
    "Shipping or pickup terms set directly with seller",
  ];
}

function formatListedDate(value?: string) {
  if (!value) return "Listed recently";
  return `Listed ${new Intl.DateTimeFormat("en-AE", { month: "short", day: "numeric" }).format(new Date(value))}`;
}

function phoneHref(value?: string) {
  return value?.replace(/[^\d+]/g, "") || "";
}
