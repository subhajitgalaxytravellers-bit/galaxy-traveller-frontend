import { Poppins, Geist_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ToastContainer } from 'react-toastify';
import ReactQueryProvider from '@/providers/ReactQueryProvider';
import WhatsAppButton from '@/components/common/Whatapp';
import ScrollToTop from '@/components/common/ScrollToTop';
import CookieConsent from '@/components/common/CookieConsent';

const API_BASE = (
  process.env.NEXT_PUBLIC_BASE_API ||
  process.env.BASE_API_URL ||
  'http://localhost:8080'
).replace(/\/$/, '');

const SITE_URL = (
  process.env.NEXT_PUBLIC_URL || 'https://galaxytravellers.com'
).replace(/\/$/, '');

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Galaxy Travellers - Explore the World',
    template: '%s | Galaxy Travellers',
  },
  description:
    'Galaxy Travellers plans India and international tour packages, honeymoon trips and group tours with handpicked stays and local experts.',
  openGraph: {
    siteName: 'Galaxy Travellers',
    type: 'website',
    locale: 'en_IN',
    images: ['/opengraph-home.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

// Only allow well-formed tracking ids into the inline scripts below.
const safeGtmId = (v) => (/^GTM-[A-Z0-9]+$/i.test(v) ? v : '');
const safePixelId = (v) => (/^\d{5,20}$/.test(v) ? v : '');

// Keep server rendering close to the GCP backend (Mumbai)
export const preferredRegion = ['bom1'];

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-heading',
});


const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
});

export default async function RootLayout({ children }) {
  // Fetch settings dynamically with caching
  let settings = { data: { whatsapp: {}, footerContact: {} } };
  let globals = { data: {} };

  try {
    const settingsRes = await fetch(`${API_BASE}/api/settings`, {
      next: { revalidate: 60 }, // Cache for 60 seconds
    });
    if (settingsRes.ok) {
      settings = await settingsRes.json();
    }
  } catch (error) {
    console.error('Failed to fetch settings:', error);
  }

  try {
    const globalsRes = await fetch(`${API_BASE}/api/site_global`, {
      next: { revalidate: 60 }, // Cache for 60 seconds
    });
    if (globalsRes.ok) {
      globals = await globalsRes.json();
    }
  } catch (error) {
    console.error('Failed to fetch site globals:', error);
  }

  const whatsappNumber = settings?.data?.whatsapp?.number || '';
  const footerContact = settings?.data?.footerContact || {};
  const tracking = settings?.data?.tracking || {};
  const gtmId = safeGtmId(String(tracking?.gtmId || '').trim());
  const fbPixel = safePixelId(String(tracking?.fbPixel || '').trim());
  const extraScripts = String(tracking?.extraScripts || '').trim();
  const siteGlobal = globals?.data || {};

  const orgPhone = String(footerContact?.contact1 || '').replace(/\D/g, '');
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'Galaxy Travellers',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.png`,
    ...(orgPhone && {
      telephone: orgPhone.length === 10 ? `+91${orgPhone}` : `+${orgPhone}`,
    }),
    ...(footerContact?.email1 && { email: footerContact.email1 }),
    ...(footerContact?.location && {
      address: { '@type': 'PostalAddress', streetAddress: footerContact.location, addressCountry: 'IN' },
    }),
    sameAs: [
      'https://www.instagram.com/galaxytravellers_india/',
      'https://www.facebook.com/groups/5894617260585701/',
    ],
  };

  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <head>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {/* Google Consent Mode: tracking stays off until the visitor accepts (CookieConsent) */}
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=null;try{c=localStorage.getItem('gt-consent')}catch(e){}var v=c==='granted'?'granted':'denied';gtag('consent','default',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v,wait_for_update:500});` }} />
        {gtmId && (
          // eslint-disable-next-line @next/next/next-script-for-ga
          <script
            dangerouslySetInnerHTML={{
              __html: `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');
      `,
            }}
          />
        )}
        {fbPixel && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                try{fbq('consent',localStorage.getItem('gt-consent')==='granted'?'grant':'revoke')}catch(e){fbq('consent','revoke')}
                fbq('init', '${fbPixel}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )}
        {extraScripts && (
          <script dangerouslySetInnerHTML={{ __html: extraScripts }} />
        )}
      </head>
      <body
        suppressHydrationWarning
        className={`${poppins.className} ${poppins.variable} ${playfair.variable} ${geistMono.variable}`}>
        <a href='#main-content' className='skip-link'>
          Skip to content
        </a>
        {gtmId && (
          <>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
                height='0'
                width='0'
                style={{ display: 'none', visibility: 'hidden' }}
              />
            </noscript>
          </>
        )}
        {fbPixel && (
          <noscript>
            <img
              height='1'
              width='1'
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${encodeURIComponent(fbPixel)}&ev=PageView&noscript=1`}
              alt=''
            />
          </noscript>
        )}
        <ReactQueryProvider>
          <GoogleOAuthProvider
            clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
            {/* SITE NAV */}
            <Navbar />

            {/* PAGE CONTENT */}
            <div id='main-content' tabIndex={-1} className='outline-none'>
              {children}
            </div>

            {/* FOOTER */}
            <Footer footer={footerContact} global={siteGlobal} />

            {/* GLOBAL WHATSAPP BUTTON */}
            {whatsappNumber && <WhatsAppButton phone={whatsappNumber} />}

            {/* GLOBAL SCROLL TO TOP */}
            <ScrollToTop />

            <CookieConsent />

            <ToastContainer />
          </GoogleOAuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
