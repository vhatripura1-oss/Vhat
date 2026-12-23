import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Info } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  FocusAreaSlug,
  FrameworkGapSection,
  divyangjanContent,
  environmentContent,
  informationGapSections,
  livelihoodContent,
  networkingAdvocacyContent,
} from '../data/content';
import { resolveSlotMedia } from '../lib/cmsService';
import { PageRoute } from './Header';
import { JssCourseTable } from './JssCourseTable';
import { FixedPhotoSlot, FocusVisualPlate } from './VisualPlates';

interface FocusAreasPageProps {
  activeFocusArea: FocusAreaSlug;
  onSelectFocusArea: (slug: FocusAreaSlug) => void;
  onNavigate: (page: PageRoute) => void;
}

export const FocusAreasPage: React.FC<FocusAreasPageProps> = ({
  activeFocusArea,
  onSelectFocusArea,
  onNavigate,
}) => {
  const [openAccordion, setOpenAccordion] = useState<string | null>('snac');
  const { content, mediaAssets } = useCms();

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const focusBannerMedia = resolveSlotMedia(mediaAssets, 'focus-banner-photo');

  const getFocusMedia = (slug: FocusAreaSlug) => {
    const cmsCard = content.focusAreas.find((f) => f.id === slug);
    return resolveSlotMedia(mediaAssets, `focus:${slug}`, cmsCard?.coverImage);
  };

  const getFocusExtraMedia = (slug: FocusAreaSlug) =>
    resolveSlotMedia(mediaAssets, `focus-extra:${slug}`);

  const renderFrameworkGap = (section: FrameworkGapSection) => {
    const cmsCard = content.focusAreas.find((f) => f.id === section.id);
    const media = getFocusMedia(section.id);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
                Proposed Page Framework · Information Pending
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                {cmsCard?.title || section.title}
              </h2>
              {cmsCard?.summary && (
                <p className="mt-2 text-base text-[#4A5D58] leading-relaxed">{cmsCard.summary}</p>
              )}
            </div>

            <div className="bg-[#FFF9EB] border border-[#FFC107]/40 rounded-3xl p-6 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#9A6700] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2 text-sm text-[#122F2A]">
                <p className="font-bold">More Information to be Added</p>
                <p className="text-[#4A5D58] leading-relaxed">{section.notice}</p>
              </div>
            </div>

            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                Stated Organisational Objectives
              </h3>
              <p className="text-base text-[#122F2A] leading-relaxed">
                {section.statedObjectives}
              </p>
            </div>

            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                Programme Information Required to Complete This Section
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A5D58]">
                {section.informationNeeded.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              {section.safetyNote && (
                <p className="pt-3 border-t border-[#DCE8E3] text-xs font-bold text-[#9A6700]">
                  {section.safetyNote}
                </p>
              )}
            </div>

            <p className="text-xs text-[#4A5D58] leading-relaxed">
              <strong>Publication note:</strong> {section.publicationNote}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <FocusVisualPlate
              slug={section.id}
              title={section.title}
              imageUrl={media.imageUrl}
              altText={media.altText}
            />
            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                Have verified programme records?
              </h3>
              <p className="text-xs text-[#4A5D58] leading-relaxed">
                Programme leads and partners can submit verified project reports, locations, and beneficiary data for publication review.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#00715D] hover:text-[#072D26] cursor-pointer"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
                Programmes &amp; Thematic Pillars
              </span>
              <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Our Focus Areas
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                Select a focus area below to review VHAT&apos;s verified programmes, partnerships, reporting periods, and proposed frameworks.
              </p>
            </div>
            <div className="lg:col-span-5">
              <FixedPhotoSlot
                imageUrl={focusBannerMedia.imageUrl}
                altText={focusBannerMedia.altText || 'VHAT Focus Areas and community programmes in Tripura'}
                slotTitle="Focus Areas Banner Photo (16:9)"
                slotHint="Upload in Admin CMS → Focus Areas Overview Banner Photo"
                aspectClass="aspect-video"
                roundedClass="rounded-3xl shadow-2xl"
                darkSurface
              />
            </div>
          </div>

          <div role="tablist" aria-label="VHAT Focus Areas" className="mt-8 flex flex-wrap gap-2.5">
            {content.focusAreas.map((area) => {
              const isSelected = activeFocusArea === area.id;
              return (
                <button
                  key={area.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectFocusArea(area.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFC107] text-[#072D26] border-[#FFC107]'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                  }`}
                >
                  {area.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div role="tabpanel">
          {/* 1. NETWORKING & ADVOCACY */}
          {activeFocusArea === 'networking-advocacy' && (() => {
            const media = getFocusMedia('networking-advocacy');
            return (
              <div className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
                      Focus Area 01
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                      {networkingAdvocacyContent.title}
                    </h2>
                    <p className="font-accent text-2xl text-[#00715D] font-bold">
                      {networkingAdvocacyContent.tagline}
                    </p>
                    <p className="text-base text-[#122F2A] leading-relaxed">
                      {networkingAdvocacyContent.intro}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <FocusVisualPlate
                      slug="networking-advocacy"
                      title="Civil Society Networks & Advocacy"
                      imageUrl={media.imageUrl}
                      altText={media.altText}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <article className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                    <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                      {networkingAdvocacyContent.csoSection.heading}
                    </h3>
                    <p className="text-sm text-[#4A5D58] leading-relaxed">
                      {networkingAdvocacyContent.csoSection.description}
                    </p>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00715D] font-bold pt-2">
                      Support to Member Organisations
                    </h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-[#122F2A] leading-relaxed">
                      {networkingAdvocacyContent.csoSection.supportAreas.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </article>

                  <article className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                        {networkingAdvocacyContent.antiTrafficking.heading}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                        {networkingAdvocacyContent.antiTrafficking.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#DCE8E3]">
                      <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                        {networkingAdvocacyContent.governmentNetworking.heading}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                        {networkingAdvocacyContent.governmentNetworking.description}
                      </p>
                    </div>
                  </article>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <article className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-3">
                    <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                      {networkingAdvocacyContent.nationalNetworks.heading}
                    </h3>
                    <p className="text-sm text-[#4A5D58] leading-relaxed">
                      {networkingAdvocacyContent.nationalNetworks.description}
                    </p>
                    <ul className="pt-2 space-y-1.5 text-xs font-bold text-[#00715D]">
                      {networkingAdvocacyContent.nationalNetworks.partners.map((partner) => (
                        <li key={partner}>· {partner}</li>
                      ))}
                    </ul>
                  </article>

                  <article className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-3">
                    <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                      {networkingAdvocacyContent.socialEnvironmentalAdvocacy.heading}
                    </h3>
                    <p className="text-sm text-[#4A5D58] leading-relaxed">
                      {networkingAdvocacyContent.socialEnvironmentalAdvocacy.description}
                    </p>
                  </article>

                  <article className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-3">
                    <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                      {networkingAdvocacyContent.climateChangeHealth.heading}
                    </h3>
                    <p className="text-sm text-[#4A5D58] leading-relaxed">
                      {networkingAdvocacyContent.climateChangeHealth.description}
                    </p>
                  </article>
                </div>

                <div className="bg-[#EEF6F3] border border-[#00715D]/20 rounded-2xl p-6 space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                    {networkingAdvocacyContent.specialInitiatives.heading}
                  </h3>
                  <p className="text-sm text-[#122F2A]">
                    {networkingAdvocacyContent.specialInitiatives.description}
                  </p>
                  <p className="text-xs text-[#4A5D58]">
                    <strong>Information gap note:</strong> {networkingAdvocacyContent.specialInitiatives.gapNote}
                  </p>
                </div>
              </div>
            );
          })()}

          {/* 2. WELFARE OF PERSONS WITH DISABILITIES (DIVYANGJAN) */}
          {activeFocusArea === 'welfare-of-divyangjans' && (() => {
            const media = getFocusMedia('welfare-of-divyangjans');
            return (
              <div className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
                      Focus Area 02
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                      {divyangjanContent.title}
                    </h2>
                    <p className="font-accent text-2xl text-[#00715D] font-bold">
                      {divyangjanContent.tagline}
                    </p>
                    <p className="text-base text-[#122F2A] leading-relaxed">
                      {divyangjanContent.intro}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <FocusVisualPlate
                      slug="welfare-of-divyangjans"
                      title="SNAC Tripura, GarvSe & Shantineer"
                      imageUrl={media.imageUrl}
                      altText={media.altText}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('snac')}
                      aria-expanded={openAccordion === 'snac'}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EEF6F3] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#00715D] font-bold">
                          {divyangjanContent.snac.since} · Reporting period: {divyangjanContent.snac.reportingPeriod}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-[#072D26]">
                          {divyangjanContent.snac.heading}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5D58] shrink-0 transition-transform ${
                          openAccordion === 'snac' ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openAccordion === 'snac' && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#DCE8E3] space-y-4">
                        <p className="text-sm sm:text-base text-[#122F2A] leading-relaxed">
                          {divyangjanContent.snac.description}
                        </p>
                        <div>
                          <h4 className="text-xs font-mono uppercase tracking-wider text-[#00715D] font-bold mb-2">
                            SNAC Achievements During {divyangjanContent.snac.reportingPeriod}
                          </h4>
                          <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A5D58]">
                            {divyangjanContent.snac.achievements.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('garvse')}
                      aria-expanded={openAccordion === 'garvse'}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EEF6F3] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#00715D] font-bold">
                          {divyangjanContent.garvse.partner}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-[#072D26]">
                          {divyangjanContent.garvse.heading}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5D58] shrink-0 transition-transform ${
                          openAccordion === 'garvse' ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openAccordion === 'garvse' && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#DCE8E3] space-y-4">
                        <p className="text-sm sm:text-base text-[#122F2A] leading-relaxed">
                          {divyangjanContent.garvse.description}
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A5D58]">
                          {divyangjanContent.garvse.highlights.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('shantineer')}
                      aria-expanded={openAccordion === 'shantineer'}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EEF6F3] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#00715D] font-bold">
                          {divyangjanContent.shantineer.since} · {divyangjanContent.shantineer.location} ·{' '}
                          {divyangjanContent.shantineer.reportingPeriod}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-[#072D26]">
                          {divyangjanContent.shantineer.heading}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5D58] shrink-0 transition-transform ${
                          openAccordion === 'shantineer' ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openAccordion === 'shantineer' && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#DCE8E3] space-y-6">
                        <p className="text-sm sm:text-base text-[#122F2A] leading-relaxed">
                          {divyangjanContent.shantineer.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {divyangjanContent.shantineer.milestones.map((m, idx) => (
                            <div
                              key={idx}
                              className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-4"
                            >
                              <p className="font-display text-2xl font-extrabold text-[#00715D] tabular-nums">
                                {m.metric}
                              </p>
                              <p className="mt-1 text-xs font-bold text-[#072D26]">{m.label}</p>
                              <p className="mt-1.5 text-[11px] font-mono text-[#4A5D58]">{m.period}</p>
                            </div>
                          ))}
                        </div>

                        <div>
                          <h4 className="text-xs font-mono uppercase tracking-wider text-[#00715D] font-bold mb-2">
                            Services at Shantineer
                          </h4>
                          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4A5D58]">
                            {divyangjanContent.shantineer.services.map((srv, idx) => (
                              <li key={idx}>{srv}</li>
                            ))}
                          </ul>
                          <p className="mt-3 text-xs text-[#4A5D58]">
                            {divyangjanContent.shantineer.capacityNote}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('om')}
                      aria-expanded={openAccordion === 'om'}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EEF6F3] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#00715D] font-bold">
                          {divyangjanContent.orientationMobility.date} ·{' '}
                          {divyangjanContent.orientationMobility.participants}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-[#072D26]">
                          {divyangjanContent.orientationMobility.heading}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5D58] shrink-0 transition-transform ${
                          openAccordion === 'om' ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openAccordion === 'om' && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#DCE8E3] space-y-3 text-sm text-[#4A5D58]">
                        <p className="text-[#122F2A] leading-relaxed">
                          {divyangjanContent.orientationMobility.description}
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5">
                          {divyangjanContent.orientationMobility.sessions.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ul>
                        <p>{divyangjanContent.orientationMobility.closingNote}</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('amader')}
                      aria-expanded={openAccordion === 'amader'}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EEF6F3] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-mono text-[#00715D] font-bold">
                          {divyangjanContent.amaderVaani.date} · {divyangjanContent.amaderVaani.collaborator}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-extrabold text-[#072D26]">
                          {divyangjanContent.amaderVaani.heading}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5D58] shrink-0 transition-transform ${
                          openAccordion === 'amader' ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openAccordion === 'amader' && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#DCE8E3] space-y-3 text-sm text-[#4A5D58]">
                        <p className="text-[#122F2A] leading-relaxed">
                          {divyangjanContent.amaderVaani.description}
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5">
                          {divyangjanContent.amaderVaani.focusAreas.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                        <p>{divyangjanContent.amaderVaani.closingNote}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-[#EEF6F3] border border-[#00715D]/20 rounded-2xl p-6">
                  <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                    Our Commitment to Disability Inclusion
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                    {divyangjanContent.commitment}
                  </p>
                </div>
              </div>
            );
          })()}

          {/* 3. LIVELIHOOD & SKILL DEVELOPMENT */}
          {activeFocusArea === 'livelihood-skill-development' && (() => {
            const media = getFocusMedia('livelihood-skill-development');
            return (
              <div className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
                      Focus Area 03
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                      {livelihoodContent.title}
                    </h2>
                    <p className="font-accent text-2xl text-[#00715D] font-bold">
                      {livelihoodContent.tagline}
                    </p>
                    <p className="text-base text-[#122F2A] leading-relaxed">
                      {livelihoodContent.intro}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <FocusVisualPlate
                      slug="livelihood-skill-development"
                      title="JSS Dhalai · Tribal Skill Centre · NABARD"
                      imageUrl={media.imageUrl}
                      altText={media.altText}
                    />
                  </div>
                </div>

                <section className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="border-b border-[#DCE8E3] pb-5">
                    <p className="text-xs font-mono text-[#00715D] font-bold">
                      {livelihoodContent.jssDhalai.since} · {livelihoodContent.jssDhalai.ministry}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-[#072D26]">
                      {livelihoodContent.jssDhalai.heading}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#122F2A] leading-relaxed">
                      {livelihoodContent.jssDhalai.description}
                    </p>
                    <p className="mt-3 text-sm text-[#4A5D58] leading-relaxed">
                      {livelihoodContent.jssDhalai.alignment}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00715D] font-bold mb-4">
                      JSS Dhalai – Key Achievements
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {livelihoodContent.jssDhalai.keyAchievements.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-4"
                        >
                          <p className="font-display text-2xl font-extrabold text-[#00715D] tabular-nums">
                            {item.metric}
                          </p>
                          <p className="mt-1.5 text-xs text-[#4A5D58] leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
                    <div className="bg-[#EEF6F3] border border-[#00715D]/15 rounded-2xl p-5">
                      <h4 className="font-display text-base font-extrabold text-[#072D26]">
                        Capacity Building &amp; Community Engagement
                      </h4>
                      <p className="mt-2 text-xs text-[#4A5D58] leading-relaxed">
                        {livelihoodContent.jssDhalai.capacityBuilding}
                      </p>
                    </div>
                    <div className="bg-[#FFF9EB] border border-[#FFC107]/35 rounded-2xl p-5">
                      <h4 className="font-display text-base font-extrabold text-[#072D26]">
                        Livelihood Support &amp; Enterprise Development
                      </h4>
                      <p className="mt-2 text-xs text-[#4A5D58] leading-relaxed">
                        {livelihoodContent.jssDhalai.enterpriseDevelopment}
                      </p>
                    </div>
                    <div className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5">
                      <h4 className="font-display text-base font-extrabold text-[#072D26]">
                        Market Linkages &amp; District Fairs
                      </h4>
                      <p className="mt-2 text-xs text-[#4A5D58] leading-relaxed">
                        {livelihoodContent.jssDhalai.marketLinkages}
                      </p>
                    </div>
                  </div>
                </section>

                <JssCourseTable />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {livelihoodContent.otherProgrammes.map((prog) => (
                    <article
                      key={prog.id}
                      className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-2"
                    >
                      <p className="text-xs font-mono text-[#00715D] font-bold">{prog.sponsor}</p>
                      <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                        {prog.title}
                      </h3>
                      <p className="text-sm text-[#4A5D58] leading-relaxed pt-1">
                        {prog.description}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="bg-[#EEF6F3] border border-[#00715D]/20 rounded-2xl p-6">
                  <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                    Our Livelihood Commitment
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                    {livelihoodContent.commitment}
                  </p>
                </div>
              </div>
            );
          })()}

          {/* 4. ENVIRONMENT */}
          {activeFocusArea === 'environment' && (() => {
            const media = getFocusMedia('environment');
            return (
              <div className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
                      Focus Area 04
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                      {environmentContent.title}
                    </h2>
                    <p className="font-accent text-2xl text-[#00715D] font-bold">
                      {environmentContent.tagline}
                    </p>
                    <p className="text-base text-[#122F2A] leading-relaxed">
                      {environmentContent.intro}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <FocusVisualPlate
                      slug="environment"
                      title="International Day for Biological Diversity 2024"
                      imageUrl={media.imageUrl}
                      altText={media.altText}
                    />
                  </div>
                </div>

                <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="border-b border-[#DCE8E3] pb-5">
                    <p className="text-xs font-mono text-[#00715D] font-bold">
                      {environmentContent.biodiversity2024.date} · Supported by{' '}
                      {environmentContent.biodiversity2024.support}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-[#072D26]">
                      {environmentContent.biodiversity2024.heading}
                    </h3>
                    <p className="mt-2 text-xs text-[#4A5D58]">
                      Venue: {environmentContent.biodiversity2024.venue} · Participation:{' '}
                      {environmentContent.biodiversity2024.volunteers}
                    </p>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[#122F2A] leading-relaxed">
                    {environmentContent.biodiversity2024.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                    {environmentContent.biodiversity2024.sections.map((sec) => (
                      <div
                        key={sec.title}
                        className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5"
                      >
                        <h4 className="font-display text-base font-extrabold text-[#072D26]">
                          {sec.title}
                        </h4>
                        <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">{sec.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* 5, 6, 7: HEALTH / EDUCATION / CARE & PROTECTION OF CHILDREN */}
          {(activeFocusArea === 'health' ||
            activeFocusArea === 'education' ||
            activeFocusArea === 'care-protection-children') &&
            renderFrameworkGap(
              informationGapSections.find((s) => s.id === activeFocusArea)!
            )}

          {/* Dedicated Focus Area Photo Showcase Row (Fixed CMS Slots on Every Focus Area Tab) */}
          {(() => {
            const currentArea = content.focusAreas.find((f) => f.id === activeFocusArea);
            const mainFocusPhoto = getFocusMedia(activeFocusArea);
            const secondaryFocusPhoto = getFocusExtraMedia(activeFocusArea);
            return (
              <section
                aria-label="Focus area visual gallery"
                className="mt-12 bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-5"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DCE8E3] pb-4">
                  <div>
                    <span className="font-accent text-xl text-[#00715D] font-bold">
                      Programme Visual Documentation
                    </span>
                    <h3 className="font-display text-2xl font-extrabold text-[#072D26]">
                      {currentArea?.shortTitle || 'Programme'} — Field Photo Slots
                    </h3>
                  </div>
                  <p className="text-xs text-[#4A5D58]">
                    Upload or update photos via Admin CMS → Photos &amp; Media Library
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <figure className="space-y-2">
                    <FixedPhotoSlot
                      imageUrl={mainFocusPhoto.imageUrl}
                      altText={mainFocusPhoto.altText || `${currentArea?.title || ''} primary photo`}
                      slotTitle={`${currentArea?.shortTitle || 'Focus Area'} — Primary Photo (16:10)`}
                      slotHint={`Assign via Admin CMS → Focus Area: ${currentArea?.shortTitle}`}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-2xl"
                    />
                    {mainFocusPhoto.caption && (
                      <figcaption className="text-xs text-[#4A5D58] font-medium px-1">
                        {mainFocusPhoto.caption}
                      </figcaption>
                    )}
                  </figure>

                  <figure className="space-y-2">
                    <FixedPhotoSlot
                      imageUrl={secondaryFocusPhoto.imageUrl}
                      altText={secondaryFocusPhoto.altText || `${currentArea?.title || ''} secondary field photo`}
                      slotTitle={`${currentArea?.shortTitle || 'Focus Area'} — Field Activity Photo (16:10)`}
                      slotHint={`Assign via Admin CMS → Secondary Photo / Gallery`}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-2xl"
                    />
                    {secondaryFocusPhoto.caption && (
                      <figcaption className="text-xs text-[#4A5D58] font-medium px-1">
                        {secondaryFocusPhoto.caption}
                      </figcaption>
                    )}
                  </figure>
                </div>
              </section>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
