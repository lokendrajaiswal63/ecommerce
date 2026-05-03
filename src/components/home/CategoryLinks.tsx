import Link from 'next/link';
import { Shirt, Smartphone, Apple, Armchair, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const CATEGORY_ITEMS = [
    { id: 'electronics', name: 'Electronics', color: 'bg-blue-100 text-blue-600', icon: Smartphone },
    { id: 'fashion', name: 'Fashion', color: 'bg-pink-100 text-pink-600', icon: Shirt },
    { id: 'groceries', name: 'Groceries', color: 'bg-green-100 text-green-600', icon: Apple },
    { id: 'lifestyle', name: 'Lifestyle', color: 'bg-purple-100 text-purple-600', icon: Armchair },
];

export function CategoryLinks() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {CATEGORY_ITEMS.map((item) => (
                        <Link key={item.id} href={`/?category=${item.id}`}>
                            <Card className="hover:border-primary transition-colors cursor-pointer h-full">
                                <CardContent className="flex flex-col items-center justify-center p-6 gap-4 text-center">
                                    <div className={`p-4 rounded-full ${item.color}`}>
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <div className="font-semibold">{item.name}</div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
