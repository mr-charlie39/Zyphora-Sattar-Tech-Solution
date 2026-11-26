import { HashnodePost } from '@/types';

export const fallbackPosts: HashnodePost[] = [
  {
    title: 'Website Optimization Services: Essential Tips to Turn Visitors into Loyal Customers',
    subtitle: 'Discover how Core Web Vitals, speed optimization, and responsive UX directly impact your conversion rates.',
    url: 'https://zyphorasattarblogs.hashnode.dev/website-optimization-services',
    publishedAt: '2025-03-15T10:00:00.000Z',
    readTimeInMinutes: 5,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1115&q=80',
    },
  },
  {
    title: 'Why Next.js App Router Is Revolutionizing Modern Enterprise Web Applications',
    subtitle: 'Server Components, streaming SSR, and edge rendering: how Next.js powers lightning-fast user experiences.',
    url: 'https://zyphorasattarblogs.hashnode.dev/nextjs-app-router-enterprise',
    publishedAt: '2025-02-28T09:30:00.000Z',
    readTimeInMinutes: 7,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    },
  },
  {
    title: 'Cross-Platform Mobile App Development: Flutter vs React Native in 2025',
    subtitle: 'An architect’s objective comparison of rendering performance, developer velocity, and native hardware access.',
    url: 'https://zyphorasattarblogs.hashnode.dev/flutter-vs-react-native-2025',
    publishedAt: '2025-01-20T14:15:00.000Z',
    readTimeInMinutes: 6,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    },
  },
  {
    title: 'Technical SEO Checklist: How to Rank on Google Page 1 in Pakistan and Internationally',
    subtitle: 'Key on-page schema, canonical configurations, XML sitemaps, and link-building strategies that move the needle.',
    url: 'https://zyphorasattarblogs.hashnode.dev/technical-seo-checklist-pakistan',
    publishedAt: '2025-01-05T11:00:00.000Z',
    readTimeInMinutes: 8,
    coverImage: {
      url: '/SEO.jpg',
    },
  },
  {
    title: 'How Artificial Intelligence and Automation Are Reshaping Pakistani Software Houses',
    subtitle: 'From AI code completion to automated CI/CD pipelines, how modern agencies deliver twice the value.',
    url: 'https://zyphorasattarblogs.hashnode.dev/ai-automation-software-houses',
    publishedAt: '2024-12-18T16:00:00.000Z',
    readTimeInMinutes: 5,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    },
  },
  {
    title: 'Creating Scalable UI/UX Design Systems with Figma and Tailwind CSS',
    subtitle: 'Bridging the design-to-development handoff with reusable design tokens and accessible component libraries.',
    url: 'https://zyphorasattarblogs.hashnode.dev/scalable-design-systems-figma',
    publishedAt: '2024-11-25T13:45:00.000Z',
    readTimeInMinutes: 6,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    },
  },
];

export async function fetchHashnodePosts(): Promise<HashnodePost[]> {
  const query = `
    query GetUserArticles($host: String!) {
      publication(host: $host) {
        title
        posts(first: 18) {
          edges {
            node {
              title
              subtitle
              url
              publishedAt
              readTimeInMinutes
              coverImage {
                url
              }
            }
          }
        }
      }
    }
  `;

  const host = process.env.NEXT_PUBLIC_HASHNODE_HOST || 'zyphorasattarblogs.hashnode.dev';

  try {
    const res = await fetch('https://gql.hashnode.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { host },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return fallbackPosts;
    }

    const data = await res.json();
    const edges = data?.data?.publication?.posts?.edges;
    if (edges && Array.isArray(edges) && edges.length > 0) {
      return edges.map((edge: any) => edge.node);
    }
    return fallbackPosts;
  } catch {
    return fallbackPosts;
  }
}
