'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User, Claim, ClaimStatus } from '@/lib/types';
import {
  FileText,
  Download,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
  LogOut,
  Shield,
  RefreshCw,
} from 'lucide-react';

interface DashboardClientProps {
  user: User;
  claims: Claim[];
}

const STATUS_CONFIG: Record<ClaimStatus, { label: string; color: string; icon: React.ReactNode }> = {
  processing: {
    label: 'Processing',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: <Clock className="h-4 w-4" />,
  },
  ocr_complete: {
    label: 'OCR Complete',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: <CheckCircle className="h-4 w-4" />,
  },
  payment_pending: {
    label: 'Payment Pending',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: <Clock className="h-4 w-4" />,
  },
  pdf_generated: {
    label: 'PDF Generated',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: <FileText className="h-4 w-4" />,
  },
  mailed_usps: {
    label: 'Mailed via USPS',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: <Truck className="h-4 w-4" />,
  },
  failed: {
    label: 'Failed',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: <AlertCircle className="h-4 w-4" />,
  },
  low_confidence: {
    label: 'Low Confidence',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: <AlertCircle className="h-4 w-4" />,
  },
};

export function DashboardClient({ user, claims }: DashboardClientProps) {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleDownload = async (claim: Claim) => {
    if (!claim.appeal_pdf_url) return;

    const supabase = createClient();
    const { data } = await supabase.storage
      .from('appeal-pdfs')
      .createSignedUrl(claim.appeal_pdf_url, 3600);

    if (data?.signedUrl) {
      window.open(data.signedUrl, '_blank');
    }
  };

  const completedClaims = claims.filter(
    (c) => c.status === 'pdf_generated' || c.status === 'mailed_usps'
  );

  return (
    <div className="min-h-[80vh] bg-navy-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
            <p className="text-navy-500 mt-1">
              Welcome back, {user.full_name || user.email}
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <button
              onClick={handleRefresh}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-navy-200 rounded-lg hover:bg-navy-50 transition-colors"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span className="text-sm">Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-navy-200 rounded-lg hover:bg-red-50 hover:border-red-200 transition-colors text-navy-600 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="card">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy-900">{claims.length}</p>
                <p className="text-sm text-navy-500">Total Claims</p>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy-900">{completedClaims.length}</p>
                <p className="text-sm text-navy-500">Completed</p>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Truck className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy-900">
                  {claims.filter((c) => c.status === 'mailed_usps').length}
                </p>
                <p className="text-sm text-navy-500">Mailed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Claim Tracker */}
        <div className="card mb-8">
          <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center space-x-2">
            <Clock className="h-5 w-5 text-navy-600" />
            <span>Claim Tracker</span>
          </h2>

          {claims.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-navy-300 mx-auto mb-4" />
              <p className="text-navy-500">No claims yet. Upload a medical bill to get started.</p>
              <a href="/#upload" className="btn-primary inline-block mt-4">
                Upload Bill
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-navy-100">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Claim ID
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Denial Code
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Tier
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-navy-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {claims.map((claim) => {
                    const statusConfig = STATUS_CONFIG[claim.status];
                    return (
                      <tr key={claim.id} className="border-b border-navy-50 hover:bg-navy-50">
                        <td className="py-3 px-4 text-sm text-navy-700 font-mono">
                          {claim.id.slice(0, 8)}...
                        </td>
                        <td className="py-3 px-4 text-sm text-navy-700 font-semibold">
                          {claim.denial_code || '—'}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}
                          >
                            {statusConfig.icon}
                            <span>{statusConfig.label}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-navy-700">
                          {claim.tier ? `Tier ${claim.tier}` : '—'}
                        </td>
                        <td className="py-3 px-4 text-sm text-navy-500">
                          {new Date(claim.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          {claim.appeal_pdf_url && (
                            <button
                              onClick={() => handleDownload(claim)}
                              className="flex items-center space-x-1 text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                            >
                              <Download className="h-4 w-4" />
                              <span>PDF</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Secure Vault */}
        <div className="card">
          <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center space-x-2">
            <Shield className="h-5 w-5 text-navy-600" />
            <span>Secure Vault</span>
          </h2>
          <p className="text-sm text-navy-500 mb-4">
            Download your previously generated appeal PDFs. Files are encrypted and stored securely.
          </p>

          {completedClaims.length === 0 ? (
            <p className="text-navy-400 text-sm py-4">
              No completed appeals yet. Your PDFs will appear here once generated.
            </p>
          ) : (
            <div className="grid gap-3">
              {completedClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="flex items-center justify-between p-4 bg-navy-50 rounded-lg border border-navy-100"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy-800">
                        Appeal Letter — {claim.denial_code}
                      </p>
                      <p className="text-xs text-navy-500">
                        Generated {new Date(claim.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(claim)}
                    className="flex items-center space-x-1 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
