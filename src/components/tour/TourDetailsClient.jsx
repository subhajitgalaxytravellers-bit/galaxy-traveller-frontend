'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BedDouble,
  CircleHelp,
  FileText,
  Headphones,
  Heart,
  Images,
  ListChecks,
  Map as MapIcon,
  MapPinned,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

import BookingCard from '@/components/tour/BookingCard';
import EnquiryCard from '@/components/tour/EnquiryCard';
import ImageGallery from '@/components/tour/ImageGallery';
import MakeReview from '@/components/tour/MakeReview';
import MobileActionBar from '@/components/tour/MobileActionBar';
import OverviewCard from '@/components/tour/OverviewCard';
import SimilarTours from '@/components/tour/SimilarTours';
import TourFAQ from '@/components/tour/TourFAQ';
import TourHero from '@/components/tour/TourHero';
import TourHighlights from '@/components/tour/TourHighLight';
import TourInclusions from '@/components/tour/TourInclusions';
import TourItinerary from '@/components/tour/TourItinerary';
import TourMap from '@/components/tour/TourMap';
import TourMoments from '@/components/tour/TourMoment';
import TourOverview from '@/components/tour/TourOverview';
import TourReviews from '@/components/tour/TourReview';
import TourStays from '@/components/tour/TourStay';

const NAV_OFFSET = 136; // site header + this tab bar

const TRUST = [
  { icon: ShieldCheck, label: 'Secure', sub: 'payments' },
  { icon: Headphones, label: '24/7', sub: 'trip support' },
  { icon: MapPinned, label: 'Local', sub: 'experts' },
];

export default function TourPageClient({ tour, similar = [] }) {
  // Only the sections this tour actually has
  const sections = useMemo(
    () =>
      [
        { id: 'overview', label: 'Overview', icon: FileText, show: true },
        { id: 'highlights', label: 'Highlights', icon: Sparkles, show: tour.highlights?.length > 0 },
        { id: 'itinerary', label: 'Itinerary', icon: Route, show: tour.itinerary?.length > 0 },
        { id: 'inclusions', label: 'Inclusions', icon: ListChecks, show: tour.included?.length > 0 || tour.excluded?.length > 0 },
        { id: 'stays', label: 'Stays', icon: BedDouble, show: tour.stays?.length > 0 },
        { id: 'moments', label: 'Moments', icon: Heart, show: tour.moments?.length > 0 },
        { id: 'reviews', label: 'Reviews', icon: Star, show: true },
        { id: 'faq', label: 'FAQ', icon: CircleHelp, show: tour.faq?.length > 0 },
        { id: 'map', label: 'Map', icon: MapIcon, show: !!tour.mapEmbed },
        { id: 'gallery', label: 'Gallery', icon: Images, show: tour.images?.gallery?.length > 0 },
      ].filter((s) => s.show),
    [tour],
  );

  const [active, setActive] = useState('overview');
  const tabsRef = useRef(null);

  const goTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET + 8;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setActive(id);
  };

  // Scroll spy: the last section whose top has passed the tab bar
  useEffect(() => {
    let raf = 0;
    const spy = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let current = sections[0]?.id;
        for (const { id } of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top - NAV_OFFSET - 40 <= 0) current = id;
        }
        setActive(current);
      });
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', spy);
    };
  }, [sections]);

  // Keep the active tab visible in the scrollable tab row (phones)
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.querySelector(`[data-tab="${active}"]`);
    if (!row || !tab) return;
    const left = tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2;
    row.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  const isEnquiry = tour.tourType === 'enquire';

  return (
    <>
      <div className='min-h-screen bg-linear-to-b from-muted to-white'>
        <TourHero
          id={tour.id}
          price={tour.price}
          title={tour.title}
          duration={tour?.overview?.duration}
          nightsDays={tour?.overview?.nightsDays}
          groupSize={tour?.overview?.groupSize}
          subtitle={tour.subtitle}
          location={tour.location}
          rating={tour.rating}
          reviewCount={tour.reviewCount}
          bookingCount={tour.bookingCount}
          badges={tour.badges}
          heroImage={tour.images.hero}
          isEnquiry={isEnquiry}
        />

        {/* Sticky section tabs */}
        <nav
          aria-label='Tour sections'
          className='sticky top-16 lg:top-20 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75'>
          <div
            ref={tabsRef}
            className='no-scrollbar container mx-auto flex gap-1 overflow-x-auto px-4 lg:px-10'>
            {sections.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                data-tab={id}
                onClick={goTo(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3 py-3.5 text-sm font-medium transition-colors ${
                  active === id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}>
                <Icon className='h-4 w-4' strokeWidth={1.75} aria-hidden='true' />
                {label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-opacity duration-300 ${
                    active === id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            ))}
          </div>
        </nav>

        <div className='container wrap-anywhere mx-auto px-5 lg:px-10 py-10'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10'>
            {/* MAIN CONTENT */}
            <div className='min-w-0 lg:col-span-2 space-y-14'>
              <Reveal as='section' id='overview' className='scroll-mt-36'>
                <TourOverview {...tour.overview} />
              </Reveal>

              {tour.highlights?.length > 0 && (
                <Reveal as='section' id='highlights' className='scroll-mt-36'>
                  <TourHighlights highlights={tour.highlights} />
                </Reveal>
              )}

              {tour.itinerary?.length > 0 && (
                <Reveal as='section' id='itinerary' className='scroll-mt-36'>
                  <TourItinerary itinerary={tour.itinerary} />
                </Reveal>
              )}

              {(tour.included?.length > 0 || tour.excluded?.length > 0) && (
                <Reveal as='section' id='inclusions' className='scroll-mt-36'>
                  <TourInclusions included={tour.included} excluded={tour.excluded} />
                </Reveal>
              )}

              {tour.stays?.length > 0 && (
                <Reveal as='section' id='stays' className='scroll-mt-36'>
                  <TourStays stays={tour.stays} />
                </Reveal>
              )}

              {tour.moments?.length > 0 && (
                <Reveal as='section' id='moments' className='scroll-mt-36'>
                  <TourMoments moments={tour.moments} />
                </Reveal>
              )}

              <Reveal as='section' id='reviews' className='scroll-mt-36'>
                <TourReviews
                  reviews={tour.reviews}
                  overallRating={tour.rating}
                  totalReviews={tour.reviewCount}
                />
                <MakeReview tourIdOrSlug={tour.slug} empty={!tour.reviews?.length} />
              </Reveal>

              {tour.faq?.length > 0 && (
                <Reveal as='section' id='faq' className='scroll-mt-36'>
                  <TourFAQ faqs={tour.faq} />
                </Reveal>
              )}

              {tour.mapEmbed && (
                <Reveal as='section' id='map' className='scroll-mt-36'>
                  <TourMap mapEmbed={tour.mapEmbed} />
                </Reveal>
              )}

              {tour.images?.gallery?.length > 0 && (
                <Reveal as='section' id='gallery' className='scroll-mt-36'>
                  <ImageGallery images={tour.images.gallery} />
                </Reveal>
              )}
            </div>

            {/* SIDEBAR: the booking form stays in view while the main column scrolls */}
            <aside className='min-w-0 lg:col-span-1 space-y-5'>
              <div className='max-lg:hidden'>
                <OverviewCard
                  title={tour.title}
                  duration={tour.overview.duration}
                  nightsDays={tour.overview.nightsDays}
                  price={tour.price}
                  maxGroupSize={tour.overview.groupSize}
                  suggestedAges={tour.overview.ageRange}
                />
              </div>
              <div className='space-y-5 lg:sticky lg:top-36'>
              <div id='booking' className='scroll-mt-36'>
                {isEnquiry ? (
                  <EnquiryCard
                    tourId={tour.id}
                    creatorId={tour.creatorId}
                    tourName={tour.title}
                  />
                ) : (
                  <BookingCard
                    tourLocation={tour.location}
                    tourName={tour.title}
                    getDateRange={tour.dateRange}
                    basePrice={tour.price}
                    tourType={tour.tourType}
                    creatorId={tour.creatorId}
                    tourDuration={tour.overview.duration}
                    tourId={tour.id}
                    paymentConfig={tour.payment}
                  />
                )}
              </div>
              <ul className='grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-3.5 shadow-xs'>
                {TRUST.map(({ icon: Icon, label, sub }) => (
                  <li key={label} className='flex items-center justify-center gap-2 px-2'>
                    <Icon className='h-5 w-5 shrink-0 text-primary' strokeWidth={1.75} />
                    <span className='leading-tight'>
                      <span className='block text-[13px] font-medium text-foreground'>{label}</span>
                      <span className='block text-[11px] text-muted-foreground'>{sub}</span>
                    </span>
                  </li>
                ))}
              </ul>
              </div>
            </aside>
          </div>
        </div>

        <SimilarTours tours={similar} />
      </div>
      <MobileActionBar price={tour.price} isEnquiry={isEnquiry} />
    </>
  );
}
