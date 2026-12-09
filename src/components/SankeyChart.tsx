import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Table2 } from 'lucide-react';
import { Translations } from '../i18n/translations';
import {
  ComputedLink,
  ComputedNode,
  ComputedSankeyLayout,
  LanguageCode,
  SankeyKpiChip,
  ThemeMode,
} from '../types/flowsankey';
import { formatPercent, safePercent, truncateLabel } from '../utils/format';

export const SVG_FONT_FAMILY =
  "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI Variable Display', 'Segoe UI', system-ui, sans-serif";

export const SVG_MONO_FONT_FAMILY =
  "'JetBrains Mono', 'SF Mono', 'Cascadia Mono', 'Fira Code', ui-monospace, monospace";

export function getSvgCanvasBackground(theme: ThemeMode): string {
  return theme === 'dark' ? '#0B101B' : '#FFFFFF';
}

const NARROW_CHARS = new Set([
  'i', 'l', 'I', '1', '.', ',', ':', ';', '|', "'", ' ', '!', '·', 'f', 't', 'r', 'j', '(', ')',
]);

const WIDE_CHARS = new Set([
  'W', 'M', 'm', 'w', '@', '%', '₺', '€', '£', 'Ü', 'Ö', 'Ğ', 'Ş', 'Ç', 'Ä', 'ß', '—', '→', '…',
]);

function estimateSvgTextWidth(
  text: string,
  fontSize: number,
  isBold = false,
  isMono = false
): number {
  if (!text) return 0;
  if (isMono) {
    let monoUnits = 0;
    for (const ch of text) {
      if (ch === ' ') monoUnits += 0.56;
      else if (WIDE_CHARS.has(ch)) monoUnits += 0.68;
      else monoUnits += 0.62;
    }
    return monoUnits * fontSize * (isBold ? 1.04 : 1);
  }

  let units = 0;
  for (const ch of text) {
    if (NARROW_CHARS.has(ch)) {
      units += 0.36;
    } else if (WIDE_CHARS.has(ch)) {
      units += 0.86;
    } else if (ch >= '0' && ch <= '9') {
      units += 0.6;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.7;
    } else if (ch.toUpperCase() === ch && ch.toLowerCase() !== ch) {
      units += 0.72;
    } else {
      units += 0.56;
    }
  }
  return units * fontSize * (isBold ? 1.05 : 1);
}

function fitTextToWidth(
  text: string,
  maxWidth: number,
  fontSize: number,
  isBold = false,
  isMono = false,
  fallback = ''
): string {
  const base = text.trim() || fallback;
  if (!base) return '';
  if (estimateSvgTextWidth(base, fontSize, isBold, isMono) <= maxWidth) {
    return base;
  }

  let maxLen = base.length - 1;
  while (maxLen > 3) {
    const candidate = truncateLabel(base, maxLen, fallback);
    if (estimateSvgTextWidth(candidate, fontSize, isBold, isMono) <= maxWidth) {
      return candidate;
    }
    maxLen -= 1;
  }
  return truncateLabel(base, 4, fallback);
}

interface SankeyChartProps {
  layout: ComputedSankeyLayout;
  title: string;
  subtitle?: string;
  kpiChips: SankeyKpiChip[];
  theme: ThemeMode;
  language?: LanguageCode;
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
  language = 'en',
  svgRef,
  formatValue,
  totalBaseValue,
  privacyMode = false,
  emptyMessage,
  t,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverTarget, setHoverTarget] = useState<HoverTarget | null>(null);
  const [pinnedNodeId, setPinnedNodeId] = useState<string | null>(null);
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [isTableOpen, setIsTableOpen] = useState(false);

  const isDark = theme === 'dark';

  const nodeLabelMap = useMemo(() => {
    const map = new Map<string, ComputedNode>();
    for (const n of layout.nodes) map.set(n.id, n);
    return map;
  }, [layout.nodes]);

  const pinnedNode = pinnedNodeId ? nodeLabelMap.get(pinnedNodeId) ?? null : null;
  const resolvedHoverTarget = useMemo<HoverTarget | null>(() => {
    if (!hoverTarget) return null;
    if (hoverTarget.kind === 'node') {
      const fresh = nodeLabelMap.get(hoverTarget.node.id);
      return fresh ? { kind: 'node', node: fresh } : null;
    }
    const freshLink = layout.links.find((l) => l.id === hoverTarget.link.id);
    return freshLink ? { kind: 'link', link: freshLink } : null;
  }, [hoverTarget, layout.links, nodeLabelMap]);

  const activeTarget: HoverTarget | null =
    resolvedHoverTarget ?? (pinnedNode ? { kind: 'node', node: pinnedNode } : null);

  useEffect(() => {
    if (pinnedNodeId && !nodeLabelMap.has(pinnedNodeId)) {
      setPinnedNodeId(null);
      setHoverTarget(null);
      setTooltip(null);
    }
  }, [pinnedNodeId, nodeLabelMap]);

  const palette = useMemo(
    () => ({
      canvasBg: getSvgCanvasBackground(theme),
      titleText: isDark ? '#F1F5F9' : '#0B1220',
      subtitleText: isDark ? '#94A3B8' : '#475467',
      divider: isDark ? '#1D2638' : '#E3E7EE',
      chipBg: isDark ? '#141B29' : '#F6F7F9',
      chipBorder: isDark ? '#1D2638' : '#E3E7EE',
      chipLabel: isDark ? '#94A3B8' : '#475467',
      chipValue: isDark ? '#F1F5F9' : '#0B1220',
      nodeLabel: isDark ? '#F1F5F9' : '#0B1220',
      nodeSub: isDark ? '#94A3B8' : '#475467',
      nodeStroke: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(11,18,32,0.12)',
      pillBg: isDark ? '#0D121C' : '#FFFFFF',
      pillBorder: isDark ? '#2C3952' : '#CBD2DF',
      watermark: isDark ? '#64748B' : '#667085',
      privacyBg: isDark ? '#132A2E' : '#F0FDFA',
      privacyBorder: isDark ? '#115E59' : '#99F6E4',
      privacyText: isDark ? '#5EEAD4' : '#0F766E',
    }),
    [isDark, theme]
  );

  // Compute connected upstream + downstream node and link IDs for hover/focus path highlight
  const highlighted = useMemo(() => {
    if (!activeTarget) return null;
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

    if (activeTarget.kind === 'node') {
      walkUpstream(activeTarget.node.id);
      walkDownstream(activeTarget.node.id);
    } else {
      linkIds.add(activeTarget.link.id);
      walkUpstream(activeTarget.link.sourceId);
      walkDownstream(activeTarget.link.targetId);
    }

    return { nodeIds, linkIds };
  }, [activeTarget, layout.links]);

  const updateTooltipPos = (
    clientX: number,
    clientY: number,
    data: Omit<TooltipState, 'x' | 'y'>
  ) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltip({
      x: clientX - rect.left,
      y: clientY - rect.top,
      ...data,
    });
  };

  const positionTooltipAtNode = (node: ComputedNode) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!containerRect || !svgRect || layout.width <= 0 || layout.height <= 0) return;

    const scaleX = svgRect.width / layout.width;
    const scaleY = svgRect.height / layout.height;
    const x = svgRect.left - containerRect.left + (node.x + node.width / 2) * scaleX;
    const y = svgRect.top - containerRect.top + node.y * scaleY;
    const pct = safePercent(node.value, totalBaseValue);

    setTooltip({
      x,
      y,
      title: node.label,
      valueText: formatValue(node.value, totalBaseValue),
      shareText: t.chart.shareOfTotal(formatPercent(pct, 1, language)),
      color: node.color,
    });
  };

  const handleNodeHover = (e: React.MouseEvent, node: ComputedNode) => {
    setHoverTarget({ kind: 'node', node });
    const pct = safePercent(node.value, totalBaseValue);
    updateTooltipPos(e.clientX, e.clientY, {
      title: node.label,
      valueText: formatValue(node.value, totalBaseValue),
      shareText: t.chart.shareOfTotal(formatPercent(pct, 1, language)),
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
      shareText: t.chart.shareOfTotal(formatPercent(pct, 1, language)),
      color: link.targetColor,
    });
  };

  const toggleNodePin = (node: ComputedNode) => {
    const isSame = pinnedNodeId === node.id;
    if (isSame) {
      setPinnedNodeId(null);
      setHoverTarget(null);
      setTooltip(null);
    } else {
      setPinnedNodeId(node.id);
      positionTooltipAtNode(node);
    }
  };

  const clearHover = () => {
    setHoverTarget(null);
    if (pinnedNode) {
      positionTooltipAtNode(pinnedNode);
    } else {
      setTooltip(null);
    }
  };

  const clearAllSelection = () => {
    setHoverTarget(null);
    setPinnedNodeId(null);
    setFocusedNodeId(null);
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
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] shadow-2xs"
      onMouseLeave={clearHover}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        role="group"
        aria-label={title || t.chart.defaultTitle}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as Element).getAttribute('data-sankey-bg') === 'true') {
            clearAllSelection();
          }
        }}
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
          data-sankey-bg="true"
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
          {truncateLabel(title, 58, t.chart.defaultTitle)}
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
            {truncateLabel(subtitle, 72, '')}
          </text>
        ) : null}

        {privacyMode ? (
          (() => {
            const badgeWidth = Math.max(
              146,
              Math.ceil(estimateSvgTextWidth(t.chart.privacyBadge, 11, true, false) + 26)
            );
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
          const valueWidth = estimateSvgTextWidth(chip.value, 13, true, true);
          const maxLabelWidth = Math.max(64, chipWidth - 24 - valueWidth - 10);
          const fittedChipLabel = fitTextToWidth(chip.label, maxLabelWidth, 11, false, false, '');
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
                {fittedChipLabel}
              </text>
              <text
                x={cx + chipWidth - 12}
                y={cy + 23}
                fill={chip.accent || palette.chipValue}
                fontFamily={SVG_MONO_FONT_FAMILY}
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
              <stop offset="0%" stopColor={link.sourceColor} stopOpacity={isDark ? 0.56 : 0.46} />
              <stop offset="100%" stopColor={link.targetColor} stopOpacity={isDark ? 0.56 : 0.46} />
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
                    data-sankey-role="link"
                    data-default-opacity="0.72"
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
                const isPinned = pinnedNode?.id === node.id;
                const isFocused = focusedNodeId === node.id;
                const opacity = isDimmed ? 0.28 : 1;
                const valText = formatValue(node.value, totalBaseValue);
                const pctText = formatPercent(safePercent(node.value, totalBaseValue), 1, language);

                return (
                  <g
                    key={node.id}
                    data-sankey-role="node"
                    data-default-opacity="1"
                    tabIndex={0}
                    role="button"
                    aria-pressed={isPinned}
                    aria-label={`${node.label}: ${valText} (${pctText})`}
                    opacity={opacity}
                    style={{ cursor: 'pointer', transition: 'opacity 140ms ease', outline: 'none' }}
                    onMouseEnter={(e) => handleNodeHover(e, node)}
                    onMouseMove={(e) => handleNodeHover(e, node)}
                    onMouseLeave={clearHover}
                    onFocus={() => {
                      setFocusedNodeId(node.id);
                      setHoverTarget({ kind: 'node', node });
                      positionTooltipAtNode(node);
                    }}
                    onBlur={() => {
                      setFocusedNodeId((prev) => (prev === node.id ? null : prev));
                      clearHover();
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleNodePin(node);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleNodePin(node);
                      } else if (e.key === 'Escape') {
                        e.preventDefault();
                        clearAllSelection();
                      }
                    }}
                  >
                    {isFocused ? (
                      <rect
                        data-sankey-focus-ring="true"
                        x={node.x - 3}
                        y={node.y - 3}
                        width={node.width + 6}
                        height={node.height + 6}
                        rx={5}
                        fill="none"
                        stroke={palette.titleText}
                        strokeWidth={2}
                      />
                    ) : null}
                    <rect
                      data-default-stroke={palette.nodeStroke}
                      data-default-stroke-width="1"
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx={3}
                      fill={node.color}
                      stroke={isPinned ? palette.titleText : palette.nodeStroke}
                      strokeWidth={isPinned ? 1.5 : 1}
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
                const labelStr = truncateLabel(node.label, 22, t.chart.defaultTitle);
                const valStr = formatValue(node.value, totalBaseValue);
                const pct = safePercent(node.value, totalBaseValue);
                const pctStr = formatPercent(pct, 1, language);

                const isFirstCol = node.column === 0;
                const isLastCol = node.column === layout.columnCount - 1 && layout.columnCount > 1;

                if (isFirstCol) {
                  const textX = node.x - 10;
                  return (
                    <g
                      key={`lbl-${node.id}`}
                      data-sankey-role="label"
                      data-default-opacity="1"
                      opacity={opacity}
                    >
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
                        fontFamily={SVG_MONO_FONT_FAMILY}
                        fontSize={10.5}
                        fontWeight={500}
                        textAnchor="end"
                      >
                        {privacyMode ? valStr : `${valStr} (${pctStr})`}
                      </text>
                    </g>
                  );
                }

                if (isLastCol) {
                  const textX = node.x + node.width + 10;
                  return (
                    <g
                      key={`lbl-${node.id}`}
                      data-sankey-role="label"
                      data-default-opacity="1"
                      opacity={opacity}
                    >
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
                        fontFamily={SVG_MONO_FONT_FAMILY}
                        fontSize={10.5}
                        fontWeight={500}
                        textAnchor="start"
                      >
                        {privacyMode ? valStr : `${valStr} (${pctStr})`}
                      </text>
                    </g>
                  );
                }

                // Intermediate columns: dynamically sized pill backdrop synchronized with text width
                const pillX = node.x + node.width + 8;
                const denseCols = layout.columnCount >= 5;
                const maxPillWidth = denseCols ? 154 : 186;
                const pillPadX = 11;
                const innerMaxWidth = maxPillWidth - pillPadX * 2;
                const labelFontSize = denseCols ? 11 : 11.5;
                const subFontSize = denseCols ? 9.5 : 10;

                const midLabel = fitTextToWidth(
                  node.label,
                  innerMaxWidth,
                  labelFontSize,
                  true,
                  false,
                  t.chart.defaultTitle
                );
                const rawSub = privacyMode ? valStr : `${valStr} · ${pctStr}`;
                const displaySub = fitTextToWidth(
                  rawSub,
                  innerMaxWidth,
                  subFontSize,
                  false,
                  true,
                  ''
                );

                const labelW = estimateSvgTextWidth(midLabel, labelFontSize, true, false);
                const subW = estimateSvgTextWidth(displaySub, subFontSize, false, true);
                const pillWidth = Math.max(
                  82,
                  Math.min(maxPillWidth, Math.ceil(Math.max(labelW, subW) + pillPadX * 2))
                );
                const pillHeight = 34;
                const pillY = centerY - pillHeight / 2;

                return (
                  <g
                    key={`lbl-${node.id}`}
                    data-sankey-role="label"
                    data-default-opacity="1"
                    opacity={opacity}
                  >
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillWidth}
                      height={pillHeight}
                      rx={6}
                      fill={palette.pillBg}
                      fillOpacity={0.96}
                      stroke={palette.pillBorder}
                      strokeWidth={1}
                    />
                    <text
                      x={pillX + pillPadX}
                      y={centerY - 2}
                      fill={palette.nodeLabel}
                      fontFamily={SVG_FONT_FAMILY}
                      fontSize={labelFontSize}
                      fontWeight={600}
                      textAnchor="start"
                    >
                      {midLabel}
                    </text>
                    <text
                      x={pillX + pillPadX}
                      y={centerY + 11.5}
                      fill={palette.nodeSub}
                      fontFamily={SVG_MONO_FONT_FAMILY}
                      fontSize={subFontSize}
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

      {/* Chart Footer Bar: Keyboard Hint & Accessible Table Summary Toggle (never exported in PNG) */}
      {layout.links.length > 0 ? (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--surface-panel)]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] text-[var(--ink-muted)]">
            <span>{t.chart.keyboardHint}</span>
            <button
              type="button"
              aria-expanded={isTableOpen}
              aria-controls="sankey-data-summary"
              onClick={() => setIsTableOpen((prev) => !prev)}
              className="press-scale inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <Table2 className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
              <span>{isTableOpen ? t.chart.dataSummaryHide : t.chart.dataSummaryToggle}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                  isTableOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {isTableOpen ? (
            <div
              id="sankey-data-summary"
              className="max-h-64 overflow-auto border-t border-[var(--border-subtle)] thin-scrollbar"
            >
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-[var(--surface-subtle)] text-[11px] font-semibold text-[var(--ink-secondary)]">
                  <tr>
                    <th className="px-4 py-2 font-medium">{t.chart.tableSource}</th>
                    <th className="px-4 py-2 font-medium">{t.chart.tableTarget}</th>
                    <th className="px-4 py-2 text-right font-medium">{t.chart.tableValue}</th>
                    <th className="px-4 py-2 text-right font-medium">{t.chart.tableShare}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--ink-primary)]">
                  {layout.links.map((link) => {
                    const src = nodeLabelMap.get(link.sourceId);
                    const tgt = nodeLabelMap.get(link.targetId);
                    const pct = safePercent(link.value, totalBaseValue);
                    return (
                      <tr
                        key={`row-${link.id}`}
                        className="hover:bg-[var(--surface-subtle)]/70"
                      >
                        <td className="px-4 py-1.5">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: link.sourceColor }}
                            />
                            <span className="truncate">{src?.label ?? link.sourceId}</span>
                          </span>
                        </td>
                        <td className="px-4 py-1.5">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: link.targetColor }}
                            />
                            <span className="truncate">{tgt?.label ?? link.targetId}</span>
                          </span>
                        </td>
                        <td className="font-data px-4 py-1.5 text-right font-medium">
                          {formatValue(link.value, totalBaseValue)}
                        </td>
                        <td className="font-data px-4 py-1.5 text-right text-[var(--ink-secondary)]">
                          {formatPercent(pct, 1, language)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Interactive HTML Hover/Focus Tooltip (never included in exported SVG/PNG) */}
      {tooltip ? (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface-panel)]/95 px-3 py-2 text-xs shadow-lg backdrop-blur-sm"
          style={{
            left: Math.min(
              Math.max(tooltip.x, 96),
              (containerRef.current?.clientWidth || 600) - 96
            ),
            top: Math.max(tooltip.y - 12, 48),
          }}
        >
          <div className="flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: tooltip.color }}
            />
            <span className="max-w-[240px] truncate">{tooltip.title}</span>
          </div>
          <div className="font-data mt-0.5 flex items-center gap-2 text-[var(--ink-secondary)]">
            <span className="font-semibold text-[var(--ink-primary)]">{tooltip.valueText}</span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span>{tooltip.shareText}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};
