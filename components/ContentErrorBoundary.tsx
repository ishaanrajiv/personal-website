'use client';

import React from 'react';
import Link from 'next/link';
import ErrorBoundary from './ErrorBoundary';

interface ContentErrorFallbackProps {
  error?: Error;
  resetError: () => void;
}

function ContentErrorFallback({ error, resetError }: ContentErrorFallbackProps): React.JSX.Element {
  return (
    <div className="mx-auto max-w-[42rem] px-4 py-24 sm:px-6">
      <h1 className="title">Something went wrong.</h1>
      <p className="lede mt-4">
        There was an error loading this content. This might be a temporary issue.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={resetError} className="button-primary">
          Try again
        </button>
        <Link href="/" className="button-quiet">
          Go home
        </Link>
      </div>
      {process.env.NODE_ENV === 'development' && error && (
        <details className="mt-10">
          <summary className="cursor-pointer text-working font-medium text-muted transition-colors hover:text-ink">
            Show error details (development only)
          </summary>
          <pre className="mt-4 overflow-auto rounded-group bg-field p-4 text-working">
            {error.message}
          </pre>
        </details>
      )}
    </div>
  );
}

interface ContentErrorBoundaryProps {
  children: React.ReactNode;
}

export default function ContentErrorBoundary({ children }: ContentErrorBoundaryProps): React.JSX.Element {
  return (
    <ErrorBoundary fallback={ContentErrorFallback}>
      {children}
    </ErrorBoundary>
  );
}
