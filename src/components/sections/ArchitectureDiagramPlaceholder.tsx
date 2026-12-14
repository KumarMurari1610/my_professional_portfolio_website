const layers = [
  "Channels and consumers",
  "API and integration layer",
  "Orchestration and services",
  "Data and core systems",
];

const BOX_X = 40;
const BOX_WIDTH = 560;
const BOX_HEIGHT = 44;
const GAP = 24;
const TOP = 16;

export interface ArchitectureDiagramPlaceholderProps {
  /** Case study title, used in the accessible label. */
  title: string;
}

/**
 * Generic, clearly labelled illustrative diagram. It contains no client or
 * implementation detail and renders as inline SVG, so no image file is needed.
 * Replace with an anonymized diagram once one is approved for publishing.
 */
export function ArchitectureDiagramPlaceholder({ title }: ArchitectureDiagramPlaceholderProps) {
  const height = TOP * 2 + layers.length * BOX_HEIGHT + (layers.length - 1) * GAP;

  return (
    <figure className="rounded-xl border border-dashed border-border bg-bg-surface p-4 sm:p-6">
      <svg
        viewBox={`0 0 640 ${height}`}
        role="img"
        aria-label={`Illustrative layered architecture placeholder for ${title}`}
        className="h-auto w-full"
      >
        {layers.map((label, index) => {
          const y = TOP + index * (BOX_HEIGHT + GAP);
          const arrowTop = y + BOX_HEIGHT;
          return (
            <g key={label}>
              <rect
                x={BOX_X}
                y={y}
                width={BOX_WIDTH}
                height={BOX_HEIGHT}
                rx={8}
                strokeDasharray="6 4"
                className="fill-bg-elevated stroke-border"
              />
              <text
                x={320}
                y={y + BOX_HEIGHT / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={15}
                className="fill-text-muted"
              >
                {label}
              </text>
              {index < layers.length - 1 && (
                <path
                  d={`M320 ${arrowTop + 2} V${arrowTop + GAP - 4} M314 ${arrowTop + GAP - 10} L320 ${arrowTop + GAP - 3} L326 ${arrowTop + GAP - 10}`}
                  fill="none"
                  strokeWidth={1.5}
                  className="stroke-accent"
                />
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-4 text-sm text-text-muted">
        <strong className="font-semibold text-text">Illustrative placeholder only.</strong> This
        generic layered view does not depict any real client system. Replace it with an anonymized
        architecture diagram once one is approved for publishing.
      </figcaption>
    </figure>
  );
}
