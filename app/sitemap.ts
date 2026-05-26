import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://detasoft.com.tr';
  
  // Base static routes
  const routes = [
    '',
    '/projects',
    '/blog',
    '/contact',
    '/hizmet-illerimiz'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // All 81 cities (static folders in app starting with -web-tasarim)
  const cities = [
    "adana", "adiyaman", "afyonkarahisar", "agri", "aksaray", "amasya", "ankara", "antalya", 
    "ardahan", "artvin", "aydin", "balikesir", "bartin", "batman", "bayburt", "bilecik", 
    "bingol", "bitlis", "bolu", "burdur", "bursa", "canakkale", "cankiri", "corum", "denizli", 
    "diyarbakir", "duzce", "edirne", "elazig", "erzincan", "erzurum", "eskisehir", "gaziantep", 
    "giresun", "gumushane", "hakkari", "hatay", "igdir", "isparta", "istanbul", "izmir", 
    "kahramanmaras", "karabuk", "karaman", "kars", "kastamonu", "kayseri", "kilis", "kirikkale", 
    "kirklareli", "kirsehir", "kocaeli", "konya", "kutahya", "malatya", "manisa", "mardin", 
    "mersin", "mugla", "mus", "nevsehir", "nigde", "ordu", "osmaniye", "rize", "sakarya", 
    "samsun", "sanliurfa", "siirt", "sinop", "sirnak", "sivas", "tekirdag", "tokat", 
    "trabzon", "tunceli", "usak", "van", "yalova", "yozgat", "zonguldak", "tarsus"
  ];

  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/${city}-web-tasarim`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Fetch dynamic routes (Projects, Blog Posts)
  let projectRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];
  
  try {
    const [projects, posts] = await Promise.all([
      prisma.project.findMany({ 
        select: { id: true, slug: true, updatedAt: true } 
      }),
      prisma.post.findMany({ 
        where: { published: true },
        select: { slug: true, updatedAt: true } 
      })
    ]);

    projectRoutes = projects.map((p) => ({
      url: `${baseUrl}/projects/${p.slug || p.id}`,
      lastModified: p.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

    blogRoutes = posts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (e) {
    console.error("Sitemap fetch error", e);
  }

  return [...routes, ...cityRoutes, ...projectRoutes, ...blogRoutes];
}
