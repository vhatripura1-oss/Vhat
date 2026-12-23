export type FocusAreaSlug =
  | 'networking-advocacy'
  | 'welfare-of-divyangjans'
  | 'livelihood-skill-development'
  | 'environment'
  | 'health'
  | 'education'
  | 'care-protection-children';

export interface ImpactHighlight {
  id: string;
  value: string;
  label: string;
  reportingPeriod: string;
  sourceProgramme: string;
}

export interface FocusAreaCard {
  id: FocusAreaSlug;
  title: string;
  shortTitle: string;
  summary: string;
  status: 'detailed' | 'framework';
  programmeCountLabel: string;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export interface JssCourseRow {
  courseName: string;
  batches: number;
  trainees: number;
  durationDays: number | null;
  sessionsPerBatch: number | null;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  programme: string;
  title: string;
  details: string[];
  reportingPeriod: string;
}

export interface NewsEventItem {
  id: string;
  date: string;
  title: string;
  category: 'Disability Inclusion' | 'Livelihood & Fairs' | 'Environment';
  location: string;
  summary: string;
}

export interface PartnerItem {
  name: string;
  shortName?: string;
  role: string;
}

export const heroContent = {
  kicker: 'Established 1988 · Affiliated to Voluntary Health Association of Tripura (VHAT)',
  headline: 'Building a Healthier, Equitable and Empowered Society',
  supportingStatement:
    'Advancing health, education, social justice and sustainable socio-economic development by empowering vulnerable communities and ensuring dignity, equality and opportunities for all.',
  primaryCta: 'Explore Our Work',
  secondaryCta: 'Learn More About VHAT',
  introductionParagraphs: [
    'The Voluntary Health Association of Tripura (VHAT) is a state-level voluntary organisation established in 1988 to strengthen civil society action and improve the well-being of communities across Tripura. Working with NGOs, Community-Based Organisations (CBOs), government departments, institutions and development partners, VHAT promotes access to healthcare, education, social justice, environmental sustainability and livelihood opportunities.',
    'With a focus on underprivileged and underserved communities, VHAT works through networking, advocacy, capacity building, awareness generation, service facilitation and collaborative programmes. Its approach recognises that lasting development depends on informed communities, capable local organisations and partnerships that connect people with services, rights and opportunities.',
  ],
};

export const impactHighlights: ImpactHighlight[] = [
  {
    id: 'est-1988',
    value: '1988',
    label: 'Established in Tripura',
    reportingPeriod: 'Registered 12 December 1988',
    sourceProgramme: 'Societies Registration Act, 1860',
  },
  {
    id: 'jss-inception',
    value: '9,279',
    label: 'Beneficiaries trained by JSS Dhalai',
    reportingPeriod: 'Since October 2021 inception',
    sourceProgramme: 'Jan Shikshan Sansthan (JSS), Dhalai',
  },
  {
    id: 'jss-2025-26',
    value: '1,780',
    label: 'Beneficiaries trained across 89 batches',
    reportingPeriod: '2025–26 (target: 1,800)',
    sourceProgramme: 'JSS Dhalai · 18 vocational job roles',
  },
  {
    id: 'niramaya-2025-26',
    value: '207',
    label: 'Niramaya Health Insurance enrolments & renewals',
    reportingPeriod: 'During 2025–26',
    sourceProgramme: 'SNAC Tripura · National Trust',
  },
  {
    id: 'om-students-2026',
    value: '60',
    label: 'Visually impaired students in Orientation & Mobility training',
    reportingPeriod: '12 February 2026',
    sourceProgramme: 'VHAT & IEPVD, Narsingarh',
  },
];

export const focusAreaCards: FocusAreaCard[] = [
  {
    id: 'networking-advocacy',
    title: 'Networking & Advocacy',
    shortTitle: 'Networking & Advocacy',
    summary:
      'Connecting civil society organisations, strengthening grassroots capacity and promoting policies and systems that advance community rights and development.',
    status: 'detailed',
    programmeCountLabel: 'Statewide NGO & CBO Network · National Partnerships',
  },
  {
    id: 'welfare-of-divyangjans',
    title: 'Welfare of Persons with Disabilities (Divyangjan)',
    shortTitle: 'Welfare of Divyangjans',
    summary:
      'Promoting disability inclusion, access to welfare services, rehabilitation, social protection and opportunities for independent living.',
    status: 'detailed',
    programmeCountLabel: 'SNAC Tripura · GarvSe · Shantineer · IEPVD · Amader Vaani',
  },
  {
    id: 'livelihood-skill-development',
    title: 'Livelihood & Skill Development',
    shortTitle: 'Livelihood & Skill Development',
    summary:
      'Building vocational skills, supporting entrepreneurship and expanding sustainable income-generation opportunities.',
    status: 'detailed',
    programmeCountLabel: 'JSS Dhalai · Tribal Skill Centre · NABARD TDF & MEDP · Pig Rearing',
  },
  {
    id: 'environment',
    title: 'Environment',
    shortTitle: 'Environment',
    summary:
      'Encouraging biodiversity conservation, environmental awareness and community participation in sustainable development.',
    status: 'detailed',
    programmeCountLabel: 'International Day for Biological Diversity 2024',
  },
  {
    id: 'health',
    title: 'Health',
    shortTitle: 'Health',
    summary:
      'Promoting preventive and curative healthcare, health awareness and improved access to essential health services, particularly for underserved communities.',
    status: 'framework',
    programmeCountLabel: 'Programme details being compiled',
  },
  {
    id: 'education',
    title: 'Education',
    shortTitle: 'Education',
    summary:
      'Supporting elementary and inclusive education and promoting learning opportunities for children from disadvantaged communities.',
    status: 'framework',
    programmeCountLabel: 'Programme details being compiled',
  },
  {
    id: 'care-protection-children',
    title: 'Care & Protection of Children',
    shortTitle: 'Care & Protection of Children',
    summary:
      'Working to advance child rights and strengthen prevention, protection and response systems against trafficking and violence affecting children and women.',
    status: 'framework',
    programmeCountLabel: 'Programme details being compiled',
  },
];

export const aboutContent = {
  heading: 'About VHAT',
  subtitle: 'A state-level civil society platform serving communities in Tripura since 1988',
  paragraphs: [
    'Established in 1988, the Voluntary Health Association of Tripura (VHAT) is a state-level network of non-governmental organisations (NGOs) and Community-Based Organisations (CBOs) working to improve health, elementary education and environmental standards in Tripura. VHAT was initiated by a group of committed health and science activists who recognised the need for a strong civil society platform to respond to community needs and promote positive social change.',
    'VHAT was registered under the Societies Registration Act, 1860, on 12 December 1988. The Voluntary Health Association of India (VHAI) provided important inspiration and support in its formation, and VHAT became part of the wider VHAI network as the state-level association in Tripura.',
    'Since its establishment, VHAT has worked to strengthen civil society organisations, promote policy advocacy and support community-led development. Its work brings together local organisations, government departments, institutions and development partners to improve access to health services, education, social protection and livelihood opportunities, while advancing environmental sustainability and the rights of vulnerable groups.',
    'Through networking, capacity building, information dissemination, awareness programmes and field-level initiatives, VHAT seeks to build the knowledge, skills and collective strength of communities and grassroots organisations. The organisation gives priority to people and communities who face barriers to essential services, participation and development opportunities.',
  ],
  registrationDetails: [
    { label: 'Legal Framework', value: 'Societies Registration Act, 1860' },
    { label: 'Date of Registration', value: '12 December 1988' },
    { label: 'Organisation Type', value: 'State-level voluntary organisation and network of NGOs & CBOs' },
    { label: 'National Affiliation', value: 'Voluntary Health Association of India (VHAI)' },
  ],
  governanceNote:
    'Governance and Core Team details (Board of Governance, Core Team, and staff directory) are to be supplied following internal confirmation.',
  approach: [
    {
      number: '01',
      title: 'Community-centred action',
      description: 'Listening to community priorities and supporting local participation.',
    },
    {
      number: '02',
      title: 'Partnership and networking',
      description: 'Connecting NGOs, CBOs, government agencies and development institutions.',
    },
    {
      number: '03',
      title: 'Capacity building',
      description:
        'Strengthening the knowledge and skills of civil society organisations, community groups and local stakeholders.',
    },
    {
      number: '04',
      title: 'Advocacy and awareness',
      description:
        'Sharing information and encouraging implementation of policies and rights that benefit underserved communities.',
    },
    {
      number: '05',
      title: 'Inclusion and equity',
      description:
        'Giving priority to women, children, persons with disabilities and disadvantaged communities.',
    },
    {
      number: '06',
      title: 'Sustainable development',
      description:
        'Promoting approaches that connect social well-being, livelihoods and environmental responsibility.',
    },
  ] as ApproachPillar[],
};

export const presidentsMessage = {
  title: "President's Message",
  previewQuote:
    'We are committed to strengthening civil society organisations and improving access to healthcare, education and environmental sustainability. Through collective efforts, community participation and strong partnerships, we strive to promote social justice, equality and sustainable development.',
  paragraphs: [
    'It gives me great pleasure to welcome you to the Voluntary Health Association of Tripura (VHAT), established in 1988 with a vision of building a healthier and more equitable society.',
    'We are committed to strengthening civil society organisations and improving access to healthcare, education and environmental sustainability. Through collective efforts, community participation and strong partnerships, we strive to promote social justice, equality and sustainable development.',
    'Our priority is to empower underprivileged and vulnerable communities and ensure dignity and equal opportunities for all. Together, let us build a healthier, inclusive and empowered Tripura.',
  ],
  signOff: 'Warm regards,',
  authorTitle: 'President',
  organization: 'Voluntary Health Association of Tripura (VHAT)',
  editorialCheckNote:
    'Editorial check: Current President name, designation, and photograph pending confirmation prior to final publication.',
};

export const inspirationContent = {
  sectionTitle: 'Our Inspiration – Professor Dr. Dilip Kumar Ray',
  imageCaption: 'Professor Dr. Dilip Kumar Ray – Founder and guiding inspiration of VHAT',
  paragraphs: [
    'Professor Dr. Dilip Kumar Ray was the guiding inspiration and founder of the Voluntary Health Association of Tripura (VHAT), which he initiated in December 1988. He dedicated his life to strengthening VHAT through his selfless service, leadership and commitment to public health and social development.',
    'He earned his Ph.D. in 1973 for research on the biochemical aspects of Leishmania donovani, the causative organism of kala-azar. His academic and research contributions included human ecology, anthropological aspects, preventive and social health, sanitation and public health. He served in academic roles at institutions in West Bengal, Tripura and Bangladesh, including M.B.B. College and the Post Graduate Centre, and later at Gono Biswabidyalay and the University of Science and Technology Chittagong.',
    "Dr. Ray also served as Secretary of the National Governing Board of the Voluntary Health Association of India (VHAI) until the last moment of his life. For more than twenty years, he served as Chief Editor of VHAT's publication, Loka Swasthya Sambad. His participation in national and international scientific conferences reflected his commitment to knowledge, research and community health. His vision, dedication and remarkable contributions continue to inspire VHAT's mission and work.",
  ],
  highlights: [
    { label: 'Founded VHAT', value: 'December 1988' },
    { label: 'Ph.D. Research (1973)', value: 'Biochemical aspects of Leishmania donovani (kala-azar)' },
    { label: 'Editorial Leadership', value: 'Chief Editor of Loka Swasthya Sambad for over 20 years' },
    { label: 'National Role', value: 'Secretary, National Governing Board of VHAI' },
  ],
};

export const visionMissionObjectives = {
  vision:
    'Creating excellence in health and socio-economic development, with priority to the less privileged sections of society.',
  visionNote:
    'Note from Editorial Checks: Confirmed against the earlier project brief; exact approved wording of Vision and Mission is marked for final sign-off.',
  mission: [
    'Build the capacity of Civil Society Organisations through training and Information, Education and Communication (IEC).',
    'Promote social justice, equity and rights in relation to access to health services, with emphasis on underprivileged sections.',
    'Promote sustainable development, gender equity, inclusion and rehabilitation of Persons with Disabilities (PwDs).',
    'Promote elementary education and the right to education; support the implementation of child rights; and work towards the elimination of all forms of violence against children and women.',
  ],
  objectives: [
    'Promote preventive and curative health services, giving priority to less privileged sections of society.',
    'Promote health, environment, gender issues and the rights of children, women and persons with disabilities through IEC and technical support.',
    'Support the socio-economic empowerment of women from weaker sections and young people through vocational training.',
    'Promote elementary education for underprivileged children.',
    'Work towards the prevention of child trafficking and violence against children and women.',
    'Build networks with government bodies, policymakers, corporate bodies and NGOs to improve health, environmental and socio-economic conditions.',
    'Promote rehabilitation of persons with disabilities through inclusive approaches.',
    'Undertake other activities related to health promotion and the care and protection of children.',
  ],
};

export const networkingAdvocacyContent = {
  title: 'Networking & Advocacy',
  tagline: 'Connecting Organisations. Strengthening Communities. Advancing Rights.',
  intro:
    "Networking has been one of VHAT's priority areas since its establishment. By building relationships among NGOs, CBOs, government agencies and other institutions, VHAT creates opportunities for organisations to share information, exchange experiences, coordinate activities and work together on issues affecting communities.",
  csoSection: {
    heading: 'Strengthening Civil Society Organisations in Tripura',
    description:
      'Through its membership network, VHAT supports collaboration among civil society organisations and community-based groups. The network provides a platform for members to learn from one another, share approaches and strengthen their work across development sectors.',
    supportAreas: [
      'Information and awareness on relevant government policies and programmes.',
      'Guidance in project formulation, implementation, monitoring and evaluation of grassroots development initiatives.',
      'Dissemination of information about potential funding opportunities and available resources.',
      'Advice and guidance on organisational registration, accounting practices and report preparation.',
      'Capacity-building training for civil society organisations, members of Self-Help Groups (SHGs) and CBOs.',
    ],
  },
  antiTrafficking: {
    heading: 'Anti-Human Trafficking and Prevention of Violence',
    description:
      'VHAT works with member organisations and relevant stakeholders to address human trafficking and violence against children and women. Its collaborative approach involves sensitising law-enforcement agencies and allied systems and encouraging coordination among administration, Child Welfare Committees, NGOs, local institutions and Panchayati Raj Institutions (PRIs). These stakeholders contribute to information sharing, rescue, restoration and cross-border repatriation processes.',
  },
  governmentNetworking: {
    heading: 'Networking with Government Departments',
    description:
      'VHAT gives priority to engagement with government departments and advocacy for effective implementation of public policies and programmes. This work aims to improve access to services and entitlements for underprivileged and underserved populations.',
  },
  nationalNetworks: {
    heading: 'National and Wider Networks',
    description:
      'VHAT is affiliated with the Voluntary Health Association of India (VHAI). The source document also identifies VHAT as a networking partner of the Responsible Coalition for Resilient Communities (RCRC) and Community Action Collab (CAC), connected with GiveIndia Network, and part of the ECHO India network. These relationships provide opportunities for collaboration, information exchange and support for community-focused programmes.',
    partners: [
      'Voluntary Health Association of India (VHAI)',
      'Responsible Coalition for Resilient Communities (RCRC)',
      'Community Action Collab (CAC)',
      'GiveIndia Network',
      'ECHO India network',
    ],
  },
  socialEnvironmentalAdvocacy: {
    heading: 'Advocacy for Social and Environmental Change',
    description:
      'Since 1988, VHAT has undertaken advocacy initiatives on issues including biodiversity protection, sustainable development, implementation of the Pre-Conception and Pre-Natal Diagnostic Techniques (PCPNDT) Act, inclusive education for children with disabilities, teacher capacity building and awareness of climate change, its impacts and mitigation.',
  },
  climateChangeHealth: {
    heading: 'Climate Change and Health',
    description:
      "Climate change can affect health through heat waves, floods, storms, changing patterns of infectious diseases, food and water insecurity and worsening respiratory and cardiovascular conditions. Older people, low-income households and other vulnerable groups may face heightened risks. VHAT's advocacy and information work recognises the importance of linking environmental sustainability with public health and community resilience.",
  },
  specialInitiatives: {
    heading: 'Information Dissemination and Special Initiatives',
    description:
      'VHAT uses information dissemination and awareness activities to share knowledge on public health, social development, rights and environmental issues.',
    gapNote:
      'The source document also lists a Tobacco Control Project and special initiatives; detailed project descriptions, locations, dates and achievements will be added once the approved programme information is compiled.',
  },
};

export const divyangjanContent = {
  title: 'Welfare of Persons with Disabilities (Divyangjan)',
  tagline: 'Promoting Dignity, Inclusion and Equal Opportunities',
  intro:
    'VHAT is committed to promoting the rights, dignity, inclusion and empowerment of Persons with Disabilities (Divyangjan). Through partnerships with government departments, the National Trust, EnAble India and other organisations, VHAT works to improve access to healthcare, social protection, rehabilitation, education, skill development and sustainable livelihood opportunities. Its initiatives aim to support independent living, equal participation and access to opportunities with dignity.',
  snac: {
    heading: 'SNAC Tripura under the National Trust',
    since: 'Since 2021',
    description:
      'Since 2021, VHAT has been functioning as the State Nodal Agency Centre (SNAC) under the National Trust, Ministry of Social Justice and Empowerment, Government of India. The centre facilitates access to welfare services for persons with Autism, Cerebral Palsy, Intellectual Disabilities and Multiple Disabilities across Tripura. VHAT is also a member of Local Level Committees in South, North and Unakoti districts, as stated in the source document.',
    reportingPeriod: '2025–26',
    achievements: [
      '207 beneficiaries supported through new enrolments and renewals under the Niramaya Health Insurance Scheme (2025–26).',
      'Four Legal Guardianship Certificates facilitated through participation in Local Level Committees across North, South and Unakoti districts (2025–26).',
      'Awareness programmes, poster campaigns and small-group discussions conducted on National Trust schemes (2025–26).',
      'Social inclusion activities, including awareness sessions and Sit & Draw competitions, organised in Agartala (2025–26).',
      'VHAT promoted Niramaya Health Insurance during Khelo Tripura Para Games 2025 and facilitated Niramaya card distribution.',
    ],
  },
  garvse: {
    heading: 'GarvSe – Economic Empowerment of Persons with Disabilities',
    partner: 'In partnership with EnAble India',
    description:
      'In partnership with EnAble India, VHAT is implementing the GarvSe initiative to promote economic independence and social inclusion of persons with disabilities through skill development, entrepreneurship and sustainable livelihood opportunities. The initiative seeks to connect participants with vocational training institutions, employment opportunities and entrepreneurship development programmes.',
    highlights: [
      'Collaborations established with Rural Self Employment Training Institutes (RSETI) and RUDSETI.',
      'Three EnAble Committees formed at block level to support identification of eligible participants, training linkages and monitoring.',
      'Margdarshi programmes organised in Dukli RD Block, Kalyanpur RD Block and Matabari RD Block.',
      'A total of 68 persons with disabilities identified and selected for entrepreneurship development and vocational training.',
      'At the third Margdarshi programme, 37 participants expressed interest in joining entrepreneurship and other vocational training.',
    ],
  },
  shantineer: {
    heading: 'Shantineer – Half Way Home',
    location: 'Narsingarh, West Tripura',
    since: 'Since October 2023',
    support: 'Social Welfare and Social Education Department, Government of Tripura',
    description:
      'With support from the Social Welfare and Social Education Department, Government of Tripura, VHAT has been managing Shantineer – Half Way Home at Narsingarh, West Tripura, since October 2023. The centre provides residential care, protection and rehabilitation for people living with mental illness, including schizophrenia, who have recovered sufficiently to leave hospital care but may not have family support or a safe living environment.',
    services: [
      'Safe accommodation, meals and essential clothing.',
      'Regular health check-ups, medication and counselling with support from doctors of Modern Psychiatric Hospital (MPH).',
      'Nursing support, hygiene care and assistance with daily living.',
      'Vocational activities such as paper-bag making, doormat making, cloth-toy making and woollen-product making.',
      'Kitchen gardening and recreational activities.',
      'Home visits and engagement with families, village leaders, Panchayat members and community representatives to support family reintegration.',
    ],
    reportingPeriod: 'As of March 2026',
    capacityNote: 'Source records capacity of 25 male and 25 female residents; 47 residents recorded as of March 2026.',
    milestones: [
      { metric: '47', label: 'Residents receiving care (23 males and 24 females)', period: 'As of March 2026' },
      { metric: '17', label: 'Residents reintegrated with their families (14 females and 3 males)', period: 'As of March 2026' },
      { metric: '16', label: 'Residents engaged in doormat-making training', period: 'As of March 2026' },
      { metric: '14', label: 'Residents engaged in paper-bag-making training', period: 'As of March 2026' },
      { metric: '12', label: 'Residents engaged in cloth-toy and woollen-product-making training', period: 'As of March 2026' },
      { metric: '2', label: 'Residents received surgical operations', period: 'As of March 2026' },
    ],
  },
  orientationMobility: {
    heading: 'Orientation and Mobility Training for Persons with Visual Impairment',
    date: '12 February 2026',
    venue: 'IEPVD Training Hall, Narsingarh, West Tripura',
    collaborator: 'Institute for Empowerment of Persons with Visual Disabilities (IEPVD)',
    participants: '60 visually impaired students',
    description:
      'VHAT, in collaboration with the Institute for Empowerment of Persons with Visual Disabilities (IEPVD), organised an Orientation and Mobility Training Programme on 12 February 2026 at the IEPVD Training Hall, Narsingarh, West Tripura. The programme aimed to strengthen confidence, independence and safe mobility among persons with visual impairment.',
    sessions: [
      'Theoretical sessions covered orientation, spatial awareness, sensory development, use of residual vision and safety techniques.',
      'Practical sessions included correct use of the white cane, indoor and outdoor mobility, human-guide techniques, road crossing, obstacle detection, staircase navigation and identification of different surfaces.',
    ],
    closingNote:
      'A total of 60 visually impaired students participated in the theoretical and practical sessions under the guidance of a mobility instructor from the District Disability Rehabilitation Centre, West Tripura.',
  },
  amaderVaani: {
    heading: 'Amader Vaani – A Digital Platform for Persons with Disabilities',
    date: '24 October 2025',
    venue: 'Conference Hall of DDRC, West Tripura',
    collaborator: 'EnAble India',
    description:
      'On 24 October 2025, VHAT, in collaboration with EnAble India, organised an awareness programme on the Amader Vaani digital platform at the Conference Hall of DDRC, West Tripura. The programme introduced persons with disabilities, organisations and other stakeholders to a digital platform designed to improve access to information and opportunities.',
    focusAreas: [
      'Information related to education.',
      'Employment and livelihood opportunities.',
      'Information about government welfare schemes.',
      'Digital inclusion and accessibility.',
    ],
    closingNote:
      'The event included demonstrations and interactive discussions by representatives of EnAble India. Government representatives, NGOs working with persons with disabilities and individual participants attended the programme.',
  },
  commitment:
    'VHAT believes that disability should never be a barrier to dignity, independence or equal opportunity. Through service facilitation, rehabilitation, inclusive training, digital access and partnerships, VHAT works towards a society in which persons with disabilities can participate fully and realise their potential.',
};

export const livelihoodContent = {
  title: 'Livelihood & Skill Development',
  tagline: 'Empowering Communities Through Skills, Livelihoods and Entrepreneurship',
  intro:
    'VHAT works to strengthen livelihood opportunities and promote economic empowerment among rural communities, women, young people, tribal populations and marginalised sections of society. Through vocational training, entrepreneurship development, capacity building, exposure visits and market linkages, VHAT supports individuals to acquire practical skills, generate income and move towards sustainable self-employment and economic independence.',
  jssDhalai: {
    heading: 'Jan Shikshan Sansthan (JSS), Dhalai, Tripura',
    ministry: 'Ministry of Skill Development and Entrepreneurship (MSDE), Government of India',
    since: 'Since October 2021',
    description:
      'Jan Shikshan Sansthan (JSS) is a scheme of the Ministry of Skill Development and Entrepreneurship (MSDE), Government of India. VHAT has been implementing the scheme as the parent organisation of JSS Dhalai since October 2021. The centre covers Dhalai district and provides vocational training through a non-formal mode, with a focus on people aged 15–45 years, particularly women, Scheduled Castes, Scheduled Tribes, minorities and other disadvantaged groups.',
    alignment:
      'The programme aims to strengthen local skills, improve employability, encourage entrepreneurship and create employment opportunities. The supplied source states that courses are aligned with the National Skills Qualifications Framework (NSQF) and certified by the National Council for Vocational Education and Training (NCVET).',
    keyAchievements: [
      { metric: '9,279', text: 'Beneficiaries trained since the centre began operations (October 2021 onward).' },
      {
        metric: '1,780',
        text: 'Beneficiaries trained during 2025–26 across 89 batches in 18 vocational job roles (against a stated target of 1,800).',
      },
      { metric: '30+', text: 'Beneficiaries received seed funding under the PMVK Scheme (2025–26).' },
      { metric: '52', text: 'Trained beneficiaries completed Udyam Registration to formalise micro-enterprises (2025–26).' },
      { metric: '30', text: 'Beneficiaries secured wage employment (2025–26).' },
      { metric: '80', text: 'Beneficiaries established home-based businesses without loan support (2025–26).' },
      { metric: '800+', text: 'Participants engaged in community activities and awareness events (2025–26).' },
    ],
    vocationalAreasSummary: [
      'Assistant Dress Maker and Layerman.',
      'Beauty Care Assistant.',
      'Helper Electrical Technician and Helper-Wireman.',
      'Smartphone repair and maintenance assistance.',
      'Fruits and vegetable processing and preservation.',
      'Papad, pickles and masala powder making.',
      'Assistant Baking Technician.',
      'Bamboo craft, carpet weaving and hand embroidery.',
      'Fashion jewellery and handcrafted candle making.',
      'Plumbing and sanitary work.',
      'Honey Bee Farmer (small unit).',
      'Computer Operator and foundation course in healthcare.',
    ],
    courseTableTitle: 'JSS Dhalai – Course-wise Training Summary for 2025–26',
    courseTableNote:
      'Source figures: 89 batches and 1,780 trainees trained during 2025–26 across 18 vocational job roles (narrative target: 1,800).',
    courses: [
      { courseName: 'Assistant Dress Maker', batches: 14, trainees: 280, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Layerman', batches: 4, trainees: 80, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Beauty Care Assistant', batches: 14, trainees: 280, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Helper Electrical Technician', batches: 4, trainees: 80, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Helper-Wireman', batches: 1, trainees: 20, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Smartphone Repair and Maintenance Assistance', batches: 2, trainees: 40, durationDays: 330, sessionsPerBatch: 110 },
      { courseName: 'Fruits and Vegetable Processing and Preservation', batches: 6, trainees: 120, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Papad, Pickles and Masala Powder Making', batches: 2, trainees: 40, durationDays: 150, sessionsPerBatch: 50 },
      { courseName: 'Assistant Baking Technician', batches: 2, trainees: 40, durationDays: 300, sessionsPerBatch: 100 },
      { courseName: 'Assistant Artisan – Bamboo Craft', batches: 4, trainees: 80, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Assistant Carpet Weaver – Knotted', batches: 6, trainees: 120, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Assistant Hand Embroider', batches: 8, trainees: 160, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Stringing/Beading Artisan (Fashion Jewellery)', batches: 2, trainees: 40, durationDays: 360, sessionsPerBatch: 120 },
      { courseName: 'Handcrafted Candle Making', batches: 2, trainees: 40, durationDays: 360, sessionsPerBatch: 120 },
      { courseName: 'Assistant Plumbing and Sanitary Work', batches: 2, trainees: 40, durationDays: 240, sessionsPerBatch: 80 },
      { courseName: 'Honey Bee Farmer (Small Unit)', batches: 2, trainees: 40, durationDays: 210, sessionsPerBatch: 70 },
      { courseName: 'Assistant Computer Operator', batches: 12, trainees: 240, durationDays: 150, sessionsPerBatch: 120 },
      { courseName: 'Foundation Course in Healthcare', batches: 2, trainees: 40, durationDays: 240, sessionsPerBatch: 80 },
    ] as JssCourseRow[],
    totalRow: { courseName: 'Total', batches: 89, trainees: 1780, durationDays: null, sessionsPerBatch: null } as JssCourseRow,
    capacityBuilding:
      "During 2025–26, JSS Dhalai participated in and organised capacity-building workshops for resource persons and staff to strengthen training delivery and align the programme with national skill-development priorities. The centre also organised community activities and awareness events with more than 800 participants. Activities included observances and campaigns related to health, labour rights, yoga, skills, cleanliness, national integration, tribal identity, the Constitution, HIV/AIDS, language, women's empowerment and other community themes.",
    enterpriseDevelopment:
      'Alongside vocational training, JSS Dhalai supported trainees in taking steps towards income generation and enterprise development. More than 30 beneficiaries received seed funding under the PMVK Scheme. Fifty-two trained beneficiaries completed Udyam Registration to formalise their micro-enterprises. Thirty beneficiaries secured wage employment, while 80 established home-based businesses without loan support.',
    marketLinkages:
      'JSS Dhalai participated in district-level fairs during 2025–26, including the Saras Fair held from 20 to 22 January 2026 at Motor Stand Ground, Manughat, Dhalai, and the Purple Fair for Divyangjans held on 24 September 2025 at Ambassa, Dhalai. Through stalls and public engagement, trainees had opportunities to showcase products, interact with employers, explore market opportunities and learn about entrepreneurship support.',
  },
  otherProgrammes: [
    {
      id: 'tribal-skill-centre',
      title: 'Tribal Skill Centre',
      sponsor: 'VHAT Initiative',
      description:
        'VHAT promotes vocational skill development through the Tribal Skill Centre, with a focus on strengthening the capacity of trainers and improving the quality of skill-based training for tribal communities. The initiative emphasises capacity building, practical learning and the development of skills that can support sustainable livelihoods and local economic opportunities.',
    },
    {
      id: 'nabard-tdf',
      title: "Integrated Tribal Development Project under NABARD's Tribal Development Fund",
      sponsor: 'Supported by NABARD (Tribal Development Fund – TDF)',
      description:
        'Through the Integrated Tribal Development Project supported by NABARD under its Tribal Development Fund (TDF), VHAT works towards improving the socio-economic conditions of tribal communities. The initiative focuses on strengthening livelihood opportunities, promoting sustainable development and supporting income-generating activities among tribal households.',
    },
    {
      id: 'nabard-medp',
      title: 'Micro Enterprise Development Programme (MEDP) under NABARD',
      sponsor: 'Supported by NABARD (MEDP)',
      description:
        'VHAT implements Micro Enterprise Development Programme activities with support from NABARD to strengthen entrepreneurial skills and promote small-scale income-generating enterprises. The programme includes skill development, practical training and exposure visits to help participants understand enterprise opportunities, improve production skills and explore sustainable business activities. Floriculture training and exposure visits are among the activities recorded in the source document.',
    },
    {
      id: 'apf-pig-rearing',
      title: "Livelihood Promotion through Pig Rearing and Women's Empowerment",
      sponsor: 'Supported by APF · Laljuri Block',
      description:
        "With support from APF, VHAT promotes livelihood opportunities through pig rearing, with a particular focus on women's empowerment and economic independence. The initiative supports rural women and families through livestock-based livelihood activities, encouraging income generation and strengthening household economic security. Piglet distribution activities in Laljuri Block form part of this initiative.",
    },
  ],
  commitment:
    'VHAT believes that skills can open pathways to economic independence, dignity and social empowerment. Through vocational education, entrepreneurship support, market linkages and sustainable livelihood initiatives, VHAT works to build skilled, self-reliant and economically empowered communities across Tripura.',
};

export const environmentContent = {
  title: 'Environment',
  tagline: 'Protecting Biodiversity Through Community Action',
  intro:
    'VHAT recognises the close relationship between environmental sustainability, public health and community well-being. Through awareness generation and community participation, VHAT encourages people to understand local environmental challenges and take collective action to protect biodiversity and promote healthier surroundings.',
  biodiversity2024: {
    heading: 'Observation of International Day for Biological Diversity 2024',
    date: '22 May 2024',
    support: 'Tripura Biodiversity Board, Agartala',
    venue: 'Pandit Nehru Complex (near Aranya Bhavan & Nehru Park), Agartala',
    volunteers: '50 volunteers (students, local residents, environmental activists and government officials)',
    paragraphs: [
      'The Voluntary Health Association of Tripura observed the International Day for Biological Diversity on 22 May 2024 with support from the Tripura Biodiversity Board, Agartala. The programme focused on combating invasive alien species, particularly Parthenium, and raising awareness about the importance of biodiversity conservation.',
      'Fifty volunteers, including students, local residents, environmental activists and government officials, participated in the weed-removal activity and awareness campaign at Pandit Nehru Complex, Agartala. Participants were provided with gloves, masks and appropriate tools to support safe removal of Parthenium plants.',
    ],
    sections: [
      {
        title: 'Removal of invasive Parthenium plants',
        text: 'Volunteers took part in removing Parthenium plants along the area near Aranya Bhavan at Pandit Nehru Complex. The activity aimed to help restore space for native vegetation, improve the local ecosystem and reduce community exposure to the allergenic effects associated with Parthenium.',
      },
      {
        title: 'Community awareness campaign',
        text: 'A street-corner awareness meeting was organised near Nehru Park to inform members of the public about biodiversity, the risks associated with invasive species and the role of community action in environmental conservation. The session highlighted how Parthenium can spread aggressively, suppress native plants and cause health concerns such as allergies and respiratory problems.',
      },
      {
        title: 'Community participation and environmental responsibility',
        text: 'The observance combined practical environmental action with public education. By involving students, residents, activists and government representatives, the programme encouraged shared responsibility for biodiversity conservation and strengthened awareness of the importance of protecting ecosystems for future generations.',
      },
    ],
  },
};

export interface FrameworkGapSection {
  id: 'health' | 'education' | 'care-protection-children';
  title: string;
  statedObjectives: string;
  informationNeeded: string[];
  notice: string;
  publicationNote: string;
  safetyNote?: string;
}

export const informationGapSections: FrameworkGapSection[] = [
  {
    id: 'health',
    title: 'Health',
    statedObjectives:
      "VHAT's stated objectives include promoting preventive and curative health services, with priority to less privileged sections of society, and promoting health awareness through Information, Education and Communication (IEC) and technical support.",
    informationNeeded: [
      'Names of active and historical health projects',
      'Target communities and service locations',
      'Health camps and awareness activities',
      'Partner institutions and reporting periods',
      'Verified beneficiary data',
    ],
    notice:
      'Detailed programme information for this focus area is being compiled. Please check back soon or contact us for more details.',
    publicationNote:
      'This proposed page framework is based on stated organisational objectives and should not be presented as evidence of specific programme outputs until supported by verified VHAT records.',
  },
  {
    id: 'education',
    title: 'Education',
    statedObjectives:
      "VHAT's stated objectives include promoting elementary education for underprivileged children and inclusive education for children with disabilities.",
    informationNeeded: [
      'Programme names and operational scope',
      'School or community locations',
      'Children reached and learning activities',
      'Teacher capacity building and educational support',
      'Measurable outcomes with reporting periods',
    ],
    notice:
      'Detailed programme information for this focus area is being compiled. Please check back soon or contact us for more details.',
    publicationNote:
      'This proposed page framework is based on stated organisational objectives and should not be presented as evidence of specific programme outputs until supported by verified VHAT records.',
  },
  {
    id: 'care-protection-children',
    title: 'Care & Protection of Children',
    statedObjectives:
      "VHAT's stated objectives include promoting child rights, preventing child trafficking and addressing violence against children and women. The source document also describes VHAT's networking with Child Welfare Committees, law-enforcement agencies, administration, NGOs and local institutions.",
    informationNeeded: [
      'Specific project titles and operational districts',
      'Awareness and community sensitisation activities',
      'Prevention, rescue, restoration and response mechanisms',
      'Stakeholder roles across CWCs, PRIs and law enforcement',
      'Verified outcomes with reporting periods',
    ],
    notice:
      'Detailed programme information for this focus area is being compiled. Please check back soon or contact us for more details.',
    publicationNote:
      'This proposed page framework is based on stated organisational objectives and should not be presented as evidence of specific programme outputs until supported by verified VHAT records.',
    safetyNote:
      'Safeguarding notice: Sensitive case details and identifiable information about children must never be published.',
  },
];

export const newsAndEvents: NewsEventItem[] = [
  {
    id: 'om-training-feb-2026',
    date: '12 February 2026',
    title: 'Orientation and Mobility Training for Persons with Visual Impairment',
    category: 'Disability Inclusion',
    location: 'IEPVD Training Hall, Narsingarh, West Tripura',
    summary:
      'Organised by VHAT in collaboration with IEPVD. 60 visually impaired students completed theoretical and practical white-cane and safe-mobility sessions guided by a DDRC mobility instructor.',
  },
  {
    id: 'saras-fair-jan-2026',
    date: '20–22 January 2026',
    title: 'JSS Dhalai Participates in District-Level Saras Fair',
    category: 'Livelihood & Fairs',
    location: 'Motor Stand Ground, Manughat, Dhalai',
    summary:
      'Trainees from JSS Dhalai showcased handcrafted products, interacted with employers, and explored market linkages and entrepreneurship support opportunities.',
  },
  {
    id: 'amader-vaani-oct-2025',
    date: '24 October 2025',
    title: 'Awareness Programme on Amader Vaani Digital Platform',
    category: 'Disability Inclusion',
    location: 'Conference Hall of DDRC, West Tripura',
    summary:
      'Conducted with EnAble India to introduce persons with disabilities, NGOs and government representatives to digital resources for education, livelihoods and welfare schemes.',
  },
  {
    id: 'purple-fair-sep-2025',
    date: '24 September 2025',
    title: 'Purple Fair for Divyangjans Participation',
    category: 'Livelihood & Fairs',
    location: 'Ambassa, Dhalai',
    summary:
      'JSS Dhalai participated with exhibition stalls to connect Divyangjan and vocational trainees with public engagement and market opportunities.',
  },
  {
    id: 'khelo-tripura-2025',
    date: '2025',
    title: 'Niramaya Health Insurance Promotion at Khelo Tripura Para Games 2025',
    category: 'Disability Inclusion',
    location: 'Tripura',
    summary:
      'VHAT promoted the Niramaya Health Insurance Scheme during Khelo Tripura Para Games 2025 and facilitated Niramaya card distribution under SNAC Tripura.',
  },
  {
    id: 'biodiversity-day-2024',
    date: '22 May 2024',
    title: 'Observation of International Day for Biological Diversity 2024',
    category: 'Environment',
    location: 'Pandit Nehru Complex (near Aranya Bhavan & Nehru Park), Agartala',
    summary:
      'With support from Tripura Biodiversity Board, 50 volunteers carried out safe Parthenium weed removal and a street-corner biodiversity awareness campaign.',
  },
];

export const impactMilestones: MilestoneItem[] = [
  {
    id: 'milestone-1988',
    dateLabel: '12 December 1988',
    programme: 'Institutional Foundation',
    title: 'VHAT Registered Under Societies Registration Act, 1860',
    details: [
      'Initiated by committed health and science activists led by founder Professor Dr. Dilip Kumar Ray.',
      'Established as the state-level association in Tripura affiliated with the Voluntary Health Association of India (VHAI).',
    ],
    reportingPeriod: '1988',
  },
  {
    id: 'milestone-2021',
    dateLabel: '2021 & October 2021',
    programme: 'National Trust & MSDE Mandates',
    title: 'Designated SNAC Tripura & Parent Organisation of JSS Dhalai',
    details: [
      'Designated State Nodal Agency Centre (SNAC) under the National Trust, Ministry of Social Justice and Empowerment (since 2021).',
      'Appointed parent organisation for Jan Shikshan Sansthan (JSS), Dhalai under MSDE (since October 2021); 9,279 beneficiaries trained since inception.',
    ],
    reportingPeriod: '2021–2026',
  },
  {
    id: 'milestone-2023',
    dateLabel: 'October 2023',
    programme: 'Shantineer – Half Way Home',
    title: 'Residential Care & Rehabilitation Initiated at Narsingarh',
    details: [
      'Managed by VHAT with support from Social Welfare and Social Education Department, Government of Tripura.',
      'As of March 2026: 47 residents (23 males, 24 females); 17 residents reintegrated with families (14 females, 3 males); 42 residents engaged across doormat, paper-bag, and cloth-toy/woollen vocational training; 2 surgical operations supported.',
    ],
    reportingPeriod: 'October 2023 – March 2026',
  },
  {
    id: 'milestone-2024',
    dateLabel: '22 May 2024',
    programme: 'Environmental Conservation',
    title: 'International Day for Biological Diversity Observance',
    details: [
      '50 volunteers participated in invasive Parthenium removal near Aranya Bhavan and a street-corner awareness campaign near Nehru Park, Agartala, with Tripura Biodiversity Board support.',
    ],
    reportingPeriod: 'May 2024',
  },
  {
    id: 'milestone-2025-26',
    dateLabel: '2025–26',
    programme: 'SNAC, GarvSe & JSS Dhalai',
    title: 'Verified Annual Programme Outcomes',
    details: [
      'JSS Dhalai: 1,780 trainees trained across 89 batches in 18 NSQF-aligned roles; 30+ PMVK seed funding recipients; 52 Udyam Registrations; 30 wage placements; 80 home-based enterprises.',
      'SNAC Tripura: 207 Niramaya Health Insurance enrolments/renewals; 4 Legal Guardianship Certificates via LLCs in North, South & Unakoti districts.',
      'GarvSe (with EnAble India): 3 block-level EnAble Committees formed; Margdarshi programmes in Dukli, Kalyanpur & Matabari RD Blocks; 68 persons with disabilities selected for training.',
    ],
    reportingPeriod: '2025–26',
  },
  {
    id: 'milestone-feb-2026',
    dateLabel: '12 February 2026',
    programme: 'IEPVD Collaboration',
    title: 'Orientation and Mobility Training at Narsingarh',
    details: [
      '60 visually impaired students trained in white-cane usage, indoor/outdoor mobility, spatial awareness and safe navigation at IEPVD Training Hall.',
    ],
    reportingPeriod: 'February 2026',
  },
];

export const partnersAndNetworks: PartnerItem[] = [
  { name: 'Voluntary Health Association of India (VHAI)', shortName: 'VHAI · National Network', role: 'National affiliation & founding inspiration' },
  { name: 'The National Trust', shortName: 'Ministry of Social Justice & Empowerment', role: 'SNAC Tripura & Niramaya Scheme' },
  { name: 'Ministry of Skill Development and Entrepreneurship (MSDE)', shortName: 'NSQF / NCVET', role: 'Parent scheme for JSS Dhalai' },
  { name: 'Social Welfare & Social Education Department', shortName: 'Government of Tripura', role: 'Support for Shantineer Half Way Home' },
  { name: 'EnAble India', role: 'Partner for GarvSe & Amader Vaani digital inclusion' },
  { name: 'NABARD', shortName: 'TDF & MEDP', role: 'Integrated Tribal Development & Micro Enterprise programmes' },
  { name: 'APF', role: 'Livelihood promotion through pig rearing in Laljuri Block' },
  { name: 'Tripura Biodiversity Board', shortName: 'Agartala', role: 'International Day for Biological Diversity 2024' },
  { name: 'IEPVD & DDRC West Tripura', role: 'Orientation & Mobility training and Amader Vaani venue' },
  { name: 'RSETI & RUDSETI', role: 'Vocational & entrepreneurship linkages under GarvSe' },
  { name: 'RCRC, CAC, GiveIndia & ECHO India', role: 'National & wider civil society networks' },
  { name: 'Modern Psychiatric Hospital (MPH)', role: 'Medical check-ups, medication & counselling at Shantineer' },
];

export const editorialChecklist = [
  'Confirm the exact approved wording of VHAT vision and mission statements.',
  "Confirm current President's name, designation, photograph and approval of the President's Message.",
  "Confirm Professor Dr. Dilip Kumar Ray's biography, academic appointments, dates and official preferred title.",
  'Provide official registration number, PAN/80G/12A/CSR-1 details for public display on Reports & Legal Documents.',
  'Provide current Board of Governance, Core Team and staff details.',
  'Provide verified programme details for Health, Education, Care & Protection of Children, and the Tobacco Control Project.',
  'Confirm official expansions for PMVK, APF, TDF, MEDP, SNAC, LLC, RSETI and RUDSETI.',
  'Confirm Shantineer capacity (25 male / 25 female) and March 2026 occupancy (47 residents) before final public launch.',
];

export interface ReportDocumentItem {
  id: string;
  title: string;
  category: 'Legal & Registration' | 'Annual Reports' | 'Audit & Financials' | 'Publications';
  period: string;
  issuingAuthority: string;
  registrationOrRefNo: string;
  summary: string;
  documentUrl: string;
  statusLabel: string;
}

export interface DonationCampaignItem {
  id: string;
  title: string;
  focusArea: string;
  location: string;
  summary: string;
  impactHighlight: string;
  goalAmountInr: number | null;
  raisedAmountInr: number | null;
  imageUrl: string;
  isActive: boolean;
}

export interface DonationBankDetails {
  accountName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  branchName: string;
  upiId: string;
  taxExemptionNote: string;
}

export interface StoryBlogPost {
  id: string;
  title: string;
  postType: 'Success Story' | 'Field Blog';
  category: string;
  date: string;
  location: string;
  authorOrProgramme: string;
  excerpt: string;
  paragraphs: string[];
  imageUrl: string;
  verifiedMetricLabel: string;
}

export const defaultLegalAndReports: ReportDocumentItem[] = [
  {
    id: 'rep-societies-1988',
    title: 'Society Registration — Societies Registration Act, 1860',
    category: 'Legal & Registration',
    period: 'Registered 12 December 1988',
    issuingAuthority: 'Registrar of Societies, Tripura',
    registrationOrRefNo: 'To be updated in Admin CMS',
    summary:
      'Founding registration of Voluntary Health Association of Tripura (VHAT) as a state-level voluntary organisation and network of NGOs and CBOs.',
    documentUrl: '',
    statusLabel: 'Verified Registration Date (Certificate PDF pending upload)',
  },
  {
    id: 'rep-tax-compliance',
    title: 'Section 12A / 80G / CSR-1 / NGO Darpan Credentials',
    category: 'Legal & Registration',
    period: 'Current Compliance',
    issuingAuthority: 'Income Tax Department & Ministry of Corporate Affairs',
    registrationOrRefNo: 'To be updated in Admin CMS',
    summary:
      'Statutory tax-exemption and institutional grant compliance records. Official certificate numbers and downloadable PDFs can be uploaded directly via Admin CMS.',
    documentUrl: '',
    statusLabel: 'Awaiting Certificate Upload in Admin CMS',
  },
  {
    id: 'rep-jss-annual-2025-26',
    title: 'JSS Dhalai — Course-wise Training & Annual Outcome Summary (2025–26)',
    category: 'Annual Reports',
    period: '2025–26',
    issuingAuthority: 'Ministry of Skill Development and Entrepreneurship (MSDE) Scheme',
    registrationOrRefNo: '89 Batches · 1,780 Trainees (18 NSQF Job Roles)',
    summary:
      'Documents vocational delivery across 18 NSQF-aligned trades, 30+ PMVK seed-funding linkages, 52 Udyam registrations, 30 wage placements, and 80 home-based enterprises.',
    documentUrl: '',
    statusLabel: 'Verified Programme Record (Full PDF pending upload)',
  },
  {
    id: 'rep-shantineer-2026',
    title: 'Shantineer Half Way Home & SNAC Tripura Status Report',
    category: 'Annual Reports',
    period: '2025–26 & As of March 2026',
    issuingAuthority: 'Social Welfare & Social Education Dept., Govt. of Tripura & The National Trust',
    registrationOrRefNo: '47 Residents · 17 Family Reintegrations · 207 Niramaya Enrolments',
    summary:
      'Consolidates residential psychiatric rehabilitation milestones at Narsingarh, West Tripura alongside SNAC Tripura Niramaya Health Insurance and Local Level Committee outcomes.',
    documentUrl: '',
    statusLabel: 'Verified Programme Record (Full PDF pending upload)',
  },
  {
    id: 'rep-audit-statement',
    title: 'Audited Financial Statements & Utilisation Certificates',
    category: 'Audit & Financials',
    period: 'Annual Financial Cycles',
    issuingAuthority: 'Chartered Accountant Audit Records',
    registrationOrRefNo: 'To be updated in Admin CMS',
    summary:
      'Annual audited balance sheets, income and expenditure statements, and statutory financial disclosures will appear here as PDFs are uploaded through the Admin CMS.',
    documentUrl: '',
    statusLabel: 'Upload Audited PDF in Admin CMS',
  },
  {
    id: 'rep-loka-swasthya-sambad',
    title: 'Loka Swasthya Sambad — Institutional Health Publication Archive',
    category: 'Publications',
    period: 'Over 20 Years of Publication',
    issuingAuthority: 'Voluntary Health Association of Tripura (Chief Editor: Prof. Dr. Dilip Kumar Ray)',
    registrationOrRefNo: 'Archival Journal Series',
    summary:
      "VHAT's flagship public health and community awareness publication edited for over twenty years by founder Professor Dr. Dilip Kumar Ray. Archival issues are being digitised for upload.",
    documentUrl: '',
    statusLabel: 'Digitisation in Progress (Upload PDFs in Admin CMS)',
  },
];

export const defaultDonationBank: DonationBankDetails = {
  accountName: 'Voluntary Health Association of Tripura (VHAT)',
  bankName: 'Update Bank Name in Admin CMS',
  accountNumber: 'Update Account Number in Admin CMS',
  ifscCode: 'Update IFSC Code in Admin CMS',
  branchName: 'Agartala, West Tripura',
  upiId: 'Update Official UPI ID in Admin CMS',
  taxExemptionNote:
    'Please update 80G / 12A registration details in Admin CMS before displaying tax-deduction claims publicly. Contact VHAT Agartala for official acknowledgement receipts.',
};

export const defaultDonationCampaigns: DonationCampaignItem[] = [
  {
    id: 'camp-shantineer',
    title: 'Support Rehabilitation & Vocational Care at Shantineer Half Way Home',
    focusArea: 'Welfare of Divyangjans',
    location: 'Narsingarh, West Tripura',
    summary:
      'Support safe shelter, daily nutrition, psychiatric medical care with MPH doctors, and vocational skill workshops (doormat, paper-bag, cloth-toy and woollen crafts) for residents on their journey toward family reintegration.',
    impactHighlight: '47 residents in care & 17 family reintegrations (as of March 2026)',
    goalAmountInr: null,
    raisedAmountInr: null,
    imageUrl: '',
    isActive: true,
  },
  {
    id: 'camp-skill-livelihood',
    title: 'Rural Youth & Women Vocational Skill Empowerment (JSS Dhalai & Tribal Skills)',
    focusArea: 'Livelihood & Skill Development',
    location: 'Dhalai & Tripura Districts',
    summary:
      'Strengthen community-level vocational training, starter toolkits, Udyam micro-enterprise formalisation, and market-fair participation for women, tribal youth, and marginalised households.',
    impactHighlight: '9,279 beneficiaries trained since Oct 2021 · 1,780 trained in 2025–26',
    goalAmountInr: null,
    raisedAmountInr: null,
    imageUrl: '',
    isActive: true,
  },
  {
    id: 'camp-divyangjan-mobility',
    title: 'Inclusive Aids, Mobility Training & Niramaya Facilitation for Divyangjans',
    focusArea: 'Welfare of Divyangjans',
    location: 'Across Tripura Districts',
    summary:
      'Help expand Orientation & Mobility workshops for visually impaired learners, Niramaya health insurance enrolment outreach under SNAC Tripura, and inclusive GarvSe livelihood linkages.',
    impactHighlight: '207 Niramaya enrolments (2025–26) & 60 students trained (Feb 2026)',
    goalAmountInr: null,
    raisedAmountInr: null,
    imageUrl: '',
    isActive: true,
  },
  {
    id: 'camp-biodiversity-health',
    title: 'Community Health Awareness & Biodiversity Conservation Drives',
    focusArea: 'Environment & Community Health',
    location: 'Agartala & Rural Blocks, Tripura',
    summary:
      'Support grassroots preventive health IEC camps, environmental cleanliness, invasive-species removal drives, and youth volunteer mobilisation across Tripura.',
    impactHighlight: '50 community volunteers engaged on Biodiversity Day 2024',
    goalAmountInr: null,
    raisedAmountInr: null,
    imageUrl: '',
    isActive: true,
  },
];

export const defaultStoriesAndBlogs: StoryBlogPost[] = [
  {
    id: 'story-shantineer-reintegration',
    title: '17 Residents Reintegrated With Their Families Through Shantineer Half Way Home',
    postType: 'Success Story',
    category: 'Welfare of Divyangjans',
    date: 'As of March 2026',
    location: 'Narsingarh, West Tripura',
    authorOrProgramme: 'Shantineer – Half Way Home (Govt. of Tripura Supported)',
    excerpt:
      'Since October 2023, VHAT’s residential rehabilitation centre at Narsingarh has combined psychiatric care, daily vocational activities, and community home visits to reunite 17 residents with their families.',
    paragraphs: [
      'Managed by VHAT since October 2023 with support from the Social Welfare and Social Education Department, Government of Tripura, Shantineer – Half Way Home serves people living with mental illness, including schizophrenia, who have recovered enough to leave hospital care but lack safe family support.',
      'Alongside safe accommodation, nutritious meals, nursing support, and regular check-ups with doctors from Modern Psychiatric Hospital (MPH), residents engage in vocational skill-building including doormat making (16 residents), paper-bag making (14 residents), and cloth-toy and woollen-product making (12 residents), as well as kitchen gardening.',
      'As of March 2026, Shantineer records 47 residents receiving care (23 males and 24 females) and has successfully reintegrated 17 residents (14 females and 3 males) with their families through home visits and coordination with village leaders and Panchayat members.',
    ],
    imageUrl: '',
    verifiedMetricLabel: '17 Family Reintegrations · 47 Residents in Care (March 2026)',
  },
  {
    id: 'story-jss-dhalai-enterprises',
    title: 'From Vocational Classrooms to 80 Home-Based Enterprises in Dhalai District',
    postType: 'Success Story',
    category: 'Livelihood & Skill Development',
    date: '2025–26',
    location: 'Dhalai District, Tripura',
    authorOrProgramme: 'Jan Shikshan Sansthan (JSS), Dhalai · MSDE',
    excerpt:
      'Over 9,279 beneficiaries have trained at JSS Dhalai since October 2021, with 52 trainees completing Udyam Registration and 80 launching home-based enterprises during 2025–26.',
    paragraphs: [
      'As the parent organisation of Jan Shikshan Sansthan (JSS), Dhalai since October 2021, VHAT delivers NSQF-aligned, NCVET-certified non-formal vocational education tailored for youth and women aged 15–45 across Dhalai district.',
      'During 2025–26 alone, 1,780 beneficiaries completed training across 89 batches covering 18 job roles—from Assistant Dress Maker, Beauty Care Assistant, and Computer Operator to bamboo craft, carpet weaving, food processing, and healthcare foundation.',
      'Beyond the classroom, market linkage support at the Saras Fair (Manughat) and Purple Fair (Ambassa) helped 30+ beneficiaries access PMVK seed funding, 52 secure Udyam Registration, 30 find wage employment, and 80 start home-based enterprises without loan debt.',
    ],
    imageUrl: '',
    verifiedMetricLabel: '9,279 Trained Since 2021 · 1,780 Trained in 2025–26',
  },
  {
    id: 'story-om-narsingarh-2026',
    title: '60 Visually Impaired Students Build Safe Independence in Orientation & Mobility Training',
    postType: 'Success Story',
    category: 'Disability Inclusion',
    date: '12 February 2026',
    location: 'IEPVD Training Hall, Narsingarh, West Tripura',
    authorOrProgramme: 'VHAT & IEPVD Collaboration',
    excerpt:
      'Sixty visually impaired learners practised white-cane navigation, road crossing, sensory orientation, and human-guide techniques with DDRC West Tripura specialists.',
    paragraphs: [
      'On 12 February 2026, VHAT collaborated with the Institute for Empowerment of Persons with Visual Disabilities (IEPVD) to conduct a dedicated Orientation and Mobility Training Programme at Narsingarh, West Tripura.',
      'Guided by a mobility instructor from the District Disability Rehabilitation Centre (DDRC), West Tripura, theoretical sessions focused on spatial awareness, sensory development, use of residual vision, and safety techniques.',
      'Practical hands-on training enabled all 60 participating students to build confidence in white-cane usage, indoor and outdoor navigation, staircase negotiation, obstacle detection, and independent road crossing.',
    ],
    imageUrl: '',
    verifiedMetricLabel: '60 Visually Impaired Students Trained · 12 Feb 2026',
  },
  {
    id: 'blog-prof-dk-ray-legacy',
    title: 'Remembering Professor Dr. Dilip Kumar Ray & Two Decades of Loka Swasthya Sambad',
    postType: 'Field Blog',
    category: 'Institutional Legacy',
    date: '1988–Present',
    location: 'Agartala, Tripura',
    authorOrProgramme: 'VHAT Editorial Archive',
    excerpt:
      'Tracing how a kala-azar researcher, educator, and public health pioneer initiated VHAT in December 1988 and edited Loka Swasthya Sambad for over twenty years.',
    paragraphs: [
      'When committed health and science activists came together in Tripura in December 1988 to form VHAT, Professor Dr. Dilip Kumar Ray stood at the centre as founder and guiding inspiration.',
      'Having earned his Ph.D. in 1973 on biochemical aspects of Leishmania donovani—the organism causing kala-azar—Dr. Ray bridged rigorous scientific ecology with grassroots preventive health, sanitation, and community education across West Bengal, Tripura, and Bangladesh.',
      'For more than twenty years, he served as Chief Editor of VHAT’s publication Loka Swasthya Sambad while serving on the National Governing Board of VHAI. His commitment to research-grounded civil society action continues to anchor VHAT’s work.',
    ],
    imageUrl: '',
    verifiedMetricLabel: 'Founded December 1988 · 20+ Years of Loka Swasthya Sambad',
  },
  {
    id: 'blog-biodiversity-parthenium',
    title: 'Community Action Against Invasive Parthenium on International Biodiversity Day',
    postType: 'Field Blog',
    category: 'Environment & Public Health',
    date: '22 May 2024',
    location: 'Pandit Nehru Complex, Agartala',
    authorOrProgramme: 'VHAT & Tripura Biodiversity Board',
    excerpt:
      'Why removing invasive Parthenium near Aranya Bhavan and Nehru Park protects both native Tripura flora and community respiratory health.',
    paragraphs: [
      'Environmental health and human health are closely linked. On 22 May 2024, VHAT observed the International Day for Biological Diversity with support from the Tripura Biodiversity Board, Agartala.',
      'Fifty volunteers—including students, local residents, environmental activists, and government officials—equipped with gloves, masks, and safe removal tools cleared invasive Parthenium plants near Aranya Bhavan at Pandit Nehru Complex.',
      'Alongside physical clearing, a street-corner awareness session near Nehru Park educated citizens on how aggressive alien weeds suppress native vegetation and trigger allergies and respiratory distress.',
    ],
    imageUrl: '',
    verifiedMetricLabel: '50 Volunteers Mobilised · 22 May 2024',
  },
];

export interface TeamMemberProfile {
  id: string;
  name: string;
  designation: string;
  unitOrCommittee: string;
  bio: string;
  photoUrl: string;
  isPublished: boolean;
}

export const defaultExecutiveCommitteeMembers: TeamMemberProfile[] = [
  {
    id: 'exec-president',
    name: '',
    designation: 'President, Executive Committee',
    unitOrCommittee: 'Executive Committee · Agartala, Tripura',
    bio: "Presides over the Executive Committee and guides VHAT's statewide governance, civil society networking, and institutional mission.",
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'exec-vice-president',
    name: 'Md Mokbul Ali',
    designation: 'Vice President, Executive Committee',
    unitOrCommittee: 'Executive Committee · Kailashahar, Unakoti District, Tripura',
    bio: 'Serves as Vice President of the Executive Committee, supporting institutional governance, community health initiatives, and civil society coordination across Tripura.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'exec-secretary',
    name: '',
    designation: 'General Secretary, Executive Committee',
    unitOrCommittee: 'Executive Committee · Agartala, Tripura',
    bio: 'Leads institutional governance, board coordination, statutory compliance under the Societies Registration Act, 1860, and official partnerships.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'exec-treasurer',
    name: '',
    designation: 'Treasurer, Executive Committee',
    unitOrCommittee: 'Financial Governance · Agartala, Tripura',
    bio: 'Oversees financial stewardship, audited accounts, grant utilisation review, and transparent resource governance.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'exec-member-1',
    name: '',
    designation: 'Executive Committee Member',
    unitOrCommittee: 'Governance & Advisory Representation',
    bio: 'Contributes policy guidance, member NGO/CBO representation, and safeguarding oversight across VHAT focus areas.',
    photoUrl: '',
    isPublished: true,
  },
];

export const defaultCoreTeamMembers: TeamMemberProfile[] = [
  {
    id: 'core-coordinator',
    name: '',
    designation: 'State Programme & Network Coordinator',
    unitOrCommittee: 'VHAT Head Office · Circuit House Area, Agartala',
    bio: 'Coordinates state-level NGO/CBO network support, stakeholder liaison, and multi-programme supervision across Tripura.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'core-jss-dhalai',
    name: '',
    designation: 'Director / Programme Lead — JSS Dhalai',
    unitOrCommittee: 'Jan Shikshan Sansthan (JSS), Dhalai',
    bio: 'Manages NSQF-aligned vocational training across 18 job roles, trainer capacity building, and micro-enterprise market linkages.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'core-divyangjan',
    name: '',
    designation: 'Programme Lead — Divyangjan Welfare & Shantineer',
    unitOrCommittee: 'SNAC Tripura · GarvSe · Shantineer Half Way Home',
    bio: 'Leads disability inclusion outreach, Niramaya Health Insurance facilitation, and residential care & family reintegration at Narsingarh.',
    photoUrl: '',
    isPublished: true,
  },
  {
    id: 'core-finance-admin',
    name: '',
    designation: 'Finance, Compliance & Administration Officer',
    unitOrCommittee: 'Accounts & Office Administration · Agartala',
    bio: 'Handles institutional accounting, audit documentation, statutory reporting, and daily administrative operations.',
    photoUrl: '',
    isPublished: true,
  },
];


