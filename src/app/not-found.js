import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
    {/* Dark band so the transparent navbar (white text) stays readable. */}
    <div aria-hidden className='h-20 lg:h-24 bg-primary' />
    <main className='min-h-[60vh] flex items-center justify-center px-4 pt-12 pb-16 bg-background'>
      <div className='max-w-xl text-center'>
        <p className='text-sm font-semibold tracking-widest text-primary uppercase'>404</p>
        <h1 className='font-heading text-4xl md:text-5xl font-bold italic mt-3'>
          This page took a wrong turn
        </h1>
        <p className='text-muted-foreground mt-4'>
          The page you were looking for has moved or no longer exists. Try one of these instead.
        </p>
        <div className='mt-8 flex flex-col sm:flex-row gap-3 justify-center'>
          <Link href='/' className={buttonVariants({ size: 'lg' })}>
            Back to home
          </Link>
          <Link href='/tours' className={buttonVariants({ size: 'lg', variant: 'outline' })}>
            Browse tours
          </Link>
          <Link href='/contact' className={buttonVariants({ size: 'lg', variant: 'ghost' })}>
            Contact us
          </Link>
        </div>
      </div>
    </main>
    </>
  );
}
