import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { submitPublicEnquiry } from '../lib/cmsService';

type InquiryType =
  | 'NGO / CBO Membership'
  | 'Institutional Partnership'
  | 'Volunteer / Support'
  | 'Programme Information'
  | 'General Enquiry';

export const ContactPage: React.FC = () => {
  const { content } = useCms();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Institutional Partnership');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const id = await submitPublicEnquiry({
        fullName: name,
        email,
        organization: organisation,
        areaOfInterest: inquiryType,
        message,
      });
      setSubmittedId(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? 'Unable to save enquiry right now. Please try again shortly.'
          : 'Unable to save enquiry right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setOrganisation('');
    setMessage('');
    setSubmittedId(null);
    setError(null);
  };

  return (
    <div className="bg-[#F8F7F2] text-[#122F2A]">
      <section className="bg-gradient-to-br from-[#072D26] via-[#0A3D34] to-[#005B4B] text-white border-b-4 border-[#FFC107] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-accent text-xl sm:text-2xl text-[#FFC107] font-bold">
            Collaborate, Volunteer &amp; Connect
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get Involved &amp; Contact VHAT
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed">
            Connect with the Voluntary Health Association of Tripura (VHAT) to explore NGO/CBO membership, partnerships, or community initiatives.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <section aria-label="Ways to get involved" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#EEF6F3] border border-[#00715D]/15 rounded-3xl p-6 space-y-2 shadow-sm hover-card-lift">
            <p className="text-xs font-mono text-[#00715D] font-bold">01 · PARTNERSHIP</p>
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">Partner With Us</h2>
            <p className="text-sm text-[#4A5D58] leading-relaxed">
              Collaborate with VHAT across healthcare, disability inclusion, skill development, livelihoods, or environmental action in Tripura.
            </p>
          </div>

          <div className="bg-[#FFF9EB] border border-[#FFC107]/35 rounded-3xl p-6 space-y-2 shadow-sm hover-card-lift">
            <p className="text-xs font-mono text-[#9A6700] font-bold">02 · NETWORKING</p>
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">Become a Member</h2>
            <p className="text-sm text-[#4A5D58] leading-relaxed">
              Grassroots NGOs and CBOs in Tripura can connect with VHAT&apos;s state-level network for capacity building, policy awareness, and shared advocacy.
            </p>
          </div>

          <div className="bg-white border border-[#E3EAE7] rounded-3xl p-6 space-y-2 shadow-sm hover-card-lift">
            <p className="text-xs font-mono text-[#072D26] font-bold">03 · COMMUNITY ACTION</p>
            <h2 className="font-display text-xl font-extrabold text-[#072D26]">
              Support Community Initiatives
            </h2>
            <p className="text-sm text-[#4A5D58] leading-relaxed">
              Volunteer in biodiversity observances, vocational fairs, or inclusive education and rehabilitation outreach programmes.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E3EAE7] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-extrabold text-[#072D26]">
              Send an Enquiry
            </h2>
            <p className="mt-1 text-sm text-[#4A5D58]">
              Enquiries submitted here are saved securely for review by the VHAT administrative team.
            </p>

            {submittedId ? (
              <div className="mt-6 bg-[#EEF6F3] border border-[#00715D]/25 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00715D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#072D26]">
                      Enquiry Submitted Successfully
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5D58] leading-relaxed">
                      Thank you, {name}. Your enquiry regarding <strong>{inquiryType}</strong> has been recorded (Reference ID:{' '}
                      <span className="font-mono text-xs">{submittedId}</span>) and is visible to VHAT administrators in the CMS Inbox.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 text-sm text-[#78350F] bg-[#FEF3C7] border border-[#F59E0B]/40 rounded-xl"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Full Name <span className="text-[#00715D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={160}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Email Address <span className="text-[#00715D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={200}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-org" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Organisation / Institution (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      maxLength={200}
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="NGO, CBO, or Institution"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-type" className="block text-sm font-bold text-[#072D26] mb-1.5">
                      Area of Interest
                    </label>
                    <select
                      id="contact-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                    >
                      <option value="Institutional Partnership">Institutional Partnership</option>
                      <option value="NGO / CBO Membership">NGO / CBO Membership</option>
                      <option value="Volunteer / Support">Volunteer / Support</option>
                      <option value="Programme Information">Programme Information</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-[#072D26] mb-1.5">
                    Message <span className="text-[#00715D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how you would like to connect with VHAT..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F2] border border-[#DCE8E3] rounded-xl text-[#122F2A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] disabled:opacity-60 transition-colors shadow-md cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#072D26] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
              <h2 className="font-display text-xl font-extrabold text-white pb-3 border-b border-white/15">
                Registered Office &amp; Official Details
              </h2>

              <div className="space-y-4 text-sm text-white/85">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#FFC107] font-semibold">Registered Office Address</p>
                    <p className="font-bold mt-0.5 text-white">{content.settings.registeredAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#FFC107] font-semibold">Official Phone Number</p>
                    <p className="font-bold mt-0.5 text-white">{content.settings.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#FFC107] font-semibold">Official Email Addresses</p>
                    <p className="font-bold mt-0.5 text-white break-all">{content.settings.contactEmail}</p>
                    {content.settings.secondaryEmail && (
                      <p className="font-bold mt-0.5 text-white/90 break-all">{content.settings.secondaryEmail}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#00715D] text-[#FFC107] flex items-center justify-center shrink-0 mt-0.5">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#FFC107] font-semibold">Website</p>
                    <p className="font-bold mt-0.5 text-white">{content.settings.website}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 text-xs text-white/75 leading-relaxed">
                Office address, phone, and email can be updated at any time from the Admin Console CMS.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
