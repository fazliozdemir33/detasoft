import KirsehirWebTasarimPage from '@/components/KirsehirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kırşehir Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kırşehir web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kırşehir'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kirsehir web tasarım, kirsehir mobil uygulama, kirsehir kurumsal web tasarım, kirsehir mobil uygulama ajansı, kirsehir e-ticaret sitesi, kirsehir seo uzmanı, kirsehir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kirsehir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kırşehir Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kirsehir-web-tasarim",
    },
  };
}

export default async function KirsehirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kırşehir page data fetch error:", error);
  }

  return (
    <main>
      <KirsehirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
