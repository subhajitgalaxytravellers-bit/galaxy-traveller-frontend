'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TourCard } from '@/components/tour/TourCard';
import { Reveal } from '@/components/common/Reveal';

export default function SimilarTours({ tours = [] }) {
  if (!tours.length) return null;
  return (
    <section aria-labelledby='similar-tours' className='border-t border-border bg-muted/30 py-16'>
      <div className='container mx-auto px-5 lg:px-10'>
        <Reveal className='mb-8 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-wider text-primary'>
              Keep exploring
            </p>
            <h2 id='similar-tours' className='font-heading text-3xl font-bold italic tracking-wide md:text-4xl'>
              Similar tours
            </h2>
          </div>
          <Link
            href='/tours'
            className='inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all'>
            View all tours <ArrowRight className='h-4 w-4' />
          </Link>
        </Reveal>
        <div className='no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4'>
          {tours.map((t, i) => (
            <Reveal
              key={t.slug}
              delay={(i % 4) * 0.06}
              className='w-[80%] shrink-0 snap-start sm:w-[45%] md:w-auto'>
              <TourCard tour={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
