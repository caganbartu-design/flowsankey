import { BudgetState, JobSearchState, LanguageCode } from '../types/flowsankey';

export interface BudgetPreset {
  id: string;
  label: string;
  badge: string;
  state: BudgetState;
}

export interface JobPreset {
  id: string;
  label: string;
  badge: string;
  state: JobSearchState;
}

export const REGIONAL_BUDGET_PRESETS: Record<LanguageCode, BudgetPreset[]> = {
  en: [
    {
      id: 'us-entry',
      label: 'Entry / Min Wage ($2,400)',
      badge: '$2,400',
      state: {
        title: 'US Entry / Min Wage Budget — 2026',
        titleKey: 'title.usEntry',
        currency: '$',
        privacyMode: false,
        incomes: [
          { id: 'inc-wages', name: 'Hourly Wages (Net)', labelKey: 'inc.hourlyWages', amount: 2150 },
          { id: 'inc-tips', name: 'Side Shift / Tips', labelKey: 'inc.sideShiftTips', amount: 250 },
        ],
        items: [
          { id: 'item-rent', name: 'Shared Rent', labelKey: 'item.sharedRent', amount: 1050, category: 'needs' },
          { id: 'item-groceries', name: 'Groceries', labelKey: 'item.groceries', amount: 300, category: 'needs' },
          { id: 'item-utilities', name: 'Utilities & Phone', labelKey: 'item.utilitiesPhone', amount: 120, category: 'needs' },
          { id: 'item-transit', name: 'Transit & Health', labelKey: 'item.transitHealth', amount: 130, category: 'needs' },
          { id: 'item-dining', name: 'Dining & Coffee', labelKey: 'item.diningCoffee', amount: 210, category: 'wants' },
          { id: 'item-subs', name: 'Subscriptions', labelKey: 'item.subscriptions', amount: 60, category: 'wants' },
          { id: 'item-fun', name: 'Entertainment', labelKey: 'item.entertainment', amount: 150, category: 'wants' },
          { id: 'item-emergency', name: 'Emergency Fund', labelKey: 'item.emergencyFund', amount: 250, category: 'savings' },
        ],
      },
    },
    {
      id: 'us-average',
      label: 'US Average ($4,600)',
      badge: '$4,600',
      state: {
        title: 'US Average Monthly Budget — 2026',
        titleKey: 'title.usAverage',
        currency: '$',
        privacyMode: false,
        incomes: [
          { id: 'inc-salary', name: 'Primary Salary', labelKey: 'inc.primarySalary', amount: 4200 },
          { id: 'inc-side', name: 'Freelance / Side Gig', labelKey: 'inc.freelanceSide', amount: 400 },
        ],
        items: [
          { id: 'item-rent', name: 'Rent / Housing', labelKey: 'item.rentHousing', amount: 1550, category: 'needs' },
          { id: 'item-groceries', name: 'Groceries', labelKey: 'item.groceries', amount: 450, category: 'needs' },
          { id: 'item-utilities', name: 'Utilities & Internet', labelKey: 'item.utilitiesInternet', amount: 210, category: 'needs' },
          { id: 'item-transit', name: 'Car, Transit & Insurance', labelKey: 'item.carTransitInsurance', amount: 290, category: 'needs' },
          { id: 'item-dining', name: 'Dining Out', labelKey: 'item.diningOut', amount: 420, category: 'wants' },
          { id: 'item-subs', name: 'Subscriptions', labelKey: 'item.subscriptions', amount: 120, category: 'wants' },
          { id: 'item-fun', name: 'Entertainment', labelKey: 'item.entertainment', amount: 240, category: 'wants' },
          { id: 'item-travel', name: 'Travel Fund', labelKey: 'item.travelFund', amount: 320, category: 'wants' },
          { id: 'item-emergency', name: 'Emergency Fund', labelKey: 'item.emergencyFund', amount: 400, category: 'savings' },
          { id: 'item-index', name: 'Index Funds (ETF)', labelKey: 'item.indexFunds', amount: 450, category: 'savings' },
        ],
      },
    },
    {
      id: 'us-tech',
      label: 'Tech Pro ($7,800)',
      badge: '$7,800',
      state: {
        title: 'Tech Pro Monthly Budget — 2026',
        titleKey: 'title.usTech',
        currency: '$',
        privacyMode: false,
        incomes: [
          { id: 'inc-base', name: 'Base Salary', labelKey: 'inc.baseSalary', amount: 6800 },
          { id: 'inc-equity', name: 'Equity / Consulting', labelKey: 'inc.equityConsulting', amount: 1000 },
        ],
        items: [
          { id: 'item-housing', name: 'Rent / Mortgage', labelKey: 'item.rentMortgage', amount: 2300, category: 'needs' },
          { id: 'item-groc', name: 'Groceries', labelKey: 'item.groceries', amount: 540, category: 'needs' },
          { id: 'item-util', name: 'Utilities & Phone', labelKey: 'item.utilitiesPhone', amount: 220, category: 'needs' },
          { id: 'item-health', name: 'Health & Insurance', labelKey: 'item.healthInsurance', amount: 240, category: 'needs' },
          { id: 'item-dining', name: 'Dining & Coffee', labelKey: 'item.diningCoffee', amount: 600, category: 'wants' },
          { id: 'item-travel', name: 'Travel', labelKey: 'item.travel', amount: 650, category: 'wants' },
          { id: 'item-fitness', name: 'Fitness & Subscriptions', labelKey: 'item.fitnessSubs', amount: 250, category: 'wants' },
          { id: 'item-shopping', name: 'Shopping', labelKey: 'item.shopping', amount: 350, category: 'wants' },
          { id: 'item-401k', name: '401(k) & Index Funds', labelKey: 'item.retirementIndex', amount: 1700, category: 'savings' },
          { id: 'item-hys', name: 'High-Yield Savings', labelKey: 'item.highYieldSavings', amount: 650, category: 'savings' },
          { id: 'item-brokerage', name: 'Brokerage', labelKey: 'item.brokerage', amount: 300, category: 'savings' },
        ],
      },
    },
  ],

  de: [
    {
      id: 'de-min',
      label: 'Mindestlohn (~1.650 €)',
      badge: '1.650 €',
      state: {
        title: 'Mindestlohn Monatsbudget — 2026',
        titleKey: 'title.deMin',
        currency: '€',
        privacyMode: false,
        incomes: [
          { id: 'inc-de-min', name: 'Nettolohn (Vollzeit)', labelKey: 'inc.netWageFullTime', amount: 1650 },
        ],
        items: [
          { id: 'item-de-rent', name: 'WG-Zimmer / Miete', labelKey: 'item.sharedRent', amount: 650, category: 'needs' },
          { id: 'item-de-food', name: 'Lebensmittel', labelKey: 'item.groceries', amount: 280, category: 'needs' },
          { id: 'item-de-util', name: 'Strom, Internet & Handy', labelKey: 'item.utilitiesPowerNetPhone', amount: 115, category: 'needs' },
          { id: 'item-de-dt', name: 'Deutschlandticket', labelKey: 'item.deutschlandticket', amount: 58, category: 'needs' },
          { id: 'item-de-cafe', name: 'Essen & Cafés', labelKey: 'item.eatingCafes', amount: 140, category: 'wants' },
          { id: 'item-de-subs', name: 'Abos & Streaming', labelKey: 'item.subsStreaming', amount: 45, category: 'wants' },
          { id: 'item-de-fun', name: 'Freizeit', labelKey: 'item.entertainment', amount: 110, category: 'wants' },
          { id: 'item-de-save', name: 'Notgroschen', labelKey: 'item.emergencyFund', amount: 180, category: 'savings' },
        ],
      },
    },
    {
      id: 'de-avg',
      label: 'Durchschnitt (2.850 €)',
      badge: '2.850 €',
      state: {
        title: 'Durchschnittliches Monatsbudget — 2026',
        titleKey: 'title.deAvg',
        currency: '€',
        privacyMode: false,
        incomes: [{ id: 'inc-de-avg', name: 'Nettogehalt', labelKey: 'inc.netSalary', amount: 2850 }],
        items: [
          { id: 'item-de-warm', name: 'Warmmiete', labelKey: 'item.warmRent', amount: 1050, category: 'needs' },
          { id: 'item-de-groc', name: 'Lebensmittel', labelKey: 'item.groceries', amount: 360, category: 'needs' },
          { id: 'item-de-gez', name: 'Strom, Internet & GEZ', labelKey: 'item.utilitiesGez', amount: 140, category: 'needs' },
          { id: 'item-de-mob', name: 'Mobilität & Versicherung', labelKey: 'item.mobilityInsurance', amount: 170, category: 'needs' },
          { id: 'item-de-rest', name: 'Restaurants & Freizeit', labelKey: 'item.restaurantsLeisure', amount: 280, category: 'wants' },
          { id: 'item-de-urlaub', name: 'Urlaubskasse', labelKey: 'item.travelFund', amount: 240, category: 'wants' },
          { id: 'item-de-sport', name: 'Fitness & Abos', labelKey: 'item.fitnessSubs', amount: 95, category: 'wants' },
          { id: 'item-de-etf', name: 'ETF-Sparplan', labelKey: 'item.indexFunds', amount: 350, category: 'savings' },
          { id: 'item-de-tages', name: 'Tagesgeld', labelKey: 'item.tagesgeld', amount: 100, category: 'savings' },
        ],
      },
    },
    {
      id: 'de-tech',
      label: 'Tech / Senior (4.800 €)',
      badge: '4.800 €',
      state: {
        title: 'Tech / Senior Budget (DE) — 2026',
        titleKey: 'title.deTech',
        currency: '€',
        privacyMode: false,
        incomes: [
          { id: 'inc-de-base', name: 'Grundgehalt (Netto)', labelKey: 'inc.baseNetSalary', amount: 4350 },
          { id: 'inc-de-bonus', name: 'Bonus / Nebenprojekt', labelKey: 'inc.bonusSideProject', amount: 450 },
        ],
        items: [
          { id: 'item-de-apt', name: 'Wohnung (Warm)', labelKey: 'item.apartmentWarm', amount: 1600, category: 'needs' },
          { id: 'item-de-bio', name: 'Lebensmittel & Haushalt', labelKey: 'item.groceriesHousehold', amount: 480, category: 'needs' },
          { id: 'item-de-net', name: 'Internet, Strom & Mobil', labelKey: 'item.utilitiesNetMobile', amount: 160, category: 'needs' },
          { id: 'item-de-ins', name: 'Versicherungen & ÖPNV', labelKey: 'item.insuranceTransit', amount: 210, category: 'needs' },
          { id: 'item-de-din', name: 'Essen & Kaffee', labelKey: 'item.diningCoffee', amount: 420, category: 'wants' },
          { id: 'item-de-trav', name: 'Reisen', labelKey: 'item.travel', amount: 480, category: 'wants' },
          { id: 'item-de-fit', name: 'Fitness & Abos', labelKey: 'item.fitnessSubs', amount: 150, category: 'wants' },
          { id: 'item-de-shop', name: 'Shopping & Technik', labelKey: 'item.shoppingTech', amount: 200, category: 'wants' },
          { id: 'item-de-port', name: 'ETF-Portfolio', labelKey: 'item.etfPortfolio', amount: 750, category: 'savings' },
          { id: 'item-de-cash', name: 'Tagesgeldkonto', labelKey: 'item.highYieldSavings', amount: 350, category: 'savings' },
        ],
      },
    },
  ],

  tr: [
    {
      id: 'tr-min',
      label: 'Asgari Ücret (₺28.000)',
      badge: '₺28.000',
      state: {
        title: 'Asgari Ücret Aylık Bütçe — 2026',
        titleKey: 'title.trMin',
        currency: '₺',
        privacyMode: false,
        incomes: [
          { id: 'inc-tr-min', name: 'Aylık Net Maaş', labelKey: 'inc.monthlyNetSalary', amount: 28000 },
        ],
        items: [
          { id: 'item-tr-kira', name: 'Kira / Paylaşımlı Ev', labelKey: 'item.sharedRent', amount: 12500, category: 'needs' },
          { id: 'item-tr-market', name: 'Market ve Gıda', labelKey: 'item.groceriesFood', amount: 6800, category: 'needs' },
          { id: 'item-tr-fatura', name: 'Faturalar ve İnternet', labelKey: 'item.utilitiesInternet', amount: 2400, category: 'needs' },
          { id: 'item-tr-ulasim', name: 'Ulaşım', labelKey: 'item.transit', amount: 1800, category: 'needs' },
          { id: 'item-tr-sosyal', name: 'Kafe ve Sosyal', labelKey: 'item.cafeSocial', amount: 1800, category: 'wants' },
          { id: 'item-tr-abone', name: 'Abonelikler', labelKey: 'item.subscriptions', amount: 500, category: 'wants' },
          { id: 'item-tr-acil', name: 'Acil Durum Fonu', labelKey: 'item.emergencyFund', amount: 1500, category: 'savings' },
        ],
      },
    },
    {
      id: 'tr-grad',
      label: 'Yeni Mezun (₺48.000)',
      badge: '₺48.000',
      state: {
        title: 'Yeni Mezun Aylık Bütçe — 2026',
        titleKey: 'title.trGrad',
        currency: '₺',
        privacyMode: false,
        incomes: [
          { id: 'inc-tr-maas', name: 'Ana Maaş', labelKey: 'inc.primarySalary', amount: 44000 },
          { id: 'inc-tr-ek', name: 'Freelance / Ek Gelir', labelKey: 'inc.freelanceSide', amount: 4000 },
        ],
        items: [
          { id: 'item-tr-rent', name: 'Kira', labelKey: 'item.rent', amount: 18000, category: 'needs' },
          { id: 'item-tr-groc', name: 'Market', labelKey: 'item.groceries', amount: 8200, category: 'needs' },
          { id: 'item-tr-util', name: 'Faturalar ve İnternet', labelKey: 'item.utilitiesInternet', amount: 2800, category: 'needs' },
          { id: 'item-tr-trans', name: 'Ulaşım ve Sağlık', labelKey: 'item.transitHealth', amount: 2500, category: 'needs' },
          { id: 'item-tr-yemek', name: 'Dışarıda Yemek', labelKey: 'item.diningOut', amount: 4500, category: 'wants' },
          { id: 'item-tr-egl', name: 'Eğlence ve Spor', labelKey: 'item.entertainmentSports', amount: 2500, category: 'wants' },
          { id: 'item-tr-subs', name: 'Abonelikler', labelKey: 'item.subscriptions', amount: 1000, category: 'wants' },
          { id: 'item-tr-fon', name: 'Altın / Fon Yatırımı', labelKey: 'item.goldFunds', amount: 5000, category: 'savings' },
          { id: 'item-tr-emerg', name: 'Acil Durum Fonu', labelKey: 'item.emergencyFund', amount: 2000, category: 'savings' },
        ],
      },
    },
    {
      id: 'tr-senior',
      label: 'Kıdemli (₺115.000)',
      badge: '₺115.000',
      state: {
        title: 'Kıdemli Uzman Bütçesi — 2026',
        titleKey: 'title.trSenior',
        currency: '₺',
        privacyMode: false,
        incomes: [
          { id: 'inc-tr-net', name: 'Net Maaş', labelKey: 'inc.netSalary', amount: 100000 },
          { id: 'inc-tr-prim', name: 'Danışmanlık / Prim', labelKey: 'inc.consultingBonus', amount: 15000 },
        ],
        items: [
          { id: 'item-tr-ev', name: 'Kira / Konut Kredisi', labelKey: 'item.rentMortgage', amount: 36000, category: 'needs' },
          { id: 'item-tr-mutfak', name: 'Market ve Mutfak', labelKey: 'item.groceriesKitchen', amount: 14000, category: 'needs' },
          { id: 'item-tr-fat', name: 'Aidat ve Faturalar', labelKey: 'item.utilitiesDues', amount: 6500, category: 'needs' },
          { id: 'item-tr-arac', name: 'Araç, Yakıt ve Sigorta', labelKey: 'item.carFuelInsurance', amount: 6500, category: 'needs' },
          { id: 'item-tr-rest', name: 'Yemek ve Kahve', labelKey: 'item.diningCoffee', amount: 9000, category: 'wants' },
          { id: 'item-tr-tatil', name: 'Tatil Fonu', labelKey: 'item.holidayFund', amount: 9000, category: 'wants' },
          { id: 'item-tr-alis', name: 'Alışveriş ve Spor', labelKey: 'item.shoppingSports', amount: 7000, category: 'wants' },
          { id: 'item-tr-borsa', name: 'Borsa / Endeks Fonu', labelKey: 'item.stocksIndex', amount: 15000, category: 'savings' },
          { id: 'item-tr-altin', name: 'Altın ve Mevduat', labelKey: 'item.goldDeposits', amount: 12000, category: 'savings' },
        ],
      },
    },
  ],

  es: [
    {
      id: 'es-smi',
      label: 'SMI (1.260 €)',
      badge: '1.260 €',
      state: {
        title: 'Presupuesto SMI (España) — 2026',
        titleKey: 'title.esSmi',
        currency: '€',
        privacyMode: false,
        incomes: [{ id: 'inc-es-smi', name: 'Salario Neto (SMI)', labelKey: 'inc.smiNet', amount: 1260 }],
        items: [
          { id: 'item-es-piso', name: 'Habitación / Alquiler', labelKey: 'item.sharedRent', amount: 550, category: 'needs' },
          { id: 'item-es-compra', name: 'Supermercado', labelKey: 'item.groceries', amount: 220, category: 'needs' },
          { id: 'item-es-luz', name: 'Luz, Agua e Internet', labelKey: 'item.utilitiesWaterNet', amount: 90, category: 'needs' },
          { id: 'item-es-trans', name: 'Abono Transporte', labelKey: 'item.transitPass', amount: 50, category: 'needs' },
          { id: 'item-es-ocio', name: 'Cafés y Ocio', labelKey: 'item.cafeSocial', amount: 125, category: 'wants' },
          { id: 'item-es-subs', name: 'Suscripciones', labelKey: 'item.subscriptions', amount: 40, category: 'wants' },
          { id: 'item-es-emerg', name: 'Fondo de Emergencia', labelKey: 'item.emergencyFund', amount: 125, category: 'savings' },
        ],
      },
    },
    {
      id: 'es-avg',
      label: 'Salario Medio (2.150 €)',
      badge: '2.150 €',
      state: {
        title: 'Presupuesto Salario Medio — 2026',
        titleKey: 'title.esAvg',
        currency: '€',
        privacyMode: false,
        incomes: [{ id: 'inc-es-avg', name: 'Salario Neto', labelKey: 'inc.netSalary', amount: 2150 }],
        items: [
          { id: 'item-es-alq', name: 'Alquiler / Hipoteca', labelKey: 'item.rentMortgage', amount: 900, category: 'needs' },
          { id: 'item-es-sup', name: 'Supermercado', labelKey: 'item.groceries', amount: 290, category: 'needs' },
          { id: 'item-es-serv', name: 'Suministros e Internet', labelKey: 'item.utilitiesInternet', amount: 120, category: 'needs' },
          { id: 'item-es-seg', name: 'Transporte y Seguro', labelKey: 'item.mobilityInsurance', amount: 90, category: 'needs' },
          { id: 'item-es-rest', name: 'Restaurantes y Tapas', labelKey: 'item.restaurantsTapas', amount: 220, category: 'wants' },
          { id: 'item-es-viaj', name: 'Escapadas y Viajes', labelKey: 'item.weekendTravel', amount: 170, category: 'wants' },
          { id: 'item-es-gim', name: 'Gimnasio y Suscripciones', labelKey: 'item.fitnessSubs', amount: 80, category: 'wants' },
          { id: 'item-es-etf', name: 'Fondos Indexados', labelKey: 'item.indexFundsPlain', amount: 180, category: 'savings' },
          { id: 'item-es-ahor', name: 'Ahorro Líquido', labelKey: 'item.liquidSavings', amount: 100, category: 'savings' },
        ],
      },
    },
    {
      id: 'es-tech',
      label: 'Tech / Senior (3.800 €)',
      badge: '3.800 €',
      state: {
        title: 'Presupuesto Tech / Senior — 2026',
        titleKey: 'title.esTech',
        currency: '€',
        privacyMode: false,
        incomes: [
          { id: 'inc-es-base', name: 'Salario Base (Neto)', labelKey: 'inc.baseNetSalary', amount: 3400 },
          { id: 'inc-es-cons', name: 'Consultoría / Bonus', labelKey: 'inc.consultingBonus', amount: 400 },
        ],
        items: [
          { id: 'item-es-viv', name: 'Vivienda', labelKey: 'item.rentHousing', amount: 1350, category: 'needs' },
          { id: 'item-es-alim', name: 'Supermercado', labelKey: 'item.groceries', amount: 360, category: 'needs' },
          { id: 'item-es-sumin', name: 'Luz, Fibra y Móvil', labelKey: 'item.utilitiesPowerNetPhone', amount: 140, category: 'needs' },
          { id: 'item-es-salud', name: 'Seguro y Transporte', labelKey: 'item.insuranceTransit', amount: 150, category: 'needs' },
          { id: 'item-es-cen', name: 'Restaurantes y Café', labelKey: 'item.diningCoffee', amount: 360, category: 'wants' },
          { id: 'item-es-viaje', name: 'Viajes', labelKey: 'item.travel', amount: 380, category: 'wants' },
          { id: 'item-es-comp', name: 'Compras y Deporte', labelKey: 'item.shoppingSports', amount: 260, category: 'wants' },
          { id: 'item-es-index', name: 'Fondos Indexados (ETF)', labelKey: 'item.indexFunds', amount: 550, category: 'savings' },
          { id: 'item-es-rem', name: 'Cuenta Remunerada', labelKey: 'item.highYieldAccount', amount: 250, category: 'savings' },
        ],
      },
    },
  ],

  fr: [
    {
      id: 'fr-smic',
      label: 'SMIC (~1 430 €)',
      badge: '1 430 €',
      state: {
        title: 'Budget Mensuel SMIC — 2026',
        titleKey: 'title.frSmic',
        currency: '€',
        privacyMode: false,
        incomes: [{ id: 'inc-fr-smic', name: 'Salaire Net (SMIC)', labelKey: 'inc.smicNet', amount: 1430 }],
        items: [
          { id: 'item-fr-loyer', name: 'Loyer / Colocation', labelKey: 'item.sharedRent', amount: 610, category: 'needs' },
          { id: 'item-fr-cours', name: 'Courses', labelKey: 'item.groceries', amount: 250, category: 'needs' },
          { id: 'item-fr-fact', name: 'Électricité, Box & Mobile', labelKey: 'item.utilitiesPowerNetPhone', amount: 100, category: 'needs' },
          { id: 'item-fr-nav', name: 'Transport (Navigo)', labelKey: 'item.transitNavigo', amount: 60, category: 'needs' },
          { id: 'item-fr-sort', name: 'Cafés & Sorties', labelKey: 'item.cafeSocial', amount: 140, category: 'wants' },
          { id: 'item-fr-abos', name: 'Abonnements', labelKey: 'item.subscriptions', amount: 40, category: 'wants' },
          { id: 'item-fr-liva', name: 'Livret A', labelKey: 'item.livretA', amount: 160, category: 'savings' },
        ],
      },
    },
    {
      id: 'fr-avg',
      label: 'Salaire Moyen (2 650 €)',
      badge: '2 650 €',
      state: {
        title: 'Budget Salaire Moyen — 2026',
        titleKey: 'title.frAvg',
        currency: '€',
        privacyMode: false,
        incomes: [{ id: 'inc-fr-avg', name: 'Salaire Net', labelKey: 'inc.netSalary', amount: 2650 }],
        items: [
          { id: 'item-fr-log', name: 'Loyer / Crédit Immo', labelKey: 'item.rentMortgage', amount: 1000, category: 'needs' },
          { id: 'item-fr-alim', name: 'Courses', labelKey: 'item.groceries', amount: 340, category: 'needs' },
          { id: 'item-fr-ener', name: 'Énergie, Fibre & Mobile', labelKey: 'item.utilitiesFiberMobile', amount: 130, category: 'needs' },
          { id: 'item-fr-assu', name: 'Transport & Mutuelle', labelKey: 'item.transitMutuelle', amount: 140, category: 'needs' },
          { id: 'item-fr-rest', name: 'Restaurants & Café', labelKey: 'item.diningCoffee', amount: 260, category: 'wants' },
          { id: 'item-fr-voy', name: 'Budget Voyages', labelKey: 'item.travelFund', amount: 220, category: 'wants' },
          { id: 'item-fr-lois', name: 'Sport & Abonnements', labelKey: 'item.fitnessSubs', amount: 105, category: 'wants' },
          { id: 'item-fr-pea', name: 'PEA / ETF', labelKey: 'item.peaEtf', amount: 250, category: 'savings' },
          { id: 'item-fr-liva2', name: 'Livret A', labelKey: 'item.livretA', amount: 150, category: 'savings' },
        ],
      },
    },
    {
      id: 'fr-tech',
      label: 'Tech / Senior (4 400 €)',
      badge: '4 400 €',
      state: {
        title: 'Budget Tech / Senior — 2026',
        titleKey: 'title.frTech',
        currency: '€',
        privacyMode: false,
        incomes: [
          { id: 'inc-fr-fixe', name: 'Salaire Fixe (Net)', labelKey: 'inc.baseNetSalary', amount: 3950 },
          { id: 'inc-fr-prime', name: 'Prime / Freelance', labelKey: 'inc.bonusFreelance', amount: 450 },
        ],
        items: [
          { id: 'item-fr-appt', name: 'Logement', labelKey: 'item.rentHousing', amount: 1500, category: 'needs' },
          { id: 'item-fr-cour2', name: 'Courses & Marché', labelKey: 'item.groceriesKitchen', amount: 450, category: 'needs' },
          { id: 'item-fr-util2', name: 'Énergie & Télécoms', labelKey: 'item.utilitiesNetMobile', amount: 160, category: 'needs' },
          { id: 'item-fr-mut2', name: 'Assurances & Transport', labelKey: 'item.insuranceTransit', amount: 190, category: 'needs' },
          { id: 'item-fr-din2', name: 'Restaurants', labelKey: 'item.diningOut', amount: 380, category: 'wants' },
          { id: 'item-fr-voy2', name: 'Voyages', labelKey: 'item.travel', amount: 420, category: 'wants' },
          { id: 'item-fr-shop2', name: 'Shopping & Culture', labelKey: 'item.shoppingCulture', amount: 300, category: 'wants' },
          { id: 'item-fr-pea2', name: 'PEA / ETF', labelKey: 'item.peaEtf', amount: 650, category: 'savings' },
          { id: 'item-fr-epar2', name: 'Épargne de Précaution', labelKey: 'item.emergencyBuffer', amount: 350, category: 'savings' },
        ],
      },
    },
  ],
};

export function getRegionalBudgetPresets(lang: LanguageCode): BudgetPreset[] {
  return REGIONAL_BUDGET_PRESETS[lang] ?? REGIONAL_BUDGET_PRESETS.en;
}

export const BUDGET_PRESETS: BudgetPreset[] = REGIONAL_BUDGET_PRESETS.en;

export const JOB_PRESETS: JobPreset[] = [
  {
    id: 'tech-hunt-2026',
    label: '2026 Tech Job Hunt (240 Apps)',
    badge: '240 Apps',
    state: {
      title: 'Software Engineer Job Search',
      titleKey: 'job.techTitle',
      timeframe: '4 Months (2026)',
      timeframeKey: 'job.techTimeframe',
      totalApps: 240,
      directRejections: 118,
      firstInterviews: 34,
      technicalInterviews: 16,
      rejectedAfterScreen: 13,
      finalRounds: 6,
      rejectedAfterTechnical: 8,
      offersAccepted: 1,
      offersDeclined: 1,
      rejectedAfterFinal: 4,
    },
  },
  {
    id: 'internship-search',
    label: 'Internship Search (85 Apps)',
    badge: '85 Apps',
    state: {
      title: 'Summer Internship Job Search',
      titleKey: 'job.internTitle',
      timeframe: '10 Weeks (2026)',
      timeframeKey: 'job.internTimeframe',
      totalApps: 85,
      directRejections: 38,
      firstInterviews: 16,
      technicalInterviews: 8,
      rejectedAfterScreen: 6,
      finalRounds: 4,
      rejectedAfterTechnical: 4,
      offersAccepted: 1,
      offersDeclined: 1,
      rejectedAfterFinal: 2,
    },
  },
];

export function cloneBudgetState(state: BudgetState): BudgetState {
  return {
    title: state.title,
    titleKey: state.titleKey,
    currency: state.currency,
    privacyMode: state.privacyMode,
    incomes: state.incomes.map((inc) => ({ ...inc })),
    items: state.items.map((item) => ({ ...item })),
  };
}

export function cloneJobState(state: JobSearchState): JobSearchState {
  return { ...state };
}

export const DEFAULT_BUDGET_STATE: BudgetState = cloneBudgetState(REGIONAL_BUDGET_PRESETS.en[1].state);
export const DEFAULT_JOB_STATE: JobSearchState = cloneJobState(JOB_PRESETS[0].state);
