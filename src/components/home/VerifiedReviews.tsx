import { Star, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { REVIEWS_VERIFIED_STATS } from '@/lib/mockData';

const REVIEWS = [
    {
        id: 1,
        user: 'Priya Sharma',
        location: 'Mumbai, IN',
        rating: 5,
        text: "The 'Trust Score' feature really helped me decide. Product was exactly as described.",
        date: '2 Days ago'
    },
    {
        id: 2,
        user: 'Amit Patel',
        location: 'Ahmedabad, IN',
        rating: 5,
        text: "Review verification is a game changer. No more fake 5-star bots.",
        date: '1 Week ago'
    },
    {
        id: 3,
        user: 'Sneha R.',
        location: 'Bangalore, IN',
        rating: 4,
        text: "Fast delivery and secure packaging. Will shop again.",
        date: '3 Days ago'
    }
];

export function VerifiedReviews() {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">Trusted by {REVIEWS_VERIFIED_STATS.totalVerified} Shoppers</h2>
                    <p className="text-muted-foreground">Real reviews from verify purchases. No bots enabled.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {REVIEWS.map((review) => (
                        <Card key={review.id} className="border-none shadow-sm bg-background/50 backdrop-blur">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex gap-1">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                                        <CheckCircle className="w-3 h-3" /> Verified
                                    </div>
                                </div>
                                <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <div>
                                        <p className="font-semibold text-sm">{review.user}</p>
                                        <p className="text-xs text-muted-foreground">{review.location}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{review.date}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
