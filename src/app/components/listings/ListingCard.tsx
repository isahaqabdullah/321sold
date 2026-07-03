import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Listing, formatKm, formatPrice } from "../../data/listings";
import { Badge } from "../ui/badge";
import { ShieldCheck, FileCheck } from "lucide-react";
import { Link } from "react-router";
import { SaveListingButton } from "./SaveListingButton";
import { useRef, useState } from "react";

export function ListingCard({ listing }: { listing: Listing }) {
  const images = listing.gallery?.length ? listing.gallery : [listing.image];
  const [activeImage, setActiveImage] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const hasMultipleImages = images.length > 1;
  const showPreviousImage = () => setActiveImage((current) => (current === 0 ? images.length - 1 : current - 1));
  const showNextImage = () => setActiveImage((current) => (current + 1) % images.length);
  const handleImagePointerDown = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!hasMultipleImages) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };
  const handleImagePointerUp = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!swipeStart.current || !hasMultipleImages) return;

    const deltaX = event.clientX - swipeStart.current.x;
    const deltaY = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

    event.preventDefault();
    suppressClick.current = true;
    if (deltaX > 0) showPreviousImage();
    else showNextImage();
  };
  const handleImageClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    suppressClick.current = false;
  };

  return (
    <article className="group flex flex-col text-left">
      <div className="relative">
        <Link
          to={`/listing/${listing.id}`}
          aria-label={`View ${listing.title}`}
          className="block aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-2xl bg-muted"
          onPointerDown={handleImagePointerDown}
          onPointerUp={handleImagePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          onClick={handleImageClick}
        >
          <ImageWithFallback
            src={images[activeImage]}
            alt={listing.title}
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <SaveListingButton listingId={listing.id} className="absolute right-3 top-3 z-10" />
        <div className="absolute left-3 top-3 z-10 flex max-w-[calc(100%-4.5rem)] flex-wrap gap-2">
          {listing.warranty && (
            <Badge className="gap-1 rounded-full border-0 bg-background/90 text-foreground backdrop-blur">
              <ShieldCheck className="size-3" /> Warranty
            </Badge>
          )}
          {listing.fullSet && (
            <Badge className="gap-1 rounded-full border-0 bg-background/90 text-foreground backdrop-blur">
              <FileCheck className="size-3" /> Full Set
            </Badge>
          )}
        </div>
      </div>
      <Link to={`/listing/${listing.id}`} className="block">
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate" style={{ fontSize: "0.9375rem" }}>{listing.title}</div>
            {listing.subtitle && (
              <div className="mt-0.5 truncate text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                {listing.subtitle}
              </div>
            )}
          </div>
          <div className="shrink-0 text-right" style={{ fontSize: "0.9375rem" }}>{formatPrice(listing.price)}</div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
          {listing.year && <span>{listing.year}</span>}
          {listing.mileageKm && (<><span>-</span><span>{formatKm(listing.mileageKm)}</span></>)}
          {listing.transmission && (<><span>·</span><span>{listing.transmission}</span></>)}
          {listing.condition && <span>{listing.condition}</span>}
          {listing.fits && (<><span>-</span><span>Fits {listing.fits}</span></>)}
          {listing.location && (<><span>-</span><span>{listing.location}</span></>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
          {listing.sellerType && <span>{listing.sellerType === "dealer" ? "Dealer" : "Private"}</span>}
          {listing.listedAt && <span>{formatListedDate(listing.listedAt)}</span>}
        </div>
      </Link>
    </article>
  );
}

export function ListingGrid({ items }: { items: Listing[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-10 xl:grid-cols-3">
      {items.map((l) => <ListingCard key={l.id} listing={l} />)}
    </div>
  );
}

function formatListedDate(value: string) {
  return `Listed ${new Intl.DateTimeFormat("en-AE", { month: "short", day: "numeric" }).format(new Date(value))}`;
}
