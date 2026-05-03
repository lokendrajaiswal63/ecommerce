import { CheckCircle2, Clock, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface RefundStatusCardProps {
    amount: number;
    status: 'Initiated' | 'Processing' | 'Completed';
    date?: string;
    method?: string;
}

export function RefundStatusCard({ amount, status, date, method = "Original Payment Method" }: RefundStatusCardProps) {
    return (
        <Card className="bg-green-50/50 border-green-100">
            <CardHeader className="pb-2">
                <CardTitle className="text-base flex justify-between items-center text-green-800">
                    <span>Refund Details</span>
                    <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                        {status}
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-100 rounded-full text-green-600">
                        <Wallet className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                        <p className="font-semibold text-lg">₹{amount.toLocaleString()}</p>
                        <p className="text-sm text-green-700">Refunded to {method}</p>
                        {date && <p className="text-xs text-muted-foreground">Initiated on {new Date(date).toLocaleDateString()}</p>}

                        <div className="flex items-center gap-2 mt-3 text-xs font-medium text-green-600">
                            <Clock className="h-3 w-3" />
                            <span>Estimated credit by {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
