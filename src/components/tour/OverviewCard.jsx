"use client";
import { useState } from "react";
import {
  Calendar,
  Check,
  Facebook,
  Link2,
  Mail,
  MessageCircle,
  Phone,
  Share2,
  User,
  Users,
} from "lucide-react";

// WhatsApp mark built from lucide icons: speech bubble with a phone
const WhatsAppIcon = ({ className = "" }) => (
  <span className={`relative grid place-items-center ${className}`}>
    <MessageCircle className="h-4 w-4" />
    <Phone className="absolute h-[7px] w-[7px]" strokeWidth={3} />
  </span>
);

function ShareRow({ title }) {
  const [copied, setCopied] = useState(false);
  const pageUrl = () => window.location.href;
  const open = (url) => window.open(url, "_blank", "noopener,noreferrer");
  const msg = () => `${title} – ${pageUrl()}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", pageUrl());
    }
  };

  const options = [
    {
      label: "Share on WhatsApp",
      icon: WhatsAppIcon,
      hover: "hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#128C7E]",
      onClick: () => open(`https://wa.me/?text=${encodeURIComponent(msg())}`),
    },
    {
      label: "Share on Facebook",
      icon: Facebook,
      hover: "hover:border-[#1877F2] hover:bg-[#1877F2]/10 hover:text-[#1877F2]",
      onClick: () =>
        open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`),
    },
    {
      label: "Share by email",
      icon: Mail,
      hover: "hover:border-primary hover:bg-primary/10 hover:text-primary",
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(msg())}`;
      },
    },
    {
      label: copied ? "Link copied" : "Copy link",
      icon: copied ? Check : Link2,
      hover: "hover:border-primary hover:bg-primary/10 hover:text-primary",
      active: copied,
      onClick: copy,
    },
  ];

  return (
    <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/40 px-5 py-3">
      <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        <Share2 className="h-3.5 w-3.5 text-primary" />
        <span aria-live="polite">{copied ? "Link copied!" : "Share this trip"}</span>
      </span>
      <div className="flex items-center gap-1.5">
        {options.map(({ label, icon: Icon, hover, onClick, active }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            title={label}
            aria-label={label}
            className={`grid h-8 w-8 place-items-center rounded-full border bg-background text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
              active ? "border-primary bg-primary/10 text-primary" : `border-border ${hover}`
            }`}>
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function OverviewCard({
  title = "",
  duration = "—",
  nightsDays = "",
  price,
  suggestedAges = "—",
  maxGroupSize = "—",
}) {
  const numericPrice = Number(price);
  const hasValidPrice = Number.isFinite(numericPrice) && numericPrice > 0;

  const facts = [
    { icon: Calendar, label: "Duration", value: nightsDays ? `${nightsDays} · ${duration}` : duration },
    { icon: Users, label: "Group size", value: maxGroupSize },
    { icon: User, label: "Ages", value: suggestedAges },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className="px-5 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
          Trip at a glance
        </p>

        {/* Price is the headline */}
        <div className="mt-3 flex items-end justify-between gap-3 rounded-xl bg-primary/[0.06] px-4 py-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {hasValidPrice ? "Starting from" : "Price"}
            </p>
            <p className="font-heading text-2xl font-semibold leading-tight tracking-tight text-foreground">
              {hasValidPrice ? `₹${numericPrice.toLocaleString("en-IN")}` : "On request"}
            </p>
          </div>
          <p className="pb-1 text-xs text-muted-foreground">
            {hasValidPrice ? "per person" : "Enquire for a quote"}
          </p>
        </div>

        <dl className="mt-1 divide-y divide-border/70">
          {facts.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-4 py-3">
              <dt className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <item.icon className="h-4 w-4 text-primary" />
                {item.label}
              </dt>
              <dd className="text-right text-sm font-medium text-foreground">
                {item.value || "—"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ShareRow title={title} />
    </div>
  );
}
