'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, Truck, Home, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { fetchOrder } from '@/lib/api';

const ICONS = {
    CheckCircle,
    Package,
    Truck,
    Home,
    MapPin
};

import { useTranslation } from '@/lib/i18n/useTranslation';

// ...

function TrackingContent({ params }: { params: { orderId: string } }) {
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const { t } = useTranslation();

    useEffect(() => {
        fetchOrder(params.orderId)
            .then(setOrder)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [params.orderId]);

    if (loading) return <div className="text-center p-8">Loading Tracking Details...</div>;
    if (!order) return <div className="text-center p-8">Order not found.</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            {/* Success Banner */}
            <div className="text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
                <div className="inline-flex items-center justify-center p-4 bg-green-100 rounded-full mb-4">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold mb-2">{t('success')}!</h1>
                <p className="text-muted-foreground">Order ID: <span className="font-mono font-bold text-foreground">#{order.orderId}</span></p>
                <p className="text-sm text-green-600 font-medium mt-1">Check your email for invoice.</p>
            </div>

            <div className="grid gap-8">
                {/* Tracking Timeline */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>{t('trackOrder')}</span>
                            <span className="text-sm font-normal text-primary px-3 py-1 bg-primary/10 rounded-full">{t('getItBy')} 2 Days</span>
                        </CardTitle>
                        <CardDescription>Courier Partner: TrustLogistics</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative border-l-2 border-muted ml-4 space-y-8 pl-8 py-2">
                            {order.tracking?.map((step: any, index: number) => {
                                const isActive = step.status === 'completed' || step.status === 'current';
                                const isCurrent = step.status === 'current';
                                // @ts-ignore
                                const Icon = ICONS[step.icon] || CheckCircle;

                                // Try to assume label might match a translation key if camelCased, or just display. 
                                // For now, we display original as it comes from API mock, but we can't easily map unknown strings without a map.
                                // We will map specific known ones if we knew them.
                                let displayLabel = step.label;
                                if (step.label === 'Out for Delivery') displayLabel = t('outForDelivery');

                                return (
                                    <div key={step.id} className="relative">
                                        {/* Dot */}
                                        <div className={`absolute -left-[41px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center bg-background z-10 
                      ${isActive ? 'border-primary text-primary' : 'border-muted text-muted-foreground'}
                      ${isCurrent ? 'ring-4 ring-primary/20' : ''}
                    `}>
                                            <Icon className="w-3 h-3" />
                                        </div>

                                        <div>
                                            <h4 className={`font-semibold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{displayLabel}</h4>
                                            <p className="text-sm text-muted-foreground">{step.date}</p>
                                            {isCurrent && (
                                                <p className="text-xs text-primary mt-1 animate-pulse font-medium">Processing...</p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications Mock */}
                <Alert>
                    <MapPin className="h-4 w-4" />
                    <AlertTitle>{t('deliveryAddress')}</AlertTitle>
                    <AlertDescription>
                        Your delivery address has been verified for faster shipping.
                    </AlertDescription>
                </Alert>

                <div className="flex justify-center pt-8">
                    <Button variant="outline" asChild>
                        <Link href="/">{t('continue')}</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default async function TrackingPage(props: { params: Promise<{ orderId: string }> }) {
    const params = await props.params;
    return (
        <Suspense fallback={<div>Loading Tracking...</div>}>
            <TrackingContent params={params} />
        </Suspense>
    );
}
