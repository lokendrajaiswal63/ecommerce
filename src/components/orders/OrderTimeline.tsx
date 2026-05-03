import { Check, Truck, Package, ShoppingBag, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OrderStatus } from '@/lib/orders/mockOrders';

interface TimelineStep {
    status: OrderStatus;
    date: string;
    completed: boolean;
}

interface OrderTimelineProps {
    steps: TimelineStep[];
    currentStatus: OrderStatus;
}

export function OrderTimeline({ steps, currentStatus }: OrderTimelineProps) {
    const isCancelled = currentStatus === 'Cancelled';
    const isReturned = currentStatus === 'Returned' || currentStatus === 'Return Requested';

    if (isCancelled) {
        return (
            <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-red-700 text-center">
                <p className="font-medium">This order has been cancelled.</p>
            </div>
        );
    }

    return (
        <div className="relative py-8">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted hidden md:block" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-8 md:gap-0 relative">
                {/* Progress Line Desktop */}
                <div className="absolute top-6 left-0 right-0 h-1 bg-muted hidden md:block -z-10" />
                <div
                    className="absolute top-6 left-0 h-1 bg-green-500 hidden md:block -z-10 transition-all duration-1000"
                    style={{ width: `${(steps.filter(s => s.completed).length / (steps.length - 1)) * 100}%` }}
                />

                {steps.map((step, index) => {
                    const Icon = getStepIcon(step.status);
                    return (
                        <div key={index} className="flex md:flex-col items-center gap-4 md:gap-2 relative z-10 w-full md:w-auto">
                            {/* Icon Circle */}
                            <div className={cn(
                                "flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors duration-300 bg-background",
                                step.completed ? "border-green-500 bg-green-50 text-green-600" : "border-muted text-muted-foreground"
                            )}>
                                <Icon className="w-5 h-5" />
                            </div>

                            {/* Text Info */}
                            <div className="md:text-center">
                                <p className={cn("text-sm font-semibold", step.completed ? "text-foreground" : "text-muted-foreground")}>
                                    {step.status}
                                </p>
                                {step.completed && (
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(step.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function getStepIcon(status: OrderStatus) {
    switch (status) {
        case 'Placed': return ShoppingBag;
        case 'Packed': return Package;
        case 'Shipped': return Truck;
        case 'Out for Delivery': return Truck;
        case 'Delivered': return Home;
        default: return Check;
    }
}
