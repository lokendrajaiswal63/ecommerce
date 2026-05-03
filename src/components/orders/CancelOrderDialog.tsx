'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface CancelOrderDialogProps {
    orderId: string;
    onConfirm: (reason: string) => void;
    children: React.ReactNode;
}

export function CancelOrderDialog({ orderId, onConfirm, children }: CancelOrderDialogProps) {
    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);

    const handleConfirm = () => {
        if (!reason) {
            toast.error("Please select a reason");
            return;
        }
        setLoading(true);
        setTimeout(() => {
            onConfirm(reason);
            setLoading(false);
            setOpen(false);
            toast.success("Order Cancelled Successfully");
        }, 1000);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Cancel Order #{orderId}</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to cancel this order? This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>Reason for cancellation</Label>
                        <Select onValueChange={setReason}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a reason" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="changed_mind">Changed my mind</SelectItem>
                                <SelectItem value="cheaper_elsewhere">Found cheaper elsewhere</SelectItem>
                                <SelectItem value="mistake">Ordered by mistake</SelectItem>
                                <SelectItem value="delivery_time">Delivery time is too long</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Keep Order</Button>
                    <Button variant="destructive" onClick={handleConfirm} disabled={loading}>
                        {loading ? 'Cancelling...' : 'Confirm Cancellation'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
