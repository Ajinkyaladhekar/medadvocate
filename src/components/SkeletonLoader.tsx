'use client';

export function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="flex items-center space-x-4">
        <div className="h-12 w-12 bg-navy-100 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-navy-100 rounded w-3/4" />
          <div className="h-3 bg-navy-100 rounded w-1/2" />
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <div className="h-3 bg-navy-100 rounded" />
        <div className="h-3 bg-navy-100 rounded w-5/6" />
      </div>
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-10 bg-navy-100 rounded" />
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-16 bg-navy-50 rounded" />
      ))}
    </div>
  );
}

export function ProcessingState({ message }: { message?: string }) {
  return (
    <div className="text-center py-12">
      <div className="relative mx-auto w-20 h-20">
        <div className="absolute inset-0 border-4 border-navy-100 rounded-full" />
        <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin" />
      </div>
      <p className="mt-6 text-navy-700 font-medium">
        {message || 'Processing your medical bill...'}
      </p>
      <p className="mt-2 text-sm text-navy-500">
        This may take a moment. Please don&apos;t close this page.
      </p>
      <div className="mt-8 max-w-md mx-auto space-y-3">
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
        <div className="skeleton h-4 w-3/5 rounded" />
      </div>
    </div>
  );
}
