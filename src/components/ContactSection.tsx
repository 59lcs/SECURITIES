import React, {useState, useEffect} from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  SECURITY_SERVICES,
  LOGISTICS_SERVICES,
} from '../data/companyData';
import {DurbanLocationMap} from './DurbanLocationMap';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  serviceRequired?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceRequired: '',
  message: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitBannerError, setSubmitBannerError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({...prev, serviceRequired: preselectedService}));
      setErrors((prev) => ({...prev, serviceRequired: undefined}));
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    const digitsCount = values.phone.replace(/\D/g, '').length;
    if (!values.phone.trim() || digitsCount < 9) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 9 digits).';
    }
    if (!values.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select the service you require.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        'Please share brief operational details (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({...prev, [name]: undefined}));
    }
    if (submitBannerError) {
      setSubmitBannerError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitBannerError(
        'Please review and complete the highlighted required fields before submitting.'
      );
      return;
    }

    setErrors({});
    setSubmitBannerError(null);
    setSubmitting(true);

    // Simulate network submission acknowledgement
    window.setTimeout(() => {
      const refCode = `RGS-${Date.now().toString().slice(-6)}`;
      setSubmitting(false);
      setSubmittedRef(refCode);
    }, 550);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
    setSubmitBannerError(null);
  };

  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappMessage
  )}`;

  const isCustomSectorPrefill =
    Boolean(form.serviceRequired) &&
    !SECURITY_SERVICES.some((s) => s.title === form.serviceRequired) &&
    !LOGISTICS_SERVICES.some((s) => s.title === form.serviceRequired) &&
    form.serviceRequired !== 'Combined Security & Logistics Package';

  return (
    <section id="contact" className="bg-[#F4F6F8] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C4953C] uppercase">
            Contact Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#071B33] sm:text-4xl [text-wrap:balance]">
            Speak With Our Durban Operations Desk
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Request a tailored security deployment proposal, logistics freight
            quotation, or integrated commercial protection plan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Details + WhatsApp + Verified Durban Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <h3 className="font-display text-lg font-bold text-[#071B33]">
                {COMPANY_INFO.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Security Services &amp; Logistics Solutions
              </p>

              <dl className="mt-6 space-y-5 border-t border-slate-100 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C4953C]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold text-[#071B33] uppercase">
                      Headquarters
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {COMPANY_INFO.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C4953C]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold text-[#071B33] uppercase">
                      Telephone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-mono font-medium text-[#071B33] hover:text-[#C4953C] transition-colors tabular-nums"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C4953C]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold text-[#071B33] uppercase">
                      Email Enquiries
                    </dt>
                    <dd className="mt-0.5 break-all">
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="font-medium text-[#071B33] hover:text-[#C4953C] transition-colors"
                      >
                        {COMPANY_INFO.emailDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C4953C]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold text-[#071B33] uppercase">
                      Operating Hours
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      <div>{COMPANY_INFO.officeHours}</div>
                      <div className="mt-0.5 text-xs font-semibold text-[#071B33]">
                        {COMPANY_INFO.dispatchHours}
                      </div>
                    </dd>
                  </div>
                </div>
              </dl>

              {/* WhatsApp + Click-to-Call Action Row */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#071B33] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0D2747] transition-colors whitespace-nowrap"
                >
                  <MessageSquare
                    className="h-4 w-4 text-[#D6A84F]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Operations</span>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#071B33] hover:border-[#071B33] hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#C4953C]" aria-hidden="true" />
                  <span>Call Operations</span>
                </a>
              </div>
            </div>

            {/* Verified Durban Location Google Map */}
            <DurbanLocationMap />
          </div>

          {/* Right Column: Validated Corporate Enquiry Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7">
            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="py-8 text-center sm:text-left"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#071B33]">
                  Enquiry Received
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Thank you, <span className="font-semibold text-[#071B33]">{form.fullName}</span>. Your quotation request for{' '}
                  <span className="font-semibold text-[#071B33]">{form.serviceRequired}</span> has been logged with our Durban coordination desk.
                </p>

                <div className="mt-6 rounded-lg border border-slate-200 bg-[#F4F6F8] p-4 text-left text-xs text-slate-700 space-y-1.5">
                  <div>
                    <span className="font-semibold text-[#071B33]">Reference Number:</span>{' '}
                    <span className="font-mono font-bold tabular-nums">{submittedRef}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#071B33]">Confirmation Email:</span>{' '}
                    {form.email}
                  </div>
                  {form.companyName && (
                    <div>
                      <span className="font-semibold text-[#071B33]">Organisation:</span>{' '}
                      {form.companyName}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#071B33] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D2747] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-slate-50 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 text-[#C4953C]" aria-hidden="true" />
                    <span>Follow Up on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#071B33]">
                    Request a Quotation
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Complete the form below and an operations coordinator will
                    respond promptly.
                  </p>
                </div>

                {submitBannerError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{submitBannerError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold text-[#071B33] uppercase"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="e.g. Thabo Mkhize"
                      className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#151B25] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#071B33] focus:ring-[#D6A84F]/40'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-bold text-[#071B33] uppercase"
                    >
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Optional organisation name"
                      className="mt-1.5 block w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-[#151B25] placeholder:text-slate-400 focus:border-[#071B33] focus:outline-none focus:ring-2 focus:ring-[#D6A84F]/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold text-[#071B33] uppercase"
                    >
                      Email Address <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@company.co.za"
                      className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#151B25] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#071B33] focus:ring-[#D6A84F]/40'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold text-[#071B33] uppercase"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+27 31 000 0000"
                      className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#151B25] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#071B33] focus:ring-[#D6A84F]/40'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-bold text-[#071B33] uppercase"
                  >
                    Service Required <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={form.serviceRequired}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.serviceRequired)}
                    className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#151B25] focus:outline-none focus:ring-2 ${
                      errors.serviceRequired
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#071B33] focus:ring-[#D6A84F]/40'
                    }`}
                  >
                    <option value="">Select a Security or Logistics Service</option>
                    {isCustomSectorPrefill && (
                      <option value={form.serviceRequired}>
                        {form.serviceRequired}
                      </option>
                    )}
                    <option value="Combined Security & Logistics Package">
                      Combined Security &amp; Logistics Package
                    </option>
                    <optgroup label="Security Services">
                      {SECURITY_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Logistics Services">
                      {LOGISTICS_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.serviceRequired}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold text-[#071B33] uppercase"
                  >
                    Operational Requirements <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share your Durban site location, shift coverage, cargo volume, or timeline..."
                    className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#151B25] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#071B33] focus:ring-[#D6A84F]/40'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#D6A84F] px-6 py-3 text-sm font-bold tracking-wide text-[#071B33] hover:bg-[#E0B764] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071B33]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
