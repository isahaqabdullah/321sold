import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted sm:aspect-[16/10] sm:rounded-3xl">
        <ImageWithFallback src={images[active]} alt={alt} className="size-full object-cover" />
      </div>
      {images.length > 1 && (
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
