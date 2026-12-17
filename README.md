# Paytm Dukaan 360

> **Independent Hackathon Prototype** built for the **Paytm Build for India AI Hackathon — Mumbai**  
> **Theme:** *Insurance: from afterthought to default.*

Paytm Dukaan 360 is a frontend-first functional prototype demonstrating how merchant insurance can shift from a reactive, paperwork-heavy purchase into a proactive, personalized protection journey embedded inside the Paytm merchant ecosystem.

> **Important Prototype Disclosure:**  
> This application is an independent hackathon prototype. It uses preloaded demonstration images, deterministic client-side scoring logic, simulated photo inspection flows, and illustrative insurance plan numbers. It does **not** run live computer-vision models on arbitrary uploads, collect real payments, connect to insurer APIs, or issue regulated insurance policies.

---

## 1. Problem Statement

Millions of neighborhood Indian MSMEs (kiranas, pharmacies, mobile/electronics shops, apparel outlets) rely on digital payments daily yet remain severely under-insured:
- **Low risk visibility:** Merchants rarely connect everyday shop conditions—overloaded extension boards, floor-level stock during Mumbai monsoons, single-lock shutters—with sudden financial loss.
- **One-size-fits-all confusion:** Standard commercial policies feel opaque, filled with unfamiliar terms and hidden exclusions.
- **Reactive purchase behavior:** Protection is usually considered only *after* a short-circuit fire, monsoon waterlogging, or burglary.

## 2. Solution: Paytm Dukaan 360

Dukaan 360 embeds proactive protection directly alongside daily Paytm merchant activity across six connected stages:

1. **Merchant Dashboard:** Displays daily Paytm UPI settlement context, a live **Shop Protection Score (0–100)**, existing coverage vs. estimated exposure gap, and a one-tap **Scan My Shop** trigger.
2. **Dukaan Scan:** Lets merchants inspect preloaded Mumbai shop zones (with interactive hazard hotspots) or upload/capture their own shop photo. Custom uploads clearly disclose local simulation mode and allow toggling observed shop conditions rather than faking AI vision outputs.
3. **Business Risk Assessment:** Transparent 8-input questionnaire combined with scan findings and asset values to compute category-level risk severity (Fire, Electrical, Flooding, Theft, Inventory Damage) and illustrative financial exposure with explicit assumptions.
4. **Personalized Insurance Recommendations:** Deterministic matching ranks illustrative MSME protection plans, explains *why* each plan fits the merchant's stock and perils, highlights key exclusions, and offers side-by-side plan comparison.
5. **Simulated Enrollment Journey:** Guided 4-step workflow (Plan Selection → Pre-filled Merchant Review → Transparent Consent & Exclusions → Simulated Confirmation) with zero real payment or policy issuance.
6. **Protection Hub:** Tracks active/simulated policies, renewal reminders, an interactive Risk Reduction Checklist (updating the Protection Score live), and a simulated claims-readiness workflow.

---

## 3. Architecture

```mermaid
flowchart LR
    U[Merchant User] --> UI[React + TypeScript + Tailwind UI]
    UI --> State[useDukaanState Hook & localStorage]
    UI --> Data[Local JSON / Demo Presets & Shop Images]
    State --> Engine[Deterministic Risk & Matching Engine]
    Data --> Engine
    Engine --> Score[Protection & Category Risk Scores]
    Engine --> Exposure[Illustrative Exposure & Gap Model]
    Engine --> Plans[Ranked Plans & Comparison]

    subgraph Proposed Future Production Route
        P1[Paytm for Business App] -.-> P2[Consent-Based Merchant Telemetry]
        P2 -.-> P3[Server-Side Vision & Underwriting API]
        P3 -.-> P4[IRDAI-Licensed Insurer Partner / Broking Bridge]
    end
```

### Proposed Paytm Integration & Insurance Partner Route

In a real production deployment (beyond this hackathon prototype):
- **Paytm Merchant Context (With Merchant Consent):** Existing KYB/profile metadata (shop category, locality, operational tenure) and aggregated settlement trends can pre-fill underwriting fields and estimate business-interruption impact without manual forms.
- **Vision & Risk Service:** Shop photos captured in the Paytm for Business app would be routed to an audited server-side hazard-detection model, returning explainable risk flags for merchant confirmation.
- **Licensed Insurance Partner Bridge:** Policy issuance, premium calculation, servicing, and claims settlement would flow exclusively via APIs to **IRDAI-licensed insurance partners** (and/or a licensed corporate agent / insurance broking entity), with transparent disclosure of policy wordings, deductibles, waiting periods, and exclusions prior to UPI mandate/payment.

---

## 4. Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (Paytm-inspired Navy `#002970`, Cyan `#00BAF2`, White/Slate palette)
- **Icons & Charts:** `lucide-react`, `recharts`
- **State Persistence:** Browser `localStorage` (`paytm_dukaan360_state_v1`) with instant demo switcher and reset

---

## 5. Folder Structure

```text
├── public/
│   └── demo-shops/              # Preloaded Mumbai demonstration shop images
├── src/
│   ├── components/
│   │   ├── DukaanScan.tsx       # Photo preview, simulated scan & custom hazard tags
│   │   ├── EnrollmentJourney.tsx# 4-step guided simulated enrollment
│   │   ├── InsuranceRecommendations.tsx # Ranked plans & comparison table
│   │   ├── MerchantDashboard.tsx# Overview, UPI chart, score & protection gaps
│   │   ├── ProtectionHub.tsx    # Policies, checklist & simulated claim workflow
│   │   ├── RiskAssessment.tsx   # Interactive questionnaire & exposure charts
│   │   ├── RiskBadges.tsx       # Peril & severity indicators
│   │   └── ScoreRing.tsx        # Animated SVG score indicator
│   ├── data/
│   │   └── demoData.ts          # 3 demo Mumbai merchants, presets & illustrative plans
│   ├── hooks/
│   │   └── useDukaanState.ts    # Persistent app state hook
│   ├── types/
│   │   └── dukaan.ts            # TypeScript domain models
│   ├── utils/
│   │   └── riskEngine.ts        # Deterministic risk, exposure & plan matching logic
│   ├── App.tsx                  # Shell, navigation & prototype disclosure header
│   └── main.tsx                 # Entry point
├── index.html
├── package.json
└── README.md
```

---

## 6. Local Setup

### Prerequisites
- Node.js 18+ and npm

### Run Locally
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 7. Demo Recording Walkthrough (2–3 Minutes)

1. **Merchant Dashboard (0:00–0:35):** Introduce *Shree Ganesh Kirana & General Store (Dadar West, Mumbai)*—show daily Paytm UPI volume (`₹28,400`), Protection Score, and the `₹1.5L` legacy fire policy vs. uncovered monsoon/electrical exposure. Click **Scan My Shop**.
2. **Dukaan Scan (0:35–1:15):** Click through the preloaded *Kirana Billing & Shelf Zone* and *Back Stockroom (Monsoon View)* photos. Highlight the animated inspection sequence, hotspot pins, and plain-language risk explanations. Mention that custom photo uploads are also supported with transparent simulated tagging.
3. **Business Risk Assessment (1:15–1:45):** Show the category risk bar chart and illustrative financial exposure assumptions. Toggle a safety option (e.g., *Install 4 kg ABC Fire Extinguisher*) and show the Protection Score updating immediately.
4. **Personalized Recommendations & Comparison (1:45–2:15):** Review the ranked illustrative plans, *Why this matters for your shop* callouts, and exclusions. Compare *Mumbai Monsoon & Stock Shield* vs. *Paytm Dukaan 360 Comprehensive* side-by-side, then click **Select & Simulate Enrollment**.
5. **Simulated Enrollment & Protection Hub (2:15–2:50):** Step through merchant review, check the 3 transparent consent boxes, complete simulated enrollment, and open the **Protection Hub** to show the updated score, renewal reminder, checklist, and simulated claim intimation workflow.

---

## 8. Known Limitations & Non-Claims

- **Simulated AI:** Preloaded demo scans use curated hazard annotations; arbitrary uploaded photos do not invoke a real computer-vision inference endpoint.
- **Illustrative Numbers:** Premiums, coverage limits, deductibles, and financial exposure estimates are educational placeholders, not actuarial quotes or binding offers.
- **No Financial or Regulatory Execution:** No payment gateway, KYC verification, insurer API, or regulated policy issuance is implemented.
