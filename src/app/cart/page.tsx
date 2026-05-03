'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';

import { useTranslation } from '@/lib/i18n/useTranslation';

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, total } = useCart();
    const { t } = useTranslation();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">{t('emptyCart')}</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Button asChild size="lg">
                    <Link href="/">{t('startShopping')}</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-8">{t('cart')} ({items.length} {t('items')})</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 space-y-4">
                    {items.map((item) => (
                        <Card key={item.id} className="overflow-hidden">
                            <CardContent className="p-4 flex gap-4">
                                <div className="h-24 w-24 flex-shrink-0 bg-muted rounded-md overflow-hidden">
                                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                                </div>

                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between gap-2">
                                        <Link href={`/product/${item.id}`} className="font-semibold line-clamp-2 hover:underline">
                                            {item.title}
                                        </Link>
                                        <p className="font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                    </div>

                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-2">
                                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>

                                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => removeFromCart(item.id)}>
                                            <Trash2 className="h-4 w-4 mr-1" /> {t('remove')}
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    <div className="bg-blue-50/50 p-4 rounded-lg flex items-center gap-3 text-sm text-blue-800">
                        <ShieldCheck className="h-5 w-5 flex-shrink-0" />
                        <p><strong>Buying with Trust:</strong> All items in your cart are from verified sellers and include Purchase Protection.</p>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:w-96">
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>{t('orderSummary')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{t('subtotal')}</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{t('shipping')}</span>
                                <span className="text-green-600 font-medium">{t('free')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Taxes</span>
                                <span>Calculated at checkout</span>
                            </div>

                            <Separator />

                            <div className="flex justify-between font-bold text-lg">
                                <span>{t('total')}</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col gap-4">
                            <Button size="lg" className="w-full" asChild>
                                <Link href="/checkout">
                                    {t('checkout')} Securely <Lock className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <div className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                                <Lock className="h-3 w-3" /> {t('securePayments')}
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
