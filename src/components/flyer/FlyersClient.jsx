'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import client from '@/api/client';
import CTA from '../common/CTA';
import { FlyerCard } from './flyerCard';
import Image from 'next/image';

export default function FlyersClient({ initialData, limit }) {
  const sentinelRef = useRef(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['flyers', limit],
      queryFn: async ({ pageParam = 1 }) => {
        const res = await client.get('/flyers', {
          params: { page: pageParam, limit },
        });
        return res.data.data; // MUST match initialData shape
      },
      initialPageParam: 1,
      initialData: {
        pages: [initialData],
        pageParams: [1],
      },
      getNextPageParam: (last) => {
        const next = last.page + 1;
        if (last?.items?.length === 0) return undefined; // no more data
        if (last?.items?.length < limit) return undefined; // last page reached
        if (next > Math.ceil(last.total / limit)) return undefined;
        return next;
      },
    });

  const pages = data?.pages ?? [];
  const flyers = pages.flatMap((p) => p.items);

  // Intersection Observer (load more on scroll)
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className='min-h-screen bg-background'>
      {/* HERO */}
      <section className='relative h-[70vh] min-h-[420px] md:h-[70vh] md:min-h-[420px] flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0 hero-bottom-fade z-10'></div>

        <Image
          src={'/hero/flyers.jpeg'}
          alt='Flyers hero'
          fill sizes="100vw"
          className='object-cover'
          priority
        />
        <div className='relative z-20 text-center px-4 text-white'>
          <h1 className='font-heading text-4xl md:text-6xl font-bold text-white mb-4 italic tracking-wide drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]'>
            Promotional Flyers
          </h1>
          <p className='text-base md:text-lg text-white/85 max-w-2xl mx-auto'>
            Explore our latest travel packages and special offers
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className='container mx-auto px-4 py-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6'>
          {flyers?.map((flyer, index) => {
            return <FlyerCard key={flyer?._id || flyer?.slug || index} flyer={flyer} />;
          })}
        </div>

        {/* Infinite Scroll Sentinel */}
        <div className='mt-6 flex justify-center'>
          {isFetchingNextPage ? (
            <div className='text-sm text-muted-foreground'>Loading more...</div>
          ) : hasNextPage ? (
            <div ref={sentinelRef} className='h-10 w-full' />
          ) : (
            flyers?.length ? (
              <div className='text-sm text-muted-foreground'>No more flyers.</div>
            ) : (
              <div className='text-center text-muted-foreground py-10'>
                <p>No offers right now. Check back soon!</p>
                <a href='/contact' className='text-primary underline mt-2 inline-block'>
                  Ask us for a custom package
                </a>
              </div>
            )
          )}
        </div>
      </section>

      {/* <CTA /> */}
    </div>
  );
}
