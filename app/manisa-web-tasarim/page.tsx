import ManisaWebTasarimPage from '@/components/ManisaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Manisa Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Manisa web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Manisa'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "manisa web tasarım, manisa mobil uygulama, manisa kurumsal web tasarım, manisa mobil uygulama ajansı, manisa e-ticaret sitesi, manisa seo uzmanı, manisa yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/manisa-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Manisa Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/manisa-web-tasarim",
    },
  };
}

export default async function ManisaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Manisa page data fetch error:", error);
  }

  return (
    <main>
      <ManisaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
