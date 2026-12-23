import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, MapPin, Sparkles, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { StoryBlogPost } from '../data/content';
import { resolveSlotMedia } from '../lib/cmsService';
import { PageRoute } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot } from './VisualPlates';

interface StoriesPageProps {
  onNavigate: (page: PageRoute) => void;
}

type StoryFilter = 'All' | 'Success Story' | 'Field Blog';

export const StoriesPage: React.FC<StoriesPageProps> = ({ onNavigate }) => {
  const { content, mediaAssets } = useCms();
  const [filter, setFilter] = useState<StoryFilter>('All');
  const [activePost, setActivePost] = useState<StoryBlogPost | null>(null);

  const bannerMedia = resolveSlotMedia(mediaAssets, 'stories-banner-photo');

  const filteredPosts = useMemo(() => {
    if (filter === 'All') return content.storiesAndBlogs;
    return content.storiesAndBlogs.filter((post) => post.postType === filter);
  }, [content.storiesAndBlogs, filter]);

  const leadPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      {/* Dark Forest Hero Banner */}
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
              Authentic Voices &amp; Field Reflections
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Stories of Change &amp; Blog
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              Verified programme stories, institutional journals, and field dispatches documenting community resilience, rehabilitation, livelihoods, and biodiversity action across Tripura.
            </p>
          </div>

          <div className="lg:col-span-5">
            <FixedPhotoSlot
              imageUrl={bannerMedia.imageUrl}
              altText={bannerMedia.altText || 'VHAT field stories and community journal'}
              slotTitle="Stories & Blog Header Photo (16:9)"
              slotHint="Upload in Admin CMS → Stories & Blog Header Photo"
              aspectClass="aspect-video"
              roundedClass="rounded-3xl shadow-2xl"
              darkSurface
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE8E3] pb-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter stories and blog articles">
            {(
              [
                { id: 'All', label: 'All Stories & Articles' },
                { id: 'Success Story', label: 'Success Stories' },
                { id: 'Field Blog', label: 'Field Blog & Journal' },
              ] as { id: StoryFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#072D26] text-[#FFC107] border-[#072D26]'
                    : 'bg-white text-[#122F2A] border-[#DCE8E3] hover:bg-[#EEF6F3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs font-mono text-[#4A5D58]">
            Showing {filteredPosts.length} published {filteredPosts.length === 1 ? 'entry' : 'entries'}
          </p>
        </div>

        {/* Featured Lead Story Card */}
        {leadPost && (
          <ScrollReveal>
            <article className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-4 lg:p-5 flex items-center">
                <FixedPhotoSlot
                  imageUrl={leadPost.imageUrl}
                  altText={leadPost.title}
                  slotTitle="Featured Story Photo (16:10)"
                  slotHint="Upload cover photo in Admin CMS → Stories & Blog"
                  aspectClass="aspect-[16/10]"
                  roundedClass="rounded-2xl"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#00715D]">
                    <span>{leadPost.postType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPost.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A5D58]">{leadPost.date}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26] leading-tight">
                    {leadPost.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#4A5D58] leading-relaxed">
                    {leadPost.excerpt}
                  </p>

                  <div className="bg-[#EEF6F3] border border-[#00715D]/15 rounded-2xl px-4 py-3 text-xs font-bold text-[#072D26]">
                    {leadPost.verifiedMetricLabel}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E3EAE7] flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5D58]">
                    <MapPin className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                    <span>{leadPost.location}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePost(leadPost)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </ScrollReveal>
        )}

        {/* Story & Blog Grid */}
        {remainingPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {remainingPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#E3EAE7] rounded-3xl overflow-hidden shadow-sm hover-card-lift flex flex-col justify-between group"
              >
                <div>
                  <FixedPhotoSlot
                    imageUrl={post.imageUrl}
                    altText={post.title}
                    slotTitle={`${post.postType} Photo (16:10)`}
                    slotHint="Upload photo in Admin CMS → Stories & Blog"
                    aspectClass="aspect-[16/10]"
                    roundedClass="rounded-none"
                  />

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#00715D]">
                      <span>{post.postType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#4A5D58]">{post.date}</span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold text-[#072D26] group-hover:text-[#00715D] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-sm text-[#4A5D58] line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 space-y-3">
                  <div className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl px-3 py-2 text-[11px] font-bold text-[#072D26]">
                    {post.verifiedMetricLabel}
                  </div>
                  <div className="pt-2 border-t border-[#E3EAE7] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#4A5D58] truncate">{post.location}</span>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00715D] hover:text-[#072D26] shrink-0 cursor-pointer"
                    >
                      <span>Read Complete Story</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Support Similar Community Projects Banner */}
        <section className="bg-[#072D26] text-white rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <span className="font-accent text-xl text-[#FFC107] font-bold inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Join the Impact</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Support Similar Community Programmes Across Tripura
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Contribute to active VHAT campaigns or partner with our grassroots network to expand livelihood, rehabilitation, and health outreach.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('donate')}
              className="px-6 py-3.5 rounded-xl bg-[#FFC107] hover:bg-white text-[#072D26] text-sm font-extrabold transition-colors cursor-pointer"
            >
              Support Campaigns
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 rounded-xl bg-[#00715D] hover:bg-white hover:text-[#072D26] text-white text-sm font-extrabold transition-colors cursor-pointer"
            >
              Contact VHAT
            </button>
          </div>
        </section>
      </div>

      {/* Article / Story Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          onClick={() => setActivePost(null)}
        >
          <article
            className="bg-white text-[#122F2A] border border-[#DCE8E3] rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 sm:px-8 py-4 border-b border-[#E3EAE7] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#00715D]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>
                  {activePost.postType} · {activePost.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close story"
                className="p-2 rounded-full text-[#4A5D58] hover:bg-[#EEF6F3] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {activePost.imageUrl && (
                <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#DCE8E3]">
                  <img
                    src={activePost.imageUrl}
                    alt={activePost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-3">
                <h2 id="story-modal-title" className="font-display text-2xl sm:text-3xl font-extrabold text-[#072D26] leading-tight">
                  {activePost.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5D58]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                    <span>{activePost.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                    <span>{activePost.location}</span>
                  </span>
                </div>
                <p className="text-xs font-bold text-[#00715D]">{activePost.authorOrProgramme}</p>
              </div>

              <div className="bg-[#EEF6F3] border border-[#00715D]/20 rounded-2xl p-4 text-xs font-extrabold text-[#072D26]">
                Documented Impact Highlight: {activePost.verifiedMetricLabel}
              </div>

              <div className="space-y-4 text-base text-[#122F2A] leading-relaxed">
                {activePost.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E3EAE7] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    onNavigate('donate');
                  }}
                  className="px-5 py-2.5 text-sm font-extrabold bg-[#FFC107] text-[#072D26] rounded-xl hover:bg-[#00715D] hover:text-white transition-colors cursor-pointer"
                >
                  Support Similar Projects
                </button>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-5 py-2.5 text-sm font-bold bg-[#072D26] text-white rounded-xl hover:bg-[#00715D] transition-colors cursor-pointer"
                >
                  Close Story
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
