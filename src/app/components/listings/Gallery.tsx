import { useRef, useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const startPoint = useRef<{ x: number; y: number } | null>(null);
  const hasMultipleImages = images.length > 1;
  const showPrevious = () => setActive((current) => (current === 0 ? images.length - 1 : current - 1));
  const showNext = () => setActive((current) => (current + 1) % images.length);
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultipleImages) return;
    startPoint.current = { x: event.clientX, y: event.clientY };
  };
  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!startPoint.current || !hasMultipleImages) return;

    const deltaX = event.clientX - startPoint.current.x;
    const deltaY = event.clientY - startPoint.current.y;
    startPoint.current = null;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    if (deltaX > 0) showPrevious();
    else showNext();
  };

  return (
    <div>
      <div
        className="aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-2xl bg-muted sm:aspect-[16/10] sm:rounded-3xl"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          startPoint.current = null;
        }}
      >
        <ImageWithFallback src={images[active]} alt={alt} className="size-full object-cover" />
      </div>
      {hasMultipleImages && (
        <div className="mt-3 flex gap-3 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={
                "h-16 w-24 shrink-0 overflow-hidden rounded-xl border transition sm:h-20 sm:w-28 " +
                (i === active ? "border-foreground" : "border-border opacity-70 hover:opacity-100")
              }
            >
              <ImageWithFallback src={src} alt={alt + " thumb " + (i + 1)} className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
