'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CONSENT_KEY = 'gt-consent';

/**
 * Cookie notice. Analytics and ad cookies stay off (Google Consent Mode
 * "denied", Meta pixel revoked; see app/layout.js) until the visitor accepts.
 */
export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      // storage blocked: keep the banner hidden and tracking denied
      return undefined;
    }
    if (stored) return undefined;
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const choose = (granted) => {
    const value = granted ? 'granted' : 'denied';
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore
    }
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: value,
        ad_user_data: value,
        ad_personalization: value,
        analytics_storage: value,
      });
    }
    if (typeof window.fbq === 'function') {
      window.fbq('consent', granted ? 'grant' : 'revoke');
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role='dialog'
      aria-live='polite'
      aria-label='Cookie preferences'
      className='animate-in fade-in-0 slide-in-from-bottom-4 fixed inset-x-3 bottom-3 z-[60] duration-500 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-sm'>
      <div className='rounded-2xl border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-md'>
        <div className='flex items-start gap-3'>
          <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
            <Cookie className='h-4 w-4' />
          </span>
          <div className='space-y-1'>
            <p className='font-sans text-base font-semibold tracking-tight text-foreground'>
              We value your privacy
            </p>
            <p className='text-sm leading-relaxed text-muted-foreground'>
              We use cookies to understand how visitors use our site and to improve your
              experience. See our{' '}
              <Link href='/policy' className='font-medium text-primary underline-offset-4 hover:underline'>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className='mt-4 flex gap-2'>
          <Button variant='outline' size='sm' className='flex-1' onClick={() => choose(false)}>
            Only necessary
          </Button>
          <Button size='sm' className='flex-1' onClick={() => choose(true)}>
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
