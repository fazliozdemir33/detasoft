import KaramanWebTasarimPage from '@/components/KaramanWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Karaman Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Karaman web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Karaman'daki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "karaman web tasarım, karaman mobil uygulama, karaman kurumsal web tasarım, karaman mobil uygulama ajansı, karaman e-ticaret sitesi, karaman seo uzmanı, karaman yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/karaman-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Karaman Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/karaman-web-tasarim",
    },
  };
}

export default async function KaramanWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Karaman page data fetch error:", error);
  }

  return (
    <main>
      <KaramanWebTasarimPage initialProjects={projects} />
    </main>
  );
}
