"use client";

import React, { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Edit, Loader2, Calendar } from "lucide-react";
import CustomerLayout from "@/components/layouts/CustomerLayout";
import Card from "@/components/ui/Card"; 
import Button from "@/components/ui/Button"; 
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Fetch data from your API route
                const res = await fetch('/api/profile');
                
                // If unauthorized (401), redirect to login
                if (res.status === 401) {
                    router.push('/auth'); 
                    return;
                }

                const data = await res.json();
                
                if (res.ok) {
                    setUser(data.user);
                } else {
                    console.error("Error fetching profile:", data.error);
                }
            } catch (error) {
                console.error("Failed to load profile", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    // Helper to format "Member since" date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric'
        });
    };

    // Show loading spinner while fetching
    if (loading) {
        return (
            <CustomerLayout>
                <div className="flex h-96 items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
                </div>
            </CustomerLayout>
        );
    }

    // Show error or empty state if no user found
    if (!user) {
         return (
            <CustomerLayout>
                <div className="text-center py-12">
                    <p className="text-slate-500">Unable to load profile information.</p>
                </div>
            </CustomerLayout>
         );
    }

    return (
        <CustomerLayout>
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">
                        My Profile
                    </h1>
                    <p className="text-slate-600">
                        Manage your account information
                    </p>
                </div>

                {/* Profile Card */}
                <Card>
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shrink-0 shadow-md">
                                <span className="text-2xl font-bold text-white">
                                    {user.name ? user.name.charAt(0).toUpperCase() : <User className="w-10 h-10" />}
                                </span>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">
                                    {user.name || "Openleaf User"}
                                </h2>
                                <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>Member since {formatDate(user.created_at)}</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="hidden md:flex">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Profile
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                        {/* Email */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm text-emerald-600">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Email Address</p>
                                <p className="font-medium text-slate-800 break-all">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm text-emerald-600">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Phone Number</p>
                                <p className="font-medium text-slate-800">
                                    {user.phone || "Not provided"}
                                </p>
                            </div>
                        </div>

                        {/* Address (Hardcoded placeholder if address isn't in your user table) */}
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 md:col-span-2">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm text-emerald-600">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Default Address
                                </p>
                                <p className="font-medium text-slate-800">
                                    {/* Replace this logic if you add an address column later */}
                                    No address saved
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </CustomerLayout>
    );
}