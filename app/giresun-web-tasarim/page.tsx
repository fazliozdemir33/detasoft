import GiresunWebTasarimPage from '@/components/GiresunWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Giresun Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Giresun web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Giresun'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "giresun web tasarım, giresun mobil uygulama, giresun kurumsal web tasarım, giresun mobil uygulama ajansı, giresun e-ticaret sitesi, giresun seo uzmanı, giresun yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/giresun-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Giresun Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/giresun-web-tasarim",
    },
  };
}

export default async function GiresunWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Giresun page data fetch error:", error);
  }

  return (
    <main>
      <GiresunWebTasarimPage initialProjects={projects} />
    </main>
  );
}
