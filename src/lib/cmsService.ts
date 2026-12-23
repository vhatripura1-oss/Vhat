import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DonationBankDetails,
  DonationCampaignItem,
  FocusAreaCard,
  FocusAreaSlug,
  ImpactHighlight,
  NewsEventItem,
  PartnerItem,
  ReportDocumentItem,
  StoryBlogPost,
  TeamMemberProfile,
  defaultCoreTeamMembers,
  defaultDonationBank,
  defaultDonationCampaigns,
  defaultExecutiveCommitteeMembers,
  defaultLegalAndReports,
  defaultStoriesAndBlogs,
  focusAreaCards,
  heroContent,
  impactHighlights,
  inspirationContent,
  newsAndEvents,
  partnersAndNetworks,
  presidentsMessage,
} from '../data/content';
import { siteSettings } from '../data/siteSettings';
import { OperationType, db, handleFirestoreError } from './firebase';

export interface CmsSettings {
  orgName: string;
  shortName: string;
  tagline: string;
  logoUrl: string;
  contactEmail: string;
  secondaryEmail: string;
  contactPhone: string;
  registeredAddress: string;
  registrationText: string;
  affiliation: string;
  website: string;
  facebookUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  donationBank?: DonationBankDetails;
  legalAndReports?: ReportDocumentItem[];
  donationCampaigns?: DonationCampaignItem[];
  storiesAndBlogs?: StoryBlogPost[];
  executiveCommitteeMembers?: TeamMemberProfile[];
  coreTeamMembers?: TeamMemberProfile[];
}

export interface CmsHero {
  kicker: string;
  heading: string;
  supportingStatement: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  imageUrl: string;
  imageCaption: string;
}

export interface CmsPresident {
  title: string;
  authorTitle: string;
  organization: string;
  previewQuote: string;
  paragraphs: string[];
  imageUrl: string;
  editorialCheckNote: string;
}

export interface CmsFounder {
  sectionTitle: string;
  name: string;
  imageCaption: string;
  imageUrl: string;
  paragraphs: string[];
}

export interface CmsFocusArea extends FocusAreaCard {
  coverImage?: string;
}

export interface CmsNewsEvent extends NewsEventItem {
  imageUrl?: string;
}

export interface CmsPartner extends PartnerItem {
  logoUrl?: string;
}

export interface CmsWebsiteContent {
  contentId: string;
  settings: CmsSettings;
  hero: CmsHero;
  president: CmsPresident;
  founder: CmsFounder;
  focusAreas: CmsFocusArea[];
  impactMetrics: ImpactHighlight[];
  newsEvents: CmsNewsEvent[];
  partners: CmsPartner[];
  legalAndReports: ReportDocumentItem[];
  donationBank: DonationBankDetails;
  donationCampaigns: DonationCampaignItem[];
  storiesAndBlogs: StoryBlogPost[];
  executiveCommitteeMembers: TeamMemberProfile[];
  coreTeamMembers: TeamMemberProfile[];
}

export interface MediaAsset {
  id: string;
  title: string;
  altText: string;
  caption?: string;
  sectionSlot: string;
  imageUrl: string;
  isPublished: boolean;
  uploadedByUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  organization?: string;
  areaOfInterest: string;
  message: string;
  status: 'new' | 'reviewed' | 'archived';
  adminNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const SECTION_SLOT_OPTIONS: { value: string; label: string }[] = [
  { value: 'site-logo', label: 'Site Logo (Header & Footer)' },
  { value: 'hero-banner', label: 'Homepage Hero Photo (16:9 Right Frame)' },
  { value: 'about-primary-photo', label: 'Homepage About Section — Main Portrait Photo (4:5)' },
  { value: 'about-secondary-photo', label: 'Homepage About Section — Floating Photo (4:3)' },
  { value: 'involved-photo-1', label: 'Homepage Get Involved Collage — Top Left Photo (4:3)' },
  { value: 'involved-photo-2', label: 'Homepage Get Involved Collage — Main Vertical Photo (4:5)' },
  { value: 'involved-photo-3', label: 'Homepage Get Involved Collage — Bottom Right Photo (16:9)' },
  { value: 'cta-banner-photo', label: 'Homepage Bottom CTA Banner Photo' },
  { value: 'president-photo', label: "President's Portrait Photo (4:5)" },
  { value: 'founder-photo', label: 'Founder Portrait — Prof. Dr. Dilip Kumar Ray (4:5)' },
  { value: 'impact-hero-photo', label: 'Impact Page — Hero Showcase Photo (16:9)' },
  { value: 'impact-jss-photo', label: 'Impact Page — JSS Dhalai Programme Photo (16:10)' },
  { value: 'impact-divyangjan-photo', label: 'Impact Page — Shantineer & SNAC Photo (16:10)' },
  { value: 'impact-gallery-1', label: 'Impact Page — Milestone Field Photo 1 (4:3)' },
  { value: 'impact-gallery-2', label: 'Impact Page — Milestone Field Photo 2 (4:3)' },
  { value: 'impact-gallery-3', label: 'Impact Page — Milestone Field Photo 3 (4:3)' },
  { value: 'focus-banner-photo', label: 'Focus Areas Page — Overview Banner Photo (16:9)' },
  { value: 'focus:networking-advocacy', label: 'Focus Area: Networking & Advocacy — Main Photo (16:10)' },
  { value: 'focus-extra:networking-advocacy', label: 'Focus Area: Networking & Advocacy — Secondary Photo (4:3)' },
  { value: 'focus:welfare-of-divyangjans', label: 'Focus Area: Welfare of Divyangjans — Main Photo (16:10)' },
  { value: 'focus-extra:welfare-of-divyangjans', label: 'Focus Area: Welfare of Divyangjans — Secondary Photo (4:3)' },
  { value: 'focus:livelihood-skill-development', label: 'Focus Area: Livelihood & Skills — Main Photo (16:10)' },
  { value: 'focus-extra:livelihood-skill-development', label: 'Focus Area: Livelihood & Skills — Secondary Photo (4:3)' },
  { value: 'focus:environment', label: 'Focus Area: Environment — Main Photo (16:10)' },
  { value: 'focus-extra:environment', label: 'Focus Area: Environment — Secondary Photo (4:3)' },
  { value: 'focus:health', label: 'Focus Area: Health — Main Photo (16:10)' },
  { value: 'focus:education', label: 'Focus Area: Education — Main Photo (16:10)' },
  { value: 'focus:care-protection-children', label: 'Focus Area: Care & Protection of Children — Main Photo (16:10)' },
  { value: 'reports-banner-photo', label: 'Reports & Legal Page — Header Photo (16:9)' },
  { value: 'donate-banner-photo', label: 'Donate & Campaigns Page — Header Photo (16:9)' },
  { value: 'donate-qr-photo', label: 'Donate Page — Official UPI QR Code Image (1:1)' },
  { value: 'stories-banner-photo', label: 'Stories & Blog Page — Header Photo (16:9)' },
  ...Array.from({ length: 12 }, (_, i) => ({
    value: `exec-committee-${i + 1}`,
    label: `Executive Committee Member ${i + 1} — Portrait (4:5)`,
  })),
  ...Array.from({ length: 12 }, (_, i) => ({
    value: `core-team-${i + 1}`,
    label: `Core Team Member ${i + 1} — Portrait (4:5)`,
  })),
  { value: 'gallery', label: 'Field Action Gallery (Homepage & Programme Photos)' },
];

export const DEFAULT_CMS_CONTENT: CmsWebsiteContent = {
  contentId: 'main',
  settings: {
    orgName: siteSettings.organizationName,
    shortName: siteSettings.shortName,
    tagline: siteSettings.tagline,
    logoUrl: '',
    contactEmail: siteSettings.contact.email,
    secondaryEmail: siteSettings.contact.secondaryEmail,
    contactPhone: siteSettings.contact.phone,
    registeredAddress: siteSettings.contact.address,
    registrationText: `${siteSettings.registrationAct}, registered ${siteSettings.registrationDate}`,
    affiliation: siteSettings.affiliation,
    website: siteSettings.website,
    facebookUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
    youtubeUrl: '',
  },
  hero: {
    kicker: heroContent.kicker,
    heading: heroContent.headline,
    supportingStatement: heroContent.supportingStatement,
    primaryCtaText: heroContent.primaryCta,
    secondaryCtaText: heroContent.secondaryCta,
    imageUrl: '',
    imageCaption:
      'Institutional visual plate — Connecting communities, civil society organisations, and public services in Tripura.',
  },
  president: {
    title: presidentsMessage.title,
    authorTitle: presidentsMessage.authorTitle,
    organization: presidentsMessage.organization,
    previewQuote: presidentsMessage.previewQuote,
    paragraphs: presidentsMessage.paragraphs,
    imageUrl: '',
    editorialCheckNote: presidentsMessage.editorialCheckNote,
  },
  founder: {
    sectionTitle: inspirationContent.sectionTitle,
    name: 'Professor Dr. Dilip Kumar Ray',
    imageCaption: inspirationContent.imageCaption,
    imageUrl: '',
    paragraphs: inspirationContent.paragraphs,
  },
  focusAreas: focusAreaCards.map((c) => ({ ...c, coverImage: '' })),
  impactMetrics: impactHighlights,
  newsEvents: newsAndEvents.map((n) => ({ ...n, imageUrl: '' })),
  partners: partnersAndNetworks.map((p) => ({ ...p, logoUrl: '' })),
  legalAndReports: defaultLegalAndReports,
  donationBank: defaultDonationBank,
  donationCampaigns: defaultDonationCampaigns,
  storiesAndBlogs: defaultStoriesAndBlogs,
  executiveCommitteeMembers: defaultExecutiveCommitteeMembers,
  coreTeamMembers: defaultCoreTeamMembers,
};

export function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function compressImageFileToDataUrl(
  file: File,
  maxWidth = 1100,
  quality = 0.76
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const attemptEncode = (w: number, q: number): string => {
          const scale = img.width > w ? w / img.width : 1;
          const targetW = Math.max(1, Math.round(img.width * scale));
          const targetH = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Canvas context unavailable for image processing.');
          }
          ctx.drawImage(img, 0, 0, targetW, targetH);
          return canvas.toDataURL('image/jpeg', q);
        };

        try {
          let dataUrl = attemptEncode(maxWidth, quality);
          if (dataUrl.length > 380000) {
            dataUrl = attemptEncode(Math.min(maxWidth, 820), 0.62);
          }
          if (dataUrl.length > 380000) {
            dataUrl = attemptEncode(Math.min(maxWidth, 640), 0.54);
          }
          if (dataUrl.length > 430000) {
            dataUrl = attemptEncode(480, 0.48);
          }
          if (dataUrl.length > 440000) {
            reject(new Error('Image is too large after compression. Please choose a smaller photo or paste an image URL.'));
            return;
          }
          resolve(dataUrl);
        } catch (err) {
          reject(err instanceof Error ? err : new Error('Failed to process selected image.'));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function compressLogoFileToDataUrl(
  file: File,
  maxSize = 512
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected logo file.'));
    reader.onload = () => {
      const raw = String(reader.result || '');
      if (file.type === 'image/svg+xml' && raw.length <= 350000) {
        resolve(raw);
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid logo image.'));
      img.onload = () => {
        const largestSide = Math.max(img.width, img.height);
        const scale = largestSide > maxSize ? maxSize / largestSide : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable for logo processing.'));
          return;
        }
        ctx.clearRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        let dataUrl = canvas.toDataURL('image/png');
        if (dataUrl.length > 380000) {
          dataUrl = canvas.toDataURL('image/webp', 0.85);
        }
        if (dataUrl.length > 420000) {
          reject(new Error('Logo file is too large. Please choose a smaller PNG/WebP/SVG file or paste a logo URL.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

const stripDelhiReference = (text: string): string =>
  text
    .replace(/,\s*New\s*Delhi/gi, '')
    .replace(/\bNew\s*Delhi\b/gi, 'National Network')
    .trim();

const LEGACY_TEAM_PLACEHOLDER_NAME = 'Name to be updated in Admin CMS';

export function cleanTeamMemberDisplayName(name: string | undefined, fallbackDesignation = ''): string {
  const trimmed = (name || '').trim();
  if (!trimmed || trimmed.toLowerCase() === LEGACY_TEAM_PLACEHOLDER_NAME.toLowerCase()) {
    return fallbackDesignation.trim();
  }
  return trimmed;
}

function sanitizeTeamMemberList(members: TeamMemberProfile[]): TeamMemberProfile[] {
  return members.map((m) => {
    const trimmedName = (m.name || '').trim();
    const cleanedName =
      trimmedName.toLowerCase() === LEGACY_TEAM_PLACEHOLDER_NAME.toLowerCase() ? '' : trimmedName;
    return {
      id: m.id || generateSafeId('member'),
      name: cleanedName,
      designation: m.designation || '',
      unitOrCommittee: m.unitOrCommittee || '',
      bio: m.bio || '',
      photoUrl: m.photoUrl || '',
      isPublished: m.isPublished !== false,
    };
  });
}

export async function fetchWebsiteContent(): Promise<CmsWebsiteContent> {
  try {
    const snap = await getDoc(doc(db, 'content', 'main'));
    if (!snap.exists()) {
      return DEFAULT_CMS_CONTENT;
    }
    const data = snap.data() as Partial<CmsWebsiteContent> & {
      settings?: Partial<CmsSettings>;
    };
    const rawSettings = { ...DEFAULT_CMS_CONTENT.settings, ...(data.settings || {}) };

    // Automatically upgrade legacy placeholder strings and strip any cached New Delhi references
    if (!rawSettings.registeredAddress || rawSettings.registeredAddress.startsWith('[')) {
      rawSettings.registeredAddress = DEFAULT_CMS_CONTENT.settings.registeredAddress;
    }
    if (!rawSettings.contactPhone || rawSettings.contactPhone.startsWith('[')) {
      rawSettings.contactPhone = DEFAULT_CMS_CONTENT.settings.contactPhone;
    }
    if (!rawSettings.contactEmail || rawSettings.contactEmail.startsWith('[')) {
      rawSettings.contactEmail = DEFAULT_CMS_CONTENT.settings.contactEmail;
    }
    if (!rawSettings.secondaryEmail) {
      rawSettings.secondaryEmail = DEFAULT_CMS_CONTENT.settings.secondaryEmail;
    }
    rawSettings.affiliation = stripDelhiReference(rawSettings.affiliation);

    const rawHero = { ...DEFAULT_CMS_CONTENT.hero, ...(data.hero || {}) };
    rawHero.kicker = stripDelhiReference(rawHero.kicker);
    if (
      /Voluntary Health Association of India \(VHAI\)/i.test(rawHero.kicker) ||
      !rawHero.kicker.trim()
    ) {
      rawHero.kicker = DEFAULT_CMS_CONTENT.hero.kicker;
    }

    const rawPartners =
      Array.isArray(data.partners) && data.partners.length > 0
        ? (data.partners as CmsPartner[]).map((p) => {
            const nextPartner: CmsPartner = {
              name: p.name || '',
              role: p.role || '',
              logoUrl: p.logoUrl || '',
            };
            if (p.shortName) {
              nextPartner.shortName = stripDelhiReference(p.shortName);
            }
            return nextPartner;
          })
        : DEFAULT_CMS_CONTENT.partners;

    const legalAndReports =
      Array.isArray(rawSettings.legalAndReports) && rawSettings.legalAndReports.length > 0
        ? rawSettings.legalAndReports
        : DEFAULT_CMS_CONTENT.legalAndReports;

    const donationCampaigns =
      Array.isArray(rawSettings.donationCampaigns) && rawSettings.donationCampaigns.length > 0
        ? rawSettings.donationCampaigns
        : DEFAULT_CMS_CONTENT.donationCampaigns;

    const storiesAndBlogs =
      Array.isArray(rawSettings.storiesAndBlogs) && rawSettings.storiesAndBlogs.length > 0
        ? rawSettings.storiesAndBlogs
        : DEFAULT_CMS_CONTENT.storiesAndBlogs;

    const executiveCommitteeMembers =
      Array.isArray(rawSettings.executiveCommitteeMembers) &&
      rawSettings.executiveCommitteeMembers.length > 0
        ? sanitizeTeamMemberList(rawSettings.executiveCommitteeMembers)
        : DEFAULT_CMS_CONTENT.executiveCommitteeMembers;

    const coreTeamMembers =
      Array.isArray(rawSettings.coreTeamMembers) && rawSettings.coreTeamMembers.length > 0
        ? sanitizeTeamMemberList(rawSettings.coreTeamMembers)
        : DEFAULT_CMS_CONTENT.coreTeamMembers;

    const donationBank: DonationBankDetails = {
      ...DEFAULT_CMS_CONTENT.donationBank,
      ...(rawSettings.donationBank || {}),
    };

    const cleanSettings: CmsSettings = {
      orgName: rawSettings.orgName,
      shortName: rawSettings.shortName,
      tagline: rawSettings.tagline,
      logoUrl: rawSettings.logoUrl,
      contactEmail: rawSettings.contactEmail,
      secondaryEmail: rawSettings.secondaryEmail,
      contactPhone: rawSettings.contactPhone,
      registeredAddress: rawSettings.registeredAddress,
      registrationText: rawSettings.registrationText,
      affiliation: rawSettings.affiliation,
      website: rawSettings.website,
      facebookUrl: rawSettings.facebookUrl,
      linkedinUrl: rawSettings.linkedinUrl,
      instagramUrl: rawSettings.instagramUrl,
      youtubeUrl: rawSettings.youtubeUrl,
    };

    return {
      contentId: 'main',
      settings: cleanSettings,
      hero: rawHero,
      president: { ...DEFAULT_CMS_CONTENT.president, ...(data.president || {}) },
      founder: { ...DEFAULT_CMS_CONTENT.founder, ...(data.founder || {}) },
      focusAreas:
        Array.isArray(data.focusAreas) && data.focusAreas.length > 0
          ? (data.focusAreas as CmsFocusArea[])
          : DEFAULT_CMS_CONTENT.focusAreas,
      impactMetrics:
        Array.isArray(data.impactMetrics) && data.impactMetrics.length > 0
          ? (data.impactMetrics as ImpactHighlight[])
          : DEFAULT_CMS_CONTENT.impactMetrics,
      newsEvents:
        Array.isArray(data.newsEvents) && data.newsEvents.length > 0
          ? (data.newsEvents as CmsNewsEvent[])
          : DEFAULT_CMS_CONTENT.newsEvents,
      partners: rawPartners,
      legalAndReports,
      donationBank,
      donationCampaigns,
      storiesAndBlogs,
      executiveCommitteeMembers,
      coreTeamMembers,
    };
  } catch (error) {
    console.warn('Using bundled VHAT fallback content because Firestore read failed:', error);
    return DEFAULT_CMS_CONTENT;
  }
}

function stripUndefinedForFirestore<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedForFirestore(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
      const cleaned: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
        if (val !== undefined) {
          cleaned[key] = stripUndefinedForFirestore(val);
        }
      }
      return cleaned as T;
    }
  }
  return value;
}

export async function saveWebsiteContent(
  payload: CmsWebsiteContent,
  uid: string
): Promise<void> {
  const path = 'content/main';
  try {
    // Store extended CMS structures inside settings map to comply strictly with deployed firestore.rules
    const sanitized = stripUndefinedForFirestore({
      contentId: 'main',
      settings: {
        ...payload.settings,
        donationBank: payload.donationBank,
        legalAndReports: payload.legalAndReports.slice(0, 60),
        donationCampaigns: payload.donationCampaigns.slice(0, 30),
        storiesAndBlogs: payload.storiesAndBlogs.slice(0, 60),
        executiveCommitteeMembers: payload.executiveCommitteeMembers.slice(0, 40),
        coreTeamMembers: payload.coreTeamMembers.slice(0, 40),
      },
      hero: payload.hero,
      president: payload.president,
      founder: payload.founder,
      focusAreas: payload.focusAreas.slice(0, 20),
      impactMetrics: payload.impactMetrics.slice(0, 30),
      newsEvents: payload.newsEvents.slice(0, 100),
      partners: payload.partners.slice(0, 50),
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    const serializedSize = JSON.stringify({
      ...sanitized,
      updatedAt: null,
    }).length;
    if (serializedSize > 950000) {
      throw new Error(
        'Website content size exceeded Firestore 1 MB limit because of embedded images. Please upload member and gallery photos directly (they are stored separately in the Media Library) or remove oversized inline images.'
      );
    }
    await setDoc(doc(db, 'content', 'main'), sanitized);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('Website content size exceeded Firestore 1 MB limit')
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function getMediaTimestampMs(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'object' && value !== null) {
    const ts = value as { toMillis?: () => number; seconds?: number };
    if (typeof ts.toMillis === 'function') return ts.toMillis();
    if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  }
  if (typeof value === 'number') return value;
  return 0;
}

export async function fetchPublishedMedia(): Promise<MediaAsset[]> {
  const path = 'media';
  try {
    const q = query(
      collection(db, path),
      where('isPublished', '==', true),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as MediaAsset)
      .sort((a, b) => getMediaTimestampMs(b.updatedAt) - getMediaTimestampMs(a.updatedAt));
  } catch (error) {
    console.warn('Could not load published media assets:', error);
    return [];
  }
}

export async function fetchAllMediaAdmin(): Promise<MediaAsset[]> {
  const path = 'media';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as MediaAsset);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveMediaAsset(
  asset: Omit<MediaAsset, 'createdAt' | 'updatedAt' | 'uploadedByUid'>,
  uid: string,
  isNew: boolean
): Promise<void> {
  const path = `media/${asset.id}`;
  try {
    const cleanPayload = {
      id: asset.id.slice(0, 128),
      title: asset.title.trim().slice(0, 160),
      altText: asset.altText.trim().slice(0, 240),
      caption: (asset.caption || '').trim().slice(0, 300),
      sectionSlot: asset.sectionSlot.trim().slice(0, 80),
      imageUrl: asset.imageUrl.slice(0, 450000),
      isPublished: Boolean(asset.isPublished),
      uploadedByUid: uid,
      ...(isNew ? { createdAt: serverTimestamp() } : {}),
      updatedAt: serverTimestamp(),
    };

    if (isNew) {
      await setDoc(doc(db, 'media', asset.id), cleanPayload);
    } else {
      await updateDoc(doc(db, 'media', asset.id), {
        title: cleanPayload.title,
        altText: cleanPayload.altText,
        caption: cleanPayload.caption,
        sectionSlot: cleanPayload.sectionSlot,
        imageUrl: cleanPayload.imageUrl,
        isPublished: cleanPayload.isPublished,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteMediaAsset(id: string): Promise<void> {
  const path = `media/${id}`;
  try {
    await deleteDoc(doc(db, 'media', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitPublicEnquiry(input: {
  fullName: string;
  email: string;
  organization?: string;
  areaOfInterest: string;
  message: string;
}): Promise<string> {
  const id = generateSafeId('enq');
  const path = `enquiries/${id}`;
  try {
    const payload: Record<string, unknown> = {
      id,
      fullName: input.fullName.trim().slice(0, 160),
      email: input.email.trim().slice(0, 200),
      areaOfInterest: input.areaOfInterest.trim().slice(0, 120),
      message: input.message.trim().slice(0, 4000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (input.organization && input.organization.trim()) {
      payload.organization = input.organization.trim().slice(0, 200);
    }
    await setDoc(doc(db, 'enquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchEnquiriesAdmin(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as EnquiryRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(
  id: string,
  status: 'new' | 'reviewed' | 'archived',
  adminNotes: string
): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      adminNotes: adminNotes.slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryAdmin(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function checkIsAdminUser(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === 'vhatripura1@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function resolveSlotMedia(
  mediaAssets: MediaAsset[],
  slot: string,
  fallbackUrl?: string
): { imageUrl: string; altText?: string; caption?: string } {
  const match = mediaAssets.find((m) => m.isPublished && m.sectionSlot === slot);
  if (match && match.imageUrl) {
    return {
      imageUrl: match.imageUrl,
      altText: match.altText,
      caption: match.caption,
    };
  }
  return { imageUrl: fallbackUrl || '' };
}

export function getFocusSlotKey(slug: FocusAreaSlug): string {
  return `focus:${slug}`;
}

export function getTeamSlotKey(memberId: string): string {
  return `team:${memberId}`;
}

export function getTeamMediaDocId(memberId: string): string {
  return `team-${memberId}`.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
}

export function resolveTeamMemberPhoto(
  mediaAssets: MediaAsset[],
  member: TeamMemberProfile,
  slotPrefix: 'exec-committee-' | 'core-team-',
  idx: number,
  includeUnpublished = false
): { imageUrl: string; altText?: string; mediaId?: string; mediaTitle?: string; isPublished?: boolean } {
  const matchesVisibility = (m: MediaAsset) => (includeUnpublished ? true : m.isPublished);
  const byNewest = (a: MediaAsset, b: MediaAsset) =>
    getMediaTimestampMs(b.updatedAt) - getMediaTimestampMs(a.updatedAt);

  const teamSlot = getTeamSlotKey(member.id);
  const byMemberId = mediaAssets
    .filter((m) => matchesVisibility(m) && m.sectionSlot === teamSlot && Boolean(m.imageUrl))
    .sort(byNewest)[0];
  if (byMemberId) {
    return {
      imageUrl: byMemberId.imageUrl,
      altText: byMemberId.altText,
      mediaId: byMemberId.id,
      mediaTitle: byMemberId.title,
      isPublished: byMemberId.isPublished,
    };
  }
  const bySlotIndex = mediaAssets
    .filter(
      (m) =>
        matchesVisibility(m) &&
        m.sectionSlot === `${slotPrefix}${idx + 1}` &&
        Boolean(m.imageUrl)
    )
    .sort(byNewest)[0];
  if (bySlotIndex) {
    return {
      imageUrl: bySlotIndex.imageUrl,
      altText: bySlotIndex.altText,
      mediaId: bySlotIndex.id,
      mediaTitle: bySlotIndex.title,
      isPublished: bySlotIndex.isPublished,
    };
  }
  return { imageUrl: member.photoUrl || '', isPublished: true };
}

export function extractNameFromMediaTitle(mediaTitle?: string): string {
  if (!mediaTitle) return '';
  const cleaned = mediaTitle
    .replace(/\s*[—–-]\s*Portrait$/i, '')
    .trim();
  if (
    !cleaned ||
    cleaned.toLowerCase() === 'vhat member' ||
    cleaned.toLowerCase() === LEGACY_TEAM_PLACEHOLDER_NAME.toLowerCase() ||
    /^executive\s*(committee)?\s*member\s*\d*$/i.test(cleaned) ||
    /^core\s*team\s*(member)?\s*\d*$/i.test(cleaned)
  ) {
    return '';
  }
  return cleaned;
}

export function resolveTeamMemberDisplayName(
  member: TeamMemberProfile,
  resolvedMediaTitle?: string,
  fallbackLabel?: string
): string {
  const explicitName = cleanTeamMemberDisplayName(member.name);
  if (explicitName) return explicitName;
  const fromPhotoTitle = extractNameFromMediaTitle(resolvedMediaTitle);
  if (fromPhotoTitle) return fromPhotoTitle;
  return member.designation.trim() || fallbackLabel || 'VHAT Member';
}

export async function upsertTeamMemberPhoto(
  member: TeamMemberProfile,
  imageUrl: string,
  uid: string,
  existingMediaIds?: Set<string>
): Promise<MediaAsset> {
  if (!imageUrl || !imageUrl.trim()) {
    throw new Error('Portrait image data is empty.');
  }
  const mediaId = getTeamMediaDocId(member.id);
  const displayName = cleanTeamMemberDisplayName(member.name, member.designation) || 'VHAT Member';
  const payload = {
    id: mediaId,
    title: `${displayName} — Portrait`.slice(0, 160),
    altText: `${displayName} (${member.designation || 'VHAT Member'})`.slice(0, 240),
    caption: (member.designation || '').slice(0, 300),
    sectionSlot: getTeamSlotKey(member.id),
    imageUrl: imageUrl.slice(0, 450000),
    isPublished: member.isPublished !== false,
  };

  let isNew = true;
  if (existingMediaIds) {
    isNew = !existingMediaIds.has(mediaId);
  } else {
    try {
      const snap = await getDoc(doc(db, 'media', mediaId));
      isNew = !snap.exists();
    } catch {
      // If getDoc fails due to older rules on non-existent docs, assume it does not exist yet
      isNew = true;
    }
  }

  try {
    await saveMediaAsset(payload, uid, isNew);
  } catch (err) {
    const codeOrMsg = err instanceof Error ? err.message : '';
    if (!isNew && /not-found|No document to update/i.test(codeOrMsg)) {
      await saveMediaAsset(payload, uid, true);
    } else {
      throw err;
    }
  }

  return {
    ...payload,
    uploadedByUid: uid,
    updatedAt: Date.now(),
  };
}
