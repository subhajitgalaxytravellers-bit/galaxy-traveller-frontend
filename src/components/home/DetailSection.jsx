'use client';
import { motion } from 'framer-motion';
import { PlaneTakeoff, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const FALLBACK_PRIMARY = '/assets/destination-santorini.jpg';
const FALLBACK_SECONDARY = '/assets/sea.jpg';

export default function DetailSection({ primaryImage, secondaryImage }) {
  const router = useRouter();

  const primarySrc = primaryImage?.url || FALLBACK_PRIMARY;
  const primaryAlt = primaryImage?.alt || 'Main travel';
  const secondarySrc = secondaryImage?.url || FALLBACK_SECONDARY;
  const secondaryAlt = secondaryImage?.alt || 'Small travel';

  return (
    <section className='relative isolate bg-background max-w-[99rem] mx-auto py-16 sm:py-20 px-4 sm:px-8 overflow-hidden'>
      <div className=' mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}>
          <p className='text-primary font-semibold uppercase tracking-wide mb-2'>
            Dream Your Next Trip
          </p>
          <h2 className='font-heading text-3xl md:text-5xl font-bold text-foreground mb-8 leading-tight italic tracking-wide'>
            Discover Wherever <br /> You Want To Go
          </h2>
          <p className='text-muted-foreground mb-8 max-w-xl'>
            Are you tired of the typical tourist destinations and looking to
            step out of your comfort zone? Adventure travel may be the perfect
            solution for you. Explore hidden gems and unforgettable experiences
            with us.
          </p>

          <div className='space-y-6 mb-12'>
            <div className='flex items-start gap-4'>
              <div className='p-3 bg-primary/10 text-primary rounded-xl'>
                <PlaneTakeoff className='w-6 h-6' />
              </div>
              <div>
                <h4 className='font-heading font-semibold text-lg tracking-tight'>Best Travel Agency</h4>
                <p className='text-muted-foreground text-sm'>
                  Plan your dream destination easily and confidently with our
                  expert team.
                </p>
              </div>
            </div>

            <div className='flex items-start gap-4'>
              <div className='p-3 bg-primary/10 text-primary rounded-xl'>
                <ShieldCheck className='w-6 h-6' />
              </div>
              <div>
                <h4 className='font-heading font-semibold text-lg tracking-tight'>
                  Secure Journey With Us
                </h4>
                <p className='text-muted-foreground text-sm'>
                  Enjoy safe, comfortable, and worry-free trips backed by 24/7
                  support.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => {
              router.push('/tours');
            }}
            className='bg-primary hover:bg-primary/90 text-white px-6 py-4 h-12 rounded-lg'>
            Book Your Trip
          </Button>
        </motion.div>

        {/* RIGHT IMAGE AREA */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className='relative flex justify-center md:justify-end'>
          {/* MAIN IMAGE */}
          <div className='relative w-[90%] sm:w-[80%] md:w-[85%] aspect-[5/6] rounded-2xl overflow-hidden shadow-xl'>
            <Image
              src={primarySrc}
              alt={primaryAlt}
              fill
              className='object-cover'
              sizes='(max-width: 768px) 90vw, (max-width: 1200px) 80vw, 600px'
            />
          </div>

          {/* SMALL OVERLAY IMAGE */}
          <div className='absolute hidden sm:block top-1/2 -left-10 md:-left-14 transform -translate-y-1/2 w-[35%] aspect-square rounded-xl overflow-hidden shadow-lg border-4 border-white'>
            <Image
              src={secondarySrc}
              alt={secondaryAlt}
              fill
              className='object-cover'
              sizes='200px'
            />
          </div>

          {/* MOBILE SMALL IMAGE (STACKED) */}
          <div className='sm:hidden mt-6 w-[60%] aspect-square rounded-xl overflow-hidden shadow-lg border-4 border-white'>
            <Image
              src={secondarySrc}
              alt={secondaryAlt}
              fill
              className='object-cover'
              sizes='200px'
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
