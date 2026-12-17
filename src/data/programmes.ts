export type ProgrammeSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type Programme = {
  slug: string;
  title: string;
  category: "Community Institutions" | "Farmer Producer Companies" | "Climate & Environment" | "Digital Learning";
  tag: string;
  summary: string;
  hero: string;
  heroCaption: string;
  logo?: string;
  stats?: { value: string; label: string }[];
  intro: string;
  sections: ProgrammeSection[];
  facts?: { k: string; v: string }[];
  gallery?: { src: string; caption: string }[];
  partners?: string[];
};

export const CATEGORIES = [
  "Community Institutions",
  "Farmer Producer Companies",
  "Climate & Environment",
  "Digital Learning",
] as const;

export const PROGRAMMES: Programme[] = [
  /* ---------------- Community Institutions ---------------- */
  {
    slug: "vidivelli",
    title: "Women SHGs – VIDIVELLI Federation",
    category: "Community Institutions",
    tag: "SHG · Since May 2000",
    summary:
      "250 self-help groups came together as VIDIVELLI — today a federation of 6,000+ rural women with bank linkage, internal lending and community enterprises.",
    hero: "/images/banner-2.jpg",
    heroCaption: "VIDIVELLI SHG members in a village meeting near Rasingapuram, Theni District",
    logo: "/images/logo-vidivelli.jpg",
    stats: [
      { value: "6,000+", label: "women in savings groups" },
      { value: "250", label: "SHGs federated" },
      { value: "2000", label: "federation formed" },
    ],
    intro:
      "VIDIVELLI — the federation of women’s Self-Help Groups — is the foundation of everything VIDIYAL does. Savings groups were our first step: once women controlled their own money, they went on to tackle health, water, legal rights and their children’s education.",
    sections: [
      {
        heading: "How the federation works",
        body: [
          "In May 2000, 250 SHGs came together to form VIDIVELLI. The federation anchors regular meetings, internal monitoring and financial counselling so that members stay independent of exploitative moneylenders.",
          "Women develop their financial literacy, decision-making capacity and leadership skills through sustained awareness generation and capacity building — gradually transforming traditional gender roles in the public domain.",
        ],
        list: [
          "Bank linkage and group revolving funds for internal lending",
          "Shared community assets — including the water purification plant built on SHG share capital",
          "Fair-price shops and community enterprises owned by members",
          "Financial counselling that frees families from debt traps",
          "A pipeline of leaders who go on to run FPCs and village institutions",
        ],
      },
      {
        heading: "From savings to social power",
        body: [
          "Each SHG contributed ₹4,000 in share capital to build the community drinking water purification plant — a self-sustaining social enterprise that cuts water-borne disease and shows what collective savings can achieve.",
          "VIDIVELLI repaid its institutional loans within three years of the L3F goat-rearing programme and grew the model to 1,200 women — proof that social capital, once built, keeps multiplying.",
        ],
      },
    ],
    facts: [
      { k: "Formed", v: "May 2000" },
      { k: "Reach", v: "Theni District, Tamil Nadu" },
      { k: "Focus", v: "Savings, credit, enterprise, health" },
      { k: "Federation", v: "VIDIVELLI" },
    ],
    gallery: [
      { src: "/images/banner-2.jpg", caption: "SHG members in a weekly village meeting" },
      { src: "/images/g-strengthen.jpg", caption: "Strengthening the capacity of the rural community" },
      { src: "/images/g-legal.jpg", caption: "Legal literacy session for rural women" },
    ],
    partners: ["NABARD", "Commonwealth of Learning", "ANARDE Foundation"],
  },
  {
    slug: "vanavil",
    title: "VANAVIL Federation",
    category: "Community Institutions",
    tag: "JLG · Since May 2013",
    summary:
      "Joint Liability Groups of small and marginal farmers — especially women — linked to formal credit with NABARD, federated for mentoring and enterprise growth.",
    hero: "/images/g-dairy.jpg",
    heroCaption: "Empowering women dairy farmers through supplement use — a VANAVIL enterprise activity",
    stats: [
      { value: "2013", label: "federation formed" },
      { value: "NABARD", label: "partner for formal credit" },
    ],
    intro:
      "VANAVIL is the federation of Joint Liability Groups that VIDIYAL promoted with NABARD so that small and marginal farmers — particularly women — could access formal institutional credit for the first time.",
    sections: [
      {
        heading: "Credit with a collective guarantee",
        body: [
          "JLGs pool the repayment responsibility of a handful of farming households, giving banks the confidence to lend without collateral. VANAVIL then federates these groups for mentoring, financial discipline and enterprise growth.",
          "The federation helps members plan seasons, manage loan cycles and converge with government schemes — turning a first loan into a lasting relationship with the formal banking system.",
        ],
        list: [
          "Group-guaranteed formal credit for small and marginal farmers",
          "Mentoring on financial discipline and loan cycle management",
          "Convergence with livestock, dairy and crop enterprise support",
          "Leadership pathways for women members",
        ],
      },
    ],
    facts: [
      { k: "Formed", v: "May 2013" },
      { k: "Instrument", v: "Joint Liability Groups" },
      { k: "Credit partner", v: "NABARD & formal banks" },
    ],
    gallery: [
      { src: "/images/g-dairy.jpg", caption: "Women dairy farmers trained on supplement use" },
      { src: "/images/g-mal-kcc.jpg", caption: "Kisan Credit Card camp for shareholders" },
    ],
    partners: ["NABARD"],
  },
  {
    slug: "rural-community",
    title: "Rural Community Development",
    category: "Community Institutions",
    tag: "Core programme · Ongoing",
    summary:
      "Village-level mobilisation, people’s institutions and convergence with government schemes — helping communities identify and solve their own problems.",
    hero: "/images/g-strengthen.jpg",
    heroCaption: "Capacity-building programme with rural community leaders, Theni District",
    stats: [
      { value: "40", label: "years of field work" },
      { value: "3", label: "focus blocks in Theni" },
    ],
    intro:
      "Rural Community Development is VIDIYAL’s oldest thread — the practice of mobilising villages so that poor and marginalised people organise, analyse their own situation and act together.",
    sections: [
      {
        heading: "Our approach",
        body: [
          "We begin with village consultations — with farmers, landless labourers, women and youth — and facilitate the institutions that can carry the work forward: SHGs, JLGs, watershed committees, producer companies and youth groups.",
          "Participatory planning, transparent implementation and sustained grassroots engagement build the community trust on which every other programme depends.",
        ],
        list: [
          "Village meetings and participatory planning",
          "Formation and nurturing of community-based organisations",
          "Convergence with line departments and government schemes",
          "Awareness on social welfare schemes, rights and entitlements",
        ],
      },
    ],
    facts: [
      { k: "Since", v: "1986" },
      { k: "Area", v: "Bodinayakanur, Chinnamanur & Uthamapalayam blocks" },
      { k: "Method", v: "Social capital & people’s institutions" },
    ],
    gallery: [
      { src: "/images/g-strengthen.jpg", caption: "Strengthening rural community capacity" },
      { src: "/images/g-edp.jpg", caption: "Entrepreneurship development training" },
      { src: "/images/g-seed.jpg", caption: "Seed production technology programme" },
    ],
  },
  {
    slug: "legal-centre",
    title: "Women Legal Conciliation Centre",
    category: "Community Institutions",
    tag: "Legal aid · Ongoing",
    summary:
      "A Legal Guidance and Counselling Centre with a lawyer every Saturday, rural women trained as paralegals, and e-governance tools that help women claim the schemes they qualify for.",
    hero: "/images/g-legal.jpg",
    heroCaption: "Women’s empowerment through legal literacy training",
    stats: [
      { value: "Weekly", label: "lawyer on Saturdays" },
      { value: "Paralegals", label: "trained rural women" },
    ],
    intro:
      "The Women Legal Conciliation and Mediation Centre gives rural women free legal support — and the knowledge to prevent disputes in the first place. Established as a core programme, it remains ongoing.",
    sections: [
      {
        heading: "Legal support & mediation",
        body: [
          "A lawyer sits at the Centre every Saturday for guidance and counselling, and rural women are trained as paralegals so that first-level advice is available in the village itself.",
          "The Centre blends computers with mobile phones to strengthen e-governance: structured peer-to-peer learning on legal, constitutional and human rights for poor women.",
        ],
        list: [
          "Free legal guidance and conciliation every Saturday",
          "Rural women trained as paralegals for village-level support",
          "Self-directed mobile learning on legal and human rights",
          "ICLIS-based eligibility help — find the state and central schemes you qualify for",
          "Village Knowledge Centres linked to the Centre for low-cost, large-scale interaction",
        ],
      },
    ],
    facts: [
      { k: "Status", v: "Ongoing" },
      { k: "Model", v: "Conciliation + mediation + paralegals" },
      { k: "ICT layer", v: "Women Conciliation Centre e-governance project (2009–10)" },
    ],
    gallery: [
      { src: "/images/g-legal.jpg", caption: "Legal literacy for rural women" },
      { src: "/images/g-strengthen.jpg", caption: "Community awareness session" },
    ],
  },
  {
    slug: "youth",
    title: "Youth & Skill Development",
    category: "Community Institutions",
    tag: "Livelihoods · Ongoing",
    summary:
      "Vocational skill development and self-employment support for rural youth — turning training into enterprises, not just certificates.",
    hero: "/images/g-edp.jpg",
    heroCaption: "Entrepreneurship Development Programme training camp",
    stats: [
      { value: "EDP", label: "enterprise training" },
      { value: "Ongoing", label: "youth welfare schemes" },
    ],
    intro:
      "Organising youth welfare schemes and vocational skill development is one of VIDIYAL’s ongoing commitments — helping young people in Theni District build incomes close to home.",
    sections: [
      {
        heading: "Skills that lead to livelihoods",
        body: [
          "Youth welfare activities combine vocational training with Entrepreneurship Development Programmes, mentoring and market linkages so that trainees start or strengthen small enterprises.",
          "Skill development is deliberately paired with community institutions: many young trainees go on to support SHGs, FPCs and Village Knowledge Centres as digitally literate local resource persons.",
        ],
        list: [
          "Vocational and entrepreneurial skill training camps",
          "Enterprise development and mentoring",
          "Digital and financial literacy for rural youth",
          "Placement and self-employment support",
        ],
      },
    ],
    facts: [
      { k: "Status", v: "Ongoing" },
      { k: "Focus", v: "Vocational skills & self-employment" },
    ],
    gallery: [
      { src: "/images/g-edp.jpg", caption: "EDP training for aspiring entrepreneurs" },
      { src: "/images/g-mobi-corp.jpg", caption: "Corporate literacy for FPO leaders" },
    ],
  },

  /* ---------------- Farmer Producer Companies ---------------- */
  {
    slug: "goat-fpc",
    title: "Theni District Farmers Goat Producer Company",
    category: "Farmer Producer Companies",
    tag: "FPO · Since 16 Sep 2015",
    summary:
      "1,050 women shareholders, 20 village meat shops and ₹400 dividends paid three years running — traditional goat rearers turned a corporate company.",
    hero: "/images/prog-goat.jpg",
    heroCaption: "Annual general meeting of the Theni District Farmers Goat Producer Company",
    logo: "/images/logo-goat.jpg",
    stats: [
      { value: "1,050", label: "women shareholders" },
      { value: "20", label: "village meat shops" },
      { value: "₹400", label: "dividend per share, 3 years" },
    ],
    intro:
      "In September 2015, women goat rearers of Theni District incorporated their own company. Today the Theni District Farmers Goat Producer Company Limited is a profitable FPO — with meat shops, dividends and a Life Security Fund for its members.",
    sections: [
      {
        heading: "The story",
        body: [
          "Under the L3F programme, 300 women were trained in value-chain analysis and wrote their own business proposals. Banks lent ₹12 million for goat rearing and ₹24.5 million for dairy — each member bought 10 goats or two cows, plus a mobile phone.",
          "Promoted by NABARD through CCD Madurai, the company was registered on 16.09.2015 with 1,050 shareholders. It now runs 20 village meat shops, each selling about 200 kg a month and earning roughly ₹20,000.",
        ],
        list: [
          "₹400 dividend per share for three years (2016–19), bonuses up to ₹5,000",
          "Live-weight goat sales and a Life Security Fund for members and livestock",
          "₹60 lakh grant-assisted seed processing unit for the district’s farmers",
          "Corporate literacy training for shareholders through MobiMOOC",
        ],
      },
      {
        heading: "Recognition",
        body: [
          "The company’s journey — from traditional rearers to a corporate body — was documented by Azim Premji University in the Case Study Challenge 2023–24, and it won the Best FPO Award in 2023.",
        ],
      },
    ],
    facts: [
      { k: "Registered", v: "16.09.2015" },
      { k: "Shareholders", v: "1,050 (women-led)" },
      { k: "Promoted by", v: "NABARD through CCD Madurai" },
      { k: "Website", v: "thengoat.org" },
    ],
    gallery: [
      { src: "/images/prog-goat.jpg", caption: "Company annual general meeting" },
      { src: "/images/mobi.jpg", caption: "Member rearing goats with green fodder" },
      { src: "/images/g-goat-agm2.jpg", caption: "Shareholders at the AGM" },
      { src: "/images/banner-3.jpg", caption: "Business & credit proposals — 9 female goats, 1 buck, 1 mobile phone" },
    ],
    partners: ["NABARD", "CCD Madurai", "IFFCO Kisan Sanchar", "TANUVAS"],
  },
  {
    slug: "salamalai",
    title: "Salamalai Horticulture Development FPCL",
    category: "Farmer Producer Companies",
    tag: "FPO · Since 26 Jun 2020",
    summary:
      "1,200 shareholders growing fruit and vegetables on value chains — with over ₹70 lakh converged from government schemes for 249 farmers.",
    hero: "/images/sal-agm.jpg",
    heroCaption: "Annual general meeting of Salamalai Horticulture Development Farmers Producer Company",
    logo: "/images/logo-salamalai.jpg",
    stats: [
      { value: "1,200", label: "shareholders" },
      { value: "₹70L+", label: "converged for 249 farmers" },
      { value: "2020", label: "registered" },
    ],
    intro:
      "Salamalai Horticulture Development Farmers Producer Company Limited works with fruit and vegetable producers in Chinnamanur Block — building value chains, converging government benefits and strengthening farmer incomes.",
    sections: [
      {
        heading: "What the company does",
        body: [
          "Registered on 26.06.2020 with 1,200 shareholders, the FPCL helps members move from scattered cultivation to organised value chains — planning production, accessing inputs together and reaching better markets.",
          "Over ₹70 lakh has been converged from government schemes for 249 farmers, alongside a paid-up capital of ₹5 lakh and authorised capital of ₹15 lakh.",
        ],
        list: [
          "Fruit & vegetable producers working on shared value chains",
          "Government scheme convergence for member farmers",
          "Kisan Credit Card camps and institutional credit support",
          "Capacity building through MobiMOOC and field trainings",
        ],
      },
    ],
    facts: [
      { k: "Registered", v: "26.06.2020" },
      { k: "Block", v: "Chinnamanur, Theni District" },
      { k: "Capital", v: "Paid-up ₹5 lakh · Authorised ₹15 lakh" },
    ],
    gallery: [
      { src: "/images/sal-agm.jpg", caption: "Annual general meeting of the FPCL" },
      { src: "/images/sal-share-cert.jpg", caption: "Share certificates distributed to shareholders" },
      { src: "/images/sal-water-plant.jpg", caption: "Community water treatment plant visit" },
      { src: "/images/sal-sericulture.jpg", caption: "Sericulture support — kits distributed to members" },
    ],
    partners: ["NABARD", "KVK Aruppukottai"],
  },
  {
    slug: "mal-fpc",
    title: "Mazhaithuli Livestock FPC",
    category: "Farmer Producer Companies",
    tag: "FPO · Since 04 Jan 2022",
    summary:
      "500 members in Uthamapalayam & Bodinayakanur — cattle feed, milk procurement and ready-to-eat millet products, with turnover growing from ₹18 lakh to ₹39 lakh.",
    hero: "/images/mal.jpg",
    heroCaption: "Annual general meeting of Mazhaithuli Livestock FPC with award trophies",
    logo: "/images/logo-mal.jpg",
    stats: [
      { value: "500", label: "members" },
      { value: "₹39.7L", label: "FY 2023-24 turnover" },
      { value: "2022", label: "registered" },
    ],
    intro:
      "Mazhaithuli Livestock Farmer Producer Company Limited — based at Pulikuthi — was registered on 04.01.2022 to serve livestock and dryland crop farmers across Uthamapalayam and Bodinayakanur blocks.",
    sections: [
      {
        heading: "Members & enterprise",
        body: [
          "The company’s 500 members include 201 landless agricultural labourers, 78 marginal farmers, 218 small farmers and 3 large farmers — a deliberately inclusive shareholding base.",
          "Key business: sale of cattle feed and organic manure, millet trading, milk procurement and value-added products. Shareholders have started small agro-processing units producing pickles and millet items.",
        ],
        list: [
          "20 KCC livestock applications and ₹6.40 lakhs disbursed to 10 shareholders",
          "Ready-to-eat millet products — pongal, sambar mix and snacks",
          "Turnover: ₹18.34 lakh (FY 22-23) → ₹39.68 lakh (FY 23-24)",
          "Startup India · UDYAM registered · MSME ZED certified",
        ],
      },
      {
        heading: "Where it’s going",
        body: [
          "Goals for FY 2025-26 include a milk value-addition unit powered by renewable energy, direct sales channels to consumers, and infrastructure that supports both agriculture and processing.",
        ],
      },
    ],
    facts: [
      { k: "Registered", v: "04.01.2022" },
      { k: "Office", v: "Pulikuthi – 625524, Theni Dt." },
      { k: "Members", v: "500 (201 landless · 296 farmers)" },
    ],
    gallery: [
      // { src: "/images/mal.jpg", caption: "AGM with member awards" },
      { src: "/images/mal-agm2.jpg", caption: "AGM — women shareholders on stage" },
      { src: "/images/mal-agm3.jpg", caption: "AGM — full house of member farmers" },
      { src: "/images/g-mal-kcc.jpg", caption: "Kisan Credit Card camp for shareholders" },
      { src: "/images/g-mal-gi.jpg", caption: "GI Mahautsav at MABIF, Madurai" },
    ],
    partners: ["NABARD", "PACS Melasindalaichery"],
  },
  {
    slug: "tcf",
    title: "Theni Consortium of FPCs (TCF)",
    category: "Farmer Producer Companies",
    tag: "Consortium · Since June 2022",
    summary:
      "Nine FPOs strengthened together — governance training, digital marketing, climate business and government scheme access through one collaborative platform.",
    hero: "/images/prog-tcf.jpg",
    heroCaption: "Capacity-building session for Farmer Producer Company members under TCF",
    logo: "/images/logo-tcf.jpg",
    stats: [
      { value: "9", label: "FPOs in the consortium" },
      { value: "2022", label: "trust registered" },
      { value: "2022–25", label: "year-wise action plans" },
    ],
    intro:
      "The Theni Consortium of Farmers Producer Company (TCF) is a collaborative platform registered under the Indian Trust Act (Reg. No. 35/2022) that empowers FPOs through capacity building, resource sharing and sustainable agriculture.",
    sections: [
      {
        heading: "Year-wise highlights",
        body: [
          "2022 — Foundation & partnerships: governance and financial management training for board members and shareholders; exposure visits to Agri Intex, Rhema Milk Processing Centre and Cochin Energy Systems; AR-based livestock training; monthly review meetings; support with compliances, licences and government schemes.",
          "2023 — Market reach: digital marketing through e-commerce platforms (Veri5D, Q-Shop); workshops on climate change, carbon credits and mitigation; branding and label workshops; participation in The Millet Conclave and buyer–seller meets.",
          "2024–25 — Innovation & technology: business diversification and value-chain development, institutional exposure and networking across member FPOs.",
        ],
        list: [
          "Vision: a thriving network of sustainable, economically empowered FPCs",
          "Mission: equip members in governance, finance, marketing and agri-advancement",
          "Climate-resilient farming and sustainable practices promoted across members",
          "Partnerships with government departments, NGOs and corporates for resource mobilisation",
        ],
      },
    ],
    facts: [
      { k: "Registered", v: "Indian Trust Act · Reg. 35/2022" },
      { k: "Address", v: "4/W Kariappanpatti, Rasingapuram – 625528" },
      { k: "Email", v: "theniconsortiumfpc@gmail.com" },
      { k: "Members", v: "9 FPOs of Theni District" },
    ],
    gallery: [
      { src: "/images/prog-tcf.jpg", caption: "FPC member training session" },
      { src: "/images/g-tcf-exposure.jpg", caption: "Institutional exposure and networking visit" },
    ],
    partners: ["NABARD", "EDII Periyakulam", "IIT Kanpur", "Commonwealth of Learning"],
  },

  /* ---------------- Climate & Environment ---------------- */
  {
    slug: "undp-sgp",
    title: "UNDP–GEF SGP Climate-Resilient Project",
    category: "Climate & Environment",
    tag: "UNDP · GEF SGP · 2024–26",
    summary:
      "608.7 ha of degraded dryland restored in Virudhunagar — 1,315 farmers benefited and ₹1.22 Cr mobilised with 68% co-financing from partners.",
    hero: "/images/undp-prosopis.jpg",
    heroCaption: "Reduction in Prosopis juliflora coverage — 50 ha restored under the climate-resilient project",
    stats: [
      { value: "608.7 ha", label: "land restored (target 600)" },
      { value: "1,315", label: "farmers benefited" },
      { value: "₹1.22 Cr", label: "project cost, 68% co-financed" },
    ],
    intro:
      "Climate Resilient Dry Land Agriculture for Ecological and Livelihood Security — a UNDP Small Grants Programme project (IND/SGP/OP7/Y3/CORE/CC/2023/19) implemented in Kattangudi and Sempatti Panchayats of Aruppukottai Block, Virudhunagar District.",
    sections: [
      {
        heading: "The challenge",
        body: [
          "A fragile dryland hit by erratic rainfall, invasive Prosopis juliflora, soil erosion and falling fertility. Farmers, women’s groups and panchayats joined hands to restore degraded land, conserve moisture and adopt climate-smart, low-carbon farming.",
        ],
      },
      {
        heading: "Results — 18 Jan 2024 to 17 Jan 2026 (Completed)",
        body: [
          "The project closed having exceeded both its land and farmer targets, with strong co-financing from line departments, research institutions and CSR partners.",
        ],
        list: [
          "608.7 ha land restored — Prosopis removal, bunding and erosion control",
          "1,610.2 ha under improved climate-resilient practices (target 1,600)",
          "1,315 farmers benefited — 888 men and 427 women",
          "5,000 agroforestry saplings raised and planted",
          "100+ voice-based multilingual learning modules for low-literacy farmers",
          "40+ trainings and awareness events with 800 participants",
          "20+ institutions converged — line departments, KVKs, universities, CSR, panchayat",
        ],
      },
    ],
    facts: [
      { k: "Project ID", v: "IND/SGP/OP7/Y3/CORE/CC/2023/19" },
      { k: "Period", v: "18 Jan 2024 – 17 Jan 2026 · Completed" },
      { k: "Location", v: "Kattangudi & Sempatti, Aruppukottai, Virudhunagar" },
      { k: "Implementer", v: "VIDIYAL CFSI with UNDP GEF SGP" },
    ],
    gallery: [
      { src: "/images/undp-prosopis.jpg", caption: "Reduction in Prosopis juliflora coverage" },
      { src: "/images/undp-soil.jpg", caption: "Soil erosion mitigation works" },
      { src: "/images/g-undp-fencing.jpg", caption: "Bio fencing establishment" },
      { src: "/images/g-undp-stake.jpg", caption: "Stakeholder engagement with farmers and panchayats" },
    ],
    partners: ["UNDP", "GEF Small Grants Programme", "KVK Aruppukottai", "TNAU"],
  },
  {
    slug: "kvb-csr",
    title: "KVB CSR Dryland Agriculture",
    category: "Climate & Environment",
    tag: "Karur Vysya Bank CSR · 2025–26",
    summary:
      "Scaling the SGP work across 8 villages — nano farm ponds, biogas units, azolla and bund stabilisation for 468 farmers with Karur Vysya Bank CSR.",
    hero: "/images/prog-kvb.jpg",
    heroCaption: "Nano farm pond with moisture conservation structure at Kattangudi",
    stats: [
      { value: "592.7 ha", label: "land & natural-resource interventions" },
      { value: "468", label: "farmers (304 men · 164 women)" },
      { value: "23", label: "nano ponds + biogas units" },
    ],
    intro:
      "Karur Vysya Bank CSR has been a strategic partner, not just a funder: Climate Resilient Dry Land Agriculture for Ecological and Livelihood Security (March 2025 – March 2026) scaled up the SGP work across 8 villages of Kattangudi and Sempatti Panchayats.",
    sections: [
      {
        heading: "Interventions on the ground",
        body: [
          "The work began with a baseline survey in April 2025 so that every intervention matched real farmer needs. The table of interventions below shows how effort was distributed across the landscape.",
        ],
        list: [
          "Soil erosion mitigation — 206.11 ha (69 men, 27 women)",
          "Bund stabilisation — 100.07 ha (23 men, 16 women)",
          "Reduction of Prosopis juliflora — 69.87 ha (16 men, 17 women)",
          "Agronomic improvement — 63.16 ha (106 men, 50 women)",
          "Moisture retention — 59.75 ha (55 men, 36 women)",
          "13 + 10 nano farm ponds and small-scale biogas units",
          "17 Azolla units plus 16.9 ha of fodder crops for livestock",
        ],
      },
      {
        heading: "Partnership that goes beyond funding",
        body: [
          "KVB CSR strengthened convergence with line departments and research institutions and built community confidence through direct field engagement — with quarterly reviews against the baseline.",
        ],
      },
    ],
    facts: [
      { k: "Period", v: "March 2025 – March 2026 · Ongoing" },
      { k: "Area", v: "8 villages, Kattangudi & Sempatti" },
      { k: "Partner", v: "Karur Vysya Bank (CSR)" },
    ],
    gallery: [
      { src: "/images/prog-kvb.jpg", caption: "Nano farm pond at Kattangudi" },
      { src: "/images/g-kvb-biogas.jpg", caption: "Community biogas unit" },
      { src: "/images/g-kvb-azola.jpg", caption: "Azolla cultivation for livestock feed" },
      { src: "/images/g-kvb-nano2.jpg", caption: "Nano pond with recharge structure" },
      { src: "/images/g-kvb-value.jpg", caption: "Value addition unit establishment" },
    ],
    partners: ["Karur Vysya Bank CSR", "Line departments", "Panchayats of Kattangudi & Sempatti"],
  },
  {
    slug: "watershed",
    title: "NABARD Watershed Programme",
    category: "Climate & Environment",
    tag: "NABARD · 2004–2011",
    summary:
      "930.90 ha brought under integrated watershed management at T. Meenatchipuram — run by a Village Watershed Committee with a maintenance fund.",
    hero: "/images/watershed.jpg",
    heroCaption: "Watershed field works and nursery raising under the NABARD programme",
    stats: [
      { value: "930.90 ha", label: "project area" },
      { value: "360 ha", label: "irrigated" },
      { value: "570.90 ha", label: "dryland" },
    ],
    intro:
      "The T. Meenatchipuram Watershed Development Program (2004–2010) was started through village consultations with farmers, landless labourers and women — and created the Village Watershed Committee that still runs it.",
    sections: [
      {
        heading: "What was built",
        body: [
          "930.90 hectares — 360 ha irrigated and 570.90 ha dryland — brought under integrated watershed management with check dams, water harvesting structures and conservation works.",
          "The Village Watershed Committee runs water conservation, livelihood and cooperative dairy work, with a maintenance fund that guarantees sustainability. Gender awareness under the programme helped communities recognise and address discrimination.",
        ],
        list: [
          "Check dams and water harvesting structures",
          "Community windbreaks of graded trees and shrubs to stop soil erosion",
          "Vermicomposting, organic farming and indigenous seed conservation",
          "Mist chambers for water-efficient horticulture",
          "Campaigns on water conservation, climate change and biodiversity",
          "Eco-clubs and environment education in schools",
        ],
      },
    ],
    facts: [
      { k: "Period", v: "2004 – 2011 (watershed activities completed 2011)" },
      { k: "Village", v: "T. Meenatchipuram, Theni District" },
      { k: "Governance", v: "Village Watershed Committee + maintenance fund" },
      { k: "Partner", v: "NABARD" },
    ],
    gallery: [
      { src: "/images/watershed.jpg", caption: "Field bunds and nursery under the programme" },
      { src: "/images/watershed-4.jpg", caption: "NABARD watershed field works" },
      { src: "/images/watershed-5.jpg", caption: "T. Meenatchipuram watershed project area — 930.90 ha" },
    ],
    partners: ["NABARD"],
  },
  {
    slug: "water",
    title: "Community Water Purification Plants",
    category: "Climate & Environment",
    tag: "Community enterprise · Since 2008",
    summary:
      "Built on ₹4,000 SHG share capital per group — a self-sustaining social enterprise that cuts water-borne disease in village after village.",
    hero: "/images/water-plant-1.jpg",
    heroCaption: "Community water treatment plant — demonstration for villagers",
    stats: [
      { value: "2008", label: "first plant built" },
      { value: "₹4,000", label: "share capital per SHG" },
    ],
    intro:
      "Each SHG contributed ₹4,000 in share capital to build a community drinking water purification plant — a self-sustaining social enterprise owned by the community it serves.",
    sections: [
      {
        heading: "A plant owned by the village",
        body: [
          "Established in 2008 with community participation, the first plant showed that safe drinking water could be a member-owned business rather than a charity. Revenue covers operation and maintenance, and the model cuts water-borne disease.",
          "A second phase in 2022–23 extended community water purification with Karur Vysya Bank CSR support — including household-level filtration units in Kattangudi and Sempatti.",
        ],
        list: [
          "SHG share capital model — community is the owner, not the beneficiary",
          "Self-sustaining operation & maintenance from user fees",
          "Reduced water-borne disease in participating hamlets",
          "KVB CSR phase (2022–23) extended reach to new villages",
        ],
      },
    ],
    facts: [
      { k: "Since", v: "2008" },
      { k: "Model", v: "SHG share capital · social enterprise" },
      { k: "Partners", v: "VIDIVELLI, ANARDE Foundation, KVB CSR" },
    ],
    gallery: [
      { src: "/images/water-plant-1.jpg", caption: "Water treatment plant — demonstration for villagers" },
      { src: "/images/water-plant-2.jpg", caption: "Community group at the purification plant" },
      { src: "/images/water-plant-3.jpg", caption: "Awareness session on safe drinking water" },
    ],
    partners: ["ANARDE Foundation", "Karur Vysya Bank CSR", "VIDIVELLI"],
  },
  {
    slug: "seed",
    title: "Seed Production & Seed Bank",
    category: "Climate & Environment",
    tag: "ODL programme · 2011–13 + ongoing",
    summary:
      "Promoting seed production technology through open & distance learning — and a ₹60 lakh grant-assisted seed processing unit for the district’s farmers.",
    hero: "/images/g-seed.jpg",
    heroCaption: "Seed production technology programme with farmer groups",
    stats: [
      { value: "₹60L", label: "grant for seed processing unit" },
      { value: "2011–13", label: "ODL promotion phase" },
    ],
    intro:
      "VIDIYAL promoted seed production technology through Open and Distance Learning (2011–13), linking indigenous seed conservation with market-grade production — and later helped channel a ₹60 lakh grant for a seed processing unit.",
    sections: [
      {
        heading: "From saved seed to processed seed",
        body: [
          "Farmers traditionally save and exchange seed. The programme added quality parameters — varieties, processing and storage — so that saved seed could also become a saleable, bankable enterprise.",
          "Extended support helped establish a seed processing unit worth ₹60 lakhs through grant assistance to the Theni District Farmers Goat Producer Company Ltd., putting processing infrastructure in farmers’ hands.",
        ],
        list: [
          "Indigenous seed conservation and community seed banks",
          "Training on seed production technology via ODL",
          "₹60 lakh grant-assisted seed processing unit",
          "Linkage with FPO infrastructure for scaling",
        ],
      },
    ],
    facts: [
      { k: "Phase 1", v: "2011–2013 · ICT in Extension Management" },
      { k: "Asset", v: "Seed processing unit (₹60 lakh grant)" },
    ],
    gallery: [
      { src: "/images/g-seed.jpg", caption: "Seed production technology programme" },
      { src: "/images/g-strengthen.jpg", caption: "Farmer training on seed systems" },
    ],
    partners: ["NABARD"],
  },

  /* ---------------- Digital Learning ---------------- */
  {
    slug: "l3f",
    title: "Lifelong Learning for Farmers (L3F)",
    category: "Digital Learning",
    tag: "L3F · Since 2007 · with COL Canada",
    summary:
      "60-second Tamil voice lessons on mobile phones — today 1,01,148 farmers receive voice SMS advisories across Tamil Nadu.",
    hero: "/images/banner-1.jpg",
    heroCaption: "District-level L3F upscaling meeting with Commonwealth of Learning partners",
    stats: [
      { value: "1,01,148", label: "farmers on voice SMS" },
      { value: "30", label: "partner NGOs in 6 districts" },
      { value: "2007", label: "programme began" },
    ],
    intro:
      "With the Commonwealth of Learning (COL), Canada, VIDIYAL pioneered practical 60-second voice lessons in Tamil — delivered straight to women’s mobile phones. The goats, women and mobile phones story began here.",
    sections: [
      {
        heading: "The goats, women and mobile phones story",
        body: [
          "300 women were trained in value-chain analysis and wrote their own business proposals. Banks lent ₹12 million for goat rearing and ₹24.5 million for dairy: each member bought 10 goats or two cows, plus a mobile phone. IFFCO Kisan Sanchar provided connectivity, and TANUVAS the scientific content.",
          "Voice lessons on animal selection, feed, veterinary care and marketing reached every member. VIDIVELLI repaid its institutional loans within three years, and the model grew to 1,200 women.",
        ],
        list: [
          "1,01,148 farmers now receive voice SMS advisories across Tamil Nadu",
          "30 partner NGOs in 6 districts replicate L3F, strengthening 33 FPOs",
          "Village Knowledge Centres with booklets, CDs, DVDs and touch-screen kiosks",
          "8 L3F booklets in print",
          "“Mobiles help villagers in rearing goats.” — The Times of India, 2013",
        ],
      },
      {
        heading: "How a voice lesson works",
        body: [
          "A farmer dials in or receives a 60-second spoken lesson in simple Tamil — on feed management, weather, market prices or veterinary care — then has the option to ask questions. No literacy required, no smartphone required.",
        ],
      },
    ],
    facts: [
      { k: "Since", v: "2007" },
      { k: "Partner", v: "Commonwealth of Learning, Canada" },
      { k: "Reach", v: "6 districts · 30 partner NGOs · 33 FPOs" },
      { k: "Content", v: "Voice SMS in Tamil for low-literacy farmers" },
    ],
    gallery: [
      { src: "/images/banner-1.jpg", caption: "District-level upscaling meeting with COL" },
      { src: "/images/l3f-apcob.jpg", caption: "APCOB Bankers exposure to learn L3F" },
      { src: "/images/g-l3f-conf.jpg", caption: "L3F conference at Bodi" },
      { src: "/images/l3f-isha.jpg", caption: "L3F training to ISHA volunteers" },
    ],
    partners: ["Commonwealth of Learning", "IFFCO Kisan Sanchar", "TANUVAS", "IIT Kanpur", "NABARD"],
  },
  {
    slug: "mobimoc",
    title: "MobiMOOC Courses",
    category: "Digital Learning",
    tag: "Mobile MOOC · Since 2019",
    summary:
      "Mobile-based Massive Open Online Courses with IIT Kanpur, NABARD and COL — 12 courses delivered from corporate literacy to millets, across 6 districts.",
    hero: "/images/mobi.jpg",
    heroCaption: "A MobiMOOC learner — a woman farmer with her livestock enterprise",
    stats: [
      { value: "12", label: "courses delivered" },
      { value: "10,000", label: "shareholders reached" },
      { value: "12,327", label: "voice lessons created" },
    ],
    intro:
      "MobiMOOC — Mobile based Massive Open Online Course — takes structured multi-week learning to thousands of learners at once, on the phones they already carry.",
    sections: [
      {
        heading: "Courses delivered (2019 – 2024)",
        body: [
          "Four 6-week courses were launched with IIT Kanpur, NABARD and COL, reaching 10,000 shareholders of 25 FPCs in 4 districts with certificates. The course list has since grown to twelve runs:",
        ],
        list: [
          "Corporate literacy for FPO shareholders — 6 chapters, 33 lessons (Oct–Nov 2019)",
          "Corporate literacy — second run across 6 districts (Dec 2019 – Jan 2020)",
          "Integrated Pest and Disease Management — 3 chapters, 26 lessons (Mar–Apr 2020)",
          "Land preparation in summer — 3 chapters, 24 lessons (May–Jun 2020)",
          "Fodder management for livestock in summer — 7 chapters, 36 lessons (2021)",
          "The importance of Social Capital in community mobilization — 6 chapters, 45 lessons (2021)",
          "Livestock management in winter season — 5 chapters, 39 lessons (2021)",
          "Promoting livestock as profitable self-employment — 6 chapters, 39 lessons (2022)",
          "Formation and functioning of Self-Help Groups — 7 chapters, 37 lessons (2023)",
          "The importance and benefit of millets — 10 chapters, 40 lessons (2023)",
          "e-NAM services and activities — 5 chapters, 41 lessons (2024)",
          "Additional income through country chicken rearing — 6 chapters, 41 lessons (2024)",
        ],
      },
      {
        heading: "Learning content at scale",
        body: [
          "Between August 2008 and June 2025, VIDIYAL and partners created 12,327 voice lessons, 332 multimedia modules and hundreds of mobile-app lessons — plus a blended credit-learning programme for Tamil Nadu Gramin Bank managers.",
        ],
      },
    ],
    facts: [
      { k: "Since", v: "2019" },
      { k: "Partners", v: "IIT Kanpur · NABARD · COL" },
      { k: "Languages", v: "Tamil & English" },
      { k: "Certificates", v: "Issued to completing learners" },
    ],
    gallery: [
      { src: "/images/mobi.jpg", caption: "MobiMOOC learner with her livestock" },
      { src: "/images/g-mobi-corp.jpg", caption: "Corporate literacy for FPO leaders" },
      { src: "/images/g-nibm2.jpg", caption: "BCA MobiMOOC session" },
    ],
    partners: ["IIT Kanpur", "NABARD", "Commonwealth of Learning"],
  },
  {
    slug: "nibm",
    title: "BCA Capacity Building (NIBM)",
    category: "Digital Learning",
    tag: "COL + NIBM Pune · Let’s Reach app",
    summary:
      "Translating, mobilising, training and monitoring 100+ Business Correspondent Agents across four districts —317 voice messages localised into Tamil.",
    hero: "/images/g-nibm.jpg",
    heroCaption: "NIBM–COL MobiMOOC session for banking correspondents",
    stats: [
      { value: "100", label: "BCAs in baseline survey" },
      { value: "4", label: "districts of Tamil Nadu" },
      { value: "317", label: "voice messages in Tamil" },
    ],
    intro:
      "Supporting the NIBM Capacity Building Programme for Business Correspondent Agents (BCAs) in Tamil Nadu — VIDIYAL was the field implementation partner for the Let’s Reach mobile app developed under NIBM’s leadership with COL support.",
    sections: [
      {
        heading: "Our role in the project",
        body: [
          "We began with a baseline survey of 100 BCAs across four districts — translating the questionnaire into Tamil and training field investigators, then cleaning and consolidating data to NIBM’s reporting format.",
          "All learning materials — course booklet, explainer videos and 317 voice messages — were translated into Tamil so grassroots BCAs could learn through the Let’s Reach app in their own language.",
        ],
        list: [
          "Baseline survey & Tamil translation of instruments",
          "Virtual orientation for district supervisors via Google Meet",
          "District-wise WhatsApp groups for field teams",
          "Daily & weekly tracking of BCA engagement on the app",
          "In-person field visits for motivation and troubleshooting",
          "Endline survey and timely submission of all deliverables",
        ],
      },
    ],
    facts: [
      { k: "Partners", v: "NIBM Pune · Commonwealth of Learning" },
      { k: "App", v: "Let’s Reach" },
      { k: "Coverage", v: "4 districts of Tamil Nadu" },
    ],
    gallery: [
      { src: "/images/g-nibm.jpg", caption: "NIBM–COL capacity building session" },
      { src: "/images/g-nibm2.jpg", caption: "BCA MobiMOOC training" },
      { src: "/images/g-mobi-corp.jpg", caption: "Digital learning for financial inclusion" },
    ],
    partners: ["NIBM Pune", "Commonwealth of Learning"],
  },
  {
    slug: "oer",
    title: "Open Educational Resources",
    category: "Digital Learning",
    tag: "ODL · Commonwealth partnership",
    summary:
      "Booklets, CDs, DVDs and openly licensed learning material — knowledge that villages can keep, copy and share.",
    hero: "/images/g-l3f-conf.jpg",
    heroCaption: "L3F conference at Bodi — sharing open learning resources with partner communities",
    stats: [
      { value: "8", label: "L3F booklets in print" },
      { value: "Open", label: "licensed resources" },
    ],
    intro:
      "Open Educational Resources are how VIDIYAL makes learning durable: printable booklets, audio-visual material and openly licensed courses that Village Knowledge Centres can replicate at zero cost.",
    sections: [
      {
        heading: "Resources we produce and share",
        body: [
          "Under L3F and with the Commonwealth of Learning, VIDIYAL has produced booklets, CDs, DVDs and voice-lesson libraries in Tamil — designed for low-literacy audiences and licensed for reuse.",
          "Independent studies and reports on our work are themselves open resources: evaluation studies, longitudinal research and practitioner papers that other organisations can build on.",
        ],
        list: [
          "8 L3F booklets in print",
          "Voice lesson libraries and multimedia modules",
          "Village Knowledge Centre kits — booklets, CDs, DVDs, kiosks",
          "Openly licensed studies via COL’s OASIS repository",
        ],
      },
    ],
    facts: [
      { k: "Formats", v: "Print · audio · video · voice" },
      { k: "Licence", v: "Creative Commons (shared with COL)" },
    ],
    gallery: [
      { src: "/images/g-l3f-conf.jpg", caption: "Resource sharing at the L3F conference" },
      { src: "/images/g-l3f.jpg", caption: "Field-level learning sessions" },
    ],
    partners: ["Commonwealth of Learning"],
  },
  {
    slug: "ict",
    title: "ICT Kiosk & e-Governance",
    category: "Digital Learning",
    tag: "ICTD · Village Knowledge Centres",
    summary:
      "Touch-screen kiosks, Village Knowledge Centres and e-governance tools that turn a Women Conciliation Centre into a single window for schemes and services.",
    hero: "/images/g-kiosk.png",
    heroCaption: "Touch-screen knowledge kiosk deployed for rural communities",
    stats: [
      { value: "Kiosk", label: "touch-screen access points" },
      { value: "VKC", label: "Village Knowledge Centres" },
    ],
    intro:
      "Government programmes often fail to reach the poorest because of missing information and high transaction costs, with no single window to turn to. VIDIYAL blended computers with mobile phones — which solve the last-mile problem — to strengthen its Women Conciliation Centre.",
    sections: [
      {
        heading: "What the ICT layer does",
        body: [
          "The ICT in Women Conciliation Centre project (2009–10) combined self-directed learning, Village Knowledge Centres and eligibility tools so that poor women could claim the schemes they qualify for.",
        ],
        list: [
          "Self-directed learning on legal, constitutional and human rights via mobile phones",
          "Village Knowledge Centres equipping the Conciliation Centre for large-scale, low-cost interaction",
          "ICLIS — Indian Citizen Eligibility Identification System: find the state and central schemes you qualify for",
          "Structured peer-to-peer learning networks",
          "Touch-screen kiosks with booklets, CDs and DVDs for offline access",
        ],
      },
    ],
    facts: [
      { k: "Flagship", v: "ICTD Women Centre" },
      { k: "Project", v: "e-governance through lifelong learning (2009–10)" },
      { k: "Hardware", v: "Kiosks · VKCs · mobile phones" },
    ],
    gallery: [
      { src: "/images/g-kiosk.png", caption: "Touch-screen kiosk for e-governance access" },
      { src: "/images/gallery/ict_2.jpg", caption: "ICT and women's empowerment" },
      { src: "/images/gallery/icd_3.jpg", caption: "ICLIS software demo for government schemes" },
    ],
    partners: ["Commonwealth of Learning", "IIT Kanpur"],
  },

  /* ---------------- recovered from vidiyalngdo.org “Our Activities” ---------------- */
  {
    slug: "health",
    title: "Health Development",
    category: "Community Institutions",
    tag: "Health · Community",
    summary:
      "Yoga and naturopathy camps, community health campaigns and safe drinking water — health as a pillar of rural development.",
    hero: "/images/gallery/worldaidsday.gif",
    heroCaption: "World AIDS Day awareness programme at the Rasingapuram head office",
    stats: [
      { value: "2008", label: "Yoga & Naturopathy camp" },
      { value: "NIN", label: "Pune — funding partner" },
    ],
    intro:
      "VIDIYAL treats health as inseparable from livelihoods. From naturopathy camps funded by the National Institute of Naturopathy, Pune, to AIDS-day awareness and maternal health sessions, community health work runs through every village we touch.",
    sections: [
      {
        heading: "Yoga & Naturopathy camp (March 2008)",
        body: [
          "On 23–24 March 2008, VIDIYAL conducted a two-day Yoga and Naturopathy camp at the Rasingapuram training centre, funded by the National Institute of Naturopathy, Pune.",
        ],
        list: [
          "Principles and practice of naturopathy",
          "Basic body functions, organs and their functions",
          "Basic human nutrition and balanced diet",
          "Diet demonstration for nutritious cooking",
          "Yogasanas with concept exploration via media",
        ],
      },
      {
        heading: "Community health campaigns",
        body: [
          "World AIDS Day is observed every year at the head office with resource persons addressing stigma and discrimination — the social barriers that keep people from treatment and care.",
          "SHG meetings double as health touchpoints: anaemia screening, maternal care referrals and nature-cure tips travel fastest through the voice-mail network.",
        ],
      },
    ],
    facts: [
      { k: "Camp", v: "Yoga & Naturopathy, 23–24 Mar 2008" },
      { k: "Funder", v: "National Institute of Naturopathy, Pune" },
      { k: "Annual", v: "World AIDS Day awareness" },
    ],
    gallery: [
      { src: "/images/gallery/worldaidsday.gif", caption: "World AIDS Day at head office" },
      { src: "/images/gallery/gm.gif", caption: "Women's health awareness in SHG meetings" },
    ],
    partners: ["National Institute of Naturopathy, Pune", "TNVHA"],
  },
  {
    slug: "awareness",
    title: "General Awareness",
    category: "Community Institutions",
    tag: "Awareness · Since 2006",
    summary:
      "World Women's Day, World AIDS Day and rights-based awareness campaigns — knowledge that changes behaviour in villages.",
    hero: "/images/gallery/gm.gif",
    heroCaption: "World Women's Day function organised by VIDIVELLI",
    intro:
      "General awareness is the quiet engine behind every VIDIYAL programme. Campaigns on women's rights, HIV/AIDS stigma and civic entitlements create the demand that our institutions then serve.",
    sections: [
      {
        heading: "World Women's Day",
        body: [
          "VIDIVELLI — the SHG federation — celebrates World Women's Day with a public function. A handbill with a write-up on the importance of the day and women's issues is distributed to all participants, and women personalities of the location speak on contemporary issues.",
        ],
      },
      {
        heading: "World AIDS Day",
        body: [
          "VIDIYAL conducts World AIDS Day at its head office in Rasingapuram. Resource persons address how stigma and discrimination:",
        ],
        list: [
          "Hamper efforts to prevent new HIV infections among vulnerable groups",
          "Cause social rejection of people living with HIV, creating personal and economic stress",
          "Compound fear through association with sex, drugs, illness and death",
          "Affect rural women whose livelihoods and survival are under threat",
          "Prevent access to treatment, care and other services",
        ],
      },
    ],
    facts: [
      { k: "Partners", v: "VIDIVELLI · VIDIYAL head office" },
      { k: "Reach", v: "SHG members and general public" },
    ],
    gallery: [
      { src: "/images/gallery/gm.gif", caption: "World Women's Day celebration" },
      { src: "/images/gallery/worldaidsday.gif", caption: "World AIDS Day awareness" },
    ],
  },
  {
    slug: "networking",
    title: "Networking & NGO Capital Building",
    category: "Community Institutions",
    tag: "Networks · Since 1995",
    summary:
      "TNVHA, CNRI, RED, VANI and CANG — decades of district and national NGO networks that multiply VIDIYAL's reach.",
    hero: "/images/g-tcf-exposure.jpg",
    heroCaption: "Institutional exposure visit with partner organisations",
    intro:
      "VIDIYAL has never worked alone. Membership in district and national networks since 1995 has carried our programmes — and our people — into campaigns far larger than any single NGO could run.",
    sections: [
      {
        heading: "Mental health & AIDS mainstreaming (TNVHA)",
        body: [
          "VIDIYAL has been a member of the Tamil Nadu Voluntary Health Association (TNVHA) network since 1995. As Theni District's district resource centre, VIDIYAL organised training programmes for mental health and AIDS mainstreaming from 2007 — 40 beneficiaries in the first round and another 40 in the second, all staff members of NGOs and CBOs.",
        ],
      },
      {
        heading: "CNRI district responsibility",
        body: [
          "In 2007, VIDIYAL was charged with being Theni District Convenor of NGOs by CNRI, a national network. We convened 10 NGOs and conducted Bharath Vikas Yathra to popularise central government schemes among NGOs and rural people — inaugurated on 23 February 2008 at the VIDIYAL head office.",
        ],
      },
      {
        heading: "Other networks",
        body: [
          "CANG — Campaigning against Negligence of Girl Child: VIDIYAL was identified as District Facilitation Centre for Theni (one of 7 districts in South Tamil Nadu) by DEEPS, Dharmapuri.",
          "RED Network member since 2005 · VANI Network member since 2006.",
        ],
      },
    ],
    facts: [
      { k: "TNVHA", v: "Member since 1995 · district resource centre" },
      { k: "CNRI", v: "Theni District Convenor since 2007" },
      { k: "RED", v: "Member since 2005" },
      { k: "VANI", v: "Member since 2006" },
    ],
    partners: ["TNVHA", "CNRI", "RED Network", "VANI", "DEEPS"],
  },
  {
    slug: "supports",
    title: "Our Supporters",
    category: "Community Institutions",
    tag: "Gratitude · Since 1986",
    summary:
      "Funding partners, networks and technical supporters — the ecosystem that has carried VIDIYAL for four decades.",
    hero: "/images/partner-nibm.png",
    heroCaption: "Partners at the NIBM–COL MobiMOOC programme",
    intro:
      "We express heartfelt gratitude for the contributions of our supporters — and welcome the same support in the years ahead. Three pillars of support have sustained VIDIYAL since 1986.",
    sections: [
      {
        heading: "Funding supporters",
        body: [
          "Government: NABARD Chennai · Magalir Thittam Theni · NIN Pune.",
          "NGO: PEACE Trust, Dindigul.",
          "Foreign: Commonwealth of Learning, Canada · Melenia, The Netherlands · Mrs Margaret Wyndorps of German Indian Society.",
        ],
      },
      {
        heading: "Networkers, co-NGOs and CBOs",
        body: [
          "VIDIVELLI Rasingapuram · Maithri Koduvilarpatti · Madurai Non-Formal Education Center (MNEC) · PREED Thirumangalam · TNVHA Chennai · DEEPS Dharmapuri · CNRI New Delhi · WET Trust Chellampatti · NESAM · Tamil Nadu · VANI New Delhi · IHN Chennai · SETWIN · Nilaottai.",
        ],
      },
      {
        heading: "Technical supporters",
        body: [
          "Arul Anandar College, Karumathur (Madurai district) · IIT Chennai · MSSRF Chennai.",
        ],
      },
    ],
    facts: [
      { k: "Government", v: "NABARD · Magalir Thittam · NIN Pune" },
      { k: "Foreign", v: "COL Canada · Melenia Netherlands" },
      { k: "Technical", v: "Arul Anandar College · IIT Chennai · MSSRF" },
    ],
    partners: [
      "NABARD",
      "Commonwealth of Learning",
      "PEACE Trust",
      "TNVHA",
      "CNRI",
      "VANI",
      "IIT Chennai",
      "MSSRF",
      "Arul Anandar College",
    ],
  },
  {
    slug: "egovernance",
    title: "E-Governance & Social Capital",
    category: "Digital Learning",
    tag: "ICLIS · Since 2009",
    summary:
      "ICLIS eligibility software, legal voice mails and single-window access — blending computers and mobile phones for the rural poor.",
    hero: "/images/gallery/ict_2.jpg",
    heroCaption: "ICT and women's empowerment — blending e-governance with social capital",
    intro:
      "Government of India runs many development and welfare programmes, but asymmetry of information and high transaction costs keep the poorest from claiming them. VIDIYAL's answer: blend computers (for depth) with mobile phones (for last-mile reach).",
    sections: [
      {
        heading: "ICLIS — the eligibility engine",
        body: [
          "Vidivelli Federation listed the most-needed government benefit schemes — agriculture, animal husbandry, education, health, employment — and developed software named ICLIS with Arul Anandar College to access information on different government schemes.",
        ],
        list: [
          "Identify state and central schemes a household qualifies for",
          "Download applications and register online for programmes",
          "Reach SC/ST, differently-abled, women and agricultural labourers",
          "Teleconferencing with district-level officials",
        ],
      },
      {
        heading: "Legal voice mails on mobile",
        body: [
          "To empower SHG members with awareness on legal affairs, VIDIYAL telecasts legal voice mails through mobile phones — one mobile phone per SHG, identifying a responsible person. Voice mails were recorded by SHG leaders and shared with other members, facilitating horizontal transfer of knowledge. Hearing, recording and conversation were monitored regularly, with feedback received.",
          "Legal workshops with interaction with legal experts assessed the most-needed legal issues to be addressed.",
        ],
      },
    ],
    facts: [
      { k: "Software", v: "ICLIS with Arul Anandar College" },
      { k: "Channel", v: "Mobile phone voice mails" },
      { k: "Project", v: "ICTD Women Centre (2009–10)" },
    ],
    gallery: [
      { src: "/images/gallery/ict_2.jpg", caption: "ICT and women's empowerment" },
      { src: "/images/gallery/icd_3.jpg", caption: "ICLIS demonstration" },
      { src: "/images/g-kiosk.png", caption: "Touch-screen kiosk access" },
    ],
    partners: ["Arul Anandar College", "Commonwealth of Learning"],
  },
  {
    slug: "vkc",
    title: "Village Knowledge Centre Services",
    category: "Digital Learning",
    tag: "VKC · Ongoing",
    summary:
      "News, ICLIS, legal help, cattle care, agriculture, career guidance and emergency numbers — one desk, eight service streams.",
    hero: "/images/gallery/V-K-C-staff-training.jpg",
    heroCaption: "Village Knowledge Centre staff training",
    intro:
      "Village Knowledge Centres are the physical front door of VIDIYAL's digital work. Staff trained at the VKC deliver eight service streams that would otherwise require a trip to district headquarters.",
    sections: [
      {
        heading: "Services offered through VKCs",
        body: [
          "Current information: news, weather, vegetable and market prices, bio-fertilizer and seed prices.",
          "ICLIS: government programmes and schemes for children, students, senior citizens, women, SC/ST and the differently-abled — with application downloads and online registration.",
          "Legal prosperity: legal awareness, online legal education, teleconferencing with judiciary and advocates, filing of applications, legal opinion.",
          "Citizens Charter: Social Welfare Board details, officials and contact numbers across agriculture, fisheries, social welfare, tribal development and local self-government.",
          "Cattle management: feeds, fodder, medical treatment, disease indicators and voice mail based on specific needs.",
          "Health related: treatment details, local diseases, child and maternity care, district hospital contacts, teleconferencing and nature-cure tips.",
          "Agricultural information: cultivation methods, disease control, irrigation, marketing, soil testing, organic cultivation and teleconferencing with agri-experts.",
          "Educational and career: counselling, career guidance, employment exchange procedures, distance-learning links, model question papers and online admissions.",
          "General: district official names and addresses, emergency numbers, hospital/police/fire services.",
        ],
      },
    ],
    facts: [
      { k: "Staff", v: "Trained VKC personnel" },
      { k: "Streams", v: "9 service categories" },
      { k: "Access", v: "Free at the centre" },
    ],
    gallery: [
      { src: "/images/gallery/V-K-C-staff-training.jpg", caption: "VKC staff training" },
      { src: "/images/g-kiosk.png", caption: "Knowledge kiosk" },
    ],
    partners: ["Arul Anandar College", "IIT Kanpur"],
  },
  {
    slug: "wabag",
    title: "Community Meeting with WABAG",
    category: "Community Institutions",
    tag: "Partnership · Field visit",
    summary:
      "Joint community meetings with WABAG on water and sanitation — photos from the field partnership.",
    hero: "/images/gallery/wabag-1.jpg",
    heroCaption: "Community meeting with WABAG — field visit",
    intro:
      "VIDIYAL has hosted joint community meetings with WABAG, bringing corporate water-sector expertise into direct dialogue with SHG members and village committees. The meetings build shared ownership of local water infrastructure.",
    sections: [
      {
        heading: "From the field",
        body: [
          "Four documented meetings cover the full arc of the partnership: arrival and introduction, working discussion with village groups, wide participation from women members, and wrap-up with commitments recorded.",
          "The format mirrors VIDIYAL's standard practice — community first, technical second — so external partners hear directly from the people who will live with the results.",
        ],
      },
    ],
    facts: [
      { k: "Partner", v: "WABAG" },
      { k: "Format", v: "Community meeting · field visit" },
      { k: "Focus", v: "Water & sanitation" },
    ],
    gallery: [
      { src: "/images/gallery/wabag-1.jpg", caption: "Field visit — arrival" },
      { src: "/images/gallery/wabag-2.jpg", caption: "Discussion with village groups" },
      { src: "/images/gallery/wabag-3.jpg", caption: "Wide participation" },
      { src: "/images/gallery/wabag-4.jpg", caption: "Wrap-up and commitments" },
    ],
    partners: ["WABAG"],
  },
  {
    slug: "gender",
    title: "Gender Training",
    category: "Community Institutions",
    tag: "Training · Ongoing",
    summary:
      "Role plays, group activities and discussion — gender sensitisation that reshapes how SHGs and FPCs work.",
    hero: "/images/gallery/Gender--training-1.jpg",
    heroCaption: "Gender training session — introduction",
    intro:
      "Gender training is woven into VIDIYAL's capacity building for SHG leaders, FPO shareholders and field staff. Sessions use role play and group activity so that abstract power relations become visible — and changeable — in the room.",
    sections: [
      {
        heading: "How the training runs",
        body: [
          "Five documented sessions cover introduction, group activity, role play, open discussion and closing — a progression that moves participants from awareness to personal commitment.",
          "Themes include decision-making inside households, leadership in producer companies, and the specific barriers women face when accessing credit, markets and government schemes.",
        ],
      },
    ],
    facts: [
      { k: "Method", v: "Role play · group activity · discussion" },
      { k: "Audience", v: "SHG leaders · FPO shareholders · staff" },
    ],
    gallery: [
      { src: "/images/gallery/Gender--training-1.jpg", caption: "Session introduction" },
      { src: "/images/gallery/Gender-Training-2.jpg", caption: "Group activity" },
      { src: "/images/gallery/Gender-Training-3.jpg", caption: "Role play" },
      { src: "/images/gallery/Gender-Training-4.jpg", caption: "Group discussion" },
      { src: "/images/gallery/Gender-Training-5.jpg", caption: "Closing" },
    ],
  },
];

export function getProgramme(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}
