import KirklareliWebTasarimPage from '@/components/KirklareliWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kırklareli Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kırklareli web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kırklareli'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kirklareli web tasarım, kirklareli mobil uygulama, kirklareli kurumsal web tasarım, kirklareli mobil uygulama ajansı, kirklareli e-ticaret sitesi, kirklareli seo uzmanı, kirklareli yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kirklareli-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kırklareli Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kirklareli-web-tasarim",
    },
  };
}

export default async function KirklareliWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kırklareli page data fetch error:", error);
  }

  return (
    <main>
      <KirklareliWebTasarimPage initialProjects={projects} />
    </main>
  );
}
