import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe,
  Heart,
  HeartHandshake,
  ImagePlus,
  Leaf,
  Newspaper,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  FocusAreaSlug,
  aboutContent,
  heroContent,
  visionMissionObjectives,
} from '../data/content';
import { siteSettings } from '../data/siteSettings';
import {
  resolveSlotMedia,
  resolveTeamMemberDisplayName,
  resolveTeamMemberPhoto,
} from '../lib/cmsService';
import { PageRoute } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot, HeroVisualPlate } from './VisualPlates';

interface HomePageProps {
  onNavigate: (page: PageRoute, focusArea?: FocusAreaSlug, sectionId?: string) => void;
}

const getFocusIcon = (slug: FocusAreaSlug) => {
  switch (slug) {
    case 'networking-advocacy':
      return Globe;
    case 'welfare-of-divyangjans':
      return HeartHandshake;
    case 'livelihood-skill-development':
      return Briefcase;
    case 'environment':
      return Leaf;
    case 'health':
      return Stethoscope;
    case 'education':
      return BookOpen;
    case 'care-protection-children':
      return ShieldCheck;
  }
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { content, mediaAssets } = useCms();

  const [aboutTab, setAboutTab] = useState<'mission' | 'vision' | 'registration'>('mission');
  const [teamTab, setTeamTab] = useState<'executive' | 'core'>('executive');
  const [focusStartIdx, setFocusStartIdx] = useState(0);
  const [showAllFocusAreas, setShowAllFocusAreas] = useState(false);
  const [showAllPartnerLogos, setShowAllPartnerLogos] = useState(false);
  const [galleryStartIdx, setGalleryStartIdx] = useState(0);

  const heroMedia = resolveSlotMedia(mediaAssets, 'hero-banner', content.hero.imageUrl);
  const aboutPrimaryMedia = resolveSlotMedia(mediaAssets, 'about-primary-photo');
  const aboutSecondaryMedia = resolveSlotMedia(mediaAssets, 'about-secondary-photo');
  const involvedPhoto1 = resolveSlotMedia(mediaAssets, 'involved-photo-1');
  const involvedPhoto2 = resolveSlotMedia(mediaAssets, 'involved-photo-2');
  const involvedPhoto3 = resolveSlotMedia(mediaAssets, 'involved-photo-3');
  const ctaBannerMedia = resolveSlotMedia(mediaAssets, 'cta-banner-photo');
  const presidentMedia = resolveSlotMedia(
    mediaAssets,
    'president-photo',
    content.president.imageUrl
  );
  const founderMedia = resolveSlotMedia(
    mediaAssets,
    'founder-photo',
    content.founder.imageUrl
  );

  const galleryPhotos = mediaAssets.filter(
    (m) => m.isPublished && m.sectionSlot === 'gallery' && m.imageUrl
  );

  const focusTotal = content.focusAreas.length;
  const visibleFocusAreas = showAllFocusAreas
    ? content.focusAreas.map((area, idx) => ({ area, originalIdx: idx }))
    : Array.from({ length: Math.min(3, focusTotal) }, (_, offset) => {
        const idx = (focusStartIdx + offset) % focusTotal;
        return { area: content.focusAreas[idx], originalIdx: idx };
      });

  const featuredNews = content.newsEvents.slice(0, 3);

  const cardThemes = [
    {
      bg: 'bg-[#EEF6F3]',
      border: 'border-[#00715D]/15',
      iconBg: 'bg-[#00715D] text-white',
      accent: 'text-[#00715D]',
    },
    {
      bg: 'bg-[#FFF9EB]',
      border: 'border-[#FFC107]/35',
      iconBg: 'bg-[#FFC107] text-[#072D26]',
      accent: 'text-[#9A6700]',
    },
    {
      bg: 'bg-[#F2F6F4]',
      border: 'border-[#072D26]/15',
      iconBg: 'bg-[#072D26] text-[#FFC107]',
      accent: 'text-[#072D26]',
    },
  ];

  const visibleGallerySlots =
    galleryPhotos.length > 0
      ? Array.from({ length: Math.min(4, galleryPhotos.length) }, (_, offset) => {
          const idx = (galleryStartIdx + offset) % galleryPhotos.length;
          return galleryPhotos[idx];
        })
      : [];

  return (
    <div className="flex flex-col bg-[#F8F7F2] text-[#122F2A]">
      {/* Editorial Review Bar */}
      {siteSettings.editorialStatus.isDraftForReview && (
        <div className="bg-[#EEF6F3] border-b border-[#DCE8E3] px-4 py-2 text-center">
          <p className="max-w-7xl mx-auto text-xs text-[#4A5D58]">
            {siteSettings.editorialStatus.notice}
          </p>
        </div>
      )}

      {/* BAND 1: Sarathi-style Forest Gradient Hero + Right 16:9 Fixed Photo Slot */}
      <section className="relative bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white overflow-hidden border-b-4 border-[#FFC107]">
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#00715D]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/3 w-80 h-80 rounded-full bg-[#FFC107]/15 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 font-accent text-xl sm:text-2xl text-[#FFC107] font-bold animate-hero-enter">
                <Heart className="w-5 h-5 text-[#FFC107] fill-[#FFC107] shrink-0" aria-hidden="true" />
                <span>{content.hero.kicker}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold tracking-tight text-white leading-[1.12] animate-hero-enter-1">
                {content.hero.heading}
                <span className="block mt-3 h-1.5 w-28 rounded-full bg-[#FFC107]" />
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl animate-hero-enter-2">
                {content.hero.supportingStatement}
              </p>

              <div className="grid grid-cols-2 gap-6 border-y border-white/15 py-4 max-w-md">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FFC107] tabular-nums">
                    1988
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/75">
                    Registered in Tripura
                  </div>
                </div>
                <div className="border-l border-white/15 pl-6">
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                    VHAT
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/75">
                    Agartala, West Tripura · State Network
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('focus-areas')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#FFC107] text-[#072D26] text-sm font-extrabold shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>{content.hero.primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFC107] hover:bg-[#00715D] text-[#072D26] hover:text-white text-sm font-extrabold shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>{content.hero.secondaryCtaText}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center animate-hero-enter-2">
              <HeroVisualPlate
                imageUrl={heroMedia.imageUrl}
                altText={heroMedia.altText}
                caption={heroMedia.caption || content.hero.imageCaption}
              />
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: About VHAT — Dual Fixed Photo Composition + Interactive Mission/Vision/Registration Tabs */}
      <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Dual Fixed Photo Slots */}
            <div className="lg:col-span-5">
              <div className="relative pb-10 sm:pb-12 pr-6 sm:pr-10">
                <FixedPhotoSlot
                  imageUrl={aboutPrimaryMedia.imageUrl}
                  altText={
                    aboutPrimaryMedia.altText ||
                    'VHAT community health and grassroots network in Tripura'
                  }
                  slotTitle="About VHAT Main Photo (4:5)"
                  slotHint="Upload via Admin CMS · Slot: About Section Main Portrait"
                  aspectClass="aspect-[4/5]"
                  roundedClass="rounded-3xl shadow-xl"
                  darkSurface
                />

                {aboutSecondaryMedia.imageUrl ? (
                  <div className="absolute bottom-0 right-0 w-44 sm:w-56 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#FFF9EB] animate-float-card">
                    <img
                      src={aboutSecondaryMedia.imageUrl}
                      alt={aboutSecondaryMedia.altText || 'VHAT programme community photo'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="absolute bottom-0 right-0 w-48 sm:w-56 rounded-2xl shadow-2xl border-4 border-white bg-[#FFC107] text-[#072D26] p-4 animate-float-card">
                    <span className="font-display text-2xl font-extrabold block tabular-nums">
                      12 Dec 1988
                    </span>
                    <span className="text-xs font-bold block mt-0.5">
                      Societies Registration Act, 1860 · Floating Photo Slot
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right About Copy & Interactive Tabs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-accent text-xl sm:text-2xl text-[#00715D] font-bold">
                  {content.settings.tagline}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#072D26] mt-1 leading-tight">
                  About{' '}
                  <span className="text-[#00715D]">
                    Voluntary Health Association of Tripura (VHAT)
                  </span>
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#4A5D58] leading-relaxed">
                {heroContent.introductionParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Sarathi-style Interactive Tab Panel */}
              <div className="bg-[#F8F7F2] rounded-2xl p-6 border border-[#E3EAE7]">
                <div className="flex flex-wrap gap-2 mb-5">
                  {(
                    [
                      { id: 'mission', label: 'Our Mission' },
                      { id: 'vision', label: 'Our Vision' },
                      { id: 'registration', label: 'Registration & Affiliation' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAboutTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                        aboutTab === tab.id
                          ? 'bg-[#00715D] text-white shadow-sm'
                          : 'bg-white text-[#072D26] hover:bg-[#EEF6F3] border border-[#DCE8E3]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {aboutTab === 'mission' && (
                  <ul className="space-y-2.5 text-sm text-[#4A5D58]">
                    {visionMissionObjectives.mission.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#00715D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {aboutTab === 'vision' && (
                  <div className="space-y-2.5 text-sm text-[#4A5D58] leading-relaxed">
                    <p className="font-semibold text-[#072D26]">
                      {visionMissionObjectives.vision}
                    </p>
                    <p className="text-xs text-[#4A5D58]">{visionMissionObjectives.visionNote}</p>
                  </div>
                )}

                {aboutTab === 'registration' && (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {aboutContent.registrationDetails.map((detail) => (
                      <div
                        key={detail.label}
                        className="bg-white rounded-xl p-3 border border-[#DCE8E3]"
                      >
                        <dt className="text-[#4A5D58]">{detail.label}</dt>
                        <dd className="font-bold text-[#072D26] mt-0.5">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00715D] hover:bg-[#072D26] text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
                >
                  <span>Read Full Institutional Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BAND 3: Sarathi-style Focus Areas Showcase Carousel / Grid */}
      <section className="py-20 sm:py-24 bg-[#F8F7F2] relative overflow-hidden">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="font-accent text-xl sm:text-2xl text-[#00715D] font-bold inline-block">
              Our Thematic Work Across Tripura
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#072D26] mt-1 leading-tight">
              Seven Focus Areas &amp; <span className="text-[#00715D]">Programmes</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A5D58] mt-3 leading-relaxed">
              Verified VHAT focus areas spanning civil society networking, disability inclusion, vocational livelihoods, biodiversity conservation, health, education, and child protection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleFocusAreas.map(({ area, originalIdx }) => {
              const theme = cardThemes[originalIdx % cardThemes.length];
              const Icon = getFocusIcon(area.id);
              const media = resolveSlotMedia(
                mediaAssets,
                `focus:${area.id}`,
                area.coverImage
              );

              return (
                <article
                  key={area.id}
                  className={`${theme.bg} ${theme.border} border rounded-3xl overflow-hidden shadow-sm hover-card-lift flex flex-col justify-between group`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE8E3]">
                      {media.imageUrl ? (
                        <img
                          src={media.imageUrl}
                          alt={media.altText || area.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-r from-[#072D26] via-[#0A3D34] to-[#00715D] p-5 flex flex-col justify-between text-white">
                          <span className="text-[11px] font-mono tracking-wider text-[#FFC107]">
                            PHOTO SLOT · 0{originalIdx + 1}
                          </span>
                          <span className="text-xs text-white/80">
                            Assign image in Admin CMS → {area.shortTitle}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="px-7 pt-0 relative">
                      <div
                        className={`-mt-7 w-14 h-14 rounded-2xl ${theme.iconBg} flex items-center justify-center shadow-lg border-4 border-white relative z-10`}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>

                      <div className="pt-4 pb-6">
                        <p className="text-[11px] font-mono font-semibold text-[#4A5D58] mb-1.5">
                          {area.programmeCountLabel}
                        </p>
                        <h3 className="font-display text-xl font-extrabold text-[#072D26] group-hover:text-[#00715D] transition-colors leading-snug">
                          {area.title}
                        </h3>
                        <p className="text-sm text-[#4A5D58] mt-2.5 leading-relaxed">
                          {area.summary}
                        </p>
                        {area.status === 'framework' && (
                          <p className="mt-2.5 text-xs font-semibold text-[#9A6700]">
                            Proposed framework — more information to be added
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-4 border-t border-black/5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('focus-areas', area.id)}
                      className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider ${theme.accent} hover:text-[#072D26] transition-colors cursor-pointer`}
                    >
                      <span>Explore Programme</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-[11px] font-bold text-[#4A5D58]/80 tabular-nums">
                      0{originalIdx + 1} / 0{focusTotal}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {!showAllFocusAreas && focusTotal > 3 && (
              <>
                <button
                  type="button"
                  onClick={() => setFocusStartIdx((i) => (i - 1 + focusTotal) % focusTotal)}
                  aria-label="Previous focus area"
                  className="w-11 h-11 rounded-full bg-white border border-[#D4E0DC] hover:bg-[#00715D] hover:text-white hover:border-[#00715D] text-[#072D26] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {content.focusAreas.map((area, idx) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setFocusStartIdx(idx)}
                      aria-label={`Show ${area.shortTitle}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === focusStartIdx
                          ? 'w-8 bg-[#00715D]'
                          : 'w-2.5 bg-[#C5D3CE] hover:bg-[#00715D]/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setFocusStartIdx((i) => (i + 1) % focusTotal)}
                  aria-label="Next focus area"
                  className="w-11 h-11 rounded-full bg-white border border-[#D4E0DC] hover:bg-[#00715D] hover:text-white hover:border-[#00715D] text-[#072D26] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowAllFocusAreas((v) => !v)}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#072D26] text-[#072D26] hover:text-[#FFC107] border border-[#DCE8E3] text-xs font-extrabold transition-colors cursor-pointer"
            >
              {showAllFocusAreas ? 'Show 3-Card Carousel' : `View All ${focusTotal} Focus Areas`}
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* BAND 4: Sarathi-style Dark Forest Impact Highlights Strip (#072D26) */}
      <section className="py-16 sm:py-20 bg-[#072D26] text-white border-y border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-12 w-72 h-72 rounded-full bg-[#00715D]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 w-64 h-64 rounded-full bg-[#FFC107]/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/15">
            <div>
              <span className="font-accent text-xl text-[#FFC107] font-bold">
                Verified Institutional Records
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
                Impact &amp; <span className="text-[#FFC107]">Achievements</span>
              </h2>
            </div>
            <p className="text-sm text-white/80 max-w-md leading-relaxed">
              Every verified indicator below is presented directly from VHAT&apos;s source records with its documented reporting period.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {content.impactMetrics.map((stat) => (
              <div
                key={stat.id}
                className="py-7 px-4 sm:px-5 flex flex-col justify-between hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] uppercase tracking-wider text-[#FFC107] font-bold">
                    {stat.reportingPeriod}
                  </span>
                  <Award className="w-4 h-4 text-[#FFC107] shrink-0" aria-hidden="true" />
                </div>

                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums">
                    {stat.value}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-white/90 mt-2 leading-snug">
                    {stat.label}
                  </p>
                  <p className="text-xs text-white/70 mt-2 leading-relaxed">
                    {stat.sourceProgramme}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/80">
            <span>Societies Registration Act, 1860 · Registered 12 December 1988</span>
            <button
              type="button"
              onClick={() => onNavigate('impact')}
              className="inline-flex items-center gap-1.5 font-extrabold text-[#FFC107] hover:text-white transition-colors cursor-pointer"
            >
              <span>View Full Impact &amp; Milestones Timeline</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 5: Sarathi-style 3-Photo Collage + Our Approach Pillars */}
      <section className="py-20 sm:py-24 bg-[#F8F7F2] relative overflow-hidden">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left 3-Photo Fixed Collage Grid */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-5 space-y-4">
                  <FixedPhotoSlot
                    imageUrl={involvedPhoto1.imageUrl}
                    altText={involvedPhoto1.altText || 'VHAT NGO and CBO network mobilisation'}
                    slotTitle="Collage Photo 1 (4:3)"
                    slotHint="Slot: Get Involved Top Left"
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-2xl shadow-md"
                  />

                  <div className="p-4 rounded-2xl bg-[#072D26] text-white text-center shadow-lg animate-float-card">
                    <span className="font-accent text-xl text-[#FFC107] font-bold block">
                      Since 1988
                    </span>
                    <span className="text-xs text-white/80">
                      State-Level Network of NGOs &amp; CBOs
                    </span>
                  </div>
                </div>

                <div className="col-span-7 space-y-4">
                  <div className="relative">
                    <FixedPhotoSlot
                      imageUrl={involvedPhoto2.imageUrl}
                      altText={involvedPhoto2.altText || 'VHAT field rehabilitation & livelihood training'}
                      slotTitle="Collage Photo 2 (4:5)"
                      slotHint="Slot: Get Involved Main Vertical"
                      aspectClass="aspect-[4/5]"
                      roundedClass="rounded-3xl shadow-xl border-4 border-white"
                      darkSurface
                    />
                    <button
                      type="button"
                      onClick={() => onNavigate('focus-areas')}
                      className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm text-[#072D26] px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-between shadow-lg hover:bg-[#FFC107] transition-colors cursor-pointer"
                    >
                      <span>Explore All 7 Focus Areas</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <FixedPhotoSlot
                    imageUrl={involvedPhoto3.imageUrl}
                    altText={involvedPhoto3.altText || 'VHAT community participation & inclusion'}
                    slotTitle="Collage Photo 3 (16:9)"
                    slotHint="Slot: Get Involved Bottom Right"
                    aspectClass="aspect-[16/9]"
                    roundedClass="rounded-2xl shadow-md"
                  />
                </div>
              </div>
            </div>

            {/* Right Our Approach & Partnership Content */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-accent text-xl sm:text-2xl text-[#00715D] font-bold">
                  How VHAT Works With Communities
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#072D26] mt-1 leading-tight">
                  Our Approach &amp; <span className="text-[#00715D]">Partnerships</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {aboutContent.approach.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="p-4 rounded-2xl bg-white border border-[#E3EAE7] hover-card-lift"
                  >
                    <span className="font-mono text-xs font-bold text-[#00715D]">
                      {pillar.number}.
                    </span>
                    <h3 className="font-display text-sm font-extrabold text-[#072D26] mt-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#4A5D58] mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#00715D] hover:bg-[#072D26] text-white text-sm font-extrabold shadow-md transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Partner With VHAT</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#FFC107] text-[#072D26] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs text-[#4A5D58]">Official Office</span>
                    <span className="font-display text-sm font-extrabold text-[#072D26]">
                      {content.settings.contactPhone}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BAND 6: Leadership & Inspiration (Matching Sarathi President & Secretary Dual Profile Cards) */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#E3EAE7]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-accent text-xl sm:text-2xl text-[#00715D] font-bold">
              Guiding Vision &amp; Founding Legacy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#072D26] mt-1">
              Leadership &amp; <span className="text-[#00715D]">Inspiration</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Card 1: President's Message */}
            <article className="h-full bg-[#F8F7F2] rounded-3xl p-6 sm:p-7 border border-[#E3EAE7] shadow-sm hover-card-lift flex flex-col sm:flex-row items-start gap-6">
              <div className="w-full sm:w-44 md:w-48 shrink-0">
                <FixedPhotoSlot
                  imageUrl={presidentMedia.imageUrl}
                  altText={presidentMedia.altText || content.president.authorTitle}
                  slotTitle="President Portrait (4:5)"
                  slotHint="Upload in Admin CMS"
                  aspectClass="aspect-[4/5]"
                  roundedClass="rounded-2xl"
                  darkSurface
                />
              </div>

              <div className="flex-1 min-w-0 space-y-3">
                <span className="inline-block px-3 py-1 rounded-md bg-[#072D26] text-[#FFC107] text-[11px] font-extrabold uppercase tracking-wider">
                  {content.president.authorTitle}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#072D26] leading-tight">
                  {content.president.title}
                </h3>
                <p className="text-xs font-bold text-[#00715D]">
                  {content.president.organization}
                </p>
                <blockquote className="text-xs sm:text-sm text-[#4A5D58] leading-relaxed italic">
                  “{content.president.previewQuote}”
                </blockquote>
                <p className="text-[11px] text-[#4A5D58]">
                  {content.president.editorialCheckNote}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('about', undefined, 'presidents-message')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] pt-1 cursor-pointer"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: Our Inspiration – Prof. Dr. Dilip Kumar Ray */}
            <article className="h-full bg-[#F8F7F2] rounded-3xl p-6 sm:p-7 border border-[#E3EAE7] shadow-sm hover-card-lift flex flex-col sm:flex-row items-start gap-6">
              <div className="w-full sm:w-44 md:w-48 shrink-0">
                <FixedPhotoSlot
                  imageUrl={founderMedia.imageUrl}
                  altText={founderMedia.altText || content.founder.imageCaption}
                  slotTitle="Founder Portrait (4:5)"
                  slotHint="Prof. Dr. Dilip Kumar Ray"
                  aspectClass="aspect-[4/5]"
                  roundedClass="rounded-2xl"
                  darkSurface
                />
              </div>

              <div className="flex-1 min-w-0 space-y-3">
                <span className="inline-block px-3 py-1 rounded-md bg-[#00715D] text-white text-[11px] font-extrabold uppercase tracking-wider">
                  OUR INSPIRATION · FOUNDER
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#072D26] leading-tight">
                  {content.founder.name}
                </h3>
                <p className="text-xs font-bold text-[#9A6700]">
                  {content.founder.imageCaption}
                </p>
                <p className="text-xs sm:text-sm text-[#4A5D58] leading-relaxed">
                  {content.founder.paragraphs[0]}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('about', undefined, 'our-inspiration')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] pt-1 cursor-pointer"
                >
                  <span>Read Full Biography</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>

          {/* Executive Committee & Core Team Portrait Directory Preview */}
          <div className="mt-14 pt-12 border-t border-[#DCE8E3]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-accent text-xl text-[#00715D] font-bold">
                  Governance &amp; Operations
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26] mt-0.5">
                  Executive Committee &amp; <span className="text-[#00715D]">Core Team</span>
                </h3>
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-[#EEF6F3] border border-[#DCE8E3] rounded-xl self-start">
                <button
                  type="button"
                  onClick={() => setTeamTab('executive')}
                  className={`px-4 py-2 text-xs font-extrabold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    teamTab === 'executive'
                      ? 'bg-[#072D26] text-[#FFC107]'
                      : 'text-[#072D26] hover:bg-white'
                  }`}
                >
                  Executive Committee Members
                </button>
                <button
                  type="button"
                  onClick={() => setTeamTab('core')}
                  className={`px-4 py-2 text-xs font-extrabold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    teamTab === 'core'
                      ? 'bg-[#072D26] text-[#FFC107]'
                      : 'text-[#072D26] hover:bg-white'
                  }`}
                >
                  Core Team Members
                </button>
              </div>
            </div>

            {(() => {
              const list =
                teamTab === 'executive'
                  ? content.executiveCommitteeMembers.filter((m) => m.isPublished !== false)
                  : content.coreTeamMembers.filter((m) => m.isPublished !== false);
              const slotPrefix = teamTab === 'executive' ? 'exec-committee-' : 'core-team-';

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {list.map((member, idx) => {
                    const resolved = resolveTeamMemberPhoto(
                      mediaAssets,
                      member,
                      slotPrefix,
                      idx
                    );
                    const photoSrc = resolved.imageUrl;
                    const displayName = resolveTeamMemberDisplayName(
                      member,
                      resolved.mediaTitle,
                      teamTab === 'executive' ? 'Executive Member' : 'Core Team Member'
                    );
                    const slotNum = String(idx + 1).padStart(2, '0');

                    return (
                      <article
                        key={member.id}
                        className="bg-[#F8F7F2] border border-[#E3EAE7] rounded-3xl p-5 sm:p-6 shadow-sm hover-card-lift flex flex-col items-center text-center"
                      >
                        <div className="w-32 h-40 sm:w-36 sm:h-[172px] rounded-2xl overflow-hidden border border-[#072D26]/20 bg-[#EEF6F3] shadow-sm shrink-0">
                          {photoSrc ? (
                            <img
                              src={photoSrc}
                              alt={resolved.altText || `${displayName} — ${member.designation}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className={`w-full h-full flex flex-col items-center justify-center px-2 text-center ${
                                teamTab === 'executive'
                                  ? 'bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white'
                                  : 'bg-gradient-to-br from-[#EEF6F3] via-[#F8F7F2] to-[#DCE8E3] text-[#072D26]'
                              }`}
                            >
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${
                                  teamTab === 'executive'
                                    ? 'bg-[#FFC107] text-[#072D26]'
                                    : 'bg-[#072D26] text-[#FFC107]'
                                }`}
                              >
                                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <p className="text-[11px] font-bold leading-tight">
                                Photo {slotNum}
                              </p>
                              <p
                                className={`text-[10px] mt-0.5 leading-tight ${
                                  teamTab === 'executive' ? 'text-white/75' : 'text-[#4A5D58]'
                                }`}
                              >
                                Upload in CMS
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="pt-4 space-y-1.5 w-full">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#00715D]">
                            {member.designation}
                          </p>
                          <h4 className="font-display text-base sm:text-lg font-extrabold text-[#072D26] leading-snug">
                            {displayName}
                          </h4>
                          <p className="text-xs font-medium text-[#4A5D58]">
                            {member.unitOrCommittee}
                          </p>
                          <p className="pt-1 text-xs text-[#4A5D58] leading-relaxed line-clamp-3">
                            {member.bio}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              );
            })()}

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    'about',
                    undefined,
                    teamTab === 'executive' ? 'executive-committee' : 'core-team'
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00715D] hover:bg-[#072D26] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>View Complete Executive Committee &amp; Core Team Directory</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BAND 7: Field Action Photo Gallery Band (Dark Forest #072D26 — 4 Fixed Photo Slots) */}
      <section className="py-16 sm:py-20 bg-[#072D26] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-accent text-xl text-[#FFC107] font-bold">
                Visual Documentation
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-0.5">
                Field Action <span className="text-[#FFC107]">Gallery</span>
              </h2>
            </div>

            {galleryPhotos.length > 4 && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryStartIdx((i) => (i - 1 + galleryPhotos.length) % galleryPhotos.length)
                  }
                  aria-label="Previous field photo"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFC107] hover:text-[#072D26] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryStartIdx((i) => (i + 1) % galleryPhotos.length)}
                  aria-label="Next field photo"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFC107] hover:text-[#072D26] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {visibleGallerySlots.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleGallerySlots.map((photo) => (
                <figure
                  key={photo.id}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#0A3D34] hover-card-lift"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.altText}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <figcaption className="absolute inset-0 bg-gradient-to-t from-[#072D26]/90 via-transparent to-transparent flex flex-col justify-end p-5">
                    <h3 className="font-display text-base font-extrabold text-white leading-snug">
                      {photo.title}
                    </h3>
                    {photo.caption && (
                      <p className="text-xs text-[#FFC107] font-semibold mt-1 line-clamp-1">
                        {photo.caption}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                'Gallery Photo Slot 01',
                'Gallery Photo Slot 02',
                'Gallery Photo Slot 03',
                'Gallery Photo Slot 04',
              ].map((label) => (
                <FixedPhotoSlot
                  key={label}
                  altText={label}
                  slotTitle={label}
                  slotHint="Upload in Admin CMS → Field Action Gallery"
                  aspectClass="aspect-[4/3]"
                  roundedClass="rounded-2xl"
                  darkSurface
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BAND 8: News & Events Teaser (Sarathi 3-Column Rounded Cards with Top Fixed Photo Slot) */}
      <section className="py-20 sm:py-24 bg-white">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-accent text-xl sm:text-2xl text-[#00715D] font-bold inline-flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-[#00715D]" aria-hidden="true" />
              <span>Field Observances &amp; Updates</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#072D26] mt-1">
              Recent <span className="text-[#00715D]">News</span> &amp;{' '}
              <span className="text-[#00715D]">Events</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredNews.map((item) => (
              <article
                key={item.id}
                className="h-full bg-[#F8F7F2] rounded-3xl overflow-hidden border border-[#E3EAE7] hover:border-[#00715D]/50 hover-card-lift flex flex-col justify-between group"
              >
                <div>
                  <FixedPhotoSlot
                    imageUrl={item.imageUrl}
                    altText={item.title}
                    slotTitle="Event Photo Slot (4:3)"
                    slotHint="Upload in Admin CMS → News & Events"
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-none"
                  />

                  <div className="p-6 space-y-3">
                    <div className="text-xs font-semibold text-[#00715D] flex flex-wrap items-center gap-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#4A5D58]">{item.date}</span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#072D26] group-hover:text-[#00715D] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A5D58] line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="pt-4 border-t border-[#DCE8E3] flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#4A5D58] truncate">
                      {item.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] shrink-0 cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#00715D] hover:bg-[#072D26] text-white text-sm font-extrabold shadow-md transition-all cursor-pointer"
            >
              <span>View All News &amp; Events</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* BAND 9: Our Partners & Networks (Logo Marquee + Expandable Logo Grid) */}
      <section className="py-16 bg-white border-y border-[#E3EAE7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-accent text-xl text-[#00715D] font-bold">
                Collaboration &amp; Institutional Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#072D26] mt-0.5">
                Our <span className="text-[#00715D]">Partners</span> &amp; Networks
              </h2>
              <p className="mt-2 text-sm text-[#4A5D58] max-w-2xl">
                Official logos of government departments, statutory bodies, national coalitions, and institutional partners collaborating with VHAT across Tripura.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllPartnerLogos((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF6F3] hover:bg-[#072D26] text-[#072D26] hover:text-[#FFC107] border border-[#DCE8E3] text-xs font-extrabold transition-colors self-start md:self-auto shrink-0 cursor-pointer"
            >
              <span>
                {showAllPartnerLogos
                  ? 'Show Scrolling Logo Strip'
                  : `View All ${content.partners.length} Partner Logos`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {showAllPartnerLogos ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {content.partners.map((partner, idx) => (
                <article
                  key={`${partner.name}-${idx}`}
                  className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E3EAE7] hover:border-[#00715D]/50 flex flex-col justify-between transition-all hover:shadow-md"
                >
                  <div className="h-28 w-full rounded-xl overflow-hidden bg-white p-4 flex flex-col items-center justify-center border border-[#DCE8E3]/80 mb-3">
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={`${partner.name} logo`}
                        referrerPolicy="no-referrer"
                        className="max-h-20 w-auto max-w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center gap-1.5">
                        <div className="w-10 h-10 rounded-full bg-[#EEF6F3] border border-[#00715D]/25 text-[#072D26] font-display text-sm font-extrabold flex items-center justify-center">
                          {(partner.shortName || partner.name).slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-display text-xs font-extrabold text-[#072D26] line-clamp-1">
                          {partner.shortName || partner.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#4A5D58]">
                          Partner Logo Slot
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#072D26] leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-[#4A5D58] mt-1 line-clamp-2 leading-relaxed">
                      {partner.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative w-full overflow-hidden py-3">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="animate-marquee-continuous flex items-stretch gap-6 pl-6">
              {[...content.partners, ...content.partners].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="w-64 sm:w-72 shrink-0 p-4 rounded-2xl bg-[#F8F7F2] border border-[#E3EAE7] hover:border-[#00715D]/50 flex flex-col justify-between transition-all hover:shadow-md"
                >
                  <div className="h-28 w-full rounded-xl overflow-hidden bg-white p-4 flex flex-col items-center justify-center border border-[#DCE8E3]/80 mb-3">
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={`${partner.name} logo`}
                        referrerPolicy="no-referrer"
                        className="max-h-20 w-auto max-w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center gap-1.5">
                        <div className="w-10 h-10 rounded-full bg-[#EEF6F3] border border-[#00715D]/25 text-[#072D26] font-display text-sm font-extrabold flex items-center justify-center">
                          {(partner.shortName || partner.name).slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-display text-xs font-extrabold text-[#072D26] line-clamp-1">
                          {partner.shortName || partner.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#4A5D58]">
                          Partner Logo Slot
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#072D26] leading-snug">
                      {partner.name}
                    </p>
                    <p className="text-xs text-[#4A5D58] mt-1 line-clamp-2 leading-relaxed">
                      {partner.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* BAND 10: Bottom Split Support CTA Banner (Matching Sarathi Emerald #00715D Split Banner + Photo Slot) */}
      <section className="py-14 bg-[#F8F7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden bg-[#00715D] text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFC107] text-[#072D26] flex items-center justify-center shrink-0 shadow-md">
                  <HeartHandshake className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-accent text-xl text-[#FFC107] font-bold">
                    VHAT · Since 1988
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5 leading-snug">
                    Partner With VHAT to Strengthen Communities in Tripura
                  </h2>
                  <p className="text-xs sm:text-sm text-white/85 mt-1.5 max-w-lg leading-relaxed">
                    Connect for NGO/CBO membership, institutional partnerships, or community support initiatives across Tripura.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFC107] hover:bg-white text-[#072D26] text-sm font-extrabold shadow-lg transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 relative min-h-[210px] bg-[#072D26]">
              {ctaBannerMedia.imageUrl ? (
                <img
                  src={ctaBannerMedia.imageUrl}
                  alt={ctaBannerMedia.altText || 'VHAT community support in Tripura'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#072D26] to-[#0A3D34] space-y-1.5">
                  <span className="font-accent text-2xl text-[#FFC107] font-bold">
                    Community-Centred Action
                  </span>
                  <span className="font-display text-base font-extrabold text-white">
                    Banner Photo Slot
                  </span>
                  <span className="text-xs text-white/75">
                    Upload photo via Admin CMS (#/admin)
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
