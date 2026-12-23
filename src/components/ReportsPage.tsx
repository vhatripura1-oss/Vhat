import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  FileCheck2,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ReportDocumentItem } from '../data/content';
import { resolveSlotMedia } from '../lib/cmsService';
import { PageRoute } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot } from './VisualPlates';

interface ReportsPageProps {
  onNavigate: (page: PageRoute) => void;
}

type ReportFilter = 'All' | ReportDocumentItem['category'];

export const ReportsPage: React.FC<ReportsPageProps> = ({ onNavigate }) => {
  const { content, mediaAssets } = useCms();
  const [filter, setFilter] = useState<ReportFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const bannerMedia = resolveSlotMedia(mediaAssets, 'reports-banner-photo');

  const categories: ReportFilter[] = [
    'All',
    'Legal & Registration',
    'Annual Reports',
    'Audit & Financials',
    'Publications',
  ];

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return content.legalAndReports.filter((doc) => {
      const matchesCat = filter === 'All' || doc.category === filter;
      const matchesQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.issuingAuthority.toLowerCase().includes(q) ||
        doc.period.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [content.legalAndReports, filter, searchQuery]);

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      {/* Dark Forest Hero Header */}
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
              Statutory Governance &amp; Transparency Portal
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Reports &amp; Legal Documents
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              Verified registration credentials, annual programme reports, audited financial statements, and archival issues of{' '}
              <em>Loka Swasthya Sambad</em> for public accountability and institutional partnerships.
            </p>
          </div>

          <div className="lg:col-span-5">
            <FixedPhotoSlot
              imageUrl={bannerMedia.imageUrl}
              altText={bannerMedia.altText || 'VHAT institutional transparency and annual reports'}
              slotTitle="Reports & Legal Header Photo (16:9)"
              slotHint="Upload in Admin CMS → Reports & Legal Page Header Photo"
              aspectClass="aspect-video"
              roundedClass="rounded-3xl shadow-2xl"
              darkSurface
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Statutory Registration Highlights */}
        <ScrollReveal>
          <section aria-labelledby="compliance-summary-heading" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#EEF6F3] border border-[#00715D]/15 rounded-3xl p-6 shadow-sm space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#00715D] text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono font-bold text-[#00715D]">LEGAL STATUS</p>
              <h2 id="compliance-summary-heading" className="font-display text-xl font-extrabold text-[#072D26]">
                Societies Registration Act, 1860
              </h2>
              <p className="text-sm text-[#4A5D58] leading-relaxed">
                Registered on <strong>12 December 1988</strong> as a state-level voluntary organisation and network of NGOs &amp; CBOs in Tripura.
              </p>
            </div>

            <div className="bg-[#FFF9EB] border border-[#FFC107]/35 rounded-3xl p-6 shadow-sm space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#FFC107] text-[#072D26] flex items-center justify-center">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono font-bold text-[#9A6700]">NATIONAL AFFILIATION</p>
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                {content.settings.affiliation}
              </h2>
              <p className="text-sm text-[#4A5D58] leading-relaxed">
                State-level association in Tripura collaborating with The National Trust (SNAC), MSDE (JSS Dhalai), Govt. of Tripura, and NABARD.
              </p>
            </div>

            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 shadow-sm space-y-2.5">
              <div className="w-11 h-11 rounded-2xl bg-[#072D26] text-[#FFC107] flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-mono font-bold text-[#072D26]">TAX &amp; CSR RECORDS</p>
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                12A / 80G / CSR-1 &amp; Audits
              </h2>
              <p className="text-sm text-[#4A5D58] leading-relaxed">
                Certificate numbers and PDF copies are maintained in the Admin Console CMS and linked directly below once uploaded.
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* Filter & Search Toolbar */}
        <section aria-label="Official Documents Download Center" className="space-y-6">
          <div className="bg-white border border-[#E3EAE7] rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter documents by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                    filter === cat
                      ? 'bg-[#072D26] text-[#FFC107] border-[#072D26]'
                      : 'bg-[#F8F7F2] text-[#122F2A] border-[#DCE8E3] hover:bg-[#EEF6F3]'
                  }`}
                >
                  {cat === 'All' ? 'All Documents' : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#4A5D58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reports or certificates..."
                aria-label="Search reports or legal documents"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
              />
            </div>
          </div>

          {filteredDocuments.length === 0 ? (
            <div className="bg-white border border-[#E3EAE7] rounded-3xl p-10 text-center space-y-2">
              <p className="font-display text-lg font-extrabold text-[#072D26]">
                No Matching Documents Found
              </p>
              <p className="text-sm text-[#4A5D58]">
                Clear your search filter or upload new reports and legal certificates from the Admin Console CMS.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDocuments.map((doc) => {
                const hasUrl = Boolean(doc.documentUrl && doc.documentUrl.trim());
                return (
                  <article
                    key={doc.id}
                    className="bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-7 shadow-sm hover-card-lift flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-bold text-[#00715D]">{doc.category}</span>
                        <span className="font-mono text-[#4A5D58]">{doc.period}</span>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-[#EEF6F3] text-[#00715D] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-extrabold text-[#072D26] leading-snug">
                            {doc.title}
                          </h3>
                          <p className="text-xs font-semibold text-[#4A5D58] mt-1">
                            Issuing Authority: {doc.issuingAuthority}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-[#4A5D58] leading-relaxed">{doc.summary}</p>

                      <div className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-3.5 text-xs space-y-1">
                        <p className="text-[#4A5D58]">
                          <strong className="text-[#072D26]">Reference / Coverage:</strong>{' '}
                          {doc.registrationOrRefNo}
                        </p>
                        <p className="text-[#9A6700] font-semibold">{doc.statusLabel}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E3EAE7] flex flex-wrap items-center justify-between gap-3">
                      {hasUrl ? (
                        <a
                          href={doc.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors"
                        >
                          <span>View / Download Document</span>
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('contact')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-extrabold bg-[#EEF6F3] text-[#072D26] rounded-xl hover:bg-[#FFC107] transition-colors cursor-pointer"
                        >
                          <span>Request Official Copy</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Institutional Verification & Registered Office Contact Strip */}
        <section className="bg-[#072D26] text-white rounded-3xl p-6 sm:p-9 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-accent text-xl text-[#FFC107] font-bold">
              Institutional Due Diligence &amp; Verification
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Registered Office &amp; Compliance Desk
            </h2>
            <p className="text-sm text-white/80 leading-relaxed max-w-2xl">
              Government departments, statutory bodies, donor agencies, and CSR partners may contact VHAT&apos;s Agartala headquarters for certified copies of registration records, utilisation certificates, and annual programme documentation.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-5 space-y-3 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{content.settings.registeredAddress}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#FFC107] shrink-0" aria-hidden="true" />
              <span className="font-semibold tabular-nums">{content.settings.contactPhone}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="break-all">
                <p>{content.settings.contactEmail}</p>
                {content.settings.secondaryEmail && <p>{content.settings.secondaryEmail}</p>}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
