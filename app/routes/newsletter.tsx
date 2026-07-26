import type {Route} from './+types/newsletter';

export async function action({request, context}: Route.ActionArgs) {
  const formData = await request.formData();
  const email = formData.get('email');

  if (!email || typeof email !== 'string') {
    return {error: 'Please enter a valid email address.'};
  }

  const adminToken = context.env.PRIVATE_ADMIN_API_TOKEN as string;
  const storeDomain = context.env.PUBLIC_STORE_DOMAIN_ADMIN as string;

  console.log('=== DEBUG START ===');
  console.log('Admin Token exists:', Boolean(adminToken));
  console.log('Admin Token length:', adminToken?.length);
  console.log('Store Domain:', storeDomain);
  console.log('Full URL:', `https://${storeDomain}/admin/api/2026-07/graphql.json`);
  console.log('=== DEBUG END ===');

  try {
    const response = await fetch(
      `https://${storeDomain}/admin/api/2026-07/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': adminToken,
        },
        body: JSON.stringify({
          query: `
            mutation customerCreate($input: CustomerInput!) {
              customerCreate(input: $input) {
                customer {
                  id
                  email
                }
                userErrors {
                  field
                  message
                }
              }
            }
          `,
          variables: {
            input: {
              email,
              emailMarketingConsent: {
                marketingState: 'SUBSCRIBED',
                marketingOptInLevel: 'SINGLE_OPT_IN',
              },
            },
          },
        }),
      },
    );


    const result = (await response.json()) as any;

    if (result.data?.customerCreate?.userErrors?.length > 0) {
      const errorMessage = result.data.customerCreate.userErrors[0].message;
      return {error: errorMessage};
    }

    return {success: true};
  } catch (error) {
    return {error: 'Something went wrong. Please try again.'};
  }
}
