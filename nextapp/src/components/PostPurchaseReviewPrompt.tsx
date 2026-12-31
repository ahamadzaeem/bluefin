'use client';
import { useEffect, useState } from 'react';
import ReviewModal from './ReviewModal';

export default function PostPurchaseReviewPrompt() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkPendingReview = () => {
      try {
        const pending = localStorage.getItem('bluefin_pending_review');
        const tsRaw = localStorage.getItem('bluefin_checkout_ts');
        const params = new URLSearchParams(window.location.search);
        if (params.get('review') === '1') {
          setOpen(true);
          return;
        }
        if (pending === '1') {
          const elapsed = tsRaw ? Date.now() - Number(tsRaw) : 99999;
          // Show when user returns to site after opening Shopify checkout
          if (elapsed > 2500) {
            setOpen(true);
          }
        }
      } catch {
        // ignore storage errors
      }
    };

    checkPendingReview();
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        checkPendingReview();
      }
    };
    window.addEventListener('focus', checkPendingReview);
    document.addEventListener('visibilitychange', onFocusOrVisible);
    return () => {
      window.removeEventListener('focus', checkPendingReview);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
    };
  }, []);

  const clearPending = () => {
    try {
      localStorage.removeItem('bluefin_pending_review');
      localStorage.removeItem('bluefin_checkout_ts');
    } catch {
      // ignore
    }
    setOpen(false);
  };

  return (
    <ReviewModal
      open={open}
      onClose={clearPending}
      title="Thank You for Your Order!"
      subtitle="We hope you love your BlueFin Omega-3 experience. Would you like to leave a quick review?"
      onSubmitted={clearPending}
    />
  );
}
