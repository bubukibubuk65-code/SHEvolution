import {
  FailureReason,
  LanguageCode,
  ReferralStatus,
  ServiceCategory,
  VerificationStatus,
} from '../types/domain';

export interface TranslationBundle {
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    finder: string;
    privacy: string;
    provider: string;
    browseSupport: string;
    exitProvider: string;
  };
  demoBanner: {
    label: string;
    description: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustCaption: string;
    howItWorksTitle: string;
    howItWorksIntro: string;
    steps: Array<{ num: string; title: string; body: string }>;
    categoriesTitle: string;
    categoriesSubtitle: string;
    privacyStripTitle: string;
    privacyStripBody: string;
    privacyStripLink: string;
  };
  categories: Record<ServiceCategory, string>;
  categoryDescriptions: Record<ServiceCategory, string>;
  verification: Record<VerificationStatus, string>;
  referralStatuses: Record<ReferralStatus, string>;
  failureReasons: Record<FailureReason, string>;
  finder: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    allRegions: string;
    allTowns: string;
    allLanguages: string;
    filterFree: string;
    filterWheelchair: string;
    filterRemote: string;
    resetFilters: string;
    resultsCount: string;
    viewDetails: string;
    cannotAccessShort: string;
    emptyTitle: string;
    emptyBody: string;
    lastVerifiedPrefix: string;
  };
  details: {
    backToFinder: string;
    demoRecordNotice: string;
    regionTown: string;
    languagesSupported: string;
    contactMethod: string;
    operatingHours: string;
    accessibilityTitle: string;
    verificationTitle: string;
    lastVerified: string;
    cannotAccessBtn: string;
    prepareReferralBtn: string;
    wheelchairYes: string;
    wheelchairNo: string;
    freeYes: string;
    remoteYes: string;
    walkInYes: string;
    signLangYes: string;
    verificationExplain: string;
  };
  deadEnd: {
    title: string;
    subtitle: string;
    reasonPrompt: string;
    preferredLangPrompt: string;
    anyLanguage: string;
    whyItMatches: string;
    inspectAlternative: string;
    markAlsoUnavailable: string;
    excludedNotice: string;
    noMatchTitle: string;
    resetExcluded: string;
    backToFinder: string;
  };
  privacy: {
    title: string;
    subtitle: string;
    anonymousTitle: string;
    anonymousBody: string;
    consentTitle: string;
    consentBody: string;
    minimalDataTitle: string;
    minimalDataBody: string;
    sharedDeviceTitle: string;
    sharedDeviceBody: string;
    limitationsTitle: string;
    limitationsBody: string;
  };
  consentModal: {
    title: string;
    demoWarning: string;
    sharedWithLabel: string;
    whatIsSharedTitle: string;
    whatIsNotShared: string;
    preferredLangLabel: string;
    safeContactLabel: string;
    safeContactPlaceholder: string;
    optionalContextLabel: string;
    optionalContextPlaceholder: string;
    checkboxLabel: string;
    submitBtn: string;
    cancelBtn: string;
    successTitle: string;
    successBody: string;
    viewInProviderBtn: string;
  };
  provider: {
    badge: string;
    title: string;
    subtitle: string;
    tabServices: string;
    tabReferrals: string;
    addServiceBtn: string;
    resetDemoBtn: string;
    totalRecords: string;
    verifiedRecords: string;
    needsReviewRecords: string;
    demoReferralsCount: string;
    tableService: string;
    tableLocation: string;
    tableCategory: string;
    tableStatus: string;
    tableVerifiedDate: string;
    tableActions: string;
    markVerifiedToday: string;
    editBtn: string;
    deleteBtn: string;
    referralsEmpty: string;
    acknowledgeBtn: string;
    markFollowedUpBtn: string;
    formTitleAdd: string;
    formTitleEdit: string;
    saveRecord: string;
    cancel: string;
  };
  footer: {
    notice: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandName: 'SHEVOLUTION',
    tagline: 'Her Safety. Her Voice. Her Revolution.',
    nav: {
      home: 'Home',
      finder: 'Support Finder',
      privacy: 'Privacy & Consent',
      provider: 'Provider Portal',
      browseSupport: 'Browse Support',
      exitProvider: 'Public Site',
    },
    demoBanner: {
      label: 'DEMO DATA',
      description:
        'All service listings, phone numbers, and referrals shown here are fictional Ethiopian examples for demonstration. No real organizations participate and availability is not live.',
    },
    landing: {
      heroTitle: 'Find support pathways that do not stop at the first closed door.',
      heroSubtitle:
        'SHEVOLUTION helps women and girls in Ethiopia explore healthcare, legal aid, counseling, safe accommodation, and general support—and immediately discover suited alternatives when a first service is unreachable or unsuitable.',
      primaryCta: 'Browse Support',
      secondaryCta: 'Read Privacy & Consent',
      trustCaption:
        'Anonymous browsing · English and Amharic · Built around the Never a Dead End pathway.',
      howItWorksTitle: 'How Never a Dead End works',
      howItWorksIntro:
        'Searching for help can fail when a phone goes unanswered, a clinic is too far, or a barrier blocks access. Instead of leaving you at a dead end, SHEVOLUTION helps you pivot immediately.',
      steps: [
        {
          num: '01.',
          title: 'Browse anonymously by need and location',
          body: 'Filter fictional demonstration services by category, Ethiopian region and town, supported languages, and physical or remote accessibility without creating an account.',
        },
        {
          num: '02.',
          title: 'Review clear accessibility and verification dates',
          body: 'Every service profile shows languages spoken, contact methods, cost and step-free access notes, and when the record was last verified.',
        },
        {
          num: '03.',
          title: 'Trigger Never a Dead End if a service cannot be reached',
          body: 'Select "I cannot access this service" to see ranked alternatives that exclude the failed option and explain clearly why each alternative fits.',
        },
      ],
      categoriesTitle: 'Explore support categories',
      categoriesSubtitle:
        'Select any category below to open the Support Finder pre-filtered to that area.',
      privacyStripTitle: 'Your privacy and device awareness matter',
      privacyStripBody:
        'Browse without an account or personal details. Referrals are simulated in this demo and require explicit consent showing exactly what is shared and with whom. Please note that shared phones or browsers can still keep local history.',
      privacyStripLink: 'Review full consent & privacy guide',
    },
    categories: {
      [ServiceCategory.Healthcare]: 'Healthcare',
      [ServiceCategory.LegalSupport]: 'Legal Support',
      [ServiceCategory.Counseling]: 'Counseling',
      [ServiceCategory.SafeAccommodation]: 'Safe Accommodation',
      [ServiceCategory.GeneralSupport]: 'General Support',
    },
    categoryDescriptions: {
      [ServiceCategory.Healthcare]:
        'Confidential nursing care, primary clinics, and reproductive health guidance.',
      [ServiceCategory.LegalSupport]:
        'Rights orientation, protective documentation help, and pro-bono legal advice.',
      [ServiceCategory.Counseling]:
        'Psychosocial listening centers, emotional recovery, and phone counseling.',
      [ServiceCategory.SafeAccommodation]:
        'Transitional safe stay options with pre-intake screening and daily essentials.',
      [ServiceCategory.GeneralSupport]:
        'Multilingual community desks and warm coordination across local services.',
    },
    verification: {
      [VerificationStatus.Verified]: 'Verified (Demo)',
      [VerificationStatus.NeedsReview]: 'Needs Re-verification',
      [VerificationStatus.TemporarilyUnavailable]: 'Temporarily Unavailable',
    },
    referralStatuses: {
      [ReferralStatus.PendingReview]: 'Pending Demo Review',
      [ReferralStatus.Acknowledged]: 'Acknowledged (Demo)',
      [ReferralStatus.FollowedUp]: 'Followed Up (Demo)',
    },
    failureReasons: {
      [FailureReason.Unreachable]: 'Line unreachable or no answer',
      [FailureReason.TooFarOrClosed]: 'Too far away or closed right now',
      [FailureReason.LanguageBarrier]: 'Language I need is not supported',
      [FailureReason.AccessibilityBarrier]: 'Physical or cost accessibility barrier',
      [FailureReason.PreferAnotherOption]: 'Prefer a different option',
    },
    finder: {
      title: 'Support Finder',
      subtitle:
        'Search fictional Ethiopian support records by category, region, town, language, and accessibility.',
      searchPlaceholder: 'Search by service name, town, language, or support need...',
      allCategories: 'All Categories',
      allRegions: 'All Regions',
      allTowns: 'All Towns',
      allLanguages: 'Any Language',
      filterFree: 'Free of charge',
      filterWheelchair: 'Wheelchair accessible',
      filterRemote: 'Phone / remote option',
      resetFilters: 'Reset filters',
      resultsCount: 'fictional demo services shown',
      viewDetails: 'View details',
      cannotAccessShort: 'Cannot access?',
      emptyTitle: 'No matching demo services found',
      emptyBody:
        'Try broadening the region, town, or accessibility filters, or reset filters to view all fictional records.',
      lastVerifiedPrefix: 'Last verified',
    },
    details: {
      backToFinder: 'Back to Support Finder',
      demoRecordNotice:
        'DEMO DATA: This is a fictional Ethiopian service record. Contact lines are simulated and do not connect to a live service or emergency dispatch.',
      regionTown: 'Region & Town',
      languagesSupported: 'Languages Supported',
      contactMethod: 'Contact Method',
      operatingHours: 'Operating Hours',
      accessibilityTitle: 'Accessibility & Cost Information',
      verificationTitle: 'Verification & Freshness',
      lastVerified: 'Last verified date',
      cannotAccessBtn: 'I cannot access this service',
      prepareReferralBtn: 'Prepare demo referral (with consent)',
      wheelchairYes: 'Wheelchair / step-free access',
      wheelchairNo: 'Stairs or limited physical access',
      freeYes: 'Listed as free of charge',
      remoteYes: 'Phone / remote support available',
      walkInYes: 'Walk-in intake supported',
      signLangYes: 'Sign language / interpreter support noted',
      verificationExplain:
        'Verification dates show when a demo provider last reviewed this listing. Always confirm hours when possible.',
    },
    deadEnd: {
      title: 'Never a Dead End — Alternative Pathways',
      subtitle:
        'Because you could not access the selected service, here are alternative fictional options ranked by category fit, location, language, accessibility, and recent verification.',
      reasonPrompt: 'Optional: what prevented access? (refines recommendations)',
      preferredLangPrompt: 'Preferred language',
      anyLanguage: 'Match original service languages',
      whyItMatches: 'Why this alternative matches',
      inspectAlternative: 'View this alternative',
      markAlsoUnavailable: 'I cannot access this one either',
      excludedNotice: 'Previously failed service(s) excluded from this list:',
      noMatchTitle: 'No suitable alternative found in current demo records',
      resetExcluded: 'Clear excluded services & start fresh',
      backToFinder: 'Return to Support Finder',
    },
    privacy: {
      title: 'Consent & Privacy',
      subtitle:
        'SHEVOLUTION is designed for cautious, low-data exploration—while remaining honest about what technology can and cannot protect.',
      anonymousTitle: 'Anonymous browsing by default',
      anonymousBody:
        'You do not need an account, email address, phone number, or national ID to browse services, filter regions, or use Never a Dead End.',
      consentTitle: 'Explicit consent before any referral',
      consentBody:
        'Nothing is submitted automatically. Before creating even a simulated demo referral, you review the exact receiving service and every field to be shared, then confirm consent explicitly.',
      minimalDataTitle: 'Minimal information only',
      minimalDataBody:
        'We never ask for legal names, home addresses, government IDs, or detailed personal histories. A referral only asks for your preferred language, a safe callback or contact note, and optional brief context.',
      sharedDeviceTitle: 'Shared device privacy limitations',
      sharedDeviceBody:
        'If someone else has physical access to your phone, shared family tablet, or internet cafe computer, they may inspect browser history, open tabs, or active session data. SHEVOLUTION uses session-only demo storage that clears when the browser tab closes, but cannot hide activity from device-level monitoring or someone looking at your screen.',
      limitationsTitle: 'Important safety & scope boundaries',
      limitationsBody:
        'This application is an informational prototype using fictional demo data. It does not guarantee physical safety, complete anonymity, live service availability, or real emergency dispatch.',
    },
    consentModal: {
      title: 'Consent Before Sharing Demo Referral',
      demoWarning:
        'SIMULATED WORKFLOW: Submitting stores a fictional referral inside the local Demo Provider Dashboard only. No real message or external referral is sent.',
      sharedWithLabel: 'Recipient service (Demo)',
      whatIsSharedTitle: 'Exact information that will be shared',
      whatIsNotShared:
        'We do NOT collect or share your full name, home address, ID number, or browsing history.',
      preferredLangLabel: 'Preferred language for contact',
      safeContactLabel: 'Safe contact note (e.g., preferred time or callback note)',
      safeContactPlaceholder: 'e.g., Safe to call after 14:00 EAT, or prefer in-person desk check-in',
      optionalContextLabel: 'Optional brief note (avoid sensitive identifying details)',
      optionalContextPlaceholder: 'e.g., Looking for female nurse consultation',
      checkboxLabel:
        'I understand this is a simulated demo referral and consent to sharing only the fields listed above with this demo service.',
      submitBtn: 'Confirm Consent & Send Demo Referral',
      cancelBtn: 'Cancel',
      successTitle: 'Demo referral recorded with consent',
      successBody:
        'Your simulated referral has been logged with only your consented fields and is now visible in the Demo Provider Dashboard.',
      viewInProviderBtn: 'Open Demo Provider Dashboard',
    },
    provider: {
      badge: 'DEMO PROVIDER ACCOUNT · Fictional Workspace',
      title: 'Provider Dashboard',
      subtitle:
        'Manage fictional Ethiopian service listings, update verification freshness, and review simulated consented referrals.',
      tabServices: 'Service Records',
      tabReferrals: 'Demo Referrals',
      addServiceBtn: 'Add Demo Service',
      resetDemoBtn: 'Reset Sample Data',
      totalRecords: 'Total Demo Services',
      verifiedRecords: 'Verified Listings',
      needsReviewRecords: 'Needs Re-verification',
      demoReferralsCount: 'Demo Referral Requests',
      tableService: 'Service Name',
      tableLocation: 'Location',
      tableCategory: 'Category',
      tableStatus: 'Verification Status',
      tableVerifiedDate: 'Last Verified',
      tableActions: 'Actions',
      markVerifiedToday: 'Verify Today',
      editBtn: 'Edit',
      deleteBtn: 'Remove',
      referralsEmpty: 'No demo referral requests yet. Submit one from any Service Details page.',
      acknowledgeBtn: 'Acknowledge',
      markFollowedUpBtn: 'Mark Followed Up',
      formTitleAdd: 'Add Fictional Demo Service',
      formTitleEdit: 'Edit Fictional Demo Service',
      saveRecord: 'Save Demo Record',
      cancel: 'Cancel',
    },
    footer: {
      notice: 'SHEVOLUTION · Fictional Demo Prototype for Support Discovery in Ethiopia.',
      disclaimer:
        'Demo Data Only — Does not provide emergency dispatch, live availability, or guaranteed safety/anonymity.',
    },
  },
  am: {
    brandName: 'SHEVOLUTION',
    tagline: 'ደህንነቷ። ድምጿ። ለውጧ።',
    nav: {
      home: 'መነሻ',
      finder: 'ድጋፍ መፈለጊያ',
      privacy: 'ግላዊነት እና ፈቃድ',
      provider: 'የአገልግሎት ሰጪ ክፍል',
      browseSupport: 'ድጋፍ ይፈልጉ',
      exitProvider: 'ወደ ህዝብ ገጽ',
    },
    demoBanner: {
      label: 'የማሳያ መረጃ (DEMO DATA)',
      description:
        'እዚህ የሚታዩት የአገልግሎት ዝርዝሮች፣ ስልክ ቁጥሮች እና ሪፈራሎች ለሙከራ የተዘጋጁ ልብ ወለድ የኢትዮጵያ ምሳሌዎች ናቸው። እውነተኛ ድርጅቶች አይደሉም።',
    },
    landing: {
      heroTitle: 'መጀመሪያ የሞከሩት በር ቢዘጋ እንኳን የማይቋረጥ የድጋፍ መንገድ ያግኙ።',
      heroSubtitle:
        'SHEVOLUTION በኢትዮጵያ የሚገኙ ሴቶች እና ልጃገረዶች የጤና፣ የህግ፣ የምክር፣ የመጠለያ እና አጠቃላይ ድጋፎችን እንዲያገኙ እና የመጀመሪያው አማራጭ ካልተገኘ ሌሎች ተስማሚ መንገዶችን በፍጥነት እንዲያዩ ያግዛል።',
      primaryCta: 'ድጋፍ ይፈልጉ',
      secondaryCta: 'ስለ ግላዊነት እና ፈቃድ ያንብቡ',
      trustCaption: 'ያለ መለያ መጠቀም · በአማርኛ እና በእንግሊዝኛ · መድረሻ አልባ አይደለም (Never a Dead End)',
      howItWorksTitle: '«መድረሻ አልባ አይደለም» እንዴት ይሰራል?',
      howItWorksIntro:
        'ስልክ ባይነሳ፣ ክሊኒክ ቢርቅ ወይም መድረስ ባይቻል እርዳታ መፈለግ መቆም የለበትም። SHEVOLUTION ወዲያውኑ ሌሎች አማራጮችን ያሳያል።',
      steps: [
        {
          num: '01.',
          title: 'ያለ መለያ በፍላጎት እና በቦታ ይፈልጉ',
          body: 'ምንም የግል መረጃ ሳያስገቡ በአገልግሎት አይነት፣ በክልል፣ በከተማ፣ በቋንቋ እና በተደራሽነት የማሳያ አገልግሎቶችን ያጣሩ።',
        },
        {
          num: '02.',
          title: 'የተደራሽነት እና የማረጋገጫ ቀን መረጃ ይመልከቱ',
          body: 'እያንዳንዱ አገልግሎት የሚደገፉ ቋንቋዎችን፣ የመገናኛ መንገዶችን፣ የክፍያ ሁኔታን እና መረጃው መቼ እንደተረጋገጠ ያሳያል።',
        },
        {
          num: '03.',
          title: 'አገልግሎቱን ማግኘት ካልቻሉ አማራጭ ይጠይቁ',
          body: '«ይህንን አገልግሎት ማግኘት አልቻልኩም» የሚለውን ሲጫኑ ያልተሳካውን አገልግሎት አስወግዶ ተስማሚ አማራጮችን ከምክንያታቸው ጋር ያቀርባል።',
        },
      ],
      categoriesTitle: 'የድጋፍ ዘርፎችን ይመልከቱ',
      categoriesSubtitle: 'በቀጥታ ወደ ድጋፍ መፈለጊያው ለመግባት ከታች ያለውን ዘርፍ ይምረጡ።',
      privacyStripTitle: 'ግላዊነትዎ እና የመሣሪያ ደህንነት ጥንቃቄ',
      privacyStripBody:
        'ያለ ምዝገባ መፈለግ ይችላሉ። የሪፈራል መረጃ የሚላከው እርስዎ በግልጽ ፈቃድ ሲሰጡ ብቻ ነው። ነገር ግን የጋራ ስልክ ወይም ኮምፒውተር የአሰሳ ታሪክ ሊያስቀምጥ እንደሚችል ያስታውሱ።',
      privacyStripLink: 'ሙሉ የግላዊነት መመሪያ ይመልከቱ',
    },
    categories: {
      [ServiceCategory.Healthcare]: 'የጤና ድጋፍ',
      [ServiceCategory.LegalSupport]: 'የህግ ድጋፍ',
      [ServiceCategory.Counseling]: 'የስነ-ልቦና ምክር',
      [ServiceCategory.SafeAccommodation]: 'አስተማማኝ መጠለያ',
      [ServiceCategory.GeneralSupport]: 'አጠቃላይ ድጋፍ',
    },
    categoryDescriptions: {
      [ServiceCategory.Healthcare]: 'ምስጢራዊ የነርሲንግ እንክብካቤ፣ ክሊኒኮች እና የጤና መመሪያ።',
      [ServiceCategory.LegalSupport]: 'የመብት ግንዛቤ፣ የሰነድ እገዛ እና ነጻ የህግ ምክር።',
      [ServiceCategory.Counseling]: 'የስነ-ልቦና ምክር፣ ማዳመጫ ማዕከላት እና የስልክ ድጋፍ።',
      [ServiceCategory.SafeAccommodation]: 'ጊዜያዊ አስተማማኝ መጠለያ እና የዕለት ድጋፍ።',
      [ServiceCategory.GeneralSupport]: 'ብዙ ቋንቋ የማህበረሰብ መረጃ እና የድጋፍ ትስስር።',
    },
    verification: {
      [VerificationStatus.Verified]: 'የተረጋገጠ (ማሳያ)',
      [VerificationStatus.NeedsReview]: 'ዳግም ማረጋገጫ ያስፈልገዋል',
      [VerificationStatus.TemporarilyUnavailable]: 'ለጊዜው አይገኝም',
    },
    referralStatuses: {
      [ReferralStatus.PendingReview]: 'በማሳያ ግምገማ ላይ',
      [ReferralStatus.Acknowledged]: 'ተቀባይነት አግኝቷል (ማሳያ)',
      [ReferralStatus.FollowedUp]: 'ክትትል ተደርጓል (ማሳያ)',
    },
    failureReasons: {
      [FailureReason.Unreachable]: 'ስልኩ አይሰራም ወይም አይነሳም',
      [FailureReason.TooFarOrClosed]: 'ቦታው ሩቅ ነው ወይም ተዘግቷል',
      [FailureReason.LanguageBarrier]: 'የምፈልገው ቋንቋ አይደገፍም',
      [FailureReason.AccessibilityBarrier]: 'የአካል ተደራሽነት ወይም የክፍያ እንቅፋት',
      [FailureReason.PreferAnotherOption]: 'ሌላ አማራጭ መመልከት እፈልጋለሁ',
    },
    finder: {
      title: 'ድጋፍ መፈለጊያ',
      subtitle: 'ልብ ወለድ የኢትዮጵያ የማሳያ አገልግሎቶችን በዘርፍ፣ በክልል፣ በከተማ እና በቋንቋ ይፈልጉ።',
      searchPlaceholder: 'በአገልግሎት ስም፣ በከተማ ወይም በቋንቋ ይፈልጉ...',
      allCategories: 'ሁሉም ዘርፎች',
      allRegions: 'ሁሉም ክልሎች',
      allTowns: 'ሁሉም ከተሞች',
      allLanguages: 'ማንኛውም ቋንቋ',
      filterFree: 'ከክፍያ ነጻ',
      filterWheelchair: 'ለዊልቸር ምቹ',
      filterRemote: 'የስልክ / የርቀት አማራጭ',
      resetFilters: 'ማጣሪያዎችን አጽዳ',
      resultsCount: 'የማሳያ አገልግሎቶች ተገኝተዋል',
      viewDetails: 'ዝርዝር ይመልከቱ',
      cannotAccessShort: 'ማግኘት አልተቻለም?',
      emptyTitle: 'ተዛማጅ የማሳያ አገልግሎት አልተገኘም',
      emptyBody: 'እባክዎ የክልል፣ የከተማ ወይም የተደራሽነት ማጣሪያዎችን ያስፋፉ።',
      lastVerifiedPrefix: 'መጨረሻ የተረጋገጠው',
    },
    details: {
      backToFinder: 'ወደ ድጋፍ መፈለጊያ ይመለሱ',
      demoRecordNotice:
        'የማሳያ መረጃ፡ ይህ ልብ ወለድ የማሳያ መዝገብ ነው። የስልክ መስመሮች ለሙከራ ብቻ ናቸው እና ወደ እውነተኛ የድንገተኛ ጊዜ አገልግሎት አይደውሉም።',
      regionTown: 'ክልል እና ከተማ',
      languagesSupported: 'የሚደገፉ ቋንቋዎች',
      contactMethod: 'የመገናኛ መንገድ',
      operatingHours: 'የስራ ሰዓት',
      accessibilityTitle: 'ተደራሽነት እና የክፍያ መረጃ',
      verificationTitle: 'ማረጋገጫ እና የመረጃ ወቅታዊነት',
      lastVerified: 'መጨረሻ የተረጋገጠበት ቀን',
      cannotAccessBtn: 'ይህንን አገልግሎት ማግኘት አልቻልኩም',
      prepareReferralBtn: 'የማሳያ ሪፈራል ያዘጋጁ (በፈቃድ)',
      wheelchairYes: 'ለዊልቸር ምቹ መግቢያ አለው',
      wheelchairNo: 'ደረጃዎች ወይም ውስን ተደራሽነት',
      freeYes: 'ከክፍያ ነጻ አገልግሎት',
      remoteYes: 'በስልክ ወይም በርቀት ድጋፍ አለ',
      walkInYes: 'ያለ ቀጠሮ በአካል መቅረብ ይቻላል',
      signLangYes: 'የምልክት ቋንቋ / አስተርጓሚ ድጋፍ',
      verificationExplain:
        'የማረጋገጫ ቀኑ አንድ የማሳያ አገልግሎት ሰጪ መረጃውን መጨረሻ የገመገመበትን ጊዜ ያሳያል።',
    },
    deadEnd: {
      title: 'መድረሻ አልባ አይደለም — አማራጭ መንገዶች',
      subtitle:
        'የመረጡትን አገልግሎት ማግኘት ስላልቻሉ፣ በዘርፍ፣ በቦታ፣ በቋንቋ፣ በተደራሽነት እና በቅርብ ማረጋገጫ የተመረጡ አማራጮች እነሆ።',
      reasonPrompt: 'አማራጭ፡ መድረስ ያልቻሉበት ምክንያት ምንድን ነው?',
      preferredLangPrompt: 'የሚመረጥ ቋንቋ',
      anyLanguage: 'ከመጀመሪያው አገልግሎት ቋንቋ ጋር አዛምድ',
      whyItMatches: 'ይህ አማራጭ ለምን እንደሚስማማ',
      inspectAlternative: 'ይህንን አማራጭ ይመልከቱ',
      markAlsoUnavailable: 'ይህንንም ማግኘት አልቻልኩም',
      excludedNotice: 'ቀደም ሲል ያልተሳኩ አገልግሎቶች ከዚህ ዝርዝር ተወግደዋል፡',
      noMatchTitle: 'በአሁኑ የማሳያ መዝገብ ውስጥ ተስማሚ አማራጭ አልተገኘም',
      resetExcluded: 'የተወገዱ አገልግሎቶችን ዳግም አስጀምር',
      backToFinder: 'ወደ ድጋፍ መፈለጊያ ይመለሱ',
    },
    privacy: {
      title: 'ግላዊነት እና ፈቃድ',
      subtitle:
        'SHEVOLUTION አነስተኛ መረጃ በመጠየቅ ደህንነቱ የተጠበቀ አሰሳን ይደግፋል፤ እንዲሁም የቴክኖሎጂ ገደቦችን በግልጽ ያስረዳል።',
      anonymousTitle: 'ያለ መለያ ማሰስ',
      anonymousBody:
        'አገልግሎቶችን ለመፈለግ ወይም «መድረሻ አልባ አይደለም»ን ለመጠቀም ስም፣ ስልክ ወይም መታወቂያ አያስፈልግም።',
      consentTitle: 'ከሪፈራል በፊት ግልጽ ፈቃድ',
      consentBody:
        'ምንም መረጃ በራሱ አይላክም። የትኛው መረጃ ለማን እንደሚጋራ ካዩ በኋላ እርስዎ በፈቃደኝነት ሲያረጋግጡ ብቻ ይመዘገባል።',
      minimalDataTitle: 'አነስተኛ መረጃ ብቻ',
      minimalDataBody:
        'ሙሉ ስም፣ የቤት አድራሻ ወይም መታወቂያ አንጠይቅም። የሚመረጥ ቋንቋ እና ደህንነቱ የተጠበቀ የመገናኛ ማስታወሻ ብቻ ይጠየቃል።',
      sharedDeviceTitle: 'በጋራ መሣሪያዎች ላይ ያለ የግላዊነት ገደብ',
      sharedDeviceBody:
        'ስልክዎን ወይም ኮምፒውተርዎን ሌላ ሰው የሚጠቀም ከሆነ የአሰሳ ታሪክን ሊያይ ይችላል። ይህ መተግበሪያ የጋራ መሣሪያ ክትትልን ሙሉ በሙሉ መደበቅ አይችልም።',
      limitationsTitle: 'ጠቃሚ የደህንነት ማሳሰቢያ',
      limitationsBody:
        'ይህ መተግበሪያ ልብ ወለድ የማሳያ መረጃን የሚጠቀም ፕሮቶታይፕ ነው። ሙሉ ደህንነትን፣ ሙሉ ስም-አልባነትን ወይም የድንገተኛ ጊዜ ጣልቃ ገብነትን አያረጋግጥም።',
    },
    consentModal: {
      title: 'የማሳያ ሪፈራል ከመላኩ በፊት ፈቃድ ይስጡ',
      demoWarning:
        'የማሳያ ሂደት፡ ይህ መረጃ በአካባቢያዊ የማሳያ አገልግሎት ሰጪ ዳሽቦርድ ውስጥ ብቻ ይቀመጣል፤ እውነተኛ መልዕክት አይላክም።',
      sharedWithLabel: 'ተቀባይ አገልግሎት (ማሳያ)',
      whatIsSharedTitle: 'የሚጋራው ትክክለኛ መረጃ',
      whatIsNotShared: 'ሙሉ ስም፣ የቤት አድራሻ ወይም መታወቂያ አይሰበሰብም አይጋራም።',
      preferredLangLabel: 'ለመገናኛ የሚመረጥ ቋንቋ',
      safeContactLabel: 'ደህንነቱ የተጠበቀ የመገናኛ ማስታወሻ',
      safeContactPlaceholder: 'ለምሳሌ፡ ከሰዓት በኋላ መደወል ወይም በአካል መቅረብ',
      optionalContextLabel: 'አጭር ማብራሪያ (አማራጭ)',
      optionalContextPlaceholder: 'ለምሳሌ፡ ከሴት ነርስ ጋር መነጋገር እፈልጋለሁ',
      checkboxLabel:
        'ይህ የማሳያ ሪፈራል መሆኑን ተረድቻለሁ እና ከላይ የተጠቀሱት መረጃዎች ብቻ እንዲጋሩ እፈቅዳለሁ።',
      submitBtn: 'ፈቃድ አረጋግጥ እና የማሳያ ሪፈራል ላክ',
      cancelBtn: 'ተወው',
      successTitle: 'የማሳያ ሪፈራል በፈቃድዎ ተመዝግቧል',
      successBody:
        'የማሳያ ሪፈራልዎ በፈቃድዎ መሰረት ተመዝግቦ በአገልግሎት ሰጪ ዳሽቦርድ ውስጥ ታይቷል።',
      viewInProviderBtn: 'የማሳያ አገልግሎት ሰጪ ዳሽቦርድ ክፈት',
    },
    provider: {
      badge: 'የማሳያ አገልግሎት ሰጪ መለያ · ልብ ወለድ የስራ ክፍል',
      title: 'የአገልግሎት ሰጪ ዳሽቦርድ',
      subtitle:
        'ልብ ወለድ የኢትዮጵያ የድጋፍ መዝገቦችን ያስተዳድሩ፣ የማረጋገጫ ቀን ያዘምኑ እና የማሳያ ሪፈራሎችን ይመልከቱ።',
      tabServices: 'የአገልግሎት መዝገቦች',
      tabReferrals: 'የማሳያ ሪፈራሎች',
      addServiceBtn: 'አዲስ የማሳያ አገልግሎት ጨምር',
      resetDemoBtn: 'የማሳያ መረጃን ዳግም አስጀምር',
      totalRecords: 'ጠቅላላ የማሳያ አገልግሎቶች',
      verifiedRecords: 'የተረጋገጡ',
      needsReviewRecords: 'ግምገማ የሚያስፈልጋቸው',
      demoReferralsCount: 'የማሳያ ሪፈራል ጥያቄዎች',
      tableService: 'የአገልግሎት ስም',
      tableLocation: 'ቦታ',
      tableCategory: 'ዘርፍ',
      tableStatus: 'የማረጋገጫ ሁኔታ',
      tableVerifiedDate: 'መጨረሻ የተረጋገጠበት',
      tableActions: 'ተግባራት',
      markVerifiedToday: 'ዛሬ አረጋግጥ',
      editBtn: 'አስተካክል',
      deleteBtn: 'አስወግድ',
      referralsEmpty: 'እስካሁን የማሳያ ሪፈራል ጥያቄ የለም።',
      acknowledgeBtn: 'ተቀብያለሁ',
      markFollowedUpBtn: 'ክትትል ተደርጓል',
      formTitleAdd: 'አዲስ ልብ ወለድ የማሳያ አገልግሎት ጨምር',
      formTitleEdit: 'የማሳያ አገልግሎት መዝገብ አስተካክል',
      saveRecord: 'መዝገብ አስቀምጥ',
      cancel: 'ተወው',
    },
    footer: {
      notice: 'SHEVOLUTION · በኢትዮጵያ ለድጋፍ መፈለጊያ የተዘጋጀ ልብ ወለድ የማሳያ ፕሮቶታይፕ።',
      disclaimer: 'የማሳያ መረጃ ብቻ — የድንገተኛ ጊዜ አገልግሎት ወይም ሙሉ ደህንነት አያረጋግጥም።',
    },
  },
};
