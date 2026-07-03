import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { BadgeCheck, MapPin } from "lucide-react";
import { Listing } from "../../data/listings";

export function SellerCard({ seller }: { seller: Listing["seller"] }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <div className="text-muted-foreground" style={{ fontSize: "0.75rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        Seller
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Avatar className="size-12">
          <AvatarImage src={seller.avatar} />
          <AvatarFallback>{seller.name[0]}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5" style={{ fontSize: "0.9375rem" }}>
            <span className="truncate">{seller.name}</span>
            {seller.verified && <BadgeCheck className="size-4 text-foreground" />}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            <MapPin className="size-3" />
            {seller.location}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
        <span>Member since {seller.joined}</span>
        <span>★ {seller.rating.toFixed(1)}</span>
      </div>
      <div className="mt-2 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
        {seller.responseTime}
      </div>
    </div>
  );
}
