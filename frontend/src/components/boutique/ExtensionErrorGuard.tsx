'use client';

import { useEffect } from 'react';

export default function ExtensionErrorGuard() {
  useEffect(() => {
    const isExtensionError = (source?: string, stack?: string): boolean => {
      const target = `${source ?? ''} ${stack ?? ''}`;
      return (
        target.includes('chrome-extension://') ||
        target.includes('moz-extension://') ||
        target.includes('safari-extension://')
      );
    };

    const handleError = (event: ErrorEvent) => {
      const stack =
        event.error instanceof Error ? event.error.stack : undefined;
      if (isExtensionError(event.filename, stack)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const stack =
        reason instanceof Error ? reason.stack : String(reason ?? '');
      if (isExtensionError(undefined, stack)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    window.addEventListener('error', handleError, true);
    window.addEventListener('unhandledrejection', handleRejection, true);

    return () => {
      window.removeEventListener('error', handleError, true);
      window.removeEventListener('unhandledrejection', handleRejection, true);
    };
  }, []);

  return null;
}
