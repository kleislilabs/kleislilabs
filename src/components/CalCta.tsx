'use client';

import React from 'react';
import { Button, ButtonProps } from './ui/button';
import { cn } from '@/lib/utils';

interface CalCtaProps extends Omit<ButtonProps, 'onClick' | 'asChild'> {
  calLink?: string;
  onBookingSuccess?: (data: unknown) => void;
}

// The Cal.com embed is imported and initialised only when the visitor clicks the button.
// Nothing is requested from cal.com while the page is just being read, which keeps the
// initial bundle small and means no third-party connection exists before a user action.
export function CalCta({
  children = 'Book a Discovery Call',
  calLink = 'ipm0b/discovery',
  onBookingSuccess,
  className,
  ...buttonProps
}: CalCtaProps) {
  const handleClick = async () => {
    const { getCalApi } = await import('@calcom/embed-react');
    const cal = await getCalApi({ namespace: 'discovery' });
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

    cal('ui', {
      theme,
      hideEventTypeDetails: false,
      layout: 'month_view',
    });

    if (onBookingSuccess) {
      cal('on', {
        action: 'bookingSuccessful',
        callback: (e: { detail: unknown }) => onBookingSuccess(e.detail),
      });
    }

    cal('modal', {
      calLink,
      config: { theme },
    });
  };

  return (
    <>
      <Button
        onClick={handleClick}
        aria-haspopup="dialog"
        className={cn('', className)}
        {...buttonProps}
      >
        {children}
      </Button>

      {/* Fallback for users with JavaScript disabled */}
      <noscript>
        <a
          href={`https://cal.com/${calLink}?overlayCalendar=true`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium',
            'rounded-md px-4 py-2 text-sm',
            'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
            className
          )}
        >
          {children}
        </a>
      </noscript>
    </>
  );
}
