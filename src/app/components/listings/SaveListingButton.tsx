import { Heart } from "lucide-react";
import { useSavedListings } from "../../saved-listings";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";

type SaveListingButtonProps = {
  listingId: string;
  showLabel?: boolean;
  className?: string;
};

export function SaveListingButton({
  listingId,
  showLabel = false,
  className,
}: SaveListingButtonProps) {
  const { isSaved, toggleSaved } = useSavedListings();
  const saved = isSaved(listingId);

  return (
    <Button
      type="button"
      variant="ghost"
      size={showLabel ? "default" : "icon"}
      aria-label={saved ? "Remove from saved listings" : "Save listing"}
      aria-pressed={saved}
      onClick={() => toggleSaved(listingId)}
      className={cn(
        showLabel
          ? "h-10 rounded-full px-3 text-muted-foreground hover:text-foreground"
          : "size-10 rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur hover:bg-background",
        className,
      )}
    >
      <Heart className={cn("size-4", saved && "fill-current")} />
      {showLabel ? (saved ? "Saved" : "Save") : null}
    </Button>
  );
}
