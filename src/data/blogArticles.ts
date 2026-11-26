import { BlogPost } from '@/types';

export const realBlogPosts: BlogPost[] = [
  {
    slug: 'nextjs-14-app-router-enterprise-architecture',
    title: 'Enterprise Next.js 14 App Router: Server Components, Streaming SSR & Production Architecture',
    subtitle: 'A practical deep-dive into structuring large-scale web applications with React Server Components, streaming suspense boundaries, and resilient caching strategies.',
    category: 'web',
    categoryLabel: 'Web Engineering',
    author: {
      name: 'Muhammad Ali',
      role: 'Senior Full Stack Engineer',
      avatar: '/Muhammad_Ali.jpg',
    },
    publishedAt: '2025-03-15T09:00:00.000Z',
    readTimeInMinutes: 8,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Next.js and React Server Components Architecture',
    },
    tags: ['Next.js 14', 'React', 'TypeScript', 'SSR', 'Performance'],
    excerpt: 'Learn how Zyphora Sattar engineers high-throughput enterprise platforms using Next.js 14 App Router, cutting client bundle sizes by 60% and achieving sub-second initial paint times.',
    content: {
      introduction: 'Over the past two years, the frontend landscape has experienced its most significant paradigm shift since the introduction of React hooks. Next.js App Router transitions the default rendering execution from client browsers directly into optimized edge and server runtimes. At Zyphora Sattar Tech Solutions, our engineering team migrated dozens of client applications to this model, uncovering architectural patterns that yield dramatic performance gains.',
      sections: [
        {
          heading: '1. Decoupling Server and Client Boundaries',
          paragraphs: [
            'The single most impactful concept in Next.js 14 is understanding that by default, every component inside the app directory is a React Server Component (RSC). They run strictly on the Node.js or edge runtime and ship zero JavaScript bundle to the browser.',
            'Reserve the "use client" directive strictly for interactive islands: stateful form inputs, drag-and-drop interfaces, modals, and event listeners. Pushing client boundaries down to the leaves of your component tree keeps your hydration footprint minimal.',
          ],
          codeSnippet: {
            language: 'tsx',
            code: `// Good: Server Component fetches data without shipping bundle
export default async function ProductCatalog() {
  const products = await db.query('SELECT * FROM products LIMIT 50');
  
  return (
    <div className="grid grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product}>
          {/* Interactive button isolated to client leaf */}
          <AddToCartButton productId={product.id} />
        </ProductCard>
      ))}
    </div>
  );
}`,
          },
          keyTakeaway: 'Default to Server Components everywhere. Only declare "use client" at the lowest possible leaf nodes that require browser APIs or state.',
        },
        {
          heading: '2. Streaming SSR with Suspense Boundaries',
          paragraphs: [
            'In legacy SPA or monolithic SSR architectures, slow database queries or external third-party APIs block the entire HTML response from reaching the client. Next.js 14 streaming solves this by leveraging HTTP chunked transfer encoding.',
            'By wrapping asynchronous server components inside React Suspense boundaries, the initial layout shell, navigation bar, and cached elements render immediately, while data-heavy sections stream into the viewport as soon as their promises resolve.',
          ],
          codeSnippet: {
            language: 'tsx',
            code: `<section className="dashboard-grid">
  <Suspense fallback={<MetricsSkeleton />}>
    <RealtimeMetricsFeed />
  </Suspense>

  <Suspense fallback={<TableSkeleton />}>
    <RecentTransactionsTable />
  </Suspense>
</section>`,
          },
          keyTakeaway: 'Streaming eliminates TTFB bottlenecks. Users see meaningful interactive UI instantly while heavier async operations load progressively.',
        },
        {
          heading: '3. Data Fetching and Granular Revalidation',
          paragraphs: [
            'Next.js extends the native fetch API with sophisticated caching layers. Rather than choosing between static site generation (SSG) or server-side rendering (SSR) at the whole-page level, you configure caching on an individual request basis.',
            'Using tags (revalidateTag) allows on-demand cache invalidation via webhooks, ensuring that when an e-commerce inventory or CMS article updates, only that specific slice of cached HTML updates without rebuilding the entire application.',
          ],
          codeSnippet: {
            language: 'typescript',
            code: `// Fetch with fine-grained cache tag
const res = await fetch('https://api.zyphorasattar.com/inventory', {
  next: { tags: ['inventory'], revalidate: 3600 }
});

// Triggered via webhook when stock changes
export async function POST() {
  revalidateTag('inventory');
  return NextResponse.json({ revalidated: true });
}`,
          },
        },
      ],
      conclusion: 'Adopting the Next.js App Router for enterprise software delivers measurable business outcomes: lower hosting latency, improved SEO rankings from server-rendered metadata, and superior conversion rates. When combined with rigorous TypeScript typings, it sets the gold standard for contemporary web engineering.',
    },
  },
  {
    slug: 'cross-platform-mobile-development-flutter-android',
    title: 'Cross-Platform Mobile Engineering: Flutter vs Native Android Architecture in 2025',
    subtitle: 'An objective architectural comparison of performance profiling, memory overhead, native device bridge communication, and maintainability across mobile ecosystems.',
    category: 'mobile',
    categoryLabel: 'Mobile Apps',
    author: {
      name: 'Muhummad Taha',
      role: 'Software Engineer | Android & Flutter Developer',
      avatar: '/Muhammad_Taha.jpg',
    },
    publishedAt: '2025-02-24T11:30:00.000Z',
    readTimeInMinutes: 7,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Mobile App Engineering with Flutter and Kotlin',
    },
    tags: ['Flutter', 'Android', 'Kotlin', 'MVVM', 'Dart'],
    excerpt: 'Explore in-depth performance benchmarks, hardware communication, and state management patterns to decide when to build with Flutter and when native Kotlin is indispensable.',
    content: {
      introduction: 'Mobile development teams frequently debate between single-codebase cross-platform frameworks and platform-native Kotlin/Java development. At Zyphora Sattar Tech Solutions, we build enterprise mobile solutions using both paradigms. Understanding the real-world trade-offs in rendering engines, CPU overhead, and native module bridging is essential before writing a single line of production code.',
      sections: [
        {
          heading: '1. Rendering Engines: Impeller vs Android View Hierarchy',
          paragraphs: [
            'Flutter avoids native platform UI widgets entirely. Instead, it compiles to machine code and paints every pixel onto a Skia or Impeller graphics canvas. This delivers 60 to 120 FPS animations identical across both iOS and Android.',
            'Native Android (Kotlin with Jetpack Compose) leverages the operating system’s native rendering pipeline directly, which provides immediate access to OEM-specific system enhancements, deep memory optimizations, and minimal battery consumption.',
          ],
          keyTakeaway: 'Flutter excels at branded, highly customized graphical interfaces that must look and behave identical on both platforms. Native Android shines for OS-integrated background tasks and hardware sensor processing.',
        },
        {
          heading: '2. Clean Architecture and State Management in Flutter',
          paragraphs: [
            'For commercial Flutter apps, separating business logic from UI representation prevents memory leaks and spaghetti code. We enforce Bloc (Business Logic Component) or Riverpod combined with immutable state.',
            'Below is the architecture flow: UI triggers Events -> Bloc maps Events to States via UseCases -> Repositories interact with Local Room/SQLite or Remote Firebase/REST APIs.',
          ],
          codeSnippet: {
            language: 'dart',
            code: `// Immutable State Pattern in Flutter
@immutable
abstract class AuthState {}

class AuthInitial extends AuthState {}
class AuthLoading extends AuthState {}
class Authenticated extends AuthState {
  final UserProfile user;
  Authenticated(this.user);
}
class AuthFailure extends AuthState {
  final String errorMessage;
  AuthFailure(this.errorMessage);
}`,
          },
        },
        {
          heading: '3. Native Bridges & Deep Hardware Access',
          paragraphs: [
            'When an application requires continuous Bluetooth Low Energy (BLE) scanning, hardware camera sensor calibration, or low-latency audio processing, Native Android using Kotlin Coroutines and Android NDK remains the benchmark.',
            'However, Flutter’s Platform Channels make calling native Java/Kotlin code seamless when needed, offering a hybrid approach where 90% of the UI is cross-platform while hardware-critical services run native.',
          ],
          codeSnippet: {
            language: 'kotlin',
            code: `// Native Kotlin MethodChannel Handler
MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "com.zyphora.sensors")
  .setMethodCallHandler { call, result ->
    if (call.method == "getLightSensorReading") {
      val lux = lightSensorManager.getCurrentLux()
      result.success(lux)
    } else {
      result.notImplemented()
    }
  }`,
          },
          keyTakeaway: 'You do not have to choose strictly between cross-platform and native: Flutter Platform Channels let you tap into native Android capabilities with zero friction.',
        },
      ],
      conclusion: 'For 85% of commercial business apps, FinTech portals, and e-commerce platforms, Flutter provides unmatched time-to-market and code maintainability. For deep hardware integrations, native Kotlin remains supreme. Our recommendation is driven by your project’s hardware dependencies and launch timeline.',
    },
  },
  {
    slug: 'technical-seo-google-rankings-guide',
    title: 'Technical SEO Blueprint: How to Rank Enterprise Websites on Google Page 1',
    subtitle: 'The comprehensive engineering guide to passing Core Web Vitals, structuring semantic JSON-LD schema, optimizing crawl budgets, and dominating competitive search rankings in 2025.',
    category: 'seo',
    categoryLabel: 'Technical SEO',
    author: {
      name: 'Bakhtawar',
      role: 'SEO & Growth Strategist',
      avatar: '/Bakhtawar.png',
    },
    publishedAt: '2025-01-28T14:00:00.000Z',
    readTimeInMinutes: 9,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Technical SEO Analytics and Ranking Dashboards',
    },
    tags: ['Technical SEO', 'Core Web Vitals', 'Schema Markup', 'Google Indexing', 'Search Console'],
    excerpt: 'Discover the exact technical audit and on-page optimization playbook used by Zyphora Sattar to grow organic client impressions by over 300% within 90 days.',
    content: {
      introduction: 'Modern search engine optimization is no longer just about keyword frequency or generic backlinks. With Google’s continuous algorithmic enhancements and AI Overviews, technical website architecture, crawl efficiency, structured data clarity, and user experience signals directly dictate organic visibility.',
      sections: [
        {
          heading: '1. Mastering Core Web Vitals: LCP, INP, and CLS',
          paragraphs: [
            'Largest Contentful Paint (LCP) measures perceived loading speed. To achieve green status (under 2.5s), prioritize hero images with fetchpriority="high", preload critical fonts, and eliminate render-blocking CSS stylesheets.',
            'Interaction to Next Paint (INP) replaced FID as an official ranking signal. It measures UI responsiveness. Heavy main-thread JavaScript execution blocks interaction: breaking up long tasks using requestIdleCallback and web workers ensures instant user input response.',
            'Cumulative Layout Shift (CLS) must remain under 0.1. Always declare explicit width and height dimensions on every image, video, and iframe to reserve layout space prior to rendering.',
          ],
          codeSnippet: {
            language: 'html',
            code: `<!-- Optimized Hero Asset for Sub-Second LCP -->
<link rel="preload" fetchpriority="high" as="image" href="/hero-cover.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://cdn.zyphorasattar.com">`,
          },
          keyTakeaway: 'Core Web Vitals are a direct ranking factor. Fast loading and zero layout shifts protect your organic search positions against competitors.',
        },
        {
          heading: '2. Deep Semantic JSON-LD Schema Architecture',
          paragraphs: [
            'Search engine crawlers rely on structured schema to interpret the context of your content and award rich snippet results (star ratings, event dates, pricing, FAQs).',
            'We implement multi-layered JSON-LD scripts covering Organization, LocalBusiness, BreadcrumbList, WebPage, and Service offers, directly referencing verified contact and geographic coordinates.',
          ],
          codeSnippet: {
            language: 'json',
            code: `{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Zyphora Cloud ERP",
  "operatingSystem": "Web, Android, iOS",
  "applicationCategory": "BusinessApplication",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "128"
  }
}`,
          },
        },
        {
          heading: '3. Canonical URLs, Crawl Budget & Index Hygiene',
          paragraphs: [
            'Duplicate content diluted across trailing slashes, HTTP vs HTTPS, and URL query filters confuses search engine indexing bots. Implement strict self-referencing canonical tags on every unique route.',
            'Maintain an automated XML sitemap generator in Next.js (sitemap.ts) that communicates change frequency and priority directly to Google Search Console and Bing Webmaster Tools.',
          ],
          keyTakeaway: 'Crawl hygiene guarantees that bots discover and index your high-priority commercial pages rather than wasting resources on pagination parameters or faceted search queries.',
        },
      ],
      conclusion: 'Technical SEO establishes the bedrock upon which high-converting content thrives. When your platform loads in milliseconds, communicates semantic data flawlessly, and delivers an intuitive user experience, top Google rankings naturally follow.',
    },
  },
  {
    slug: 'scalable-design-systems-figma-to-react',
    title: 'From Figma to Production Code: Building Scalable Design Systems in 2025',
    subtitle: 'How modern digital agencies bridge the design-to-development handoff using reusable design tokens, component variants, and accessible Tailwind CSS architectures.',
    category: 'uiux',
    categoryLabel: 'UI/UX Design',
    author: {
      name: 'Virsha',
      role: 'Senior UI/UX Designer',
      avatar: '/Virsha.png',
    },
    publishedAt: '2024-12-14T10:15:00.000Z',
    readTimeInMinutes: 6,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'UI UX Design Systems in Figma and React',
    },
    tags: ['UI/UX', 'Figma', 'Design Systems', 'Tailwind CSS', 'Accessibility'],
    excerpt: 'Bridge the gap between design vision and frontend reality with a systematized design token pipeline that enforces visual consistency across complex enterprise portals.',
    content: {
      introduction: 'As web applications expand across multiple dashboards, portals, and mobile views, maintaining visual harmony becomes challenging. Without a centralized design system, button styles diverge, typography scales break, and accessibility issues emerge. Here is how we construct bulletproof design systems at Zyphora Sattar.',
      sections: [
        {
          heading: '1. Defining Single-Source Design Tokens',
          paragraphs: [
            'Design tokens are the atomic values of your visual identity: colors, spacing increments, typography weights, elevation shadows, and border radii.',
            'By establishing tokens in Figma variables and automatically exporting them into CSS custom properties, designers and developers speak the exact same language.',
          ],
          codeSnippet: {
            language: 'css',
            code: `:root {
  --primary: #2a4b7c;       /* Main Navy */
  --primary-dark: #1a2e4a;  /* Dark Navy Depth */
  --accent-gold: #f4a261;   /* Primary CTA Gold */
  --secondary: #e63946;     /* Red Focus Accent */
  --radius-md: 12px;
  --shadow-elevated: 0 10px 30px rgba(42, 75, 124, 0.15);
}`,
          },
          keyTakeaway: 'Hardcoded hex codes and arbitrary padding values are bugs waiting to happen. Bind every UI element strictly to your brand tokens.',
        },
        {
          heading: '2. Component Variant Architecture in React',
          paragraphs: [
            'A button is never just a button. In production, it requires primary, secondary, outline, ghost, loading, disabled, and icon-prefixed variants.',
            'We construct clean, declarative React components using composable properties that prevent bloated inline styles and guarantee uniform hover/focus transitions.',
          ],
          codeSnippet: {
            language: 'tsx',
            code: `interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'gold';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', isLoading, children, ...props }) => (
  <button className={\`btn btn-\${variant} \${isLoading ? 'loading' : ''}\`} {...props}>
    {isLoading ? <Spinner /> : children}
  </button>
);`,
          },
        },
        {
          heading: '3. Accessibility (WCAG 2.1) by Default',
          paragraphs: [
            'Beautiful design is worthless if it excludes users. Every color combination must satisfy WCAG AA contrast ratios (minimum 4.5:1 for body copy).',
            'Ensure visible focus indicator rings (:focus-visible) for keyboard navigators, semantic HTML landmark tags, and explicit aria-expanded attributes on collapsibles and drawer menus.',
          ],
          keyTakeaway: 'Accessible design improves usability for everyone, boosts SEO compliance, and broadens your addressable audience.',
        },
      ],
      conclusion: 'A well-engineered design system is a force multiplier: it reduces frontend development time by 40%, eliminates design inconsistencies, and guarantees that every screen reflects your brand identity with precision.',
    },
  },
  {
    slug: 'business-workflow-automation-ai-integrations',
    title: 'AI & Workflow Automation: Streamlining Enterprise Operations with Webhooks & LLMs',
    subtitle: 'How Pakistani and global enterprises leverage custom automated workflows, event-driven webhooks, and AI pipelines to cut operational overhead by over 50%.',
    category: 'ai',
    categoryLabel: 'Automation & AI',
    author: {
      name: 'Abdul Sattar Mehsud',
      role: 'Founder & CEO',
      avatar: '/ceo.png',
    },
    publishedAt: '2024-11-18T16:00:00.000Z',
    readTimeInMinutes: 7,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Enterprise AI and Workflow Automation Pipelines',
    },
    tags: ['AI Automation', 'LLMs', 'Webhooks', 'Business Optimization', 'Python'],
    excerpt: 'Discover actionable strategies to automate repetitive back-office operations, connect disparate CRM systems, and embed generative AI into customer touchpoints.',
    content: {
      introduction: 'Automation is no longer a luxury reserved for Silicon Valley giants. Today, forward-thinking organizations in Pakistan, UAE, and the West leverage intelligent pipelines to automate invoice processing, lead qualification, customer onboarding, and data synchronization with zero manual intervention.',
      sections: [
        {
          heading: '1. Event-Driven Webhooks vs Fragile Polling',
          paragraphs: [
            'Traditional systems frequently poll databases or third-party APIs every few minutes, introducing latency, server strain, and rate-limiting errors.',
            'We architect event-driven webhook listeners that react instantaneously to business events: when a payment completes on Stripe, or a new client fills our contact form, downstream tasks trigger in milliseconds.',
          ],
          codeSnippet: {
            language: 'typescript',
            code: `// Instant Event-Driven Webhook Handler
export async function POST(req: Request) {
  const event = await verifySignature(req);
  
  switch (event.type) {
    case 'consultation.requested':
      await notifyTeamOnSlack(event.data);
      await createCRMAccount(event.data);
      await sendInstantConfirmationEmail(event.data);
      break;
  }
  return new Response('OK', { status: 200 });
}`,
          },
          keyTakeaway: 'Event-driven webhooks eliminate delay, reduce server costs, and ensure your operations react instantly to high-value customer actions.',
        },
        {
          heading: '2. Embedding LLMs for Intelligent Data Extraction',
          paragraphs: [
            'Unlike rigid regex parsers that break on minor formatting discrepancies, modern Large Language Models extract structured data (names, invoices, intent, sentiments) with remarkable accuracy.',
            'We deploy specialized agents that parse incoming vendor PDFs, extract itemized totals, categorize expenses, and sync directly into ERP databases with validation safeguards.',
          ],
          keyTakeaway: 'Combining LLM semantic intelligence with strict deterministic business rules provides the accuracy enterprises demand.',
        },
        {
          heading: '3. Calculating True Automation ROI',
          paragraphs: [
            'When evaluating automation projects, look beyond immediate software costs. Calculate employee hours saved, reduction in human entry errors, faster turnaround times, and higher customer satisfaction.',
            'Our clients typically achieve complete capital payback on custom automation infrastructure within 3 to 6 months of production deployment.',
          ],
        },
      ],
      conclusion: 'The companies that will dominate the next decade are those that free their human talent from repetitive mechanics to focus on creative strategy, client relationships, and business innovation.',
    },
  },
  {
    slug: 'cloud-devops-kubernetes-zero-downtime',
    title: 'Zero-Downtime Deployment Strategies with Docker, Kubernetes & AWS Cloud',
    subtitle: 'Engineering resilient production infrastructure: rolling container updates, automated health checks, blue/green deployments, and immutable infrastructure as code.',
    category: 'cloud',
    categoryLabel: 'Cloud & DevOps',
    author: {
      name: 'Waseem',
      role: 'DevOps & Cloud Engineer',
      avatar: '/Waseem.png',
    },
    publishedAt: '2024-10-30T13:20:00.000Z',
    readTimeInMinutes: 8,
    coverImage: {
      url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      alt: 'Cloud DevOps Architecture and Kubernetes Clusters',
    },
    tags: ['DevOps', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    excerpt: 'Step-by-step architectural breakdown of implementing zero-downtime deployment pipelines with Docker containerization, Kubernetes rolling updates, and automated SSL hardening.',
    content: {
      introduction: 'In modern 24/7 digital economies, scheduled downtime maintenance windows are unacceptable. Whether your platform serves thousands of concurrent shoppers or critical banking transactions, deployments must occur silently in the background with zero disruption to active user sessions.',
      sections: [
        {
          heading: '1. Multi-Stage Docker Builds for Lean Containers',
          paragraphs: [
            'Bulky Docker images slow down deployment rollouts and introduce security vulnerabilities. By utilizing multi-stage builds, we separate the compilation environment from the lean runtime container.',
            'A production Next.js container drops from 1.2 GB down to less than 120 MB using standalone output mode and alpine base images.',
          ],
          codeSnippet: {
            language: 'dockerfile',
            code: `# Multi-Stage Lean Docker Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/public ./public
CMD ["node", "server.js"]`,
          },
          keyTakeaway: 'Smaller Docker images deploy faster, consume less memory, and drastically minimize attack surfaces.',
        },
        {
          heading: '2. Kubernetes Rolling Updates & Readiness Probes',
          paragraphs: [
            'Kubernetes achieves zero downtime via declarative rolling updates. The ingress controller never routes incoming traffic to a newly created container until its readiness probe returns HTTP 200.',
            'If a newly deployed container fails or encounters unexpected errors, the rollout halts automatically and traffic continues flowing to the healthy existing pods.',
          ],
          codeSnippet: {
            language: 'yaml',
            code: `readinessProbe:
  httpGet:
    path: /api/health
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 10
  failureThreshold: 3`,
          },
        },
        {
          heading: '3. Automated Infrastructure as Code (IaC) with Terraform',
          paragraphs: [
            'Managing cloud infrastructure through web consoles leads to configuration drift and reproducibility nightmares. With Terraform, our entire AWS ecosystem (VPC, ECS/EKS, RDS, S3, CloudFront) is defined in version-controlled code.',
            'Any team member can provision an exact replica staging environment with a single automated CLI command.',
          ],
          keyTakeaway: 'Infrastructure as Code guarantees consistency, simplifies disaster recovery, and makes scaling predictable.',
        },
      ],
      conclusion: 'Reliability is not an afterthought; it is engineered into the system architecture from day one. Implementing containerized CI/CD pipelines ensures your enterprise software scales securely alongside your business growth.',
    },
  },
];
