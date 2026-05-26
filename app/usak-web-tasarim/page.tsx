import UsakWebTasarimPage from '@/components/UsakWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Uşak Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Uşak web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Uşak'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "usak web tasarım, usak mobil uygulama, usak kurumsal web tasarım, usak mobil uygulama ajansı, usak e-ticaret sitesi, usak seo uzmanı, usak yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/usak-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Uşak Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/usak-web-tasarim",
    },
  };
}

export default async function UsakWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Uşak page data fetch error:", error);
  }

  return (
    <main>
      <UsakWebTasarimPage initialProjects={projects} />
    </main>
  );
}
