import React from 'react';
import { ArrowRight, ImagePlus } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  aboutContent,
  inspirationContent,
  visionMissionObjectives,
} from '../data/content';
import {
  resolveSlotMedia,
  resolveTeamMemberDisplayName,
  resolveTeamMemberPhoto,
} from '../lib/cmsService';
import { PageRoute } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot, FounderPortraitPlate } from './VisualPlates';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { content, mediaAssets } = useCms();
  const founderMedia = resolveSlotMedia(mediaAssets, 'founder-photo', content.founder.imageUrl);
  const presidentMedia = resolveSlotMedia(
    mediaAssets,
    'president-photo',
    content.president.imageUrl
  );
  const aboutPrimaryMedia = resolveSlotMedia(mediaAssets, 'about-primary-photo');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      {/* Dark Forest Page Hero Banner (Matching Sarathi Subpage Headers) */}
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
            Who We Are · Established 1988
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {aboutContent.heading}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed">
            {aboutContent.subtitle}
          </p>

          <nav aria-label="About VHAT sections" className="mt-7 flex flex-wrap gap-2.5">
            {[
              { id: 'organisation-profile', label: 'Organisation Profile' },
              { id: 'executive-committee', label: 'Executive Committee' },
              { id: 'core-team', label: 'Core Team' },
              { id: 'our-approach', label: 'Our Approach' },
              { id: 'presidents-message', label: "President's Message" },
              { id: 'our-inspiration', label: 'Our Inspiration' },
              { id: 'vision-mission', label: 'Vision, Mission & Objectives' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2 text-xs sm:text-sm font-bold bg-white/10 hover:bg-[#FFC107] text-white hover:text-[#072D26] border border-white/15 rounded-xl transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Section 1: About Us & Registration Details */}
        <section id="organisation-profile" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-[#E3EAE7] shadow-sm space-y-5 text-base text-[#4A5D58] leading-relaxed">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
              History &amp; Institutional Background
            </h2>
            {aboutContent.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <FixedPhotoSlot
              imageUrl={aboutPrimaryMedia.imageUrl}
              altText={aboutPrimaryMedia.altText || 'VHAT institutional history and network'}
              slotTitle="Organisation Profile Photo (4:3)"
              slotHint="Upload in Admin CMS → About Section Main Portrait"
              aspectClass="aspect-[4/3]"
              roundedClass="rounded-3xl shadow-md"
              darkSurface
            />

            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm">
              <h3 className="font-display text-lg font-extrabold text-[#072D26] pb-3 border-b border-[#DCE8E3]">
                Registration &amp; Affiliation Details
              </h3>
              <dl className="mt-4 space-y-4 text-sm">
                {aboutContent.registrationDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-xs text-[#4A5D58]">{detail.label}</dt>
                    <dd className="font-bold text-[#072D26] mt-0.5">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#EEF6F3] border border-[#00715D]/20 rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-base font-extrabold text-[#072D26]">
                Governance &amp; Core Team
              </h3>
              <p className="text-xs text-[#4A5D58] leading-relaxed">
                {aboutContent.governanceNote}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('executive-committee')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] cursor-pointer"
              >
                <span>View Executive Committee &amp; Core Team</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </section>

        {/* Section 1B: Executive Committee Members */}
        <ScrollReveal>
          <section id="executive-committee" className="scroll-mt-24 pt-2 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-accent text-xl text-[#00715D] font-bold">
                  Institutional Governance
                </span>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#072D26]">
                  Executive Committee <span className="text-[#00715D]">Members</span>
                </h2>
                <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                  Governing body office-bearers and committee members guiding VHAT&apos;s mission and statutory accountability in Tripura. Member names, designations, and portraits are managed via Admin CMS.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('core-team')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] self-start cursor-pointer"
              >
                <span>Jump to Core Team Members</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.executiveCommitteeMembers
                .filter((m) => m.isPublished !== false)
                .map((member, idx) => {
                  const slotMedia = resolveTeamMemberPhoto(
                    mediaAssets,
                    member,
                    'exec-committee-',
                    idx
                  );
                  const photoSrc = slotMedia.imageUrl;
                  const displayName = resolveTeamMemberDisplayName(
                    member,
                    slotMedia.mediaTitle,
                    'Executive Member'
                  );
                  const slotNum = String(idx + 1).padStart(2, '0');

                  return (
                    <article
                      key={member.id}
                      className="bg-[#F8F7F2] border border-[#E3EAE7] rounded-3xl p-5 sm:p-6 shadow-sm hover-card-lift flex flex-col items-center text-center"
                    >
                      <div className="w-32 h-40 sm:w-36 sm:h-[172px] rounded-2xl overflow-hidden border border-[#072D26]/20 bg-[#0A3D34] shadow-sm shrink-0">
                        {photoSrc ? (
                          <img
                            src={photoSrc}
                            alt={slotMedia.altText || `${displayName} — ${member.designation}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center px-2 text-center bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2 bg-[#FFC107] text-[#072D26]">
                              <ImagePlus className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <p className="text-[11px] font-bold leading-tight">
                              Photo {slotNum}
                            </p>
                            <p className="text-[10px] mt-0.5 leading-tight text-white/75">
                              Upload in CMS
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="pt-4 space-y-1.5 w-full">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#00715D]">
                          {member.designation}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[#072D26] leading-snug">
                          {displayName}
                        </h3>
                        <p className="text-xs font-semibold text-[#9A6700]">
                          {member.unitOrCommittee}
                        </p>
                        <p className="pt-1 text-xs text-[#4A5D58] leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        </ScrollReveal>

        {/* Section 1C: Core Team Members */}
        <ScrollReveal>
          <section id="core-team" className="scroll-mt-24 pt-2 space-y-8">
            <div className="max-w-2xl">
              <span className="font-accent text-xl text-[#00715D] font-bold">
                Programme &amp; Field Operations
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-[#072D26]">
                Core Team <span className="text-[#00715D]">Members</span>
              </h2>
              <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                Operational coordinators, training directors, rehabilitation leads, and administrative staff delivering VHAT programmes across Tripura districts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.coreTeamMembers
                .filter((m) => m.isPublished !== false)
                .map((member, idx) => {
                  const slotMedia = resolveTeamMemberPhoto(
                    mediaAssets,
                    member,
                    'core-team-',
                    idx
                  );
                  const photoSrc = slotMedia.imageUrl;
                  const displayName = resolveTeamMemberDisplayName(
                    member,
                    slotMedia.mediaTitle,
                    'Core Team Member'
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
                            alt={slotMedia.altText || `${displayName} — ${member.designation}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center px-2 text-center bg-gradient-to-br from-[#EEF6F3] via-[#F8F7F2] to-[#DCE8E3] text-[#072D26]">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2 bg-[#072D26] text-[#FFC107]">
                              <ImagePlus className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <p className="text-[11px] font-bold leading-tight">
                              Photo {slotNum}
                            </p>
                            <p className="text-[10px] mt-0.5 leading-tight text-[#4A5D58]">
                              Upload in CMS
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="pt-4 space-y-1.5 w-full">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#00715D]">
                          {member.designation}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-[#072D26] leading-snug">
                          {displayName}
                        </h3>
                        <p className="text-xs font-semibold text-[#4A5D58]">
                          {member.unitOrCommittee}
                        </p>
                        <p className="pt-1 text-xs text-[#4A5D58] leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        </ScrollReveal>

        {/* Section 2: Our Approach */}
        <ScrollReveal>
          <section id="our-approach" className="scroll-mt-24 pt-4">
            <div className="max-w-2xl mb-8">
              <span className="font-accent text-xl text-[#00715D] font-bold">
                How We Work
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-[#072D26]">
                Our <span className="text-[#00715D]">Approach</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aboutContent.approach.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm hover-card-lift"
                >
                  <p className="text-xs font-mono text-[#00715D] font-bold">
                    {pillar.number}.
                  </p>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#072D26]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Section 3: President's Message (Full Text + Fixed Portrait Slot) */}
        <ScrollReveal>
          <section
            id="presidents-message"
            className="scroll-mt-24 bg-white border border-[#E3EAE7] rounded-3xl p-8 sm:p-12 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <FounderPortraitPlate
                  caption={
                    presidentMedia.caption ||
                    `${content.president.authorTitle}, ${content.president.organization}`
                  }
                  imageUrl={presidentMedia.imageUrl}
                  altText={presidentMedia.altText || content.president.authorTitle}
                  name={content.president.authorTitle}
                  subtitle={content.president.organization}
                />
              </div>

              <div className="lg:col-span-8">
                <span className="font-accent text-xl text-[#00715D] font-bold">
                  Leadership Welcome
                </span>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                  {content.president.title}
                </h2>

                <div className="mt-6 py-6 border-y border-[#DCE8E3] space-y-4 text-base text-[#122F2A] leading-relaxed">
                  {content.president.paragraphs.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'font-bold text-[#072D26]' : ''}>
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#4A5D58]">Warm regards,</p>
                    <p className="mt-1 font-display text-lg font-extrabold text-[#072D26]">
                      {content.president.authorTitle}
                    </p>
                    <p className="text-sm text-[#00715D] font-bold">
                      {content.president.organization}
                    </p>
                  </div>
                  <p className="text-xs text-[#4A5D58] max-w-xs">
                    {content.president.editorialCheckNote}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Section 4: Our Inspiration – Professor Dr. Dilip Kumar Ray */}
        <ScrollReveal>
          <section
            id="our-inspiration"
            className="scroll-mt-24 bg-[#EEF6F3] border border-[#DCE8E3] rounded-3xl p-8 sm:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <FounderPortraitPlate
                  caption={founderMedia.caption || content.founder.imageCaption}
                  imageUrl={founderMedia.imageUrl}
                  altText={founderMedia.altText}
                  name={content.founder.name}
                />
              </div>

              <div className="lg:col-span-8 space-y-5">
                <span className="font-accent text-xl text-[#00715D] font-bold">
                  Founder &amp; Guiding Legacy
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
                  {content.founder.sectionTitle}
                </h2>

                <div className="space-y-4 text-base text-[#122F2A] leading-relaxed">
                  {content.founder.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {inspirationContent.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="bg-white border border-[#DCE8E3] rounded-2xl p-4"
                    >
                      <p className="text-xs text-[#4A5D58]">{item.label}</p>
                      <p className="mt-1 text-sm font-bold text-[#072D26]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Section 5: Vision, Mission & Objectives */}
        <ScrollReveal>
          <section id="vision-mission" className="scroll-mt-24 space-y-10">
            <div className="bg-[#072D26] text-white rounded-3xl p-8 sm:p-10 shadow-xl">
              <span className="font-accent text-xl text-[#FFC107] font-bold">
                Vision Statement
              </span>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold leading-snug text-white max-w-4xl">
                {visionMissionObjectives.vision}
              </p>
              <p className="mt-4 text-xs text-white/75">
                {visionMissionObjectives.visionNote}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E3EAE7] rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-2xl font-extrabold text-[#072D26] pb-4 border-b border-[#DCE8E3]">
                  Mission
                </h2>
                <ul className="mt-5 space-y-4 text-sm sm:text-base text-[#4A5D58] leading-relaxed">
                  {visionMissionObjectives.mission.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#00715D] font-bold mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E3EAE7] rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-2xl font-extrabold text-[#072D26] pb-4 border-b border-[#DCE8E3]">
                  Objectives
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm text-[#4A5D58] leading-relaxed">
                  {visionMissionObjectives.objectives.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#00715D] font-bold mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-sm text-[#4A5D58]">
                Explore how VHAT puts these objectives into practice across seven focus areas.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('focus-areas')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors shadow-md cursor-pointer"
              >
                <span>Explore Focus Areas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};
