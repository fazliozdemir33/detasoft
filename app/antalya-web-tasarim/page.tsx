import AntalyaWebTasarimPage from '@/components/AntalyaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Antalya Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Antalya web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Antalya'daki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "antalya web tasarım, antalya mobil uygulama, antalya kurumsal web tasarım, antalya mobil uygulama ajansı, antalya e-ticaret sitesi, antalya seo uzmanı, antalya yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/antalya-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Antalya Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/antalya-web-tasarim",
    },
  };
}

export default async function AntalyaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Antalya page data fetch error:", error);
  }

  return (
    <main>
      <AntalyaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
