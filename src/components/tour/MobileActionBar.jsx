'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

/**
 * Phone-only bar fixed to the bottom of a tour page: price on the left,
 * the enquiry/booking action on the right. It slides away while the
 * booking card itself is on screen, and lifts the floating WhatsApp and
 * scroll-to-top buttons (via --fab-offset) so they never overlap it.
 */
export default function MobileActionBar({ price, isEnquiry }) {
  const [bookingInView, setBookingInView] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const numericPrice = Number(price);
  const hasPrice = Number.isFinite(numericPrice) && numericPrice > 0;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const booking = document.getElementById('booking');
    const footer = document.querySelector('footer');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === booking) setBookingInView(e.isIntersecting);
          if (e.target === footer) setFooterInView(e.isIntersecting);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    if (booking) io.observe(booking);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);

  const visible = !bookingInView && !footerInView;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const apply = () =>
      document.body.style.setProperty('--fab-offset', visible && mq.matches ? '76px' : '0px');
    apply();
    mq.addEventListener('change', apply);
    return () => {
      mq.removeEventListener('change', apply);
      document.body.style.removeProperty('--fab-offset');
    };
  }, [visible]);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}>
      <div className='mx-auto flex max-w-xl items-center justify-between gap-4'>
        <div className='min-w-0'>
          {hasPrice ? (
            <>
              <p className='text-xs text-muted-foreground'>From</p>
              <p className='font-heading text-lg font-semibold leading-tight text-foreground'>
                ₹{numericPrice.toLocaleString('en-IN')}
                <span className='ml-1 text-xs font-normal text-muted-foreground'>/ person</span>
              </p>
            </>
          ) : (
            <>
              <p className='text-xs text-muted-foreground'>Price</p>
              <p className='font-sans text-base font-semibold leading-tight text-foreground'>
                On request
              </p>
            </>
          )}
        </div>
        <Button asChild size='lg' className='shrink-0 rounded-full px-6 font-sans tracking-tight'>
          <a href='#booking' tabIndex={visible ? 0 : -1}>
            {isEnquiry ? 'Enquire Now' : 'Book Now'}
          </a>
        </Button>
      </div>
    </div>
  );
}
