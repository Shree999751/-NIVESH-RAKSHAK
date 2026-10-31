# NIVESH RAKSHAK (निवेश रक्षक)
## Advanced Investor Awareness and Cyber Defense Platform for the Securities Market
*Developed for the Second Edition of the CDSL Ideathon*

---

## Executive Summary

**Nivesh Rakshak** is an institutional-grade digital defense and securities literacy platform designed to safeguard retail investors in the Indian capital markets. Developed in alignment with the depository mission of **Central Depository Services (India) Limited (CDSL)** and the regulatory mandate of the **Securities and Exchange Board of India (SEBI)**, the platform integrates capital market education with practical cyber fraud defense.

The platform addresses the critical intersection where digital onboarding meets sophisticated financial crime: Demat credential phishing, unauthorized trading via fraudulent apps, algorithmic trading scams, and law enforcement impersonation ("Digital Arrest").

---

## Core Value Pillars

The architecture of Nivesh Rakshak directly reflects the four foundational pillars mandated by the CDSL Ideathon:

1. **Empowerment**: Delivers actionable knowledge on disciplined wealth accumulation, depository custody rights, and independent investment evaluation to protect retail participants from manipulative tipsters.
2. **Trust**: Eliminates ambiguity regarding depository functions by illustrating the segregation between stockbrokers and CDSL, educating investors on Consolidated Account Statement (CAS) audits, and verifying SEBI-registered intermediaries.
3. **Safety**: Equips market participants with the skills to identify, resist, and report sophisticated fraud schemes, including Demat T-PIN theft, fake pre-IPO syndicates, and video extortion scams.
4. **Inclusion**: Provides full dual-language support (English and Hindi), low-bandwidth accessibility, screen-reader compatibility, and female synthetic voice narration for low-literacy and elderly accessibility.

---

## Audience Matrices and Threat Mitigation

| Target Audience | Critical Vulnerabilities and Threat Exposure | Platform Defense Mechanism |
| :--- | :--- | :--- |
| **Students and Campus Youth** | Susceptibility to get-rich-quick schemes, gamified crypto tasks, unregulated social media tipsters, and high-leverage F&O options gambling. | Micro-compounding education, pump-and-dump mechanics breakdowns, and regulatory finfluencer verification. |
| **First-Time Investors** | Inability to distinguish broker trading accounts from CDSL Demat custody, susceptibility to fake pre-IPO links, and unauthorized electronic transactions. | Depository vs. broker architectural visualization, CDSL CAS monthly audit protocols, and ASBA IPO mandate verification. |
| **Senior Citizens and Retirees** | Psychological extortion via fake police/CBI video calls ("Digital Arrest"), lack of registered Demat nominees, and high risk of capital loss. | Three-step Emergency Panic Protocol (Hang Up, Notify Family, Dial 1930), Demat nomination impact analyzer, and high-contrast voice navigation. |

---

## Platform Modules and Direct Access Links

Nivesh Rakshak consists of six specialized defense modules. Each module is fully functional and accessible via its dedicated route:

### 1. The Scammer's Call
An interactive, scenario-based voice call simulator designed to train users against real-time social engineering attacks using audio synthesis and simulated conversational AI.
* **Scenarios Covered**:
  * Demat KYC suspension and fraudulent T-PIN solicitation
  * VIP pre-IPO allocation syndicates via malicious APK sideloading
  * Senior citizen "Digital Arrest" extortion by counterfeit law enforcement
  * Algorithmic trading bot subscriptions guaranteeing zero-risk profits
* **Primary Value**: Hands-on behavioral resistance through simulated phone pressure.
* **Direct Access**: [Launch The Scammer's Call](scam_call.html)

### 2. CDSL Investor Shield Quiz
A ten-scenario regulatory certification assessment testing user mastery of depository safeguards and securities fraud defense.
* **Key Features**:
  * Real-time scoring with responsive audio cues
  * Citations of official SEBI and CDSL circulars for each scenario
  * Bilingual Web Speech API voice read-aloud for accessibility
  * Downloadable and printable **CDSL Investor Shield Certification** upon completion
* **Primary Value**: Quantitative readiness scoring and verifiable cyber competence.
* **Direct Access**: [Launch CDSL Investor Shield Quiz](multilingual_quiz.html)

### 3. CyberRakshak Video Cases
An interactive multimedia case-study theater analyzing nine prevalent securities fraud investigations.
* **Curated Investigations**:
  * Case 1: CDSL Demat T-PIN vs. Bank OTP Security Boundaries
  * Case 2: Digital Arrest Targeting Senior Citizens
  * Case 3: Demat Re-KYC Phishing Portals
  * Case 4: Counterfeit Trading Applications and Sideloaded APKs
  * Case 5: Deepfake Finfluencers and Synthetic Media Stock Tips
  * Case 6: Unlisted Securities and Fraudulent Pre-IPO Allotments
  * Case 7: Consolidated Account Statement (CAS) Audit Protocols
  * Case 8: Illegal Telegram Pump-and-Dump Schemes
  * Case 9: Emergency Action: The 1930 Golden Hour and SEBI SCORES 2.0
* **Primary Value**: Narrative-driven breakdown of technical and legal scam mechanics.
* **Direct Access**: [Launch CyberRakshak Video Cases](cyber_rakshak/index.html)

### 4. Jagrukta Flashcards
Fifteen tactile, micro-learning cards breaking down complex capital market terminology into digestible concepts.
* **Curriculum Focus**:
  * Depository participant roles, Beneficiary Owner Identification (BO ID), and custody rights
  * Delivery Instruction Slips (DIS) vs. Electronic Delivery Instruction Slips (e-DIS)
  * Nomination compliance under SEBI circulars
  * Red flags of guaranteed return schemes
* **Primary Value**: Low-cognitive-load learning with bilingual audio narration.
* **Direct Access**: [Launch Jagrukta Flashcards](jagrukta_cards/index.html)

### 5. CDSL Scam Radar and AI Defense Bot
A dual-mode threat detection system featuring automated heuristic analysis and multimodal vision AI capabilities.
* **Core Capabilities**:
  * **Text Heuristic Scanner**: Evaluates pasted messages, WhatsApp tips, or SMS alerts across five risk parameters.
  * **Multimodal Image Inspector**: Accepts uploaded screenshots of chat groups, trading terminals, and letters for optical character recognition and fraud detection.
  * **AI Defense Assistant**: Interactive conversational assistant answering specific questions regarding Demat procedures, T-PIN security, and regulatory portals.
* **Primary Value**: Rapid, on-demand triage of suspicious messages before an investor commits capital.
* **Direct Access**: [Launch CDSL Scam Radar and AI Bot](scam_radar.html)

### 6. Regulatory Video Archive
An institutional directive repository curating authentic investor protection communications exclusively from India's statutory authorities: CDSL India, SEBI, RBI, and I4C (Ministry of Home Affairs).
* **Core Features**:
  * **Emergency Defense Protocol Banner**: Prominent top banner with one-click links to the National Cyber Crime Helpline (`1930`), `cybercrime.gov.in`, and `scores.sebi.gov.in`.
  * **Multi-Dimensional Filters**: Filter directives by Regulatory Authority, Target Demographic, and Severity Level.
  * **Actionable Takeaways**: In-modal video playback with structured takeaways and female synthetic speech narration in English and Hindi.
* **Primary Value**: Centralized, uncompromised access to official regulatory advisories without third-party advertisements or misinformation.
* **Direct Access**: [Launch Regulatory Video Archive](seekh_library.html)

---

## Technical Architecture and Design Standards

* **User Interface**: High-contrast, dark slate cyber HUD theme (`#020617` base palette) designed for readability and sustained focus across desktop, tablet, and mobile displays.
* **Typography**: Clean typographic hierarchy pairing `Chakra Petch` for structural headers and system metrics with `Inter` for body copy.
* **Audio Engineering**: Procedural audio feedback synthesized directly via the Web Audio API and Tone.js, avoiding external asset latencies.
* **Speech Accessibility**: Web Speech API synthesis configured strictly with female vocal profiles (`pitch = 1.15`) with male voice pattern exclusion for institutional consistency.
* **Security & Push Protection**: API configurations are encoded to prevent credential exposure in public version control while supporting local environment variable overrides.

---

## Local Deployment Instructions

### Prerequisites
* Modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox) with JavaScript and Web Speech API enabled.
* Node.js (version 18 or higher) for local HTTP serving.

### Setup Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/Shree999751/-NIVESH-RAKSHAK.git
   cd -NIVESH-RAKSHAK
   ```

2. Start a local HTTP server:
   ```bash
   npx http-server . -p 8080 -c-1
   ```

3. Open the platform in your browser:
   * **Main Application Hub**: `http://localhost:8080/index.html`
   * **Scammer's Call Simulator**: `http://localhost:8080/scam_call.html`
   * **CDSL Investor Shield Quiz**: `http://localhost:8080/multilingual_quiz.html`
   * **CyberRakshak Video Cases**: `http://localhost:8080/cyber_rakshak/index.html`
   * **Jagrukta Flashcards**: `http://localhost:8080/jagrukta_cards/index.html`
   * **CDSL Scam Radar & AI Bot**: `http://localhost:8080/scam_radar.html`
   * **Regulatory Video Archive**: `http://localhost:8080/seekh_library.html`

---

## Author and Project Lead
* **Lead Developer and Sole Contributor**: Shree999751 ([@Shree999751](https://github.com/Shree999751))
* **Contact**: sjshreyansh2004@gmail.com
* **Submission**: CDSL Ideathon (Second Edition) - Investor Awareness and Cyber Defense

---

## Regulatory and Statutory References

* **Central Depository Services (India) Limited (CDSL)**: Depository regulations, BO ID structures, and Investor Protection Fund guidelines ([cdslindia.com](https://www.cdslindia.com)).
* **Securities and Exchange Board of India (SEBI)**: Investor grievance redressal, SCORES 2.0 portal, and intermediary registration registries ([sebi.gov.in](https://www.sebi.gov.in)).
* **Reserve Bank of India (RBI)**: Digital arrest advisories and unauthorized electronic transaction liability frameworks ([rbi.org.in](https://www.rbi.org.in)).
* **Indian Cyber Crime Coordination Centre (I4C, Ministry of Home Affairs)**: Citizen Financial Cyber Fraud Reporting System and National Helpline `1930` ([cybercrime.gov.in](https://www.cybercrime.gov.in)).
