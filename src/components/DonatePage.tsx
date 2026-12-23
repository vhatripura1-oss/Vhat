import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HandHeart,
  Landmark,
  Mail,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { resolveSlotMedia, submitPublicEnquiry } from '../lib/cmsService';
import { ScrollReveal } from './ScrollReveal';
import { FixedPhotoSlot } from './VisualPlates';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

export const DonatePage: React.FC = () => {
  const { content, mediaAssets } = useCms();

  const bannerMedia = resolveSlotMedia(mediaAssets, 'donate-banner-photo');
  const qrMedia = resolveSlotMedia(mediaAssets, 'donate-qr-photo');

  const activeCampaigns = content.donationCampaigns.filter((c) => c.isActive);

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    activeCampaigns[0]?.id || 'general'
  );
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [panOptional, setPanOptional] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedCampaign = activeCampaigns.find((c) => c.id === selectedCampaignId);
  const effectiveAmount = customAmount.trim() ? Number(customAmount) || 0 : amount;

  const handleSelectCampaign = (campaignId: string) => {
    setSelectedCampaignId(campaignId);
    const formEl = document.getElementById('donation-pledge-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim()) {
      setError('Please enter your name, email address, and mobile number to register your support.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(donorEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (effectiveAmount <= 0) {
      setError('Please select or enter a contribution amount greater than ₹0.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const campaignLabel = selectedCampaign?.title || 'VHAT General Programme Fund';
      const compiledDetails = [
        `Campaign: ${campaignLabel}`,
        `Pledged Amount (INR): ₹${effectiveAmount.toLocaleString('en-IN')}`,
        `Mobile: ${donorPhone.trim()}`,
        panOptional.trim() ? `PAN (for receipt): ${panOptional.trim().toUpperCase()}` : null,
        anonymous ? 'Public Acknowledgement: Keep Anonymous' : 'Public Acknowledgement: Standard',
        donorMessage.trim() ? `Donor Note: ${donorMessage.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      const refId = await submitPublicEnquiry({
        fullName: donorName,
        email: donorEmail,
        organization: `Donor Support · ₹${effectiveAmount.toLocaleString('en-IN')}`,
        areaOfInterest: `Donation Campaign: ${campaignLabel.slice(0, 90)}`,
        message: compiledDetails,
      });
      setSubmittedRef(refId);
    } catch (err) {
      setError(
        err instanceof Error
          ? 'Could not register your support pledge right now. Please try again.'
          : 'Could not register your support pledge right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      {/* Dark Forest Hero Banner */}
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
              Support Grassroots Action in Tripura
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Support VHAT &amp; Active Campaigns
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              Partner with Voluntary Health Association of Tripura (VHAT) through dedicated programme campaigns supporting Divyangjan rehabilitation at Shantineer, rural skill training, community health, and biodiversity drives.
            </p>
          </div>

          <div className="lg:col-span-5">
            <FixedPhotoSlot
              imageUrl={bannerMedia.imageUrl}
              altText={bannerMedia.altText || 'VHAT community support and campaigns in Tripura'}
              slotTitle="Donate & Campaigns Header Photo (16:9)"
              slotHint="Upload in Admin CMS → Donate & Campaigns Header Photo"
              aspectClass="aspect-video"
              roundedClass="rounded-3xl shadow-2xl"
              darkSurface
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Active Campaigns Grid */}
        <ScrollReveal>
          <section aria-labelledby="active-campaigns-heading" className="space-y-8">
            <div className="max-w-2xl">
              <span className="font-accent text-xl text-[#00715D] font-bold">
                Active Causes &amp; Field Campaigns
              </span>
              <h2
                id="active-campaigns-heading"
                className="mt-1 font-display text-2xl sm:text-4xl font-extrabold text-[#072D26]"
              >
                Choose a VHAT Campaign to Support
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4A5D58] leading-relaxed">
                Every campaign below corresponds to VHAT&apos;s ongoing programmes in Tripura and can be updated or expanded anytime from the Admin Console CMS.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {activeCampaigns.map((campaign) => {
                const hasGoal =
                  typeof campaign.goalAmountInr === 'number' && campaign.goalAmountInr > 0;
                const raised = campaign.raisedAmountInr || 0;
                const pct = hasGoal
                  ? Math.min(100, Math.round((raised / (campaign.goalAmountInr || 1)) * 100))
                  : 0;
                const isSelected = selectedCampaignId === campaign.id;

                return (
                  <article
                    key={campaign.id}
                    className={`bg-white rounded-3xl overflow-hidden border transition-all shadow-sm hover-card-lift flex flex-col justify-between ${
                      isSelected ? 'border-[#00715D] ring-2 ring-[#00715D]/20' : 'border-[#E3EAE7]'
                    }`}
                  >
                    <div>
                      <FixedPhotoSlot
                        imageUrl={campaign.imageUrl}
                        altText={campaign.title}
                        slotTitle="Campaign Photo Slot (16:10)"
                        slotHint="Upload campaign photo in Admin CMS → Donation Campaigns"
                        aspectClass="aspect-[16/10]"
                        roundedClass="rounded-none"
                      />

                      <div className="p-6 sm:p-7 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-bold text-[#00715D]">
                            {campaign.focusArea}
                          </span>
                          <span className="text-[#4A5D58]">{campaign.location}</span>
                        </div>

                        <h3 className="font-display text-xl font-extrabold text-[#072D26] leading-snug">
                          {campaign.title}
                        </h3>

                        <p className="text-sm text-[#4A5D58] leading-relaxed">{campaign.summary}</p>

                        <div className="bg-[#EEF6F3] border border-[#00715D]/15 rounded-2xl px-4 py-3 text-xs font-semibold text-[#072D26]">
                          Verified Context: {campaign.impactHighlight}
                        </div>

                        {hasGoal ? (
                          <div className="pt-2 space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                              <span className="text-[#00715D]">
                                Raised: ₹{raised.toLocaleString('en-IN')}
                              </span>
                              <span className="text-[#072D26]">
                                Goal: ₹{(campaign.goalAmountInr || 0).toLocaleString('en-IN')}
                              </span>
                            </div>
                            <div className="w-full h-2.5 rounded-full bg-[#DCE8E3] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#00715D] transition-all duration-500"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-[#4A5D58] pt-1">
                            Open programme support · Target amount &amp; progress can be configured in Admin CMS.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectCampaign(campaign.id)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFC107] text-[#072D26]'
                            : 'bg-[#00715D] text-white hover:bg-[#072D26]'
                        }`}
                      >
                        <HandHeart className="w-4 h-4" aria-hidden="true" />
                        <span>{isSelected ? 'Selected Below — Pledge Support' : 'Support This Campaign'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* Split Contribution Section: Direct Bank & UPI Details + Pledge Registration Form */}
        <section
          id="donation-pledge-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          {/* Left Column: Direct Bank Transfer & Official UPI QR */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#072D26] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="border-b border-white/15 pb-4">
                <span className="font-accent text-xl text-[#FFC107] font-bold">
                  Direct Bank &amp; UPI Transfer
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-extrabold text-white flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-[#FFC107]" aria-hidden="true" />
                  <span>Official Account Details</span>
                </h2>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <dt className="text-xs text-[#FFC107] font-semibold">Account Name</dt>
                  <dd className="font-bold text-white mt-0.5">{content.donationBank.accountName}</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <dt className="text-xs text-[#FFC107] font-semibold">Bank &amp; Branch</dt>
                    <dd className="font-bold text-white mt-0.5">
                      {content.donationBank.bankName}
                      {content.donationBank.branchName ? ` · ${content.donationBank.branchName}` : ''}
                    </dd>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <dt className="text-xs text-[#FFC107] font-semibold">IFSC Code</dt>
                    <dd className="font-mono font-bold text-white mt-0.5">
                      {content.donationBank.ifscCode}
                    </dd>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <dt className="text-xs text-[#FFC107] font-semibold">Account Number</dt>
                  <dd className="font-mono font-bold text-white mt-0.5">
                    {content.donationBank.accountNumber}
                  </dd>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <dt className="text-xs text-[#FFC107] font-semibold">Official UPI ID</dt>
                  <dd className="font-mono font-bold text-white mt-0.5">{content.donationBank.upiId}</dd>
                </div>
              </dl>

              {/* Fixed Square UPI QR Code Slot */}
              <div className="bg-white rounded-2xl p-4 text-[#072D26] space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00715D]">
                  <QrCode className="w-4 h-4" aria-hidden="true" />
                  <span>Official UPI QR Code Slot</span>
                </div>
                <div className="max-w-[220px] mx-auto">
                  <FixedPhotoSlot
                    imageUrl={qrMedia.imageUrl}
                    altText={qrMedia.altText || 'VHAT Official UPI QR Code'}
                    slotTitle="UPI QR Code (1:1)"
                    slotHint="Upload QR image in Admin CMS → Official UPI QR Code"
                    aspectClass="aspect-square"
                    roundedClass="rounded-xl"
                  />
                </div>
                <p className="text-[11px] text-center text-[#4A5D58]">
                  GPay / PhonePe / Paytm / BHIM — configure bank &amp; QR details in Admin CMS.
                </p>
              </div>

              <div className="pt-3 border-t border-white/15 space-y-2 text-xs text-white/80">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{content.donationBank.taxExemptionNote}</span>
                </p>
                <p className="flex items-center gap-2 pt-1">
                  <Phone className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{content.settings.contactPhone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#FFC107] shrink-0" aria-hidden="true" />
                  <span className="break-all">{content.settings.contactEmail}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FFC107] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{content.settings.registeredAddress}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Online Support & Pledge Form */}
          <div className="lg:col-span-7 bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm">
            <span className="font-accent text-xl text-[#00715D] font-bold">
              Direct Support &amp; Receipt Desk
            </span>
            <h2 className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold text-[#072D26]">
              Register Your Campaign Contribution / Pledge
            </h2>
            <p className="mt-1.5 text-sm text-[#4A5D58] leading-relaxed">
              Submit your pledge or transfer confirmation details below so VHAT&apos;s Agartala office can verify your contribution and send an official acknowledgement receipt.
            </p>

            {submittedRef ? (
              <div className="mt-6 bg-[#EEF6F3] border border-[#00715D]/25 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00715D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                      Support Pledge Recorded
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5D58] leading-relaxed">
                      Thank you, <strong>{donorName}</strong>, for supporting{' '}
                      <strong>{selectedCampaign?.title || 'VHAT Programmes'}</strong> with{' '}
                      <strong>₹{effectiveAmount.toLocaleString('en-IN')}</strong>. Reference ID:{' '}
                      <span className="font-mono text-xs">{submittedRef}</span>.
                    </p>
                    <p className="mt-2 text-xs text-[#4A5D58]">
                      Our team at Circuit House Area, Po- Kunjaban, Agartala will coordinate receipt confirmation at{' '}
                      <strong>{donorEmail}</strong>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setDonorMessage('');
                  }}
                  className="px-5 py-2.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer"
                >
                  Make Another Pledge
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitPledge} noValidate className="mt-6 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 text-sm text-[#78350F] bg-[#FEF3C7] border border-[#F59E0B]/40 rounded-xl"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="donate-campaign" className="block text-sm font-bold text-[#072D26] mb-1.5">
                    Select Campaign / Programme
                  </label>
                  <select
                    id="donate-campaign"
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                  >
                    {activeCampaigns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                    <option value="general">General Institutional Support — VHAT Tripura</option>
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-bold text-[#072D26] mb-2">
                    Select Contribution Amount (INR)
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {PRESET_AMOUNTS.map((val) => {
                      const active = !customAmount && amount === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount('');
                          }}
                          className={`px-4 py-2 text-sm font-extrabold rounded-xl border transition-colors tabular-nums cursor-pointer ${
                            active
                              ? 'bg-[#072D26] text-[#FFC107] border-[#072D26]'
                              : 'bg-[#F8F7F2] text-[#072D26] border-[#DCE8E3] hover:bg-[#EEF6F3]'
                          }`}
                        >
                          ₹{val.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                    <input
                      type="number"
                      min={1}
                      placeholder="Custom ₹"
                      aria-label="Custom contribution amount in INR"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-32 px-3.5 py-2 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-name" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Donor / Organisation Name <span className="text-[#00715D]">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Full name or institution"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-email" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Email Address (Receipt) <span className="text-[#00715D]">*</span>
                    </label>
                    <input
                      id="donor-email"
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="name@example.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-phone" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Mobile Number <span className="text-[#00715D]">*</span>
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      required
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-pan" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      PAN / CSR Reference (Optional)
                    </label>
                    <input
                      id="donor-pan"
                      type="text"
                      maxLength={20}
                      value={panOptional}
                      onChange={(e) => setPanOptional(e.target.value)}
                      placeholder="Optional for official receipt"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="donor-note" className="block text-sm font-bold text-[#072D26] mb-1.5">
                    Transaction Ref / Purpose Note (Optional)
                  </label>
                  <textarea
                    id="donor-note"
                    rows={3}
                    value={donorMessage}
                    onChange={(e) => setDonorMessage(e.target.value)}
                    placeholder="Share UPI/NEFT reference number if already transferred, or specify CSR/programme notes..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4A5D58] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="w-4 h-4 accent-[#00715D]"
                  />
                  <span>Keep my contribution anonymous on public acknowledgements</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] disabled:opacity-60 transition-colors shadow-md cursor-pointer"
                >
                  <span>
                    {submitting
                      ? 'Recording Pledge...'
                      : `Confirm Support Pledge (₹${effectiveAmount.toLocaleString('en-IN')})`}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
