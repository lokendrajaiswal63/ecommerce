'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Share2, Printer, MapPin, CreditCard, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { getOrderById, updateOrderStatus, Order } from '@/lib/orders/mockOrders';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import { CancelOrderDialog } from '@/components/orders/CancelOrderDialog';
import { ReturnOrderDialog } from '@/components/orders/ReturnOrderDialog';
import { RefundStatusCard } from '@/components/orders/RefundStatusCard';
import { toast } from 'sonner';

export default function OrderDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            const data = getOrderById(params.id as string);
            setOrder(data || null);
            setLoading(false);
        }
    }, [params]);

    const handleCancel = (reason: string) => {
        if (!order) return;
        const updated = updateOrderStatus({ orderId: order.id, status: 'Cancelled', reason });
        if (updated) setOrder(updated);
    };

    const handleReturn = (reason: string) => {
        if (!order) return;
        const updated = updateOrderStatus({ orderId: order.id, status: 'Return Requested', reason });
        if (updated) setOrder(updated);
    };

    if (loading) return <div className="p-10 text-center">Loading order details...</div>;
    if (!order) return <div className="p-10 text-center">Order not found</div>;

    const canCancel = ['Placed', 'Packed'].includes(order.status);
    const canReturn = order.status === 'Delivered'; // Add timeframe logic if needed
    const showRefund = ['Cancelled', 'Return Requested', 'Returned', 'Refunded'].includes(order.status);

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <Button variant="ghost" className="mb-4 pl-0 hover:pl-2 transition-all" onClick={() => router.back()}>
                <ChevronLeft className="h-4 w-4 mr-1" /> Back to Orders
            </Button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-3">
                        Order #{order.id}
                        <Badge variant="outline" className="text-base font-normal">{order.status}</Badge>
                    </h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Placed on {new Date(order.date).toLocaleString()}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                        <Printer className="h-4 w-4 mr-2" /> Invoice
                    </Button>
                    {canCancel && (
                        <CancelOrderDialog orderId={order.id} onConfirm={handleCancel}>
                            <Button variant="destructive" size="sm">Cancel Order</Button>
                        </CancelOrderDialog>
                    )}
                    {canReturn && (
                        <ReturnOrderDialog orderId={order.id} onConfirm={handleReturn}>
                            <Button variant="outline" size="sm" className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800">Return Item</Button>
                        </ReturnOrderDialog>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Tracking */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Tracking</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <OrderTimeline steps={order.timeline} currentStatus={order.status} />
                        </CardContent>
                    </Card>

                    {/* Refund Status */}
                    {showRefund && (
                        <RefundStatusCard
                            amount={order.refundAmount || order.totalAmount}
                            status={order.refundStatus || 'Initiated'}
                            date={order.refundDate}
                        />
                    )}

                    {/* Items */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Items</CardTitle>
                        </CardHeader>
                        <CardContent className="divide-y">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                                    <div className="h-20 w-20 bg-muted rounded-md border p-2 shrink-0">
                                        <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium">{item.name}</h4>
                                        <p className="text-sm text-muted-foreground mt-1">Quantity: {item.quantity}</p>
                                        <p className="text-sm font-semibold mt-1">₹{item.price.toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Policies */}
                    <Card className="bg-muted/30 border-dashed">
                        <CardContent className="p-6">
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 text-primary" /> Cancellation & Refund Policy
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-4">
                                <li>Cancellation is allowed only before the order is shipped.</li>
                                <li>Refunds for prepaid orders are initiated immediately upon cancellation.</li>
                                <li>The amount will reflect in your original payment mode within 5-7 business days.</li>
                                <li>Returns are accepted within 7 days of delivery for eligible items.</li>
                            </ul>
                            <div className="mt-4 pt-4 border-t border-dashed text-xs text-muted-foreground">
                                TrustCart ensures transparent pricing. We never ask for your OTP or UPI PIN.
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    {/* Shipping Address */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Delivery Address</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                            <div className="font-semibold mb-1">{order.deliveryAddress.name}</div>
                            <div className="text-muted-foreground space-y-0.5">
                                <p>{order.deliveryAddress.line1}</p>
                                <p>{order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.zip}</p>
                                <p className="mt-2">Phone: {order.deliveryAddress.phone}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Payment Summary */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Payment Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Item Total</span>
                                <span>₹{order.totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm text-green-600">
                                <span>Discount</span>
                                <span>-₹0</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Delivery Fee</span>
                                <span className="text-green-600">Free</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold">
                                <span>Grand Total</span>
                                <span>₹{order.totalAmount.toLocaleString()}</span>
                            </div>

                            <div className="mt-4 p-2 bg-muted rounded text-xs flex items-center gap-2">
                                <CreditCard className="h-3 w-3" />
                                <span>Paid via {order.paymentMethod}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
