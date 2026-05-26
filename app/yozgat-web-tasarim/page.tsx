import YozgatWebTasarimPage from '@/components/YozgatWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Yozgat Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Yozgat web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Yozgat'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "yozgat web tasarım, yozgat mobil uygulama, yozgat kurumsal web tasarım, yozgat mobil uygulama ajansı, yozgat e-ticaret sitesi, yozgat seo uzmanı, yozgat yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/yozgat-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Yozgat Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/yozgat-web-tasarim",
    },
  };
}

export default async function YozgatWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Yozgat page data fetch error:", error);
  }

  return (
    <main>
      <YozgatWebTasarimPage initialProjects={projects} />
    </main>
  );
}
