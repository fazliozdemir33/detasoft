import ZonguldakWebTasarimPage from '@/components/ZonguldakWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Zonguldak Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Zonguldak web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Zonguldak'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "zonguldak web tasarım, zonguldak mobil uygulama, zonguldak kurumsal web tasarım, zonguldak mobil uygulama ajansı, zonguldak e-ticaret sitesi, zonguldak seo uzmanı, zonguldak yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/zonguldak-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Zonguldak Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/zonguldak-web-tasarim",
    },
  };
}

export default async function ZonguldakWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Zonguldak page data fetch error:", error);
  }

  return (
    <main>
      <ZonguldakWebTasarimPage initialProjects={projects} />
    </main>
  );
}
