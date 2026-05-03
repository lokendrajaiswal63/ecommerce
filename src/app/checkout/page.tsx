'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, CreditCard, Banknote, Wallet, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { checkout } from '@/lib/api';

const STEPS = ['Shipping', 'Payment'];

import { useTranslation } from '@/lib/i18n/useTranslation';

// ...

export default function CheckoutPage() {
    const router = useRouter();
    const { items, total } = useCart();
    const { t } = useTranslation();
    const [currentStep, setCurrentStep] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [simulateFailure, setSimulateFailure] = useState(false);
    const [processing, setProcessing] = useState(false);

    const [address, setAddress] = useState({
        name: '',
        street: '',
        city: '',
        zip: '',
    });

    const handleNext = () => {
        if (currentStep === 0) {
            if (!address.name || !address.street || !address.city || !address.zip) {
                toast.error('Please fill in all address fields');
                return;
            }
            setCurrentStep(1);
        } else {
            handlePayment();
        }
    };

    const handlePayment = async () => {
        setProcessing(true);

        try {
            const response = await checkout({
                cartId: 'demo-cart-id', // In real app, from context
                items: items,
                amount: total,
                address,
                paymentMethod,
                simulateFailure
            });

            if (response.success) {
                toast.success(t('orderPlaced'));
                router.push(`/tracking/${response.orderId}`);
            }
        } catch (err: any) {
            console.error(err);
            toast.error(t('paymentFailed'), {
                description: err.suggestion || "Please try again.",
                duration: 5000,
            });
        } finally {
            setProcessing(false);
        }
    };

    if (items.length === 0) {
        return <div className="text-center p-10">{t('emptyCart')}</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">{t('checkout')}</h1>
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium bg-green-50 px-3 py-1 rounded-full">
                    <Lock className="w-4 h-4" /> {t('securePayments')}
                </div>
            </div>

            {/* Stepper */}
            <div className="flex items-center mb-8">
                <div className={`flex items-center ${currentStep >= 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep >= 0 ? 'border-primary bg-primary text-primary-foreground' : 'border-current'}`}>1</div>
                    <span className="ml-2 font-medium">{t('deliveryAddress')}</span>
                </div>
                <div className="w-16 h-0.5 bg-muted mx-4" />
                <div className={`flex items-center ${currentStep >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-current'}`}>2</div>
                    <span className="ml-2 font-medium">{t('paymentMethod')}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">

                    {/* STEP 1: Address */}
                    {currentStep === 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('deliveryAddress')}</CardTitle>
                                <CardDescription>Where should we send your trusted products?</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid w-full items-center gap-1.5">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} />
                                </div>
                                <div className="grid w-full items-center gap-1.5">
                                    <Label htmlFor="street">Street Address</Label>
                                    <Input id="street" placeholder="123 Trust Lane" value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid w-full items-center gap-1.5">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" placeholder="Mumbai" value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                                    </div>
                                    <div className="grid w-full items-center gap-1.5">
                                        <Label htmlFor="zip">ZIP Code</Label>
                                        <Input id="zip" placeholder="400001" value={address.zip} onChange={e => setAddress({ ...address, zip: e.target.value })} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* STEP 2: Payment */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>{t('paymentMethod')}</CardTitle>
                                    <CardDescription>Select a secure payment way.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <RadioGroup defaultValue="card" onValueChange={setPaymentMethod} value={paymentMethod} className="grid grid-cols-1 gap-4">

                                        <div>
                                            <RadioGroupItem value="card" id="card" className="peer sr-only" />
                                            <Label
                                                htmlFor="card"
                                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                            >
                                                <CreditCard className="mb-3 h-6 w-6" />
                                                Credit/Debit Card
                                            </Label>
                                        </div>

                                        <div>
                                            <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                                            <Label
                                                htmlFor="upi"
                                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                            >
                                                <Wallet className="mb-3 h-6 w-6" />
                                                UPI / Wallets
                                            </Label>
                                        </div>

                                        <div>
                                            <RadioGroupItem value="cod" id="cod" className="peer sr-only" />
                                            <Label
                                                htmlFor="cod"
                                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                            >
                                                <Banknote className="mb-3 h-6 w-6" />
                                                Cash on Delivery
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </CardContent>
                            </Card>

                            {/* Dev Only: Simulate Failure Toggle */}
                            {paymentMethod === 'upi' && (
                                <div className="p-4 border border-dashed rounded-md bg-yellow-50 text-yellow-800 text-sm flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4" />
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} className="rounded" />
                                        {t('simulatingFailure')}
                                    </label>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex justify-between">
                        {currentStep > 0 && (
                            <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                                Back
                            </Button>
                        )}
                        <Button size="lg" className="ml-auto w-full md:w-auto" onClick={handleNext} disabled={processing}>
                            {processing ? t('placingOrder') : (currentStep === 1 ? `${t('pay')} ₹${total.toLocaleString('en-IN')}` : t('continue'))}
                        </Button>
                    </div>
                </div>

                {/* Sidebar Summary */}
                <div>
                    <Card className="bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-lg">{t('orderSummary')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {items.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="line-clamp-1 flex-1 pr-4">{item.title}</span>
                                    <span>x{item.quantity}</span>
                                </div>
                            ))}
                            <Separator />
                            <div className="flex justify-between font-bold">
                                <span>{t('total')}</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <div className="text-xs text-muted-foreground">
                                By proceeding, you agree to our 100% Secure Transaction terms.
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
