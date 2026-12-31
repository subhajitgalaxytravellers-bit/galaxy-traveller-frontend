"use client";

import Image from "next/image";
import { whatsappHref } from "@/lib/phone";

const DEFAULT_MESSAGE = "Hello! I need assistance.";

const buttonClassName =
  "fixed bottom-[calc(1.5rem+var(--fab-offset,0px))] right-6 z-50 w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center hover:bg-[#1ebe5d] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xl";

// On a tour, destination or blog page, mention which page the visitor is on.
function pageMessage() {
  const path = window.location.pathname;
  if (!/^\/(tour|destination|blog)\//.test(path)) return DEFAULT_MESSAGE;
  const heading = document.querySelector("h1")?.textContent?.trim();
  const what = heading ? `"${heading}"` : "this";
  return `Hello! I'm interested in ${what}. ${window.location.href}`;
}

export default function WhatsAppButton({ phone }) {
  // Settings store a bare 10-digit number; wa.me needs the country code.
  const chatUrl = whatsappHref(phone, DEFAULT_MESSAGE);
  if (!chatUrl) return null; // no error—just hide CTA

  return (
    <a
      href={chatUrl}
      onClick={(e) => {
        const url = whatsappHref(phone, pageMessage());
        if (url) e.currentTarget.href = url;
      }}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Galaxy Travellers on WhatsApp"
      className={buttonClassName}
    >
      <Image
        src="/assets/whatapp.jpg"
        width={42}
        height={42}
        alt="WhatsApp"
        className="pointer-events-none rounded-full"
      />
    </a>
  );
}
