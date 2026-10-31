// ==============================================================================
// NIVESH SHIKSHA KOSH - REGULATORY INVESTOR PROTECTION & CYBER DEFENSE ARCHIVE
// Official Regulatory Directives: CDSL, SEBI, Reserve Bank of India, I4C (MHA)
// Emergency Victim Protocols & Financial Threat Awareness
// ==============================================================================

// --- State ---
const state = {
    language: localStorage.getItem('niveshRakshakLang') || 'en',
    currentAuthority: 'all',
    currentAudience: 'all',
    currentLevel: 'all',
    searchQuery: '',
    activeVideo: null,
    isSpeaking: false
};

// --- Official Regulatory Video Catalog ---
const REGULATORY_VIDEOS = [
    // 1. EMERGENCY ACTION: 1930 & GOLDEN HOUR REPORTING (I4C / MHA)
    {
        id: "z-3xRabYj30",
        authority: "mha",
        authorityName: "I4C / CyberDost (Ministry of Home Affairs)",
        titleEn: "National Cyber Crime Reporting Portal & 1930 Golden Hour Protocol",
        titleHi: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल एवं 1930 गोल्डन ऑवर प्रोटोकॉल",
        channel: "CyberDost I4C - Government of India",
        audience: "all",
        level: "emergency",
        duration: "Official Guide",
        summaryEn: "Mandatory emergency procedure for victims who have transferred funds to scam bank accounts or UPI IDs. Reporting within the 2-hour window triggers the Financial Fraud Reporting System to freeze recipient mule accounts before cash withdrawal.",
        summaryHi: "साइबर फ्रॉड में पैसे कट जाने पर पीड़ितों के लिए अनिवार्य आपातकालीन प्रक्रिया। 2 घंटे (गोल्डन ऑवर) के अंदर 1930 पर कॉल करने से इंटर-बैंक समन्वय द्वारा ठगों के बैंक खातों में पैसा फ्रीज कर दिया जाता है।",
        keyPointsEn: [
            "Dial 1930 immediately or log in to cybercrime.gov.in within 2 hours of the fraudulent debit.",
            "Keep transaction UTR numbers, debit SMS, beneficiary account/UPI details, and bank statements ready.",
            "The Indian Cyber Crime Coordination Centre (I4C) coordinates with partner banks to put a hold on mule accounts."
        ],
        keyPointsHi: [
            "धोखाधड़ी के 2 घंटे के भीतर तुरंत 1930 डायल करें या cybercrime.gov.in पर रिपोर्ट दर्ज करें।",
            "लेन-देन का UTR नंबर, एसएमएस, धोखेबाज का बैंक/UPI विवरण और बैंक स्टेटमेंट तैयार रखें।",
            "I4C प्रणाली बैंकों के साथ समन्वय करके धोखेबाज के खातों में निकासी को तुरंत रोकती है।"
        ],
        emergencyAction: "Dial 1930 immediately | File on cybercrime.gov.in"
    },

    // 2. EMERGENCY ACTION: DEMAT ACCOUNT FREEZING (CDSL INDIA)
    {
        id: "QzATsu7Gu-4",
        authority: "cdsl",
        authorityName: "CDSL India (Central Depository)",
        titleEn: "Emergency Freezing and Unfreezing of Demat Accounts",
        titleHi: "डीमैट खाते को आपातकालीन फ्रीज एवं अनफ्रीज करने की प्रक्रिया",
        channel: "CDSL Official - Depository Services",
        audience: "investors",
        level: "emergency",
        duration: "CDSL Directive",
        summaryEn: "Official CDSL operational guide on how an investor can immediately freeze their Demat account or specific securities to prevent unauthorized debit, T-PIN exploitation, or broker compromise.",
        summaryHi: "अनधिकृत शेयर बिक्री, T-PIN लीक या ब्रोकर विवाद की स्थिति में अपने डीमैट खाते को तुरंत फ्रीज (ब्लॉक) करने की आधिकारिक सीडीएसएल प्रक्रिया।",
        keyPointsEn: [
            "Investors can place an emergency freeze on their 16-digit Demat BO ID directly via CDSL Easiest or Depository Participant.",
            "Freezing prevents any outbound debit while dividends and corporate benefits continue to accrue safely.",
            "Never hand over pre-signed physical Delivery Instruction Slips (DIS) to any sub-broker or relationship manager."
        ],
        keyPointsHi: [
            "निवेशक अपने 16-अंकीय डीमैट बीओ आईडी को सीडीएसएल ईज़िएस्ट या ब्रोकर के माध्यम से तुरंत फ्रीज कर सकते हैं।",
            "खाता फ्रीज होने पर कोई भी शेयर बाहर ट्रांसफर नहीं हो सकता, जबकि डिविडेंड सुरक्षित जमा होते रहते हैं।",
            "कभी भी पहले से हस्ताक्षरित भौतिक डिलीवरी पर्चियां (DIS) किसी ब्रोकर को न दें।"
        ],
        emergencyAction: "Freeze Demat BO ID via CDSL Easiest or helpline 1800-22-5533"
    },

    // 3. EMERGENCY ACTION: SEBI SCORES 2.0 & SMART ODR DISPUTE ESCALATION
    {
        id: "I5MTF-53DgI",
        authority: "sebi",
        authorityName: "SEBI (Securities Market Regulator)",
        titleEn: "Filing Grievances on SEBI SCORES 2.0 & SMART ODR Portal",
        titleHi: "सेबी स्कोर्स 2.0 एवं स्मार्ट ओडीआर पोर्टल पर आधिकारिक शिकायत दर्ज करना",
        channel: "SEBI Investor Redressal Mechanism",
        audience: "investors",
        level: "emergency",
        duration: "Regulatory Guide",
        summaryEn: "Step-by-step regulatory procedure to lodge binding complaints against stockbrokers, depository participants, mutual funds, and fraudulent advisors when local escalation fails.",
        summaryHi: "यदि आपका स्टॉकब्रोकर या डीपी आपकी शिकायत का समाधान नहीं करता है, तो सेबी के आधिकारिक स्कोर्स 2.0 पोर्टल पर शिकायत दर्ज करने की कानूनी प्रक्रिया।",
        keyPointsEn: [
            "Visit scores.sebi.gov.in or download the SEBI SCORES app to register an authenticated complaint.",
            "SEBI mandates designated intermediaries to resolve investor grievances within 21 calendar days.",
            "Unresolved disputes can be escalated to the SMART ODR (Online Dispute Resolution) portal for independent conciliation."
        ],
        keyPointsHi: [
            "scores.sebi.gov.in पर जाएं या सेबी स्कोर्स ऐप डाउनलोड करके अपनी शिकायत दर्ज करें।",
            "सेबी के नियमों के अनुसार मध्यस्थों को 21 दिनों के भीतर शिकायत का निवारण करना अनिवार्य है।",
            "समाधान न होने पर मामले को स्वतंत्र मध्यस्थता के लिए स्मार्ट ओडीआर पोर्टल पर भेजा जा सकता है।"
        ],
        emergencyAction: "Lodge formal complaint on scores.sebi.gov.in"
    },

    // 4. FRAUD ALERT: DIGITAL ARREST & LAW ENFORCEMENT EXTORTION (RBI & MHA)
    {
        id: "RQ46CJBe3NQ",
        authority: "rbi",
        authorityName: "Reserve Bank of India (RBI)",
        titleEn: "RBI Cautionary Directive: Digital Arrest Video Extortion",
        titleHi: "आरबीआई चेतावनी: डिजिटल अरेस्ट साइबर जबरन वसूली से सावधान",
        channel: "Reserve Bank of India - Official Public Notice",
        audience: "seniors",
        level: "emergency",
        duration: "RBI Official Alert",
        summaryEn: "Official RBI directive warning the public against cyber syndicates that impersonate Police, CBI, ED, and customs officials on WhatsApp/Skype video calls to extort senior citizens into liquidating investments.",
        summaryHi: "भारतीय रिजर्व बैंक की सार्वजनिक चेतावनी: सीबीआई, पुलिस या ईडी अधिकारी बनकर वीडियो कॉल पर बुजुर्गों को डराकर बैंक खाते खाली करवाने वाले सिंडिकेट से सावधान रहें।",
        keyPointsEn: [
            "Neither RBI, Police, nor any government enforcement agency conducts judicial arrests over video calls.",
            "No legitimate agency ever demands money transfers to 'government security verification accounts' or 'escrow IDs'.",
            "Immediately terminate suspicious video calls, inform family members, and report the caller to 1930."
        ],
        keyPointsHi: [
            "आरबीआई, पुलिस या कोई भी सरकारी जांच एजेंसी वीडियो कॉल पर 'डिजिटल अरेस्ट' कभी नहीं करती।",
            "कोई भी वैध संस्था कभी भी 'सुरक्षा जांच' के नाम पर किसी बैंक खाते में पैसा ट्रांसफर करने को नहीं कहती।",
            "संदिग्ध वीडियो कॉल तुरंत काटें, परिजनों को सूचित करें और 1930 पर नंबर की शिकायत करें।"
        ],
        emergencyAction: "Hang up video call immediately | Dial 1930"
    },

    // 5. FRAUD ALERT: FAKE TRADING APPS & UNLICENSED PLATFORMS (CYBERDOST I4C)
    {
        id: "qrjTG-H1cxw",
        authority: "mha",
        authorityName: "I4C / CyberDost (Ministry of Home Affairs)",
        titleEn: "Advisory on Counterfeit Trading Apps & Virtual Manipulation",
        titleHi: "फर्जी ट्रेडिंग ऐप्स एवं नकली मुनाफा घोटालों पर साइबर एडवाइजरी",
        channel: "CyberDost I4C - Government of India",
        audience: "all",
        level: "safeguards",
        duration: "MHA Public Advisory",
        summaryEn: "Government investigation revealing how fake trading applications distributed through WhatsApp/Telegram manipulate digital balances to simulate artificial multi-crore profits, then block withdrawals.",
        summaryHi: "गृह मंत्रालय की साइबर शाखा द्वारा फर्जी ट्रेडिंग ऐप्स की जांच: कैसे अनधिकृत ऐप्स में फर्जी डिजिटल मुनाफा दिखाकर पीड़ितों से और पैसे जमा करवाए जाते हैं।",
        keyPointsEn: [
            "Fraudulent trading apps are never listed on the official Google Play Store or Apple App Store; they use sideloaded APK links.",
            "Demands for 'tax clearance fees', 'profit release charges', or 'court verification deposits' are 100% fraudulent.",
            "Never send additional money to 'unlock' frozen funds; report the fraudulent UPI/Bank details to cyber police immediately."
        ],
        keyPointsHi: [
            "फर्जी ट्रेडिंग ऐप्स कभी आधिकारिक प्ले स्टोर पर नहीं होते, इन्हें अनधिकृत APK लिंक द्वारा डाउनलोड करवाया जाता है।",
            "पैसा निकालने के लिए 'टैक्स फीस', 'रिलीज चार्ज' या 'कमीशन' मांगने की मांग 100% फ्रॉड है।",
            "फंसे पैसे निकालने के नाम पर और पैसे कभी न भेजें; बैंक और साइबर सेल में तुरंत रिपोर्ट करें।"
        ],
        emergencyAction: "Preserve deposit receipts & bank statements | File on cybercrime.gov.in"
    },

    // 6. REGULATORY SAFEGUARD: SEBI F&O STUDY & RISK DISCLOSURE
    {
        id: "S2n4jQuMgyM",
        authority: "sebi",
        authorityName: "SEBI (Securities Market Regulator)",
        titleEn: "SEBI Formal Research: Analysis of Profit and Loss in Equity Derivatives",
        titleHi: "सेबी आधिकारिक अध्ययन: इक्विटी डेरिवेटिव्स (F&O) में खुदरा निवेशकों के नुकसान का विश्लेषण",
        channel: "SEBI Market Surveillance & Research",
        audience: "students",
        level: "safeguards",
        duration: "Regulatory Study",
        summaryEn: "SEBI's comprehensive nationwide analytical report exposing that 93% of individual retail traders in the F&O segment incurred net financial losses averaging ₹1.81 Lakh each, driven by predatory influencer tips and unauthorized algorithmic bots.",
        summaryHi: "सेबी का राष्ट्रव्यापी अध्ययन जिसमें खुलासा किया गया कि वायदा-विकल्प (F&O) में 93% व्यक्तिगत खुदरा निवेशकों को औसतन ₹1.81 लाख का शुद्ध नुकसान हुआ है।",
        keyPointsEn: [
            "Retail individual investors lose capital heavily due to excessive leverage, high transaction costs, and automated algorithmic dominance.",
            "Over 97% of individual traders who trade heavily in option contracts end up with significant capital depletion.",
            "Never connect your Demat API credentials to unauthorized third-party copy-trading software or telegram bots."
        ],
        keyPointsHi: [
            "अत्यधिक लीवरेज, ब्रोकरेज खर्च और बड़े संस्थानों के एल्गोरिदम के कारण खुदरा निवेशक पूंजी गंवाते हैं।",
            "ऑप्शन ट्रेडिंग करने वाले 97% से अधिक खुदरा ट्रेडर्स अपनी मूल पूंजी गंवा बैठते हैं।",
            "अपने डीमैट खाते की एपीआई कभी भी किसी अज्ञात कॉपी-ट्रेडिंग बॉट या सॉफ्टवेयर से न जोड़ें।"
        ],
        emergencyAction: "Verify broker SEBI registration at sebi.gov.in"
    },

    // 7. REGULATORY SAFEGUARD: CDSL CENTRAL CUSTODY & INVESTOR EMPOWERMENT
    {
        id: "hvasTPMZaKY",
        authority: "cdsl",
        authorityName: "CDSL India (Central Depository)",
        titleEn: "CDSL IPF Official: Electronic Depository System & Asset Safeguards",
        titleHi: "सीडीएसएल आईपीएफ आधिकारिक: इलेक्ट्रॉनिक डिपाजिटरी प्रणाली एवं सुरक्षा नियम",
        channel: "CDSL Investor Protection Fund",
        audience: "fundamentals",
        level: "fundamentals",
        duration: "CDSL IPF Official",
        summaryEn: "Foundational documentary by the CDSL Investor Protection Fund explaining the architecture of electronic securities custody, segregation of client assets from brokers, and the legal role of depositories.",
        summaryHi: "सीडीएसएल इन्वेस्टर प्रोटेक्शन फंड द्वारा तैयार आधिकारिक गाइड जो यह समझाती है कि शेयर ब्रोकर के पास नहीं, बल्कि सीधे केंद्रीय डिपाजिटरी सीडीएसएल के पास सुरक्षित रहते हैं।",
        keyPointsEn: [
            "Your shares and mutual funds are held in CDSL's sovereign electronic vaults, completely isolated from stockbroker balance sheets.",
            "Stockbroker bankruptcy or legal distress does NOT impact your holdings stored in your CDSL Beneficiary Owner (BO) account.",
            "Always register your mobile number and personal email directly with CDSL to receive immediate debit alert notifications."
        ],
        keyPointsHi: [
            "आपके शेयर और म्यूचुअल फंड सीधे सीडीएसएल के इलेक्ट्रॉनिक वॉल्ट में सुरक्षित रहते हैं, ब्रोकर के बहीखाते से पूरी तरह अलग।",
            "यदि स्टॉकब्रोकर दिवालिया भी हो जाए, तो भी आपके सीडीएसएल डीमैट खाते में रखे शेयरों पर कोई असर नहीं पड़ता।",
            "सीडीएसएल के साथ अपना मोबाइल और ईमेल हमेशा अपडेट रखें ताकि हर शेयर गतिविधि का आधिकारिक अलर्ट तुरंत मिले।"
        ],
        emergencyAction: "Verify your 16-digit CDSL BO ID on monthly statement"
    },

    // 8. REGULATORY SAFEGUARD: RBI CYBER HYGIENE & ESCROW DIRECTIVES
    {
        id: "3RMWM4oNQ8A",
        authority: "rbi",
        authorityName: "Reserve Bank of India (RBI)",
        titleEn: "RBI Public Interest Directive: Financial Cyber Hygiene & Unauthorized Debits",
        titleHi: "आरबीआई जनहित निर्देश: वित्तीय साइबर सुरक्षा एवं अनधिकृत लेन-देन रोकथाम",
        channel: "Reserve Bank of India - Kehta Hai",
        audience: "seniors",
        level: "safeguards",
        duration: "RBI Directive",
        summaryEn: "Statutory customer protection guidelines from the Reserve Bank of India outlining bank liability limits for unauthorized electronic transactions and immediate account freeze protocols.",
        summaryHi: "अनधिकृत इलेक्ट्रॉनिक लेन-देन की स्थिति में ग्राहक सुरक्षा और बैंक की जवाबदेही पर भारतीय रिजर्व बैंक के वैधानिक दिशानिर्देश।",
        keyPointsEn: [
            "Notify your bank within 3 calendar days of an unauthorized electronic debit to establish zero customer liability under RBI rules.",
            "Never install remote screen-sharing tools (AnyDesk, TeamViewer, RustDesk) at the request of an unverified caller.",
            "Keep daily net banking transfer limits configured to the minimum required for everyday household expenses."
        ],
        keyPointsHi: [
            "अनधिकृत डेबिट की सूचना 3 दिनों के भीतर अपने बैंक को दें ताकि आरबीआई के नियमानुसार शून्य ग्राहक दायित्व का लाभ मिल सके।",
            "किसी भी अज्ञात कॉलर के कहने पर कभी भी स्क्रीन-शेयरिंग ऐप (एनीडेस्क, टीमव्यूअर) डाउनलोड न करें।",
            "अपने नेट बैंकिंग की दैनिक ट्रांसफर सीमा को केवल आवश्यक दैनिक खर्चों तक ही सीमित रखें।"
        ],
        emergencyAction: "Notify issuing bank within 3 days to secure zero customer liability"
    },

    // 9. REGULATORY SAFEGUARD: CDSL CAS STATEMENT AUDIT (CDSL IPF)
    {
        id: "S-W3qcA1BSk",
        authority: "cdsl",
        authorityName: "CDSL India (Central Depository)",
        titleEn: "CDSL Investor Awareness: Auditing Your Consolidated Account Statement (CAS)",
        titleHi: "सीडीएसएल निवेशक जागरूकता: कंसोलिडेटेड अकाउंट स्टेटमेंट (CAS) की जांच",
        channel: "CDSL Investor Protection Fund",
        audience: "investors",
        level: "fundamentals",
        duration: "CDSL IPF Official",
        summaryEn: "Official regulatory education on reading and reconciling your monthly CDSL CAS document. Explains how independent depositories give investors complete visibility over demat shares, bonds, and mutual funds.",
        summaryHi: "सीडीएसएल द्वारा हर महीने भेजे जाने वाले सीएएस (CAS) स्टेटमेंट को पढ़ने और ब्रोकर के ऐप से उसका स्वतंत्र मिलान करने की आधिकारिक मार्गदर्शिका।",
        keyPointsEn: [
            "The CDSL CAS is an encrypted, legally binding master statement showing your exact holdings across all depository accounts in India.",
            "Audit your CAS at least once a month to ensure that shares bought through your broker were actually credited to your CDSL BO ID.",
            "Authenticate all share transfers exclusively through your personal CDSL Demat T-PIN and e-DIS OTP."
        ],
        keyPointsHi: [
            "सीडीएसएल सीएएस एक एन्क्रिप्टेड कानूनी दस्तावेज है जो भारत में आपकी सभी प्रतिभूतियों और फंड्स का सही विवरण दिखाता है।",
            "महीने में कम से कम एक बार सीएएस का मिलान करें ताकि यह पुष्टि हो सके कि खरीदे गए शेयर वास्तव में आपके खाते में क्रेडिट हुए हैं।",
            "शेयर बिक्री का सत्यापन केवल अपने व्यक्तिगत सीडीएसएल टी-पिन (T-PIN) और ओटीपी द्वारा ही करें।"
        ],
        emergencyAction: "Cross-check broker ledger with official CDSL CAS monthly statement"
    }
];

// --- i18n Dictionary (Professional & Institutional) ---
const I18N = {
    en: {
        pageTitle: "NIVESH SHIKSHA KOSH",
        pageSubtitle: "Official CDSL & Regulatory Investor Protection Video Archive",
        regStatusText: "OFFICIAL REGULATORY ARCHIVE",
        emTitle: "Emergency Defense Protocol for Victims Facing Financial Fraud",
        emDesc: "If you or a family member have suffered an unauthorized debit, fell victim to a fake investment app, or face a 'Digital Arrest' extortion threat: Act within the 2-hour Golden Hour window to freeze transfer accounts and preserve funds.",
        btnSearchText: "Search Directives",
        quickTopicsLabel: "Priority Directives & Guides:",
        authorityFilterLabel: "Regulatory Authority:",
        audienceFilterLabel: "Target Demographic:",
        levelFilterLabel: "Severity & Stage:",
        archiveHeading: "Official Regulatory Defense Directives",
        authAll: "All Authorities",
        authCdsl: "CDSL India",
        authSebi: "SEBI",
        authRbi: "RBI",
        authMha: "I4C / MHA",
        audAll: "All Demographics",
        audStudents: "Students & Youth",
        audInvestors: "First-Time Investors",
        audSeniors: "Senior Citizens",
        lvlAll: "All Stages",
        lvlEmergency: "Emergency Response",
        lvlFundamentals: "Fundamentals",
        lvlSafeguards: "Active Safeguards",
        watchDirective: "Watch Directive",
        listenText: "Listen",
        emptyTitle: "No Directives Found",
        emptyDesc: "Try clearing your search query or selecting 'All Authorities'.",
        resetFilters: "Reset All Filters",
        resultsCount: (count) => `Displaying ${count} Official Regulatory Directives`,
        modalTakeaways: "Immediate Regulatory Actions & Key Takeaways:"
    },
    hi: {
        pageTitle: "निवेश शिक्षा कोष",
        pageSubtitle: "सीडीएसएल एवं नियामक प्रतिभूति साइबर सुरक्षा वीडियो अभिलेखागार",
        regStatusText: "आधिकारिक नियामक अभिलेखागार",
        emTitle: "वित्तीय धोखाधड़ी के शिकार पीड़ितों के लिए आपातकालीन सुरक्षा प्रोटोकॉल",
        emDesc: "यदि आपके बैंक खाते या डीमैट से अनधिकृत लेन-देन हुआ है, आप किसी फर्जी ट्रेडिंग ऐप में फंसे हैं, या 'डिजिटल अरेस्ट' की धमकी मिली है: तो नुकसान रोकने के लिए तुरंत 2 घंटे के भीतर कार्रवाई करें।",
        btnSearchText: "निर्देश खोजें",
        quickTopicsLabel: "प्रमुख नियामक निर्देश एवं मार्गदर्शिकाएं:",
        authorityFilterLabel: "नियामक प्राधिकरण:",
        audienceFilterLabel: "लक्षित वर्ग:",
        levelFilterLabel: "गंभीरता एवं चरण:",
        archiveHeading: "आधिकारिक नियामक सुरक्षा निर्देश",
        authAll: "सभी प्राधिकरण",
        authCdsl: "सीडीएसएल इंडिया",
        authSebi: "सेबी",
        authRbi: "आरबीआई",
        authMha: "I4C / गृह मंत्रालय",
        audAll: "सभी वर्ग",
        audStudents: "छात्र व युवा",
        audInvestors: "पहली बार निवेशक",
        audSeniors: "वरिष्ठ नागरिक",
        lvlAll: "सभी चरण",
        lvlEmergency: "आपातकालीन प्रतिक्रिया",
        lvlFundamentals: "बुनियादी नियम",
        lvlSafeguards: "सक्रिय सुरक्षा उपाय",
        watchDirective: "निर्देश देखें",
        listenText: "सुनें",
        emptyTitle: "कोई निर्देश नहीं मिला",
        emptyDesc: "कृपया अपना खोज शब्द साफ़ करें या 'सभी प्राधिकरण' चुनें।",
        resetFilters: "सभी फिल्टर रीसेट करें",
        resultsCount: (count) => `${count} आधिकारिक नियामक निर्देश प्रदर्शित`,
        modalTakeaways: "तत्काल नियामक कदम एवं मुख्य बिंदु:"
    }
};

// --- Audio Manager ---
const audioManager = {
    isInitialized: false,
    synths: {},
    async init() {
        if (this.isInitialized) return;
        try {
            await Tone.start();
            this.synths.click = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 } }).toDestination();
            this.isInitialized = true;
        } catch(e) {}
    },
    play(name) {
        if (!this.isInitialized) return;
        try {
            const now = Tone.now();
            if (name === 'click') this.synths.click.triggerAttackRelease("C5", "16n", now);
        } catch(e) {}
    }
};

// --- Voice Manager (Female Audio Only) ---
function getFemaleVoice(isHindi) {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    const malePatterns = ['david', 'mark', 'george', 'ravi', 'hemant', 'guy', 'stefan', 'james', 'richard', 'michael', 'daniel', 'oliver', 'prabhat', 'male', 'man', 'boy'];
    const isMale = (v) => malePatterns.some(p => (v.name || '').toLowerCase().includes(p));

    if (isHindi) {
        const femaleHindi = ['swara', 'kalpana', 'heera', 'sunita', 'kavita', 'lekha', 'ananya', 'sangeeta', 'female'];
        let match = voices.find(v => {
            const name = (v.name || '').toLowerCase();
            const lang = (v.lang || '').toLowerCase();
            return (lang.startsWith('hi') || name.includes('hindi')) && femaleHindi.some(k => name.includes(k)) && !isMale(v);
        });
        if (match) return match;
        match = voices.find(v => (v.lang.startsWith('hi') || (v.name || '').toLowerCase().includes('hindi')) && !isMale(v));
        if (match) return match;
        return voices.find(v => ((v.name || '').toLowerCase().includes('neerja') || (v.name || '').toLowerCase().includes('veena')) && !isMale(v)) || null;
    } else {
        const femaleEn = ['zira', 'neerja', 'jenny', 'aria', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'veena', 'female'];
        let match = voices.find(v => {
            const name = (v.name || '').toLowerCase();
            return v.lang.startsWith('en') && femaleEn.some(k => name.includes(k)) && !isMale(v);
        });
        if (match) return match;
        return voices.find(v => v.lang.startsWith('en') && !isMale(v)) || null;
    }
}

const voiceManager = {
    speak(text, onEnd) {
        if (!('speechSynthesis' in window)) {
            if (onEnd) onEnd();
            return;
        }
        try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            const isHi = state.language === 'hi';
            utterance.lang = isHi ? 'hi-IN' : 'en-US';
            utterance.rate = isHi ? 0.92 : 0.98;
            utterance.pitch = 1.15; // Female vocal pitch

            const femaleVoice = getFemaleVoice(isHi);
            if (femaleVoice) utterance.voice = femaleVoice;

            state.isSpeaking = true;
            this.updateButtonUI(true);

            utterance.onend = utterance.onerror = () => {
                state.isSpeaking = false;
                this.updateButtonUI(false);
                if (onEnd) onEnd();
            };

            window.speechSynthesis.speak(utterance);
        } catch(e) {
            state.isSpeaking = false;
            this.updateButtonUI(false);
            if (onEnd) onEnd();
        }
    },
    stop() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        state.isSpeaking = false;
        this.updateButtonUI(false);
    },
    toggleGlobal() {
        if (state.isSpeaking) {
            this.stop();
        } else {
            const msg = state.language === 'hi'
                ? "निवेश शिक्षा कोष में आपका स्वागत है। यहां केवल आधिकारिक सरकारी एवं नियामक संस्थाओं जैसे सीडीएसएल, सेबी, भारतीय रिजर्व बैंक और गृह मंत्रालय के आधिकारिक सुरक्षा निर्देश संकलित हैं।"
                : "Welcome to Nivesh Shiksha Kosh. This archive contains official regulatory directives exclusively from CDSL India, SEBI, the Reserve Bank of India, and the Ministry of Home Affairs.";
            this.speak(msg);
        }
    },
    updateButtonUI(isSpeaking) {
        const btn = document.getElementById('tts-btn');
        if (!btn) return;
        const icon = btn.querySelector('#tts-icon');
        const label = btn.querySelector('#tts-label');
        const isHi = state.language === 'hi';
        if (isSpeaking) {
            btn.classList.add('speaking');
            if (icon) icon.className = 'fas fa-volume-high animate-pulse text-cyan-300';
            if (label) label.textContent = isHi ? 'बोल रहा है...' : 'Speaking...';
        } else {
            btn.classList.remove('speaking');
            if (icon) icon.className = 'fas fa-volume-high';
            if (label) label.textContent = isHi ? 'आवाज़' : 'Voice';
        }
    }
};

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// --- Filter Logic ---
function filterDirectives() {
    const q = state.searchQuery.trim().toLowerCase();

    return REGULATORY_VIDEOS.filter(v => {
        // Query match
        const matchesQuery = !q ||
            v.titleEn.toLowerCase().includes(q) ||
            v.titleHi.toLowerCase().includes(q) ||
            v.authorityName.toLowerCase().includes(q) ||
            v.summaryEn.toLowerCase().includes(q) ||
            v.summaryHi.toLowerCase().includes(q);

        // Authority match
        const matchesAuth = state.currentAuthority === 'all' || v.authority === state.currentAuthority;

        // Demographic match
        const matchesAud = state.currentAudience === 'all' || v.audience === 'all' || v.audience === state.currentAudience;

        // Level match
        const matchesLvl = state.currentLevel === 'all' || v.level === state.currentLevel;

        return matchesQuery && matchesAuth && matchesAud && matchesLvl;
    });
}

// --- Render Video Directive Cards ---
function renderDirectives(directives) {
    const grid = document.getElementById('video-grid');
    const emptyState = document.getElementById('empty-state');
    const countEl = document.getElementById('results-count');
    if (!grid || !emptyState) return;

    grid.innerHTML = '';

    if (!directives || directives.length === 0) {
        emptyState.classList.remove('hidden');
        if (countEl) countEl.textContent = state.language === 'hi' ? '0 निर्देश मिले' : '0 directives found';
        return;
    }

    emptyState.classList.add('hidden');
    const isHi = state.language === 'hi';
    const t = I18N[state.language] || I18N.en;

    if (countEl) {
        countEl.textContent = t.resultsCount(directives.length);
    }

    directives.forEach((v, index) => {
        const title = isHi ? v.titleHi : v.titleEn;
        const summary = isHi ? v.summaryHi : v.summaryEn;
        const thumbnail = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
        
        // Authority Badge Style
        let authClass = 'reg-cdsl';
        let authIcon = 'fa-building-columns';
        if (v.authority === 'sebi') { authClass = 'reg-sebi'; authIcon = 'fa-scale-balanced'; }
        if (v.authority === 'rbi') { authClass = 'reg-rbi'; authIcon = 'fa-landmark'; }
        if (v.authority === 'mha') { authClass = 'reg-mha'; authIcon = 'fa-shield-halved'; }

        // Severity / Stage Badge Style
        let stageClass = 'level-scratch';
        let stageText = isHi ? 'बुनियादी नियम' : 'Fundamentals';
        if (v.level === 'emergency') { stageClass = 'level-advanced !bg-red-950/80 !text-red-300 !border-red-500/50'; stageText = isHi ? 'आपातकालीन कार्रवाई' : 'Emergency Action'; }
        if (v.level === 'safeguards') { stageClass = 'level-intermediate'; stageText = isHi ? 'सक्रिय सुरक्षा उपाय' : 'Active Safeguard'; }

        const card = document.createElement('div');
        card.className = 'video-card animate-fade-in';
        card.style.animationDelay = `${index * 0.04}s`;
        card.innerHTML = `
            <div class="thumbnail-container cursor-pointer" data-video-index="${index}">
                <img src="${thumbnail}" alt="${title}" loading="lazy" onerror="this.src='https://i.ytimg.com/vi/${v.id}/hqdefault.jpg'">
                <div class="play-overlay">
                    <div class="play-btn-circle">
                        <i class="fas fa-play ml-0.5"></i>
                    </div>
                </div>
                <div class="absolute top-2.5 left-2.5">
                    <span class="reg-badge ${authClass}">
                        <i class="fas ${authIcon}"></i> ${v.authorityName.split('(')[0].trim()}
                    </span>
                </div>
                <div class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 font-mono text-[10px] text-gray-300 border border-slate-700">
                    ${v.duration}
                </div>
            </div>

            <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="level-badge ${stageClass}">${stageText}</span>
                        <span class="text-[11px] text-cyan-400/80 font-mono flex items-center gap-1">
                            <i class="fas fa-circle-check text-[9px]"></i> Official
                        </span>
                    </div>

                    <h4 class="font-chakra text-base font-bold text-white line-clamp-2 hover:text-cyan-300 transition cursor-pointer video-title" data-video-index="${index}">
                        ${title}
                    </h4>

                    <p class="text-xs text-gray-400 font-chakra mt-1 flex items-center gap-1.5">
                        <i class="fas fa-building text-slate-500 text-[10px]"></i> ${v.channel}
                    </p>

                    <p class="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                        ${summary}
                    </p>
                </div>

                <div class="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-2">
                    <button class="btn-play-modal text-xs font-chakra font-bold text-cyan-300 hover:text-white px-3 py-1.5 rounded bg-cyan-950/70 border border-cyan-500/40 hover:bg-cyan-900/60 transition flex items-center gap-1.5" data-video-index="${index}">
                        <i class="fas fa-play text-[10px]"></i> ${t.watchDirective}
                    </button>
                    <div class="flex items-center gap-2">
                        <button class="btn-tts-card text-xs text-cyan-400 hover:text-cyan-200 transition p-1.5" title="${t.listenText}" data-video-index="${index}">
                            <i class="fas fa-volume-high"></i>
                        </button>
                        <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="text-xs text-gray-400 hover:text-cyan-300 transition p-1.5" title="Direct Video Link">
                            <i class="fas fa-arrow-up-right-from-square"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;

        // Click handlers
        card.querySelectorAll('[data-video-index]').forEach(el => {
            el.addEventListener('click', (e) => {
                if (el.classList.contains('btn-tts-card')) {
                    e.stopPropagation();
                    audioManager.play('click');
                    speakDirectiveTakeaways(v);
                    return;
                }
                audioManager.play('click');
                openDirectiveModal(v);
            });
        });

        grid.appendChild(card);
    });
}

// --- Speak Directive Takeaways ---
function speakDirectiveTakeaways(v) {
    const isHi = state.language === 'hi';
    const title = isHi ? v.titleHi : v.titleEn;
    const summary = isHi ? v.summaryHi : v.summaryEn;
    const points = isHi ? v.keyPointsHi : v.keyPointsEn;
    const pointsText = points ? points.join('. ') : '';
    const fullText = `${v.authorityName}. ${title}. ${summary}. ${isHi ? 'नियामक कदम:' : 'Regulatory actions:'} ${pointsText}`;
    voiceManager.speak(fullText);
}

// --- Open Directive Modal ---
function openDirectiveModal(v) {
    state.activeVideo = v;
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('modal-iframe');
    const titleEl = document.getElementById('modal-video-title');
    const channelEl = document.getElementById('modal-video-channel');
    const summaryEl = document.getElementById('modal-video-summary');
    const keyPointsEl = document.getElementById('modal-key-points');
    const authBadgeEl = document.getElementById('modal-authority-badge');
    const levelEl = document.getElementById('modal-video-level');
    const audEl = document.getElementById('modal-video-audience');
    const directYtEl = document.getElementById('modal-direct-yt');

    if (!modal || !iframe) return;

    const isHi = state.language === 'hi';
    const title = isHi ? v.titleHi : v.titleEn;
    const summary = isHi ? v.summaryHi : v.summaryEn;
    const points = isHi ? v.keyPointsHi : v.keyPointsEn;

    titleEl.textContent = title;
    channelEl.textContent = v.channel;
    summaryEl.textContent = summary;
    directYtEl.href = `https://www.youtube.com/watch?v=${v.id}`;

    // Authority Badge
    authBadgeEl.className = 'reg-badge ' + (v.authority === 'sebi' ? 'reg-sebi' : v.authority === 'rbi' ? 'reg-rbi' : v.authority === 'mha' ? 'reg-mha' : 'reg-cdsl');
    authBadgeEl.innerHTML = `<i class="fas fa-shield-halved"></i> ${v.authorityName}`;

    // Stage Badge
    levelEl.className = 'level-badge ' + (v.level === 'emergency' ? 'level-advanced !bg-red-950 !text-red-300' : v.level === 'safeguards' ? 'level-intermediate' : 'level-scratch');
    levelEl.textContent = v.level === 'emergency' ? (isHi ? 'आपातकालीन कार्रवाई' : 'Emergency Response') : v.level === 'safeguards' ? (isHi ? 'सक्रिय सुरक्षा उपाय' : 'Active Safeguards') : (isHi ? 'बुनियादी नियम' : 'Fundamentals');

    // Demographic Badge
    audEl.className = 'audience-tag audience-tag-all !mb-0';
    audEl.textContent = v.audience === 'students' ? (isHi ? 'छात्र व युवा' : 'Students & Youth') : v.audience === 'investors' ? (isHi ? 'पहली बार निवेशक' : 'First-Time Investors') : v.audience === 'seniors' ? (isHi ? 'वरिष्ठ नागरिक' : 'Senior Citizens') : (isHi ? 'सभी वर्ग' : 'All Demographics');

    // Key points
    keyPointsEl.innerHTML = '';
    if (points && points.length > 0) {
        points.forEach((pt, i) => {
            const div = document.createElement('div');
            div.className = 'flex items-start gap-2.5 p-2 rounded bg-slate-900/60 border border-slate-800';
            div.innerHTML = `<span class="text-cyan-400 font-bold font-mono">0${i+1}.</span> <span class="leading-relaxed">${pt}</span>`;
            keyPointsEl.appendChild(div);
        });
    }

    iframe.src = `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// --- Close Directive Modal ---
function closeDirectiveModal() {
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('modal-iframe');
    if (iframe) iframe.src = '';
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    state.activeVideo = null;
    voiceManager.stop();
}

// --- Refresh Archive ---
function refreshArchive() {
    const filtered = filterDirectives();
    renderDirectives(filtered);
}

// --- Language Updates ---
function updateAllText() {
    const t = I18N[state.language] || I18N.en;
    
    document.getElementById('page-title').textContent = t.pageTitle;
    document.getElementById('page-subtitle').textContent = t.pageSubtitle;
    document.getElementById('reg-status-text').textContent = t.regStatusText;
    document.getElementById('em-title').textContent = t.emTitle;
    document.getElementById('em-desc').textContent = t.emDesc;
    document.getElementById('btn-search-text').textContent = t.btnSearchText;
    document.getElementById('quick-topics-label').textContent = t.quickTopicsLabel;
    document.getElementById('authority-filter-label').innerHTML = `<i class="fas fa-landmark mr-1"></i> ${t.authorityFilterLabel}`;
    document.getElementById('audience-filter-label').innerHTML = `<i class="fas fa-users mr-1"></i> ${t.audienceFilterLabel}`;
    document.getElementById('level-filter-label').innerHTML = `<i class="fas fa-layer-group mr-1"></i> ${t.levelFilterLabel}`;
    document.getElementById('archive-heading').textContent = t.archiveHeading;

    document.getElementById('auth-all').textContent = t.authAll;
    document.getElementById('auth-cdsl').textContent = t.authCdsl;
    document.getElementById('auth-sebi').textContent = t.authSebi;
    document.getElementById('auth-rbi').textContent = t.authRbi;
    document.getElementById('auth-mha').textContent = t.authMha;

    document.getElementById('aud-all').textContent = t.audAll;
    document.getElementById('aud-students').textContent = t.audStudents;
    document.getElementById('aud-investors').textContent = t.audInvestors;
    document.getElementById('aud-seniors').textContent = t.audSeniors;

    document.getElementById('lvl-all').textContent = t.lvlAll;
    document.getElementById('lvl-emergency').textContent = t.lvlEmergency;
    document.getElementById('lvl-fundamentals').textContent = t.lvlFundamentals;
    document.getElementById('lvl-safeguards').textContent = t.lvlSafeguards;

    document.getElementById('empty-title').textContent = t.emptyTitle;
    document.getElementById('empty-desc').textContent = t.emptyDesc;
    document.getElementById('reset-filters-btn').textContent = t.resetFilters;

    const modalTakeawaysHeading = document.querySelector('#video-modal h5');
    if (modalTakeawaysHeading) {
        modalTakeawaysHeading.innerHTML = `<i class="fas fa-shield-halved mr-1"></i> ${t.modalTakeaways}`;
    }
    const modalTtsLabel = document.getElementById('modal-tts-label');
    if (modalTtsLabel) {
        modalTtsLabel.textContent = state.language === 'hi' ? 'मुख्य बातें सुनें' : 'Listen Takeaways';
    }

    voiceManager.updateButtonUI(state.isSpeaking);
    refreshArchive();
}

// --- Attach Event Listeners ---
function attachEventListeners() {
    // Search input & button
    const searchInput = document.getElementById('video-search-input');
    const searchBtn = document.getElementById('search-btn');
    const clearBtn = document.getElementById('clear-search-btn');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            audioManager.play('click');
            state.searchQuery = searchInput.value;
            refreshArchive();
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                audioManager.play('click');
                state.searchQuery = searchInput.value;
                refreshArchive();
            }
        });
        searchInput.addEventListener('input', () => {
            state.searchQuery = searchInput.value;
            if (clearBtn) {
                if (searchInput.value.trim().length > 0) clearBtn.classList.remove('hidden');
                else clearBtn.classList.add('hidden');
            }
            refreshArchive();
        });
    }

    if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            state.searchQuery = '';
            clearBtn.classList.add('hidden');
            audioManager.play('click');
            refreshArchive();
        });
    }

    // Quick chips
    document.querySelectorAll('.quick-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            audioManager.play('click');
            const q = chip.dataset.query;
            if (searchInput) {
                searchInput.value = q;
                state.searchQuery = q;
                if (clearBtn) clearBtn.classList.remove('hidden');
            }
            refreshArchive();
        });
    });

    // Authority filter buttons
    document.querySelectorAll('.authority-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            audioManager.play('click');
            document.querySelectorAll('.authority-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentAuthority = btn.dataset.authority;
            refreshArchive();
        });
    });

    // Demographic filter buttons
    document.querySelectorAll('.audience-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            audioManager.play('click');
            document.querySelectorAll('.audience-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentAudience = btn.dataset.audience;
            refreshArchive();
        });
    });

    // Severity / Level filter buttons
    document.querySelectorAll('.level-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            audioManager.play('click');
            document.querySelectorAll('.level-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentLevel = btn.dataset.level;
            refreshArchive();
        });
    });

    // Reset filters button
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            audioManager.play('click');
            if (searchInput) searchInput.value = '';
            if (clearBtn) clearBtn.classList.add('hidden');
            state.searchQuery = '';
            state.currentAuthority = 'all';
            state.currentAudience = 'all';
            state.currentLevel = 'all';
            document.querySelectorAll('.authority-filter').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.audience-filter').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.level-filter').forEach(b => b.classList.remove('active'));
            document.getElementById('auth-all').classList.add('active');
            document.getElementById('aud-all').classList.add('active');
            document.getElementById('lvl-all').classList.add('active');
            refreshArchive();
        });
    }

    // TTS button
    const ttsBtn = document.getElementById('tts-btn');
    if (ttsBtn) {
        ttsBtn.addEventListener('click', () => {
            audioManager.init();
            voiceManager.toggleGlobal();
        });
    }

    // Modal TTS button
    const modalTtsBtn = document.getElementById('modal-tts-btn');
    if (modalTtsBtn) {
        modalTtsBtn.addEventListener('click', () => {
            audioManager.init();
            if (state.activeVideo) speakDirectiveTakeaways(state.activeVideo);
        });
    }

    // Modal close handlers
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeDirectiveModal);
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeDirectiveModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDirectiveModal();
    });

    // Language selector
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.value = state.language;
        langSelect.addEventListener('change', (e) => {
            audioManager.play('click');
            state.language = e.target.value;
            localStorage.setItem('niveshRakshakLang', state.language);
            updateAllText();
        });
    }
}

// --- Particle Background ---
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() * 0.2) - 0.1,
            speedY: (Math.random() * 0.2) - 0.1
        };
    }
    for (let i = 0; i < 60; i++) particles.push(createParticle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
        particles.forEach(p => {
            p.x += p.speedX; p.y += p.speedY;
            if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- Init on DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', () => audioManager.init(), { once: true });
    initParticles();
    attachEventListeners();
    updateAllText();
});
