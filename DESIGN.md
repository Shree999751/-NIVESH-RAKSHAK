# DESIGN.md — NIVESH RAKSHAK (NISM Ideathon 2026 Edition)
## Securities Market Cyber-Shield & Financial Awareness Platform for Bharat

---
version: 2.0.0
name: Nivesh-Rakshak-NISM-Design-System
theme: Cyber-Securities Terminal & Investor Protection HUD
target_audiences:
  - Students & Young Earners
  - First-Time Retail Investors
  - Senior Citizens & Pensioners
core_values:
  - Empowerment (Informed, independent decision-making)
  - Trust (Depository credibility, transparency, SEBI compliance)
  - Safety (Securities fraud prevention, Demat hygiene, scam defense)
  - Inclusion (Bilingual Hindi/English, Web Speech TTS, Saral high-contrast accessibility)
---

## 1. Executive Vision & Problem Alignment
**NISM Ideathon 2026**, organized by the **National Institute of Securities Markets (NISM)** (established by **SEBI**), invites practical, innovative solutions for financial literacy, investor protection, digital safety, and RegTech innovation across the Indian securities market. Nivesh Rakshak safeguards three critical demographic segments:
1. **Students**: Vulnerable to "finfluencer" hype, pump-and-dump telegram channels, fake gaming/trading apps, and task-based financial scams. Need fundamental compounding knowledge and scam skepticism.
2. **First-Time Investors**: Navigating the transition from bank accounts to Demat/Trading accounts. Need demystification of BO IDs, Demat T-PIN, e-DIS, Consolidated Account Statements (CAS), and protection against unregistered investment advisors.
3. **Senior Citizens**: Stewards of life savings and pensions. Prime targets for "Digital Arrest" coercion, impersonation of SEBI/police officials, fake high-return fixed deposits, and un-nominated Demat portfolios. Need high-clarity voice assistance, simple language, and family nomination safety.

Nivesh Rakshak addresses these challenges through an **active simulation and gamified defense model**, proving that cyber safety and financial literacy are two sides of the same coin: you cannot build wealth if you cannot defend it.

---

## 2. Design System & Tokens

### A. Color Palette
```yaml
canvas:
  background-base: "#020617"         # Deep Slate Black (Secure Terminal Canvas)
  background-elevated: "#0f172a"     # Midnight Depository Blue
  background-card: "rgba(17, 24, 39, 0.85)" # Frosted Glass Card with 15px backdrop blur
  border-hud: "rgba(100, 230, 255, 0.3)"    # Cyan HUD Wireframe Hairline

brand-accents:
  cyan-primary: "#06b6d4"            # Cyber Defense / CDSL Trust Cyan
  cyan-glow: "0 0 15px rgba(6, 182, 212, 0.5), 0 0 5px rgba(6, 182, 212, 0.7)"
  purple-royal: "#a855f7"            # Wealth & Institutional Royalty
  purple-glow: "0 0 15px rgba(168, 85, 247, 0.5)"
  green-verified: "#22c55e"          # SEBI Registered / Verified Safe
  green-glow: "0 0 15px rgba(34, 197, 94, 0.5)"
  amber-warning: "#f59e0b"           # High-Risk Alert / Unverified Tip
  red-danger: "#ef4444"              # Active Threat / Ponzi / Phishing Alert
  red-glow: "0 0 15px rgba(239, 68, 68, 0.5)"
```

### B. Typography Matrix
* **Display / Brand Headlines**: `'Chakra Petch', sans-serif` (Tech-forward, authoritative, digital-native clarity).
* **Body / Informational Copy**: `'Inter', sans-serif` with full Devanagari Unicode support (Devanagari rendering parity for Hindi literacy).
* **Senior Citizen Mode (Saral)**: 1.25x optical font scaling, high-contrast text ratios exceeding WCAG AAA (7:1).

### C. Visual Identity & HUD Ergonomics
* **Cut-Corner Polygon Geometry**: Distinctive cyber-security aesthetic utilizing CSS `clip-path`:
  `polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)`.
* **Subtle Canvas Particles**: Lightweight HTML5 Canvas particle system providing depth without triggering GPU throttle on entry-level mobile devices.
* **Audio Engineering**: Built on **Tone.js** synthetic audio — generating zero-bandwidth UI sounds (synthesized clicks, boot tones, alert pulses, and victory fanfares).
* **Accessibility Speech Engine**: Native browser **Web Speech API** (`SpeechSynthesisUtterance`) with automatic voice matching (`hi-IN` and `en-IN`), rate tuned to `0.85` for maximum comprehension among senior citizens and neo-literate rural audiences.

---

## 3. The 6 Core Modules of Nivesh Rakshak

### Module 1: The Fake Advisor Call (स्कैम एडवाइजरी कॉल सिम्युलेटर)
* **Format**: Interactive branch-based conversation simulator (Gemini AI + offline matrix).
* **Target Vectors**:
  * Demat Account Suspension threat (Fake CDSL/KYC agent demand).
  * Guaranteed 200% return VIP WhatsApp group invitation.
  * Senior Citizen Pension & Life Insurance bonus fraud.
  * Fake pre-IPO allocation and grey-market application link.
* **Key Learning**: Identifying urgency cues, refusal to share Demat T-PIN/OTP, verifying SEBI registration numbers on `sebi.gov.in`.

### Module 2: CyberRakshak Video Cases (निवेश रक्षक केस स्टडीज)
* **Format**: Interactive decision-point video modules.
* **Key Scenarios**:
  1. *Demat & BO ID Privacy*: Why your 16-digit Beneficiary Owner ID should not be published online.
  2. *Digital Arrest Threatening Savings*: Recognizing extortion calls impersonating CBI/ED demanding liquidation of shares.
  3. *Unregulated Finfluencers*: Spotting paid promotions and unregistered telegram "pump-and-dump" traps.
  4. *Dabba Trading (Unregistered Bucketing)*: The dangers of trading outside official CDSL/BSE/NSE exchanges.
  5. *Demat Nomination*: Ensuring every senior citizen Demat account has an active nominee to prevent portfolio freeze.
  6. *Unauthorized PoA (Power of Attorney)*: Safely managing broker authorizations using modern e-DIS.

### Module 3: Vittiya Jagrukta Cards (वित्तीय एवं प्रतिभूति जागरूकता)
* **Format**: Interactive 3D flip-cards with Web Speech audio narration + micro-quizzes.
* **Topics**:
  * Demat vs Trading Account distinction.
  * The role of CDSL as India's premier depository.
  * Power of Compounding & early SIP investing for students.
  * Demat T-PIN (Transaction PIN) vs Trading Password.
  * How to inspect CDSL Consolidated Account Statement (CAS).
  * CDSL easiest & e-Voting empowerment.

### Module 4: Persona Learning Pathways (श्रोता-आधारित मार्गदर्शक)
* **Audience Switcher**: Instantly tailors the experience:
  * 🎓 **Students Mode**: Pocket money SIPs, compounding, detecting fake crypto/telegram signals, mutual fund basics.
  * 💼 **First-Time Investors Mode**: KYC process, BO ID safety, SEBI SCORES portal, evaluating risk profile, asset allocation.
  * 👴👵 **Senior Citizens Mode**: Pension capital preservation, nomination verification, avoiding digital arrest fraud, large readable text with auto voice.

### Module 5: CDSL Scam Radar & Tip Verifier (स्कैम चेकर एवं SEBI एडवाइजर सत्यापन)
* **Format**: Interactive diagnostic analyzer.
* **Functionality**:
  * Users paste suspicious messages, SMS, or stock tips.
  * Analyzes patterns (guaranteed returns, urgent deadlines, non-SEBI payment links, unauthorized account numbers).
  * Provides a Scam Probability Score, identified red flags, and actionable reporting steps (National Cyber Crime Portal 1930 & SEBI SCORES).

### Module 6: CDSL Investor Shield Quiz (प्रतिभूति सुरक्षा प्रश्नोत्तरी)
* **Format**: Gamified multilingual assessment.
* **Outcome**: Reinforces learning through 10 scenario-based questions with instant feedback and awards a downloadable/printable **CDSL Investor Shield Certificate of Digital Safety**.

---

## 4. Evaluation Criteria Mapping

| Ideathon Metric | Implementation in Nivesh Rakshak |
| :--- | :--- |
| **Empowerment** | Interactive compounding and asset allocation guides; e-Voting & CAS awareness. |
| **Trust** | Educating on CDSL's depository oversight, SEBI SCORES grievance redressal, and verified broker checks. |
| **Safety** | Hands-on defense simulations against Demat KYC phishing, unverified advisory, and digital arrest. |
| **Inclusion** | Dual-language toggle (Hindi/English), Web Speech audio playback, zero external heavy dependencies, responsive mobile layout. |
| **Scalability** | Pure client-side modern PWA architecture, fast static delivery, zero backend database overhead required for core learning. |
