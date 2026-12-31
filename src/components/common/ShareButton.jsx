'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

/**
 * Opens the phone's share sheet where supported (WhatsApp, Messages, etc.),
 * otherwise copies the page link and confirms with "Link copied".
 */
export default function ShareButton({ title, text, tone = 'default', className = '' }) {
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // dismissed by the visitor: nothing to do
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', url);
    }
  };

  const toneClass =
    tone === 'light'
      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
      : 'border-border bg-background text-foreground hover:border-primary hover:text-primary';

  return (
    <button
      type='button'
      onClick={onShare}
      className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 font-sans text-sm font-medium tracking-tight backdrop-blur-sm transition-colors ${toneClass} ${className}`}>
      {copied ? <Check className='h-4 w-4' /> : <Share2 className='h-4 w-4' />}
      <span aria-live='polite'>{copied ? 'Link copied' : 'Share'}</span>
    </button>
  );
}
