import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import Link from 'next/link';
import { formatTourPlaceShort, formatTourTitle } from '@/lib/tourText';
import SafeImage from '@/components/common/SafeImage';

// "4N/5D" already carries its unit; plain numbers get "Days".
const formatDuration = (d) => {
  const v = String(d ?? '').trim();
  if (!v) return '';
  return /^\d+$/.test(v) ? `${v} ${v === '1' ? 'Day' : 'Days'}` : v;
};

export const TourCard = ({ tour }) => {
  const priceValue = Number(tour?.details?.pricePerPerson);
  const hasPrice = Number.isFinite(priceValue) && priceValue > 0;
  const displayTitle = formatTourTitle(tour?.title);
  const displayPlace = formatTourPlaceShort(tour?.place, displayTitle);

  return (
    <Link
      href={`/tour/${tour.slug}`}
      className='group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2'>
      <div className='relative h-[400px] overflow-hidden rounded-2xl border border-border/50 bg-muted transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lg'>
        <SafeImage
          src={tour.heroImg}
          seed={tour.slug || tour.title}
          alt={displayTitle}
          fill
          className='object-cover transition-transform duration-700 group-hover:scale-105'
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
        />

        {/* Readable text area at the bottom, light touch at the top for the pill */}
        <div className='absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10' />

        <div className='absolute inset-0 flex flex-col justify-between p-5'>
          <div className='flex items-start justify-between gap-3'>
            <span className='inline-flex h-7 min-w-0 items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-3 text-xs font-medium text-white backdrop-blur-sm'>
              <MapPin className='h-3.5 w-3.5 shrink-0' />
              <span className='max-w-[180px] truncate' title={displayPlace}>
                {displayPlace}
              </span>
            </span>
            <span className='grid h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full bg-white text-primary opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100'>
              <ArrowUpRight className='h-4 w-4' />
            </span>
          </div>

          <div>
            {Number(tour.reviews) > 0 && Number(tour.rating) > 0 && (
              <div className='mb-2 flex items-center gap-1.5 text-xs text-white/90'>
                <Star className='h-3.5 w-3.5 fill-amber-400 text-amber-400' />
                <span className='font-semibold'>{tour.rating}</span>
                <span className='text-white/70'>({tour.reviews})</span>
              </div>
            )}

            <h3 className='line-clamp-2 font-heading text-xl font-semibold leading-snug text-white drop-shadow'>
              {displayTitle}
            </h3>

            <div className='mt-4 flex items-end justify-between gap-3 border-t border-white/20 pt-3'>
              <span className='inline-flex items-center gap-1.5 text-sm font-medium text-white/90'>
                <Clock className='h-4 w-4' />
                {formatDuration(tour.details?.duration) || '—'}
              </span>
              {hasPrice ? (
                <span className='text-right leading-tight'>
                  <span className='block text-[11px] text-white/70'>From</span>
                  <span className='text-lg font-bold text-white'>
                    ₹{priceValue.toLocaleString('en-IN')}
                  </span>
                </span>
              ) : (
                <span className='text-xs font-medium text-white/75'>Price on request</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
