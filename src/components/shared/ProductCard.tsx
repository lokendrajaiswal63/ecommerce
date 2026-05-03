import Image from 'next/image';
import Link from 'next/link';
import { Star, ShieldCheck, Truck } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
    product: any;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300 border-primary/10 flex flex-col h-full">
            <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted cursor-pointer" prefetch={false}>
                <Image
                    src={product.image || '/placeholder.png'}
                    alt={product.title}
                    fill
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {product.trustScore > 90 && (
                    <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="flex items-center gap-1 bg-white/90 backdrop-blur text-primary border-primary/20 shadow-sm">
                            <ShieldCheck className="w-3 h-3 fill-primary text-primary" />
                            <span className="text-[10px] font-bold">Trusted Choice</span>
                        </Badge>
                    </div>
                )}
            </Link>
            <CardContent className="p-4 flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <Link href={`/product/${product.id}`} className="hover:underline">
                        <h3 className="font-semibold text-sm line-clamp-2 leading-tight min-h-[2.5em]">{product.title}</h3>
                    </Link>
                </div>

                <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviewsCount})</span>
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-lg font-bold">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice > product.price && (
                        <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Truck className="w-3 h-3" />
                    <span>Get it by {product.deliveryETA}</span>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 mt-auto">
                <Button className="w-full" asChild>
                    <Link href={`/product/${product.id}`} prefetch={false}>View Details</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
