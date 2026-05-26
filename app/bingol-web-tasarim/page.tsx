import BingolWebTasarimPage from '@/components/BingolWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Bingöl Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Bingöl web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Bingöl'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "bingol web tasarım, bingol mobil uygulama, bingol kurumsal web tasarım, bingol mobil uygulama ajansı, bingol e-ticaret sitesi, bingol seo uzmanı, bingol yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/bingol-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Bingöl Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/bingol-web-tasarim",
    },
  };
}

export default async function BingolWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Bingöl page data fetch error:", error);
  }

  return (
    <main>
      <BingolWebTasarimPage initialProjects={projects} />
    </main>
  );
}
