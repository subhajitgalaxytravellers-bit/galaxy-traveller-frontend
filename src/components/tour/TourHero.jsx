import { Clock, MapPin, Star, Users, IndianRupee, ArrowRight, Route } from 'lucide-react';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import ShareButton from '@/components/common/ShareButton';
import Link from 'next/link';
import { Button } from '../ui/button';
import Image from 'next/image';

// One size for every hero pill (location, share, facts)
const PILL =
  'inline-flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-medium tracking-tight text-white backdrop-blur-sm';

export default function TourHero({
  title,
  subtitle,
  location,
  rating = 0,
  reviewCount = 0,
  heroImage,
  duration,
  nightsDays,
  groupSize,
  price,
  curatedBy = 'Galaxy Travellers Team',
  isEnquiry = false,
}) {
  const finalImage =
    heroImage ||
    '/assets/hero-travel.jpg';
  const numericPrice = Number(price);
  const hasPrice = Number.isFinite(numericPrice) && numericPrice > 0;

  return (
    <div className='relative py-28 flex flex-col items-center h-fit min-h-[350px] w-full'>
      {/* Background Image */}

      <Image
        src={finalImage}
        alt={title}
        fill sizes="100vw"
        className='object-cover '
        priority
      />

      {/* Overlay */}
      <div className='absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-transparent z-10' />
      <div className='absolute inset-0 hero-bottom-fade z-10'></div>

      <div className='relative z-20 container mx-auto h-full w-full  flex items-center px-4 sm:px-6 lg:px-10'>
        <div className='max-w-xl md:max-w-2xl text-white space-y-4 max-lg:w-full lg:max-w-[50vw] text-wrap wrap-break-word sm:space-y-6'>
          <Breadcrumbs tone='light' items={[{ label: 'Tours', href: '/tours' }, { label: title }]} />
          <div className='flex flex-wrap items-center gap-2 sm:gap-3'>
            <ShareButton tone='light' title={title} text={subtitle} className='order-last' />

            {/* Location */}
            {location && (
              <span className={PILL}>
                <MapPin className='h-4 w-4 text-white/80' />
                {location}
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className='font-heading font-bold leading-tight italic tracking-wide
                          text-2xl sm:text-4xl md:text-5xl lg:text-6xl'>
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className='text-xs sm:text-base md:text-lg text-wrap wrap-break-word text-white/90 max-w-xl'>
              {subtitle}
            </p>
          )}

          {/* Ratings (hidden until the tour has real reviews) */}
          {Number(reviewCount) > 0 && Number(rating) > 0 && (
          <div className='flex items-center gap-2'>
            <div className='flex items-center gap-1'>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 sm:h-5 sm:w-5 ${
                    i < Math.floor(rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-white/40'
                  }`}
                />
              ))}
            </div>
            <span className='text-xs sm:text-sm text-white/80'>
              {rating} ({reviewCount} {Number(reviewCount) === 1 ? 'review' : 'reviews'})
            </span>
          </div>
          )}

          {/* Key facts */}
          <ul className='flex flex-wrap gap-2 pt-1'>
            <li className={PILL}>
              <Clock className='h-4 w-4 text-white/80' />
              {nightsDays ? `${nightsDays} · ${duration}` : duration || '—'}
            </li>
            {groupSize && groupSize !== '—' && (
              <li className={PILL}>
                <Users className='h-4 w-4 text-white/80' />
                {groupSize}
              </li>
            )}
            <li className={PILL}>
              <IndianRupee className='h-4 w-4 text-white/80' />
              {hasPrice ? (
                <span>
                  From <b className='font-semibold'>₹{numericPrice.toLocaleString('en-IN')}</b> / person
                </span>
              ) : (
                'Price on request'
              )}
            </li>
          </ul>

          {/* Actions */}
          <div className='flex flex-col gap-3 pt-2 sm:flex-row'>
            <Button size='lg' className='h-11 w-full px-6 sm:w-auto' asChild>
              <Link href='#booking'>
                {isEnquiry ? 'Enquire Now' : 'Book Now'}
                <ArrowRight className='h-4 w-4' />
              </Link>
            </Button>
            <Button
              size='lg'
              variant='outline'
              className='h-11 w-full border-white/40 bg-white/10 px-6 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white sm:w-auto'
              asChild>
              <Link href='#itinerary'>
                <Route className='h-4 w-4' />
                View itinerary
              </Link>
            </Button>
          </div>

          {/* Curated By */}
          {/* <div className="flex items-center gap-3 pt-4 border-t border-white/20">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm sm:text-base">
              TT
            </div>
            <div>
              <p className="text-xs sm:text-sm text-white/60">Curated By</p>
              <p className="text-sm sm:text-base font-semibold">{curatedBy}</p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
