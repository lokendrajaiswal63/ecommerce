import { db } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrendingDealsRow } from '@/components/home/TrendingDealsRow';
import { VerifiedReviews } from '@/components/home/VerifiedReviews';
import { CategoryLinks } from '@/components/home/CategoryLinks';
import { ProductCard } from '@/components/shared/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function Home(props: { searchParams?: Promise<{ category?: string }> }) {
  const searchParams = await props.searchParams;
  const categoryFilter = searchParams?.category;

  const filteredProducts = db.getProducts({
    category: categoryFilter,
    limit: categoryFilter ? undefined : 8
  });

  return (
    <div className="bg-background min-h-screen">
      {!categoryFilter && (
        <>
          <Hero />
          <TrendingDealsRow />
        </>
      )}

      {!categoryFilter && <CategoryLinks />}

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">
            {categoryFilter ? `Category: ${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)}` : 'Trending Verified Deals'}
          </h2>
          <Button variant="link" asChild>
            <Link href="/search">View All →</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {!categoryFilter && <VerifiedReviews />}
    </div>
  );
}
