import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Smartphone,
  ShieldCheck,
  MessageCircle,
  QrCode,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi (NCT)',
  'Jammu & Kashmir',
  'Ladakh',
  'Chandigarh',
  'Puducherry',
  'Andaman & Nicobar Islands',
  'Dadra & Nagar Haveli and Daman & Diu',
  'Lakshadweep',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
  utr: '',
};

function generateOrderId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CAL-2027-${random}`;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  config,
  cartItems,
  subtotal,
  shippingFee,
  total,
  formatPrice,
  onOrderComplete,
  onShowToast,
}) {
  const [step, setStep] = useState(1); // 1 = Shipping, 2 = UPI Payment, 3 = Confirmation
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [showUtrHelp, setShowUtrHelp] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 3 && !confirmedOrder) {
      setStep(1);
    }
  }, [isOpen, step, confirmedOrder]);

  if (!isOpen) return null;

  const updateField = (field, value) => {
    let cleaned = value;
    if (field === 'phone') cleaned = value.replace(/\D/g, '').slice(0, 10);
    if (field === 'pinCode') cleaned = value.replace(/\D/g, '').slice(0, 6);
    if (field === 'utr') cleaned = value.replace(/\D/g, '').slice(0, 12);

    setForm((prev) => ({ ...prev, [field]: cleaned }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateShipping = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid 10-digit Indian WhatsApp number.';
    }
    if (!form.address.trim() || form.address.trim().length < 10) {
      next.address = 'Please enter your complete street address & landmark.';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city.';
    }
    if (!form.state.trim()) {
      next.state = 'Please select your state.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validatePayment = () => {
    const next = {};
    if (!/^\d{12}$/.test(form.utr.trim())) {
      next.utr = 'Please enter the exact 12-digit UPI UTR / Reference number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep(2);
    }
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(config.upiId);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = config.upiId;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedUpi(true);
    onShowToast('UPI ID copied to clipboard!');
    setTimeout(() => setCopiedUpi(false), 2200);
  };

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(
    config.upiPayeeName || config.storeName
  )}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent('2027 Calendar Order')}`;

  const buildOrderMessage = (order) => {
    const itemLines = order.items
      .map(
        (item) =>
          `• ${item.name} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
      )
      .join('\n');

    return [
      `Hi! I just placed an order for the *${config.storeName}*`,
      ``,
      `*Order ID:* ${order.orderId}`,
      `*UTR / Ref No:* ${order.utr}`,
      ``,
      `*Items Ordered:*`,
      itemLines,
      ``,
      `*Subtotal:* ${formatPrice(order.subtotal)}`,
      `*Shipping:* ${order.shippingFee === 0 ? 'Free' : formatPrice(order.shippingFee)}`,
      `*Total Paid:* ${formatPrice(order.total)} (UPI)`,
      ``,
      `*Customer Details:*`,
      `Name: ${order.customer.fullName}`,
      `WhatsApp: +91 ${order.customer.phone}`,
      `Email: ${order.customer.email}`,
      ``,
      `*Shipping Address:*`,
      `${order.customer.address}`,
      `${order.customer.city}, ${order.customer.state} - ${order.customer.pinCode}`,
      ``,
      `Please confirm receipt of payment and share dispatch updates. Thank you!`,
    ].join('\n');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateShipping()) {
      setStep(1);
      return;
    }
    if (!validatePayment()) return;

    const orderId = generateOrderId();
    const order = {
      orderId,
      items: cartItems.map((i) => ({ ...i })),
      subtotal,
      shippingFee,
      total,
      utr: form.utr.trim(),
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pinCode: form.pinCode.trim(),
      },
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const message = buildOrderMessage(order);
    const whatsappClean = config.whatsappNumber.replace(/\D/g, '').slice(-10);
    const waUrl = `https://wa.me/91${whatsappClean}?text=${encodeURIComponent(message)}`;

    order.message = message;
    order.waUrl = waUrl;

    // Open WhatsApp in a new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setConfirmedOrder(order);
    setStep(3);
    onOrderComplete();
    onShowToast(`Order ${orderId} created! Press Send in WhatsApp.`);
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.message);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = confirmedOrder.message;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedSummary(true);
    onShowToast('Order summary copied!');
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setErrors({});
    setConfirmedOrder(null);
    setForm(INITIAL_FORM);
    onClose();
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#0c0e12] px-3.5 py-2.5 text-sm text-[#f5f3ee] placeholder:text-[#666b75] outline-none transition focus:ring-2 ${
      errors[field]
        ? 'border-red-500/70 focus:border-red-400 focus:ring-red-500/20'
        : 'border-white/12 focus:border-[#e5a952]/70 focus:ring-[#e5a952]/15'
    }`;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
        onClick={step === 3 ? handleResetAndClose : onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/12 bg-[#111318] shadow-[0_30px_100px_rgba(0,0,0,0.85)] animate-scale-up sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                aria-label="Back to shipping details"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f3ee] transition hover:bg-white/15"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h2 className="font-display text-2xl font-medium leading-none text-[#f5f3ee]">
                {step === 1
                  ? 'Shipping Details'
                  : step === 2
                    ? 'Complete UPI Payment'
                    : 'Almost Done!'}
              </h2>
              {step < 3 && (
                <p className="mt-1 text-xs text-[#9ca0a8]">
                  Step {step} of 2 • Order Total:{' '}
                  <span className="font-semibold tabular-nums text-[#e5a952]">
                    {formatPrice(total)}
                  </span>
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={step === 3 ? handleResetAndClose : onClose}
            aria-label="Close checkout"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f3ee] transition hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Bar */}
        {step < 3 && (
          <div className="flex gap-1 bg-white/[0.03] px-5 py-2.5 sm:px-6">
            <div className="h-1 flex-1 rounded-full bg-[#e5a952]" />
            <div
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                step === 2 ? 'bg-[#e5a952]' : 'bg-white/10'
              }`}
            />
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* STEP 1: SHIPPING FORM */}
          {step === 1 && (
            <form id="shipping-form" onSubmit={handleContinueToPayment} noValidate>
              {/* Compact Cart Recap */}
              <div className="mb-5 rounded-2xl border border-white/10 bg-white/[0.025] p-3.5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#9ca0a8]">
                  <span>Order Summary</span>
                  <span className="tabular-nums text-[#f5f3ee]">
                    {cartItems.reduce((s, i) => s + i.quantity, 0)} item(s)
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm text-[#f5f3ee]/90"
                    >
                      <span>
                        {item.name} <span className="text-[#9ca0a8]">× {item.quantity}</span>
                      </span>
                      <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-white/10 pt-1.5 text-xs text-[#9ca0a8]">
                    <span>Flat Shipping</span>
                    <span className="tabular-nums text-[#f5f3ee]">
                      {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    autoComplete="name"
                    className={inputClass('fullName')}
                  />
                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="rohan@example.com"
                    autoComplete="email"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    10-digit WhatsApp Number *
                  </label>
                  <div className="flex items-stretch">
                    <span className="flex items-center rounded-l-xl border border-r-0 border-white/12 bg-[#171a21] px-3 text-sm font-medium text-[#9ca0a8]">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="9876543210"
                      autoComplete="tel-national"
                      className={`min-w-0 w-full rounded-r-xl rounded-l-none border bg-[#0c0e12] px-3.5 py-2.5 text-sm tabular-nums text-[#f5f3ee] placeholder:text-[#666b75] outline-none transition focus:ring-2 ${
                        errors.phone
                          ? 'border-red-500/70 focus:border-red-400 focus:ring-red-500/20'
                          : 'border-white/12 focus:border-[#e5a952]/70 focus:ring-[#e5a952]/15'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    Full Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="House / Flat No., Building, Street, Area, Landmark"
                    autoComplete="street-address"
                    className={inputClass('address')}
                  />
                  {errors.address && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">City *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Bengaluru"
                    autoComplete="address-level2"
                    className={inputClass('city')}
                  />
                  {errors.city && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    State / UT *
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    autoComplete="address-level1"
                    className={inputClass('state')}
                  >
                    <option value="" className="bg-[#111318]">
                      Select state
                    </option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st} className="bg-[#111318]">
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.state}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#c9cbd1]">
                    6-digit PIN Code *
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.pinCode}
                    onChange={(e) => updateField('pinCode', e.target.value)}
                    placeholder="e.g. 560001"
                    autoComplete="postal-code"
                    className={`${inputClass('pinCode')} tabular-nums`}
                  />
                  {errors.pinCode && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.pinCode}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#e5a952] px-6 py-3.5 text-sm font-semibold text-[#0b0c0e] shadow-lg shadow-[#e5a952]/15 transition hover:bg-[#efc072]"
              >
                Continue to UPI Payment
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* STEP 2: MANUAL UPI PAYMENT */}
          {step === 2 && (
            <form id="payment-form" onSubmit={handlePlaceOrder} noValidate className="space-y-5">
              {/* Total Amount Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5a952]/30 bg-[#e5a952]/10 px-4 py-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e5a952]">
                    Pay Exactly
                  </p>
                  <p className="text-2xl font-bold tabular-nums text-[#f5f3ee]">
                    {formatPrice(total)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-xs text-[#f5f3ee]/90">
                  <ShieldCheck className="h-4 w-4 text-[#e5a952]" />
                  <span>Direct UPI • Zero Fees</span>
                </div>
              </div>

              {/* QR + UPI ID Split */}
              <div className="grid items-center gap-5 rounded-2xl border border-white/10 bg-[#161920] p-4 sm:grid-cols-[210px_1fr] sm:p-5">
                {/* Static QR Image */}
                <div className="mx-auto flex w-full max-w-[210px] flex-col items-center">
                  <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl ring-1 ring-white/20">
                    {!qrFailed && config.qrImagePath ? (
                      <img
                        src={config.qrImagePath}
                        alt={`UPI QR Code for ${config.upiPayeeName}`}
                        className="h-auto w-full rounded-xl object-contain"
                        onError={() => setQrFailed(true)}
                      />
                    ) : (
                      <div className="flex h-48 w-44 flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-4 text-center text-zinc-600">
                        <QrCode className="mb-2 h-10 w-10 text-zinc-400" />
                        <p className="text-xs font-semibold">Add Your QR Image</p>
                        <p className="mt-1 text-[10px] text-zinc-500">
                          Replace <code>public/images/upi-qr.jpg</code>
                        </p>
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-center text-[11px] text-[#9ca0a8]">
                    Scan with GPay, PhonePe, Paytm or any UPI app
                  </p>
                </div>

                {/* Copy UPI ID & Mobile App Button */}
                <div className="space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9ca0a8]">
                      Payee Name
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#f5f3ee]">
                      {config.upiPayeeName}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9ca0a8]">
                      UPI ID
                    </p>
                    <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-[#0c0e12] p-1.5 pl-3.5">
                      <code className="min-w-0 flex-1 truncate text-sm font-medium text-[#f5f3ee]">
                        {config.upiId}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          copiedUpi
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-white/10 text-[#f5f3ee] hover:bg-white/20'
                        }`}
                      >
                        {copiedUpi ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Mobile UPI Deep Link */}
                  <div>
                    <a
                      href={upiDeepLink}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e5a952]/50 bg-[#e5a952]/12 px-4 py-3 text-sm font-semibold text-[#f5f3ee] transition hover:bg-[#e5a952]/20"
                    >
                      <Smartphone className="h-4 w-4 text-[#e5a952]" />
                      Pay {formatPrice(total)} via UPI App
                    </a>
                    <p className="mt-1.5 text-center text-[11px] text-[#9ca0a8]">
                      Opens GPay / PhonePe / Paytm on mobile with amount pre-filled
                    </p>
                  </div>
                </div>
              </div>

              {/* Required 12-digit UTR Field */}
              <div className="rounded-2xl border border-white/10 bg-[#161920] p-4 sm:p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="utr-input"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee]"
                  >
                    12-Digit UPI UTR / Ref Number *
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowUtrHelp((v) => !v)}
                    className="flex items-center gap-1 text-xs text-[#e5a952] hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Where to find?
                    {showUtrHelp ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {showUtrHelp && (
                  <div className="mb-3 rounded-xl border border-white/10 bg-[#0c0e12] p-3 text-xs leading-relaxed text-[#9ca0a8]">
                    After completing the payment, open your UPI app&apos;s payment receipt and copy
                    the <strong className="text-[#f5f3ee]">12-digit number</strong> labeled:
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
                      <li>
                        <strong className="text-[#f5f3ee]">Google Pay:</strong> UPI transaction ID
                      </li>
                      <li>
                        <strong className="text-[#f5f3ee]">PhonePe:</strong> UTR (under Transaction
                        Details)
                      </li>
                      <li>
                        <strong className="text-[#f5f3ee]">Paytm:</strong> UPI Ref. No.
                      </li>
                    </ul>
                  </div>
                )}

                <input
                  id="utr-input"
                  type="text"
                  inputMode="numeric"
                  value={form.utr}
                  onChange={(e) => updateField('utr', e.target.value)}
                  placeholder="Enter 12-digit UTR number (e.g. 436281940512)"
                  className={`${inputClass('utr')} text-base font-medium tracking-[0.12em] tabular-nums`}
                />
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  {errors.utr ? (
                    <span className="flex items-center gap-1 text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.utr}
                    </span>
                  ) : (
                    <span className="text-[#9ca0a8]">
                      Used to verify your payment instantly on WhatsApp.
                    </span>
                  )}
                  <span
                    className={`shrink-0 tabular-nums ${
                      form.utr.length === 12 ? 'text-emerald-400' : 'text-[#9ca0a8]'
                    }`}
                  >
                    {form.utr.length}/12
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-[#07190e] shadow-lg shadow-[#25D366]/20 transition hover:bg-[#31de72] active:scale-[0.99]"
              >
                <MessageCircle className="h-5 w-5" />
                Place Order via WhatsApp
              </button>

              <p className="text-center text-[11px] text-[#9ca0a8]">
                Clicking above opens WhatsApp with your complete order details pre-filled. Just tap{' '}
                <strong className="text-[#f5f3ee]">Send</strong> to confirm.
              </p>
            </form>
          )}

          {/* STEP 3: ORDER CONFIRMATION SCREEN */}
          {step === 3 && confirmedOrder && (
            <div className="py-2 text-center animate-fade-in">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5a952]">
                Order Draft Created
              </p>
              <h3 className="mt-1 font-display text-3xl font-medium text-[#f5f3ee]">
                Thank you, {confirmedOrder.customer.fullName.split(' ')[0]}!
              </h3>

              {/* Prominent Reminder */}
              <div className="mx-auto mt-4 max-w-md rounded-2xl border border-[#25D366]/35 bg-[#25D366]/10 p-4 text-sm text-[#e6f9ed]">
                <p className="font-semibold text-[#6ee7a0]">
                  One last step: press &ldquo;Send&rdquo; in WhatsApp!
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#c9e9d5]">
                  WhatsApp has opened in a new tab with your order &amp; UTR pre-filled. Your order
                  is confirmed as soon as you hit <strong>Send</strong>.
                </p>
              </div>

              {/* Order Details Card */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#161920] p-4 text-left text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca0a8]">
                      Order ID
                    </p>
                    <p className="font-mono text-base font-bold text-[#e5a952]">
                      {confirmedOrder.orderId}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca0a8]">
                      UTR Reference
                    </p>
                    <p className="font-mono text-sm font-medium text-[#f5f3ee]">
                      {confirmedOrder.utr}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 border-b border-white/10 py-3">
                  {confirmedOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-[#f5f3ee]/90">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-xs text-[#9ca0a8]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingFee === 0
                        ? 'Free'
                        : formatPrice(confirmedOrder.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 font-semibold text-[#f5f3ee]">
                    <span>Total Paid (UPI)</span>
                    <span className="tabular-nums text-[#e5a952]">
                      {formatPrice(confirmedOrder.total)}
                    </span>
                  </div>
                </div>

                <div className="pt-3 text-xs leading-relaxed text-[#9ca0a8]">
                  <p className="font-medium text-[#f5f3ee]">Delivering to:</p>
                  <p>{confirmedOrder.customer.address}</p>
                  <p>
                    {confirmedOrder.customer.city}, {confirmedOrder.customer.state} –{' '}
                    {confirmedOrder.customer.pinCode}
                  </p>
                  <p className="mt-1">
                    +91 {confirmedOrder.customer.phone} • {confirmedOrder.customer.email}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={confirmedOrder.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#07190e] transition hover:bg-[#31de72]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp Again
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-[#f5f3ee] transition hover:bg-white/10"
                >
                  {copiedSummary ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copiedSummary ? 'Copied' : 'Copy Details'}
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-4 text-xs font-medium text-[#9ca0a8] underline-offset-4 hover:text-[#f5f3ee] hover:underline"
              >
                Back to Store
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
