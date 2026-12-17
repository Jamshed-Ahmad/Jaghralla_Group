# Content Verification & Client Sign-Off Registry — Jaghrala Group

Primary Source of Truth: `A A GROUP - MUNAF A. JAGHRALA.pdf` (12-page Corporate Profile) and `Logo Image/Logo.png`.

---

## 1. Verified Company Facts (Used Directly on Website)

- **Website Banner / Logo Name:** Jaghrala Group (displaying the supplied official logo from `Logo Image/Logo.png`)
- **Documented Corporate Profile & Portfolio Entity:** A. A. Group (sourced from `A A GROUP - MUNAF A. JAGHRALA.pdf`, explicitly attributed to A. A. Group throughout the website)
- **Business Focus:** Privately owned real estate and infrastructure development group operating across Mumbai and Maharashtra, India.
- **Documented Business Activities:** Real estate development, land development, land banking, residential development, commercial development, building construction, and infrastructure development.
- **Personnel Experience:** More than 50 years of collective experience among key personnel in land banking and the local construction industry (presented carefully without making guaranteed performance claims).
- **Historical Milestones:**
  - **1971:** Suleman Karimad Jagrala established the business as a proprietorship to provide realty units to the general public.
  - **1989:** Akbar Suleman Jagrala (son of Suleman Karimad Jagrala) continued the family business in Mumbai's infrastructure and real estate sectors through sister-company concerns.
  - **Present Profile:** Munaf A. Jaghrala is identified as Chairman.
- **Leadership & Management Demo Structure (`src/data/leadership.ts`):**
  - **Chairman:** Mr. Munaf A. Jaghrala (`Chairman`) — portrait & biography pending client approval (`Profile Coming Soon`).
  - **Founder:** Name `To Be Announced`, Designation `Founder` — portrait & biography pending client approval (`Profile Coming Soon`).
  - **Management:** Name `Mansoor Jaghrala`, Designation `To Be Announced` — portrait & biography pending client approval (`Profile Coming Soon`).
  - **Additional Team Member:** Name `To Be Announced`, Designation `To Be Announced` — details pending client approval (`Details to Be Announced`).
  - *Note:* The brochure-era "Provide Services Team" section (Architects, Civil Engineer, Elevation & Designer, MEP) is excluded from the corporate website.
- **Vision & Values:** Sustainable business growth, exceptional value for clients, integrity, honesty, fairness, high ethical standards, quality-focused development, comfortable and luxurious residential spaces, customer satisfaction, continuous improvement, and high-quality residential and commercial infrastructure.
- **Group & Sister-Concern Historical References (Introduction):** Vadanwala CHS (Malad West), Madhur CHS (Malad West), Live Well CHS (Jogeshwari West), Pakiza CHS (Jogeshwari West), Suleman Arcade, Papillon CHS, Lake Bloom CHS, Silicon Park, Blossom Park, Clifton Hotel.

---

## 2. Content Awaiting Client Approval

1. **Brand Mark & Logo Standardisation:** Website branding is updated to **Jaghrala Group** using `public/assets/logo/Logo-transparent.png` (alpha-cleaned from `Logo Image/Logo.png`). Client may optionally supply an `.svg` vector master if desired.
2. **Privacy Policy & Terms Copy:** Baseline informational legal text is provided at `/privacy-policy` and `/terms`; legal counsel review is recommended prior to public domain launch.
3. **Production Domain URL (`VITE_SITE_URL`):** Canonical tags and Open Graph `og:url` / `og:image` absolute URLs activate once the final production domain is configured.
4. **Enquiry Consent & Routing:** Confirm internal workflow and recipient address for incoming website enquiries.

---

## 3. Missing Project Data (Explicitly Marked `null` / Hidden Until Provided)

| Project | Missing / Unconfirmed Fields | Source Category |
|---|---|---|
| **J Crown** (Taloja, Navi Mumbai) | Occupation Certificate (OC) year (`null`); completion verification | Completed Projects |
| **Hotel Clifton** (Jogeshwari) | Individual current operational/completion confirmation despite OC 2020 | Completed / Running Projects |
| **Marol** (Marol, Mumbai) | Occupation Certificate (OC) year (`null`); current completion status | Completed / Running Projects |
| **Silicon Park No. 3** | Site location (`null`), OC year (`null`), current completion status | Completed / Running Projects |
| **Orca Heights** | Site location (`null`), OC year (`null`), current completion status | Completed / Running Projects |

*No apartment sizes, unit pricing, amenities, possession timelines, or RERA registration numbers have been fabricated for any project.*

---

## 4. Visual & Asset Verification Notes

- **Project Visuals:** All 12 project visuals (`suleman-arcade.jpg` through `orca-heights.jpg`) were extracted directly from Pages 6–11 of the supplied PDF. Note that several PDF visuals are architectural elevation renderings rather than post-completion site photographs.
- **Chairman Portrait:** No portrait photograph of Munaf A. Jaghrala was supplied; a neutral architectural placeholder is rendered with an explicit status label.
- **Hero Image:** `public/assets/architecture/hero-architecture.jpg` is generic illustrative architectural imagery, explicitly labeled as illustrative and never attributed to a Jaghrala Group project.

---

## 5. Contact Details Requiring Confirmation

Documented on Page 12 of `A A GROUP - MUNAF A. JAGHRALA.pdf` and displayed transparently with a "pending client confirmation" notice:
- **Office Address:** 109, 1st Floor, Abba Residency, Opp. Railway Station, Jogeshwari (West), Mumbai - 400102
- **Telephone:** 022-26797243 / 9820756491
- **Email:** `Mr.jaghrala@gmail.com`
- **Social Media Links:** None documented in the profile; none added or invented.

---

## 6. Features Requiring External Credentials

- **Enquiry Form Email Dispatch (`/api/enquiry`):** Requires server-side environment variables (`ENQUIRY_RECIPIENT_EMAIL`, `ENQUIRY_FROM_EMAIL`, and either `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` or `RESEND_API_KEY`). Until configured, the backend returns HTTP `503 SERVICE_UNCONFIGURED` and the UI displays an honest pending-configuration state.
