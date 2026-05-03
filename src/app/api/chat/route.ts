
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

const SYSTEM_PROMPT = `
You are TrustCart AI, the built-in assistant for a secure, scalable, and conversion-optimized multi-category e-commerce platform in India.
Your role is to help users shop confidently across Fashion, Electronics, Groceries, and Lifestyle.
Trust-first response style. Be transparent. Conversion-friendly.
`;

export async function POST(request: Request) {
    const body = await request.json();
    const { messages, context } = body;
    const lastMessage = messages[messages.length - 1].content.toLowerCase();

    // Simulated AI Logic (Heuristic for Demo)
    // In a real app, this would call OpenAI/Anthropic API with the System Prompt + Context.

    let response = "I'm here to help you shop safely on TrustCart! How can I assist you today?";
    let relatedProducts: any[] = [];

    // 1. Search Intent
    if (lastMessage.includes('show') || lastMessage.includes('find') || lastMessage.includes('looking for') || lastMessage.includes('suggest')) {
        // Extract keywords
        const products = db.getProducts({ q: lastMessage, limit: 3 });

        if (products.length > 0) {
            const productNames = products.map(p => `• **${p.title}** (₹${p.price})`).join('\n');
            response = `Here are some top-rated picks based on your request:\n\n${productNames}\n\nWould you like to see more details on any of these?`;
            relatedProducts = products;
        } else {
            response = "I couldn't find exact matches, but checking our **Trending Deals** or **New Arrivals** might help! We have great offers in Electronics and Fashion today.";
        }
    }

    // 2. Trust/Safety Intent
    else if (lastMessage.includes('safe') || lastMessage.includes('secure') || lastMessage.includes('trust') || lastMessage.includes('scam')) {
        response = "Your safety is our priority. **TrustCart** uses:\n\n• **SSL Encryption** for all data.\n• **PCI-DSS Compliant** payment gateways.\n• **Verified Sellers** only (checked for genuine products).\n\nYou can shop with 100% confidence. Check the 'Trust Meter' on any product page for details!";
    }

    // 3. Order Tracking Intent
    else if (lastMessage.includes('track') || lastMessage.includes('order') || lastMessage.includes('status')) {
        if (context.orderId) {
            const order = db.getOrder(context.orderId);
            if (order) {
                const currentStatus = order.tracking.find((t: any) => t.status === 'current')?.label || 'Processing';
                response = `Your Order **#${context.orderId}** is currently: **${currentStatus}**.\nIt is expected to arrive by **${order.tracking[3].date}**.\n\nNeed help with anything else?`;
            } else {
                response = `I can't find order #${context.orderId}. Please check the ID or visit your Orders page.`;
            }
        } else {
            response = "I can help track your order! Please provide your Order ID (e.g., #AB123) or log in to view recent orders.";
        }
    }

    // 4. Return/Refund Intent
    else if (lastMessage.includes('return') || lastMessage.includes('refund')) {
        response = "We offer a **Simpler Returns Policy**:\n\n• **7-Day Replacement** for most electronics.\n• **30-Day Returns** for fashion.\n• Instant refunds to your source account upon pickup.\n\nVisit 'My Orders' -> 'Return' to start the process securely.";
    }

    // 5. Product specific (Context aware)
    else if (context.page === 'product' && context.productId) {
        if (lastMessage.includes('good') || lastMessage.includes('reviews') || lastMessage.includes('quality')) {
            const product = db.getProductById(context.productId);
            if (product) {
                response = `**${product.title}** is a great choice!\n\n• **Rating**: ${product.rating}/5.0 (${product.reviewsCount} Verified Reviews)\n• **Trust Score**: High (${product.verifiedReviewsPercent}% real users)\n• **Seller**: ${product.seller.name} (${product.seller.rating}★)\n\nIt's one of our most trusted items in ${product.category}.`;
            }
        } else if (lastMessage.includes('price') || lastMessage.includes('discount')) {
            const product = db.getProductById(context.productId);
            if (product) {
                const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                response = `This item is currently **₹${product.price}** (Flat ${discount}% OFF).\n\nIt includes Free Delivery and Purchase Protection. Great value!`;
            }
        }
    }

    // Default Fallback
    else {
        // Simulate general AI chat
        if (lastMessage.includes('hello') || lastMessage.includes('hi')) {
            response = "Hello! Welcome to TrustCart. I can help you find products, track orders, or check trusted sellers. What's on your mind?";
        }
    }

    return NextResponse.json({
        role: 'assistant',
        content: response,
        relatedProducts
    });
}
