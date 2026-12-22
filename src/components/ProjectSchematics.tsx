interface ProjectSchematicProps {
  projectId: string;
}

/**
 * Bespoke monochrome architectural mini-diagrams for each featured project.
 * Pure SVG + CSS stroke-dashoffset motion (GPU-light, zero deps, dark-mode adaptive).
 */
export function ProjectSchematic({ projectId }: ProjectSchematicProps) {
  if (projectId === 'realtime-task-manager') {
    return (
      <div
        className="surface-dots relative flex h-full min-h-[210px] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas/85 p-5"
        aria-hidden="true"
      >
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md border border-line bg-surface/90 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          WS SYNC · JWT RBAC
        </div>

        <svg
          viewBox="0 0 320 170"
          className="h-auto w-full max-w-[330px] text-ink"
          fill="none"
        >
          {/* Connection lines */}
          <path
            d="M72 48 L160 85 M72 126 L160 85 M248 85 L160 85"
            className="schematic-flow stroke-line-strong"
            strokeWidth="1.4"
          />

          {/* Client Node A */}
          <g transform="translate(22 28)">
            <rect
              width="76"
              height="40"
              rx="9"
              className="fill-surface stroke-line-strong transition-colors duration-300 group-hover:stroke-ink-secondary"
              strokeWidth="1.2"
            />
            <circle cx="14" cy="14" r="3" className="fill-ink-muted" />
            <rect x="23" y="11" width="38" height="6" rx="3" className="fill-muted" />
            <rect x="11" y="25" width="52" height="5" rx="2.5" className="fill-line" />
          </g>

          {/* Client Node B */}
          <g transform="translate(22 106)">
            <rect
              width="76"
              height="40"
              rx="9"
              className="fill-surface stroke-line-strong transition-colors duration-300 group-hover:stroke-ink-secondary"
              strokeWidth="1.2"
            />
            <circle cx="14" cy="14" r="3" className="fill-ink-muted" />
            <rect x="23" y="11" width="30" height="6" rx="3" className="fill-muted" />
            <rect x="11" y="25" width="46" height="5" rx="2.5" className="fill-line" />
          </g>

          {/* Central WebSocket Hub */}
          <g transform="translate(122 52)">
            <circle cx="38" cy="33" r="34" className="fill-muted/50 schematic-pulse" />
            <rect
              x="4"
              y="6"
              width="68"
              height="54"
              rx="12"
              className="fill-surface stroke-ink transition-colors duration-300 group-hover:stroke-accent"
              strokeWidth="1.5"
            />
            <circle cx="38" cy="24" r="3.5" className="fill-accent" />
            <text
              x="38"
              y="42"
              textAnchor="middle"
              className="fill-ink font-mono text-[9.5px] font-medium"
            >
              WS HUB
            </text>
            <text
              x="38"
              y="52"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[7px]"
            >
              EVENT BUS
            </text>
          </g>

          {/* MongoDB Store */}
          <g transform="translate(226 58)">
            <rect
              width="72"
              height="54"
              rx="10"
              className="fill-surface stroke-line-strong"
              strokeWidth="1.2"
            />
            <ellipse cx="36" cy="18" rx="16" ry="5" className="fill-muted stroke-ink-muted" strokeWidth="1" />
            <path d="M20 18 v16 c0 2.8 7.2 5 16 5 s16-2.2 16-5 v-16" className="stroke-ink-muted" strokeWidth="1" />
            <text
              x="36"
              y="49"
              textAnchor="middle"
              className="fill-ink-muted font-mono text-[7.5px]"
            >
              MongoDB
            </text>
          </g>
        </svg>

        <div className="absolute right-3 bottom-3 font-mono text-[10px] text-ink-muted">
          0ms manual refresh
        </div>
      </div>
    );
  }

  if (projectId === 'aws-face-attendance') {
    return (
      <div
        className="surface-dots relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas/85 p-4"
        aria-hidden="true"
      >
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md border border-line bg-surface/90 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          SERVERLESS · FREE TIER
        </div>

        <svg viewBox="0 0 320 116" className="mt-3 h-auto w-full max-w-[300px]" fill="none">
          {/* Flow connectors */}
          <path
            d="M68 58 H252"
            className="schematic-flow stroke-line-strong"
            strokeWidth="1.35"
          />

          {[
            { x: 10, label: 'S3', sub: 'Upload', active: false },
            { x: 88, label: 'Lambda', sub: 'Rekog.', active: true },
            { x: 168, label: 'Dynamo', sub: 'Records', active: false },
            { x: 246, label: 'SNS', sub: 'Alerts', active: false },
          ].map((node) => (
            <g key={node.label} transform={`translate(${node.x} 31)`}>
              <rect
                width="64"
                height="54"
                rx="10"
                className={
                  node.active
                    ? 'fill-surface stroke-ink transition-colors duration-300 group-hover:stroke-accent'
                    : 'fill-surface stroke-line-strong transition-colors duration-300 group-hover:stroke-ink-secondary'
                }
                strokeWidth={node.active ? '1.5' : '1.15'}
              />
              {node.active ? (
                <circle cx="32" cy="14" r="3" className="fill-accent schematic-pulse" />
              ) : (
                <circle cx="32" cy="14" r="2.5" className="fill-ink-muted/60" />
              )}
              <text
                x="32"
                y="32"
                textAnchor="middle"
                className="fill-ink font-mono text-[9.5px] font-medium"
              >
                {node.label}
              </text>
              <text
                x="32"
                y="43"
                textAnchor="middle"
                className="fill-ink-muted font-mono text-[7.5px]"
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>

        <div className="absolute right-3 bottom-2.5 font-mono text-[9.5px] text-ink-muted">
          IAM · CloudWatch Cron
        </div>
      </div>
    );
  }

  // Multi-Document RAG System
  return (
    <div
      className="surface-dots relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-canvas/85 p-4"
      aria-hidden="true"
    >
      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md border border-line bg-surface/90 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        RAG · 60+ PDF PAGES
      </div>

      <svg viewBox="0 0 320 116" className="mt-3 h-auto w-full max-w-[300px]" fill="none">
        <path
          d="M78 58 H238"
          className="schematic-flow stroke-line-strong"
          strokeWidth="1.35"
        />

        {/* Stacked PDFs */}
        <g transform="translate(14 28)">
          <rect x="8" y="0" width="46" height="54" rx="7" className="fill-muted stroke-line-strong" strokeWidth="1" />
          <rect x="4" y="4" width="46" height="54" rx="7" className="fill-surface stroke-line-strong" strokeWidth="1.15" />
          <rect x="12" y="16" width="30" height="4" rx="2" className="fill-ink-muted/45" />
          <rect x="12" y="25" width="24" height="4" rx="2" className="fill-line-strong" />
          <rect x="12" y="34" width="28" height="4" rx="2" className="fill-line-strong" />
          <text x="27" y="51" textAnchor="middle" className="fill-ink-muted font-mono text-[7.5px]">
            PDFs
          </text>
        </g>

        {/* Vector Matrix / FAISS */}
        <g transform="translate(116 26)">
          <rect
            width="86"
            height="64"
            rx="11"
            className="fill-surface stroke-ink transition-colors duration-300 group-hover:stroke-accent"
            strokeWidth="1.5"
          />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const hot = (row === 1 && col === 2) || (row === 2 && col === 3);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={19 + col * 12}
                  cy={16 + row * 9}
                  r={hot ? 2.8 : 1.9}
                  className={hot ? 'fill-accent schematic-pulse' : 'fill-ink-muted/40'}
                />
              );
            })
          )}
          <text
            x="43"
            y="57"
            textAnchor="middle"
            className="fill-ink font-mono text-[8px] font-medium"
          >
            FAISS / Chroma
          </text>
        </g>

        {/* Grounded LLM Response */}
        <g transform="translate(232 30)">
          <rect
            width="74"
            height="56"
            rx="10"
            className="fill-surface stroke-line-strong transition-colors duration-300 group-hover:stroke-ink-secondary"
            strokeWidth="1.2"
          />
          <rect x="12" y="14" width="50" height="5" rx="2.5" className="fill-ink-secondary/65" />
          <rect x="12" y="24" width="38" height="5" rx="2.5" className="fill-line-strong" />
          <text x="37" y="45" textAnchor="middle" className="fill-ink font-mono text-[8.5px] font-medium">
            LLM Answer
          </text>
        </g>
      </svg>

      <div className="absolute right-3 bottom-2.5 font-mono text-[9.5px] text-ink-muted">
        LangChain · HuggingFace
      </div>
    </div>
  );
}
