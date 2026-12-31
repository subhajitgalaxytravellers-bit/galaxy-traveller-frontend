'use client';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { toast } from 'react-toastify';
import { CheckCircle2, Mail, MessageSquareText, Send, User } from 'lucide-react';
import Flag from '../common/Flag';

const COUNTRY_CODES = [
  { code: '+91', iso: 'IN', name: 'India' },
  { code: '+1', iso: 'US', name: 'USA / Canada' },
  { code: '+44', iso: 'GB', name: 'United Kingdom' },
  { code: '+61', iso: 'AU', name: 'Australia' },
  { code: '+86', iso: 'CN', name: 'China' },
  { code: '+81', iso: 'JP', name: 'Japan' },
  { code: '+49', iso: 'DE', name: 'Germany' },
  { code: '+33', iso: 'FR', name: 'France' },
];

// One look for every field: soft fill, teal focus ring
const FIELD =
  'h-10 rounded-lg border-border bg-muted/30 pl-9 shadow-none transition-colors focus-visible:border-primary focus-visible:bg-background focus-visible:ring-[3px] focus-visible:ring-primary/15';
const ICON = 'pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground';

export default function EnquiryCard({ tourId, creatorId, tourName }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+91',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) return toast.error('Name is required');
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return toast.error('Valid email is required');
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (form.countryCode === '+91' ? !/^[6-9]\d{9}$/.test(phoneDigits) : phoneDigits.length < 6 || phoneDigits.length > 14)
      return toast.error('Valid phone number is required');

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: `${form.countryCode}${form.phone.replace(/\D/g, '')}`,
      message: form.message.trim(),
      tour: tourId,
      tourCreatedBy: creatorId,
    };

    try {
      setLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/api/enquiries`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      );

      const result = await res.json();
      if (!result.success) throw new Error(result.message || 'Submission failed');

      setSubmitted(true);
      toast.success('Enquiry sent! We will get back to you shortly.');
    } catch (err) {
      toast.error(err.message || 'Failed to send enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const country = COUNTRY_CODES.find((c) => c.code === form.countryCode) || COUNTRY_CODES[0];

  if (submitted) {
    return (
      <div className='rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center shadow-xs'>
        <CheckCircle2 className='mx-auto h-10 w-10 text-emerald-600' />
        <p className='mt-3 text-lg font-semibold text-emerald-800'>Enquiry sent</p>
        <p className='mt-1 text-sm text-emerald-700'>
          Our team will reach out to you soon about{' '}
          <span className='font-medium'>{tourName}</span>.
        </p>
        <Button
          variant='outline'
          size='sm'
          className='mt-4'
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', email: '', phone: '', countryCode: '+91', message: '' });
          }}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <div className='overflow-hidden rounded-2xl border border-border bg-card shadow-xs'>
      {/* Highlighted header */}
      <div className='relative overflow-hidden bg-primary px-5 py-4 text-primary-foreground'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10'
        />
        <h3 className='relative font-heading text-lg font-semibold tracking-tight'>
          Enquire about this tour
        </h3>
        <p className='relative mt-0.5 text-[13px] leading-snug text-primary-foreground/80'>
          Share your details and our travel experts will get back to you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className='space-y-3 p-5' noValidate>
        {/* Name */}
        <div className='relative'>
          <Label htmlFor='enq-name' className='sr-only'>Name</Label>
          <User className={ICON} />
          <Input
            id='enq-name'
            name='name'
            autoComplete='name'
            placeholder='Full name *'
            value={form.name}
            onChange={handleChange}
            className={FIELD}
            required
          />
        </div>

        {/* Email */}
        <div className='relative'>
          <Label htmlFor='enq-email' className='sr-only'>Email</Label>
          <Mail className={ICON} />
          <Input
            id='enq-email'
            type='email'
            name='email'
            autoComplete='email'
            placeholder='Email address *'
            value={form.email}
            onChange={handleChange}
            className={FIELD}
            required
          />
        </div>

        {/* Phone: country code and number in one field */}
        <div className='flex h-10 items-center rounded-lg border border-border bg-muted/30 transition-colors focus-within:border-primary focus-within:bg-background focus-within:ring-[3px] focus-within:ring-primary/15'>
          <Label htmlFor='enq-phone' className='sr-only'>Phone</Label>
          <Select
            value={form.countryCode}
            onValueChange={(val) => setForm((prev) => ({ ...prev, countryCode: val }))}>
            <SelectTrigger
              aria-label={`Country code, ${country.name} ${country.code}`}
              className='h-full! gap-1.5 rounded-l-lg rounded-r-none border-0 bg-transparent pl-3 pr-2 shadow-none focus-visible:ring-0 dark:bg-transparent'>
              <SelectValue>
                <span className='flex items-center gap-1.5 text-sm text-foreground'>
                  <Flag code={country.iso} />
                  {country.code}
                </span>
              </SelectValue>
            </SelectTrigger>
            <SelectContent position='popper' align='start' sideOffset={6} className='min-w-56 rounded-xl'>
              {COUNTRY_CODES.map((c) => (
                <SelectItem
                  key={c.code}
                  value={c.code}
                  className='cursor-pointer rounded-lg py-2 focus:bg-primary/10 focus:text-foreground data-[state=checked]:font-medium'>
                  <Flag code={c.iso} />
                  <span>{c.name}</span>
                  <span className='ml-auto text-muted-foreground'>{c.code}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span aria-hidden='true' className='h-5 w-px bg-border' />
          <input
            id='enq-phone'
            type='tel'
            name='phone'
            inputMode='tel'
            autoComplete='tel-national'
            placeholder='Phone number *'
            value={form.phone}
            onChange={handleChange}
            className='h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground md:text-sm'
            required
          />
        </div>

        {/* Message */}
        <div className='relative'>
          <Label htmlFor='enq-message' className='sr-only'>Message (optional)</Label>
          <MessageSquareText className='pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground' />
          <textarea
            id='enq-message'
            name='message'
            placeholder='Travel dates, group size, questions… (optional)'
            value={form.message}
            onChange={handleChange}
            rows={3}
            maxLength={2000}
            className='block w-full resize-none rounded-lg border border-border bg-muted/30 py-2.5 pl-9 pr-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:bg-background focus-visible:ring-[3px] focus-visible:ring-primary/15 md:text-sm'
          />
          {form.message.length > 0 && (
            <span className='pointer-events-none absolute bottom-2 right-3 text-[11px] text-muted-foreground'>
              {form.message.length}/2000
            </span>
          )}
        </div>

        <Button type='submit' size='lg' className='w-full gap-2' disabled={loading}>
          {loading ? 'Sending…' : 'Send enquiry'}
          {!loading && <Send className='h-4 w-4' />}
        </Button>
      </form>
    </div>
  );
}
