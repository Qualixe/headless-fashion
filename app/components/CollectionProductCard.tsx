import {Link} from 'react-router';
import {Money} from '@shopify/hydrogen';

export function CollectionProductCard({product}: {product: any}) {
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