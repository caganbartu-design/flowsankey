import React, { useMemo, useRef, useState } from 'react';
import { Translations } from '../i18n/translations';
import {
  ComputedLink,
  ComputedNode,
  ComputedSankeyLayout,
  SankeyKpiChip,
  ThemeMode,
} from '../types/flowsankey';
import { formatPercent, safePercent, truncateLabel } from '../utils/format';

export const SVG_FONT_FAMILY =
  "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

export function getSvgCanvasBackground(theme: ThemeMode): string {
  return theme === 'dark' ? '#0b1120' : '#ffffff';
}

interface SankeyChartProps {
  layout: ComputedSankeyLayout;
  title: string;
  subtitle?: string;
  kpiChips: SankeyKpiChip[];
  theme: ThemeMode;
  svgRef: React.RefObject<SVGSVGElement | null>;
  formatValue: (value: number, totalBase: number) => string;
  totalBaseValue: number;
  privacyMode?: boolean;
  emptyMessage?: string;
  t: Translations;
}

type HoverTarget =
  | { kind: 'node'; node: ComputedNode }
  | { kind: 'link'; link: ComputedLink };

interface TooltipState {
  x: number;
  y: number;
  title: string;
  valueText: string;
  shareText: string;
  color: string;
}

export const SankeyChart: React.FC<SankeyChartProps> = ({
  layout,
  title,
  subtitle,
  kpiChips,
  theme,
  svgRef,
  formatValue,
  totalBaseValue,
  privacyMode = false,
  emptyMessage,
  t,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverTarget, setHoverTarget] = useState<HoverTarget | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const isDark = theme === 'dark';

  const palette = useMemo(
    () => ({
      canvasBg: getSvgCanvasBackground(theme),
      titleText: isDark ? '#f8fafc' : '#0f172a',
      subtitleText: isDark ? '#94a3b8' : '#64748b',
      divider: isDark ? '#1e293b' : '#e2e8f0',
      chipBg: isDark ? '#111c33' : '#f8fafc',
      chipBorder: isDark ? '#1e293b' : '#e2e8f0',
      chipLabel: isDark ? '#94a3b8' : '#64748b',
      chipValue: isDark ? '#f1f5f9' : '#0f172a',
      nodeLabel: isDark ? '#f1f5f9' : '#0f172a',
      nodeSub: isDark ? '#94a3b8' : '#475569',
      nodeStroke: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)',
      pillBg: isDark ? '#0f172a' : '#ffffff',
      pillBorder: isDark ? '#334155' : '#e2e8f0',
      watermark: isDark ? '#475569' : '#94a3b8',
      privacyBg: isDark ? '#1e1b4b' : '#eef2ff',
      privacyBorder: isDark ? '#4338ca' : '#c7d2fe',
      privacyText: isDark ? '#a5b4fc' : '#4338ca',
    }),
    [isDark, theme]
  );

  // Compute connected upstream + downstream node and link IDs for hover path highlight
  const highlighted = useMemo(() => {
    if (!hoverTarget) return null;
    const nodeIds = new Set<string>();
    const linkIds = new Set<string>();

    const outMap = new Map<string, ComputedLink[]>();
    const inMap = new Map<string, ComputedLink[]>();
    for (const l of layout.links) {
      const out = outMap.get(l.sourceId) ?? [];
      out.push(l);
      outMap.set(l.sourceId, out);

      const inc = inMap.get(l.targetId) ?? [];
      inc.push(l);
      inMap.set(l.targetId, inc);
    }

    const walkUpstream = (startId: string) => {
      const stack = [startId];
      const visited = new Set<string>([startId]);
      while (stack.length > 0) {
        const curr = stack.pop()!;
        nodeIds.add(curr);
        for (const l of inMap.get(curr) ?? []) {
          linkIds.add(l.id);
          if (!visited.has(l.sourceId)) {
            visited.add(l.sourceId);
            stack.push(l.sourceId);
          }
        }
      }
    };

    const walkDownstream = (startId: string) => {
      const stack = [startId];
      const visited = new Set<string>([startId]);
      while (stack.length > 0) {
        const curr = stack.pop()!;
        nodeIds.add(curr);
        for (const l of outMap.get(curr) ?? []) {
          linkIds.add(l.id);
          if (!visited.has(l.targetId)) {
            visited.add(l.targetId);
            stack.push(l.targetId);
          }
        }
      }
    };

    if (hoverTarget.kind === 'node') {
      walkUpstream(hoverTarget.node.id);
      walkDownstream(hoverTarget.node.id);
    } else {
      linkIds.add(hoverTarget.link.id);
      walkUpstream(hoverTarget.link.sourceId);
      walkDownstream(hoverTarget.link.targetId);
    }

    return { nodeIds, linkIds };
  }, [hoverTarget, layout.links]);

  const nodeLabelMap = useMemo(() => {
    const map = new Map<string, ComputedNode>();
    for (const n of layout.nodes) map.set(n.id, n);
    return map;
  }, [layout.nodes]);

  const updateTooltipPos = (clientX: number, clientY: number, data: Omit<TooltipState, 'x' | 'y'>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltip({
      x: clientX - rect.left,
      y: clientY - rect.top,
      ...data,
    });
  };

  const handleNodeHover = (e: React.MouseEvent, node: ComputedNode) => {
    setHoverTarget({ kind: 'node', node });
    const pct = safePercent(node.value, totalBaseValue);
    updateTooltipPos(e.clientX, e.clientY, {
      title: node.label,
      valueText: formatValue(node.value, totalBaseValue),
      shareText: t.chart.shareOfTotal(formatPercent(pct)),
      color: node.color,
    });
  };

  const handleLinkHover = (e: React.MouseEvent, link: ComputedLink) => {
    setHoverTarget({ kind: 'link', link });
    const src = nodeLabelMap.get(link.sourceId)?.label ?? link.sourceId;
    const tgt = nodeLabelMap.get(link.targetId)?.label ?? link.targetId;
    const pct = safePercent(link.value, totalBaseValue);
    updateTooltipPos(e.clientX, e.clientY, {
      title: `${src} → ${tgt}`,
      valueText: formatValue(link.value, totalBaseValue),
      shareText: t.chart.shareOfTotal(formatPercent(pct)),
      color: link.targetColor,
    });
  };

  const clearHover = () => {
    setHoverTarget(null);
    setTooltip(null);
  };

  // Layout KPI chips across the top of the SVG
  const chipCount = kpiChips.length;
  const chipStartX = 28;
  const chipGap = 12;
  const chipTotalWidth = layout.width - chipStartX * 2;
  const chipWidth = chipCount > 0 ? (chipTotalWidth - chipGap * (chipCount - 1)) / chipCount : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0b1120]"
      onMouseLeave={clearHover}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={title || 'FlowSankey Diagram'}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          fontFamily: SVG_FONT_FAMILY,
          userSelect: 'none',
        }}
      >
        {/* Solid theme background for both screen and 2x Canvas PNG export */}
        <rect
          x={0}
          y={0}
          width={layout.width}
          height={layout.height}
          fill={palette.canvasBg}
        />

        {/* Embedded Header: Title, Subtitle, Optional Privacy Badge */}
        <text
          x={28}
          y={34}
          fill={palette.titleText}
          fontFamily={SVG_FONT_FAMILY}
          fontSize={18}
          fontWeight={700}
          textAnchor="start"
        >
          {truncateLabel(title || t.chart.defaultTitle, 58)}
        </text>

        {subtitle ? (
          <text
            x={28}
            y={53}
            fill={palette.subtitleText}
            fontFamily={SVG_FONT_FAMILY}
            fontSize={12}
            fontWeight={500}
            textAnchor="start"
          >
            {truncateLabel(subtitle, 72)}
          </text>
        ) : null}

        {privacyMode ? (
          (() => {
            const badgeWidth = Math.max(150, t.chart.privacyBadge.length * 6.8 + 26);
            const badgeX = layout.width - 28 - badgeWidth;
            return (
              <g>
                <rect
                  x={badgeX}
                  y={18}
                  width={badgeWidth}
                  height={24}
                  rx={12}
                  fill={palette.privacyBg}
                  stroke={palette.privacyBorder}
                  strokeWidth={1}
                />
                <text
                  x={badgeX + badgeWidth / 2}
                  y={34}
                  fill={palette.privacyText}
                  fontFamily={SVG_FONT_FAMILY}
                  fontSize={11}
                  fontWeight={600}
                  textAnchor="middle"
                >
                  {t.chart.privacyBadge}
                </text>
              </g>
            );
          })()
        ) : null}

        {/* Embedded KPI Summary Strip inside SVG so PNG exports include key metrics */}
        {kpiChips.map((chip, idx) => {
          const cx = chipStartX + idx * (chipWidth + chipGap);
          const cy = 64;
          return (
            <g key={`${chip.label}-${idx}`}>
              <rect
                x={cx}
                y={cy}
                width={chipWidth}
                height={36}
                rx={8}
                fill={palette.chipBg}
                stroke={palette.chipBorder}
                strokeWidth={1}
              />
              <text
                x={cx + 12}
                y={cy + 22}
                fill={palette.chipLabel}
                fontFamily={SVG_FONT_FAMILY}
                fontSize={11}
                fontWeight={500}
                textAnchor="start"
              >
                {chip.label}
              </text>
              <text
                x={cx + chipWidth - 12}
                y={cy + 23}
                fill={chip.accent || palette.chipValue}
                fontFamily={SVG_FONT_FAMILY}
                fontSize={13}
                fontWeight={700}
                textAnchor="end"
              >
                {chip.value}
              </text>
            </g>
          );
        })}

        {/* Subtle divider line */}
        <line
          x1={28}
          y1={layout.headerHeight - 6}
          x2={layout.width - 28}
          y2={layout.headerHeight - 6}
          stroke={palette.divider}
          strokeWidth={1}
        />

        {/* Per-link linear gradients */}
        <defs>
          {layout.links.map((link) => (
            <linearGradient
              key={`grad-${link.id}`}
              id={`grad-${link.id}`}
              gradientUnits="userSpaceOnUse"
              x1={link.sourceX}
              y1={0}
              x2={link.targetX}
              y2={0}
            >
              <stop offset="0%" stopColor={link.sourceColor} stopOpacity={isDark ? 0.55 : 0.45} />
              <stop offset="100%" stopColor={link.targetColor} stopOpacity={isDark ? 0.55 : 0.45} />
            </linearGradient>
          ))}
        </defs>

        {layout.nodes.length === 0 ? (
          <text
            x={layout.width / 2}
            y={layout.headerHeight + layout.plotHeight / 2}
            fill={palette.subtitleText}
            fontFamily={SVG_FONT_FAMILY}
            fontSize={14}
            fontWeight={500}
            textAnchor="middle"
          >
            {emptyMessage || t.chart.emptyBudget}
          </text>
        ) : (
          <>
            {/* Flow Ribbons */}
            <g>
              {layout.links.map((link) => {
                const isDimmed = highlighted !== null && !highlighted.linkIds.has(link.id);
                const isActive = highlighted !== null && highlighted.linkIds.has(link.id);
                const opacity = isDimmed ? 0.14 : isActive ? 0.92 : 0.72;

                return (
                  <path
                    key={link.id}
                    d={link.path}
                    fill={`url(#grad-${link.id})`}
                    opacity={opacity}
                    style={{ cursor: 'pointer', transition: 'opacity 140ms ease' }}
                    onMouseEnter={(e) => handleLinkHover(e, link)}
                    onMouseMove={(e) => handleLinkHover(e, link)}
                    onMouseLeave={clearHover}
                  />
                );
              })}
            </g>

            {/* Nodes */}
            <g>
              {layout.nodes.map((node) => {
                const isDimmed = highlighted !== null && !highlighted.nodeIds.has(node.id);
                const opacity = isDimmed ? 0.28 : 1;

                return (
                  <g
                    key={node.id}
                    opacity={opacity}
                    style={{ cursor: 'pointer', transition: 'opacity 140ms ease' }}
                    onMouseEnter={(e) => handleNodeHover(e, node)}
                    onMouseMove={(e) => handleNodeHover(e, node)}
                    onMouseLeave={clearHover}
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx={3}
                      fill={node.color}
                      stroke={palette.nodeStroke}
                      strokeWidth={1}
                    />
                  </g>
                );
              })}
            </g>

            {/* Non-overlapping Labels Layer (always above ribbons) */}
            <g style={{ pointerEvents: 'none' }}>
              {layout.nodes.map((node) => {
                const isDimmed = highlighted !== null && !highlighted.nodeIds.has(node.id);
                const opacity = isDimmed ? 0.35 : 1;
                const centerY = node.y + node.height / 2;
                const labelStr = truncateLabel(node.label, 22);
                const valStr = formatValue(node.value, totalBaseValue);
                const pct = safePercent(node.value, totalBaseValue);

                const isFirstCol = node.column === 0;
                const isLastCol = node.column === layout.columnCount - 1 && layout.columnCount > 1;

                if (isFirstCol) {
                  const textX = node.x - 10;
                  return (
                    <g key={`lbl-${node.id}`} opacity={opacity}>
                      <text
                        x={textX}
                        y={centerY - 3}
                        fill={palette.nodeLabel}
                        fontFamily={SVG_FONT_FAMILY}
                        fontSize={12}
                        fontWeight={600}
                        textAnchor="end"
                      >
                        {labelStr}
                      </text>
                      <text
                        x={textX}
                        y={centerY + 12}
                        fill={palette.nodeSub}
                        fontFamily={SVG_FONT_FAMILY}
                        fontSize={11}
                        fontWeight={500}
                        textAnchor="end"
                      >
                        {privacyMode ? valStr : `${valStr} (${formatPercent(pct)})`}
                      </text>
                    </g>
                  );
                }

                if (isLastCol) {
                  const textX = node.x + node.width + 10;
                  return (
                    <g key={`lbl-${node.id}`} opacity={opacity}>
                      <text
                        x={textX}
                        y={centerY - 3}
                        fill={palette.nodeLabel}
                        fontFamily={SVG_FONT_FAMILY}
                        fontSize={12}
                        fontWeight={600}
                        textAnchor="start"
                      >
                        {labelStr}
                      </text>
                      <text
                        x={textX}
                        y={centerY + 12}
                        fill={palette.nodeSub}
                        fontFamily={SVG_FONT_FAMILY}
                        fontSize={11}
                        fontWeight={500}
                        textAnchor="start"
                      >
                        {privacyMode ? valStr : `${valStr} (${formatPercent(pct)})`}
                      </text>
                    </g>
                  );
                }

                // Intermediate columns: crisp pill backdrop so text stays 100% legible over ribbons
                const pillX = node.x + node.width + 8;
                const denseCols = layout.columnCount >= 5;
                const midLabel = truncateLabel(node.label, denseCols ? 18 : 22);
                const displaySub = privacyMode ? valStr : `${valStr} · ${formatPercent(pct)}`;
                const maxChars = Math.max(midLabel.length, displaySub.length);
                const maxPillW = denseCols ? 136 : 168;
                const pillWidth = Math.max(78, Math.min(maxPillW, maxChars * 6.5 + 18));
                const pillHeight = 32;
                const pillY = centerY - pillHeight / 2;

                return (
                  <g key={`lbl-${node.id}`} opacity={opacity}>
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillWidth}
                      height={pillHeight}
                      rx={6}
                      fill={palette.pillBg}
                      fillOpacity={0.94}
                      stroke={palette.pillBorder}
                      strokeWidth={1}
                    />
                    <text
                      x={pillX + 9}
                      y={centerY - 2}
                      fill={palette.nodeLabel}
                      fontFamily={SVG_FONT_FAMILY}
                      fontSize={denseCols ? 11 : 11.5}
                      fontWeight={600}
                      textAnchor="start"
                    >
                      {midLabel}
                    </text>
                    <text
                      x={pillX + 9}
                      y={centerY + 11}
                      fill={palette.nodeSub}
                      fontFamily={SVG_FONT_FAMILY}
                      fontSize={denseCols ? 10 : 10.5}
                      fontWeight={500}
                      textAnchor="start"
                    >
                      {displaySub}
                    </text>
                  </g>
                );
              })}
            </g>
          </>
        )}

        {/* Subtle bottom-right watermark */}
        <text
          x={layout.width - 24}
          y={layout.height - 16}
          fill={palette.watermark}
          fontFamily={SVG_FONT_FAMILY}
          fontSize={11}
          fontWeight={500}
          textAnchor="end"
        >
          Made with FlowSankey.app
        </text>
      </svg>

      {/* Interactive HTML Hover Tooltip (never included in exported SVG/PNG) */}
      {tooltip ? (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95"
          style={{
            left: Math.min(Math.max(tooltip.x, 90), (containerRef.current?.clientWidth || 600) - 90),
            top: Math.max(tooltip.y - 12, 46),
          }}
        >
          <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: tooltip.color }}
            />
            <span className="max-w-[240px] truncate">{tooltip.title}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-2 tabular-nums text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">{tooltip.valueText}</span>
            <span className="text-slate-400">•</span>
            <span>{tooltip.shareText}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
