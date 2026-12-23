import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { FixedPhotoSlot } from './VisualPlates';

type FilterCategory = 'All' | 'Disability Inclusion' | 'Livelihood & Fairs' | 'Environment';

const categories: FilterCategory[] = [
  'All',
  'Disability Inclusion',
  'Livelihood & Fairs',
  'Environment',
];

export const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const { content } = useCms();

  const visibleEvents =
    selectedCategory === 'All'
      ? content.newsEvents
      : content.newsEvents.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
            Field Observances &amp; Programme Events
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            News &amp; Events
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed">
            Documented awareness campaigns, trainings, district fairs, and observances conducted by VHAT across Tripura.
          </p>

          <div
            className="mt-7 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter events by category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#FFC107] text-[#072D26] border-[#FFC107]'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm hover-card-lift flex flex-col justify-between"
            >
              <div>
                <FixedPhotoSlot
                  imageUrl={event.imageUrl}
                  altText={event.title}
                  slotTitle="Event Photo Slot (16:9)"
                  slotHint="Upload in Admin CMS → News & Events"
                  aspectClass="aspect-[16/9]"
                  roundedClass="rounded-none"
                />

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D58]">
                    <span className="font-mono text-[#00715D] font-bold">{event.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold">{event.category}</span>
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-[#072D26] leading-snug">
                    {event.title}
                  </h2>
                  <p className="text-sm text-[#4A5D58] leading-relaxed">{event.summary}</p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2">
                <p className="pt-4 border-t border-[#DCE8E3] text-xs font-semibold text-[#4A5D58]">
                  Location: {event.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
