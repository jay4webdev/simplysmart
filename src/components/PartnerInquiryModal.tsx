import { useEffect, useState, FormEvent } from 'react';
import { PUDUCHERRY_BRANCH, SERVICES, TAMIL_NADU_BRANCHES } from '../data/simplySmartData';

interface PartnerInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedLocation?: string;
}

const ALL_LOCATIONS = [...TAMIL_NADU_BRANCHES.map((b) => b.name), PUDUCHERRY_BRANCH.name, 'Other District'];

export function PartnerInquiryModal({
  isOpen,
  onClose,
  preselectedLocation = 'Chennai',
}: PartnerInquiryModalProps) {
  const [agencyName, setAgencyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(preselectedLocation);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'LPG Mandatory Safety Inspection',
  ]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLocation(preselectedLocation);
  }, [preselectedLocation]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!agencyName.trim()) nextErrors.agencyName = 'Please enter your LPG agency name.';
    if (!contactName.trim()) nextErrors.contactName = 'Please enter a contact person name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service area.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-background/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-lg">
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-primary uppercase">
              Agency Partnership Inquiry
            </span>
            <h2
              id="partner-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Connect With Simply Smart
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close partnership modal"
            className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {submitted ? (
          <div className="py-gutter-xl flex flex-col items-start gap-gutter-md">
            <div className="w-12 h-12 rounded bg-light-tertiary text-light-on-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                task_alt
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Partnership Inquiry Prepared
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Thank you, <strong className="text-light-on-surface">{contactName}</strong>. Your
                inquiry for <strong className="text-light-on-surface">{agencyName}</strong> ({location})
                covering {selectedServices.length} service area
                {selectedServices.length > 1 ? 's' : ''} is ready.
              </p>
            </div>
            <div className="w-full p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary">
                Direct Operations Desk
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                info@simplysmart.in
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
              <a
                href={`mailto:info@simplysmart.in?subject=${encodeURIComponent(
                  `LPG Agency Partnership Inquiry — ${agencyName} (${location})`
                )}&body=${encodeURIComponent(
                  `Contact Person: ${contactName}\nPhone: ${phone}\nEmail: ${email}\nLocation: ${location}\nServices: ${selectedServices.join(', ')}\nNotes: ${notes || 'N/A'}`
                )}`}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  mail
                </span>
                <span>Send via Email Client</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="agency-name" className="font-label text-label-sm text-light-on-surface">
                  LPG Agency Name
                </label>
                <input
                  id="agency-name"
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  placeholder="e.g. Sri Murugan Indane Gas"
                  className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
                {errors.agencyName && (
                  <span className="font-body text-xs text-light-error">{errors.agencyName}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="font-label text-label-sm text-light-on-surface">
                  Contact Person
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full name"
                  className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
                {errors.contactName && (
                  <span className="font-body text-xs text-light-error">{errors.contactName}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="font-label text-label-sm text-light-on-surface">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agency@example.com"
                  className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
                {errors.email && (
                  <span className="font-body text-xs text-light-error">{errors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="font-label text-label-sm text-light-on-surface">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
                />
                {errors.phone && (
                  <span className="font-body text-xs text-light-error">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="branch-region" className="font-label text-label-sm text-light-on-surface">
                District / Nearest Operational Branch
              </label>
              <select
                id="branch-region"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              >
                {ALL_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-on-surface">
                Required Services
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICES.map((svc) => {
                  const isChecked = selectedServices.includes(svc.title);
                  return (
                    <label
                      key={svc.id}
                      className={`flex items-center gap-2.5 p-2.5 rounded border cursor-pointer transition-colors duration-state-change ${
                        isChecked
                          ? 'bg-light-surface-container border-light-primary text-light-on-surface'
                          : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleService(svc.title)}
                        className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-sm">{svc.tabLabel}</span>
                    </label>
                  );
                })}
              </div>
              {errors.services && (
                <span className="font-body text-xs text-light-error">{errors.services}</span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="agency-notes" className="font-label text-label-sm text-light-on-surface">
                Additional Notes (Optional)
              </label>
              <textarea
                id="agency-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Consumer base size, pending inspection targets, or preferred schedule..."
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <a
                href="mailto:info@simplysmart.in"
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                Or email info@simplysmart.in directly
              </a>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                <span>Submit Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
