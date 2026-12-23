import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  HeartHandshake,
  Lock,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { FocusAreaSlug } from '../data/content';
import { resolveSlotMedia } from '../lib/cmsService';
import { VhatLogoMark } from './VisualPlates';

export type PageRoute =
  | 'home'
  | 'about'
  | 'focus-areas'
  | 'impact'
  | 'reports'
  | 'stories'
  | 'donate'
  | 'news'
  | 'contact'
  | 'admin';

interface HeaderProps {
  currentPage: PageRoute;
  activeFocusArea?: FocusAreaSlug;
  onNavigate: (page: PageRoute, focusArea?: FocusAreaSlug, sectionId?: string) => void;
}

const aboutDropdownItems: { label: string; page: PageRoute; sectionId?: string }[] = [
  { label: 'About Us & Registration', page: 'about', sectionId: 'organisation-profile' },
  { label: 'Executive Committee & Core Team', page: 'about', sectionId: 'executive-committee' },
  { label: 'Our Approach', page: 'about', sectionId: 'our-approach' },
  { label: "President's Message", page: 'about', sectionId: 'presidents-message' },
  { label: 'Our Inspiration – Prof. Dr. Dilip Kumar Ray', page: 'about', sectionId: 'our-inspiration' },
  { label: 'Vision, Mission & Objectives', page: 'about', sectionId: 'vision-mission' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  activeFocusArea,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'about' | 'focus' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<'about' | 'focus' | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { content, mediaAssets } = useCms();

  const logoSlotMedia = resolveSlotMedia(mediaAssets, 'site-logo');
  const resolvedLogoUrl = content.settings.logoUrl || logoSlotMedia.imageUrl;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (page: PageRoute, focusArea?: FocusAreaSlug, sectionId?: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileExpanded(null);
    onNavigate(page, focusArea, sectionId);
  };

  const phoneClean = content.settings.contactPhone.replace(/[^\d+]/g, '');
  const hasRealPhone = !content.settings.contactPhone.startsWith('[') && phoneClean.length >= 6;
  const hasRealEmail = !content.settings.contactEmail.startsWith('[') && content.settings.contactEmail.includes('@');

  return (
    <>
      {/* Top Utility Bar (Matching Sarathi Sanstha #072D26 strip) */}
      <div className="hidden md:block bg-[#072D26] text-white/90 text-xs py-2 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[11px] sm:text-xs">
            {hasRealEmail ? (
              <a
                href={`mailto:${content.settings.contactEmail}`}
                className="flex items-center gap-1.5 hover:text-[#FFC107] transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
                <span>{content.settings.contactEmail}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="flex items-center gap-1.5 hover:text-[#FFC107] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
                <span>{content.settings.contactEmail}</span>
              </button>
            )}

            <span className="text-white/25 hidden sm:inline" aria-hidden="true">|</span>

            {hasRealPhone ? (
              <a
                href={`tel:${phoneClean}`}
                className="flex items-center gap-1.5 hover:text-[#FFC107] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
                <span className="font-semibold text-white">{content.settings.contactPhone}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="flex items-center gap-1.5 hover:text-[#FFC107] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
                <span>{content.settings.contactPhone}</span>
              </button>
            )}
          </div>

          <div className="hidden xl:flex items-center gap-2 text-xs text-white/85">
            <HeartHandshake className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
            <span>Agartala, West Tripura · Affiliated to {content.settings.affiliation}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ml-auto text-[11px]">
            <button
              type="button"
              onClick={() => handleSelect('about', undefined, 'organisation-profile')}
              className="inline-flex items-center gap-1.5 text-[#FFC107] hover:text-white transition-colors font-semibold whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Societies Act, 1860</span>
            </button>

            <span className="text-white/25" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleSelect('admin')}
              title="Admin Console CMS"
              className="text-white/85 hover:text-[#FFC107] transition-colors flex items-center gap-1.5 font-semibold whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#FFC107]" aria-hidden="true" />
              <span>Admin CMS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Two-Tier Header (Matching Sarathi Sanstha white top band + mint nav bar) */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-md border-b border-[#DCE6E2]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5 sm:py-3.5 gap-3 sm:gap-4">
            {/* Brand Lockup */}
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('home');
              }}
              className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1 lg:flex-initial group"
            >
              <div className="w-11 h-11 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_4px_10px_rgba(7,45,38,0.12)]">
                <VhatLogoMark
                  className="w-full h-full object-contain"
                  logoUrl={resolvedLogoUrl}
                  altText={logoSlotMedia.altText || content.settings.orgName}
                  variant="light"
                />
              </div>

              <div className="flex flex-col justify-center min-w-0">
                <span className="font-display text-base sm:text-[22px] lg:text-[28px] xl:text-[32px] font-extrabold tracking-tight text-[#072D26] leading-tight truncate">
                  Voluntary Health{' '}
                  <span className="text-[#00715D] group-hover:text-[#072D26] transition-colors">
                    Association of Tripura (VHAT)
                  </span>
                </span>
                <div className="flex items-center gap-2 mt-0.5 sm:mt-1 min-w-0">
                  <span className="hidden sm:inline-block w-7 h-0.5 rounded-full bg-[#FFC107] shrink-0" />
                  <span className="font-accent text-xs sm:text-lg lg:text-[21px] text-[#00715D] font-bold tracking-wide leading-none truncate">
                    “{content.settings.tagline}”
                  </span>
                </div>
              </div>
            </a>

            {/* Right Action CTA + Mobile Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleSelect('donate')}
                className="hidden sm:inline-flex btn-shimmer font-template items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#FFC107] hover:bg-[#00715D] text-[#072D26] hover:text-white text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Donate Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-menu"
                className="lg:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-[#072D26] text-[#FFC107] hover:bg-[#00715D] hover:text-white transition-colors shadow-sm cursor-pointer shrink-0"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                <span className="text-xs font-extrabold tracking-wide">
                  {mobileOpen ? 'Close' : 'Menu'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Menubar Row (Matching Sarathi's Mint Gradient Bar & Pill Hover Links) */}
        <div className="hidden lg:block border-t border-[#DCE6E2] bg-gradient-to-r from-[#EEF6F3] via-[#F5FAF7] to-[#EEF6F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              ref={navRef}
              aria-label="Main Navigation"
              className="flex items-center justify-center xl:justify-start gap-0.5 xl:gap-1 py-2 font-template"
            >
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('home');
                }}
                aria-current={currentPage === 'home' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'home' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Home
              </a>

              {/* About Dropdown */}
              <div
                className="relative group animate-nav-fade"
                style={{ animationDelay: '35ms' }}
                onMouseEnter={() => setOpenMenu('about')}
                onMouseLeave={() => setOpenMenu((p) => (p === 'about' ? null : p))}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === 'about'}
                  onClick={() => setOpenMenu((p) => (p === 'about' ? null : 'about'))}
                  className={`nav-menu-link inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 cursor-pointer ${
                    currentPage === 'about' ? 'nav-menu-link--active' : 'text-[#072D26]'
                  }`}
                >
                  <span>About VHAT</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      openMenu === 'about' ? 'rotate-180' : 'group-hover:rotate-180'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  role="menu"
                  aria-label="About VHAT submenu"
                  className={`absolute left-0 top-full pt-2 z-50 min-w-[290px] transition-all duration-200 origin-top-left ${
                    openMenu === 'about'
                      ? 'visible opacity-100 scale-100 translate-y-0'
                      : 'invisible opacity-0 scale-95 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0'
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-2xl border-2 border-[#00715D]/15 py-2 overflow-hidden">
                    {aboutDropdownItems.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelect(item.page, undefined, item.sectionId)}
                        className="w-full text-left block px-5 py-3 text-[14px] font-extrabold font-template text-[#072D26] hover:bg-[#00715D] hover:text-[#FFC107] hover:pl-6 transition-all duration-200 whitespace-nowrap cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Focus Areas Dropdown */}
              <div
                className="relative group animate-nav-fade"
                style={{ animationDelay: '70ms' }}
                onMouseEnter={() => setOpenMenu('focus')}
                onMouseLeave={() => setOpenMenu((p) => (p === 'focus' ? null : p))}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === 'focus'}
                  onClick={() => setOpenMenu((p) => (p === 'focus' ? null : 'focus'))}
                  className={`nav-menu-link inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 cursor-pointer ${
                    currentPage === 'focus-areas' ? 'nav-menu-link--active' : 'text-[#072D26]'
                  }`}
                >
                  <span>Focus Areas</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      openMenu === 'focus' ? 'rotate-180' : 'group-hover:rotate-180'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  role="menu"
                  aria-label="Focus Areas submenu"
                  className={`absolute left-0 top-full pt-2 z-50 min-w-[285px] transition-all duration-200 origin-top-left ${
                    openMenu === 'focus'
                      ? 'visible opacity-100 scale-100 translate-y-0'
                      : 'invisible opacity-0 scale-95 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0'
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-2xl border-2 border-[#00715D]/15 py-2 overflow-hidden">
                    {content.focusAreas.map((area) => {
                      const selected = currentPage === 'focus-areas' && activeFocusArea === area.id;
                      return (
                        <button
                          key={area.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handleSelect('focus-areas', area.id)}
                          className={`w-full text-left block px-5 py-3 text-[14px] font-extrabold font-template transition-all duration-200 whitespace-nowrap cursor-pointer ${
                            selected
                              ? 'bg-[#072D26] text-[#FFC107]'
                              : 'text-[#072D26] hover:bg-[#00715D] hover:text-[#FFC107] hover:pl-6'
                          }`}
                        >
                          {area.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <a
                href="#/impact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('impact');
                }}
                style={{ animationDelay: '105ms' }}
                aria-current={currentPage === 'impact' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'impact' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Impact &amp; Achievements
              </a>

              <a
                href="#/reports"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('reports');
                }}
                style={{ animationDelay: '140ms' }}
                aria-current={currentPage === 'reports' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'reports' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Reports &amp; Legal
              </a>

              <a
                href="#/stories"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('stories');
                }}
                style={{ animationDelay: '175ms' }}
                aria-current={currentPage === 'stories' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'stories' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Stories &amp; Blog
              </a>

              <a
                href="#/news"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('news');
                }}
                style={{ animationDelay: '210ms' }}
                aria-current={currentPage === 'news' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'news' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                News &amp; Events
              </a>

              <a
                href="#/donate"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('donate');
                }}
                style={{ animationDelay: '245ms' }}
                aria-current={currentPage === 'donate' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'donate' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Donate
              </a>

              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('contact');
                }}
                style={{ animationDelay: '280ms' }}
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-[13.5px] xl:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'contact' ? 'nav-menu-link--active' : 'text-[#072D26]'
                }`}
              >
                Contact
              </a>

              <a
                href="#/admin"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('admin');
                }}
                title="Admin Console CMS"
                aria-current={currentPage === 'admin' ? 'page' : undefined}
                className={`nav-menu-link animate-nav-fade ml-auto inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-[13px] font-extrabold tracking-wide whitespace-nowrap shrink-0 ${
                  currentPage === 'admin' ? 'nav-menu-link--active' : 'text-[#00715D]'
                }`}
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Admin CMS</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Mobile Drawer (Matching Sarathi #072D26 Dark Drawer) */}
        {mobileOpen && (
          <div
            id="mobile-navigation-menu"
            className="lg:hidden bg-[#072D26] text-white border-t border-white/10 px-4 pt-3 pb-10 shadow-2xl font-template max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('home');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'home'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Home
              </a>

              {/* Mobile About Accordion */}
              <div className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileExpanded((p) => (p === 'about' ? null : 'about'))}
                  aria-expanded={mobileExpanded === 'about'}
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 text-base font-extrabold rounded-xl transition-colors cursor-pointer ${
                    currentPage === 'about'
                      ? 'bg-[#0A3D34] text-[#FFC107]'
                      : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                  }`}
                >
                  <span>About VHAT</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'about' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileExpanded === 'about' && (
                  <div className="pl-4 pb-2 space-y-1">
                    {aboutDropdownItems.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleSelect(item.page, undefined, item.sectionId)}
                        className="w-full text-left min-h-[44px] flex items-center px-4 py-2.5 rounded-lg text-sm font-bold text-white/85 hover:bg-[#00715D] hover:text-[#FFC107] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Focus Areas Accordion */}
              <div className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileExpanded((p) => (p === 'focus' ? null : 'focus'))}
                  aria-expanded={mobileExpanded === 'focus'}
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 text-base font-extrabold rounded-xl transition-colors cursor-pointer ${
                    currentPage === 'focus-areas'
                      ? 'bg-[#0A3D34] text-[#FFC107]'
                      : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                  }`}
                >
                  <span>Focus Areas</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'focus' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileExpanded === 'focus' && (
                  <div className="pl-4 pb-2 space-y-1">
                    {content.focusAreas.map((area) => {
                      const selected =
                        currentPage === 'focus-areas' && activeFocusArea === area.id;
                      return (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => handleSelect('focus-areas', area.id)}
                          className={`w-full text-left min-h-[44px] flex items-center px-4 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#00715D] text-[#FFC107]'
                              : 'text-white/85 hover:bg-[#00715D] hover:text-[#FFC107]'
                          }`}
                        >
                          {area.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <a
                href="#/impact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('impact');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'impact'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Impact &amp; Achievements
              </a>

              <a
                href="#/reports"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('reports');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'reports'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Reports &amp; Legal Documents
              </a>

              <a
                href="#/stories"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('stories');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'stories'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Stories &amp; Blog
              </a>

              <a
                href="#/news"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('news');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'news'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                News &amp; Events
              </a>

              <a
                href="#/donate"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('donate');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'donate'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Donate &amp; Campaigns
              </a>

              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect('contact');
                }}
                className={`min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-extrabold transition-colors ${
                  currentPage === 'contact'
                    ? 'bg-[#00715D] text-[#FFC107]'
                    : 'text-white/95 hover:bg-[#00715D] hover:text-[#FFC107]'
                }`}
              >
                Contact
              </a>

              <div className="pt-4 mt-3 border-t border-white/15 space-y-3">
                <button
                  type="button"
                  onClick={() => handleSelect('donate')}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFC107] text-[#072D26] text-sm font-extrabold cursor-pointer"
                >
                  <span>Donate &amp; Support Campaigns</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/80 px-1">
                  <span className="truncate">{content.settings.contactPhone}</span>
                  <button
                    type="button"
                    onClick={() => handleSelect('admin')}
                    className="text-[#FFC107] font-bold underline cursor-pointer"
                  >
                    Admin Login
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
