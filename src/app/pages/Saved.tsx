import { Heart } from "lucide-react";
import { Section } from "../components/common/Section";
import { PageHeader } from "../components/common/PageHeader";
import { ListingGrid } from "../components/listings/ListingCard";
import { EmptyState } from "../components/common/EmptyState";
import { Button } from "../components/ui/button";
import { useNav } from "../router";
import { useSavedListings } from "../saved-listings";
import { useMarketplace } from "../marketplace-state";

export function Saved() {
  const { navigate } = useNav();
  const { savedIds, clearSaved } = useSavedListings();
  const { byId } = useMarketplace();
  const items = savedIds.map((id) => byId(id)).filter(Boolean);
  const empty = items.length === 0;
  return (
    <div className="pb-16">
      <PageHeader
        showBack
        title="Saved"
        description="The listings you are keeping an eye on."
        action={
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
            onClick={clearSaved}
            disabled={empty}
            style={{ fontSize: "0.8125rem" }}
          >
            Clear all
          </Button>
        }
      />
      <Section className="mt-10">
        {empty ? (
          <EmptyState
            icon={<Heart className="size-5 text-muted-foreground" />}
            title="Saved listings will appear here."
            description="Tap the heart on any listing to keep it close."
            action={
              <Button onClick={() => navigate({ name: "home" })} className="rounded-full bg-foreground text-background hover:bg-foreground/90">
                Browse listings
              </Button>
            }
          />
        ) : (
          <ListingGrid items={items} />
        )}
      </Section>
    </div>
  );
}
