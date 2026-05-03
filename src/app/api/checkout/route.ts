
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    const body = await request.json();
    const { cartId, address, paymentMethod, simulateFailure, items, amount } = body;

    if (!cartId || !address || !items) {
        return NextResponse.json({ error: 'Missing required checkout fields' }, { status: 400 });
    }

    // 1. Simulate Failure Logic
    if (simulateFailure && paymentMethod === 'upi') {
        return NextResponse.json({
            error: 'Payment Failed: UPI not responding.',
            suggestion: 'Try Card or COD'
        }, { status: 402 }); // Payment Required
    }

    // 2. Create Order
    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
    const newOrder = {
        orderId,
        cartId,
        items,
        amount,
        address,
        paymentMethod,
        status: 'PLACED',
        tracking: [
            { id: 1, label: 'Order Placed', date: new Date().toLocaleTimeString(), icon: 'CheckCircle', status: 'completed' },
            { id: 2, label: 'Packed', date: 'Processing', icon: 'Package', status: 'current' },
            { id: 3, label: 'Shipped', date: 'Expected Tomorrow', icon: 'Truck', status: 'pending' },
            { id: 4, label: 'Delivered', date: 'Expected in 2 days', icon: 'Home', status: 'pending' },
        ],
        createdAt: new Date().toISOString()
    };

    db.createOrder(newOrder);

    return NextResponse.json({ orderId, success: true });
}
