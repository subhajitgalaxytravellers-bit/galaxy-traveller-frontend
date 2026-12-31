'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import AuthDialog from '@/components/Auth/authDialog';
import { UserRound } from 'lucide-react';
import ProfileDialog from '@/components/account/ProfileDialog';
import { clearAuth, getValidToken, subscribeAuthChanges } from '@/lib/auth';

const getInitials = (name = '') => {
  const parts = String(name).trim().split(' ');
  if (!parts.length) return 'GT';
  const first = parts[0]?.[0] || '';
  const second = parts[1]?.[0] || '';
  return (first + second || first).toUpperCase();
};

export default function BookingAvatar({ isScrolled, compact = false }) {
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      const token = getValidToken();
      const stored = localStorage.getItem('user');
      setIsLoggedIn(!!token);

      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setUser(parsed);
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncAuth();
    const unsubscribe = subscribeAuthChanges(syncAuth);
    return unsubscribe;
  }, []);

  const initials = useMemo(
    () => getInitials(user?.name || user?.email),
    [user],
  );

  const handleLogout = () => {
    clearAuth('logout');
    setUser(null);
    setIsLoggedIn(false);
    setOpen(false);
  };

  // One rounded button: user icon + "Login" when signed out (opens the
  // login dialog), avatar + "My Account" when signed in (opens the menu).
  const pillClass = isScrolled
    ? 'bg-primary text-white hover:bg-primary/90'
    : 'bg-white text-primary hover:bg-white/90';
  const iconClass = isScrolled
    ? 'bg-white text-primary text-xs font-semibold'
    : 'bg-primary text-white text-xs font-semibold';
  const sizeClass = compact
    ? 'h-9 gap-1.5 pl-1 pr-3 text-xs'
    : 'h-11 gap-2 pl-1.5 pr-5 text-sm';
  const avatarSize = compact ? 'h-7 w-7' : 'h-8 w-8';

  const pillButton = (props) => (
    <button
      type='button'
      {...props}
      className={`inline-flex shrink-0 items-center rounded-full font-sans font-medium tracking-tight shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 ${sizeClass} ${pillClass}`}>
      <Avatar className={avatarSize}>
        {isLoggedIn && (user?.profileImg || user?.avatar) ? (
          <AvatarImage src={user.profileImg || user.avatar} alt='' />
        ) : null}
        <AvatarFallback className={iconClass}>
          {isLoggedIn && initials ? initials : <UserRound className='h-4 w-4' />}
        </AvatarFallback>
      </Avatar>
      <span className='whitespace-nowrap'>
        {isLoggedIn ? 'My Account' : 'Login'}
      </span>
    </button>
  );

  return (
    <>
      {!isLoggedIn ? (
        pillButton({ onClick: () => setAuthOpen(true) })
      ) : (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          {pillButton({ 'aria-label': 'Open my account menu' })}
        </PopoverTrigger>
        <PopoverContent align='end' className='w-64 p-4 shadow-lg'>
          {user ? (
            <div className='space-y-3'>
              <div>
                <p className='font-sans text-sm font-semibold tracking-tight text-foreground'>
                  {user.name || 'Traveller'}
                </p>
                <p className='text-xs text-muted-foreground'>{user.email}</p>
              </div>
              <Button
                variant='outline'
                className='w-full'
                size='sm'
                onClick={() => {
                  setProfileOpen(true);
                  setOpen(false);
                }}>
                <span className='font-sans tracking-tight'>Profile</span>
              </Button>
              <Link
                href='/bookings'
                className='block w-full'
                onClick={() => setOpen(false)}>
                <Button className='w-full' size='sm'>
                  <span className='font-sans tracking-tight'>My bookings</span>
                </Button>
              </Link>
              <Button
                variant='destructive'
                className='w-full transition-colors hover:brightness-110'
                size='sm'
                onClick={handleLogout}>
                <span className='font-sans tracking-tight'>Logout</span>
              </Button>
            </div>
          ) : (
            <div className='space-y-3 text-sm'>
              <p className='text-muted-foreground'>
                Sign in to view and manage your bookings.
              </p>
              <Button
                className='w-full'
                size='sm'
                onClick={() => setAuthOpen(true)}>
                <span className='font-sans tracking-tight'>Login</span>
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
      )}
      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        onAuthSuccess={(data) => {
          const merged = data?.user
            ? {
                ...data.user,
                avatar: data.user.profileImg || data.user.avatar || '',
              }
            : null;
          if (merged) {
            localStorage.setItem('user', JSON.stringify(merged));
          }
          setUser(merged);
          setIsLoggedIn(!!data?.token);
          setAuthOpen(false);
        }}
      />
      <ProfileDialog
        open={profileOpen}
        onOpenChange={setProfileOpen}
        user={user}
        onUserUpdated={(next) => setUser(next)}
      />
    </>
  );
}
