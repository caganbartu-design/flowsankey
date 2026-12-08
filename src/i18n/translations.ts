import { LanguageCode } from '../types/flowsankey';

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  label: string;
  nativeName: string;
}> = [
  { code: 'en', label: 'EN', nativeName: 'English (US)' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
  { code: 'tr', label: 'TR', nativeName: 'Türkçe' },
  { code: 'es', label: 'ES', nativeName: 'Español' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
];

export interface Translations {
  header: {
    clientSide: string;
    diagramModeAria: string;
    budgetFlow: string;
    jobSearchFunnel: string;
    switchToLight: string;
    switchToDark: string;
    downloadPng: string;
    exporting: string;
    savedPng: string;
    languageLabel: string;
  };
  footer: {
    trustBadge: string;
    resetBudget: string;
    resetJobs: string;
  };
  promo: {
    budgetTip: string;
    jobsTip: string;
    slotSubtext: string;
    dismissAria: string;
  };
  chart: {
    budgetSubtitle: string;
    jobsSubtitle: string;
    privacyBadge: string;
    privacySubtitleSuffix: string;
    shareOfTotal: (pct: string) => string;
    emptyBudget: string;
    emptyJobs: string;
    appSingular: string;
    appPlural: string;
    defaultTitle: string;
  };
  budgetKpi: {
    deficitTitle: string;
    deficitBodyPrefix: string;
    overBudgetBadge: string;
    totalIncome: string;
    totalOutflow: string;
    savingsRate: string;
    amountHiddenPrivacy: string;
    monthlyInflow: string;
    outflowSub: (pct: string) => string;
    includesAutoCash: string;
    allocatedSavings: string;
    ruleTitle: string;
    needs: string;
    wants: string;
    savings: string;
  };
  budgetEditor: {
    quickPresets: string;
    benchmarkNote: string;
    chartTitle: string;
    chartTitlePlaceholder: string;
    currency: string;
    shareSafely: string;
    privacyMode: string;
    privacyTooltip: string;
    incomeSources: string;
    addIncomeSource: string;
    newIncomeDefault: string;
    incomePlaceholder: string;
    needs: string;
    wants: string;
    savings: string;
    needsPlaceholder: string;
    wantsPlaceholder: string;
    savingsPlaceholder: string;
    addNeedsItem: string;
    addWantsItem: string;
    addSavingsItem: string;
    newNeedDefault: string;
    newWantDefault: string;
    newSavingsDefault: string;
    leftAfterExpenses: string;
    unallocatedCash: string;
    remainingCashAuto: string;
    autoTag: string;
    deleteItem: string;
  };
  jobKpi: {
    responseRate: string;
    interviewRate: string;
    offerConversion: string;
    heardBack: (responded: number, total: number) => string;
    interviewSub: (first: number, finalCount: number) => string;
    offerSub: (offers: number, interviewPct: string) => string;
  };
  jobEditor: {
    quickPresets: string;
    presets: Record<'tech-hunt-2026' | 'internship-search', string>;
    chartTitle: string;
    chartTitlePlaceholder: string;
    timeframe: string;
    timeframePlaceholder: string;
    stage1Title: string;
    topOfFunnel: string;
    totalAppsSent: string;
    directRejections: string;
    firstInterviews: string;
    noResponseGhosted: string;
    stage2Title: string;
    poolLabel: string;
    technicalRounds: string;
    rejectedAfterScreen: string;
    ghostedAfterScreen: string;
    stage3Title: string;
    finalRounds: string;
    rejectedAfterTechnical: string;
    ghostedAfterTechnical: string;
    stage4Title: string;
    offersAccepted: string;
    offersDeclined: string;
    rejectedAfterFinal: string;
    pendingAfterFinal: string;
    autoSuffix: string;
  };
  nodes: {
    totalIncome: string;
    totalOutflowPool: string;
    budgetDeficit: string;
    needs: string;
    wants: string;
    savings: string;
    remainingCashAuto: string;
    fallbackIncome: string;
    fallbackItem: string;
    applicationsSent: string;
    firstInterviews: string;
    directRejections: string;
    noResponseGhosted: string;
    technicalRounds: string;
    rejectedScreen: string;
    ghostedScreen: string;
    finalRounds: string;
    rejectedTechnical: string;
    ghostedTechnical: string;
    offersReceived: string;
    rejectedFinal: string;
    pendingFinal: string;
    offerAccepted: string;
    offerDeclined: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    header: {
      clientSide: 'Client-Side',
      diagramModeAria: 'Diagram mode',
      budgetFlow: 'Budget Flow',
      jobSearchFunnel: 'Job Search Funnel',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
      downloadPng: 'Download PNG (2x)',
      exporting: 'Exporting...',
      savedPng: 'Saved PNG',
      languageLabel: 'Language',
    },
    footer: {
      trustBadge: '100% Private — Data never leaves your browser.',
      resetBudget: 'Reset Budget to Default',
      resetJobs: 'Reset Job Search to Default',
    },
    promo: {
      budgetTip: 'Sharing on r/personalfinance or X? Toggle Privacy Mode for % only.',
      jobsTip: 'Tip: Hover any stage or ribbon to highlight your conversion path.',
      slotSubtext: 'Pro Templates & Custom Watermark slot — reserved space for future FlowSankey tips or partner perks.',
      dismissAria: 'Dismiss tip',
    },
    chart: {
      budgetSubtitle: 'Personal Budget Cash Flow',
      jobsSubtitle: 'Job Search Funnel',
      privacyBadge: 'Privacy Mode (% Only)',
      privacySubtitleSuffix: 'Privacy Mode',
      shareOfTotal: (pct) => `${pct} of total`,
      emptyBudget: 'Add an income source or expense item greater than 0 to display your budget flow.',
      emptyJobs: 'Enter at least 1 application sent to display your job search funnel.',
      appSingular: 'app',
      appPlural: 'apps',
      defaultTitle: 'FlowSankey Chart',
    },
    budgetKpi: {
      deficitTitle: 'Budget Deficit:',
      deficitBodyPrefix: 'Planned allocations exceed total income by',
      overBudgetBadge: 'Over Budget',
      totalIncome: 'Total Income',
      totalOutflow: 'Total Outflow',
      savingsRate: 'Savings Rate',
      amountHiddenPrivacy: 'Amount hidden (Privacy Mode)',
      monthlyInflow: 'Monthly combined inflow',
      outflowSub: (pct) => `Needs + Wants (${pct} of income)`,
      includesAutoCash: 'Includes',
      allocatedSavings: 'Allocated savings & investments',
      ruleTitle: '50 / 30 / 20 Rule Status',
      needs: 'Needs',
      wants: 'Wants',
      savings: 'Savings',
    },
    budgetEditor: {
      quickPresets: 'Quick Presets',
      benchmarkNote: 'Approx. monthly net benchmarks — United States',
      chartTitle: 'Chart Title',
      chartTitlePlaceholder: 'My Monthly Budget — 2026',
      currency: 'Currency',
      shareSafely: 'Share Safely',
      privacyMode: 'Privacy Mode',
      privacyTooltip: 'Replace monetary values on the SVG chart with percentages (%)',
      incomeSources: 'Income Sources',
      addIncomeSource: 'Add Income Source',
      newIncomeDefault: 'Additional Income',
      incomePlaceholder: 'e.g. Salary',
      needs: 'Needs',
      wants: 'Wants',
      savings: 'Savings & Investments',
      needsPlaceholder: 'e.g. Rent, Groceries',
      wantsPlaceholder: 'e.g. Dining Out, Travel',
      savingsPlaceholder: 'e.g. Index Funds, Emergency',
      addNeedsItem: 'Add Needs Item',
      addWantsItem: 'Add Wants Item',
      addSavingsItem: 'Add Savings Item',
      newNeedDefault: 'New Need',
      newWantDefault: 'New Want',
      newSavingsDefault: 'New Savings',
      leftAfterExpenses: 'Left After Expenses',
      unallocatedCash: 'Unallocated Cash',
      remainingCashAuto: 'Remaining Cash (Auto)',
      autoTag: 'auto',
      deleteItem: 'Delete',
    },
    jobKpi: {
      responseRate: 'Response Rate',
      interviewRate: 'Interview Rate',
      offerConversion: 'Offer Conversion',
      heardBack: (responded, total) => `${responded} of ${total} apps heard back`,
      interviewSub: (first, finalCount) => `${first} first interviews (${finalCount} final)`,
      offerSub: (offers, interviewPct) =>
        `${offers} ${offers === 1 ? 'offer' : 'offers'} (${interviewPct} of interviews)`,
    },
    jobEditor: {
      quickPresets: 'Quick Presets',
      presets: {
        'tech-hunt-2026': '2026 Tech Job Hunt (240 Apps)',
        'internship-search': 'Internship Search (85 Apps)',
      },
      chartTitle: 'Chart Title',
      chartTitlePlaceholder: 'Software Engineer Job Search',
      timeframe: 'Timeframe',
      timeframePlaceholder: 'e.g. 4 Months (2026)',
      stage1Title: '1. Applications & Screening',
      topOfFunnel: 'Top of Funnel',
      totalAppsSent: 'Total Applications Sent',
      directRejections: 'Direct Rejections (Resume)',
      firstInterviews: 'First Interviews / Screens',
      noResponseGhosted: 'No Response / Ghosted',
      stage2Title: '2. From First Interviews',
      poolLabel: 'Pool',
      technicalRounds: 'Technical / Next-Round',
      rejectedAfterScreen: 'Rejected After Screen',
      ghostedAfterScreen: 'Ghosted After Screen',
      stage3Title: '3. From Technical Rounds',
      finalRounds: 'Final Rounds',
      rejectedAfterTechnical: 'Rejected After Technical',
      ghostedAfterTechnical: 'Ghosted After Technical',
      stage4Title: '4. Final Rounds & Offers',
      offersAccepted: 'Offers Accepted',
      offersDeclined: 'Offers Declined',
      rejectedAfterFinal: 'Rejected After Final',
      pendingAfterFinal: 'Pending / Ghosted (Final)',
      autoSuffix: '(auto)',
    },
    nodes: {
      totalIncome: 'Total Income',
      totalOutflowPool: 'Total Outflow Pool',
      budgetDeficit: 'Budget Deficit',
      needs: 'Needs',
      wants: 'Wants',
      savings: 'Savings & Invest',
      remainingCashAuto: 'Remaining Cash',
      fallbackIncome: 'Income Source',
      fallbackItem: 'Line Item',
      applicationsSent: 'Applications Sent',
      firstInterviews: 'First Interviews',
      directRejections: 'Direct Rejections',
      noResponseGhosted: 'No Response / Ghosted',
      technicalRounds: 'Technical / Next',
      rejectedScreen: 'Rejected (Screen)',
      ghostedScreen: 'Ghosted (Screen)',
      finalRounds: 'Final Rounds',
      rejectedTechnical: 'Rejected (Tech)',
      ghostedTechnical: 'Ghosted (Tech)',
      offersReceived: 'Offers Received',
      rejectedFinal: 'Rejected (Final)',
      pendingFinal: 'Pending (Final)',
      offerAccepted: 'Offer Accepted',
      offerDeclined: 'Offer Declined',
    },
  },

  de: {
    header: {
      clientSide: 'Lokal',
      diagramModeAria: 'Diagramm-Modus',
      budgetFlow: 'Budgetfluss',
      jobSearchFunnel: 'Jobsuche-Funnel',
      switchToLight: 'Zum hellen Modus wechseln',
      switchToDark: 'Zum dunklen Modus wechseln',
      downloadPng: 'PNG laden (2x)',
      exporting: 'Exportiert...',
      savedPng: 'PNG gespeichert',
      languageLabel: 'Sprache',
    },
    footer: {
      trustBadge: '100 % Privat — Daten verlassen niemals Ihren Browser.',
      resetBudget: 'Budget zurücksetzen',
      resetJobs: 'Jobsuche zurücksetzen',
    },
    promo: {
      budgetTip: 'Für Reddit oder X teilen? Datenschutzmodus aktivieren, um nur % zu zeigen.',
      jobsTip: 'Tipp: Bewegen Sie den Mauszeiger über eine Phase, um den Pfad hervorzuheben.',
      slotSubtext: 'Reservierter Bereich für zukünftige FlowSankey-Vorlagen und Tipps.',
      dismissAria: 'Hinweis schließen',
    },
    chart: {
      budgetSubtitle: 'Persönlicher Cashflow',
      jobsSubtitle: 'Bewerbungs-Funnel',
      privacyBadge: 'Datenschutzmodus (Nur %)',
      privacySubtitleSuffix: 'Datenschutzmodus',
      shareOfTotal: (pct) => `${pct} vom Gesamt`,
      emptyBudget: 'Fügen Sie Einnahmen oder Ausgaben größer als 0 hinzu, um das Diagramm zu sehen.',
      emptyJobs: 'Geben Sie mindestens 1 Bewerbung ein, um den Funnel zu sehen.',
      appSingular: 'Bewerbung',
      appPlural: 'Bewerbungen',
      defaultTitle: 'FlowSankey-Diagramm',
    },
    budgetKpi: {
      deficitTitle: 'Budgetdefizit:',
      deficitBodyPrefix: 'Geplante Ausgaben übersteigen das Einkommen um',
      overBudgetBadge: 'Über Budget',
      totalIncome: 'Gesamteinkommen',
      totalOutflow: 'Gesamtausgaben',
      savingsRate: 'Sparquote',
      amountHiddenPrivacy: 'Betrag ausgeblendet (Datenschutz)',
      monthlyInflow: 'Monatliches Nettoeinkommen',
      outflowSub: (pct) => `Fixkosten + Wünsche (${pct} vom Einkommen)`,
      includesAutoCash: 'Inkl. automatischer Rest:',
      allocatedSavings: 'Ersparnisse & Investments',
      ruleTitle: '50 / 30 / 20-Regel Status',
      needs: 'Fixkosten',
      wants: 'Wünsche',
      savings: 'Sparen',
    },
    budgetEditor: {
      quickPresets: 'Schnellvorlagen',
      benchmarkNote: 'Ungefähre monatliche Nettowerte — Deutschland',
      chartTitle: 'Diagrammtitel',
      chartTitlePlaceholder: 'Mein Monatsbudget — 2026',
      currency: 'Währung',
      shareSafely: 'Sicher teilen',
      privacyMode: 'Datenschutzmodus',
      privacyTooltip: 'Ersetzt Geldbeträge im SVG-Diagramm durch Prozentwerte (%)',
      incomeSources: 'Einkommensquellen',
      addIncomeSource: 'Einkommen hinzufügen',
      newIncomeDefault: 'Zusätzliches Einkommen',
      incomePlaceholder: 'z. B. Gehalt',
      needs: 'Fixkosten (Bedarf)',
      wants: 'Wünsche (Freizeit)',
      savings: 'Sparen & Investments',
      needsPlaceholder: 'z. B. Miete, Lebensmittel',
      wantsPlaceholder: 'z. B. Restaurants, Urlaub',
      savingsPlaceholder: 'z. B. ETFs, Notgroschen',
      addNeedsItem: 'Fixkosten hinzufügen',
      addWantsItem: 'Wunsch hinzufügen',
      addSavingsItem: 'Sparposten hinzufügen',
      newNeedDefault: 'Neue Ausgabe',
      newWantDefault: 'Neuer Wunsch',
      newSavingsDefault: 'Neuer Sparposten',
      leftAfterExpenses: 'Nach Ausgaben übrig',
      unallocatedCash: 'Nicht zugewiesen',
      remainingCashAuto: 'Restbetrag (Auto)',
      autoTag: 'auto',
      deleteItem: 'Löschen',
    },
    jobKpi: {
      responseRate: 'Antwortquote',
      interviewRate: 'Gesprächsquote',
      offerConversion: 'Angebotsquote',
      heardBack: (responded, total) => `${responded} von ${total} mit Rückmeldung`,
      interviewSub: (first, finalCount) => `${first} Erstgespräche (${finalCount} Finale)`,
      offerSub: (offers, interviewPct) =>
        `${offers} ${offers === 1 ? 'Angebot' : 'Angebote'} (${interviewPct} der Gespräche)`,
    },
    jobEditor: {
      quickPresets: 'Schnellvorlagen',
      presets: {
        'tech-hunt-2026': 'Tech-Jobsuche 2026 (240)',
        'internship-search': 'Praktikumssuche (85)',
      },
      chartTitle: 'Diagrammtitel',
      chartTitlePlaceholder: 'Software-Ingenieur Jobsuche',
      timeframe: 'Zeitraum',
      timeframePlaceholder: 'z. B. 4 Monate (2026)',
      stage1Title: '1. Bewerbungen & Vorauswahl',
      topOfFunnel: 'Funnel-Start',
      totalAppsSent: 'Gesendete Bewerbungen',
      directRejections: 'Direktabsagen (Lebenslauf)',
      firstInterviews: 'Erstgespräche / Telefonate',
      noResponseGhosted: 'Keine Antwort / Ghosted',
      stage2Title: '2. Nach Erstgesprächen',
      poolLabel: 'Basis',
      technicalRounds: 'Technische / Nächste Runde',
      rejectedAfterScreen: 'Absage nach Erstgespräch',
      ghostedAfterScreen: 'Ghosted nach Erstgespräch',
      stage3Title: '3. Nach Technik-Runden',
      finalRounds: 'Finalrunden',
      rejectedAfterTechnical: 'Absage nach Technik-Runde',
      ghostedAfterTechnical: 'Ghosted nach Technik-Runde',
      stage4Title: '4. Finalrunden & Angebote',
      offersAccepted: 'Angenommene Angebote',
      offersDeclined: 'Abgelehnte Angebote',
      rejectedAfterFinal: 'Absage nach Finale',
      pendingAfterFinal: 'Offen / Ghosted (Finale)',
      autoSuffix: '(auto)',
    },
    nodes: {
      totalIncome: 'Gesamteinkommen',
      totalOutflowPool: 'Ausgabenpool',
      budgetDeficit: 'Budgetdefizit',
      needs: 'Fixkosten',
      wants: 'Wünsche',
      savings: 'Sparen & Invest.',
      remainingCashAuto: 'Restbetrag (Auto)',
      fallbackIncome: 'Einkommen',
      fallbackItem: 'Posten',
      applicationsSent: 'Bewerbungen',
      firstInterviews: 'Erstgespräche',
      directRejections: 'Direktabsagen',
      noResponseGhosted: 'Keine Antwort',
      technicalRounds: 'Technik-Runde',
      rejectedScreen: 'Absage (Screen)',
      ghostedScreen: 'Ghosted (Screen)',
      finalRounds: 'Finalrunden',
      rejectedTechnical: 'Absage (Technik)',
      ghostedTechnical: 'Ghosted (Technik)',
      offersReceived: 'Angebote',
      rejectedFinal: 'Absage (Final)',
      pendingFinal: 'Offen (Final)',
      offerAccepted: 'Angenommen',
      offerDeclined: 'Abgelehnt',
    },
  },

  tr: {
    header: {
      clientSide: 'Tarayıcıda',
      diagramModeAria: 'Diyagram modu',
      budgetFlow: 'Bütçe Akışı',
      jobSearchFunnel: 'İş Arama Hunisi',
      switchToLight: 'Açık Temaya Geç',
      switchToDark: 'Koyu Temaya Geç',
      downloadPng: 'PNG İndir (2x)',
      exporting: 'Hazırlanıyor...',
      savedPng: 'PNG Kaydedildi',
      languageLabel: 'Dil',
    },
    footer: {
      trustBadge: '%100 Gizli — Verileriniz tarayıcınızdan asla dışarı çıkmaz.',
      resetBudget: 'Bütçeyi Varsayılana Sıfırla',
      resetJobs: 'İş Aramasını Varsayılana Sıfırla',
    },
    promo: {
      budgetTip: 'Paylaşım mı yapıyorsunuz? Yalnızca % görmek için Gizlilik Modunu açın.',
      jobsTip: 'İpucu: Dönüşüm yolunuzu vurgulamak için bir aşamanın üzerine gelin.',
      slotSubtext: 'Pro Şablonlar ve Özel Filigran alanı — gelecekteki FlowSankey ipuçları için ayrılmıştır.',
      dismissAria: 'İpucunu kapat',
    },
    chart: {
      budgetSubtitle: 'Kişisel Bütçe Nakit Akışı',
      jobsSubtitle: 'İş Arama Hunisi',
      privacyBadge: 'Gizlilik Modu (Sadece %)',
      privacySubtitleSuffix: 'Gizlilik Modu',
      shareOfTotal: (pct) => `Toplam payı: ${pct}`,
      emptyBudget: 'Bütçe akışını görmek için 0’dan büyük bir gelir veya gider kalemi ekleyin.',
      emptyJobs: 'İş arama hunisini görmek için en az 1 başvuru girin.',
      appSingular: 'başvuru',
      appPlural: 'başvuru',
      defaultTitle: 'FlowSankey Grafiği',
    },
    budgetKpi: {
      deficitTitle: 'Bütçe Açığı:',
      deficitBodyPrefix: 'Planlanan dağılım toplam geliri şu kadar aşıyor:',
      overBudgetBadge: 'Bütçe Aşıldı',
      totalIncome: 'Toplam Gelir',
      totalOutflow: 'Toplam Harcama',
      savingsRate: 'Tasarruf Oranı',
      amountHiddenPrivacy: 'Tutar gizli (Gizlilik Modu)',
      monthlyInflow: 'Aylık toplam gelir',
      outflowSub: (pct) => `İhtiyaç + İstek (Gelir oranı: ${pct})`,
      includesAutoCash: 'Otomatik kalan nakit dahil:',
      allocatedSavings: 'Tasarruf ve yatırımlar',
      ruleTitle: '50 / 30 / 20 Kuralı Durumu',
      needs: 'İhtiyaç',
      wants: 'İstek',
      savings: 'Tasarruf',
    },
    budgetEditor: {
      quickPresets: 'Hazır Şablonlar',
      benchmarkNote: 'Yaklaşık aylık net referans değerler — Türkiye',
      chartTitle: 'Grafik Başlığı',
      chartTitlePlaceholder: 'Aylık Bütçem — 2026',
      currency: 'Para Birimi',
      shareSafely: 'Güvenli Paylaş',
      privacyMode: 'Gizlilik Modu',
      privacyTooltip: 'SVG grafikteki parasal tutarları yüzdelerle (%) değiştirir',
      incomeSources: 'Gelir Kaynakları',
      addIncomeSource: 'Gelir Kaynağı Ekle',
      newIncomeDefault: 'Ek Gelir',
      incomePlaceholder: 'ör. Maaş',
      needs: 'İhtiyaçlar',
      wants: 'İstekler',
      savings: 'Tasarruf ve Yatırım',
      needsPlaceholder: 'ör. Kira, Market',
      wantsPlaceholder: 'ör. Dışarıda Yemek, Tatil',
      savingsPlaceholder: 'ör. Fon, Acil Durum',
      addNeedsItem: 'İhtiyaç Ekle',
      addWantsItem: 'İstek Ekle',
      addSavingsItem: 'Tasarruf Kalemi Ekle',
      newNeedDefault: 'Yeni İhtiyaç',
      newWantDefault: 'Yeni İstek',
      newSavingsDefault: 'Yeni Tasarruf',
      leftAfterExpenses: 'Giderler Sonrası Kalan',
      unallocatedCash: 'Dağıtılmamış Nakit',
      remainingCashAuto: 'Kalan Nakit (Oto)',
      autoTag: 'oto',
      deleteItem: 'Sil',
    },
    jobKpi: {
      responseRate: 'Yanıt Oranı',
      interviewRate: 'Mülakat Oranı',
      offerConversion: 'Teklif Dönüşümü',
      heardBack: (responded, total) => `${total} başvurudan ${responded} yanıt`,
      interviewSub: (first, finalCount) => `${first} ilk mülakat (${finalCount} final)`,
      offerSub: (offers, interviewPct) => `${offers} teklif (mülakat dönüşümü: ${interviewPct})`,
    },
    jobEditor: {
      quickPresets: 'Hazır Şablonlar',
      presets: {
        'tech-hunt-2026': '2026 Tech İş Arama (240)',
        'internship-search': 'Staj Arama (85)',
      },
      chartTitle: 'Grafik Başlığı',
      chartTitlePlaceholder: 'Yazılım Mühendisi İş Arama',
      timeframe: 'Zaman Aralığı',
      timeframePlaceholder: 'ör. 4 Ay (2026)',
      stage1Title: '1. Başvuru ve Ön Eleme',
      topOfFunnel: 'Huni Başı',
      totalAppsSent: 'Toplam Başvuru',
      directRejections: 'Doğrudan Ret (CV)',
      firstInterviews: 'İlk Görüşme / Telefon',
      noResponseGhosted: 'Yanıtsız / Hayalet',
      stage2Title: '2. İlk Görüşmelerden',
      poolLabel: 'Havuz',
      technicalRounds: 'Teknik / Sonraki Tur',
      rejectedAfterScreen: 'Görüşme Sonrası Ret',
      ghostedAfterScreen: 'Görüşme Sonrası Yanıtsız',
      stage3Title: '3. Teknik Turlardan',
      finalRounds: 'Final Turları',
      rejectedAfterTechnical: 'Teknik Sonrası Ret',
      ghostedAfterTechnical: 'Teknik Sonrası Yanıtsız',
      stage4Title: '4. Final ve Teklifler',
      offersAccepted: 'Kabul Edilen Teklif',
      offersDeclined: 'Reddedilen Teklif',
      rejectedAfterFinal: 'Final Sonrası Ret',
      pendingAfterFinal: 'Bekleyen / Yanıtsız',
      autoSuffix: '(oto)',
    },
    nodes: {
      totalIncome: 'Toplam Gelir',
      totalOutflowPool: 'Toplam Çıkış Havuzu',
      budgetDeficit: 'Bütçe Açığı',
      needs: 'İhtiyaçlar',
      wants: 'İstekler',
      savings: 'Tasarruf',
      remainingCashAuto: 'Kalan Nakit (Oto)',
      fallbackIncome: 'Gelir Kaynağı',
      fallbackItem: 'Kalem',
      applicationsSent: 'Toplam Başvuru',
      firstInterviews: 'İlk Görüşmeler',
      directRejections: 'Doğrudan Ret',
      noResponseGhosted: 'Yanıtsız / Hayalet',
      technicalRounds: 'Teknik Turlar',
      rejectedScreen: 'Ret (Ön Görüşme)',
      ghostedScreen: 'Yanıtsız (Ön)',
      finalRounds: 'Final Turları',
      rejectedTechnical: 'Ret (Teknik)',
      ghostedTechnical: 'Yanıtsız (Teknik)',
      offersReceived: 'Alınan Teklifler',
      rejectedFinal: 'Ret (Final)',
      pendingFinal: 'Bekleyen (Final)',
      offerAccepted: 'Kabul Edilen',
      offerDeclined: 'Reddedilen',
    },
  },

  es: {
    header: {
      clientSide: 'En navegador',
      diagramModeAria: 'Modo de diagrama',
      budgetFlow: 'Flujo de Presupuesto',
      jobSearchFunnel: 'Embudo de Empleo',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      downloadPng: 'Descargar PNG (2x)',
      exporting: 'Exportando...',
      savedPng: 'PNG Guardado',
      languageLabel: 'Idioma',
    },
    footer: {
      trustBadge: '100% Privado — Tus datos nunca salen de tu navegador.',
      resetBudget: 'Restablecer Presupuesto',
      resetJobs: 'Restablecer Empleo',
    },
    promo: {
      budgetTip: '¿Compartes en redes? Activa el Modo Privado para mostrar solo %.',
      jobsTip: 'Consejo: Pasa el cursor sobre cualquier etapa para resaltar la ruta.',
      slotSubtext: 'Espacio reservado para plantillas Pro o futuros consejos de FlowSankey.',
      dismissAria: 'Cerrar consejo',
    },
    chart: {
      budgetSubtitle: 'Flujo de Caja Personal',
      jobsSubtitle: 'Embudo de Búsqueda de Empleo',
      privacyBadge: 'Modo Privado (Solo %)',
      privacySubtitleSuffix: 'Modo Privado',
      shareOfTotal: (pct) => `${pct} del total`,
      emptyBudget: 'Agrega un ingreso o gasto mayor a 0 para ver tu diagrama.',
      emptyJobs: 'Ingresa al menos 1 postulación para ver tu embudo.',
      appSingular: 'postulación',
      appPlural: 'postulaciones',
      defaultTitle: 'Gráfico FlowSankey',
    },
    budgetKpi: {
      deficitTitle: 'Déficit de Presupuesto:',
      deficitBodyPrefix: 'Las asignaciones superan el ingreso total por',
      overBudgetBadge: 'Excedido',
      totalIncome: 'Ingreso Total',
      totalOutflow: 'Gasto Total',
      savingsRate: 'Tasa de Ahorro',
      amountHiddenPrivacy: 'Monto oculto (Modo Privado)',
      monthlyInflow: 'Ingreso mensual combinado',
      outflowSub: (pct) => `Necesidades + Deseos (${pct} del ingreso)`,
      includesAutoCash: 'Incluye efectivo restante:',
      allocatedSavings: 'Ahorro e inversiones',
      ruleTitle: 'Estado Regla 50 / 30 / 20',
      needs: 'Necesidades',
      wants: 'Deseos',
      savings: 'Ahorro',
    },
    budgetEditor: {
      quickPresets: 'Plantillas Rápidas',
      benchmarkNote: 'Referencias netas mensuales aprox. — España',
      chartTitle: 'Título del Gráfico',
      chartTitlePlaceholder: 'Mi Presupuesto Mensual — 2026',
      currency: 'Moneda',
      shareSafely: 'Compartir Seguro',
      privacyMode: 'Modo Privado',
      privacyTooltip: 'Reemplaza montos monetarios en el gráfico SVG por porcentajes (%)',
      incomeSources: 'Fuentes de Ingreso',
      addIncomeSource: 'Agregar Ingreso',
      newIncomeDefault: 'Ingreso Adicional',
      incomePlaceholder: 'ej. Salario',
      needs: 'Necesidades',
      wants: 'Deseos',
      savings: 'Ahorro e Inversiones',
      needsPlaceholder: 'ej. Renta, Despensa',
      wantsPlaceholder: 'ej. Restaurantes, Viajes',
      savingsPlaceholder: 'ej. Fondos, Emergencia',
      addNeedsItem: 'Agregar Necesidad',
      addWantsItem: 'Agregar Deseo',
      addSavingsItem: 'Agregar Ahorro',
      newNeedDefault: 'Nueva Necesidad',
      newWantDefault: 'Nuevo Deseo',
      newSavingsDefault: 'Nuevo Ahorro',
      leftAfterExpenses: 'Restante tras Gastos',
      unallocatedCash: 'Efectivo sin Asignar',
      remainingCashAuto: 'Efectivo Restante (Auto)',
      autoTag: 'auto',
      deleteItem: 'Eliminar',
    },
    jobKpi: {
      responseRate: 'Tasa de Respuesta',
      interviewRate: 'Tasa de Entrevista',
      offerConversion: 'Conversión a Oferta',
      heardBack: (responded, total) => `${responded} de ${total} respondieron`,
      interviewSub: (first, finalCount) => `${first} iniciales (${finalCount} finales)`,
      offerSub: (offers, interviewPct) =>
        `${offers} ${offers === 1 ? 'oferta' : 'ofertas'} (${interviewPct} de entrevistas)`,
    },
    jobEditor: {
      quickPresets: 'Plantillas Rápidas',
      presets: {
        'tech-hunt-2026': 'Búsqueda Tech 2026 (240)',
        'internship-search': 'Prácticas (85)',
      },
      chartTitle: 'Título del Gráfico',
      chartTitlePlaceholder: 'Búsqueda de Empleo Software',
      timeframe: 'Periodo',
      timeframePlaceholder: 'ej. 4 Meses (2026)',
      stage1Title: '1. Postulaciones y Filtro',
      topOfFunnel: 'Inicio del Embudo',
      totalAppsSent: 'Postulaciones Enviadas',
      directRejections: 'Rechazos Directos (CV)',
      firstInterviews: 'Primeras Entrevistas',
      noResponseGhosted: 'Sin Respuesta / Ghosted',
      stage2Title: '2. Desde Primeras Entrevistas',
      poolLabel: 'Grupo',
      technicalRounds: 'Rondas Técnicas',
      rejectedAfterScreen: 'Rechazo tras Filtro',
      ghostedAfterScreen: 'Sin Respuesta (Filtro)',
      stage3Title: '3. Desde Rondas Técnicas',
      finalRounds: 'Rondas Finales',
      rejectedAfterTechnical: 'Rechazo tras Técnica',
      ghostedAfterTechnical: 'Sin Respuesta (Técnica)',
      stage4Title: '4. Finales y Ofertas',
      offersAccepted: 'Ofertas Aceptadas',
      offersDeclined: 'Ofertas Rechazadas',
      rejectedAfterFinal: 'Rechazo en Final',
      pendingAfterFinal: 'Pendiente / Sin Respuesta',
      autoSuffix: '(auto)',
    },
    nodes: {
      totalIncome: 'Ingreso Total',
      totalOutflowPool: 'Flujo Total',
      budgetDeficit: 'Déficit',
      needs: 'Necesidades',
      wants: 'Deseos',
      savings: 'Ahorro',
      remainingCashAuto: 'Efectivo Restante',
      fallbackIncome: 'Ingreso',
      fallbackItem: 'Partida',
      applicationsSent: 'Postulaciones',
      firstInterviews: '1ª Entrevista',
      directRejections: 'Rechazo Directo',
      noResponseGhosted: 'Sin Respuesta',
      technicalRounds: 'Ronda Técnica',
      rejectedScreen: 'Rechazo (Filtro)',
      ghostedScreen: 'Ghosted (Filtro)',
      finalRounds: 'Ronda Final',
      rejectedTechnical: 'Rechazo (Técnica)',
      ghostedTechnical: 'Ghosted (Técnica)',
      offersReceived: 'Ofertas',
      rejectedFinal: 'Rechazo (Final)',
      pendingFinal: 'Pendiente (Final)',
      offerAccepted: 'Oferta Aceptada',
      offerDeclined: 'Oferta Rechazada',
    },
  },

  fr: {
    header: {
      clientSide: 'Local',
      diagramModeAria: 'Mode du diagramme',
      budgetFlow: 'Flux Budgétaire',
      jobSearchFunnel: 'Suivi Candidatures',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      downloadPng: 'Télécharger PNG (2x)',
      exporting: 'Export...',
      savedPng: 'PNG Enregistré',
      languageLabel: 'Langue',
    },
    footer: {
      trustBadge: '100% Privé — Vos données ne quittent jamais votre navigateur.',
      resetBudget: 'Réinitialiser le Budget',
      resetJobs: 'Réinitialiser les Candidatures',
    },
    promo: {
      budgetTip: 'Partage public ? Activez le Mode Privé pour afficher uniquement les %.',
      jobsTip: 'Astuce : Survolez une étape ou un flux pour suivre votre conversion.',
      slotSubtext: 'Emplacement réservé aux futurs modèles Pro et conseils FlowSankey.',
      dismissAria: 'Fermer l’astuce',
    },
    chart: {
      budgetSubtitle: 'Flux de Trésorerie Personnel',
      jobsSubtitle: 'Entonnoir de Recherche d’Emploi',
      privacyBadge: 'Mode Privé (% Uniquement)',
      privacySubtitleSuffix: 'Mode Privé',
      shareOfTotal: (pct) => `${pct} du total`,
      emptyBudget: 'Ajoutez un revenu ou une dépense supérieur à 0 pour afficher le flux.',
      emptyJobs: 'Entrez au moins 1 candidature envoyée pour afficher l’entonnoir.',
      appSingular: 'candidature',
      appPlural: 'candidatures',
      defaultTitle: 'Graphique FlowSankey',
    },
    budgetKpi: {
      deficitTitle: 'Déficit Budgétaire :',
      deficitBodyPrefix: 'Les allocations dépassent le revenu total de',
      overBudgetBadge: 'Hors Budget',
      totalIncome: 'Revenu Total',
      totalOutflow: 'Dépenses Totales',
      savingsRate: 'Taux d’Épargne',
      amountHiddenPrivacy: 'Montant masqué (Mode Privé)',
      monthlyInflow: 'Revenu mensuel combiné',
      outflowSub: (pct) => `Besoins + Envies (${pct} du revenu)`,
      includesAutoCash: 'Inclut le reste automatique :',
      allocatedSavings: 'Épargne et placements',
      ruleTitle: 'Règle 50 / 30 / 20',
      needs: 'Besoins',
      wants: 'Envies',
      savings: 'Épargne',
    },
    budgetEditor: {
      quickPresets: 'Modèles Rapides',
      benchmarkNote: 'Repères nets mensuels approx. — France',
      chartTitle: 'Titre du Graphique',
      chartTitlePlaceholder: 'Mon Budget Mensuel — 2026',
      currency: 'Devise',
      shareSafely: 'Partage Sûr',
      privacyMode: 'Mode Privé',
      privacyTooltip: 'Remplace les montants du graphique SVG par des pourcentages (%)',
      incomeSources: 'Sources de Revenus',
      addIncomeSource: 'Ajouter un Revenu',
      newIncomeDefault: 'Revenu Supplémentaire',
      incomePlaceholder: 'ex. Salaire',
      needs: 'Besoins',
      wants: 'Envies',
      savings: 'Épargne & Placements',
      needsPlaceholder: 'ex. Loyer, Courses',
      wantsPlaceholder: 'ex. Restaurants, Voyages',
      savingsPlaceholder: 'ex. ETF, Épargne de secours',
      addNeedsItem: 'Ajouter un Besoin',
      addWantsItem: 'Ajouter une Envie',
      addSavingsItem: 'Ajouter une Épargne',
      newNeedDefault: 'Nouveau Besoin',
      newWantDefault: 'Nouvelle Envie',
      newSavingsDefault: 'Nouvelle Épargne',
      leftAfterExpenses: 'Reste après Dépenses',
      unallocatedCash: 'Solde non Alloué',
      remainingCashAuto: 'Reste Disponible (Auto)',
      autoTag: 'auto',
      deleteItem: 'Supprimer',
    },
    jobKpi: {
      responseRate: 'Taux de Réponse',
      interviewRate: 'Taux d’Entretien',
      offerConversion: 'Conversion en Offre',
      heardBack: (responded, total) => `${responded} réponses sur ${total}`,
      interviewSub: (first, finalCount) => `${first} premiers (${finalCount} finaux)`,
      offerSub: (offers, interviewPct) =>
        `${offers} ${offers === 1 ? 'offre' : 'offres'} (${interviewPct} des entretiens)`,
    },
    jobEditor: {
      quickPresets: 'Modèles Rapides',
      presets: {
        'tech-hunt-2026': 'Recherche Tech 2026 (240)',
        'internship-search': 'Recherche de Stage (85)',
      },
      chartTitle: 'Titre du Graphique',
      chartTitlePlaceholder: 'Recherche Emploi Ingénieur',
      timeframe: 'Période',
      timeframePlaceholder: 'ex. 4 Mois (2026)',
      stage1Title: '1. Candidatures & Tri',
      topOfFunnel: 'Haut de l’Entonnoir',
      totalAppsSent: 'Candidatures Envoyées',
      directRejections: 'Refus Directs (CV)',
      firstInterviews: 'Premiers Entretiens',
      noResponseGhosted: 'Sans Réponse / Ghosted',
      stage2Title: '2. Après Premiers Entretiens',
      poolLabel: 'Bassin',
      technicalRounds: 'Entretiens Techniques',
      rejectedAfterScreen: 'Refus après Échange',
      ghostedAfterScreen: 'Sans Réponse (Échange)',
      stage3Title: '3. Après Tests Techniques',
      finalRounds: 'Entretiens Finaux',
      rejectedAfterTechnical: 'Refus après Technique',
      ghostedAfterTechnical: 'Sans Réponse (Technique)',
      stage4Title: '4. Finaux & Offres',
      offersAccepted: 'Offres Acceptées',
      offersDeclined: 'Offres Déclinées',
      rejectedAfterFinal: 'Refus en Final',
      pendingAfterFinal: 'En Attente / Ghosted',
      autoSuffix: '(auto)',
    },
    nodes: {
      totalIncome: 'Revenu Total',
      totalOutflowPool: 'Flux Total',
      budgetDeficit: 'Déficit',
      needs: 'Besoins',
      wants: 'Envies',
      savings: 'Épargne',
      remainingCashAuto: 'Reste Disponible',
      fallbackIncome: 'Revenu',
      fallbackItem: 'Poste',
      applicationsSent: 'Candidatures',
      firstInterviews: '1ers Entretiens',
      directRejections: 'Refus Directs',
      noResponseGhosted: 'Sans Réponse',
      technicalRounds: 'Tests Techniques',
      rejectedScreen: 'Refus (Tri)',
      ghostedScreen: 'Ghosted (Tri)',
      finalRounds: 'Entretiens Finaux',
      rejectedTechnical: 'Refus (Tech)',
      ghostedTechnical: 'Ghosted (Tech)',
      offersReceived: 'Offres Reçues',
      rejectedFinal: 'Refus (Final)',
      pendingFinal: 'En Attente',
      offerAccepted: 'Offre Acceptée',
      offerDeclined: 'Offre Déclinée',
    },
  },
};

export function getTranslations(lang: LanguageCode): Translations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}
