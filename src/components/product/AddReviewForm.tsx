'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface AddReviewFormProps {
    productId: string;
    onReviewAdded: (review: any) => void;
}

export function AddReviewForm({ productId, onReviewAdded }: AddReviewFormProps) {
    // const { toast } = useToast(); -> Using sonner direct import
    const [name, setName] = useState('');
    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState('');
    const [comment, setComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hoverRating, setHoverRating] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim() || !title.trim() || !comment.trim()) {
            toast.error("Validation Error", {
                description: "Please fill in all fields.",
            });
            return;
        }

        setIsSubmitting(true);

        // Simulate network delay
        setTimeout(() => {
            const newReview = {
                id: `usr-${Date.now()}`,
                productId,
                name: name.trim(),
                rating,
                title: title.trim(),
                comment: comment.trim(),
                date: new Date().toISOString(),
                verified: true // Self-added reviews marked verified for demo or false? user says "Verified Purchase badge for most reviews". Let's assume user verified.
            };

            onReviewAdded(newReview);

            // Reset form
            setName('');
            setRating(5);
            setTitle('');
            setComment('');
            setIsSubmitting(false);

            toast.success("Review Submitted!", {
                description: "Your review has been added successfully.",
            });
        }, 800);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 border rounded-lg p-6 bg-card/30">
            <h3 className="text-lg font-semibold mb-4">Write a Review</h3>

            <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            className="focus:outline-none transition-transform hover:scale-110"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                        >
                            <Star
                                className={cn(
                                    "h-6 w-6 transition-colors",
                                    (hoverRating || rating) >= star ? "fill-yellow-400 text-yellow-400" : "fill-transparent text-muted-foreground/40"
                                )}
                            />
                        </button>
                    ))}
                    <span className="ml-2 text-sm font-medium text-muted-foreground">
                        {hoverRating || rating} out of 5
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Your Name"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="title">Review Title</Label>
                    <Input
                        id="title"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Summary of your experience (e.g., Best purchase!)"
                        required
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="comment">Comment</Label>
                <Textarea
                    id="comment"
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Tell us more about what you liked or disliked..."
                    rows={4}
                    required
                />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
        </form>
    );
}
