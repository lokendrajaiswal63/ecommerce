import { ShieldCheck, UserCheck, CornerUpRight, Forward } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';

interface TrustMeterProps {
    score: number; // 0-100
    verifiedPercentage: number;
    sellerRating: number;
    returnPolicy: string;
}

export function TrustMeter({ score, verifiedPercentage, sellerRating, returnPolicy }: TrustMeterProps) {
    let color = 'bg-primary';
    let text = 'Excellent Trust';
    if (score < 90) { color = 'bg-yellow-500'; text = 'Good Trust'; }
    if (score < 70) { color = 'bg-red-500'; text = 'Moderate Trust'; }

    return (
        <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-6 w-6 text-primary" />
                        <h3 className="font-bold text-lg">Trust Score</h3>
                    </div>
                    <div className="text-2xl font-bold text-primary">{score}/100</div>
                </div>

                <Progress value={score} className="h-3" />

                <div className="grid grid-cols-1 gap-2 text-sm mt-2">
                    <div className="flex items-center justify-between p-2 bg-background rounded-md">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <UserCheck className="w-4 h-4" />
                            <span>Verified Reviews</span>
                        </div>
                        <span className="font-semibold text-green-600">{verifiedPercentage}% Real Users</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-background rounded-md">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Seller Rating</span>
                        </div>
                        <span className="font-semibold">{sellerRating}/5.0</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-background rounded-md">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Forward className="w-4 h-4" />
                            <span>Returns</span>
                        </div>
                        <span className="font-semibold">{returnPolicy}</span>
                    </div>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                    Score calculated based on seller history, product reviews, and return rates.
                </p>
            </CardContent>
        </Card>
    );
}
