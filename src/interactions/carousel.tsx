import useEmblaCarousel from "embla-carousel-react";
import { useState, useEffect, type ReactNode } from "react";
import { Button } from "../index.js";
export function Gallery({
  slides,
  label,
  loop = true,
  onSelect,
  startIndex = 0,
}: {
  slides: ReactNode[];
  label: string;
  loop?: boolean;
  onSelect?: (index: number) => void;
  startIndex?: number;
}) {
  const [ref, api] = useEmblaCarousel({
      loop,
      startIndex,
      breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
    }),
    [index, set] = useState(0);
  useEffect(() => {
    if (!api) return;
    const select = () => {
      set(api.selectedScrollSnap());
      onSelect?.(api.selectedScrollSnap());
    };
    set(api.selectedScrollSnap());
    api.on("select", select).on("reInit", select);
    return () => {
      api.off("select", select).off("reInit", select);
    };
  }, [api, onSelect]);
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="dk-x"
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "ArrowRight") api?.scrollNext();
        if (e.key === "ArrowLeft") api?.scrollPrev();
      }}
    >
      <div ref={ref} style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", touchAction: "pan-y pinch-zoom" }}>
          {slides.map((slide, i) => (
            <div
              key={i}
              style={{ flex: "0 0 100%", minWidth: 0 }}
              ref={(el) => {
                if (el) el.inert = i !== index;
              }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      <div className="dk-row">
        <Button
          disabled={!api?.canScrollPrev()}
          onClick={() => api?.scrollPrev()}
        >
          上一张
        </Button>
        <output>
          {slides.length ? index + 1 : 0} / {slides.length}
        </output>
        <Button
          disabled={!api?.canScrollNext()}
          onClick={() => api?.scrollNext()}
        >
          下一张
        </Button>
      </div>
    </div>
  );
}
