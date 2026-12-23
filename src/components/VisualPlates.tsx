import React, { useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { FocusAreaSlug } from '../data/content';
import { siteSettings } from '../data/siteSettings';

export const VhatLogoMark: React.FC<{
  className?: string;
  logoUrl?: string;
  altText?: string;
  variant?: 'light' | 'dark';
}> = ({ className = 'w-12 h-12', logoUrl, altText, variant = 'light' }) => {
  const [imgError, setImgError] = useState(false);

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={altText || siteSettings.logo.altText}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-contain rounded-full`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={altText || siteSettings.logo.altText}
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke={variant === 'dark' ? '#FFC107' : '#00715D'}
        strokeWidth="2.5"
        strokeDasharray="4 3"
      />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill={variant === 'dark' ? '#0A3D34' : '#EEF6F3'}
      />
      <path
        d="M32 18V46M19 32H45"
        stroke={variant === 'dark' ? '#FFC107' : '#00715D'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="32"
        r="7"
        fill={variant === 'dark' ? '#072D26' : '#FFFFFF'}
        stroke={variant === 'dark' ? '#FFC107' : '#FFC107'}
        strokeWidth="2.5"
      />
    </svg>
  );
};

export const FixedPhotoSlot: React.FC<{
  imageUrl?: string;
  altText: string;
  slotTitle: string;
  slotHint?: string;
  aspectClass?: string;
  roundedClass?: string;
  className?: string;
  darkSurface?: boolean;
}> = ({
  imageUrl,
  altText,
  slotTitle,
  slotHint = 'Upload or assign photo in Admin CMS (#/admin)',
  aspectClass = 'aspect-[4/3]',
  roundedClass = 'rounded-2xl',
  className = '',
  darkSurface = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(imageUrl && imageUrl.trim() && !imgError);

  return (
    <div
      className={`relative w-full ${aspectClass} ${roundedClass} overflow-hidden border ${
        darkSurface
          ? 'border-white/15 bg-[#0A3D34]'
          : 'border-[#DCE8E3] bg-[#EEF6F3]'
      } group ${className}`}
    >
      {showPhoto ? (
        <img
          src={imageUrl}
          alt={altText}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-5 text-center ${
            darkSurface
              ? 'bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white'
              : 'bg-gradient-to-br from-[#EEF6F3] via-[#F8F7F2] to-[#DCE8E3] text-[#072D26]'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-2.5 shadow-sm ${
              darkSurface
                ? 'bg-[#FFC107] text-[#072D26]'
                : 'bg-[#072D26] text-[#FFC107]'
            }`}
          >
            <ImagePlus className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-display text-sm font-extrabold leading-snug">
            {slotTitle}
          </span>
          <span
            className={`mt-1 text-[11px] leading-relaxed max-w-[26ch] ${
              darkSurface ? 'text-white/75' : 'text-[#4A5D58]'
            }`}
          >
            {slotHint}
          </span>
        </div>
      )}
    </div>
  );
};

export const HeroVisualPlate: React.FC<{
  imageUrl?: string;
  altText?: string;
  caption?: string;
}> = ({ imageUrl, altText, caption }) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(imageUrl && imageUrl.trim() && !imgError);

  return (
    <figure className="w-full flex flex-col">
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-2 border-white/20 bg-[#0A3D34] shadow-2xl">
        {showPhoto ? (
          <img
            src={imageUrl}
            alt={altText || 'Voluntary Health Association of Tripura community work'}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 640 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
            role="img"
            aria-label="Illustration representing community health, Tripura hills, and inclusive development"
          >
            <rect width="640" height="360" fill="#0A3D34" />
            <circle cx="515" cy="86" r="48" fill="#FFC107" fillOpacity="0.22" />
            <circle cx="515" cy="86" r="28" fill="#FFC107" fillOpacity="0.45" />
            <path
              d="M0 240C105 190 215 205 320 232C430 260 535 178 640 205V360H0V240Z"
              fill="#00715D"
              fillOpacity="0.55"
            />
            <path
              d="M0 278C135 235 265 268 380 245C490 222 570 258 640 232V360H0V278Z"
              fill="#072D26"
              fillOpacity="0.92"
            />
            <g stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 4">
              <line x1="150" y1="128" x2="290" y2="96" />
              <line x1="290" y1="96" x2="430" y2="148" />
              <line x1="150" y1="128" x2="310" y2="178" />
            </g>
            <circle cx="150" cy="128" r="22" fill="#072D26" stroke="#FFC107" strokeWidth="2.5" />
            <path d="M150 118V138M140 128H160" stroke="#FFC107" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="290" cy="96" r="16" fill="#00715D" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="430" cy="148" r="16" fill="#00715D" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="310" cy="178" r="18" fill="#FFC107" />
            <path
              d="M303 178L308 183L318 173"
              stroke="#072D26"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#072D26]/95 via-[#072D26]/70 to-transparent px-5 py-4 text-white">
          <p className="text-[11px] font-mono tracking-wider uppercase text-[#FFC107]">
            Hero Photo Slot · Registered 12 December 1988
          </p>
          <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white/95 line-clamp-1">
            {caption ||
              'State-level network of NGOs, CBOs, health activists, and community programmes across Tripura'}
          </p>
        </div>
      </div>
    </figure>
  );
};

export const FounderPortraitPlate: React.FC<{
  caption: string;
  imageUrl?: string;
  altText?: string;
  name?: string;
  subtitle?: string;
}> = ({
  caption,
  imageUrl,
  altText,
  name = 'Prof. Dr. Dilip Kumar Ray',
  subtitle = 'Ph.D. (1973) · Public Health Scholar & Founder',
}) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(imageUrl && imageUrl.trim() && !imgError);

  return (
    <figure className="w-full">
      <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#DCE8E3] bg-[#EEF6F3]">
        {showPhoto ? (
          <img
            src={imageUrl}
            alt={altText || caption}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#072D26] to-[#005B4B] flex flex-col items-center justify-center p-6 text-center text-white">
            <span className="w-20 h-20 rounded-full bg-[#FFC107] text-[#072D26] font-display text-3xl font-extrabold flex items-center justify-center shadow-lg">
              {name.trim().charAt(0).toUpperCase()}
            </span>
            <p className="mt-4 font-display text-base font-extrabold text-white">{name}</p>
            <p className="mt-1 text-xs text-white/75">{subtitle}</p>
            <p className="mt-3 text-[11px] font-mono text-[#FFC107]">
              Portrait Slot · Upload in Admin CMS
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs italic text-[#4A5D58] leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
};

export const FocusVisualPlate: React.FC<{
  slug: FocusAreaSlug;
  title: string;
  imageUrl?: string;
  altText?: string;
}> = ({ slug, title, imageUrl, altText }) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && imageUrl.trim() && !imgError) {
    return (
      <div className="rounded-2xl border border-[#DCE8E3] overflow-hidden bg-[#EEF6F3] shadow-sm">
        <div className="aspect-[16/10] w-full">
          <img
            src={imageUrl}
            alt={altText || title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  const labelMap: Record<FocusAreaSlug, string> = {
    'networking-advocacy': 'CSO & POLICY NETWORKS',
    'welfare-of-divyangjans': 'INCLUSION & REHABILITATION',
    'livelihood-skill-development': 'SKILLS & ENTERPRISE',
    environment: 'BIODIVERSITY ACTION',
    health: 'PREVENTIVE & CURATIVE CARE',
    education: 'ELEMENTARY & INCLUSIVE LEARNING',
    'care-protection-children': 'CHILD RIGHTS & PROTECTION',
  };

  return (
    <div
      className="aspect-[16/10] rounded-2xl border border-[#DCE8E3] overflow-hidden bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#00715D] text-white p-6 flex flex-col justify-between shadow-sm"
      role="img"
      aria-label={`Photo slot for ${title}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-[#FFC107]">
        <span>{labelMap[slug]}</span>
        <span>PHOTO SLOT</span>
      </div>
      <div className="flex items-center gap-3 my-auto">
        <div className="w-11 h-11 rounded-xl bg-[#FFC107] text-[#072D26] flex items-center justify-center shrink-0">
          <ImagePlus className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-base font-extrabold text-white leading-snug">{title}</p>
          <p className="text-xs text-white/75 mt-0.5">Upload focus area photo via Admin CMS</p>
        </div>
      </div>
      <div className="text-[11px] text-white/70 font-mono">VHAT TRIPURA · EST. 1988</div>
    </div>
  );
};
