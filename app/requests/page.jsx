'use client';
import CustomerLayout from "@/components/layouts/CustomerLayout";

import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle2, XCircle, AlertCircle, Calendar, CreditCard, ArrowUpRight, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Helper to format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

// Helper for status styles
const getStatusStyle = (status) => {
  const s = status ? status.toLowerCase() : 'unknown';
  switch (s) {
    case 'approved':
      return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle2 };
    case 'pending':
      return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock };
    case 'rejected':
      return { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle };
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-600', icon: AlertCircle };
  }
};

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch('/api/requests/getAll');
        
        if (res.status === 401) {
          router.push('/auth'); // Redirect if not logged in
          return;
        }

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Failed to fetch');
        }

        setRequests(data.requests || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-100">
        Error: {error}
      </div>
    );
  }

  return (
    <CustomerLayout>
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Requests</h1>
          <p className="text-slate-500 mt-1">Track your returns, refunds, and support tickets.</p>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2">
           <span>New Request</span>
           <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Empty State */}
      {requests.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-slate-500">No requests found.</p>
        </div>
      ) : (
        /* Requests Grid */
        <div className="grid gap-4">
          {requests.map((req) => {
            const statusStyle = getStatusStyle(req.status);
            const StatusIcon = statusStyle.icon;

            return (
              <div 
                key={req.req_id} 
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Left Side: Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">
                        {req.req_id.slice(0, 8)}... {/* Truncate UUID for display */}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${statusStyle.bg} ${statusStyle.text}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {req.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                        {req.category || 'General'} Request
                      </h3>
                      <p className="text-slate-600 text-sm mt-1">
                        {req.reason}
                      </p>
                    </div>

                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 mt-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Created: {formatDate(req.created_at)}</span>
                      </div>
                      {req.payment_mode && (
                        <div className="flex items-center gap-1.5">
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>Refund to: {req.payment_mode}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Side: Action Button */}
                  <div className="flex items-center justify-end">
                     <button className="w-full md:w-auto text-emerald-600 font-medium hover:text-emerald-700 hover:bg-emerald-50 px-4 py-2 rounded-lg transition-colors text-sm border border-transparent hover:border-emerald-200">
                       View Details
                     </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
    </CustomerLayout>
  );
}