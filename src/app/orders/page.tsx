'use client';

import { useState, useEffect } from 'react';
import { Search, PackageOpen } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { getOrders, Order } from '@/lib/orders/mockOrders';
import { OrderCard } from '@/components/orders/OrderCard';
import { Button } from '@/components/ui/button';

export default function OrderHistoryPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        // Hydrate from localStorage
        setOrders(getOrders());
        setLoading(false);
    }, []);

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.items.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));

        if (activeTab === 'all') return matchesSearch;
        if (activeTab === 'progress') {
            return matchesSearch && ['Placed', 'Packed', 'Shipped', 'Out for Delivery'].includes(order.status);
        }
        if (activeTab === 'completed') {
            return matchesSearch && ['Delivered', 'Returned', 'Refunded'].includes(order.status);
        }
        if (activeTab === 'cancelled') {
            return matchesSearch && order.status === 'Cancelled';
        }
        return matchesSearch;
    });

    if (loading) return <div className="container py-10 text-center">Loading orders...</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Your Orders</h1>
                <div className="relative w-full max-w-xs hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search order ID or item..."
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="relative sm:hidden mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search order ID..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList>
                    <TabsTrigger value="all">All Orders</TabsTrigger>
                    <TabsTrigger value="progress">In Progress</TabsTrigger>
                    <TabsTrigger value="completed">Delivered</TabsTrigger>
                    <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="space-y-4">
                    {filteredOrders.length > 0 ? (
                        filteredOrders.map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/10">
                            <PackageOpen className="h-10 w-10 mx-auto text-muted-foreground/30 mb-4" />
                            <h3 className="text-lg font-medium text-muted-foreground">No orders found</h3>
                            <p className="text-sm text-muted-foreground mb-4">Looks like you haven't placed any orders matching this filter.</p>
                            <Button onClick={() => setActiveTab('all')} variant="outline">View All Orders</Button>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
