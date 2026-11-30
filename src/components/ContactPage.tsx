import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../data/galleryData';
import { InquiryTopic, Language } from '../types/gallery';

interface ContactPageProps {
  lang: Language;
  prefillTopic: InquiryTopic;
  prefillSubject: string;
  prefillMessage: string;
  prefillNonce: number;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  lang,
  prefillTopic,
  prefillSubject,
  prefillMessage,
  prefillNonce,
}) => {
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>(prefillTopic);
  const [subject, setSubject] = useState(prefillSubject);
  const [message, setMessage] = useState(prefillMessage);
  const [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  useEffect(() => {
    setTopic(prefillTopic);
    setSubject(prefillSubject);
    setMessage(prefillMessage);
    setSubmitted(false);
    setErrors({});
  }, [prefillTopic, prefillSubject, prefillMessage, prefillNonce]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (trimmedName.length < 2) {
      nextErrors.name = t.eName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = t.eEmail;
    }
    if (trimmedMsg.length < 5) {
      nextErrors.message = t.eMsg;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Original Paintings');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:doras.art.gallery@gmail.com?subject=${encodeURIComponent(
    `${topic}${subject.trim() ? ` - ${subject.trim()}` : ''}`
  )}&body=${encodeURIComponent(
    `${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  const successSummary =
    lang === 'hu'
      ? `Kedves ${name.trim()}, üzenetét rögzítettük. Hamarosan válaszolunk a(z) ${email.trim()} címre.`
      : `Dear ${name.trim()}, your message has been recorded. We will reply to ${email.trim()} soon.`;

  return (
    <div>
      <section className="border-b border-[var(--gallery-rule)] bg-[#EFE8DC] py-12 lg:py-14">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h1 className="mb-2.5 font-serif-display text-4xl text-[#1B1A19] sm:text-5xl">
            {t.navContact}
          </h1>
          <p className="max-w-[640px] text-[15px] text-[#665E57]">
            {t.conLead}
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--gallery-rule)] bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <h2 className="mb-2 font-serif-display text-3xl text-[#1B1A19]">
              Dora’s Art Gallery
            </h2>
            <p className="text-[15px] text-[#665E57]">{t.conSub}</p>

            <ul className="mt-6 divide-y divide-[var(--gallery-rule)] border-y border-[var(--gallery-rule)] text-[14.5px]">
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  {t.conAddr}
                </span>
                <div>{t.conAddrV}</div>
              </li>
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  {t.conHours}
                </span>
                <div className="tabular-nums">{t.conHoursV}</div>
              </li>
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  {t.conEmail}
                </span>
                <a
                  href="mailto:doras.art.gallery@gmail.com"
                  className="hover:text-[#8B2628]"
                >
                  doras.art.gallery@gmail.com
                </a>
              </li>
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  {t.conPhone}
                </span>
                <a href="tel:0640450541" className="tabular-nums hover:text-[#8B2628]">
                  0640450541
                </a>
              </li>
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  Instagram
                </span>
                <a
                  href="https://www.instagram.com/Dorasartgallery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#8B2628]/40 underline-offset-2 hover:text-[#8B2628]"
                >
                  @Dorasartgallery
                </a>
              </li>
              <li className="py-3.5">
                <span className="mb-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#8B2628]">
                  Facebook
                </span>
                <div>Dora’s Art Gallery</div>
              </li>
            </ul>
          </div>

          <div className="border border-[var(--gallery-rule)] bg-white p-6 sm:p-9">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="mb-4">
                    <label
                      htmlFor="c-name"
                      className="mb-1.5 block text-[13px] font-medium text-[#1B1A19]"
                    >
                      {t.fName}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[var(--gallery-rule)] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1B1A19] focus:border-[#8B2628] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#8B2628]">{errors.name}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="c-email"
                      className="mb-1.5 block text-[13px] font-medium text-[#1B1A19]"
                    >
                      {t.fEmail}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[var(--gallery-rule)] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1B1A19] focus:border-[#8B2628] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#8B2628]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="mb-4">
                    <label
                      htmlFor="c-type"
                      className="mb-1.5 block text-[13px] font-medium text-[#1B1A19]"
                    >
                      {t.fType}
                    </label>
                    <select
                      id="c-type"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                      className="w-full border border-[var(--gallery-rule)] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1B1A19] focus:border-[#8B2628] focus:bg-white focus:outline-none"
                    >
                      <option value="Original Paintings">{t.opt1}</option>
                      <option value="Art Exhibitions">{t.opt2}</option>
                      <option value="Custom Artwork">{t.opt3}</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="c-subj"
                      className="mb-1.5 block text-[13px] font-medium text-[#1B1A19]"
                    >
                      {t.fSubj}
                    </label>
                    <input
                      id="c-subj"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full border border-[var(--gallery-rule)] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1B1A19] focus:border-[#8B2628] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label
                    htmlFor="c-msg"
                    className="mb-1.5 block text-[13px] font-medium text-[#1B1A19]"
                  >
                    {t.fMsg}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-y border border-[var(--gallery-rule)] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1B1A19] focus:border-[#8B2628] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#8B2628]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full border border-[#8B2628] bg-[#8B2628] px-6 py-3 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-[#6B1B1D] hover:bg-[#6B1B1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2628]"
                >
                  {t.fSend}
                </button>
              </form>
            ) : (
              <div className="border border-[#8B2628] bg-[#EFE8DC] p-7">
                <div className="mb-2 flex items-center gap-2 text-[#8B2628]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-serif-display text-2xl text-[#1B1A19]">
                    {t.sTitle}
                  </h3>
                </div>
                <p className="mb-5 text-sm text-[#665E57]">{successSummary}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="border border-[#8B2628] bg-[#8B2628] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#6B1B1D]"
                  >
                    {t.sMail}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="border border-[#1B1A19] bg-transparent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#1B1A19] transition-colors hover:bg-[#1B1A19] hover:text-white"
                  >
                    {t.sNew}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
