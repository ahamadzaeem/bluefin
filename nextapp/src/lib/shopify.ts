/**
 * Shopify Storefront API GraphQL Client for BlueFin
 */

const SHOPIFY_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || 'wre2hf-0c.myshopify.com';
const STOREFRONT_ACCESS_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || 'cdc14259eb1d7b28656d06f9aa66d029';
const API_VERSION = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || '2024-04';

export async function shopifyFetch<T>({
  query,
  variables = {}
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T | null> {
  if (!SHOPIFY_DOMAIN || !STOREFRONT_ACCESS_TOKEN) {
    console.warn('[Shopify] Storefront API credentials missing in environment variables.');
    return null;
  }

  const endpoint = `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
      cache: 'no-store'
    });

    const json = await res.json();
    if (json.errors) {
      console.error('[Shopify GraphQL Error]:', json.errors);
      throw new Error(json.errors[0]?.message || 'Shopify GraphQL Error');
    }

    return json.data as T;
  } catch (error) {
    console.error('[Shopify Fetch Failed]:', error);
    return null;
  }
}

// ----------------------------------------------------
// GraphQL Queries & Mutations
// ----------------------------------------------------

export const CREATE_CART_MUTATION = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                  product {
                    title
                    featuredImage {
                      url
                    }
                  }
                }
              }
            }
          }
        }
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const ADD_TO_CART_MUTATION = /* GraphQL */ `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const GET_PRODUCT_BY_HANDLE_QUERY = /* GraphQL */ `
  query GetProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      featuredImage {
        url
        altText
      }
      images(first: 20) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

/**
 * Fetches single product details by handle with all media images
 */
export async function getShopifyProductByHandle(handle: string) {
  const data = await shopifyFetch<{
    product: {
      id: string;
      title: string;
      handle: string;
      description: string;
      descriptionHtml: string;
      featuredImage?: { url: string; altText?: string } | null;
      images?: { edges: { node: { url: string; altText?: string } }[] };
      variants?: {
        edges: {
          node: {
            id: string;
            title: string;
            availableForSale: boolean;
            price: { amount: string; currencyCode: string };
            compareAtPrice?: { amount: string; currencyCode: string } | null;
          };
        }[];
      };
    } | null;
  }>({
    query: GET_PRODUCT_BY_HANDLE_QUERY,
    variables: { handle }
  });

  const p = data?.product;
  if (!p) return null;

  const images = (p.images?.edges || []).map(e => e.node.url).filter(Boolean);
  const variant = p.variants?.edges?.[0]?.node;

  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    description: p.description,
    descriptionHtml: p.descriptionHtml,
    images: images.length > 0 ? images : (p.featuredImage?.url ? [p.featuredImage.url] : []),
    variantId: variant?.id,
    availableForSale: variant?.availableForSale ?? true,
    price: variant?.price ? parseFloat(variant.price.amount) : undefined,
    compareAtPrice: variant?.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : undefined
  };
}

export const GET_PRODUCTS_QUERY = /* GraphQL */ `
  query GetProducts($first: Int = 10) {
    products(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          descriptionHtml
          featuredImage {
            url
            altText
          }
          variants(first: 5) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                  currencyCode
                }
                compareAtPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
          images(first: 10) {
            edges {
              node {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * Fetches all products with images, prices, and variant IDs from Shopify
 */
export async function getShopifyProducts() {
  const data = await shopifyFetch<{
    products: {
      edges: {
        node: {
          id: string;
          title: string;
          handle: string;
          description?: string;
          descriptionHtml?: string;
          featuredImage?: { url: string; altText?: string } | null;
          images?: { edges: { node: { url: string; altText?: string } }[] };
          variants?: {
            edges: {
              node: {
                id: string;
                title: string;
                availableForSale: boolean;
                price: { amount: string; currencyCode: string };
                compareAtPrice?: { amount: string; currencyCode: string } | null;
              };
            }[];
          };
        };
      }[];
    };
  }>({
    query: GET_PRODUCTS_QUERY,
    variables: { first: 10 }
  });

  return (
    data?.products?.edges.map(e => {
      const p = e.node;
      const allImages = (p.images?.edges || []).map(img => img.node.url).filter(Boolean);
      const imageUrl =
        p.featuredImage?.url ||
        allImages[0] ||
        null;
      const variant = p.variants?.edges?.[0]?.node;

      return {
        id: p.id,
        title: p.title,
        handle: p.handle,
        description: p.description || '',
        descriptionHtml: p.descriptionHtml || '',
        imageUrl,
        images: allImages.length > 0 ? allImages : (imageUrl ? [imageUrl] : []),
        variantId: variant?.id,
        availableForSale: variant?.availableForSale ?? true,
        price: variant?.price ? parseFloat(variant.price.amount) : undefined,
        compareAtPrice: variant?.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : undefined
      };
    }) || []
  );
}

/**
 * Creates a checkout cart on Shopify and returns the hosted checkout URL
 */
export async function createShopifyCheckout(lines: { merchandiseId: string; quantity: number }[]) {
  const data = await shopifyFetch<{
    cartCreate: {
      cart: { id: string; checkoutUrl: string };
      userErrors: { field: string; message: string }[];
    };
  }>({
    query: CREATE_CART_MUTATION,
    variables: { lines }
  });

  return data?.cartCreate?.cart || null;
}


