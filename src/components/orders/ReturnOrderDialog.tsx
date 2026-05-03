'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface ReturnOrderDialogProps {
    orderId: string;
    onConfirm: (reason: string) => void;
    children: React.ReactNode;
}

export function ReturnOrderDialog({ orderId, onConfirm, children }: ReturnOrderDialogProps) {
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
            toast.success("Return Requested Successfully");
        }, 1000);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Return Order #{orderId}</DialogTitle>
                    <DialogDescription>
                        Select a reason for returning this item. Our courier partner will pick it up within 24-48 hours.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label>Reason for return</Label>
                        <Select onValueChange={setReason}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a reason" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="defective">Item defective or not working</SelectItem>
                                <SelectItem value="wrong_item">Received wrong item</SelectItem>
                                <SelectItem value="quality">Quality not as expected</SelectItem>
                                <SelectItem value="size_fit">Size/Fit issue</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleConfirm} disabled={loading}>
                        {loading ? 'Submitting...' : 'Request Return'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
