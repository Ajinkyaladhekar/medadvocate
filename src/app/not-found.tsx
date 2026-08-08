import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mx-auto w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center mb-6">
          <FileQuestion className="h-8 w-8 text-navy-600" />
        </div>
        <h1 className="text-4xl font-bold text-navy-900 mb-2">404</h1>
        <p className="text-lg text-navy-600 mb-6">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-primary inline-block">
          Go Home
        </Link>
      </div>
    </div>
  );
}
