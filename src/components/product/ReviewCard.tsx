import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Review } from '@/lib/reviews/generateReviews';

interface ReviewCardProps {
    review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
    const formattedDate = new Date(review.date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <Card className="border-0 shadow-sm bg-card/40 hover:bg-card/60 transition-colors mb-4">
            <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                        <Avatar className="h-10 w-10 border">
                            <AvatarFallback className="bg-primary/5 text-primary font-medium">
                                {review.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </AvatarFallback>
                        </Avatar>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold text-sm">{review.name}</span>
                                {review.verified && (
                                    <Badge variant="secondary" className="text-[10px] h-5 px-1.5 gap-0.5 text-green-700 bg-green-50 border-green-200">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Verified Purchase
                                    </Badge>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="flex items-center bg-green-600 text-white text-xs px-1.5 py-0.5 rounded gap-1 w-fit">
                                    <span className="font-bold">{review.rating}</span>
                                    <Star className="h-3 w-3 fill-current" />
                                </div>
                                <span className="text-sm font-medium">{review.title}</span>
                            </div>
                        </div>
                    </div>

                    <span className="text-xs text-muted-foreground whitespace-nowrap hidden sm:block">
                        {formattedDate}
                    </span>
                </div>

                <div className="mt-3 ml-14">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        {review.comment}
                    </p>
                    <span className="text-xs text-muted-foreground mt-2 block sm:hidden">
                        {formattedDate}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
