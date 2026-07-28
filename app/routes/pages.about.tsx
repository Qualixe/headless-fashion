import type {Route} from './+types/pages.about';
import {useLoaderData} from 'react-router';
import { AboutTemplate } from '~/components/AboutTemplate';

export const meta: Route.MetaFunction = () => {
  return [{title: 'About Us'}];
};

export async function loader({context}: Route.LoaderArgs) {
  const {metaobjects} = await context.storefront.query(ABOUT_METAOBJECT_QUERY);
  const aboutContent = metaobjects.nodes[0] ?? null;

  return {aboutContent};
}

export default function AboutPage() {
  const {aboutContent} = useLoaderData<typeof loader>();

  if (!aboutContent) {
    return (
      <div className="px-6 py-16 text-center text-gray-500">
        About page content not found. Please add an entry in Shopify Admin.
      </div>
    );
  }

  return <AboutTemplate content={aboutContent} />;
}

const ABOUT_METAOBJECT_QUERY = `#graphql
  query AboutPageContent($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    metaobjects(type: "about_page", first: 1) {
      nodes {
        id
        fields {
          key
          value
          reference {
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
` as const;