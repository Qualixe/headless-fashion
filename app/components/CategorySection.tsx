
import {Link} from 'react-router';
import {Money} from '@shopify/hydrogen';


type CategoryProduct = {
  id: string;
  title: string;
  handle: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  compareAtPriceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  featuredImage: {
    url: string;
    altText: string | null;
  } | null;
};

function calculateDiscount(price: string, compareAtPrice: string) {
  const priceNum = parseFloat(price);
  const compareNum = parseFloat(compareAtPrice);
  if (compareNum <= priceNum) return null;
  return Math.round(((compareNum - priceNum) / compareNum) * 100);
}

export function CategorySection({
  title,
    collection,
  }: {
    title: string;
    collection: {products: {nodes: CategoryProduct[]}} | null;
  }) {
  if (!collection || collection.products.nodes.length === 0) return null;

  return (
    <section className="px-6 py-12">
      <div className='container m-auto px-2'>
        <h2 className="text-2xl font-semibold mb-6 text-center uppercase tracking-wide">
          {title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {collection.products.nodes.map((product) => {

            const price = product.priceRange.minVariantPrice;
            const compareAtPrice = product.compareAtPriceRange.minVariantPrice;
            const discount = calculateDiscount(price.amount, compareAtPrice.amount);

            return (
            <Link key={product.id} to={`/products/${product.handle}`} className="group">
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-100 mb-3">
                {product.featuredImage && (
                  <img
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {discount && (
                  <span className="absolute top-2 left-2 bg-black text-white text-xs font-medium px-2 py-1 rounded">
                    Save {discount}%
                  </span>
                )}
              </div>
              <h3 className="text-sm text-gray-800">{product.title}</h3>
              <div className='flex gap-1'>
                {discount && (
                  <p className="text-sm text-gray-400 line-through">
                    <Money data={compareAtPrice} />
                  </p>
                )}
                <p className="text-sm font-medium">
                  <Money data={product.priceRange.minVariantPrice}/>
                </p>
              </div>
              
            </Link>
            )
        })}
        </div>
      </div>
      
    </section>
  );
}


export const CATEGORY_PRODUCTS_QUERY = `#graphql
  fragment CategoryProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
  }
  query CategoryProducts($handle: String!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      title
      products(first: 8) {
        nodes {
          ...CategoryProduct
        }
      }
    }
  }
` as const;