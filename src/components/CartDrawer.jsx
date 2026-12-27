import React, { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  shippingFee,
  total,
  formatPrice,
  onUpdateQty,
  onRemove,
  onCheckout,
  dispatchTime,
}) {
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

  if (!isOpen) return null;

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#101216] shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#e5a952]" />
            <h2 className="font-display text-2xl font-medium tracking-wide text-[#f5f3ee]">
              Your Cart
            </h2>
            {totalCount > 0 && (
              <span className="rounded-full bg-[#e5a952]/15 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#e5a952]">
                {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f5f3ee] transition hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#9ca0a8]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-display text-2xl text-[#f5f3ee]">Your cart is empty</p>
              <p className="mt-1.5 max-w-xs text-sm text-[#9ca0a8]">
                Choose your 2027 Desk Calendar, Wall Calendar, or the Collector&apos;s Bundle.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#e5a952] px-6 py-2.5 text-sm font-semibold text-[#0b0c0e] transition hover:bg-[#efc072]"
              >
                Browse Editions
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-white/10 bg-[#161920] p-3"
                >
                  <div className="h-24 w-[70px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white">
                    <img
                      src={item.thumb}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#f5f3ee]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9ca0a8]">{item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1.5 text-[#9ca0a8] transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-white/15 bg-[#0e1014]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#f5f3ee] transition hover:bg-white/10"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums text-[#f5f3ee]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#f5f3ee] transition hover:bg-white/10"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#f5f3ee]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 bg-[#0d0f13] px-5 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#9ca0a8]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#f5f3ee]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#9ca0a8]">
                <span>Flat Pan-India Shipping</span>
                <span className="tabular-nums text-[#f5f3ee]">
                  {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="my-2 border-t border-white/10" />
              <div className="flex items-center justify-between text-base font-semibold text-[#f5f3ee]">
                <span>Total (INR)</span>
                <span className="text-lg tabular-nums text-[#e5a952]">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#e5a952] px-6 py-3.5 text-sm font-semibold text-[#0b0c0e] shadow-lg shadow-[#e5a952]/15 transition hover:bg-[#efc072] active:scale-[0.99]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#9ca0a8]">
              <Truck className="h-3.5 w-3.5 text-[#e5a952]/80" />
              Dispatches in {dispatchTime} • Manual UPI &amp; WhatsApp Order
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
