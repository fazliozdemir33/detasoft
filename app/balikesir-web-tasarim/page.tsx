import BalikesirWebTasarimPage from '@/components/BalikesirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Balıkesir Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Balıkesir web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Balıkesir'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "balikesir web tasarım, balikesir mobil uygulama, balikesir kurumsal web tasarım, balikesir mobil uygulama ajansı, balikesir e-ticaret sitesi, balikesir seo uzmanı, balikesir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/balikesir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Balıkesir Web Tasarım ve Mobil Uygulama Ajansı",
        },
      ],
      locale: "tr_TR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/nobgblack.png"],
    },
    alternates: {
      canonical: "https://detasoft.com.tr/balikesir-web-tasarim",
    },
  };
}

export default async function BalikesirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Balıkesir page data fetch error:", error);
  }

  return (
    <main>
      <BalikesirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
