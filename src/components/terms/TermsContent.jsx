"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function TermsContent({ sections = [], updatedAt }) {
  // Show the real last-edit date from the CMS, not today's date.
  const lastUpdated = updatedAt && new Date(updatedAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="relative h-[70vh] min-h-[420px] md:h-[70vh] md:min-h-[420px]">
        <Image
          src="/assets/polices-bg.jpeg"
          alt="Terms & Conditions"
          fill sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 hero-bottom-fade" />

        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4 italic tracking-wide drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
              Terms &amp; Conditions
            </h1>
            <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto mb-4">
              Please read carefully before using our services
            </p>
            {lastUpdated && (
              <p className="text-sm text-white/70">Last Updated: {lastUpdated}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ease: [0.22, 1, 0.36, 1], delay: 0.5, duration: 0.8 }}
            className="absolute bottom-12"
          >
            <span className="text-sm text-white">Scroll</span>
            <ArrowDown className="w-6 h-6 animate-bounce text-white mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Home
          </Link>

          <div className="prose prose-lg max-w-none text-muted-foreground wrap-break-word">
            {sections.length === 0 && (
              <p className="leading-relaxed">
                This page is being updated. For any questions, please{' '}
                <Link href="/contact" className="text-primary underline">
                  contact us
                </Link>
                .
              </p>
            )}
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6, delay: (index % 4) * 0.08 }}
                className="mb-10"
              >
                {section.title && (
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-4 tracking-tight">
                    {section.title}
                  </h2>
                )}

                {section.paragraphs.map((p, i) => (
                  <p key={i} className="leading-relaxed mb-4">
                    {p}
                  </p>
                ))}

                {section.list.length > 0 && (
                  <ul className="space-y-2 ml-6">
                    {section.list.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />

                        {/* WRAP FIX */}
                        <span className="flex-1 break-words whitespace-normal min-w-0">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
