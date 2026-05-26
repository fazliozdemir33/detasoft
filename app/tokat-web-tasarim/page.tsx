import TokatWebTasarimPage from '@/components/TokatWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Tokat Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Tokat web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Tokat'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "tokat web tasarım, tokat mobil uygulama, tokat kurumsal web tasarım, tokat mobil uygulama ajansı, tokat e-ticaret sitesi, tokat seo uzmanı, tokat yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/tokat-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Tokat Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/tokat-web-tasarim",
    },
  };
}

export default async function TokatWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Tokat page data fetch error:", error);
  }

  return (
    <main>
      <TokatWebTasarimPage initialProjects={projects} />
    </main>
  );
}
