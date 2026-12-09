import { Translations } from '../i18n/translations';
import {
  JobMetrics,
  JobSearchState,
  SankeyLinkInput,
  SankeyNodeInput,
  ThemeMode,
} from '../types/flowsankey';
import { clampInt, safePercent } from '../utils/format';

export interface NormalizedJobData {
  totalApps: number;
  directRejections: number;
  firstInterviews: number;
  noResponseGhosted: number;
  technicalInterviews: number;
  rejectedAfterScreen: number;
  ghostedAfterScreen: number;
  finalRounds: number;
  rejectedAfterTechnical: number;
  ghostedAfterTechnical: number;
  offersAccepted: number;
  offersDeclined: number;
  offersTotal: number;
  rejectedAfterFinal: number;
  pendingAfterFinal: number;
}

export interface JobGraphResult {
  normalized: NormalizedJobData;
  metrics: JobMetrics;
  nodes: SankeyNodeInput[];
  links: SankeyLinkInput[];
}

function getJobPalette(theme: ThemeMode) {
  const dark = theme === 'dark';
  return {
    apps: dark ? '#94A3B8' : '#334155',
    interview1: dark ? '#60A5FA' : '#1D4ED8',
    interview2: dark ? '#38BDF8' : '#0284C7',
    finalRound: dark ? '#2DD4BF' : '#0D9488',
    offer: dark ? '#34D399' : '#059669',
    accepted: dark ? '#10B981' : '#047857',
    declined: dark ? '#F59E0B' : '#D97706',
    rejected: dark ? '#FB7185' : '#E11D48',
    ghosted: dark ? '#64748B' : '#64748B',
  };
}

export function sanitizeJobState(state: JobSearchState): NormalizedJobData {
  const totalApps = clampInt(state.totalApps);

  const directRejections = clampInt(state.directRejections, totalApps);
  const firstInterviews = clampInt(state.firstInterviews, totalApps - directRejections);
  const noResponseGhosted = Math.max(0, totalApps - directRejections - firstInterviews);

  const technicalInterviews = clampInt(state.technicalInterviews, firstInterviews);
  const rejectedAfterScreen = clampInt(
    state.rejectedAfterScreen,
    firstInterviews - technicalInterviews
  );
  const ghostedAfterScreen = Math.max(
    0,
    firstInterviews - technicalInterviews - rejectedAfterScreen
  );

  const finalRounds = clampInt(state.finalRounds, technicalInterviews);
  const rejectedAfterTechnical = clampInt(
    state.rejectedAfterTechnical,
    technicalInterviews - finalRounds
  );
  const ghostedAfterTechnical = Math.max(
    0,
    technicalInterviews - finalRounds - rejectedAfterTechnical
  );

  const offersAccepted = clampInt(state.offersAccepted, finalRounds);
  const offersDeclined = clampInt(state.offersDeclined, finalRounds - offersAccepted);
  const offersTotal = offersAccepted + offersDeclined;
  const rejectedAfterFinal = clampInt(state.rejectedAfterFinal, finalRounds - offersTotal);
  const pendingAfterFinal = Math.max(0, finalRounds - offersTotal - rejectedAfterFinal);

  return {
    totalApps,
    directRejections,
    firstInterviews,
    noResponseGhosted,
    technicalInterviews,
    rejectedAfterScreen,
    ghostedAfterScreen,
    finalRounds,
    rejectedAfterTechnical,
    ghostedAfterTechnical,
    offersAccepted,
    offersDeclined,
    offersTotal,
    rejectedAfterFinal,
    pendingAfterFinal,
  };
}

export function computeJobMetrics(norm: NormalizedJobData): JobMetrics {
  const respondedCount = norm.directRejections + norm.firstInterviews;
  return {
    totalApps: norm.totalApps,
    respondedCount,
    firstInterviews: norm.firstInterviews,
    technicalInterviews: norm.technicalInterviews,
    finalRounds: norm.finalRounds,
    offersTotal: norm.offersTotal,
    offersAccepted: norm.offersAccepted,
    offersDeclined: norm.offersDeclined,
    responseRatePct: safePercent(respondedCount, norm.totalApps),
    interviewRatePct: safePercent(norm.firstInterviews, norm.totalApps),
    offerConversionPct: safePercent(norm.offersTotal, norm.totalApps),
    offerFromInterviewPct: safePercent(norm.offersTotal, norm.firstInterviews),
  };
}

export function buildJobGraph(
  state: JobSearchState,
  theme: ThemeMode,
  t: Translations
): JobGraphResult {
  const norm = sanitizeJobState(state);
  const metrics = computeJobMetrics(norm);
  const palette = getJobPalette(theme);

  const nodes: SankeyNodeInput[] = [];
  const links: SankeyLinkInput[] = [];

  if (norm.totalApps <= 0) {
    return { normalized: norm, metrics, nodes, links };
  }

  const addNode = (node: SankeyNodeInput) => {
    if (node.value > 0) nodes.push(node);
  };

  const addLink = (
    sourceId: string,
    targetId: string,
    value: number,
    sourceColor: string,
    targetColor: string
  ) => {
    if (value > 0) {
      links.push({
        id: `link-${sourceId}-${targetId}`,
        sourceId,
        targetId,
        value,
        sourceColor,
        targetColor,
      });
    }
  };

  // Column 0: Applications Sent
  addNode({
    id: 'apps-total',
    label: t.nodes.applicationsSent,
    value: norm.totalApps,
    column: 0,
    color: palette.apps,
  });

  // Column 1: Stage 1 Outcomes
  addNode({
    id: 'first-interviews',
    label: t.nodes.firstInterviews,
    value: norm.firstInterviews,
    column: 1,
    color: palette.interview1,
  });
  addLink('apps-total', 'first-interviews', norm.firstInterviews, palette.apps, palette.interview1);

  addNode({
    id: 'direct-rejections',
    label: t.nodes.directRejections,
    value: norm.directRejections,
    column: 1,
    color: palette.rejected,
  });
  addLink('apps-total', 'direct-rejections', norm.directRejections, palette.apps, palette.rejected);

  addNode({
    id: 'no-response',
    label: t.nodes.noResponseGhosted,
    value: norm.noResponseGhosted,
    column: 1,
    color: palette.ghosted,
  });
  addLink('apps-total', 'no-response', norm.noResponseGhosted, palette.apps, palette.ghosted);

  // Column 2: Stage 2 (From First Interviews)
  if (norm.firstInterviews > 0) {
    addNode({
      id: 'technical-rounds',
      label: t.nodes.technicalRounds,
      value: norm.technicalInterviews,
      column: 2,
      color: palette.interview2,
    });
    addLink(
      'first-interviews',
      'technical-rounds',
      norm.technicalInterviews,
      palette.interview1,
      palette.interview2
    );

    addNode({
      id: 'rejected-screen',
      label: t.nodes.rejectedScreen,
      value: norm.rejectedAfterScreen,
      column: 2,
      color: palette.rejected,
    });
    addLink(
      'first-interviews',
      'rejected-screen',
      norm.rejectedAfterScreen,
      palette.interview1,
      palette.rejected
    );

    addNode({
      id: 'ghosted-screen',
      label: t.nodes.ghostedScreen,
      value: norm.ghostedAfterScreen,
      column: 2,
      color: palette.ghosted,
    });
    addLink(
      'first-interviews',
      'ghosted-screen',
      norm.ghostedAfterScreen,
      palette.interview1,
      palette.ghosted
    );
  }

  // Column 3: Stage 3 (From Technical Rounds)
  if (norm.technicalInterviews > 0) {
    addNode({
      id: 'final-rounds',
      label: t.nodes.finalRounds,
      value: norm.finalRounds,
      column: 3,
      color: palette.finalRound,
    });
    addLink(
      'technical-rounds',
      'final-rounds',
      norm.finalRounds,
      palette.interview2,
      palette.finalRound
    );

    addNode({
      id: 'rejected-technical',
      label: t.nodes.rejectedTechnical,
      value: norm.rejectedAfterTechnical,
      column: 3,
      color: palette.rejected,
    });
    addLink(
      'technical-rounds',
      'rejected-technical',
      norm.rejectedAfterTechnical,
      palette.interview2,
      palette.rejected
    );

    addNode({
      id: 'ghosted-technical',
      label: t.nodes.ghostedTechnical,
      value: norm.ghostedAfterTechnical,
      column: 3,
      color: palette.ghosted,
    });
    addLink(
      'technical-rounds',
      'ghosted-technical',
      norm.ghostedAfterTechnical,
      palette.interview2,
      palette.ghosted
    );
  }

  // Column 4: Stage 4 (From Final Rounds)
  if (norm.finalRounds > 0) {
    addNode({
      id: 'offers-received',
      label: t.nodes.offersReceived,
      value: norm.offersTotal,
      column: 4,
      color: palette.offer,
    });
    addLink(
      'final-rounds',
      'offers-received',
      norm.offersTotal,
      palette.finalRound,
      palette.offer
    );

    addNode({
      id: 'rejected-final',
      label: t.nodes.rejectedFinal,
      value: norm.rejectedAfterFinal,
      column: 4,
      color: palette.rejected,
    });
    addLink(
      'final-rounds',
      'rejected-final',
      norm.rejectedAfterFinal,
      palette.finalRound,
      palette.rejected
    );

    addNode({
      id: 'pending-final',
      label: t.nodes.pendingFinal,
      value: norm.pendingAfterFinal,
      column: 4,
      color: palette.ghosted,
    });
    addLink(
      'final-rounds',
      'pending-final',
      norm.pendingAfterFinal,
      palette.finalRound,
      palette.ghosted
    );
  }

  // Column 5: Offer Split (Accepted vs Declined)
  if (norm.offersTotal > 0) {
    addNode({
      id: 'offer-accepted',
      label: t.nodes.offerAccepted,
      value: norm.offersAccepted,
      column: 5,
      color: palette.accepted,
    });
    addLink(
      'offers-received',
      'offer-accepted',
      norm.offersAccepted,
      palette.offer,
      palette.accepted
    );

    addNode({
      id: 'offer-declined',
      label: t.nodes.offerDeclined,
      value: norm.offersDeclined,
      column: 5,
      color: palette.declined,
    });
    addLink(
      'offers-received',
      'offer-declined',
      norm.offersDeclined,
      palette.offer,
      palette.declined
    );
  }

  return { normalized: norm, metrics, nodes, links };
}
