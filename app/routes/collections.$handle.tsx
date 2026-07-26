import {redirect, useLoaderData, useSearchParams, Link} from 'react-router';
import type {Route} from './+types/collections.$handle';
import {getPaginationVariables, Analytics, Money} from '@shopify/hydrogen';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';

import {CollectionFilters} from '~/components/CollectionFilters';
import {SortDropdown} from '~/components/SortDropdown';
import {CollectionProductCard as ProductCard} from '~/components/CollectionProductCard';

import {useState} from 'react';
import {SlidersHorizontal, X} from 'lucide-react';

import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';

export const meta: Route.MetaFunction = ({data}) => {
  return [{title: `${data?.collection.title ?? ''} Collection`}];
};

export async function loader(args: Route.LoaderArgs) {
  const criticalData = await loadCriticalData(args);
  return {...criticalData};
}

async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;
  const url = new URL(request.url);
  if (!handle) {
    throw redirect('/collections');
  }

  const paginationVariables = getPaginationVariables(request, {
    pageBy: 12,
  });

  const filters: any[] = [];

  const minPrice = url.searchParams.get('minPrice');
  const maxPrice = url.searchParams.get('maxPrice');
  if (minPrice || maxPrice) {
    filters.push({
      price: {
        min: minPrice ? parseFloat(minPrice) : undefined,
        max: maxPrice ? parseFloat(maxPrice) : undefined,
      },
    });
  }

  const sizes = url.searchParams.getAll('size');
  sizes.forEach((size) => {
    filters.push({variantOption: {name: 'Size', value: size}});
  });

  const colors = url.searchParams.getAll('color');
  colors.forEach((color) => {
    filters.push({variantOption: {name: 'Color', value: color}});
  });

  const sortKeyParam = url.searchParams.get('sort') || 'BEST_SELLING';

  const {collection} = await storefront.query(COLLECTION_QUERY, {
    variables: {
      handle,
      filters,
      sortKey: sortKeyParam as any,
      ...paginationVariables,
    },
  });

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {status: 404});
  }

  redirectIfHandleIsLocalized(request, {handle, data: collection});

  return {collection};
}

export default function Collection() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const {collection} = useLoaderData<typeof loader>();
  const [hasInteracted, setHasInteracted] = useState(false);

  const openFilters = () => {
    setHasInteracted(true);
    setShowMobileFilters(true);
  };

  const closeFilters = () => {
    setShowMobileFilters(false);
  };

  return (
    
    <section className="md:px-6 py-12">
        <div className='container m-auto px-2'>
            <h1 className="text-3xl !mt-0 font-semibold mb-2">{collection.title}</h1>
            <p className="text-gray-600 mb-6">{collection.description}</p>

            {/* Top row: All Products (left) + Sort (right) */}
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                <div className="w-full flex justify-between items-center gap-3">
                <button
                    onClick={openFilters}
                    aria-label="Open filters"
                    className="md:hidden border border-black px-4 py-2 text-sm uppercase tracking-wide"
                >
                    <SlidersHorizontal size={20} strokeWidth={1.5} />
                </button>
                <p className="text-sm text-gray-600">
                    {collection.products.nodes.length} Products
                </p>
                <SortDropdown />
                </div>
            </div>

            {/* Bottom row: Filter sidebar + Product grid */}
            {collection.products.nodes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p className="text-lg font-medium text-gray-800 mb-2">
                    No products found
                    </p>
                    <p className="text-sm text-gray-500">
                    There are currently no products in this collection.
                    </p>
                </div>
                ) : (
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="hidden md:block md:w-64 flex-shrink-0">
                    <CollectionFilters filters={collection.products.filters} />
                    </div>

                    <div
                    className={`fixed inset-0 z-50 md:hidden ${hasInteracted ? 'transition-opacity duration-300' : ''} ${
                        showMobileFilters ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                    >
                    <div className="absolute inset-0 bg-black/50" onClick={closeFilters} />
                    <div
                        className={`absolute right-0 top-0 h-full w-80 max-w-full bg-white p-6 overflow-y-auto ${hasInteracted ? 'transition-transform duration-300 ease-in-out' : ''} ${
                        showMobileFilters ? 'translate-x-0' : 'translate-x-full'
                        }`}
                    >
                        <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold">Filters</h2>
                        <button onClick={closeFilters} aria-label="Close">
                            <X size={24} strokeWidth={1.5} />
                        </button>
                        </div>
                        <CollectionFilters filters={collection.products.filters} />
                    </div>
                    </div>

                    <div className="flex-1">
                    <PaginatedResourceSection
                        connection={collection.products}
                        resourcesClassName="grid grid-cols-2 md:grid-cols-3 gap-4"
                    >
                        {({node: product}) => <ProductCard key={product.id} product={product} />}
                    </PaginatedResourceSection>
                    </div>
                </div>
                )}

            <Analytics.CollectionView
                data={{
                collection: {id: collection.id, handle: collection.handle},
                }}
            />
        </div>
    </section>
  );
}


const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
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
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
    }
  }
` as const;

const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $filters: [ProductFilter!]
    $sortKey: ProductCollectionSortKeys
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor,
        filters: $filters,
        sortKey: $sortKey
      ) {
        nodes {
          ...ProductItem
        }
        filters {
          id
          label
          type
          values {
            id
            label
            count
            input
          }
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
` as const;
