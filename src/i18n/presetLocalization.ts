import { BudgetState, JobSearchState, LanguageCode } from '../types/flowsankey';

export type LocalizedLabelMap = Record<LanguageCode, string>;

export const PRESET_LABELS: Record<string, LocalizedLabelMap> = {
  // Budget preset titles (US / DE / TR / ES / FR + legacy)
  'title.usEntry': {
    en: 'US Entry / Min Wage Budget — 2026',
    de: 'US-Einstiegs- / Mindestlohnbudget — 2026',
    tr: 'ABD Giriş / Asgari Ücret Bütçesi — 2026',
    es: 'Presupuesto Salario Inicial EE. UU. — 2026',
    fr: "Budget Salaire d'Entrée É.-U. — 2026",
  },
  'title.usAverage': {
    en: 'US Average Monthly Budget — 2026',
    de: 'US-Durchschnitt Monatsbudget — 2026',
    tr: 'ABD Ortalama Aylık Bütçe — 2026',
    es: 'Presupuesto Medio EE. UU. — 2026',
    fr: 'Budget Moyen É.-U. — 2026',
  },
  'title.usTech': {
    en: 'Tech Pro Monthly Budget — 2026',
    de: 'Tech-Pro Monatsbudget — 2026',
    tr: 'Teknoloji Uzmanı Aylık Bütçe — 2026',
    es: 'Presupuesto Tech Pro — 2026',
    fr: 'Budget Tech Pro — 2026',
  },
  'title.deMin': {
    en: 'Minimum Wage Monthly Budget (DE) — 2026',
    de: 'Mindestlohn Monatsbudget — 2026',
    tr: 'Asgari Ücret Bütçesi (Almanya) — 2026',
    es: 'Presupuesto SMI (Alemania) — 2026',
    fr: 'Budget Salaire Minimum (DE) — 2026',
  },
  'title.deAvg': {
    en: 'Average Monthly Budget (DE) — 2026',
    de: 'Durchschnittliches Monatsbudget — 2026',
    tr: 'Ortalama Aylık Bütçe (Almanya) — 2026',
    es: 'Presupuesto Medio (Alemania) — 2026',
    fr: 'Budget Moyen (Allemagne) — 2026',
  },
  'title.deTech': {
    en: 'Tech / Senior Budget (DE) — 2026',
    de: 'Tech / Senior Budget (DE) — 2026',
    tr: 'Tech / Kıdemli Bütçesi (Almanya) — 2026',
    es: 'Presupuesto Tech / Senior (DE) — 2026',
    fr: 'Budget Tech / Senior (DE) — 2026',
  },
  'title.trMin': {
    en: 'Minimum Wage Budget (Turkey) — 2026',
    de: 'Mindestlohn-Budget (Türkei) — 2026',
    tr: 'Asgari Ücret Aylık Bütçe — 2026',
    es: 'Presupuesto SMI (Turquía) — 2026',
    fr: 'Budget Salaire Minimum (Turquie) — 2026',
  },
  'title.trGrad': {
    en: 'New Grad Monthly Budget (Turkey) — 2026',
    de: 'Berufseinsteiger-Budget (Türkei) — 2026',
    tr: 'Yeni Mezun Aylık Bütçe — 2026',
    es: 'Presupuesto Recién Graduado (TR) — 2026',
    fr: 'Budget Jeune Diplômé (Turquie) — 2026',
  },
  'title.trSenior': {
    en: 'Senior Specialist Budget (Turkey) — 2026',
    de: 'Senior-Budget (Türkei) — 2026',
    tr: 'Kıdemli Uzman Bütçesi — 2026',
    es: 'Presupuesto Especialista Senior (TR) — 2026',
    fr: 'Budget Profil Senior (Turquie) — 2026',
  },
  'title.esSmi': {
    en: 'Minimum Wage Budget (Spain) — 2026',
    de: 'Mindestlohn-Budget (Spanien) — 2026',
    tr: 'Asgari Ücret Bütçesi (İspanya) — 2026',
    es: 'Presupuesto SMI (España) — 2026',
    fr: 'Budget SMI (Espagne) — 2026',
  },
  'title.esAvg': {
    en: 'Average Salary Budget (Spain) — 2026',
    de: 'Durchschnittsbudget (Spanien) — 2026',
    tr: 'Ortalama Maaş Bütçesi (İspanya) — 2026',
    es: 'Presupuesto Salario Medio — 2026',
    fr: 'Budget Salaire Moyen (Espagne) — 2026',
  },
  'title.esTech': {
    en: 'Tech / Senior Budget (Spain) — 2026',
    de: 'Tech / Senior Budget (Spanien) — 2026',
    tr: 'Tech / Kıdemli Bütçesi (İspanya) — 2026',
    es: 'Presupuesto Tech / Senior — 2026',
    fr: 'Budget Tech / Senior (Espagne) — 2026',
  },
  'title.frSmic': {
    en: 'SMIC Monthly Budget (France) — 2026',
    de: 'SMIC-Monatsbudget (Frankreich) — 2026',
    tr: 'Asgari Ücret Bütçesi (Fransa) — 2026',
    es: 'Presupuesto SMIC (Francia) — 2026',
    fr: 'Budget Mensuel SMIC — 2026',
  },
  'title.frAvg': {
    en: 'Average Salary Budget (France) — 2026',
    de: 'Durchschnittsbudget (Frankreich) — 2026',
    tr: 'Ortalama Maaş Bütçesi (Fransa) — 2026',
    es: 'Presupuesto Salario Medio (Francia) — 2026',
    fr: 'Budget Salaire Moyen — 2026',
  },
  'title.frTech': {
    en: 'Tech / Senior Budget (France) — 2026',
    de: 'Tech / Senior Budget (Frankreich) — 2026',
    tr: 'Tech / Kıdemli Bütçesi (Fransa) — 2026',
    es: 'Presupuesto Tech / Senior (Francia) — 2026',
    fr: 'Budget Tech / Senior — 2026',
  },
  'title.legacyNewGrad': {
    en: 'New Grad Monthly Budget — 2026',
    de: 'Berufseinsteiger Monatsbudget — 2026',
    tr: 'Yeni Mezun Aylık Bütçe — 2026',
    es: 'Presupuesto Recién Graduado — 2026',
    fr: 'Budget Jeune Diplômé — 2026',
  },
  'title.legacyTechPro': {
    en: 'Tech Professional Monthly Budget — 2026',
    de: 'Tech-Spezialist Monatsbudget — 2026',
    tr: 'Teknoloji Uzmanı Aylık Bütçe — 2026',
    es: 'Presupuesto Profesional Tech — 2026',
    fr: 'Budget Profil Tech — 2026',
  },
  'title.legacyStudent': {
    en: 'Student Monthly Budget — 2026',
    de: 'Studenten-Monatsbudget — 2026',
    tr: 'Öğrenci Aylık Bütçe — 2026',
    es: 'Presupuesto Estudiante — 2026',
    fr: 'Budget Étudiant — 2026',
  },

  // Income source labels
  'inc.hourlyWages': {
    en: 'Hourly Wages (Net)',
    de: 'Stundenlohn (Netto)',
    tr: 'Saatlik Ücret (Net)',
    es: 'Salario por Horas (Neto)',
    fr: 'Salaire Horaire (Net)',
  },
  'inc.sideShiftTips': {
    en: 'Side Shift / Tips',
    de: 'Nebenjob / Trinkgeld',
    tr: 'Ek Vardiya / Bahşiş',
    es: 'Turnos Extra / Propinas',
    fr: 'Heures Supp. / Pourboires',
  },
  'inc.primarySalary': {
    en: 'Primary Salary',
    de: 'Hauptgehalt',
    tr: 'Ana Maaş',
    es: 'Salario Principal',
    fr: 'Salaire Principal',
  },
  'inc.freelanceSide': {
    en: 'Freelance / Side Gig',
    de: 'Freelance / Nebenjob',
    tr: 'Freelance / Ek Gelir',
    es: 'Freelance / Extra',
    fr: 'Freelance / Extra',
  },
  'inc.baseSalary': {
    en: 'Base Salary',
    de: 'Grundgehalt',
    tr: 'Temel Maaş',
    es: 'Salario Base',
    fr: 'Salaire de Base',
  },
  'inc.equityConsulting': {
    en: 'Equity / Consulting',
    de: 'Aktien / Beratung',
    tr: 'Hisse / Danışmanlık',
    es: 'Acciones / Consultoría',
    fr: 'Actions / Conseil',
  },
  'inc.netWageFullTime': {
    en: 'Full-Time Net Wage',
    de: 'Nettolohn (Vollzeit)',
    tr: 'Tam Zamanlı Net Ücret',
    es: 'Salario Neto (Jornada Completa)',
    fr: 'Salaire Net (Temps Plein)',
  },
  'inc.netSalary': {
    en: 'Net Salary',
    de: 'Nettogehalt',
    tr: 'Net Maaş',
    es: 'Salario Neto',
    fr: 'Salaire Net',
  },
  'inc.baseNetSalary': {
    en: 'Base Salary (Net)',
    de: 'Grundgehalt (Netto)',
    tr: 'Temel Maaş (Net)',
    es: 'Salario Base (Neto)',
    fr: 'Salaire Fixe (Net)',
  },
  'inc.bonusSideProject': {
    en: 'Bonus / Side Project',
    de: 'Bonus / Nebenprojekt',
    tr: 'Prim / Yan Proje',
    es: 'Bonus / Proyecto Extra',
    fr: 'Prime / Projet Annexe',
  },
  'inc.monthlyNetSalary': {
    en: 'Monthly Net Salary',
    de: 'Monatliches Nettogehalt',
    tr: 'Aylık Net Maaş',
    es: 'Salario Mensual Neto',
    fr: 'Salaire Mensuel Net',
  },
  'inc.consultingBonus': {
    en: 'Consulting / Bonus',
    de: 'Beratung / Bonus',
    tr: 'Danışmanlık / Prim',
    es: 'Consultoría / Bonus',
    fr: 'Conseil / Prime',
  },
  'inc.smiNet': {
    en: 'Net Minimum Wage (SMI)',
    de: 'Netto-Mindestlohn (SMI)',
    tr: 'Net Asgari Ücret (SMI)',
    es: 'Salario Neto (SMI)',
    fr: 'Salaire Net (SMI)',
  },
  'inc.smicNet': {
    en: 'Net Minimum Wage (SMIC)',
    de: 'Netto-Mindestlohn (SMIC)',
    tr: 'Net Asgari Ücret (SMIC)',
    es: 'Salario Neto (SMIC)',
    fr: 'Salaire Net (SMIC)',
  },
  'inc.bonusFreelance': {
    en: 'Bonus / Freelance',
    de: 'Prämie / Freelance',
    tr: 'Prim / Freelance',
    es: 'Bonus / Freelance',
    fr: 'Prime / Freelance',
  },
  'inc.partTimeJob': {
    en: 'Part-Time Job',
    de: 'Teilzeitjob',
    tr: 'Yarı Zamanlı İş',
    es: 'Trabajo Medio Tiempo',
    fr: 'Emploi Temps Partiel',
  },
  'inc.scholarshipFamily': {
    en: 'Scholarship / Family',
    de: 'Stipendium / Familie',
    tr: 'Burs / Aile Desteği',
    es: 'Beca / Apoyo Familiar',
    fr: 'Bourse / Famille',
  },
  'inc.additional': {
    en: 'Additional Income',
    de: 'Zusätzliches Einkommen',
    tr: 'Ek Gelir',
    es: 'Ingreso Adicional',
    fr: 'Revenu Supplémentaire',
  },

  // Needs line items
  'item.sharedRent': {
    en: 'Shared Rent',
    de: 'WG-Zimmer / Miete',
    tr: 'Kira / Paylaşımlı Ev',
    es: 'Habitación / Alquiler',
    fr: 'Loyer / Colocation',
  },
  'item.rent': {
    en: 'Rent',
    de: 'Miete',
    tr: 'Kira',
    es: 'Alquiler',
    fr: 'Loyer',
  },
  'item.rentHousing': {
    en: 'Rent / Housing',
    de: 'Wohnung / Miete',
    tr: 'Kira / Konut',
    es: 'Vivienda',
    fr: 'Logement',
  },
  'item.rentMortgage': {
    en: 'Rent / Mortgage',
    de: 'Miete / Kredit',
    tr: 'Kira / Konut Kredisi',
    es: 'Alquiler / Hipoteca',
    fr: 'Loyer / Crédit Immo',
  },
  'item.warmRent': {
    en: 'Rent (Utilities Incl.)',
    de: 'Warmmiete',
    tr: 'Kira (Aidat Dahil)',
    es: 'Alquiler (Gastos Incl.)',
    fr: 'Loyer Charges Comprises',
  },
  'item.apartmentWarm': {
    en: 'Apartment (Utilities Incl.)',
    de: 'Wohnung (Warm)',
    tr: 'Ev Kirası (Aidat Dahil)',
    es: 'Piso (Gastos Incl.)',
    fr: 'Appartement (Charges Incl.)',
  },
  'item.sharedDorm': {
    en: 'Shared Dorm / Rent',
    de: 'WG-Zimmer / Wohnheim',
    tr: 'Yurt / Paylaşımlı Kira',
    es: 'Residencia / Alquiler',
    fr: 'Logement / Coloc',
  },
  'item.groceries': {
    en: 'Groceries',
    de: 'Lebensmittel',
    tr: 'Market',
    es: 'Supermercado',
    fr: 'Courses',
  },
  'item.groceriesFood': {
    en: 'Groceries & Food',
    de: 'Lebensmittel & Essen',
    tr: 'Market ve Gıda',
    es: 'Supermercado y Comida',
    fr: 'Courses & Alimentation',
  },
  'item.groceriesHousehold': {
    en: 'Groceries & Household',
    de: 'Lebensmittel & Haushalt',
    tr: 'Market ve Ev İhtiyaçları',
    es: 'Supermercado y Hogar',
    fr: 'Courses & Maison',
  },
  'item.groceriesKitchen': {
    en: 'Groceries & Kitchen',
    de: 'Lebensmittel & Küche',
    tr: 'Market ve Mutfak',
    es: 'Supermercado y Cocina',
    fr: 'Courses & Marché',
  },
  'item.utilitiesPhone': {
    en: 'Utilities & Phone',
    de: 'Strom & Mobilfunk',
    tr: 'Faturalar ve Telefon',
    es: 'Servicios y Teléfono',
    fr: 'Factures & Téléphone',
  },
  'item.utilitiesInternet': {
    en: 'Utilities & Internet',
    de: 'Nebenkosten & Internet',
    tr: 'Faturalar ve İnternet',
    es: 'Suministros e Internet',
    fr: 'Factures & Internet',
  },
  'item.utilitiesPowerNetPhone': {
    en: 'Power, Internet & Phone',
    de: 'Strom, Internet & Handy',
    tr: 'Elektrik, İnternet ve Mobil',
    es: 'Luz, Fibra y Móvil',
    fr: 'Électricité, Box & Mobile',
  },
  'item.utilitiesGez': {
    en: 'Power, Internet & Media Fee',
    de: 'Strom, Internet & GEZ',
    tr: 'Elektrik, İnternet ve Vergi',
    es: 'Luz, Internet y Tasas',
    fr: 'Énergie, Fibre & Redevance',
  },
  'item.utilitiesNetMobile': {
    en: 'Internet, Power & Mobile',
    de: 'Internet, Strom & Mobil',
    tr: 'İnternet, Elektrik ve Mobil',
    es: 'Internet, Luz y Móvil',
    fr: 'Énergie & Télécoms',
  },
  'item.utilitiesDues': {
    en: 'Dues & Utilities',
    de: 'Nebenkosten & Hausgeld',
    tr: 'Aidat ve Faturalar',
    es: 'Comunidad y Suministros',
    fr: 'Charges & Factures',
  },
  'item.utilitiesWaterNet': {
    en: 'Power, Water & Internet',
    de: 'Strom, Wasser & Internet',
    tr: 'Elektrik, Su ve İnternet',
    es: 'Luz, Agua e Internet',
    fr: 'Électricité, Eau & Box',
  },
  'item.utilitiesFiberMobile': {
    en: 'Energy, Fiber & Mobile',
    de: 'Energie, Glasfaser & Mobil',
    tr: 'Enerji, Fiber ve Mobil',
    es: 'Energía, Fibra y Móvil',
    fr: 'Énergie, Fibre & Mobile',
  },
  'item.transitHealth': {
    en: 'Transit & Health',
    de: 'ÖPNV & Gesundheit',
    tr: 'Ulaşım ve Sağlık',
    es: 'Transporte y Salud',
    fr: 'Transport & Santé',
  },
  'item.carTransitInsurance': {
    en: 'Car, Transit & Insurance',
    de: 'Auto, ÖPNV & Versicherung',
    tr: 'Araç, Ulaşım ve Sigorta',
    es: 'Coche, Transporte y Seguro',
    fr: 'Auto, Transport & Assurance',
  },
  'item.healthInsurance': {
    en: 'Health & Insurance',
    de: 'Gesundheit & Versicherung',
    tr: 'Sağlık ve Sigorta',
    es: 'Salud y Seguro',
    fr: 'Santé & Assurance',
  },
  'item.deutschlandticket': {
    en: 'Deutschlandticket (Transit)',
    de: 'Deutschlandticket',
    tr: 'Deutschlandticket (Ulaşım)',
    es: 'Abono Deutschlandticket',
    fr: 'Pass Deutschlandticket',
  },
  'item.mobilityInsurance': {
    en: 'Mobility & Insurance',
    de: 'Mobilität & Versicherung',
    tr: 'Ulaşım ve Sigorta',
    es: 'Transporte y Seguro',
    fr: 'Transport & Assurance',
  },
  'item.insuranceTransit': {
    en: 'Insurance & Transit',
    de: 'Versicherungen & ÖPNV',
    tr: 'Sigorta ve Toplu Taşıma',
    es: 'Seguro y Transporte',
    fr: 'Assurances & Transport',
  },
  'item.transit': {
    en: 'Transit',
    de: 'ÖPNV / Nahverkehr',
    tr: 'Ulaşım',
    es: 'Transporte',
    fr: 'Transport',
  },
  'item.carFuelInsurance': {
    en: 'Car, Fuel & Insurance',
    de: 'Auto, Sprit & Versicherung',
    tr: 'Araç, Yakıt ve Sigorta',
    es: 'Coche, Gasolina y Seguro',
    fr: 'Auto, Carburant & Assurance',
  },
  'item.transitPass': {
    en: 'Transit Pass',
    de: 'Nahverkehrsticket',
    tr: 'Ulaşım Kartı',
    es: 'Abono Transporte',
    fr: 'Carte de Transport',
  },
  'item.transitNavigo': {
    en: 'Transit (Navigo)',
    de: 'ÖPNV (Navigo)',
    tr: 'Ulaşım (Navigo)',
    es: 'Transporte (Navigo)',
    fr: 'Transport (Navigo)',
  },
  'item.transitMutuelle': {
    en: 'Transit & Health Plan',
    de: 'ÖPNV & Zusatzversicherung',
    tr: 'Ulaşım ve Özel Sağlık',
    es: 'Transporte y Mutua',
    fr: 'Transport & Mutuelle',
  },

  // Wants line items
  'item.diningCoffee': {
    en: 'Dining & Coffee',
    de: 'Essen & Kaffee',
    tr: 'Yemek ve Kahve',
    es: 'Restaurantes y Café',
    fr: 'Restaurants & Café',
  },
  'item.diningOut': {
    en: 'Dining Out',
    de: 'Auswärts essen',
    tr: 'Dışarıda Yemek',
    es: 'Comer Fuera',
    fr: 'Restaurants',
  },
  'item.eatingCafes': {
    en: 'Dining & Cafés',
    de: 'Essen & Cafés',
    tr: 'Kafe ve Yemek',
    es: 'Cafés y Comida',
    fr: 'Cafés & Restos',
  },
  'item.restaurantsLeisure': {
    en: 'Restaurants & Leisure',
    de: 'Restaurants & Freizeit',
    tr: 'Restoran ve Eğlence',
    es: 'Restaurantes y Ocio',
    fr: 'Restaurants & Loisirs',
  },
  'item.restaurantsTapas': {
    en: 'Restaurants & Tapas',
    de: 'Restaurants & Tapas',
    tr: 'Restoran ve Atıştırmalık',
    es: 'Restaurantes y Tapas',
    fr: 'Restaurants & Tapas',
  },
  'item.cafeSocial': {
    en: 'Cafes & Social',
    de: 'Cafés & Soziales',
    tr: 'Kafe ve Sosyal',
    es: 'Cafés y Ocio',
    fr: 'Cafés & Sorties',
  },
  'item.subscriptions': {
    en: 'Subscriptions',
    de: 'Abonnements',
    tr: 'Abonelikler',
    es: 'Suscripciones',
    fr: 'Abonnements',
  },
  'item.subsStreaming': {
    en: 'Subscriptions & Streaming',
    de: 'Abos & Streaming',
    tr: 'Abonelik ve Yayın',
    es: 'Suscripciones y Streaming',
    fr: 'Abonnements & Streaming',
  },
  'item.entertainment': {
    en: 'Entertainment',
    de: 'Freizeit',
    tr: 'Eğlence',
    es: 'Entretenimiento',
    fr: 'Loisirs',
  },
  'item.entertainmentSports': {
    en: 'Entertainment & Sports',
    de: 'Freizeit & Sport',
    tr: 'Eğlence ve Spor',
    es: 'Ocio y Deporte',
    fr: 'Loisirs & Sport',
  },
  'item.travelFund': {
    en: 'Travel Fund',
    de: 'Urlaubskasse',
    tr: 'Seyahat Fonu',
    es: 'Fondo de Viaje',
    fr: 'Budget Voyages',
  },
  'item.travel': {
    en: 'Travel',
    de: 'Reisen',
    tr: 'Seyahat',
    es: 'Viajes',
    fr: 'Voyages',
  },
  'item.weekendTravel': {
    en: 'Getaways & Travel',
    de: 'Kurztrips & Reisen',
    tr: 'Gezi ve Seyahat',
    es: 'Escapadas y Viajes',
    fr: 'Escapades & Voyages',
  },
  'item.holidayFund': {
    en: 'Vacation Fund',
    de: 'Urlaubsfonds',
    tr: 'Tatil Fonu',
    es: 'Fondo de Vacaciones',
    fr: 'Budget Vacances',
  },
  'item.fitnessSubs': {
    en: 'Fitness & Subscriptions',
    de: 'Fitness & Abos',
    tr: 'Spor ve Abonelikler',
    es: 'Gimnasio y Suscripciones',
    fr: 'Sport & Abonnements',
  },
  'item.shopping': {
    en: 'Shopping',
    de: 'Einkäufe',
    tr: 'Alışveriş',
    es: 'Compras',
    fr: 'Shopping',
  },
  'item.shoppingTech': {
    en: 'Shopping & Tech',
    de: 'Shopping & Technik',
    tr: 'Alışveriş ve Teknoloji',
    es: 'Compras y Tecnología',
    fr: 'Shopping & Tech',
  },
  'item.shoppingSports': {
    en: 'Shopping & Sports',
    de: 'Shopping & Sport',
    tr: 'Alışveriş ve Spor',
    es: 'Compras y Deporte',
    fr: 'Shopping & Sport',
  },
  'item.shoppingCulture': {
    en: 'Shopping & Culture',
    de: 'Shopping & Kultur',
    tr: 'Alışveriş ve Kültür',
    es: 'Compras y Cultura',
    fr: 'Shopping & Culture',
  },
  'item.booksMisc': {
    en: 'Books & Misc',
    de: 'Bücher & Sonstiges',
    tr: 'Kitap ve Diğer',
    es: 'Libros y Varios',
    fr: 'Livres & Divers',
  },

  // Savings line items
  'item.emergencyFund': {
    en: 'Emergency Fund',
    de: 'Notgroschen',
    tr: 'Acil Durum Fonu',
    es: 'Fondo de Emergencia',
    fr: "Fonds d'Urgence",
  },
  'item.emergencyBuffer': {
    en: 'Emergency Buffer',
    de: 'Reservepuffer',
    tr: 'Acil Durum Tamponu',
    es: 'Colchón de Emergencia',
    fr: 'Épargne de Précaution',
  },
  'item.indexFunds': {
    en: 'Index Funds (ETF)',
    de: 'ETF-Sparplan',
    tr: 'Endeks Fonları (ETF)',
    es: 'Fondos Indexados (ETF)',
    fr: 'Fonds Indiciels (ETF)',
  },
  'item.indexFundsPlain': {
    en: 'Index Funds',
    de: 'Indexfonds',
    tr: 'Endeks Fonları',
    es: 'Fondos Indexados',
    fr: 'Fonds Indiciels',
  },
  'item.retirementIndex': {
    en: '401(k) & Index Funds',
    de: 'Altersvorsorge & ETF',
    tr: 'Emeklilik ve Endeks Fonu',
    es: 'Jubilación y Fondos',
    fr: 'Retraite & ETF',
  },
  'item.highYieldSavings': {
    en: 'High-Yield Savings',
    de: 'Tagesgeldkonto',
    tr: 'Yüksek Getirili Mevduat',
    es: 'Ahorro Alto Rendimiento',
    fr: "Livret d'Épargne",
  },
  'item.brokerage': {
    en: 'Brokerage',
    de: 'Wertpapierdepot',
    tr: 'Yatırım Hesabı',
    es: 'Cuenta de Inversión',
    fr: 'Compte-Titres',
  },
  'item.tagesgeld': {
    en: 'Savings Account',
    de: 'Tagesgeld',
    tr: 'Vadeli Mevduat',
    es: 'Cuenta de Ahorro',
    fr: 'Compte Épargne',
  },
  'item.etfPortfolio': {
    en: 'ETF Portfolio',
    de: 'ETF-Portfolio',
    tr: 'ETF Portföyü',
    es: 'Cartera ETF',
    fr: 'Portefeuille ETF',
  },
  'item.goldFunds': {
    en: 'Gold / Fund Investments',
    de: 'Gold / Fondsanlage',
    tr: 'Altın / Fon Yatırımı',
    es: 'Oro / Fondos',
    fr: 'Or / Fonds',
  },
  'item.stocksIndex': {
    en: 'Stocks / Index Fund',
    de: 'Aktien / Indexfonds',
    tr: 'Borsa / Endeks Fonu',
    es: 'Bolsa / Fondos Indexados',
    fr: 'Actions / ETF',
  },
  'item.goldDeposits': {
    en: 'Gold & Deposits',
    de: 'Gold & Einlagen',
    tr: 'Altın ve Mevduat',
    es: 'Oro y Depósitos',
    fr: 'Or & Dépôts',
  },
  'item.liquidSavings': {
    en: 'Liquid Savings',
    de: 'Liquide Rücklage',
    tr: 'Likit Tasarruf',
    es: 'Ahorro Líquido',
    fr: 'Épargne Liquide',
  },
  'item.highYieldAccount': {
    en: 'Interest Account',
    de: 'Zinskonto',
    tr: 'Getirili Hesap',
    es: 'Cuenta Remunerada',
    fr: 'Compte Rémunéré',
  },
  'item.livretA': {
    en: 'Livret A Savings',
    de: 'Livret A Sparkonto',
    tr: 'Livret A Tasarruf',
    es: 'Cuenta Livret A',
    fr: 'Livret A',
  },
  'item.peaEtf': {
    en: 'PEA / ETF',
    de: 'Aktiensparplan / ETF',
    tr: 'Hisse / ETF (PEA)',
    es: 'Plan Acciones / ETF',
    fr: 'PEA / ETF',
  },

  // Default new-item labels
  'item.newNeed': {
    en: 'New Need',
    de: 'Neue Ausgabe',
    tr: 'Yeni İhtiyaç',
    es: 'Nueva Necesidad',
    fr: 'Nouveau Besoin',
  },
  'item.newWant': {
    en: 'New Want',
    de: 'Neuer Wunsch',
    tr: 'Yeni İstek',
    es: 'Nuevo Deseo',
    fr: 'Nouvelle Envie',
  },
  'item.newSavings': {
    en: 'New Savings',
    de: 'Neuer Sparposten',
    tr: 'Yeni Tasarruf',
    es: 'Nuevo Ahorro',
    fr: 'Nouvelle Épargne',
  },

  // Job Search preset titles & timeframes
  'job.techTitle': {
    en: 'Software Engineer Job Search',
    de: 'Software-Ingenieur Jobsuche',
    tr: 'Yazılım Mühendisi İş Arama',
    es: 'Búsqueda de Empleo Software',
    fr: 'Recherche Emploi Ingénieur',
  },
  'job.techTimeframe': {
    en: '4 Months (2026)',
    de: '4 Monate (2026)',
    tr: '4 Ay (2026)',
    es: '4 Meses (2026)',
    fr: '4 Mois (2026)',
  },
  'job.internTitle': {
    en: 'Summer Internship Job Search',
    de: 'Sommerpraktikum Jobsuche',
    tr: 'Yaz Stajı İş Arama',
    es: 'Búsqueda de Prácticas de Verano',
    fr: "Recherche de Stage d'Été",
  },
  'job.internTimeframe': {
    en: '10 Weeks (2026)',
    de: '10 Wochen (2026)',
    tr: '10 Hafta (2026)',
    es: '10 Semanas (2026)',
    fr: '10 Semaines (2026)',
  },
};

const TEXT_TO_KEY = new Map<string, string>();

for (const [key, labels] of Object.entries(PRESET_LABELS)) {
  for (const text of Object.values(labels)) {
    const trimmed = text.trim();
    TEXT_TO_KEY.set(trimmed.toLowerCase(), key);
    TEXT_TO_KEY.set(trimmed.toLocaleLowerCase('tr-TR'), key);
  }
}

export function getPresetLabel(key: string, lang: LanguageCode): string | undefined {
  return PRESET_LABELS[key]?.[lang];
}

export function findLabelKeyByText(text: string): string | undefined {
  const trimmed = text.trim();
  if (!trimmed) return undefined;
  return (
    TEXT_TO_KEY.get(trimmed.toLowerCase()) ??
    TEXT_TO_KEY.get(trimmed.toLocaleLowerCase('tr-TR'))
  );
}

export function localizeBudgetState(
  state: BudgetState,
  targetLang: LanguageCode
): BudgetState {
  const resolvedTitleKey = state.titleKey ?? findLabelKeyByText(state.title);
  const nextTitle = resolvedTitleKey
    ? (getPresetLabel(resolvedTitleKey, targetLang) ?? state.title)
    : state.title;

  return {
    ...state,
    title: nextTitle,
    titleKey: resolvedTitleKey,
    incomes: state.incomes.map((inc) => {
      const resolvedKey = inc.labelKey ?? findLabelKeyByText(inc.name);
      const nextName = resolvedKey
        ? (getPresetLabel(resolvedKey, targetLang) ?? inc.name)
        : inc.name;
      return {
        ...inc,
        name: nextName,
        labelKey: resolvedKey,
      };
    }),
    items: state.items.map((item) => {
      const resolvedKey = item.labelKey ?? findLabelKeyByText(item.name);
      const nextName = resolvedKey
        ? (getPresetLabel(resolvedKey, targetLang) ?? item.name)
        : item.name;
      return {
        ...item,
        name: nextName,
        labelKey: resolvedKey,
      };
    }),
  };
}

export function localizeJobState(
  state: JobSearchState,
  targetLang: LanguageCode
): JobSearchState {
  const resolvedTitleKey = state.titleKey ?? findLabelKeyByText(state.title);
  const nextTitle = resolvedTitleKey
    ? (getPresetLabel(resolvedTitleKey, targetLang) ?? state.title)
    : state.title;

  const resolvedTimeframeKey = state.timeframeKey ?? findLabelKeyByText(state.timeframe);
  const nextTimeframe = resolvedTimeframeKey
    ? (getPresetLabel(resolvedTimeframeKey, targetLang) ?? state.timeframe)
    : state.timeframe;

  return {
    ...state,
    title: nextTitle,
    titleKey: resolvedTitleKey,
    timeframe: nextTimeframe,
    timeframeKey: resolvedTimeframeKey,
  };
}
