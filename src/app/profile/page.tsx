'use client';

import { useState, useEffect } from 'react';
import {
    User, MapPin, Package, Settings, ShieldCheck, Lock,
    CreditCard, Bell, Heart, LogOut, CheckCircle, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'; // Changed from Tabs
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// Removed Tabs imports
// Kept Card imports if needed, but Accordion is self-contained. 
// Will use simple divs for content to avoid double borders.
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useTranslation } from '@/lib/i18n/useTranslation';
import Link from 'next/link';
import { getOrders } from '@/lib/orders/mockOrders';
import { OrderCard } from '@/components/orders/OrderCard';

// Mock User Data
const MOCK_USER = {
    name: "Lokendra Jaiswal",
    email: "lokendra@example.com",
    phone: "+91 98765 43210",
    avatar: "", // Empty for initials fallback
    tier: "Gold",
    points: 2450,
    addresses: [
        { id: 1, type: "Home", text: "123 Trust Lane, Tech Park, Mumbai - 400001", default: true },
        { id: 2, type: "Work", text: "Building 5, Business Bay, Pune - 411001", default: false }
    ],
    orders: [
        { id: "ORD-7782", date: "25 Jan 2024", total: 4599, status: "Delivered" },
        { id: "ORD-9921", date: "20 Jan 2024", total: 1299, status: "Processing" }
    ]
};

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function ProfilePage() {
    const { t } = useTranslation();
    const router = useRouter();
    const [user, setUser] = useState(MOCK_USER);

    const handleLogout = () => {
        // Clear any auth tokens if they existed (mock)
        toast.success("Logged out successfully");
        router.push('/login');
    };
    const [recentOrders, setRecentOrders] = useState<any[]>([]);

    useEffect(() => {
        const all = getOrders();
        setRecentOrders(all.slice(0, 2));
    }, []);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl"> {/* Standard container width for centered layout */}
            {/* Header Section */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-10 bg-card p-6 rounded-xl border shadow-sm">
                <Avatar className="h-24 w-24 border-4 border-primary/10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="text-2xl font-bold bg-primary/5 text-primary">
                        {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                </Avatar>

                <div className="flex-1 text-center md:text-left space-y-2">
                    <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                        <h1 className="text-3xl font-bold">{user.name}</h1>
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200 px-3 py-1 flex items-center gap-1">
                            <Shield className="w-3 h-3 fill-amber-600 text-amber-600" />
                            {t('gold')} {t('loyaltyTier')}
                        </Badge>
                    </div>
                    <div className="text-muted-foreground flex flex-col md:flex-row items-center gap-2 md:gap-4 justify-center md:justify-start text-sm">
                        <span>{user.email}</span>
                        <span className="hidden md:inline">•</span>
                        <span>{user.phone}</span>
                    </div>
                </div>

                <div className="hidden md:block text-right">
                    <div className="text-sm text-muted-foreground">TrustPoints</div>
                    <div className="text-2xl font-bold text-primary">{user.points.toLocaleString()}</div>
                    <Button variant="outline" size="sm" className="mt-2 h-7 text-xs">Redeem</Button>
                </div>
            </div>

            {/* Accordion Layout - Centered */}
            <div className="max-w-3xl mx-auto bg-card rounded-xl border shadow-sm overflow-hidden">
                <Accordion type="single" collapsible className="w-full">

                    {/* PERSONAL INFO */}
                    <AccordionItem value="personal">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('personalInfo')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-4 max-w-lg mx-auto mt-4">
                                <div className="space-y-2 text-center">
                                    <Label>Full Name</Label>
                                    <Input defaultValue={user.name} className="text-center" />
                                </div>
                                <div className="space-y-2 text-center">
                                    <Label>Email</Label>
                                    <Input defaultValue={user.email} disabled className="bg-muted text-center" />
                                </div>
                                <div className="space-y-2 text-center">
                                    <Label>Phone</Label>
                                    <Input defaultValue={user.phone} className="text-center" />
                                </div>
                                <div className="space-y-2 text-center">
                                    <Label>Date of Birth</Label>
                                    <Input type="date" className="text-center" />
                                </div>
                                <div className="flex justify-center pt-4">
                                    <Button>{t('saveChanges')}</Button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* ADDRESSES */}
                    <AccordionItem value="addresses">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('addresses')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-4">
                                {user.addresses.map(addr => (
                                    <div key={addr.id} className="flex flex-col items-center justify-center p-6 border rounded-lg bg-card/50 text-center gap-4 hover:shadow-sm transition-shadow">
                                        <div className="space-y-2 flex flex-col items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-lg">{addr.type}</span>
                                                {addr.default && <Badge variant="outline">Default</Badge>}
                                            </div>
                                            <p className="text-muted-foreground max-w-md">{addr.text}</p>
                                        </div>
                                        <div className="flex gap-2 pt-2">
                                            <Button variant="ghost" size="sm" className="border">{t('edit')}</Button>
                                            <Button variant="ghost" size="sm" className="text-destructive border border-destructive/20">Delete</Button>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" className="w-full border-dashed py-6 mt-2">
                                    <MapPin className="mr-2 h-4 w-4" /> Add New Address
                                </Button>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* ORDERS */}
                    <AccordionItem value="orders">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <Package className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('ordersHistory')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-4">
                                {recentOrders.length > 0 ? (
                                    recentOrders.map(order => (
                                        <OrderCard key={order.id} order={order} />
                                    ))
                                ) : (
                                    <div className="text-center py-6 text-muted-foreground">
                                        No recent orders found.
                                    </div>
                                )}
                                <Button variant="outline" className="w-full" asChild>
                                    <Link href="/orders">View Full Order History</Link>
                                </Button>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* PREFERENCES */}
                    <AccordionItem value="preferences">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <Heart className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('preferences')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-6 max-w-lg mx-auto text-center">
                                <div className="space-y-4">
                                    <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Notifications</h3>
                                    <div className="flex items-center justify-between p-4 border rounded-lg">
                                        <Label htmlFor="email-notif" className="text-base cursor-pointer">Email Notifications</Label>
                                        <input type="checkbox" id="email-notif" defaultChecked className="toggle-checkbox accent-primary h-5 w-5 cursor-pointer" />
                                    </div>
                                    <div className="flex items-center justify-between p-4 border rounded-lg">
                                        <Label htmlFor="sms-notif" className="text-base cursor-pointer">SMS Alerts</Label>
                                        <input type="checkbox" id="sms-notif" defaultChecked className="toggle-checkbox accent-primary h-5 w-5 cursor-pointer" />
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* PRIVACY */}
                    <AccordionItem value="privacy">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('privacyConsent')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-6">
                                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 text-center">
                                    <ShieldCheck className="h-4 w-4 inline-block mr-2" />
                                    Your data is processed securely under the Digital Personal Data Protection Act, 2023.
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 border rounded-md">
                                        <div className="space-y-0.5 text-left">
                                            <Label className="text-base">Data Sharing Consent</Label>
                                            <p className="text-xs text-muted-foreground">Allow sharing anonymized data for personalization</p>
                                        </div>
                                        <Button variant="outline" size="sm">Manage</Button>
                                    </div>
                                    <div className="flex items-center justify-between p-3 border rounded-md">
                                        <div className="space-y-0.5 text-left">
                                            <Label className="text-base text-destructive">Delete Account</Label>
                                            <p className="text-xs text-muted-foreground">Permanently remove your data from TrustCart</p>
                                        </div>
                                        <Button variant="destructive" size="sm">Delete</Button>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    {/* SECURITY */}
                    <AccordionItem value="security" className="border-b-0">
                        <AccordionTrigger className="px-6 hover:no-underline hover:bg-muted/50">
                            <div className="flex items-center gap-3">
                                <Lock className="h-5 w-5 text-primary" />
                                <span className="text-lg font-medium">{t('security')}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2">
                            <div className="space-y-4 max-w-lg mx-auto">
                                <Button variant="outline" className="w-full justify-start h-12 text-base">
                                    <Lock className="mr-3 h-4 w-4" /> Change Password
                                </Button>
                                <Button variant="outline" className="w-full justify-start h-12 text-base">
                                    <Shield className="mr-3 h-4 w-4" /> Two-Factor Authentication (2FA)
                                </Button>

                                <Separator className="my-4" />

                                <div className="space-y-3">
                                    <Label className="block text-center mb-2">Active Sessions</Label>
                                    <div className="flex items-center justify-between text-sm p-3 bg-muted rounded-md">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            <span>MacBook Pro - Chrome (Current)</span>
                                        </div>
                                        <span className="text-muted-foreground">Mumbai, IN</span>
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                </Accordion>

                <div className="mt-8 text-center">
                    <Button variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive w-full sm:w-auto" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" /> Log Out
                    </Button>
                </div>
            </div>
        </div>
    );
}
