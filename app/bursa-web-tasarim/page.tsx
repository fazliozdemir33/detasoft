import BursaWebTasarimPage from '@/components/BursaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Bursa Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Bursa web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Bursa'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "bursa web tasarım, bursa mobil uygulama, bursa kurumsal web tasarım, bursa mobil uygulama ajansı, bursa e-ticaret sitesi, bursa seo uzmanı, bursa yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/bursa-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Bursa Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/bursa-web-tasarim",
    },
  };
}

export default async function BursaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Bursa page data fetch error:", error);
  }

  return (
    <main>
      <BursaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
