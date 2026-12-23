export interface SiteBackupSettings {
  organizationName: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  registrationAct: string;
  registrationDate: string;
  organizationType: string;
  affiliation: string;
  website: string;
  logo: {
    type: 'svg-placeholder';
    altText: string;
    caption: string;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
    secondaryEmail: string;
    isPlaceholder: boolean;
  };
  editorialStatus: {
    isDraftForReview: boolean;
    notice: string;
  };
}

export const siteSettings: SiteBackupSettings = {
  organizationName: 'Voluntary Health Association of Tripura (VHAT)',
  shortName: 'VHAT',
  tagline: 'Building a Healthier, Equitable and Empowered Society',
  establishedYear: 1988,
  registrationAct: 'Societies Registration Act, 1860',
  registrationDate: '12 December 1988',
  organizationType: 'State-level voluntary organisation / network of NGOs and CBOs',
  affiliation: 'Voluntary Health Association of India (VHAI)',
  website: 'www.vhatripura.org',
  logo: {
    type: 'svg-placeholder',
    altText: 'Voluntary Health Association of Tripura (VHAT) emblem placeholder',
    caption: 'VHAT Official Emblem (Placeholder)',
  },
  contact: {
    address: 'Circuit House Area, Po- Kunjaban, Agartala, West Tripura, Pin- 799006',
    phone: '0381- 7964213 / 9436129317 / 9862396494',
    email: 'vhatripura@gmail.com',
    secondaryEmail: 'vha_tripura@rediffmail.com',
    isPlaceholder: false,
  },
  editorialStatus: {
    isDraftForReview: true,
    notice:
      'Editorial note: Content is based on the supplied VHAT source document. Programme facts, dates and figures are retained as verified; sections awaiting additional VHAT records are clearly marked.',
  },
};
