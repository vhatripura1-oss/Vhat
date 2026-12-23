import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  divyangjanContent,
  impactMilestones,
  livelihoodContent,
} from '../data/content';
import { resolveSlotMedia } from '../lib/cmsService';
import { PageRoute } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot } from './VisualPlates';

interface ImpactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({ onNavigate }) => {
  const { content, mediaAssets } = useCms();

  const heroMedia = resolveSlotMedia(mediaAssets, 'impact-hero-photo');
  const jssMedia = resolveSlotMedia(mediaAssets, 'impact-jss-photo');
  const divyangjanMedia = resolveSlotMedia(mediaAssets, 'impact-divyangjan-photo');
  const gallery1 = resolveSlotMedia(mediaAssets, 'impact-gallery-1');
  const gallery2 = resolveSlotMedia(mediaAssets, 'impact-gallery-2');
  const gallery3 = resolveSlotMedia(mediaAssets, 'impact-gallery-3');

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
              Verified Programme Outcomes
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Impact &amp; Achievements
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              Every figure presented below comes directly from VHAT&apos;s verified programme records and carries its corresponding reporting period.
            </p>
          </div>
          <div className="lg:col-span-5">
            <FixedPhotoSlot
              imageUrl={heroMedia.imageUrl}
              altText={heroMedia.altText || 'VHAT programme impact and field achievements in Tripura'}
              slotTitle="Impact Hero Photo Slot (16:9)"
              slotHint="Upload in Admin CMS → Impact Page Hero Showcase Photo"
              aspectClass="aspect-video"
              roundedClass="rounded-3xl shadow-2xl"
              darkSurface
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Consolidated Top-Line Metrics */}
        <section
          aria-labelledby="verified-counters-heading"
          className="bg-[#072D26] text-white rounded-3xl p-6 sm:p-10 shadow-xl"
        >
          <h2 id="verified-counters-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
            Headline Verified <span className="text-[#FFC107]">Figures</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {content.impactMetrics.map((stat) => (
              <div
                key={stat.id}
                className="bg-white/5 border border-white/15 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-3xl font-extrabold text-[#FFC107] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-bold text-white">{stat.label}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/15 text-xs text-white/80">
                  <p className="font-mono text-[11px] text-[#FFC107] font-semibold">
                    {stat.reportingPeriod}
                  </p>
                  <p className="mt-0.5">{stat.sourceProgramme}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Programme-by-Programme Breakdown With Dedicated Fixed Photo Slots */}
        <ScrollReveal>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 pb-0">
                <FixedPhotoSlot
                  imageUrl={jssMedia.imageUrl}
                  altText={jssMedia.altText || 'Jan Shikshan Sansthan Dhalai vocational skill training'}
                  slotTitle="JSS Dhalai Programme Photo (16:10)"
                  slotHint="Upload in Admin CMS → Impact Page JSS Dhalai Photo"
                  aspectClass="aspect-[16/10]"
                  roundedClass="rounded-2xl"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div className="border-b border-[#DCE8E3] pb-4">
                  <p className="text-xs font-mono text-[#00715D] font-bold">
                    Reporting Period: 2021–2026 &amp; 2025–26
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#072D26]">
                    Jan Shikshan Sansthan (JSS), Dhalai
                  </h2>
                </div>
                <ul className="space-y-3 text-sm text-[#122F2A]">
                  {livelihoodContent.jssDhalai.keyAchievements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#E3EAE7] last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#4A5D58]">{item.text}</span>
                      <span className="font-display text-lg font-extrabold text-[#00715D] tabular-nums shrink-0">
                        {item.metric}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm flex flex-col">
              <div className="p-4 pb-0">
                <FixedPhotoSlot
                  imageUrl={divyangjanMedia.imageUrl}
                  altText={divyangjanMedia.altText || 'Shantineer Half Way Home and SNAC Tripura activities'}
                  slotTitle="Shantineer & SNAC Tripura Photo (16:10)"
                  slotHint="Upload in Admin CMS → Impact Page Shantineer & SNAC Photo"
                  aspectClass="aspect-[16/10]"
                  roundedClass="rounded-2xl"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div className="border-b border-[#DCE8E3] pb-4">
                  <p className="text-xs font-mono text-[#00715D] font-bold">
                    Reporting Period: {divyangjanContent.shantineer.reportingPeriod} &amp;{' '}
                    {divyangjanContent.snac.reportingPeriod}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#072D26]">
                    Shantineer, SNAC Tripura &amp; GarvSe
                  </h2>
                </div>
                <ul className="space-y-3 text-sm text-[#122F2A]">
                  {divyangjanContent.shantineer.milestones.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#E3EAE7]"
                    >
                      <span className="text-[#4A5D58]">
                        {item.label} <span className="font-mono text-[11px]">({item.period})</span>
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#00715D] tabular-nums shrink-0">
                        {item.metric}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#E3EAE7]">
                    <span className="text-[#4A5D58]">
                      Persons with disabilities selected for entrepreneurship &amp; vocational training under GarvSe
                    </span>
                    <span className="font-display text-lg font-extrabold text-[#00715D] tabular-nums shrink-0">
                      68
                    </span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4">
                    <span className="text-[#4A5D58]">
                      Legal Guardianship Certificates facilitated across North, South &amp; Unakoti LLCs (2025–26)
                    </span>
                    <span className="font-display text-lg font-extrabold text-[#00715D] tabular-nums shrink-0">
                      4
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Field Impact Photo Gallery Strip (3 Fixed 4:3 Photo Slots) */}
        <ScrollReveal>
          <section aria-labelledby="impact-photo-showcase-heading" className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="font-accent text-xl text-[#00715D] font-bold">
                Visual Impact Highlights
              </span>
              <h2 id="impact-photo-showcase-heading" className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                Field Action &amp; Beneficiary Showcase
              </h2>
              <p className="mt-1.5 text-sm text-[#4A5D58]">
                Fixed gallery slots for verified VHAT programme photographs — assign photos from Admin CMS under Impact Page Milestone Field Photos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  media: gallery1,
                  title: 'Milestone Field Photo 1',
                  fallbackTitle: 'JSS Dhalai Training & Saras Fair',
                },
                {
                  media: gallery2,
                  title: 'Milestone Field Photo 2',
                  fallbackTitle: 'IEPVD Orientation & Mobility / SNAC',
                },
                {
                  media: gallery3,
                  title: 'Milestone Field Photo 3',
                  fallbackTitle: 'Biodiversity & Community Outreach',
                },
              ].map((slot, idx) => (
                <figure key={idx} className="space-y-2.5">
                  <FixedPhotoSlot
                    imageUrl={slot.media.imageUrl}
                    altText={slot.media.altText || slot.fallbackTitle}
                    slotTitle={`${slot.title} (4:3)`}
                    slotHint={`Upload in Admin CMS → ${slot.title}`}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-2xl"
                  />
                  {(slot.media.caption || slot.media.altText) && (
                    <figcaption className="text-xs font-semibold text-[#4A5D58] px-1">
                      {slot.media.caption || slot.media.altText}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Chronological Milestones Timeline */}
        <ScrollReveal>
          <section aria-labelledby="milestones-timeline-heading" className="pt-2">
            <div className="max-w-2xl mb-8">
              <span className="font-accent text-xl text-[#00715D] font-bold">
                Chronological Milestones
              </span>
              <h2
                id="milestones-timeline-heading"
                className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]"
              >
                Institutional &amp; Programme Timeline (1988–2026)
              </h2>
            </div>

            <div className="space-y-4">
              {impactMilestones.map((milestone) => (
                <article
                  key={milestone.id}
                  className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-sm font-bold text-[#00715D]">
                      {milestone.dateLabel}
                    </p>
                    <p className="text-xs text-[#4A5D58]">{milestone.programme}</p>
                    <p className="text-[11px] font-mono text-[#072D26] font-semibold">
                      Period: {milestone.reportingPeriod}
                    </p>
                  </div>
                  <div className="lg:col-span-9 space-y-3">
                    <h3 className="font-display text-xl font-extrabold text-[#072D26]">
                      {milestone.title}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4A5D58] leading-relaxed">
                      {milestone.details.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-end">
              <button
                type="button"
                onClick={() => onNavigate('focus-areas')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors shadow-md cursor-pointer"
              >
                <span>Explore Focus Area Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};
