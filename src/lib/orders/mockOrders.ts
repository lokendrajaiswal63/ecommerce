import { PRODUCTS_SEED } from '../products_seed';

export type OrderStatus = 'Placed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Return Requested' | 'Returned' | 'Refunded';

export interface OrderItem {
    productId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    status?: string;
}

export interface Order {
    id: string;
    date: string; // ISO String
    totalAmount: number;
    paymentMethod: string; // 'UPI' | 'Card' | 'COD'
    status: OrderStatus;
    items: OrderItem[];
    deliveryAddress: {
        name: string;
        line1: string;
        city: string;
        state: string;
        zip: string;
        phone: string;
    };
    timeline: {
        status: OrderStatus;
        date: string;
        completed: boolean;
    }[];
    trackingId?: string;
    expectedDelivery?: string;
    cancellationReason?: string;
    returnReason?: string;
    refundAmount?: number;
    refundStatus?: 'Initiated' | 'Processing' | 'Completed';
    refundDate?: string;
}

// Generate some mock orders based on products
function generateMockOrders(): Order[] {
    const orders: Order[] = [];
    const statuses: OrderStatus[] = ['Delivered', 'Shipped', 'Placed', 'Cancelled', 'Delivered', 'Placed', 'Out for Delivery'];

    for (let i = 0; i < 10; i++) {
        const itemCount = Math.floor(Math.random() * 3) + 1;
        const currentItems: OrderItem[] = [];
        let total = 0;

        for (let j = 0; j < itemCount; j++) {
            const prod = PRODUCTS_SEED[Math.floor(Math.random() * PRODUCTS_SEED.length)];
            currentItems.push({
                productId: prod.id,
                name: prod.title,
                image: prod.image,
                price: prod.price,
                quantity: 1
            });
            total += prod.price;
        }

        const status = statuses[i % statuses.length];
        const date = new Date();
        date.setDate(date.getDate() - (i * 5)); // Spread dates back

        orders.push({
            id: `ORD-${1000 + i}`,
            date: date.toISOString(),
            totalAmount: total,
            paymentMethod: i % 2 === 0 ? 'UPI' : 'Card',
            status: status,
            items: currentItems,
            deliveryAddress: {
                name: "Lokendra Jaiswal",
                line1: "123 Trust Lane, Tech Park",
                city: "Mumbai",
                state: "Maharashtra",
                zip: "400001",
                phone: "+91 98765 43210"
            },
            timeline: [
                { status: 'Placed', date: date.toISOString(), completed: true },
                { status: 'Packed', date: new Date(date.getTime() + 86400000).toISOString(), completed: status !== 'Placed' && status !== 'Cancelled' },
                { status: 'Shipped', date: new Date(date.getTime() + 172800000).toISOString(), completed: ['Shipped', 'Out for Delivery', 'Delivered'].includes(status) },
                { status: 'Out for Delivery', date: new Date(date.getTime() + 259200000).toISOString(), completed: ['Out for Delivery', 'Delivered'].includes(status) },
                { status: 'Delivered', date: new Date(date.getTime() + 300000000).toISOString(), completed: status === 'Delivered' }
            ],
            expectedDelivery: new Date(date.getTime() + 400000000).toLocaleDateString()
        });
    }
    return orders;
}

const STORAGE_KEY = 'trustcart_orders_v1';

// Helper to get orders (with local storage sync)
export function getOrders(): Order[] {
    if (typeof window === 'undefined') return generateMockOrders();

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }

    const initial = generateMockOrders();
    // Only save if we strictly need persistence of strict mock data
    // But for "User Added" state changes (Cancellation), we need it.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
}

export function getOrderById(id: string): Order | undefined {
    const orders = getOrders();
    return orders.find(o => o.id === id);
}

export function updateOrderStatus({
    orderId,
    status,
    reason
}: {
    orderId: string,
    status: OrderStatus,
    reason?: string
}) {
    const orders = getOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex === -1) return null;

    const order = orders[orderIndex];
    const updatedOrder = { ...order, status };

    if (status === 'Cancelled') {
        updatedOrder.cancellationReason = reason;
        updatedOrder.refundStatus = 'Initiated';
        updatedOrder.refundAmount = order.totalAmount;
        updatedOrder.refundDate = new Date().toISOString();
        updatedOrder.timeline.push({ status: 'Cancelled', date: new Date().toISOString(), completed: true });
    } else if (status === 'Return Requested') {
        updatedOrder.returnReason = reason;
        updatedOrder.refundStatus = 'Initiated'; // Will simplify logic
        updatedOrder.timeline.push({ status: 'Return Requested', date: new Date().toISOString(), completed: true });
    }

    orders[orderIndex] = updatedOrder;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    return updatedOrder;
}
