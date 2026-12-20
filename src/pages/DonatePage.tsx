import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Lock, CheckCircle2, CreditCard, Landmark, Smartphone, ShieldCheck } from 'lucide-react';
import { DONATION_DATA } from '../data/content';
import { SEO } from '../components/SEO';
import { PageBanner } from '../components/PageBanner';
import { FormField, inputBaseClass } from '../components/FormField';

const PRESET_AMOUNTS = [10, 25, 50, 100];

export function DonatePage() {
  const [params] = useSearchParams();
  const initialFreq = params.get('frequency') === 'monthly' ? 'monthly' : 'onetime';
  const initialAmtParam = Number(params.get('amount'));
  const initialPreset = PRESET_AMOUNTS.includes(initialAmtParam) ? initialAmtParam : 50;

  const [frequency, setFrequency] = useState<'onetime' | 'monthly'>(initialFreq);
  const [selectedAmount, setSelectedAmount] = useState<number | 'other'>(initialPreset);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'wallet'>('card');
  const [donor, setDonor] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const effectiveAmount = useMemo(() => {
    if (selectedAmount === 'other') {
      const n = Number(customAmount);
      return Number.isFinite(n) && n > 0 ? n : 0;
    }
    return selectedAmount;
  }, [selectedAmount, customAmount]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (effectiveAmount <= 0) {
      setError('Please select or enter a valid donation amount.');
      return;
    }
    if (!donor.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donor.email.trim())) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  // Compute SVG donut chart segments (85% / 8% / 7% sample placeholder)
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <>
      <SEO
        title="Donate to Save the Children | Give a Child a Better Future"
        description="Make a one-time or monthly gift to support education, health and nutrition, child protection, and emergency relief for children."
      />

      <PageBanner
        plainTitle="Change a Child’s Life"
        accentTitle="Today"
        description="Every contribution helps deliver nutritious meals, safe classrooms, healthcare, and protection for children who need it most."
        breadcrumbs={[{ label: 'Donate' }]}
      />

      <section className="py-14 md:py-20 bg-[#F6F7F9]">
        <div className="container-stc grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Donation form card */}
          <div className="lg:col-span-7 bg-white rounded-[24px] shadow-card p-6 sm:p-9">
            {submitted ? (
              <div role="status" className="text-center py-8">
                <div className="w-16 h-16 rounded-full icon-glass-red text-white flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 relative z-10" aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-[26px] text-[#111111]">
                  Thank You, {donor.name}!
                </h2>
                <p className="mt-3 text-[16px] text-[#333333] max-w-md mx-auto">
                  Your simulated{' '}
                  <strong>
                    ${effectiveAmount} {frequency === 'monthly' ? 'monthly' : 'one-time'}
                  </strong>{' '}
                  gift request via{' '}
                  <strong className="capitalize">{paymentMethod === 'wallet' ? 'Mobile Wallet' : paymentMethod === 'bank' ? 'Bank Transfer' : 'Card'}</strong>{' '}
                  has been validated.
                </p>
                <div className="mt-5 rounded-[14px] bg-[#FDECEE] px-4 py-3 text-[13.5px] text-[#B30022] max-w-md mx-auto">
                  Demo Notice: Front-end prototype only. No real charge was made. Integrate a PCI-compliant payment gateway (e.g., Stripe) before going live.
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-[#111111] px-6 py-2.5 font-display font-semibold text-[14px] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Make Another Test Gift
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* One-time / Monthly Toggle */}
                <div className="grid grid-cols-2 p-1.5 rounded-full bg-[#F6F7F9] mb-7">
                  <button
                    type="button"
                    onClick={() => setFrequency('onetime')}
                    className={`rounded-full py-3 font-display font-semibold text-[15px] min-h-[46px] transition-all ${
                      frequency === 'onetime'
                        ? 'bg-[#E4002B] text-white shadow-sm'
                        : 'text-[#111111] hover:text-[#E4002B]'
                    }`}
                  >
                    One-time
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`rounded-full py-3 font-display font-semibold text-[15px] min-h-[46px] transition-all ${
                      frequency === 'monthly'
                        ? 'bg-[#E4002B] text-white shadow-sm'
                        : 'text-[#111111] hover:text-[#E4002B]'
                    }`}
                  >
                    Monthly
                  </button>
                </div>

                {/* Amount Chips */}
                <fieldset>
                  <legend className="font-display font-semibold text-[15px] text-[#111111] mb-3">
                    Select Amount (USD)
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {PRESET_AMOUNTS.map((amt) => {
                      const active = selectedAmount === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setSelectedAmount(amt)}
                          className={`rounded-[14px] py-3 font-display font-bold text-[17px] border-[1.5px] min-h-[50px] tabular-nums transition-colors ${
                            active
                              ? 'bg-[#E4002B] border-[#E4002B] text-white'
                              : 'bg-white border-[#E8E8E8] text-[#111111] hover:border-[#E4002B]'
                          }`}
                        >
                          ${amt}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setSelectedAmount('other')}
                      className={`rounded-[14px] py-3 font-display font-semibold text-[15px] border-[1.5px] min-h-[50px] col-span-2 sm:col-span-1 transition-colors ${
                        selectedAmount === 'other'
                          ? 'bg-[#E4002B] border-[#E4002B] text-white'
                          : 'bg-white border-[#E8E8E8] text-[#111111] hover:border-[#E4002B]'
                      }`}
                    >
                      Other
                    </button>
                  </div>

                  {selectedAmount === 'other' && (
                    <div className="mt-3">
                      <label htmlFor="custom-amount" className="sr-only">
                        Custom amount in USD
                      </label>
                      <input
                        id="custom-amount"
                        type="number"
                        min="1"
                        step="1"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Enter custom amount (USD)"
                        className={inputBaseClass}
                      />
                    </div>
                  )}
                </fieldset>

                {/* Donor Details */}
                <div className="mt-7 space-y-4">
                  <h3 className="font-display font-semibold text-[15px] text-[#111111]">
                    Your Details
                  </h3>
                  <FormField id="donor-name" label="Full Name" required>
                    <input
                      id="donor-name"
                      type="text"
                      value={donor.name}
                      onChange={(e) => setDonor({ ...donor, name: e.target.value })}
                      placeholder="Full name"
                      className={inputBaseClass}
                    />
                  </FormField>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField id="donor-email" label="Email Address" required>
                      <input
                        id="donor-email"
                        type="email"
                        value={donor.email}
                        onChange={(e) => setDonor({ ...donor, email: e.target.value })}
                        placeholder="you@example.com"
                        className={inputBaseClass}
                      />
                    </FormField>
                    <FormField id="donor-phone" label="Phone (optional)">
                      <input
                        id="donor-phone"
                        type="tel"
                        value={donor.phone}
                        onChange={(e) => setDonor({ ...donor, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className={inputBaseClass}
                      />
                    </FormField>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <fieldset className="mt-7">
                  <legend className="font-display font-semibold text-[15px] text-[#111111] mb-3">
                    Payment Method
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'card' as const, label: 'Card', Icon: CreditCard },
                      { id: 'bank' as const, label: 'Bank Transfer', Icon: Landmark },
                      { id: 'wallet' as const, label: 'Mobile Wallet', Icon: Smartphone },
                    ].map(({ id, label, Icon }) => {
                      const active = paymentMethod === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id)}
                          className={`flex items-center justify-center gap-2 rounded-[12px] py-3 px-3 border-[1.5px] font-display font-medium text-[14px] min-h-[48px] transition-colors ${
                            active
                              ? 'border-[#E4002B] bg-[#FDECEE] text-[#E4002B]'
                              : 'border-[#E8E8E8] bg-white text-[#111111] hover:border-[#E4002B]/50'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <p role="alert" className="mt-4 text-[14px] font-medium text-[#B30022]">
                    {error}
                  </p>
                )}

                {/* TODO notice for payment gateway */}
                <p className="mt-5 text-[12.5px] text-[#6B6B6B] bg-[#F6F7F9] rounded-[12px] px-4 py-2.5">
                  Front-end prototype only — <strong>TODO:</strong> connect a live payment gateway before processing real donations.
                </p>

                <button
                  type="submit"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E4002B] text-white font-display font-bold text-[16px] py-4 min-h-[54px] shadow-[0_8px_20px_rgba(228,0,43,0.24)] hover:bg-[#B30022] transition-colors"
                >
                  <span>
                    Donate Now
                    {effectiveAmount > 0
                      ? ` · $${effectiveAmount}${frequency === 'monthly' ? '/mo' : ''}`
                      : ''}
                  </span>
                  <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#6B6B6B]">
                  <Lock className="w-4 h-4 text-[#E4002B]" aria-hidden="true" />
                  <span>Secure encrypted donation checkout</span>
                </div>
              </form>
            )}
          </div>

          {/* Right column: Donut chart, impact examples, bank transfer details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Where Your Money Goes */}
            <div className="bg-white rounded-[24px] shadow-card p-7">
              <h2 className="font-display font-bold text-[22px] text-[#111111]">
                Where Your Money <span className="text-[#E4002B]">Goes</span>
              </h2>
              <p className="text-[13px] text-[#6B6B6B] mt-1">
                Sample allocation (85 / 8 / 7 — placeholder figures)
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-40 h-40 shrink-0">
                  <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90" aria-label="Donation allocation chart: 85% Programs, 8% Fundraising, 7% Administration">
                    {DONATION_DATA.breakdown.map((seg) => {
                      const len = (seg.pct / 100) * circumference;
                      const offset = -cumulative;
                      cumulative += len;
                      return (
                        <circle
                          key={seg.label}
                          cx="80"
                          cy="80"
                          r={radius}
                          fill="transparent"
                          stroke={seg.color}
                          strokeWidth="22"
                          strokeDasharray={`${len} ${circumference - len}`}
                          strokeDashoffset={offset}
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display font-extrabold text-[26px] text-[#111111] tabular-nums">
                      85%
                    </span>
                    <span className="text-[11px] font-medium text-[#6B6B6B]">Programs</span>
                  </div>
                </div>

                <ul className="space-y-3 text-[14px] flex-1">
                  {DONATION_DATA.breakdown.map((seg) => (
                    <li key={seg.label} className="flex items-start gap-2.5">
                      <span
                        className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: seg.color }}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-display font-semibold text-[#111111] tabular-nums">
                          {seg.pct}%
                        </div>
                        <div className="text-[#6B6B6B] leading-snug">{seg.label}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Impact examples */}
            <div className="bg-white rounded-[24px] shadow-card p-7">
              <h3 className="font-display font-bold text-[19px] text-[#111111] mb-4">
                Your Impact by Amount
              </h3>
              <ul className="divide-y divide-[#E8E8E8]">
                {DONATION_DATA.impacts.map((imp) => (
                  <li key={imp.amount} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <span className="font-display font-bold text-[16px] text-[#E4002B] w-12 shrink-0 tabular-nums">
                      ${imp.amount}
                    </span>
                    <span className="text-[14.5px] leading-snug text-[#333333]">{imp.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bank Transfer Details Placeholder */}
            <div className="bg-[#FDECEE] rounded-[24px] p-7">
              <div className="flex items-center gap-2 font-display font-bold text-[18px] text-[#111111] mb-3">
                <ShieldCheck className="w-5 h-5 text-[#E4002B]" aria-hidden="true" />
                <span>Bank Transfer Details (Placeholder)</span>
              </div>
              <dl className="space-y-2 text-[14px] text-[#333333]">
                <div>
                  <dt className="text-[#6B6B6B] text-[12.5px]">Account Name</dt>
                  <dd className="font-medium">{DONATION_DATA.bankDetails.accountName}</dd>
                </div>
                <div>
                  <dt className="text-[#6B6B6B] text-[12.5px]">Bank</dt>
                  <dd className="font-medium">{DONATION_DATA.bankDetails.bankName}</dd>
                </div>
                <div>
                  <dt className="text-[#6B6B6B] text-[12.5px]">Account Number</dt>
                  <dd className="font-mono font-medium tabular-nums">{DONATION_DATA.bankDetails.accountNumber}</dd>
                </div>
                <div>
                  <dt className="text-[#6B6B6B] text-[12.5px]">SWIFT / BIC</dt>
                  <dd className="font-mono font-medium">{DONATION_DATA.bankDetails.swiftCode}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[12.5px] text-[#6B6B6B]">
                Security Note: Always verify official bank instructions directly with Save the Children before transferring funds.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
