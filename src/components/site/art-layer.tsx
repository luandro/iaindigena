import { useEffect, useRef, type CSSProperties } from "react";
import type { ArtSlot } from "@/config/art";
import { useI18n } from "@/content/i18n";
import { withBase } from "@/lib/base-url";

const imageUrl = (value: string) =>
  value.startsWith("<svg") ? `data:image/svg+xml,${encodeURIComponent(value)}` : withBase(value);
export function ArtLayer({ slot, className = "" }: { slot: ArtSlot; className?: string }) {
  const { lang } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !slot.depth || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const parent = el.parentElement?.getBoundingClientRect();
        if (parent)
          el.style.setProperty(
            "--drift",
            `${Math.max(-90, Math.min(90, -parent.top * (slot.depth ?? 0) * 0.18))}px`,
          );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [slot.depth]);
  const alt = slot.alt?.[lang] ?? slot.alt?.["pt"];
  const style: CSSProperties = {
    ...slot.position,
    opacity: slot.opacity,
    zIndex: slot.layer,
    mixBlendMode: slot.blend,
    transform: `translateY(var(--drift, 0px)) rotate(${slot.rotate ?? 0}deg)`,
  };
  if (slot.kind === "pattern") {
    const url = `url("${imageUrl(slot.tile)}")`;
    Object.assign(
      style,
      slot.tint === false
        ? { backgroundImage: url, backgroundSize: `${slot.size}px` }
        : {
            backgroundColor: "currentColor",
            maskImage: url,
            maskSize: `${slot.size}px`,
            maskRepeat: "repeat",
          },
    );
  }
  if (slot.kind === "texture")
    Object.assign(style, {
      backgroundImage: `url("${imageUrl(slot.src)}")`,
      backgroundSize: `${slot.size ?? 240}px`,
    });
  return (
    <div
      ref={ref}
      className={`art-layer tone-${slot.tone ?? "ink"} ${slot.hideOnMobile ? "art-desktop" : ""} ${className}`}
      style={style}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      {slot.kind === "svg" &&
        (slot.svg.startsWith("<svg") ? (
          <div className="svg-art" dangerouslySetInnerHTML={{ __html: slot.svg }} />
        ) : (
          <img src={withBase(slot.svg)} alt="" />
        ))}
      {slot.kind === "photo" && (
        <img src={withBase(slot.src)} width={slot.width} height={slot.height} alt="" />
      )}
      {slot.kind === "video" && <CutoutVideo slot={slot} />}
    </div>
  );
}
function CutoutVideo({ slot }: { slot: Extract<ArtSlot, { kind: "video" }> }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (media.matches) ref.current?.pause();
      else void ref.current?.play().catch(() => {});
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      poster={slot.poster ? withBase(slot.poster) : undefined}
      style={{ mixBlendMode: slot.blendMethod === "alpha" ? "normal" : slot.blendMethod }}
    >
      {slot.sources.hevcAlpha && (
        <source src={withBase(slot.sources.hevcAlpha)} type='video/mp4; codecs="hvc1"' />
      )}
      {slot.sources.webmAlpha && (
        <source src={withBase(slot.sources.webmAlpha)} type="video/webm" />
      )}
      {slot.sources.mp4 && <source src={withBase(slot.sources.mp4)} type="video/mp4" />}
    </video>
  );
}
export function ArtScene({ slots, className = "" }: { slots: ArtSlot[]; className?: string }) {
  return (
    <div className={`art-scene ${className}`}>
      {slots.map((slot, i) => (
        <ArtLayer key={i} slot={slot} />
      ))}
    </div>
  );
}
