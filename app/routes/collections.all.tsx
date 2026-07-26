import {useLoaderData, Link} from 'react-router';
import type {Route} from './+types/collections.all';
import {getPaginationVariables, Analytics, Money} from '@shopify/hydrogen';

import {SortDropdown} from '~/components/SortDropdown';
import {CollectionProductCard as ProductCard} from '~/components/CollectionProductCard';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';

export const meta: Route.MetaFunction = () => {
  return [{title: `All Products`}];
};

export async function loader(args: Route.LoaderArgs) {
  const criticalData = await loadCriticalData(args);
  return {...criticalData};
}

async function loadCriticalData({context, request}: Route.LoaderArgs) {
  const {storefront} = context;
  const url = new URL(request.url);

  const paginationVariables = getPaginationVariables(request, {
    pageBy: 12,
  });

  const sortKeyParam = url.searchParams.get('sort') || 'BEST_SELLING';

  const {products} = await storefront.query(CATALOG_QUERY, {
    variables: {
      sortKey: sortKeyParam as any,
      ...paginationVariables,
    },
  });

  return {products};
}

export default function Collection() {
  const {products} = useLoaderData<typeof loader>();

  return (
    <div className="md:px-6 py-12">
      <h1 className="text-3xl !mt-0 font-semibold mb-2">All Products</h1>

      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
        <p className="text-sm text-gray-600">{products.nodes.length} Products</p>
        <SortDropdown />
      </div>

      {products.nodes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-medium text-gray-800 mb-2">No products found</p>
          <p className="text-sm text-gray-500">There are currently no products available.</p>
        </div>
      ) : (
        <PaginatedResourceSection
          connection={products}
          resourcesClassName="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4"
        >
          {({node: product}) => <ProductCard key={product.id} product={product} />}
        </PaginatedResourceSection>
      )}

      <Analytics.CollectionView
        data={{
          collection: {id: 'all-products', handle: 'all'},
        }}
      />
    </div>
  );
}

const CATALOG_QUERY = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment CatalogProduct on Product {
    id
    handle
    title
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
    }
  }
  query Catalog(
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $sortKey: ProductSortKeys
  ) @inContext(country: $country, language: $language) {
    products(
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor,
      sortKey: $sortKey
    ) {
      nodes {
        ...CatalogProduct
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
` as const;