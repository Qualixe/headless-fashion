import * as React from 'react';
import {Pagination} from '@shopify/hydrogen';

/**
 * <PaginatedResourceSection> encapsulates the previous and next pagination behaviors throughout your application.
 */
export function PaginatedResourceSection<NodesType>({
  connection,
  children,
  ariaLabel,
  resourcesClassName,
}: {
  connection: React.ComponentProps<typeof Pagination<NodesType>>['connection'];
  children: React.FunctionComponent<{node: NodesType; index: number}>;
  ariaLabel?: string;
  resourcesClassName?: string;
}) {
  return (
          <Pagination connection={connection}>
            {({nodes, isLoading, PreviousLink, NextLink}) => {
              const resourcesMarkup = nodes.map((node, index) =>
                children({node, index}),
              );

              return (
        <div>
          {resourcesClassName ? (
            <div
              aria-label={ariaLabel}
              className={resourcesClassName}
              role={ariaLabel ? 'region' : undefined}
            >
              {resourcesMarkup}
            </div>
          ) : (
            resourcesMarkup
          )}
          <div className="flex justify-center mt-8">
            <NextLink className="border border-black px-8 py-3 text-sm uppercase tracking-wide !text-black hover:bg-black hover:!text-white transition-colors">
              {isLoading ? 'Loading...' : (
                <span>
                  Load more <span aria-hidden="true">↓</span>
                </span>
              )}
            </NextLink>
          </div>
        </div>
      );
      }}
    </Pagination>
  );
}
