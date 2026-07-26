import {Suspense} from 'react';
import {Await, Link} from 'react-router';
import {Money} from '@shopify/hydrogen';

type RecommendedProduct = {
  id: string;
  title: string;
  handle: string;
  priceRange: {
    minVariantPrice: {amount: string; currencyCode: string};
  };
  compareAtPriceRange: {
    minVariantPrice: {amount: string; currencyCode: string};
  };
  featuredImage: {
    url: string;
    altText: string | null;
  } | null;
};

export function RelatedProducts({
  products,
}: {
  products: Promise<{productRecommendations: RecommendedProduct[]} | null>;
}) {
  return (
    <section className="mt-16 pt-12 border-t border-gray-200">
      <div className='container m-auto px-2'>
        <h2 className="text-xl font-semibold uppercase tracking-wide mb-6">
          You May Also Like
        </h2>
        <Suspense fallback={<div className="text-sm text-gray-500">Loading...</div>}>
          <Await resolve={products}>
            {(response) => {
              console.log('Recommended products response:', JSON.stringify(response, null, 2));

              const items = response?.productRecommendations ?? [];
              if (items.length === 0) return null;

              return (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                  {items.slice(0, 4).map((product) => (
                    <RelatedProductCard key={product.id} product={product} />
                  ))}
                </div>
              );
            }}
          </Await>
        </Suspense>
      </div>
    </section>
  );
}

function RelatedProductCard({product}: {product: RecommendedProduct}) {
  const price = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice;
  const hasDiscount =
    compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  return (
    <Link to={`/products/${product.handle}`} className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
        {product.featuredImage && (
          <img
            src={product.featuredImage.url}
            alt={product.featuredImage.altText || product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
      <h3 className="text-sm text-gray-800">{product.title}</h3>
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium">
          <Money data={price} />
        </p>
        {hasDiscount && (
          <p className="text-sm text-gray-400 line-through">
            <Money data={compareAtPrice} />
          </p>
        )}
      </div>
    </Link>
  );
}