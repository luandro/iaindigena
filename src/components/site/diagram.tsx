import { useEffect, useRef, useState } from "react";
import { ArtLayer } from "./art-layer";
import { art } from "@/config/art";
import { cardTones, diagramIcons } from "@/config/diagrams";
import { useI18n } from "@/content/i18n";
import type { DiagramId } from "@/content/types";
export function Diagram({ id }: { id: DiagramId }) {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const diagram = t.diagrams[id];
  return (
    <figure ref={ref} className={`diagram ${visible ? "assembled" : ""}`}>
      <div className="diagram-cards">
        {diagram.cards.map((card, i) => {
          const iconId = diagramIcons[id][i];
          const icon = iconId ? art.icons[iconId] : undefined;
          return (
            <div className={`diagram-card tone-${cardTones[i] ?? "teal"}`} key={i}>
              <div className="diagram-icon">
                {icon && <ArtLayer slot={icon} className="icon-layer" />}
              </div>
              <h3>{card.title}</h3>
              <p>{card.subtitle}</p>
            </div>
          );
        })}
      </div>
      <svg
        className="diagram-connectors"
        viewBox="0 0 600 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M100 0V24Q100 32 108 32H492Q500 32 500 24V0M300 0V64" />
      </svg>
      <div className="diagram-result">{diagram.pill}</div>
      <figcaption>{t.diagramCaption}</figcaption>
    </figure>
  );
}
