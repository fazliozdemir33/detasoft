import IspartaWebTasarimPage from '@/components/IspartaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Isparta Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Isparta web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Isparta'daki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "isparta web tasarım, isparta mobil uygulama, isparta kurumsal web tasarım, isparta mobil uygulama ajansı, isparta e-ticaret sitesi, isparta seo uzmanı, isparta yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/isparta-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Isparta Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/isparta-web-tasarim",
    },
  };
}

export default async function IspartaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Isparta page data fetch error:", error);
  }

  return (
    <main>
      <IspartaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
