import { CONTACT, HCI_REFERENCES, HERY_HANIPAN, MORE_PROJECTS, SOCIAL, experience, highlight, organizations, projects, skills, toArtifacts, type PlaceNames, type StrengthKey } from "./shared";
import type { SiteContent } from "./types";

/** What each field photo shows, keyed by file name (content/photos.json). */
const PHOTO_CAPTIONS: Record<string, string> = {
  "1767448192604": "Mapping out the app's data flow on a whiteboard.",
  "IMG_20231004_103159": "Walking a partner team through the web dashboard.",
  "DSC03273": "Showing a partner how the app works.",
  "DSC03284": "A relaxed chat with partners over snacks.",
  "1767448015071": "Walking a full room through the app.",
  "1767470111411": "Field visit: explaining how trees are monitored.",
  "1776178418132": "Training session with a partner team.",
  "1776178632321": "With a partner field team on site.",
  "20260323_050719554_iOS": "Watching the Real-time Map demo with the partner team.",
  "20260325_044654049_iOS": "Talking through field challenges with the partner team.",
  "20260325_044700303_iOS": "Walking through tips for slow GPS fixes.",
  "20260325_054100388_iOS": "Group photo with the partner team.",
  "20260324_051618365_iOS": "Checking a young tree in the field with the partner team.",
  "WhatsApp_Image_2026-07-15_at_12.21.00": "Sharing TREEO's work with a visiting group.",
  "WhatsApp_Image_2026-07-15_at_12.21.01": "A walk-through with visiting guests.",
  "WhatsApp_Image_2026-12-03_at_22.39.55": "Trying out a field device with the team.",
  "WhatsApp_Image_2026-12-03_at_22.39.55_1": "Unpacking and setting up field equipment together.",
  "WhatsApp_Image_2026-12-03_at_22.54.15": "Checking a trunk measurement in the TREEO app.",
  "WhatsApp_Image_2026-12-03_at_22.54.16": "Measuring a shade tree among the coffee.",
  "1767450272259": "Product promotion in a shopping mall.",
  "1767450462000": "At the Quick exhibition stand.",
  "WhatsApp_Image_2026-12-03_at_22.39.56": "Servicing a Quick tractor on site.",
  "WhatsApp_Image_2026-12-03_at_22.39.57": "A break on a hilltop between site visits.",
  "WhatsApp_Image_2026-12-03_at_22.39.56_1": "Team photo with the Quick crew in front of the tractors.",
  "quick-truck-banner-makassar": "With the Quick team and the Quick Truck banner.",
  "1767449744249": "Handing over supplies at the workshop.",
  "1767449865596": "Handing over an operational motorbike, with the paperwork.",
  "1767448633670": "Safety gear on at the timber yard.",
  "1767449049378": "Working on data right in the field.",
  "1767449198151": "Measuring tree diameter (DBH) with a tape.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_3": "An evening with colleagues at the field house.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_2": "Team photo from above, in front of the field office.",
  "1767449413255": "Sorting seedlings into crates.",
  "1767450018751": "Team briefing at the field base.",
  "1767450619913": "Group photo with mentors and staff at BPS Kotawaringin Timur during the internship.",
  "WhatsApp_Image_2026-12-03_at_22.39.56_2": "Reviewing and processing survey documents with the intern team at BPS Kotawaringin Timur.",
  "WhatsApp_Image_2026-12-03_at_22.39.55_2": "With fellow interns at the BPS Kotawaringin Timur office in Sampit.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_1": "Sharing ideas in a class discussion during the BPS internship.",
  "1767470916699": "My workstation while building Android apps.",
  "ojang-app-field-test": "Field-testing the app with the team in Ojang village, Flores.",
  "WhatsApp_Image_2026-12-03_at_23.02.24_1": "Team photo with TREEO colleagues in Bali.",
  "changi-airport-coding": "Writing code between flights at Changi Airport.",
  "in-flight-coding": "Still writing code once on board.",
  "WhatsApp_Image_2026-12-03_at_23.02.25": "Configuring an app's data-collection questionnaire, with design notes alongside.",
  "1767470404965": "Showing a field team how to use the app.",
  "IMG_20250813_085717": "Coffee with farmers on a field visit.",
  "IMG-20250812-WA0007": "Opening a training session with the field team.",
  "bali-remote-work": "Working remotely from Bali.",
  "WhatsApp_Image_2026-12-03_at_23.02.24": "At work in a partner's office in Malang.",
  "1767469955052": "At Carbon Digital Conference Indonesia 2023 in Bali.",
  "IMG_0835": "Group photo in front of the TREEO mural.",
  "DSC02001": "Team dinner with colleagues.",
  "IMG-20250429-WA0007": "Checking a tree record in the app together.",
  "IMG-20250429-WA0008": "Looking at a young tree with a partner.",
  "IMG-20250429-WA0005": "Training a field team member and showing how the TREEO app works.",
  "DSC03948": "Looking out over the hills in the fog.",
  "DSC03958": "The app's go/no-go zone map, next to a tree photo.",
  "DSC04045": "Going through the app with the field team.",
  "DSC04067": "A break on the trail with the field team.",
  "IMG-20250206-WA0010": "Presenting TREEO's solutions in a hybrid meeting.",
  "PXL_20240517_043744399": "Fresh coconuts with the local team.",
};

/** Town or regency and its province or country, for each place in content/places.ts. */
const PLACE_NAMES: PlaceNames = {
  denpasar: { name: "Denpasar", region: "Bali" },
  kintamani: { name: "Kintamani", region: "Bali" },
  bali: { name: "Bali", region: "Indonesia" },
  "bandar-lampung": { name: "Bandar Lampung", region: "Lampung" },
  sekincau: { name: "Sekincau", region: "Lampung" },
  "batu-brak": { name: "Batu Brak", region: "Lampung" },
  yogyakarta: { name: "Yogyakarta", region: "Special Region of Yogyakarta" },
  jakarta: { name: "Jakarta", region: "Indonesia" },
  "samboja-lestari": { name: "Samboja Lestari", region: "East Kalimantan" },
  cimaung: { name: "Cimaung", region: "West Java" },
  flores: { name: "Flores", region: "East Nusa Tenggara" },
  solok: { name: "Solok", region: "West Sumatra" },
  "palangka-raya": { name: "Palangka Raya", region: "Central Kalimantan" },
  "gunung-mas": { name: "Gunung Mas", region: "Central Kalimantan" },
  malahoi: { name: "Malahoi", region: "Central Kalimantan" },
  sampit: { name: "Sampit", region: "Central Kalimantan" },
  balikpapan: { name: "Balikpapan", region: "East Kalimantan" },
  maumere: { name: "Maumere", region: "East Nusa Tenggara" },
  ojang: { name: "Ojang", region: "Flores, East Nusa Tenggara" },
  changi: { name: "Changi", region: "Singapore" },
  medan: { name: "Medan", region: "North Sumatra" },
  malang: { name: "Malang", region: "East Java" },
  morowali: { name: "Morowali", region: "Central Sulawesi" },
  manado: { name: "Manado", region: "North Sulawesi" },
  makassar: { name: "Makassar", region: "South Sulawesi" },
  bengaluru: { name: "Bengaluru", region: "India" },
};

const STRENGTH_LABELS: Record<StrengthKey, string> = {
  communication: "Communication & Stakeholder Relations",
  fieldops: "Field Visits & On-site Operations",
  datamonitoring: "Data Monitoring, Quality & Reporting",
  training: "Training & User Documentation",
  uiux: "UI/UX & Product Design",
  opsmgmt: "Operations & Process Management",
};

const exps = experience([
  {
    role: "Technology & Customer Success Manager",
    company: "TREEO Indonesia",
    period: "May 2026 – Present",
    body: [
      highlight(
        "Lead TREEO's Technology and Customer Success end-to-end, supporting projects and partners across South and Southeast Asia. My work brings together people, product and code: leading the team, setting product priorities, building the dMRV app, the web platform and the automation behind field workflows, safeguarding the data behind carbon and EUDR reporting, and turning field and platform data into insights that guide decisions. I also work closely with our partners as their go-to for troubleshooting and technical support, with hands-on training and clear documentation to help their teams work with confidence.",
        "Lead TREEO's Technology and Customer Success end-to-end",
      ),
    ],
  },
  {
    role: "Operations & Customer Success Manager",
    company: "TREEO",
    period: "May 2024 – May 2026",
    body: [
      highlight(
        "Ran daily operations across five Tree Planting Partners in five Indonesian regions (NTT, Belitung, Central Java, West Java and Southeast Sulawesi) — planning and monitoring planting programs, acting as the single point of contact for each partner, and safeguarding data quality and reporting — while owning customer success in the field: assessing TREEO user experience, monitoring daily system activity, and refining the app's UI/UX.",
        "five Tree Planting Partners",
      ),
    ],
  },
  {
    role: "Customer Success Engineer",
    company: "TREEO",
    period: "May 2023 – May 2024",
    body: [
      "Assessed and evaluated TREEO user experience in the field.",
      "Monitored daily system activity on the cloud platform.",
      "Contributed to the improvement and development of the app UI/UX.",
      highlight("Provided direct technical support and training to users.", "direct technical support and training"),
    ],
  },
  {
    role: "Software Engineer",
    company: "Freelance Consultant",
    period: "Oct 2022 – Apr 2023",
    body: [
      highlight(
        "Built and shipped Android applications in Kotlin and Java for three clients, taking each product from wireframes and high-fidelity mockups through to release. Worked closely with stakeholders to turn business requirements into clear, usable interfaces, including configurable data-collection questionnaires for field teams. Delivered projects remotely and kept them on schedule, even while travelling.",
        "Android applications in Kotlin and Java",
      ),
    ],
  },
  {
    role: "HPPS Project Coordinator Assistant",
    company: "Fairventures Worldwide",
    period: "Feb 2022 – Mar 2023",
    body: [
      highlight(
        "Prepared data flows and safety materials, managed the data collection and processing process, and ensured new safety procedures were consistently applied across all team members.",
        "new safety procedures",
      ),
    ],
  },
  {
    role: "General Affairs Officer",
    company: "Fairventures Worldwide",
    period: "Oct 2019 – Feb 2022",
    body: [
      highlight(
        "Managed all office operations, covering contract administration, asset handovers, coordination of security and driver teams, maintenance of the operational vehicle fleet, and inventorying all company assets.",
        "all office operations",
      ),
    ],
  },
  {
    role: "Demonstration Officer",
    company: "Quick Tractor",
    period: "Jul 2019 – Sep 2019",
    body: [
      highlight(
        "Managed end-to-end B2B communication and demonstrated the Quick Tractor product for oil palm plantations across Sumatra, Sulawesi, and Kalimantan.",
        "Quick Tractor product",
      ),
    ],
  },
  {
    role: "Intern",
    company: "Indonesia Central Bureau of Statistics",
    period: "Jul 2018 – Dec 2018",
    body: [
      highlight(
        "Entered and checked data from BPS Kotawaringin Timur survey documents with care, then processed it into data visualizations such as charts and tables to support accurate, easy-to-understand statistical reporting.",
        "data visualizations such as charts and tables",
      ),
    ],
  },
], PHOTO_CAPTIONS, PLACE_NAMES, STRENGTH_LABELS);

export const en: SiteContent = {
  lang: "en",
  meta: {
    title: "Mardiansyah Gunting — Technology & Customer Success Manager",
    description:
      "Product and technology for carbon MRV at TREEO Indonesia — keeping tree and carbon data trustworthy from the field to the report, and building the apps, web platform and automation behind it.",
  },
  name: "Mardiansyah Gunting",
  role: "Technology & Customer Success Manager · Leading product, partners & field operations",
  status: { label: "Get in touch", note: "Send me an email" },
  hero: [
    "I help forest and carbon projects get tree data they can trust: I train field teams, support partners and build the ",
    { text: "apps", href: "#projects" },
    " that carry every measurement from the field to the report. Today at ",
    { text: "TREEO Indonesia", href: "https://treeo.id/" },
    ".",
  ],
  now: {
    lead: "Right now I'm Technology & Customer Success Manager at",
    company: "TREEO Indonesia",
    rest: "I help set product priorities through backlog refinement and sprint planning, build the dMRV app and the EUDR web platform, visit partners in the field, and keep tree and carbon data reliable enough to support data-driven decisions.",
    about: [
      "I joined the Fairventures family in October 2019, first at Fairventures Worldwide running office operations and then coordinating field data and safety. In 2023 I moved to TREEO, starting on the data side: cleaning plot data, setting up GPS devices and training field teams. That grew into customer success and data validation, then into delivering carbon projects for clients, and since 2026 into product and code. The domain has stayed the same throughout — tree and carbon data that holds up when someone checks it — and so has the aim: something measurable, useful, and built to last.",
      "Working alongside startups, international NGOs, and government institutions has taught me to adapt quickly and communicate across cultures — and convinced me that the best outcomes come from pairing real domain knowledge with the right technology. I'm always happy to talk about new ideas and collaborations.",
    ],
  },
  organizations: organizations({
    "treeo-indonesia": { name: "TREEO Indonesia", note: "2026 – now" },
    "fairventures-digital": { name: "TREEO", note: "TREEO · 2023 – 2026" },
    "fairventures-worldwide": { name: "Fairventures Worldwide gGmbH", note: "2019 – 2023" },
    "karya-hidup-sentosa": { name: "CV Karya Hidup Sentosa", note: "Quick · 2019" },
    bps: { name: "Badan Pusat Statistik", note: "Statistics Indonesia · 2018" },
  }),
  productsLine: [
    "I build products at work and projects of my own — several of the personal ones are open on ",
    { text: "GitHub", href: MORE_PROJECTS },
    ".",
  ],
  projects: projects(
    {
      "akar-dmrv": {
        title: "AKAR dMRV",
        kind: "Mobile app · Flutter",
        brief: { problem: "Field teams must collect measurements that can be verified, often outdoors, under time pressure and without signal.", role: "Built the app in Flutter: routing, local database, dashboard, GPS walk mapping and the EUDR plot map.", result: "An interface that guards data quality at the moment of capture, so carbon reports rest on sound field data." },
        summary:
          "AKAR dMRV is TREEO Indonesia's mobile app for digital Measurement, Reporting & Verification (dMRV). In field measurement, the interface is part of the instrument: a mistake made while recording a plot or a tree carries through to the carbon estimate. The app therefore treats data quality as a Human-Computer Interaction (HCI) problem as well as a technical one. One app serves both carbon projects and EUDR compliance: plot mapping, tree measurement, DBH and species detection from photos with an estimate of the carbon stored (tCO₂), socio-economic surveys, and deforestation checks. I built this app in Flutter.",
        body: [
          "What I built includes app routing, the local database, the dashboard, carbon plot detail, land plotting by GPS walk, and the plot map for EUDR.",
          "The source code is confidential and belongs to TREEO Indonesia. The screens follow the real app in its demo project, with some wording and tasks adapted; the map, the land photo's background, the e-mail address and the tCO₂ figure are samples, so no real plots or contact details are shown.",
        ],
        design: {
          title: "Design rationale: a Human-Computer Interaction view",
          lead: "Field officers work outdoors, on the move and often offline, with their attention split between the phone and the land. The main design decisions respond to those conditions, and each can be read against an established HCI principle.",
          items: [
            { principle: "Error prevention", text: "The camera stays locked until GPS accuracy reaches ±5 m. This is a forcing function (Norman, 2013): an imprecise photo is stopped before it enters the dataset, rather than corrected afterwards. The screen also states the current accuracy and the reason for the lock, so the constraint is understood and not just imposed." },
            { principle: "Visibility of system status", text: "GPS accuracy, unsent data and task progress, such as “3 of 4 corners”, are shown on the screens where they matter. Without signal, people cannot tell whether their work is safe unless the app says so; continuous feedback closes that gap (Nielsen, 1994)." },
            { principle: "Recognition and reach", text: "One question, “What do you want to record?”, opens four choices, each with an icon, a name and a short description, so officers recognise the task instead of recalling a menu path (Nielsen, 1994). The large record button sits in the bottom bar, near the thumb; by Fitts's law (1954), larger and closer targets are faster to reach." },
            { principle: "Managing cognitive load", text: "A 70-question interview is divided into ten sections with progress always in view. Smaller steps reduce what the interviewer must hold in mind (Sweller, 1988) and leave more attention for the person being interviewed." },
            { principle: "Calibrated trust in AI", text: "Detection results are presented as estimates: “About 6.9 cm”, or a ranked list of species with a confidence for each. Showing uncertainty and offering “Measure again” keeps the judgement with the field officer, in line with the Guidelines for Human-AI Interaction (Amershi et al., 2019)." },
            { principle: "Recovery from errors", text: "When a check fails, the message names the problem and the remedy in plain words: “Latitude and longitude look swapped. Map it again.” The error can be fixed while the team is still near the plot (Nielsen, 1994)." },
            { principle: "Accessibility", text: "Status is never carried by colour alone: every coloured label also has a word, such as “To do”, “Started” or “Fix” (WCAG 1.4.1). The interface language can be switched, so people can work in the language they know best." },
          ],
          referencesTitle: "References",
          references: HCI_REFERENCES,
        },
        captions: [
          "Home: the active project, my tasks, and the modules, from EUDR Readiness to Tree Monitoring.",
          "Map with satellite imagery: plots, a search for plots or producers, and the GPS accuracy.",
          "One button to start recording: land survey, tree measurement, questionnaire or task evidence.",
          "EUDR Readiness: every kind of field task in one list, from plot mapping and land photos to documents, interviews and deforestation checks.",
          "Land photos, one for each of the four corners: the camera stays locked until the GPS accuracy meets the ±5 m standard, so the data stays accurate.",
          "DBH detection: the trunk diameter measured from a photo with a TREEO card as the scale, with the estimated tCO₂ right below it.",
          "Species detection: likely species from a photo of the leaves, with a confidence for each.",
          "Questionnaire in sections, here the socio-economic one, with progress always in view.",
          "Dashboard, counted on the phone with no signal needed: what is still on the phone, what was sent, and records per day.",
          "Profile: switch language, send waiting data, and check the app version.",
        ],
      },
      "akar-eudr": {
        title: "AKAR for EUDR",
        kind: "Web app · Next.js",
        brief: { problem: "Supply chains selling into the EU must show their plots are free of deforestation after 31 Dec 2020.", role: "Built the web app in Next.js.", result: "Five guided steps from plots to a due diligence statement, with automatic geometry and satellite checks." },
        summary:
          "TREEO Indonesia's AKAR web app for the EU Deforestation Regulation (EUDR), live at treeo.id/app. It walks a supply base through five steps — setup, plots, legality, risk and the due diligence statement (DDS) — with geospatial automation that checks every plot's geometry and screens it against the 31 Dec 2020 cut-off on satellite imagery. I built this app in Next.js.",
        body: ["The source code is confidential and belongs to TREEO Indonesia. The screenshots are of the real app; supply bases, plots, producers and consignments are sample data, so no real names or locations are shown."],
        captions: ["Overview: each supply base moves from plots to cases to due diligence.", "Plots and screening: upload, geometry checks and each plot's 31 Dec 2020 verdict on the satellite map.", "One plot up close: seven geometry checks, the satellite screening signals and the forest-change timeline.", "Legality: one file per producer — land right, STDB, Kawasan Hutan and FPIC.", "Risk & mitigation: Art. 10 assessments for consignments and suppliers.", "DDS export: consignments and the due diligence statement.", "After submission: the TRACES reference and verification numbers, the amend deadline and the exports.", "Due diligence report: the assessment finding and shipment details, ready to print as a PDF.", "Report, part A: deforestation-free evidence with a map of every contributing plot.", "Report, parts B and C: legality under Article 2(40) and the risk assessment."],
      },
      "workflow-automation": {
        title: "Workflow Automation",
        kind: "Internal · Python",
        brief: { problem: "Cleaning and reformatting raw data files by hand took up the team's time.", role: "Built Python scripts that extract, validate and reformat files on a schedule.", result: "Daily data work runs reliably, without manual tidying." },
        summary:
          "Built internal automation to streamline data workflows (ETL: Extraction, Transformation, Loading) and format updates. Improved the team's daily operational efficiency through reliable, safe handling of raw data.",
        captions: ["Raw data in, a clean report out — extracted, transformed and loaded on a schedule.", "How the automation works"],
      },
      "treeo-website": {
        title: "TREEO Indonesia Website",
        kind: "Website · Next.js",
        brief: { problem: "The company site had to load fast and read well on phones.", role: "Helped build the site: CMS content blocks and their renderers, web animations and the footer (Next.js, Wagtail CMS).", result: "Smoother animations and a responsive mobile layout." },
        summary:
          "Helped build the TREEO Indonesia website, optimizing its animations and designing a responsive mobile layout to improve performance and user experience on mobile devices.",
        body: [
          "The 2026 rebuild runs on Next.js with a Wagtail CMS: I helped with the CMS content blocks and their renderer, the web animations and the footer.",
          ["I also built ", { text: "AKAR for EUDR", project: "akar-eudr" }, " (treeo.id/app)."],
        ],
        captions: ["The home page on a tablet, with its illustrated, scroll-driven animation.", "Nature-based solutions: reforestation, agroforestry, regenerative agriculture and biochar.", "TREEO dMRV, one of the sections the visitor scrolls through."],
      },
      "sam": {
        title: "SAM — Simplified Agroforestry Model",
        kind: "Desktop app · Rust",
        summary:
          "SAM is a desktop app that helps students explore agroforestry hands-on. In a single class, they can compare oil palm, Liberica coffee and reforestation on a 1 ha plot over 30 years, and see how choices of species, site and management shape income, labour, costs and carbon. It is built for Van Hall Larenstein University of Applied Sciences (VHL) in the Netherlands.",
        body: [
          "The app is built with Rust and Tauri, so it is light, fast and runs smoothly on macOS, Windows and Linux. Install it once and it is ready to use: no sign-up and no internet connection needed, which makes it easy to use in any classroom. Results come as 11 easy-to-read KPI charts, up to three scenarios can be compared side by side, and everything can be exported to CSV or PNG.",
          ["I developed this app with the support of ", { text: "Hery Hanipan", href: HERY_HANIPAN }, ", a forest scientist who leads the data calibration and the science behind the model."],
          "SAM is an internal TREEO Indonesia project, so its source code is not public. The screens shown here come from the version in development.",
        ],
        captions: ["Adjust management: species and sliders for planting density, fertiliser and prices, with the KPI charts updating live.", "View KPIs: break-even year, cumulative balance, labour, carbon stock and 11 charts.", "Compare up to three scenarios against a baseline."],
      },
      "ops-toolkit": {
        title: "Office Automation Toolkit",
        kind: "Python tools",
        brief: { problem: "Small admin jobs quietly eat into the working day.", role: "Wrote five Python tools: backups, safe folder merges, PDF locking, TREEO Cloud links and WhatsApp broadcasts.", result: "Repetitive jobs done with a single command." },
        summary:
          "Small Python tools for the admin chores that quietly eat up a day: backing up only the documents that matter, merging folders without overwriting anything, password-protecting PDFs, turning plot IDs into TREEO Cloud links, and sending one message to a whole contact list.",
        body: [
          "folder-compress — archives only the file types you choose (zip, tar.xz or 7z).",
          "folder-mover — merges folders safely, never overwrites a file, then clears out the empty ones.",
          "PDF-password — makes a password-protected copy of a PDF.",
          "merge-link — adds a TREEO Cloud link for every plot ID in a CSV.",
          "wa-broadcast — sends one WhatsApp message to a list of contacts.",
        ],
        captions: ["Five small tools, one for each repetitive chore.", "Run it once from the terminal; the repetitive part is done."],
      },
      "polybag-counter": {
        title: "Polybag Counter",
        kind: "Nursery seedling counter",
        summary:
          "In a nursery, the number of seedlings changes every time some leave, arrive or die. Polybag Counter works out the stock from rows, polybags per row and beds, then keeps it up to date with every record.",
        features: ["Areas with a species, a note and their own beds, showing how many seedlings are left.", "A stock check: a record cannot take out more seedlings than the area has.", "Totals by area, species and month, the survival rate, and an Excel export."],
        body: ["Works offline. In Indonesian and English, for the app and the Excel file. Uninstalling the app deletes its data, so export to Excel first."],
        captions: ["The calculator on a phone: rows × polybags per row × beds.", "The report on a tablet: stock, survival rate and totals (sample data)."],
      },
      "clino-converter": {
        title: "Clino-Converter",
        kind: "Tree height calculator",
        summary:
          "Volunteers need tree heights without climbing the tree. Clino-Converter uses the two-angle clinometer method: enter the distance to a tree and two sighting angles, and it does the trigonometry. Built for TREEO Indonesia's environmental volunteers, and light enough for low-RAM phones.",
        features: ["Correct whether the base of the tree is below or above eye level.", "An illustrated guide to the formula, with steps and accuracy tips.", "Out-of-range values are explained next to the field."],
        body: ["Works offline, with no login. In Indonesian and English."],
        captions: ["10 m away, 45° up to the top and 9° down to the base: 11.58 m.", "On a tablet: the inputs on the left, the height on the right.", "The two-angle clinometer method: one distance, two sighting angles."],
      },
      "dbh-meter": {
        title: "DBH Meter",
        kind: "Tree diameter estimator",
        summary:
          "Measuring a trunk's diameter usually means having a tape at hand. DBH Meter estimates it from one photo: stand 1 metre from the trunk, take the picture at chest height (1.3 m), and check the two lines on its edges. No reference card needed.",
        features: ["Finds both edges of the trunk; drag the lines to correct them. When no trunk is found, it shows no number until you place them yourself.", "A list of trees with photo, name or species, and note.", "Exports everything as one ZIP with a CSV file and the photos; data can only be reset after an export was saved."],
        body: ["The result is an estimate: standing 10 cm too close or too far changes it by about 10%, and it has not yet been checked against a tape on real trees. Use a tape when you need an exact number. Works offline, with no login. In Indonesian and English."],
        captions: ["The estimated diameter on a phone, with both edges marked. The trunk is a drawn test image.", "The same result on a tablet, also with a drawn test image."],
      },
      "bakul": {
        title: "Bakul",
        kind: "Money notebook",
        summary:
          "Small daily spending is easy to lose track of when nothing is written down. Bakul is a personal money notebook: make a wallet for each place you keep money, record what comes in and goes out, and see the balance right away, in Indonesian rupiah.",
        features: ["Balance first: Home opens with the total, money in, money out and the latest transactions.", "Several wallets, with categories such as food, transport, bills and salary.", "A report of income and expenses, with search and a filter."],
        body: ["Works offline, with no account and no internet permission. In Indonesian and English. There is no backup or export yet, so uninstalling the app deletes its data."],
        captions: ["Home on a phone: balance, money in and out, and recent transactions (sample data).", "On a tablet, the same Home in two columns."],
      },
      "minimal-launcher": {
        title: "Minimal Launcher",
        kind: "Home screen · Java",
        summary:
          "I built this because I caught myself picking up my phone without meaning to, and closing apps an hour later. Minimal Launcher replaces the Android home screen with a calm black page: the time, the date, this week's calendar, a few apps I choose, and nothing to scroll. Screen time sits right there on Home, per day or per week, so I see how much I have used the phone before I open anything else.",
        body: [
          "Apps used an hour or more a day are tagged Heavy, two hours or more Addictive, so the habit-forming ones stand out. Everything else is a swipe up away: the keyboard opens at once, and typing a few letters starts an app, so there is no grid of icons to drift into. It works on phones and tablets.",
          "Written in plain Java on the Android SDK and built without Gradle, about 50 KB. No ads, no tracking and no internet permission: screen time is read from Android's own usage records, the same source as Digital Wellbeing, and never leaves the phone. Open source on GitHub.",
        ],
        features: ["Screen time on Home, by day or by week; tap it to see every app.", "A calendar with the events already on the device, by day, week or month.", "An optional lock-screen clock with your next three events; your PIN or fingerprint still protects the phone."],
        captions: ["Home on a phone: the time, this week's calendar, screen time and a few apps.", "On a tablet: the whole month beside screen time and the pinned apps.", "Long-press menus, settings and the app list with the keyboard already open."],
      },
      "nulis": {
        title: "Nulis",
        kind: "Notes app",
        summary:
          "A quick note should not need an account, or a save button to remember. Nulis opens on your notes, saves while you write, and stays simple.",
        features: ["Autosave: write, go back, done.", "Search in titles and text, and pin important notes to the top.", "Six colors to tell notes apart, and undo after deleting."],
        body: ["Works offline, with no login and no internet permission. In Indonesian and English, with a dark mode."],
        captions: ["The note list on a phone, with a pinned note and colors (sample notes).", "On a tablet, notes spread over more columns."],
      },
      "tudu": {
        title: "TuDu",
        kind: "To-do list",
        summary:
          "A long, flat list hides what is urgent. TuDu sorts tasks into Overdue, Today, Upcoming, No due date and Done, so the next thing to do is always near the top. It began as a set of login screens; version 2.0 turned it into a working offline app.",
        features: ["Due dates, priorities and notes on every task.", "Search, filters and a bar showing overall progress.", "Undo after deleting a task."],
        body: ["Works offline, with no account. In Indonesian and English, light and dark. Reminders are not included yet."],
        captions: ["The task list on a phone, grouped by due date (sample tasks).", "On a tablet: progress and filters on the left, tasks on the right."],
      },
      "oboy": {
        title: "Oboy",
        kind: "Ride-hailing demo",
        summary:
          "Oboy is a demo, not a real service: orders, drivers, vehicle movement and the balance are all simulated. No driver will come and no money is charged. It shows how a ride-hailing app works from start to finish: choose a pickup point and a destination, see the fare, follow the trip on a map, then rate the driver.",
        features: ["Bike or car between 10 places in Jakarta, with automatic fares and discounts.", "A map you can pan and zoom; without a connection, an illustrated map takes its place.", "Trip history, cancelling before the trip starts, and a demo balance to top up."],
        body: ["No login, and no location permission. The internet is only used to load the map. In Indonesian and English."],
        captions: ["Choosing a vehicle on a phone; the yellow label says the trip is simulated. Map data © OpenStreetMap contributors.", "A simulated trip on a tablet. Map data © OpenStreetMap contributors."],
      },
      "kertas-gunting-batu": {
        title: "Kertas Gunting Batu",
        kind: "Rock paper scissors game",
        summary:
          "Quick games often end in “wait, who won?”. In this best-of-five game of rock paper scissors against the phone, every round says why it was won, such as “Rock beats Scissors”, and the first to three wins takes the match.",
        features: ["Each round is marked with both a color and a symbol.", "In Indonesian, English and Mandarin.", "The score survives turning the screen, and a restart can be undone."],
        body: ["Works offline, with no login and no internet permission. Light and dark themes."],
        captions: ["A round on a phone: paper beats rock.", "A draw on a tablet, with the hands and the choices side by side."],
      },
      "kalkula": {
        title: "Kalkula",
        kind: "Calculator",
        summary:
          "Kalkula is a simple calculator for everyday sums: the result appears while you type. It is the first app I developed, built while learning at a bootcamp, so please double-check important calculations.",
        features: ["Live result under the sum as you type.", "Add, subtract, multiply, divide and remainder: the % key gives the remainder of a division, not a percentage.", "The sum stays when the screen turns or the language changes."],
        body: ["Works offline, with no login. In Indonesian and English, light and dark."],
        captions: ["On a phone: the sum, its live result and the keys.", "On a tablet in landscape: the display on the left, the keys on the right."],
      },
      "audio-transkript": {
        title: "Audio Transkript",
        kind: "Python tool",
        summary:
          "A Python tool that turns long audio recordings, such as interviews and meetings, into a ready-to-edit Word transcript. Built to cut hours of manual typing; Indonesian by default, with other languages supported.",
        captions: ["Audio in, 45-second chunks, speech recognition, a Word document out.", "Running it from a Jupyter notebook."],
      },
      "cad-converter": {
        title: "CAD Converter",
        kind: "Python tool",
        summary:
          "Built a Python utility using GDAL and GeoPandas to convert CAD formats (DWG/DXF) to GIS (Esri Shapefile/GeoJSON). Facilitated API integration and prepared spatial data structures for GIS analysis needs.",
        captions: ["DWG/DXF in, Esri Shapefile or GeoJSON out.", "Converted layers, ready for GIS mapping and analysis."],
      },
      "practice-test": {
        title: "Exam Practice",
        kind: "Web app · Astro",
        summary:
          "I built this when my university exams were close and study time was short. Rereading slides felt productive but did not stick, so I studied the way learning research says works: answer questions, get feedback straight away, and go back to the ones I got wrong.",
        body: [
          "The method rests on four findings. Retrieval practice: recalling an answer strengthens memory more than rereading it (Roediger & Karpicke, 2006). Immediate feedback with an explanation corrects a mistake before it sets and helps the idea carry over to new questions (Butler, Godbole & Marsh, 2013). Interleaving: questions are shuffled across sessions, so I must recognise which concept applies instead of following the slide order (Rohrer & Taylor, 2007). Relearning: missed questions come back until I answer them right. Practice testing is one of the two study techniques Dunlosky et al. (2013) rated most effective.",
          "All I do is gather a course's material: slides, modules and tutorial assignments. It is compiled into one file per course, with session summaries, key points, formulas and 100 questions, and the site builds the course page and the quiz from that file automatically. No page is written by hand.",
          "Questions I got wrong can be practised again on their own, and the last score for each course is kept in the browser.",
          "Each course is a single JSON file, checked by a validation script before every build; a GitHub Actions workflow validates, builds and deploys the site to GitHub Pages. Designed for phone screens first.",
        ],
        captions: ["A wrong answer shows the right one straight away, with a hint and the reasoning.", "Course material summarised session by session.", "Four courses, each with 8 sessions and 100 questions."],
      },
    },
    { github: "View on GitHub", website: "Visit website" },
  ),
  moreProjectsHref: MORE_PROJECTS,
  skills: skills(
    ["Product & Carbon MRV", "Software Engineering", "Customer Success & Client Relations", "Operations & Project Management", "Field, Research & Data", "Logistics & General Affairs"],
    { title: "Languages", items: ["English (Professional)", "Indonesian (Native)", "Mandarin (Beginner)"] },
    {
      title: "Skill use across my roles",
      labels: STRENGTH_LABELS,
      of: (n, total) => `${n} of ${total} roles`,
    },
  ),
  experience: exps,
  caseStudy: {
    title: "From a tree in the field to a report people can trust",
    lead: "At TREEO Indonesia, the data behind every report starts with someone standing next to a tree. My job has two halves: lead the people and partners along that path, and build the software that carries the data from the field, through the platform, into the report.",
    steps: [
      {
        title: "In the field",
        body: ["I manage the relationship with our partners on site: I train their teams on the ", { text: "TREEO app", href: "https://play.google.com/store/apps/details?id=org.treeo.treeo&pcampaignid=web_share" }, " and see where the work gets stuck — slow GPS fixes, plots that need merging, measurements that do not match. I take those findings back to the TREEO team so the app keeps improving. Alongside it, I also built ", { text: "AKAR dMRV", project: "akar-dmrv" }, ", a separate Flutter app for field teams, with land plotting by GPS walk and a plot map."],
        lead: "Partner management · Field training · User feedback",
        build: "Flutter · Dart · GPS · Local database",
      },
      {
        title: "On the platform",
        body: ["Data from five Tree Planting Partners flows into the platform, and I own its quality before anything reaches a report: more than 50 data-validation sessions since 2024, plus 23 sessions with the methodology approval body since September 2024. For deforestation-free supply chains I built ", { text: "AKAR for EUDR", project: "akar-eudr" }, " in Next.js, with geospatial automation that checks every plot's geometry and screens it against the 31 Dec 2020 cut-off."],
        lead: "Data governance · Stakeholder coordination · Compliance",
        build: "Next.js · Geospatial automation · EUDR",
      },
      {
        title: "Into the report",
        body: ["I set product priorities through backlog refinement and sprint planning, and turn the team's repetitive work into tools. The data clean-up moved into ", { text: "Workflow Automation", project: "workflow-automation" }, ": Python scripts that extract, validate and reformat raw files on a schedule. Smaller chores went into my ", { text: "Office Automation Toolkit", project: "ops-toolkit" }, ", such as turning plot IDs into TREEO Cloud links."],
        lead: "Backlog refinement · Sprint planning · Process improvement",
        build: "Python · ETL · Scheduling",
      },
      {
        title: "From conversation to notes",
        body: ["A lot of what we learn from the field comes through interviews and meetings, and typing up the recordings can take hours. So I built ", { text: "Audio Transkript", project: "audio-transkript" }, ", a Python tool that splits a long recording into 45-second chunks, runs speech recognition on each, and assembles a ready-to-edit Word transcript. That way the team's time goes into reading and acting on what was said, not retyping it."],
        lead: "Interviews · Meeting notes · Follow-up",
        build: "Python · SpeechRecognition · pydub · python-docx",
      },
    ],
    outcome: "The result: [[technology that works for people, not the other way round]] — partners get support on the ground, the team gets clear priorities and data it can rely on without the manual clean-up, and the software behind it is built together with the team, from what we hear in the field.",
    glossary: [
      { term: "dMRV", text: "digital Measurement, Reporting & Verification: measuring trees and carbon with an app, so the results can be reported and checked." },
      { term: "EUDR", text: "EU Deforestation Regulation: goods sold in the EU must not come from land deforested after 31 December 2020." },
      { term: "ETL", text: "Extract, Transform, Load: pulling in raw data, cleaning it and loading it where it is used." },
      { term: "DBH", text: "Diameter at Breast Height: a tree's trunk diameter measured at 1.3 m, the basis for estimating its biomass and carbon." },
    ],
  },
  contactCta: { title: "Working on something similar?", text: "If your project needs field data you can trust, or tools that save your team time, I'd be glad to talk." },
  artifacts: toArtifacts(exps),
  contact: CONTACT,
  social: SOCIAL,
  ui: {
    sections: {
      now: "Now",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      caseStudy: "Case study",
      blog: "Blog",
      map: "Places",
      gallery: "Field notes",
    },
    map: {
      hint: "Where the field notes were taken. Click a pin to see the photos; drag, pinch or use + and − to explore.",
      label: "Map of where the photos were taken",
      photo: "{n} photo",
      photos: "{n} photos",
      equator: "Equator",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      reset: "Show all places",
      viewLarger: "View larger",
      countries: { indonesia: "Indonesia", india: "India" },
    },
    caseStudyLabels: { lead: "Lead", build: "Build" },
    readMore: "Read more",
    visitSite: "Visit website",
    opensNewTab: "opens in a new tab",
    swipeHint: { projects: "Swipe or drag to see more projects", experience: "Swipe or drag to see more roles", blog: "Swipe or drag to see more posts" },
    galleryHint: "Scroll to dive · Select to look closer",
    close: "Close",
    previous: "Previous",
    next: "Next",
    downloadCv: "Download CV (PDF)",
    backToTop: "Back to top",
    rights: "All rights reserved.",
    language: "Language",
    moreProjects: "Want to see more? View all my projects on GitHub",
    projectGroups: { work: "Professional work", android: "Personal projects: Android apps", personal: "Personal projects: tools and web" },
    android: { devices: "Android phone & tablet", min: "Android {v} or newer", download: "Download APK", install: "The APK comes straight from the app's GitHub release: open it on the device and allow installs from this source if Android asks." },
    briefLabels: { problem: "Problem", role: "My role", result: "Result" },
    glossaryTitle: "Terms in plain words",
    cta: { caseStudy: "See the case study", email: "Email me" },
  },
};
