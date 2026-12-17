import {FormEvent, useEffect, useState} from 'react';
import {useLocation} from 'react-router-dom';
import emailjs, {EmailJSResponseStatus} from '@emailjs/browser';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {COMPANY_INFO, IMAGES} from '../data/siteContent';
import PageHero from '../components/PageHero';
import {Reveal} from '../components/Reveal';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  projectDetails: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function ContactPage() {
  const location = useLocation();
  const routeState = location.state as {subject?: string} | null;

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    subject: routeState?.subject ?? '',
    projectDetails: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    document.title =
      'Contact Us | Diran Container Services (SMC-Private) Limited';
  }, []);

  useEffect(() => {
    if (routeState?.subject) {
      setValues((prev) => ({...prev, subject: routeState.subject ?? ''}));
    }
  }, [routeState?.subject]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!/^\d{7,15}$/.test(data.phone.trim())) {
      nextErrors.phone = 'Please enter a valid numeric phone number (7–15 digits).';
    }

    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please specify a brief subject for your inquiry.';
    }

    if (!data.projectDetails.trim() || data.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please describe your project requirements (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    const nextValue = field === 'phone' ? value.replace(/\D/g, '') : value;
    setValues((prev) => ({...prev, [field]: nextValue}));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmissionError('');
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmissionError(
        'The contact form email service is not configured yet. Please contact us by email or phone.',
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          title: values.subject.trim(),
          name: values.fullName.trim(),
          email: values.email.trim(),
          time: new Date().toLocaleString(),
          message: `${values.projectDetails.trim()}\n\nPhone: ${values.phone.trim()}`,
        },
        {publicKey},
      );

      setSubmittedData({...values});
      setValues({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        projectDetails: '',
      });
    } catch (error) {
      if (error instanceof EmailJSResponseStatus) {
        console.error('EmailJS request rejected:', {
          status: error.status,
          text: error.text,
        });
        setSubmissionError(
          `EmailJS error ${error.status}: ${error.text || 'The request was rejected.'} Please check the EmailJS settings and try again.`,
        );
      } else {
        console.error('Unexpected EmailJS contact form error:', error);
        setSubmissionError(
          'We could not send your inquiry because of a network or browser error. Please try again or contact us directly by email or phone.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        kicker={`${COMPANY_INFO.name} · Inquiries`}
        title="Let's Talk About Your Next Project"
        subtitle="Get in touch with Diran Container Services. Our team is ready to hear about your requirements."
        backgroundImage={IMAGES.modularOffices}
        backgroundAlt="Modern modular container site office exterior"
      />

      {/* Main Contact Grid: Official Details + Interactive Form */}
      <section className="py-16 lg:py-24 bg-[#F4F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Official Company Information Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl p-8 border border-[#164F91]/12 space-y-7">
                <div className="space-y-2 pb-6 border-b border-[#164F91]/10">
                  <p className="text-xs font-semibold text-[#2879C8]">
                    Official Contact Directory
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#172B45]">
                    {COMPANY_INFO.name}
                  </h2>
                </div>

                <div className="space-y-6 text-sm sm:text-base">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-[#164F91]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Chief Executive
                      </p>
                      <p className="font-display font-semibold text-[#172B45] mt-0.5">
                        {COMPANY_INFO.chiefExecutive}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#164F91]" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">
                        Phone Numbers &amp; Telephone
                      </p>
                      <div className="flex flex-col space-y-1.5 tabular-nums">
                        {COMPANY_INFO.phones.map((phone) => (
                          <a
                            key={phone.display}
                            href={phone.href}
                            className="font-semibold text-[#172B45] hover:text-[#2879C8] transition-colors inline-flex items-center gap-2"
                          >
                            <span>{phone.display}</span>
                          </a>
                        ))}
                        <a
                          href={COMPANY_INFO.telephone.href}
                          className="font-semibold text-[#172B45] hover:text-[#2879C8] transition-colors inline-flex items-center gap-2"
                        >
                          <span>Tel: {COMPANY_INFO.telephone.display}</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#164F91]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">
                        Email Address
                      </p>
                      <a
                        href={COMPANY_INFO.email.href}
                        className="font-semibold text-[#164F91] hover:text-[#2879C8] transition-colors break-all mt-0.5 inline-block"
                      >
                        {COMPANY_INFO.email.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F4F7FB] border border-[#164F91]/12 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#164F91]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Office Address
                      </p>
                      <p className="text-[#172B45] leading-relaxed mt-0.5">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#172B45] text-white rounded-xl p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-[#75B9ED] shrink-0" />
                  <h3 className="font-display font-bold text-lg">
                    Direct Consultation
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  For immediate discussions regarding container availability,
                  modification scope, or site visits in Gilgit, feel free to
                  call our direct numbers or write to our official email.
                </p>
              </div>
            </Reveal>

            {/* Contact Form Column */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="bg-white rounded-xl p-8 lg:p-10 border border-[#164F91]/12 shadow-[0_14px_38px_rgba(23,43,69,0.06)]">
                {submittedData ? (
                  <div className="py-6 space-y-6">
                    <div className="w-14 h-14 rounded-xl bg-[#F4F7FB] border border-[#2879C8]/30 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-[#164F91]" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#2879C8]">
                        Inquiry Sent
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#172B45]">
                        Inquiry Sent Successfully
                      </h3>
                      <p className="text-base text-slate-600 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#172B45]">{submittedData.fullName}</span>.
                        Your inquiry has been sent to our team. We will follow up
                        using the email address or phone number you provided.
                      </p>
                    </div>

                    <div className="p-5 rounded-lg bg-[#F4F7FB] border border-[#164F91]/10 space-y-2 text-sm text-slate-700">
                      <p>
                        <span className="font-semibold text-[#172B45]">Subject:</span>{' '}
                        {submittedData.subject}
                      </p>
                      <p>
                        <span className="font-semibold text-[#172B45]">Reply Email:</span>{' '}
                        {submittedData.email}
                      </p>
                      <p>
                        <span className="font-semibold text-[#172B45]">Phone:</span>{' '}
                        <span className="tabular-nums">{submittedData.phone}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#164F91]/25 text-[#172B45] font-display font-semibold text-sm hover:bg-[#F4F7FB] transition-colors whitespace-nowrap"
                      >
                        <span>Prepare Another Inquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172B45]">
                        Send an Inquiry
                      </h2>
                      <p className="text-sm text-slate-600">
                        Share your requirements below. All fields marked with * are
                        required.
                      </p>
                    </div>

                    {submissionError && (
                      <p
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submissionError}</span>
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-[#172B45]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={values.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'fullName-error' : undefined
                          }
                          className={`w-full px-4 py-3 rounded-lg bg-[#F4F7FB] border text-sm text-[#172B45] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.fullName
                              ? 'border-red-600 focus:ring-red-200'
                              : 'border-[#164F91]/18 focus:border-[#2879C8] focus:ring-[#75B9ED]/35'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="fullName-error"
                            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-[#172B45]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="name@company.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full px-4 py-3 rounded-lg bg-[#F4F7FB] border text-sm text-[#172B45] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-red-600 focus:ring-red-200'
                              : 'border-[#164F91]/18 focus:border-[#2879C8] focus:ring-[#75B9ED]/35'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-[#172B45]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="number"
                          inputMode="numeric"
                          value={values.phone}
                          onKeyDown={(e) => {
                            if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                              e.preventDefault();
                            }
                          }}
                          onWheel={(e) => e.currentTarget.blur()}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="03100000000"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={`w-full px-4 py-3 rounded-lg bg-[#F4F7FB] border text-sm text-[#172B45] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                            errors.phone
                              ? 'border-red-600 focus:ring-red-200'
                              : 'border-[#164F91]/18 focus:border-[#2879C8] focus:ring-[#75B9ED]/35'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="phone-error"
                            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="subject"
                          className="block text-sm font-semibold text-[#172B45]"
                        >
                          Subject *
                        </label>
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          value={values.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
                          placeholder="Container inquiry or project scope"
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={
                            errors.subject ? 'subject-error' : undefined
                          }
                          className={`w-full px-4 py-3 rounded-lg bg-[#F4F7FB] border text-sm text-[#172B45] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.subject
                              ? 'border-red-600 focus:ring-red-200'
                              : 'border-[#164F91]/18 focus:border-[#2879C8] focus:ring-[#75B9ED]/35'
                          }`}
                        />
                        {errors.subject && (
                          <p
                            id="subject-error"
                            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.subject}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="projectDetails"
                        className="block text-sm font-semibold text-[#172B45]"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="projectDetails"
                        name="projectDetails"
                        rows={5}
                        value={values.projectDetails}
                        onChange={(e) =>
                          handleChange('projectDetails', e.target.value)
                        }
                        placeholder="Tell us about your container requirements, intended application, site location, or timeline..."
                        aria-invalid={Boolean(errors.projectDetails)}
                        aria-describedby={
                          errors.projectDetails ? 'projectDetails-error' : undefined
                        }
                        className={`w-full px-4 py-3 rounded-lg bg-[#F4F7FB] border text-sm text-[#172B45] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all resize-y ${
                          errors.projectDetails
                            ? 'border-red-600 focus:ring-red-200'
                            : 'border-[#164F91]/18 focus:border-[#2879C8] focus:ring-[#75B9ED]/35'
                        }`}
                      />
                      {errors.projectDetails && (
                        <p
                          id="projectDetails-error"
                          className="flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.projectDetails}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#164F91] text-white font-display font-semibold text-sm hover:bg-[#2879C8] disabled:opacity-70 transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2879C8]"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Inquiry</span>
                          </>
                        )}
                      </button>

                      <p className="text-xs text-slate-500">
                        Your inquiry will be sent securely to our email. We will
                        only use your details to respond.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#164F91]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#2879C8]">
                Our Office Location
              </p>
              <h2 className="font-display text-3xl font-bold text-[#172B45] tracking-tight">
                Visit Us in Sakwar, Gilgit
              </h2>
              <p className="text-base text-slate-600">{COMPANY_INFO.address}</p>
            </div>

            <a
              href={COMPANY_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#164F91]/25 bg-[#F4F7FB] text-[#164F91] font-display font-semibold text-sm hover:bg-[#164F91] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl overflow-hidden border border-[#164F91]/15 bg-[#F4F7FB] shadow-[0_12px_32px_rgba(23,43,69,0.06)]">
              <div className="relative w-full h-[380px] sm:h-[440px]">
                <iframe
                  title="Diran Container Services Office Location Map — Sakwar, Gilgit"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
