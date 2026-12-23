import React, { useState } from 'react';
import { ChevronRight, Globe, Lock, Mail, MapPin, Phone, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { FocusAreaSlug, editorialChecklist } from '../data/content';
import { siteSettings } from '../data/siteSettings';
import { resolveSlotMedia } from '../lib/cmsService';
import { PageRoute } from './Header';
import { VhatLogoMark } from './VisualPlates';

interface FooterProps {
  onNavigate: (page: PageRoute, focusArea?: FocusAreaSlug, sectionId?: string) => void;
}

const SectionHeadingRule: React.FC = () => (
  <div className="flex items-center gap-1.5 mt-2.5" aria-hidden="true">
    <span className="h-[3px] w-10 rounded-full bg-[#FFC107]" />
    <span className="h-[3px] w-2.5 rounded-full bg-[#00715D]" />
    <span className="h-[3px] w-1.5 rounded-full bg-[#00715D]" />
  </div>
);

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [infoModal, setInfoModal] = useState<'reports' | 'privacy' | 'editorial' | null>(null);
  const { content, mediaAssets } = useCms();

  const logoSlotMedia = resolveSlotMedia(mediaAssets, 'site-logo');
  const resolvedLogoUrl = content.settings.logoUrl || logoSlotMedia.imageUrl;

  return (
    <>
      <footer className="bg-[#072D26] text-white relative overflow-hidden pt-16 pb-12 border-t-4 border-[#FFC107]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
            {/* Brand & Legal Status */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="flex items-center gap-3.5 group"
              >
                <div className="w-16 h-16 rounded-full shrink-0 flex items-center justify-center bg-transparent transition-transform duration-300 group-hover:scale-105">
                  <VhatLogoMark
                    className="w-full h-full object-contain"
                    logoUrl={resolvedLogoUrl}
                    altText={logoSlotMedia.altText || content.settings.orgName}
                    variant="dark"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white leading-tight tracking-tight">
                    Voluntary Health Association{' '}
                    <span className="text-[#FFC107]">of Tripura</span>
                  </h3>
                  <p className="font-accent text-lg text-[#FFC107] font-bold mt-1">
                    “{content.settings.tagline}”
                  </p>
                </div>
              </a>

              <p className="text-sm text-white/75 leading-relaxed">
                {content.settings.orgName} is a state-level network of NGOs and CBOs advancing health, education, disability inclusion, livelihoods, and environmental sustainability in Tripura since 1988.
              </p>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 leading-relaxed">
                <strong className="text-[#FFC107]">Registration &amp; Affiliation: </strong>
                {content.settings.registrationText} · Affiliated to {content.settings.affiliation}.
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00715D] hover:bg-[#FFC107] text-white hover:text-[#072D26] text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Admin Console CMS</span>
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 lg:col-start-6">
              <h4 className="font-display text-lg font-bold text-white">Quick Links</h4>
              <SectionHeadingRule />
              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {[
                  { label: 'Home', page: 'home' as PageRoute },
                  { label: 'About VHAT', page: 'about' as PageRoute },
                  { label: 'Focus Areas', page: 'focus-areas' as PageRoute },
                  { label: 'Impact & Achievements', page: 'impact' as PageRoute },
                  { label: 'Reports & Legal', page: 'reports' as PageRoute },
                  { label: 'Stories & Blog', page: 'stories' as PageRoute },
                  { label: 'Donate & Campaigns', page: 'donate' as PageRoute },
                  { label: 'News & Events', page: 'news' as PageRoute },
                  { label: 'Contact', page: 'contact' as PageRoute },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="inline-flex items-center gap-2 hover:text-[#FFC107] transition-colors text-left cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Focus Areas & Resources */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-lg font-bold text-white">Focus Areas &amp; Records</h4>
              <SectionHeadingRule />
              <ul className="mt-6 space-y-2.5 text-sm text-white/80">
                {content.focusAreas.map((area) => (
                  <li key={area.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('focus-areas', area.id)}
                      className="inline-flex items-center gap-2 hover:text-[#FFC107] transition-colors text-left cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                      <span>
                        {area.shortTitle}
                        {area.status === 'framework' ? ' (Framework)' : ''}
                      </span>
                    </button>
                  </li>
                ))}
                <li className="pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('reports')}
                    className="inline-flex items-center gap-2 text-[#FFC107] hover:text-white transition-colors text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Reports &amp; Legal Documents</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('privacy')}
                    className="inline-flex items-center gap-2 hover:text-[#FFC107] transition-colors text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                    <span>Privacy &amp; Safeguarding</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('editorial')}
                    className="inline-flex items-center gap-2 hover:text-[#FFC107] transition-colors text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                    <span>Editorial Checklist</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Get In Touch */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-lg font-bold text-white">Get In Touch</h4>
              <SectionHeadingRule />
              <div className="mt-6 space-y-4 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{content.settings.registeredAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-white tabular-nums">
                    {content.settings.contactPhone}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="break-all space-y-0.5">
                    <p>{content.settings.contactEmail}</p>
                    {content.settings.secondaryEmail && (
                      <p className="text-white/80">{content.settings.secondaryEmail}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{content.settings.website}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-white/75">
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-white">
                © Copyright VHA Tripura. All Rights Reserved
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/70">
                <span>Registered {siteSettings.registrationDate}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="text-[#FFC107] hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  Manage Content &amp; Photos in Admin CMS →
                </button>
              </div>
            </div>

            <div className="bg-white text-[#072D26] rounded-2xl px-4 py-2.5 shadow-md flex items-center gap-3 border border-white/20">
              <img
                src="/assets/aistudio/Screenshot_2026-12-14_230016_96baa88f.png"
                alt="SEVA Emblem"
                className="w-10 h-10 object-contain shrink-0"
              />
              <div className="flex flex-col justify-center">
                <img
                  src="/assets/aistudio/Screenshot_2026-12-14_230044_219743b9.png"
                  alt="SEVA — Sustainable Ecology & Village Advancement"
                  className="h-7 w-auto object-contain object-left"
                />
                <span className="text-[11px] font-bold text-[#072D26] mt-0.5 leading-tight">
                  Designed by SEVA Tech Supports Program
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-white text-[#122F2A] border border-[#DCE8E3] rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E3EAE7]">
              <h3 id="footer-modal-title" className="font-display text-xl font-extrabold text-[#072D26]">
                {infoModal === 'reports' && 'Annual Reports & Resources'}
                {infoModal === 'privacy' && 'Privacy Policy & Safeguarding Notice'}
                {infoModal === 'editorial' && 'Editorial Checks Before Publication'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close dialog"
                className="p-2 rounded-full text-[#4A5D58] hover:bg-[#EEF6F3] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 text-sm text-[#4A5D58] leading-relaxed space-y-3">
              {infoModal === 'reports' && (
                <>
                  <p>
                    VHAT Annual Reports and archival issues of <em>Loka Swasthya Sambad</em> are being compiled for digital upload.
                  </p>
                  <p>
                    Verified programme summaries for JSS Dhalai (2025–26), SNAC Tripura (2025–26), and Shantineer Half Way Home (as of March 2026) are currently available on the Impact &amp; Focus Areas pages.
                  </p>
                </>
              )}
              {infoModal === 'privacy' && (
                <>
                  <p>
                    In accordance with VHAT&apos;s Care &amp; Protection of Children and Divyangjan safeguarding standards, sensitive case details and identifiable information about children or rehabilitation residents are never published on this website.
                  </p>
                  <p>
                    Official privacy policy documentation and legal registration details will be linked here upon final organisational review.
                  </p>
                </>
              )}
              {infoModal === 'editorial' && (
                <>
                  <p className="text-xs text-[#072D26] font-bold">
                    The following items require confirmation or additional source material before public launch:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-xs">
                    {editorialChecklist.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E3EAE7] flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-5 py-2.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
