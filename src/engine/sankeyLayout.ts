import {
  ComputedLink,
  ComputedNode,
  ComputedSankeyLayout,
  SankeyLinkInput,
  SankeyNodeInput,
} from '../types/flowsankey';

export interface LayoutOptions {
  width?: number;
  basePlotHeight?: number;
  headerHeight?: number;
  footerHeight?: number;
  marginLeft?: number;
  marginRight?: number;
  nodeWidth?: number;
  minNodeHeight?: number;
  minSlotHeight?: number;
  nodeGap?: number;
}

const DEFAULTS: Required<LayoutOptions> = {
  width: 1080,
  basePlotHeight: 410,
  headerHeight: 114,
  footerHeight: 44,
  marginLeft: 192,
  marginRight: 232,
  nodeWidth: 14,
  minNodeHeight: 8,
  minSlotHeight: 32,
  nodeGap: 12,
};

export function computeSankeyLayout(
  rawNodes: SankeyNodeInput[],
  rawLinks: SankeyLinkInput[],
  options?: LayoutOptions
): ComputedSankeyLayout {
  const cfg = { ...DEFAULTS, ...options };

  const activeNodes = rawNodes.filter((n) => Number.isFinite(n.value) && n.value > 0);
  if (activeNodes.length === 0) {
    return {
      width: cfg.width,
      height: cfg.headerHeight + cfg.basePlotHeight + cfg.footerHeight,
      headerHeight: cfg.headerHeight,
      footerHeight: cfg.footerHeight,
      plotTop: cfg.headerHeight,
      plotHeight: cfg.basePlotHeight,
      columnCount: 0,
      nodes: [],
      links: [],
    };
  }

  const nodeIds = new Set(activeNodes.map((n) => n.id));
  const activeLinks = rawLinks.filter(
    (l) =>
      Number.isFinite(l.value) &&
      l.value > 0 &&
      l.sourceId !== l.targetId &&
      nodeIds.has(l.sourceId) &&
      nodeIds.has(l.targetId)
  );

  // Remap populated columns to contiguous indices 0..columnCount-1
  const distinctCols = Array.from(new Set(activeNodes.map((n) => n.column))).sort((a, b) => a - b);
  const colIndexMap = new Map<number, number>();
  distinctCols.forEach((col, idx) => colIndexMap.set(col, idx));
  const columnCount = distinctCols.length;

  // Give 5+ column funnels extra horizontal breathing room so intermediate pills and outer labels never crowd
  const effectiveWidth = options?.width ?? (columnCount >= 5 ? 1240 : cfg.width);
  const effectiveMarginLeft = options?.marginLeft ?? (columnCount >= 5 ? 176 : cfg.marginLeft);
  const effectiveMarginRight = options?.marginRight ?? (columnCount >= 5 ? 176 : cfg.marginRight);

  const nodesByCol: SankeyNodeInput[][] = Array.from({ length: columnCount }, () => []);
  for (const node of activeNodes) {
    const mappedCol = colIndexMap.get(node.column) ?? 0;
    nodesByCol[mappedCol].push({ ...node, column: mappedCol });
  }

  const colTotals = nodesByCol.map((colNodes) =>
    colNodes.reduce((sum, n) => sum + n.value, 0)
  );
  const maxColTotal = Math.max(1e-6, ...colTotals);
  const pxPerUnit = cfg.basePlotHeight / maxColTotal;

  // Compute each column's required height using slot heights so labels never collide
  interface TempNode {
    input: SankeyNodeInput;
    barHeight: number;
    slotHeight: number;
  }

  const columnBlocks: TempNode[][] = nodesByCol.map((colNodes) =>
    colNodes.map((node) => {
      const barHeight = Math.max(cfg.minNodeHeight, node.value * pxPerUnit);
      const slotHeight = Math.max(barHeight, cfg.minSlotHeight);
      return { input: node, barHeight, slotHeight };
    })
  );

  const columnHeights = columnBlocks.map((col) => {
    if (col.length === 0) return 0;
    const slotsSum = col.reduce((s, n) => s + n.slotHeight, 0);
    return slotsSum + (col.length - 1) * cfg.nodeGap;
  });

  const plotHeight = Math.max(cfg.basePlotHeight, ...columnHeights);
  const totalHeight = cfg.headerHeight + plotHeight + cfg.footerHeight;
  const usableWidth = Math.max(
    1,
    effectiveWidth - effectiveMarginLeft - effectiveMarginRight - cfg.nodeWidth
  );

  const computedNodes: ComputedNode[] = [];
  const nodeMap = new Map<string, ComputedNode>();

  for (let colIdx = 0; colIdx < columnCount; colIdx++) {
    const colItems = columnBlocks[colIdx];
    const colHeight = columnHeights[colIdx];
    const x =
      columnCount === 1
        ? effectiveMarginLeft + usableWidth / 2
        : effectiveMarginLeft + (colIdx / (columnCount - 1)) * usableWidth;

    let cursorY = cfg.headerHeight + (plotHeight - colHeight) / 2;

    for (const item of colItems) {
      const slotY = cursorY;
      const y = slotY + (item.slotHeight - item.barHeight) / 2;
      const computed: ComputedNode = {
        ...item.input,
        x,
        y,
        width: cfg.nodeWidth,
        height: item.barHeight,
        slotY,
        slotHeight: item.slotHeight,
      };
      computedNodes.push(computed);
      nodeMap.set(computed.id, computed);
      cursorY += item.slotHeight + cfg.nodeGap;
    }
  }

  // Group links by source and target to stack ribbons without crossings
  const outgoingBySource = new Map<string, SankeyLinkInput[]>();
  const incomingByTarget = new Map<string, SankeyLinkInput[]>();

  for (const link of activeLinks) {
    const outList = outgoingBySource.get(link.sourceId) ?? [];
    outList.push(link);
    outgoingBySource.set(link.sourceId, outList);

    const inList = incomingByTarget.get(link.targetId) ?? [];
    inList.push(link);
    incomingByTarget.set(link.targetId, inList);
  }

  const sourceOffsets = new Map<string, { y0: number; y1: number }>();
  for (const [sourceId, links] of outgoingBySource.entries()) {
    const srcNode = nodeMap.get(sourceId);
    if (!srcNode) continue;

    links.sort((a, b) => {
      const ta = nodeMap.get(a.targetId);
      const tb = nodeMap.get(b.targetId);
      if (!ta || !tb) return 0;
      if (ta.y !== tb.y) return ta.y - tb.y;
      return ta.id.localeCompare(tb.id);
    });

    const linkSum = links.reduce((s, l) => s + l.value, 0);
    const denom = Math.max(srcNode.value, linkSum, 1e-6);
    const scale = srcNode.height / denom;

    let yCursor = srcNode.y;
    for (const link of links) {
      const h = link.value * scale;
      sourceOffsets.set(link.id, { y0: yCursor, y1: yCursor + h });
      yCursor += h;
    }
  }

  const targetOffsets = new Map<string, { y0: number; y1: number }>();
  for (const [targetId, links] of incomingByTarget.entries()) {
    const tgtNode = nodeMap.get(targetId);
    if (!tgtNode) continue;

    links.sort((a, b) => {
      const sa = nodeMap.get(a.sourceId);
      const sb = nodeMap.get(b.sourceId);
      if (!sa || !sb) return 0;
      if (sa.y !== sb.y) return sa.y - sb.y;
      return sa.id.localeCompare(sb.id);
    });

    const linkSum = links.reduce((s, l) => s + l.value, 0);
    const denom = Math.max(tgtNode.value, linkSum, 1e-6);
    const scale = tgtNode.height / denom;

    let yCursor = tgtNode.y;
    for (const link of links) {
      const h = link.value * scale;
      targetOffsets.set(link.id, { y0: yCursor, y1: yCursor + h });
      yCursor += h;
    }
  }

  const computedLinks: ComputedLink[] = [];
  for (const link of activeLinks) {
    const srcNode = nodeMap.get(link.sourceId);
    const tgtNode = nodeMap.get(link.targetId);
    const srcSpan = sourceOffsets.get(link.id);
    const tgtSpan = targetOffsets.get(link.id);
    if (!srcNode || !tgtNode || !srcSpan || !tgtSpan) continue;

    const x0 = srcNode.x + srcNode.width;
    const x1 = tgtNode.x;
    const midX = x0 + (x1 - x0) * 0.5;

    const sy0 = srcSpan.y0;
    const sy1 = srcSpan.y1;
    const ty0 = tgtSpan.y0;
    const ty1 = tgtSpan.y1;

    const path = [
      `M ${x0.toFixed(2)},${sy0.toFixed(2)}`,
      `C ${midX.toFixed(2)},${sy0.toFixed(2)} ${midX.toFixed(2)},${ty0.toFixed(2)} ${x1.toFixed(2)},${ty0.toFixed(2)}`,
      `L ${x1.toFixed(2)},${ty1.toFixed(2)}`,
      `C ${midX.toFixed(2)},${ty1.toFixed(2)} ${midX.toFixed(2)},${sy1.toFixed(2)} ${x0.toFixed(2)},${sy1.toFixed(2)}`,
      'Z',
    ].join(' ');

    computedLinks.push({
      ...link,
      sourceX: x0,
      sourceY0: sy0,
      sourceY1: sy1,
      targetX: x1,
      targetY0: ty0,
      targetY1: ty1,
      path,
    });
  }

  return {
    width: effectiveWidth,
    height: totalHeight,
    headerHeight: cfg.headerHeight,
    footerHeight: cfg.footerHeight,
    plotTop: cfg.headerHeight,
    plotHeight,
    columnCount,
    nodes: computedNodes,
    links: computedLinks,
  };
}
