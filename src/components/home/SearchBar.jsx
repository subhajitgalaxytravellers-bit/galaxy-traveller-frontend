'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, Clock, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

const durationOptions = ['1', '3', '5', '7', '14', '30', '60', '90', '120']; // SAME AS ToursClient FILTERS
// Travel Style and Budget fields were removed: every tour is currently an
// enquiry tour without a price or date type, so those filters always returned
// zero results. Re-add them once tours carry prices and tourType values.

const SearchBar = ({ hasHero = false }) => {
  const router = useRouter();

  const [place, setPlace] = useState('');
  const [duration, setDuration] = useState('');

  const handleSearch = () => {
    const query = new URLSearchParams();

    if (place.trim()) query.append('search', place.trim());
    if (duration) query.append('duration', duration);

    router.push(`/tours?${query.toString()}`);
  };

  return (
    <section
      className={`relative z-20 ${
        hasHero ? '-mt-24' : 'mt-16 lg:mt-20'
      }`}>
      <div className='container mx-auto px-4'>
        <div className='bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-4'>
            {/* PLACE INPUT */}
            <div className='space-y-2 w-full'>
              <label
                htmlFor='home-search-place'
                className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
                <MapPin className='w-4 h-4 text-primary' />
                Destination
              </label>
              <Input
                id='home-search-place'
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
                enterKeyHint='search'
                placeholder='Enter place...'
                className='h-12 '
              />
            </div>

            {/* DURATION (same as ToursClient filter) */}
            <div className='space-y-2 w-full'>
              <label className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
                <Clock className='w-4 h-4 text-primary' />
                Duration
              </label>
              <Select className='h-12' onValueChange={setDuration}>
                <SelectTrigger
                  style={{ height: '3rem !important' }}
                  className={'w-full'}>
                  <SelectValue placeholder='Min days' />
                </SelectTrigger>
                <SelectContent>
                  {durationOptions.map((d) => (
                    <SelectItem
                      key={d}
                      value={d}
                      className='focus:bg-primary focus:text-primary-foreground'>
                      {d}+ Days
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SEARCH BUTTON */}
            <div className='flex items-end'>
              <Button
                className='h-12 py-4 w-full  text-base'
                onClick={handleSearch}>
                <Search className='mr-2 w-5 h-5' />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;
