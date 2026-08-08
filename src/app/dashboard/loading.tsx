import { SkeletonCard, SkeletonTable } from '@/components/SkeletonLoader';

export default function DashboardLoading() {
  return (
    <div className="min-h-[80vh] bg-navy-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-7 w-40 skeleton rounded" />
            <div className="h-4 w-60 skeleton rounded" />
          </div>
          <div className="flex space-x-3">
            <div className="h-10 w-24 skeleton rounded-lg" />
            <div className="h-10 w-24 skeleton rounded-lg" />
          </div>
        </div>

        {/* Stats skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>

        {/* Table skeleton */}
        <div className="card mb-8">
          <div className="h-6 w-32 skeleton rounded mb-4" />
          <SkeletonTable />
        </div>

        {/* Vault skeleton */}
        <div className="card">
          <div className="h-6 w-32 skeleton rounded mb-4" />
          <div className="space-y-3">
            <div className="h-16 skeleton rounded-lg" />
            <div className="h-16 skeleton rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
