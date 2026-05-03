import Link from 'next/link';
import { Package, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Order } from '@/lib/orders/mockOrders';

interface OrderCardProps {
    order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
    const firstItem = order.items[0];
    const otherItemsCount = order.items.length - 1;

    // Status Colors
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="p-4 border-b bg-muted/20 flex flex-row items-center justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Order Placed</p>
                        <p className="text-sm font-medium">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Total</p>
                        <p className="text-sm font-medium">₹{order.totalAmount.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Ship To</p>
                        <p className="text-sm font-medium">{order.deliveryAddress.name.split(' ')[0]}</p>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-muted-foreground">Order # {order.id}</span>
                    <Badge variant="outline" className={getStatusColor(order.status)}>
                        {order.status}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <div className="flex gap-4 items-center">
                    <div className="h-20 w-20 bg-muted rounded-md border p-2 flex-shrink-0">
                        <img
                            src={firstItem.image}
                            alt={firstItem.name}
                            className="h-full w-full object-contain"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{firstItem.name}</h4>
                        <p className="text-sm text-muted-foreground">Qty: {firstItem.quantity}</p>
                        {otherItemsCount > 0 && (
                            <p className="text-xs text-muted-foreground mt-1 text-primary cursor-pointer hover:underline">
                                + {otherItemsCount} more items
                            </p>
                        )}
                    </div>
                    <div className="hidden sm:block">
                        <Button variant="outline" asChild size="sm">
                            <Link href={`/orders/${order.id}`}>View Details</Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-2 sm:hidden bg-muted/10">
                <Button variant="ghost" className="w-full text-xs" asChild>
                    <Link href={`/orders/${order.id}`}>
                        View Order Details <ChevronRight className="h-3 w-3 ml-1" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
