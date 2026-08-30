import { cn } from "@/lib/utils";

type MsolDiagramProps = {
  className?: string;
  size?: "default" | "large";
};

/**
 * Proprietary MSOL framework diagram — four interconnected levels
 * around a central core. Architectural linework for strategy presentations.
 */
export function MsolDiagram({ className, size = "default" }: MsolDiagramProps) {
  const cx = 260;
  const cy = 250;
  const node = 11; // half-size of node square
  const arm = 118; // distance from core to node center

  const nodes = [
    { id: "01", x: cx, y: cy - arm }, // N
    { id: "02", x: cx + arm, y: cy }, // E
    { id: "03", x: cx, y: cy + arm }, // S
    { id: "04", x: cx - arm, y: cy }, // W
  ] as const;

  const diamondR = arm + 42;
  // Equal clearance from diamond vertices to external labels
  const labelGap = 20;
  const topVertexY = cy - diamondR;
  const bottomVertexY = cy + diamondR;
  const leftVertexX = cx - diamondR;
  const rightVertexX = cx + diamondR;
  const labelTopTitleY = topVertexY - labelGap;
  const labelTopNumY = labelTopTitleY - 16;
  const labelBotNumY = bottomVertexY + labelGap;
  const labelBotTitleY = labelBotNumY + 16;
  const labelLeftX = leftVertexX - labelGap;
  const labelRightX = rightVertexX + labelGap;
  // Extra viewBox margin so side labels sit fully outside the diamond
  const viewPadX = 155;
  const viewPadY = 52;
  const viewX = leftVertexX - viewPadX;
  const viewY = topVertexY - viewPadY;
  const viewW = diamondR * 2 + viewPadX * 2;
  const viewH = diamondR * 2 + viewPadY * 2;

  return (
    <figure
      className={cn("relative w-full select-none", className)}
      aria-label="MSOL four-level interconnected framework: Organizational Transformation, Digital and HR Transformation, Cross-Cultural Professional Integration, and Strategic Partnership and B2B Excellence"
    >
      <svg
        viewBox={`${viewX} ${viewY} ${viewW} ${viewH}`}
        className={cn(
          "h-auto w-full",
          size === "large"
            ? "mx-auto max-h-[34rem] max-w-3xl lg:max-h-[38rem]"
            : "max-h-[28rem]",
        )}
        role="img"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>
          MSOL Methodology — four interconnected organizational levels
        </title>

        {/* Outer system boundary — diamond (primary) */}
        <polygon
          className="msol-draw"
          pathLength={1}
          points={`${cx},${cy - diamondR} ${cx + diamondR},${cy} ${cx},${cy + diamondR} ${cx - diamondR},${cy}`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.85"
          strokeOpacity="0.88"
        />

        {/* Inner integration ring (secondary) */}
        <circle
          className="msol-draw"
          pathLength={1}
          cx={cx}
          cy={cy}
          r={72}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.35"
          strokeOpacity="0.9"
        />

        {/* Radial connectors (primary) */}
        <g
          className="msol-draw"
          pathLength={1}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeOpacity="0.82"
        >
          {nodes.map((n) => (
            <line key={n.id} x1={cx} y1={cy} x2={n.x} y2={n.y} />
          ))}
        </g>

        {/* Circumferential connectors — integrated system (secondary) */}
        <g
          className="msol-draw"
          pathLength={1}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeOpacity="0.55"
        >
          <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[1].x} y2={nodes[1].y} />
          <line x1={nodes[1].x} y1={nodes[1].y} x2={nodes[2].x} y2={nodes[2].y} />
          <line x1={nodes[2].x} y1={nodes[2].y} x2={nodes[3].x} y2={nodes[3].y} />
          <line x1={nodes[3].x} y1={nodes[3].y} x2={nodes[0].x} y2={nodes[0].y} />
        </g>

        {/* Level nodes */}
        <g
          className="msol-fade"
          fill="var(--background-elevated)"
          stroke="var(--accent)"
          strokeWidth="1.85"
        >
          {nodes.map((n) => (
            <rect
              key={n.id}
              x={n.x - node}
              y={n.y - node}
              width={node * 2}
              height={node * 2}
            />
          ))}
        </g>

        {/* Node index marks */}
        <g
          className="msol-fade"
          fill="var(--accent)"
          fontFamily="var(--font-source-sans), ui-sans-serif, system-ui, sans-serif"
          fontSize="8"
          fontWeight="500"
          letterSpacing="0.08em"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {nodes.map((n) => (
            <text key={n.id} x={n.x} y={n.y}>
              {n.id}
            </text>
          ))}
        </g>

        {/* Central MSOL core */}
        <g className="msol-fade">
          <rect
            x={cx - 34}
            y={cy - 34}
            width={68}
            height={68}
            fill="var(--accent)"
          />
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill="var(--ink-foreground)"
            fontFamily="var(--font-newsreader), ui-serif, Georgia, serif"
            fontSize="15"
            letterSpacing="0.1em"
          >
            MSOL
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontFamily="var(--font-source-sans), ui-sans-serif, system-ui, sans-serif"
            fontSize="6.5"
            letterSpacing="0.18em"
          >
            CORE
          </text>
        </g>

        {/* Level labels — equal clearance outside diamond vertices */}
        <g
          className="msol-fade"
          fontFamily="var(--font-source-sans), ui-sans-serif, system-ui, sans-serif"
        >
          {/* 01 — top, centered above top vertex */}
          <text
            x={cx}
            y={labelTopNumY}
            textAnchor="middle"
            fill="var(--foreground-subtle)"
            fontSize="7"
            letterSpacing="0.16em"
          >
            01
          </text>
          <text
            x={cx}
            y={labelTopTitleY}
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="11"
          >
            Organizational Transformation
          </text>

          {/* 02 — right, left-aligned outside right vertex */}
          <text
            x={labelRightX}
            y={cy - 10}
            textAnchor="start"
            fill="var(--foreground-subtle)"
            fontSize="7"
            letterSpacing="0.16em"
          >
            02
          </text>
          <text
            x={labelRightX}
            y={cy + 6}
            textAnchor="start"
            fill="var(--foreground)"
            fontSize="11"
          >
            Digital &amp; HR
          </text>
          <text
            x={labelRightX}
            y={cy + 20}
            textAnchor="start"
            fill="var(--foreground)"
            fontSize="11"
          >
            Transformation
          </text>

          {/* 03 — bottom, centered below bottom vertex (same gap as top) */}
          <text
            x={cx}
            y={labelBotNumY}
            textAnchor="middle"
            fill="var(--foreground-subtle)"
            fontSize="7"
            letterSpacing="0.16em"
          >
            03
          </text>
          <text
            x={cx}
            y={labelBotTitleY}
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="11"
          >
            Cross-Cultural Professional Integration
          </text>

          {/* 04 — left, right-aligned outside left vertex */}
          <text
            x={labelLeftX}
            y={cy - 10}
            textAnchor="end"
            fill="var(--foreground-subtle)"
            fontSize="7"
            letterSpacing="0.16em"
          >
            04
          </text>
          <text
            x={labelLeftX}
            y={cy + 6}
            textAnchor="end"
            fill="var(--foreground)"
            fontSize="11"
          >
            Strategic Partnership
          </text>
          <text
            x={labelLeftX}
            y={cy + 20}
            textAnchor="end"
            fill="var(--foreground)"
            fontSize="11"
          >
            &amp; B2B Excellence
          </text>
        </g>
      </svg>
    </figure>
  );
}
