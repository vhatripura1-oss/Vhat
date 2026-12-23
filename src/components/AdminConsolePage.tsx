import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ImagePlus,
  Inbox,
  LogIn,
  LogOut,
  Plus,
  Save,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  CmsFocusArea,
  CmsNewsEvent,
  CmsWebsiteContent,
  DEFAULT_CMS_CONTENT,
  EnquiryRecord,
  MediaAsset,
  SECTION_SLOT_OPTIONS,
  compressImageFileToDataUrl,
  compressLogoFileToDataUrl,
  deleteEnquiryAdmin,
  deleteMediaAsset,
  extractNameFromMediaTitle,
  fetchAllMediaAdmin,
  fetchEnquiriesAdmin,
  generateSafeId,
  getTeamMediaDocId,
  getTeamSlotKey,
  resolveTeamMemberPhoto,
  saveMediaAsset,
  saveWebsiteContent,
  updateEnquiryStatus,
  upsertTeamMemberPhoto,
} from '../lib/cmsService';
import { VhatLogoMark } from './VisualPlates';
import {
  DonationCampaignItem,
  ImpactHighlight,
  ReportDocumentItem,
  StoryBlogPost,
  TeamMemberProfile,
} from '../data/content';

type AdminTab =
  | 'photos'
  | 'settings'
  | 'hero-leadership'
  | 'team'
  | 'focus-metrics'
  | 'news'
  | 'reports'
  | 'campaigns'
  | 'stories'
  | 'enquiries'
  | 'backup';

export const AdminConsolePage: React.FC = () => {
  const {
    content,
    user,
    authReady,
    isAdmin,
    refreshContent,
    signInWithGoogle,
    signOutUser,
  } = useCms();

  const [activeTab, setActiveTab] = useState<AdminTab>('photos');
  const [draft, setRawDraft] = useState<CmsWebsiteContent>(content);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const hasUnsavedDraftRef = useRef(false);
  const [mediaList, setMediaList] = useState<MediaAsset[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploadingMemberId, setUploadingMemberId] = useState<string | null>(null);
  const [teamTabMessage, setTeamTabMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const setDraft = useCallback(
    (updater: React.SetStateAction<CmsWebsiteContent>) => {
      hasUnsavedDraftRef.current = true;
      setHasUnsavedChanges(true);
      setRawDraft(updater);
    },
    []
  );

  // New / Editing Photo Form State
  const [editingMediaId, setEditingMediaId] = useState<string | null>(null);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoAlt, setPhotoAlt] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoSlot, setPhotoSlot] = useState('hero-banner');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoPublished, setPhotoPublished] = useState(true);

  useEffect(() => {
    if (!hasUnsavedDraftRef.current) {
      setRawDraft(content);
    }
  }, [content]);

  const loadAdminCollections = async () => {
    if (!isAdmin) return;
    try {
      const [allMedia, allEnquiries] = await Promise.all([
        fetchAllMediaAdmin(),
        fetchEnquiriesAdmin(),
      ]);
      setMediaList(allMedia);
      setEnquiries(allEnquiries);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not load CMS media or enquiries.'
      );
    }
  };

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminCollections();
    }
  }, [authReady, isAdmin]);

  const notify = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
  };

  const handleSaveContent = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      // Automatically migrate any inline base64 team portraits into the dedicated media collection
      // so content/main stays small and never hits Firestore's 1 MB document limit.
      let migratedCount = 0;
      const existingIds = new Set(mediaList.map((m) => m.id));
      const migrateGroup = async (members: TeamMemberProfile[]) => {
        const nextList: TeamMemberProfile[] = [];
        for (const member of members) {
          if (member.photoUrl && member.photoUrl.startsWith('data:')) {
            const savedAsset = await upsertTeamMemberPhoto(
              member,
              member.photoUrl,
              user.uid,
              existingIds
            );
            existingIds.add(savedAsset.id);
            migratedCount += 1;
            nextList.push({ ...member, photoUrl: '' });
          } else {
            nextList.push(member);
          }
        }
        return nextList;
      };

      const cleanExec = await migrateGroup(draft.executiveCommitteeMembers);
      const cleanCore = await migrateGroup(draft.coreTeamMembers);
      const payloadToSave: CmsWebsiteContent = {
        ...draft,
        executiveCommitteeMembers: cleanExec,
        coreTeamMembers: cleanCore,
      };

      await saveWebsiteContent(payloadToSave, user.uid);
      hasUnsavedDraftRef.current = false;
      setHasUnsavedChanges(false);
      setRawDraft(payloadToSave);
      await Promise.all([loadAdminCollections(), refreshContent()]);
      notify(
        migratedCount > 0
          ? `All changes saved! (${migratedCount} member portrait${migratedCount > 1 ? 's' : ''} moved to Media Library for unlimited storage.)`
          : 'Website settings and content saved to Firestore.'
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save content.');
    } finally {
      setBusy(false);
    }
  };

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      const compressed =
        photoSlot === 'site-logo'
          ? await compressLogoFileToDataUrl(file)
          : await compressImageFileToDataUrl(file);
      setPhotoUrl(compressed);
      if (!photoTitle.trim()) {
        setPhotoTitle(file.name.replace(/\.[^.]+$/, ''));
      }
      if (!photoAlt.trim()) {
        setPhotoAlt(`VHAT photograph — ${file.name.replace(/\.[^.]+$/, '')}`);
      }
      notify('Photo processed and ready to save.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not process image.');
    } finally {
      setBusy(false);
    }
  };

  const handleWebsiteLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setErrorMessage(null);
    try {
      const compressed = await compressLogoFileToDataUrl(file, 512);
      setDraft((prev) => ({
        ...prev,
        settings: { ...prev.settings, logoUrl: compressed },
      }));
      notify('Website logo attached. Click "Save All Changes" to publish it to the live Header and Footer.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not process website logo.');
    } finally {
      setBusy(false);
    }
  };

  const resetPhotoForm = () => {
    setEditingMediaId(null);
    setPhotoTitle('');
    setPhotoAlt('');
    setPhotoCaption('');
    setPhotoSlot('hero-banner');
    setPhotoUrl('');
    setPhotoPublished(true);
  };

  const handleSavePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!photoTitle.trim() || !photoAlt.trim() || !photoUrl.trim()) {
      setErrorMessage('Please provide a Photo Title, Alt Text, and either upload a file or enter an Image URL.');
      return;
    }

    setBusy(true);
    setErrorMessage(null);
    try {
      const isNew = !editingMediaId;
      const id = editingMediaId || generateSafeId('img');
      await saveMediaAsset(
        {
          id,
          title: photoTitle,
          altText: photoAlt,
          caption: photoCaption,
          sectionSlot: photoSlot,
          imageUrl: photoUrl,
          isPublished: photoPublished,
        },
        user.uid,
        isNew
      );
      if (photoSlot === 'site-logo' && photoPublished) {
        const nextDraft: CmsWebsiteContent = {
          ...draft,
          settings: { ...draft.settings, logoUrl: photoUrl },
        };
        await saveWebsiteContent(nextDraft, user.uid);
        hasUnsavedDraftRef.current = false;
        setHasUnsavedChanges(false);
        setRawDraft(nextDraft);
      }
      resetPhotoForm();
      await Promise.all([loadAdminCollections(), refreshContent()]);
      notify(isNew ? 'Photo added and synced to the live website.' : 'Photo updated.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save photo.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditMedia = (asset: MediaAsset) => {
    setEditingMediaId(asset.id);
    setPhotoTitle(asset.title);
    setPhotoAlt(asset.altText);
    setPhotoCaption(asset.caption || '');
    setPhotoSlot(asset.sectionSlot);
    setPhotoUrl(asset.imageUrl);
    setPhotoPublished(asset.isPublished);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteMedia = async (id: string) => {
    setBusy(true);
    setErrorMessage(null);
    try {
      await deleteMediaAsset(id);
      await Promise.all([loadAdminCollections(), refreshContent()]);
      notify('Photo removed from media library.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete photo.');
    } finally {
      setBusy(false);
    }
  };

  const handleNewsImageUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImageFileToDataUrl(file, 900, 0.72);
      setDraft((prev) => {
        const nextNews = [...prev.newsEvents];
        nextNews[idx] = { ...nextNews[idx], imageUrl: compressed };
        return { ...prev, newsEvents: nextNews };
      });
      notify('Event photo attached. Click "Save All Changes" to publish.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleCampaignImageUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImageFileToDataUrl(file, 900, 0.72);
      setDraft((prev) => {
        const next = [...prev.donationCampaigns];
        next[idx] = { ...next[idx], imageUrl: compressed };
        return { ...prev, donationCampaigns: next };
      });
      notify('Campaign photo attached. Click "Save All Changes" to publish.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Campaign image upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleStoryImageUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImageFileToDataUrl(file, 900, 0.72);
      setDraft((prev) => {
        const next = [...prev.storiesAndBlogs];
        next[idx] = { ...next[idx], imageUrl: compressed };
        return { ...prev, storiesAndBlogs: next };
      });
      notify('Story photo attached. Click "Save All Changes" to publish.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Story image upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleTeamPhotoUpload = async (
    group: 'executiveCommitteeMembers' | 'coreTeamMembers',
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !user) return;
    const member = draft[group][idx];
    if (!member) return;

    setBusy(true);
    setUploadingMemberId(member.id);
    setErrorMessage(null);
    setTeamTabMessage(null);
    try {
      const compressed = await compressImageFileToDataUrl(file, 750, 0.78);
      const existingIds = new Set(mediaList.map((m) => m.id));
      const savedAsset = await upsertTeamMemberPhoto(member, compressed, user.uid, existingIds);

      // Update local preview list immediately so the photo appears without waiting
      setMediaList((prev) => [
        savedAsset,
        ...prev.filter((m) => m.id !== savedAsset.id),
      ]);

      // Keep content/main lightweight by clearing any inline data URL for this member
      if (member.photoUrl && member.photoUrl.startsWith('data:')) {
        setRawDraft((prev) => {
          const next = [...prev[group]];
          next[idx] = { ...next[idx], photoUrl: '' };
          return { ...prev, [group]: next };
        });
      }

      await Promise.all([loadAdminCollections(), refreshContent()]);
      const okMsg = `Portrait uploaded for ${member.name.trim() || member.designation || 'member'} and published live on the website!`;
      notify(okMsg);
      setTeamTabMessage({ type: 'ok', text: okMsg });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Portrait upload failed.';
      setErrorMessage(msg);
      setTeamTabMessage({ type: 'err', text: msg });
    } finally {
      setBusy(false);
      setUploadingMemberId(null);
    }
  };

  const handleRemoveTeamPhoto = async (
    group: 'executiveCommitteeMembers' | 'coreTeamMembers',
    idx: number,
    member: TeamMemberProfile,
    resolvedMediaId?: string
  ) => {
    setBusy(true);
    setErrorMessage(null);
    try {
      const teamDocId = getTeamMediaDocId(member.id);
      const matchingMediaIds = new Set<string>();
      if (resolvedMediaId) matchingMediaIds.add(resolvedMediaId);
      if (mediaList.some((m) => m.id === teamDocId)) matchingMediaIds.add(teamDocId);
      if (mediaList.some((m) => m.sectionSlot === getTeamSlotKey(member.id))) {
        mediaList
          .filter((m) => m.sectionSlot === getTeamSlotKey(member.id))
          .forEach((m) => matchingMediaIds.add(m.id));
      }

      await Promise.all(Array.from(matchingMediaIds).map((id) => deleteMediaAsset(id)));

      if (member.photoUrl) {
        const next = [...draft[group]];
        next[idx] = { ...member, photoUrl: '' };
        setDraft((p) => ({ ...p, [group]: next }));
      }
      await Promise.all([loadAdminCollections(), refreshContent()]);
      notify('Member portrait removed.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not remove portrait.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateEnquiry = async (
    id: string,
    status: 'new' | 'reviewed' | 'archived',
    notes: string
  ) => {
    setBusy(true);
    try {
      await updateEnquiryStatus(id, status, notes);
      await loadAdminCollections();
      notify('Enquiry status updated.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not update enquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    setBusy(true);
    try {
      await deleteEnquiryAdmin(id);
      await loadAdminCollections();
      notify('Enquiry deleted.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not delete enquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleExportBackup = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      content: draft,
      mediaLibrary: mediaList,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vhat-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreDefaults = () => {
    setDraft(DEFAULT_CMS_CONTENT);
    notify('Loaded verified VHAT baseline content into editor. Click "Save All Changes" to persist.');
  };

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-sm text-[#4A5D58]">
        Checking authentication state...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-[#DCE8E3] rounded-3xl p-8 shadow-sm text-center space-y-5">
          <p className="text-xs font-mono tracking-wider uppercase text-[#00715D] font-bold">
            VHAT Backend Management
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#072D26]">
            Admin Console CMS
          </h1>
          <p className="text-sm text-[#4A5D58] leading-relaxed">
            Sign in with your authorized VHAT Google account to upload or change website photos, update organisational settings, manage focus areas, publish news, and review enquiries.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-[#DCE8E3] rounded-3xl p-8 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-[#9A6700] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-extrabold text-[#072D26]">
                Administrator Access Required
              </h1>
              <p className="mt-2 text-sm text-[#4A5D58] leading-relaxed">
                Signed in as <strong>{user.email}</strong>, which does not have VHAT CMS administrator permissions. Please sign in with the authorized VHAT administrator account (vhatripura1@gmail.com).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold border border-[#DCE8E3] rounded-xl hover:bg-[#EEF6F3] cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top CMS Bar */}
      <header className="bg-[#072D26] text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-4 border-[#FFC107]">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#FFC107] font-bold">
            VHAT Backend CMS · Signed in as {user.email}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
            Admin Console &amp; Photo Manager
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleSaveContent()}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold rounded-xl disabled:opacity-60 cursor-pointer ${
              hasUnsavedChanges
                ? 'bg-[#FFC107] text-[#072D26] ring-2 ring-white/80 hover:bg-white'
                : 'bg-[#FFC107] text-[#072D26] hover:bg-white'
            }`}
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>
              {busy
                ? 'Saving...'
                : hasUnsavedChanges
                ? 'Save All Changes *'
                : 'Save All Changes'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold border border-white/25 text-white rounded-xl hover:bg-[#00715D] cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Status / Error Feedback */}
      {statusMessage && (
        <div className="bg-[#EEF6F3] border border-[#00715D]/30 text-[#072D26] rounded-2xl px-4 py-3 text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00715D] shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div role="alert" className="bg-[#FEF3C7] border border-[#F59E0B]/50 text-[#78350F] rounded-2xl px-4 py-3 text-sm font-semibold">
          {errorMessage}
        </div>
      )}

      {/* Navigation Tabs */}
      <nav aria-label="CMS Sections" className="flex flex-wrap gap-2 border-b border-[#DCE8E3] pb-4">
        {[
          { id: 'photos' as AdminTab, label: 'Photos & Media Library' },
          { id: 'settings' as AdminTab, label: 'General Settings' },
          { id: 'hero-leadership' as AdminTab, label: 'Hero & Leadership' },
          { id: 'team' as AdminTab, label: 'Executive Committee & Core Team' },
          { id: 'focus-metrics' as AdminTab, label: 'Focus Areas, Metrics & Partners' },
          { id: 'news' as AdminTab, label: 'News & Events' },
          { id: 'reports' as AdminTab, label: 'Reports & Legal' },
          { id: 'campaigns' as AdminTab, label: 'Donation Campaigns & Bank' },
          { id: 'stories' as AdminTab, label: 'Stories & Blog' },
          { id: 'enquiries' as AdminTab, label: `Enquiries (${enquiries.length})` },
          { id: 'backup' as AdminTab, label: 'Backup & Restore' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#072D26] text-[#FFC107] border-[#072D26]'
                : 'bg-white text-[#122F2A] border-[#DCE8E3] hover:bg-[#EEF6F3]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* TAB 1: PHOTOS & MEDIA LIBRARY */}
      {activeTab === 'photos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSavePhoto}
            className="lg:col-span-5 bg-white border border-[#DCE8E3] rounded-3xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#DCE8E3] pb-3">
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                {editingMediaId ? 'Edit Photo Asset' : 'Upload or Assign Photo'}
              </h2>
              {editingMediaId && (
                <button
                  type="button"
                  onClick={resetPhotoForm}
                  className="text-xs font-bold text-[#00715D] hover:underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label htmlFor="photo-slot" className="block text-xs font-semibold text-[#122F2A] mb-1">
                Website Section Slot
              </label>
              <select
                id="photo-slot"
                value={photoSlot}
                onChange={(e) => setPhotoSlot(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              >
                {SECTION_SLOT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#122F2A] mb-1">
                Upload Photo from Device (auto-optimized)
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-3 bg-[#EEF6F3] border border-dashed border-[#00715D]/50 rounded-xl text-sm font-bold text-[#072D26] hover:bg-[#DCE8E3] cursor-pointer">
                <Upload className="w-4 h-4 text-[#00715D]" aria-hidden="true" />
                <span>Choose Image File (JPG / PNG / WebP)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label htmlFor="photo-url" className="block text-xs font-semibold text-[#122F2A] mb-1">
                Or Paste Image URL
              </label>
              <input
                id="photo-url"
                type="text"
                value={photoUrl.startsWith('data:') ? '(Uploaded image ready — data URI)' : photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://example.org/photo.jpg"
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>

            {photoUrl && (
              <div className="rounded-xl border border-[#DCE8E3] overflow-hidden bg-[#EEF6F3]">
                <img
                  src={photoUrl}
                  alt={photoAlt || 'Preview'}
                  className="w-full h-44 object-cover"
                />
              </div>
            )}

            <div>
              <label htmlFor="photo-title" className="block text-xs font-semibold text-[#122F2A] mb-1">
                Photo Title
              </label>
              <input
                id="photo-title"
                type="text"
                required
                maxLength={160}
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                placeholder="e.g. Shantineer Vocational Workshop"
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>

            <div>
              <label htmlFor="photo-alt" className="block text-xs font-semibold text-[#122F2A] mb-1">
                Accessible Alt Text
              </label>
              <input
                id="photo-alt"
                type="text"
                required
                maxLength={240}
                value={photoAlt}
                onChange={(e) => setPhotoAlt(e.target.value)}
                placeholder="Describe what appears in the photo"
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>

            <div>
              <label htmlFor="photo-caption" className="block text-xs font-semibold text-[#122F2A] mb-1">
                Caption (Optional)
              </label>
              <input
                id="photo-caption"
                type="text"
                maxLength={300}
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                placeholder="Caption displayed beneath the image"
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-[#122F2A] cursor-pointer">
              <input
                type="checkbox"
                checked={photoPublished}
                onChange={(e) => setPhotoPublished(e.target.checked)}
                className="w-4 h-4 accent-[#00715D]"
              />
              <span>Publish photo immediately to website</span>
            </label>

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] disabled:opacity-60 cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" aria-hidden="true" />
              <span>{editingMediaId ? 'Update Photo' : 'Save & Publish Photo'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Managed Photos ({mediaList.length})
              </h2>
              <p className="text-xs text-[#4A5D58]">
                Assigned photos automatically fill fixed photo slots on the live site.
              </p>
            </div>

            {mediaList.length === 0 ? (
              <div className="bg-white border border-[#DCE8E3] rounded-3xl p-8 text-center text-sm text-[#4A5D58]">
                No custom photos uploaded yet. Use the form on the left to upload your logo, hero banner, leadership portraits, or programme photographs.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mediaList.map((asset) => {
                  const slotLabel =
                    SECTION_SLOT_OPTIONS.find((o) => o.value === asset.sectionSlot)?.label ||
                    (asset.sectionSlot.startsWith('team:')
                      ? `Team Member Portrait (${asset.title})`
                      : asset.sectionSlot);
                  return (
                    <article
                      key={asset.id}
                      className="bg-white border border-[#DCE8E3] rounded-3xl overflow-hidden flex flex-col justify-between"
                    >
                      <div className="aspect-[16/10] bg-[#EEF6F3]">
                        <img
                          src={asset.imageUrl}
                          alt={asset.altText}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <p className="text-[11px] font-mono text-[#00715D] font-bold">{slotLabel}</p>
                        <h3 className="font-display text-base font-extrabold text-[#072D26]">
                          {asset.title}
                        </h3>
                        <p className="text-xs text-[#4A5D58]">
                          Status: {asset.isPublished ? 'Published' : 'Hidden'}
                        </p>
                        <div className="pt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditMedia(asset)}
                            className="px-3 py-1.5 text-xs font-bold bg-[#EEF6F3] text-[#072D26] rounded-lg hover:bg-[#DCE8E3] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteMedia(asset.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#9A6700] border border-[#DCE8E3] rounded-lg hover:bg-[#FFF9EB] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: GENERAL SETTINGS */}
      {activeTab === 'settings' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-8">
          <div className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                  Website Logo (Header &amp; Footer)
                </h2>
                <p className="text-xs text-[#4A5D58] mt-1">
                  Upload your official VHAT logo (PNG, WebP, SVG, or JPG — transparent background supported). Then click &quot;Save All Changes&quot; at the top right to publish.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Upload Website Logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleWebsiteLogoUpload(e)}
                    className="sr-only"
                  />
                </label>
                {draft.settings.logoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, logoUrl: '' },
                      }));
                      notify('Website logo cleared. Click "Save All Changes" to confirm.');
                    }}
                    className="px-3.5 py-2.5 text-xs font-bold text-[#9A6700] bg-white border border-[#DCE8E3] rounded-xl hover:bg-[#FFF9EB] cursor-pointer"
                  >
                    Remove Logo
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
              <div className="md:col-span-5 flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-white border border-[#DCE8E3] flex flex-col items-center gap-1.5">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center">
                    <VhatLogoMark
                      className="w-full h-full"
                      logoUrl={
                        draft.settings.logoUrl ||
                        mediaList.find((m) => m.isPublished && m.sectionSlot === 'site-logo')?.imageUrl ||
                        ''
                      }
                      altText={draft.settings.orgName}
                      variant="light"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-[#4A5D58]">Header Preview</span>
                </div>

                <div className="p-3 rounded-2xl bg-[#072D26] border border-[#072D26] flex flex-col items-center gap-1.5">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center">
                    <VhatLogoMark
                      className="w-full h-full"
                      logoUrl={
                        draft.settings.logoUrl ||
                        mediaList.find((m) => m.isPublished && m.sectionSlot === 'site-logo')?.imageUrl ||
                        ''
                      }
                      altText={draft.settings.orgName}
                      variant="dark"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-white/80">Footer Preview</span>
                </div>
              </div>

              <div className="md:col-span-7">
                <label className="block text-xs font-semibold text-[#122F2A] mb-1.5">
                  Or Paste Website Logo Image URL
                </label>
                <input
                  type="text"
                  placeholder="https://example.org/vhat-logo.png"
                  value={
                    draft.settings.logoUrl && draft.settings.logoUrl.startsWith('data:')
                      ? '(Uploaded logo image ready — click Save All Changes)'
                      : draft.settings.logoUrl || ''
                  }
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, logoUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                />
              </div>
            </div>
          </div>

          <h2 className="font-display text-2xl font-extrabold text-[#072D26]">
            Organisation Settings & Contact Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {(
              [
                ['orgName', 'Organisation Name'],
                ['shortName', 'Short Name (Header Wordmark)'],
                ['tagline', 'Tagline'],
                ['registrationText', 'Registration Details'],
                ['affiliation', 'National Affiliation'],
                ['website', 'Official Website'],
                ['registeredAddress', 'Registered Office Address'],
                ['contactPhone', 'Official Phone Number'],
                ['contactEmail', 'Primary Email Address'],
                ['secondaryEmail', 'Secondary Email Address'],
              ] as [
                | 'orgName'
                | 'shortName'
                | 'tagline'
                | 'registrationText'
                | 'affiliation'
                | 'website'
                | 'registeredAddress'
                | 'contactPhone'
                | 'contactEmail'
                | 'secondaryEmail',
                string
              ][]
            ).map(([field, label]) => (
              <div key={field}>
                <label className="block text-xs font-semibold text-[#122F2A] mb-1.5">
                  {label}
                </label>
                <input
                  type="text"
                  value={draft.settings[field] || ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, [field]: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: HERO & LEADERSHIP */}
      {activeTab === 'hero-leadership' && (
        <div className="space-y-8">
          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">Hero Section</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Kicker Line</label>
                <input
                  type="text"
                  value={draft.hero.kicker}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, hero: { ...p.hero, kicker: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={draft.hero.heading}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, hero: { ...p.hero, heading: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Supporting Statement</label>
              <textarea
                rows={3}
                value={draft.hero.supportingStatement}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    hero: { ...p.hero, supportingStatement: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>
          </section>

          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">President&apos;s Message</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">President Name / Title</label>
                <input
                  type="text"
                  value={draft.president.authorTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      president: { ...p.president, authorTitle: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Preview Pull Quote</label>
                <input
                  type="text"
                  value={draft.president.previewQuote}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      president: { ...p.president, previewQuote: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Full Message Paragraphs (separated by blank line)
              </label>
              <textarea
                rows={6}
                value={draft.president.paragraphs.join('\n\n')}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    president: {
                      ...p.president,
                      paragraphs: e.target.value.split(/\n\n+/).filter(Boolean),
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>
          </section>

          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">
              Our Inspiration – Professor Dr. Dilip Kumar Ray
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Founder Name</label>
                <input
                  type="text"
                  value={draft.founder.name}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, founder: { ...p.founder, name: e.target.value } }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Image Caption</label>
                <input
                  type="text"
                  value={draft.founder.imageCaption}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      founder: { ...p.founder, imageCaption: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Biography Paragraphs (separated by blank line)
              </label>
              <textarea
                rows={6}
                value={draft.founder.paragraphs.join('\n\n')}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    founder: {
                      ...p.founder,
                      paragraphs: e.target.value.split(/\n\n+/).filter(Boolean),
                    },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: FOCUS AREAS & IMPACT METRICS */}
      {activeTab === 'focus-metrics' && (
        <div className="space-y-8">
          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">
              Focus Areas ({draft.focusAreas.length})
            </h2>
            <div className="space-y-4">
              {draft.focusAreas.map((area: CmsFocusArea, idx: number) => (
                <div
                  key={area.id}
                  className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-4 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-xs font-semibold">Short Title</label>
                    <input
                      type="text"
                      value={area.shortTitle}
                      onChange={(e) => {
                        const next = [...draft.focusAreas];
                        next[idx] = { ...area, shortTitle: e.target.value };
                        setDraft((p) => ({ ...p, focusAreas: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                    <label className="block text-xs font-semibold">Status</label>
                    <select
                      value={area.status}
                      onChange={(e) => {
                        const next = [...draft.focusAreas];
                        next[idx] = {
                          ...area,
                          status: e.target.value as 'detailed' | 'framework',
                        };
                        setDraft((p) => ({ ...p, focusAreas: next }));
                      }}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#DCE8E3] rounded-xl"
                    >
                      <option value="detailed">Verified Programme Records</option>
                      <option value="framework">Proposed Framework (Content Pending)</option>
                    </select>
                  </div>
                  <div className="md:col-span-8 space-y-2">
                    <label className="block text-xs font-semibold">Card Summary</label>
                    <textarea
                      rows={3}
                      value={area.summary}
                      onChange={(e) => {
                        const next = [...draft.focusAreas];
                        next[idx] = { ...area, summary: e.target.value };
                        setDraft((p) => ({ ...p, focusAreas: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Verified Impact Metrics ({draft.impactMetrics.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    impactMetrics: [
                      ...p.impactMetrics,
                      {
                        id: generateSafeId('metric'),
                        value: '0',
                        label: 'New verified indicator',
                        reportingPeriod: '2025–26',
                        sourceProgramme: 'VHAT Programme',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Metric</span>
              </button>
            </div>

            <div className="space-y-3">
              {draft.impactMetrics.map((m: ImpactHighlight, idx: number) => (
                <div
                  key={m.id}
                  className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
                >
                  <div>
                    <label className="block text-xs font-semibold mb-1">Value</label>
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const next = [...draft.impactMetrics];
                        next[idx] = { ...m, value: e.target.value };
                        setDraft((p) => ({ ...p, impactMetrics: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Label</label>
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const next = [...draft.impactMetrics];
                        next[idx] = { ...m, label: e.target.value };
                        setDraft((p) => ({ ...p, impactMetrics: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Reporting Period</label>
                    <input
                      type="text"
                      value={m.reportingPeriod}
                      onChange={(e) => {
                        const next = [...draft.impactMetrics];
                        next[idx] = { ...m, reportingPeriod: e.target.value };
                        setDraft((p) => ({ ...p, impactMetrics: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold mb-1">Source Programme</label>
                      <input
                        type="text"
                        value={m.sourceProgramme}
                        onChange={(e) => {
                          const next = [...draft.impactMetrics];
                          next[idx] = { ...m, sourceProgramme: e.target.value };
                          setDraft((p) => ({ ...p, impactMetrics: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                    <button
                      type="button"
                      aria-label="Remove metric"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          impactMetrics: p.impactMetrics.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-2 text-[#9A6700] hover:bg-[#FFF9EB] rounded-xl cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                  Our Partners &amp; Network Logos ({draft.partners.length})
                </h2>
                <p className="text-xs text-[#4A5D58] mt-1">
                  Upload partner logos or paste image URLs for the &quot;Our Partners &amp; Networks&quot; section on the Home Page. Click &quot;Save All Changes&quot; after updating.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    partners: [
                      ...p.partners,
                      {
                        name: 'New Partner Institution',
                        shortName: 'Partner Short Name',
                        role: 'Partnership role and collaboration focus',
                        logoUrl: '',
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Partner</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draft.partners.map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-24 h-16 rounded-xl bg-white border border-[#DCE8E3] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      {partner.logoUrl ? (
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-[10px] font-mono text-[#4A5D58] text-center">
                          No Logo
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <input
                        type="text"
                        value={partner.name}
                        aria-label="Partner Name"
                        onChange={(e) => {
                          const next = [...draft.partners];
                          next[idx] = { ...partner, name: e.target.value };
                          setDraft((p) => ({ ...p, partners: next }));
                        }}
                        className="w-full px-3 py-1.5 text-sm font-bold text-[#072D26] bg-white border border-[#DCE8E3] rounded-xl"
                      />
                      <input
                        type="text"
                        value={partner.role}
                        aria-label="Partner Role"
                        onChange={(e) => {
                          const next = [...draft.partners];
                          next[idx] = { ...partner, role: e.target.value };
                          setDraft((p) => ({ ...p, partners: next }));
                        }}
                        className="w-full px-3 py-1.5 text-xs text-[#4A5D58] bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A5D58] mb-1">
                      Or Paste Partner Logo URL
                    </label>
                    <input
                      type="text"
                      value={
                        partner.logoUrl && partner.logoUrl.startsWith('data:')
                          ? '(Uploaded partner logo ready)'
                          : partner.logoUrl || ''
                      }
                      placeholder="https://..."
                      onChange={(e) => {
                        const next = [...draft.partners];
                        next[idx] = { ...partner, logoUrl: e.target.value };
                        setDraft((p) => ({ ...p, partners: next }));
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#00715D] text-white rounded-lg cursor-pointer hover:bg-[#072D26]">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload Logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setBusy(true);
                            try {
                              const compressed = await compressLogoFileToDataUrl(file, 450);
                              setDraft((p) => {
                                const next = [...p.partners];
                                next[idx] = { ...partner, logoUrl: compressed };
                                return { ...p, partners: next };
                              });
                              notify(`Logo attached for ${partner.name}. Click "Save All Changes" to publish.`);
                            } catch (err) {
                              setErrorMessage(err instanceof Error ? err.message : 'Logo upload failed.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="sr-only"
                        />
                      </label>
                      {partner.logoUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setDraft((p) => {
                              const next = [...p.partners];
                              next[idx] = { ...partner, logoUrl: '' };
                              return { ...p, partners: next };
                            });
                          }}
                          className="text-xs font-bold text-[#9A6700] hover:underline cursor-pointer"
                        >
                          Remove Logo
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-label={`Delete ${partner.name}`}
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          partners: p.partners.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: NEWS & EVENTS */}
      {activeTab === 'news' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">
              News & Events ({draft.newsEvents.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setDraft((p) => ({
                  ...p,
                  newsEvents: [
                    {
                      id: generateSafeId('news'),
                      date: '2026',
                      title: 'New VHAT Programme Event',
                      category: 'Disability Inclusion',
                      location: 'Tripura',
                      summary: 'Enter verified summary details here.',
                      imageUrl: '',
                    },
                    ...p.newsEvents,
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add News / Event</span>
            </button>
          </div>

          <div className="space-y-5">
            {draft.newsEvents.map((ev: CmsNewsEvent, idx: number) => (
              <div
                key={ev.id}
                className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Date</label>
                    <input
                      type="text"
                      value={ev.date}
                      onChange={(e) => {
                        const next = [...draft.newsEvents];
                        next[idx] = { ...ev, date: e.target.value };
                        setDraft((p) => ({ ...p, newsEvents: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <select
                      value={ev.category}
                      onChange={(e) => {
                        const next = [...draft.newsEvents];
                        next[idx] = {
                          ...ev,
                          category: e.target.value as CmsNewsEvent['category'],
                        };
                        setDraft((p) => ({ ...p, newsEvents: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    >
                      <option value="Disability Inclusion">Disability Inclusion</option>
                      <option value="Livelihood & Fairs">Livelihood & Fairs</option>
                      <option value="Environment">Environment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Location</label>
                    <input
                      type="text"
                      value={ev.location}
                      onChange={(e) => {
                        const next = [...draft.newsEvents];
                        next[idx] = { ...ev, location: e.target.value };
                        setDraft((p) => ({ ...p, newsEvents: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Headline</label>
                  <input
                    type="text"
                    value={ev.title}
                    onChange={(e) => {
                      const next = [...draft.newsEvents];
                      next[idx] = { ...ev, title: e.target.value };
                      setDraft((p) => ({ ...p, newsEvents: next }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Summary</label>
                  <textarea
                    rows={2}
                    value={ev.summary}
                    onChange={(e) => {
                      const next = [...draft.newsEvents];
                      next[idx] = { ...ev, summary: e.target.value };
                      setDraft((p) => ({ ...p, newsEvents: next }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE8E3]">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white border border-[#DCE8E3] rounded-lg cursor-pointer hover:bg-[#EEF6F3]">
                      <Upload className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                      <span>Upload Event Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleNewsImageUpload(idx, e)}
                        className="sr-only"
                      />
                    </label>
                    {ev.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...draft.newsEvents];
                          next[idx] = { ...ev, imageUrl: '' };
                          setDraft((p) => ({ ...p, newsEvents: next }));
                        }}
                        className="text-xs font-bold text-[#9A6700] hover:underline cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        newsEvents: p.newsEvents.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Event</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5B: REPORTS & LEGAL DOCUMENTS */}
      {activeTab === 'reports' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Reports &amp; Legal Documents ({draft.legalAndReports.length})
              </h2>
              <p className="text-xs text-[#4A5D58] mt-1">
                Manage statutory registrations (80G, 12A, CSR-1), Annual Reports, Audited Financials, and Loka Swasthya Sambad archives.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setDraft((p) => ({
                  ...p,
                  legalAndReports: [
                    {
                      id: generateSafeId('rep'),
                      title: 'New Statutory Report / Document',
                      category: 'Annual Reports',
                      period: '2025–26',
                      issuingAuthority: 'Voluntary Health Association of Tripura (VHAT)',
                      registrationOrRefNo: 'Update reference or registration number',
                      summary: 'Enter document description and scope.',
                      documentUrl: '',
                      statusLabel: 'PDF Link Pending',
                    },
                    ...p.legalAndReports,
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Document</span>
            </button>
          </div>

          <div className="space-y-5">
            {draft.legalAndReports.map((docItem: ReportDocumentItem, idx: number) => (
              <div
                key={docItem.id}
                className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <select
                      value={docItem.category}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = {
                          ...docItem,
                          category: e.target.value as ReportDocumentItem['category'],
                        };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    >
                      <option value="Legal & Registration">Legal &amp; Registration</option>
                      <option value="Annual Reports">Annual Reports</option>
                      <option value="Audit & Financials">Audit &amp; Financials</option>
                      <option value="Publications">Publications</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Period / Year</label>
                    <input
                      type="text"
                      value={docItem.period}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, period: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Registration / Reference No.
                    </label>
                    <input
                      type="text"
                      value={docItem.registrationOrRefNo}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, registrationOrRefNo: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Document Title</label>
                    <input
                      type="text"
                      value={docItem.title}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, title: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Issuing Authority</label>
                    <input
                      type="text"
                      value={docItem.issuingAuthority}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, issuingAuthority: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Summary</label>
                  <textarea
                    rows={2}
                    value={docItem.summary}
                    onChange={(e) => {
                      const next = [...draft.legalAndReports];
                      next[idx] = { ...docItem, summary: e.target.value };
                      setDraft((p) => ({ ...p, legalAndReports: next }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Status Badge Label</label>
                    <input
                      type="text"
                      value={docItem.statusLabel}
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, statusLabel: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      PDF / Document Download URL (Google Drive or Hosted Link)
                    </label>
                    <input
                      type="url"
                      value={docItem.documentUrl}
                      placeholder="https://..."
                      onChange={(e) => {
                        const next = [...draft.legalAndReports];
                        next[idx] = { ...docItem, documentUrl: e.target.value };
                        setDraft((p) => ({ ...p, legalAndReports: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2 border-t border-[#DCE8E3]">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        legalAndReports: p.legalAndReports.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Document</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5C: DONATION CAMPAIGNS & BANK DETAILS */}
      {activeTab === 'campaigns' && (
        <div className="space-y-8">
          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Official Bank Transfer &amp; UPI Details
              </h2>
              <p className="text-xs text-[#4A5D58] mt-1">
                Displayed on the Donate &amp; Campaigns page alongside your official QR code (upload QR image in Photos &amp; Media Library under &quot;Donate Page — Official UPI QR Code Image&quot;).
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(
                [
                  ['accountName', 'Account Holder Name'],
                  ['bankName', 'Bank Name'],
                  ['accountNumber', 'Account Number'],
                  ['ifscCode', 'IFSC Code'],
                  ['branchName', 'Branch Name & Location'],
                  ['upiId', 'Official UPI ID'],
                ] as [keyof typeof draft.donationBank, string][]
              ).map(([field, label]) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-[#122F2A] mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={draft.donationBank[field]}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        donationBank: { ...p.donationBank, [field]: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#122F2A] mb-1">
                Tax Exemption / 80G Receipt Note
              </label>
              <textarea
                rows={2}
                value={draft.donationBank.taxExemptionNote}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    donationBank: { ...p.donationBank, taxExemptionNote: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
              />
            </div>
          </section>

          <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Donation Campaigns ({draft.donationCampaigns.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft((p) => ({
                    ...p,
                    donationCampaigns: [
                      {
                        id: generateSafeId('camp'),
                        title: 'New Community Support Campaign',
                        focusArea: 'Livelihood & Skill Development',
                        location: 'Tripura',
                        summary: 'Describe how contributions support this VHAT programme.',
                        impactHighlight: 'Verified programme milestone',
                        goalAmountInr: null,
                        raisedAmountInr: null,
                        imageUrl: '',
                        isActive: true,
                      },
                      ...p.donationCampaigns,
                    ],
                  }))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Campaign</span>
              </button>
            </div>

            <div className="space-y-5">
              {draft.donationCampaigns.map((camp: DonationCampaignItem, idx: number) => (
                <div
                  key={camp.id}
                  className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold mb-1">Campaign Title</label>
                      <input
                        type="text"
                        value={camp.title}
                        onChange={(e) => {
                          const next = [...draft.donationCampaigns];
                          next[idx] = { ...camp, title: e.target.value };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Focus Area</label>
                      <input
                        type="text"
                        value={camp.focusArea}
                        onChange={(e) => {
                          const next = [...draft.donationCampaigns];
                          next[idx] = { ...camp, focusArea: e.target.value };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Location</label>
                      <input
                        type="text"
                        value={camp.location}
                        onChange={(e) => {
                          const next = [...draft.donationCampaigns];
                          next[idx] = { ...camp, location: e.target.value };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Impact Highlight</label>
                      <input
                        type="text"
                        value={camp.impactHighlight}
                        onChange={(e) => {
                          const next = [...draft.donationCampaigns];
                          next[idx] = { ...camp, impactHighlight: e.target.value };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Goal Amount INR (optional)
                      </label>
                      <input
                        type="number"
                        min={0}
                        placeholder="Leave blank to hide"
                        value={camp.goalAmountInr ?? ''}
                        onChange={(e) => {
                          const val = e.target.value.trim();
                          const next = [...draft.donationCampaigns];
                          next[idx] = {
                            ...camp,
                            goalAmountInr: val === '' ? null : Number(val),
                          };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Raised INR (optional)
                      </label>
                      <input
                        type="number"
                        min={0}
                        placeholder="0"
                        value={camp.raisedAmountInr ?? ''}
                        onChange={(e) => {
                          const val = e.target.value.trim();
                          const next = [...draft.donationCampaigns];
                          next[idx] = {
                            ...camp,
                            raisedAmountInr: val === '' ? null : Number(val),
                          };
                          setDraft((p) => ({ ...p, donationCampaigns: next }));
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Campaign Summary</label>
                    <textarea
                      rows={2}
                      value={camp.summary}
                      onChange={(e) => {
                        const next = [...draft.donationCampaigns];
                        next[idx] = { ...camp, summary: e.target.value };
                        setDraft((p) => ({ ...p, donationCampaigns: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE8E3]">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white border border-[#DCE8E3] rounded-lg cursor-pointer hover:bg-[#EEF6F3]">
                        <Upload className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                        <span>Upload Campaign Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => void handleCampaignImageUpload(idx, e)}
                          className="sr-only"
                        />
                      </label>
                      {camp.imageUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...draft.donationCampaigns];
                            next[idx] = { ...camp, imageUrl: '' };
                            setDraft((p) => ({ ...p, donationCampaigns: next }));
                          }}
                          className="text-xs font-bold text-[#9A6700] hover:underline cursor-pointer"
                        >
                          Remove Photo
                        </button>
                      )}
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#122F2A] cursor-pointer ml-2">
                        <input
                          type="checkbox"
                          checked={camp.isActive}
                          onChange={(e) => {
                            const next = [...draft.donationCampaigns];
                            next[idx] = { ...camp, isActive: e.target.checked };
                            setDraft((p) => ({ ...p, donationCampaigns: next }));
                          }}
                          className="w-4 h-4 accent-[#00715D]"
                        />
                        <span>Active Campaign</span>
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          donationCampaigns: p.donationCampaigns.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete Campaign</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5D: STORIES & BLOG */}
      {activeTab === 'stories' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                Success Stories &amp; Field Blog ({draft.storiesAndBlogs.length})
              </h2>
              <p className="text-xs text-[#4A5D58] mt-1">
                Publish community impact stories and field notes shown on the Stories &amp; Blog tab.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setDraft((p) => ({
                  ...p,
                  storiesAndBlogs: [
                    {
                      id: generateSafeId('story'),
                      title: 'New VHAT Story / Field Blog',
                      postType: 'Success Story',
                      category: 'Welfare of Divyangjans',
                      date: '2026',
                      location: 'Tripura',
                      authorOrProgramme: 'VHAT Programme Team',
                      excerpt: 'Enter concise summary excerpt for card preview.',
                      paragraphs: ['Enter full verified story paragraphs separated by a blank line.'],
                      imageUrl: '',
                      verifiedMetricLabel: 'Verified VHAT Record',
                    },
                    ...p.storiesAndBlogs,
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Story / Blog Post</span>
            </button>
          </div>

          <div className="space-y-5">
            {draft.storiesAndBlogs.map((post: StoryBlogPost, idx: number) => (
              <div
                key={post.id}
                className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Post Type</label>
                    <select
                      value={post.postType}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = {
                          ...post,
                          postType: e.target.value as StoryBlogPost['postType'],
                        };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    >
                      <option value="Success Story">Success Story</option>
                      <option value="Field Blog">Field Blog</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <input
                      type="text"
                      value={post.category}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, category: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Date / Period</label>
                    <input
                      type="text"
                      value={post.date}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, date: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Location</label>
                    <input
                      type="text"
                      value={post.location}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, location: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Title / Headline</label>
                    <input
                      type="text"
                      value={post.title}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, title: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Author or Source Programme
                    </label>
                    <input
                      type="text"
                      value={post.authorOrProgramme}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, authorOrProgramme: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Short Excerpt</label>
                    <textarea
                      rows={2}
                      value={post.excerpt}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, excerpt: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Verified Metric Badge Label
                    </label>
                    <input
                      type="text"
                      value={post.verifiedMetricLabel}
                      onChange={(e) => {
                        const next = [...draft.storiesAndBlogs];
                        next[idx] = { ...post, verifiedMetricLabel: e.target.value };
                        setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                      }}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Full Article Paragraphs (separated by blank line)
                  </label>
                  <textarea
                    rows={4}
                    value={post.paragraphs.join('\n\n')}
                    onChange={(e) => {
                      const next = [...draft.storiesAndBlogs];
                      next[idx] = {
                        ...post,
                        paragraphs: e.target.value.split(/\n\n+/).filter(Boolean),
                      };
                      setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE8E3]">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white border border-[#DCE8E3] rounded-lg cursor-pointer hover:bg-[#EEF6F3]">
                      <Upload className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                      <span>Upload Cover Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleStoryImageUpload(idx, e)}
                        className="sr-only"
                      />
                    </label>
                    {post.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...draft.storiesAndBlogs];
                          next[idx] = { ...post, imageUrl: '' };
                          setDraft((p) => ({ ...p, storiesAndBlogs: next }));
                        }}
                        className="text-xs font-bold text-[#9A6700] hover:underline cursor-pointer"
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        storiesAndBlogs: p.storiesAndBlogs.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Post</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5E: EXECUTIVE COMMITTEE & CORE TEAM */}
      {activeTab === 'team' && (
        <div className="space-y-8">
          {teamTabMessage && (
            <div
              role={teamTabMessage.type === 'err' ? 'alert' : 'status'}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold border ${
                teamTabMessage.type === 'err'
                  ? 'bg-[#FEF3C7] border-[#F59E0B]/50 text-[#78350F]'
                  : 'bg-[#EEF6F3] border-[#00715D]/30 text-[#072D26]'
              }`}
            >
              {teamTabMessage.text}
            </div>
          )}

          <div className="bg-[#EEF6F3] border border-[#00715D]/25 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <p className="text-sm font-extrabold text-[#072D26]">
                Unlimited Members &amp; Portraits Supported
              </p>
              <p className="text-xs text-[#4A5D58] leading-relaxed">
                Click <strong>Add Executive Member</strong> or <strong>Add Core Team Member</strong> to add as many members as needed. Uploaded portraits are saved separately in the Media Library immediately, and clicking <strong>Save Team Changes</strong> saves all updated names, designations, and profiles live on the website.
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleSaveContent()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-extrabold bg-[#072D26] text-[#FFC107] rounded-xl hover:bg-[#00715D] hover:text-white disabled:opacity-60 cursor-pointer shrink-0"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{busy ? 'Saving...' : 'Save Team Changes'}</span>
            </button>
          </div>

          {(
            [
              {
                key: 'executiveCommitteeMembers' as const,
                slotPrefix: 'exec-committee-' as const,
                title: 'Executive Committee Members',
                subtitle:
                  'Add or update any number of VHAT Executive Committee office-bearers and members along with their portrait photographs.',
                addLabel: 'Add Executive Member',
                defaultDesignation: 'Executive Committee Member',
                defaultUnit: 'Executive Committee · Agartala, Tripura',
              },
              {
                key: 'coreTeamMembers' as const,
                slotPrefix: 'core-team-' as const,
                title: 'Core Team Members',
                subtitle:
                  'Add or update any number of VHAT Core Team coordinators, project leads, and staff members with portrait photographs.',
                addLabel: 'Add Core Team Member',
                defaultDesignation: 'Programme Coordinator',
                defaultUnit: 'VHAT Programme Operations · Tripura',
              },
            ] as const
          ).map((groupCfg) => {
            const members = draft[groupCfg.key];
            return (
              <section
                key={groupCfg.key}
                className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#072D26]">
                      {groupCfg.title} ({members.length})
                    </h2>
                    <p className="text-xs text-[#4A5D58] mt-1">{groupCfg.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        [groupCfg.key]: [
                          ...p[groupCfg.key],
                          {
                            id: generateSafeId(groupCfg.key === 'executiveCommitteeMembers' ? 'exec' : 'core'),
                            name: '',
                            designation: groupCfg.defaultDesignation,
                            unitOrCommittee: groupCfg.defaultUnit,
                            bio: '',
                            photoUrl: '',
                            isPublished: true,
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>{groupCfg.addLabel}</span>
                  </button>
                </div>

                <div className="space-y-5">
                  {members.map((member: TeamMemberProfile, idx: number) => {
                    const resolvedPhoto = resolveTeamMemberPhoto(
                      mediaList,
                      member,
                      groupCfg.slotPrefix,
                      idx,
                      true
                    );
                    const previewUrl = resolvedPhoto.imageUrl;
                    const isUploadingThis = uploadingMemberId === member.id;

                    return (
                      <div
                        key={member.id}
                        className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                      >
                        <div className="md:col-span-3 space-y-3">
                          <div className="w-32 h-40 rounded-2xl overflow-hidden border border-[#072D26]/20 bg-[#EEF6F3] flex items-center justify-center">
                            {previewUrl ? (
                              <img
                                src={previewUrl}
                                alt={member.name || member.designation || 'Member portrait'}
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <span className="text-xs text-[#4A5D58] text-center px-3">
                                {isUploadingThis ? 'Uploading...' : 'No portrait uploaded yet'}
                              </span>
                            )}
                          </div>
                          {previewUrl && resolvedPhoto.isPublished === false && (
                            <p className="text-[11px] font-bold text-[#9A6700]">
                              Photo is hidden in Media Library — edit &amp; publish it to show publicly.
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white border border-[#DCE8E3] rounded-lg cursor-pointer hover:bg-[#EEF6F3]">
                              <Upload className="w-3.5 h-3.5 text-[#00715D]" aria-hidden="true" />
                              <span>
                                {isUploadingThis
                                  ? 'Uploading...'
                                  : previewUrl
                                  ? 'Replace Photo'
                                  : 'Upload Photo'}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                disabled={busy}
                                onChange={(e) => void handleTeamPhotoUpload(groupCfg.key, idx, e)}
                                className="sr-only"
                              />
                            </label>
                            {previewUrl && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  void handleRemoveTeamPhoto(
                                    groupCfg.key,
                                    idx,
                                    member,
                                    resolvedPhoto.mediaId
                                  )
                                }
                                className="text-xs font-bold text-[#9A6700] hover:underline cursor-pointer"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-[#4A5D58] mb-1">
                              Or External Photo URL
                            </label>
                            <input
                              type="text"
                              value={member.photoUrl.startsWith('data:') ? '' : member.photoUrl}
                              placeholder="https://..."
                              onChange={(e) => {
                                const next = [...draft[groupCfg.key]];
                                next[idx] = { ...member, photoUrl: e.target.value };
                                setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DCE8E3] rounded-lg"
                            />
                          </div>
                        </div>

                        <div className="md:col-span-9 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-xs font-semibold mb-1">Full Name</label>
                              <input
                                type="text"
                                value={member.name}
                                placeholder={
                                  extractNameFromMediaTitle(resolvedPhoto.mediaTitle) ||
                                  "Enter member's full name"
                                }
                                onChange={(e) => {
                                  const next = [...draft[groupCfg.key]];
                                  next[idx] = { ...member, name: e.target.value };
                                  setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                                }}
                                className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                              />
                              {!member.name.trim() && extractNameFromMediaTitle(resolvedPhoto.mediaTitle) && (
                                <p className="mt-1 text-[11px] text-[#00715D] font-medium">
                                  Showing photo title &ldquo;{extractNameFromMediaTitle(resolvedPhoto.mediaTitle)}&rdquo; on website
                                </p>
                              )}
                            </div>
                            <div>
                              <label className="block text-xs font-semibold mb-1">Designation / Role</label>
                              <input
                                type="text"
                                value={member.designation}
                                placeholder="e.g. Vice President"
                                onChange={(e) => {
                                  const next = [...draft[groupCfg.key]];
                                  next[idx] = { ...member, designation: e.target.value };
                                  setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                                }}
                                className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold mb-1">Committee / Unit</label>
                              <input
                                type="text"
                                value={member.unitOrCommittee}
                                placeholder="Committee or programme unit"
                                onChange={(e) => {
                                  const next = [...draft[groupCfg.key]];
                                  next[idx] = { ...member, unitOrCommittee: e.target.value };
                                  setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                                }}
                                className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold mb-1">Short Profile / Responsibilities</label>
                            <textarea
                              rows={2}
                              value={member.bio}
                              placeholder="Enter verified role and responsibilities."
                              onChange={(e) => {
                                const next = [...draft[groupCfg.key]];
                                next[idx] = { ...member, bio: e.target.value };
                                setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                              }}
                              className="w-full px-3 py-2 text-sm bg-white border border-[#DCE8E3] rounded-xl"
                            />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE8E3]">
                            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#122F2A] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={member.isPublished !== false}
                                onChange={(e) => {
                                  const next = [...draft[groupCfg.key]];
                                  next[idx] = { ...member, isPublished: e.target.checked };
                                  setDraft((p) => ({ ...p, [groupCfg.key]: next }));
                                }}
                                className="w-4 h-4 accent-[#00715D]"
                              />
                              <span>Display on Public Website</span>
                            </label>

                            <button
                              type="button"
                              onClick={() => {
                                const docId = getTeamMediaDocId(member.id);
                                if (mediaList.some((m) => m.id === docId)) {
                                  void deleteMediaAsset(docId).then(() =>
                                    Promise.all([loadAdminCollections(), refreshContent()])
                                  );
                                }
                                setDraft((p) => ({
                                  ...p,
                                  [groupCfg.key]: p[groupCfg.key].filter((_, i) => i !== idx),
                                }));
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6700] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Delete Member</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 6: ENQUIRIES INBOX */}
      {activeTab === 'enquiries' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <Inbox className="w-5 h-5 text-[#00715D]" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">
              Public Enquiries Inbox ({enquiries.length})
            </h2>
          </div>

          {enquiries.length === 0 ? (
            <p className="text-sm text-[#4A5D58] py-6">
              No enquiries have been submitted yet via the Contact / Get Involved page.
            </p>
          ) : (
            <div className="space-y-4">
              {enquiries.map((enq) => (
                <article
                  key={enq.id}
                  className="bg-[#F8F7F2] border border-[#DCE8E3] rounded-2xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-extrabold text-[#072D26]">
                        {enq.fullName}
                      </p>
                      <p className="text-xs text-[#4A5D58]">
                        {enq.email}
                        {enq.organization ? ` · ${enq.organization}` : ''} · {enq.areaOfInterest}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          void handleUpdateEnquiry(
                            enq.id,
                            e.target.value as EnquiryRecord['status'],
                            enq.adminNotes || ''
                          )
                        }
                        className="px-2.5 py-1.5 text-xs font-bold bg-white border border-[#DCE8E3] rounded-lg"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleDeleteEnquiry(enq.id)}
                        aria-label="Delete enquiry"
                        className="p-1.5 text-[#9A6700] hover:bg-[#FFF9EB] rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#122F2A] leading-relaxed">{enq.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 7: BACKUP & RESTORE */}
      {activeTab === 'backup' && (
        <section className="bg-white border border-[#DCE8E3] rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-xl font-extrabold text-[#072D26]">
            Backup & Baseline Restore
          </h2>
          <p className="text-sm text-[#4A5D58] leading-relaxed max-w-2xl">
            Export your live VHAT CMS content and photo assignments as a JSON backup file, or reload VHAT&apos;s verified baseline text from the source document.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export VHAT Backup JSON</span>
            </button>

            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold border border-[#DCE8E3] text-[#072D26] rounded-xl hover:bg-[#EEF6F3] cursor-pointer"
            >
              <span>Reset Editor to Verified VHAT Baseline</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
